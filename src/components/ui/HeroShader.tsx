"use client";

import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Scroll-driven WebGL light for the hero: a slow, flowing warm field that
 * rises, widens and deepens as the hero scrolls away, and leans gently toward
 * the pointer. Plain WebGL (no Three.js): one fragment shader, a few KB.
 *
 * It replaces only the CSS glow's light layer, and only once it has drawn a
 * frame; without WebGL, with Save-Data, or with reduced motion (a single still
 * frame is drawn instead of animating) the CSS glow stays as the fallback.
 */
const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform float s;uniform vec2 m;uniform float gx;uniform float k;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;
 // Same footprint as the CSS glow: an ellipse 38% wide, 62% tall, rising from the bottom at gx.
 vec2 c=vec2(gx+(m.x-.5)*.05,s*.22+(m.y-.5)*.03);
 vec2 e=vec2(.38*(1.+s*.25),.62*(1.+s*.45));
 vec2 d=(uv-c)/e;
 vec2 q=vec2(fbm(uv*2.4+vec2(0.,t*.05)),fbm(uv*2.4+vec2(5.2,-t*.04)));
 float w=fbm(uv*1.8+q*1.7+vec2(t*.025,-t*.02));
 float rad=length(d)+(w-.5)*.28;
 vec3 c0=vec3(1.,.827,.42),c1=vec3(1.,.541,.122),c2=vec3(.941,.275,.106),c3=vec3(.784,.118,.039);
 vec3 col=mix(c0,c1,smoothstep(0.,.24,rad));col=mix(col,c2,smoothstep(.24,.48,rad));col=mix(col,c3,smoothstep(.48,.68,rad));
 float a=(1.-smoothstep(.6,.86,rad))*mix(1.,.55,smoothstep(.48,.68,rad));
 a*=k*(1.-s*.6);
 float grain=(h(gl_FragCoord.xy+fract(t*.5))-.5)*.08*a;
 a=clamp(a+grain,0.,1.);
 gl_FragColor=vec4(col*a,a);
}`;

export function HeroShader() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return;

    const sh = (type: number, src: string) => { const o = gl.createShader(type)!; gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const U = (name: string) => gl.getUniformLocation(prog, name);
    const uR = U("r"), uT = U("t"), uS = U("s"), uM = U("m"), uGx = U("gx"), uK = U("k");

    const reduced = prefersReducedMotion();
    const state = { scroll: 0, mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, visible: true, raf: 0, start: performance.now() };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5; // soft light: half resolution is plenty
      cv.width = Math.max(1, Math.round(cv.clientWidth * scale));
      cv.height = Math.max(1, Math.round(cv.clientHeight * scale));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    const strength = () => (document.documentElement.dataset.theme === "dark" ? 0.85 : 0.55);

    const draw = (now: number) => {
      state.mx += (state.tx - state.mx) * 0.04;
      state.my += (state.ty - state.my) * 0.04;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, reduced ? 12 : (now - state.start) / 1000);
      gl.uniform1f(uS, state.scroll);
      gl.uniform2f(uM, state.mx, state.my);
      gl.uniform1f(uGx, 0.58);
      gl.uniform1f(uK, strength());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      if (state.visible && !document.hidden) draw(now);
      state.raf = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now());
    cv.dataset.ready = "true"; // CSS hides the fallback glow once a real frame exists
    const host = cv.closest("[data-hero-glow]");
    host?.setAttribute("data-shader", "on");

    const ro = new ResizeObserver(() => { resize(); if (reduced) draw(performance.now()); });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (state.visible = e.isIntersecting));
    io.observe(cv);
    const onMove = (e: PointerEvent) => { state.tx = e.clientX / window.innerWidth; state.ty = 1 - e.clientY / window.innerHeight; };

    let kill: (() => void) | undefined;
    if (!reduced) {
      state.raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onMove, { passive: true });
      // GSAP ScrollTrigger scrubs the shader's scroll uniform as the hero leaves the screen.
      loadGsap().then((mods) => {
        if (!mods || !host) return;
        const st = mods.ScrollTrigger.create({ trigger: host, start: "top top", end: "bottom top", scrub: 0.6, onUpdate: (self) => (state.scroll = self.progress) });
        kill = () => st.kill();
      });
    }

    return () => {
      cancelAnimationFrame(state.raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      kill?.();
      host?.removeAttribute("data-shader");
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className="hero-shader" />;
}
