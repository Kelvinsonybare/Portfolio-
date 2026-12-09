/**
 * The Movex parcel: a branded Three.js box you can spin. Kept framework-free so
 * the component only has to mount it, and loaded on demand so Three.js is
 * never part of a page's first JavaScript.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const YELLOW = "#FFC700";
const INK = "#111111";
const PAPER = "#FAFAF7";
const GREEN = "#16A34A";
const GREY = "#5C5C5C";

// Box proportions (world units). Faces: front/back W×H, sides D×H, top/bottom W×D.
const W = 1.6;
const H = 1.15;
const D = 1.15;
const PX = 640; // texture pixels per world unit

export interface ParcelOptions {
  reducedMotion: boolean;
  onReady?: () => void;
}

export interface ParcelHandle {
  /** Nudge the spin, e.g. from a key press. Radians per second. */
  nudge: (yaw: number, pitch?: number) => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
}

type Fonts = { sans: string; mono: string };

function fonts(): Fonts {
  const cs = getComputedStyle(document.documentElement);
  const sans = cs.getPropertyValue("--font-geist-sans").trim() || "system-ui, sans-serif";
  const mono = cs.getPropertyValue("--font-geist-mono").trim() || "ui-monospace, monospace";
  return { sans, mono };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** A canvas for one face, pre-filled with the yellow board and a faint fibre grain. */
function face(wUnits: number, hUnits: number) {
  const c = document.createElement("canvas");
  c.width = Math.round(wUnits * PX);
  c.height = Math.round(hUnits * PX);
  const g = c.getContext("2d")!;
  g.fillStyle = YELLOW;
  g.fillRect(0, 0, c.width, c.height);
  // Board grain: short, faint strokes so the yellow reads as a printed box, not plastic.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < (c.width * c.height) / 260; i++) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    g.fillStyle = rand() > 0.5 ? "rgba(120,80,0,0.06)" : "rgba(255,255,255,0.07)";
    g.fillRect(x, y, 1 + rand() * 5, 1);
  }
  return { c, g };
}

function tape(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, f: Fonts, vertical: boolean) {
  g.save();
  g.fillStyle = INK;
  g.fillRect(x, y, w, h);
  // Glossy band down the tape.
  const grad = vertical ? g.createLinearGradient(x, 0, x + w, 0) : g.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, "rgba(255,255,255,0)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.07)");
  grad.addColorStop(0.5, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(x, y, w, h);
  // Repeating brand print on the tape.
  g.fillStyle = YELLOW;
  g.font = `800 ${Math.round((vertical ? w : h) * 0.34)}px ${f.sans}`;
  g.textBaseline = "middle";
  g.textAlign = "center";
  const step = (vertical ? w : h) * 3.2;
  const len = vertical ? h : w;
  for (let s = step / 2; s < len; s += step) {
    g.save();
    if (vertical) {
      g.translate(x + w / 2, y + s);
      g.rotate(-Math.PI / 2);
    } else {
      g.translate(x + s, y + h / 2);
    }
    g.fillText("MOVEX  →", 0, 0);
    g.restore();
  }
  g.restore();
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

/** The arrow-through-the-box mark with its three speed lines, drawn in ink. */
function mark(g: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const s = size / 128;
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = INK;
  for (const [bx, by, bw] of [
    [0, 46, 24],
    [8, 62, 18],
    [4, 78, 22],
  ]) {
    roundRect(g, bx, by, bw, 9, 4.5);
    g.fill();
  }
  roundRect(g, 34, 14, 88, 88, 16);
  g.fill();
  // Cut-outs: lid seam, tape, arrow (punched through to the yellow below).
  g.fillStyle = YELLOW;
  g.fillRect(34, 34, 88, 5);
  g.fillRect(72, 14, 12, 22);
  g.beginPath();
  g.moveTo(50, 56);
  g.lineTo(86, 56);
  g.lineTo(86, 45);
  g.lineTo(109, 64);
  g.lineTo(86, 83);
  g.lineTo(86, 72);
  g.lineTo(50, 72);
  g.closePath();
  g.fill();
  g.restore();
}

function barcode(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  let seed = 42;
  const rand = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  g.fillStyle = INK;
  let cx = x;
  while (cx < x + w) {
    const bar = 2 + Math.floor(rand() * 4) * 2;
    if (rand() > 0.35) g.fillRect(cx, y, bar, h);
    cx += bar + 2 + Math.floor(rand() * 3) * 2;
  }
}

async function buildTextures(f: Fonts) {
  const logo = await loadImage("/showpiece/movex/movex-logo-horizontal-black.svg");
  const tapeW = 0.3 * PX;

  // +z front: tape coming over the lid, the logo, the promise.
  const front = face(W, H);
  {
    const { c, g } = front;
    tape(g, c.width / 2 - tapeW / 2, 0, tapeW, c.height * 0.24, f, true);
    const lw = c.width * 0.62;
    const lh = (lw * logo.height) / logo.width;
    g.drawImage(logo, (c.width - lw) / 2, c.height * 0.4, lw, lh);
    g.fillStyle = INK;
    g.font = `600 ${Math.round(c.height * 0.058)}px ${f.sans}`;
    g.textAlign = "center";
    g.fillText("Book it. Track it. Done.", c.width / 2, c.height * 0.4 + lh + c.height * 0.12);
    g.font = `500 ${Math.round(c.height * 0.034)}px ${f.mono}`;
    g.fillStyle = "rgba(17,17,17,0.7)";
    g.fillText("SAME-DAY DELIVERY ACROSS LAGOS", c.width / 2, c.height * 0.9);
  }

  // -z back: tape, big danfo stripes, handling marks.
  const back = face(W, H);
  {
    const { c, g } = back;
    tape(g, c.width / 2 - tapeW / 2, 0, tapeW, c.height * 0.24, f, true);
    g.fillStyle = INK;
    g.fillRect(0, c.height * 0.56, c.width, c.height * 0.07);
    g.fillRect(0, c.height * 0.68, c.width, c.height * 0.07);
    g.font = `800 ${Math.round(c.height * 0.1)}px ${f.sans}`;
    g.textAlign = "left";
    g.fillText("Moving Lagos", c.width * 0.07, c.height * 0.4);
    g.fillText("forward.", c.width * 0.07, c.height * 0.51);
    g.font = `500 ${Math.round(c.height * 0.032)}px ${f.mono}`;
    g.fillText("↑ THIS WAY UP     HANDLE WITH CARE", c.width * 0.07, c.height * 0.88);
  }

  // +x right side: the shipping label.
  const right = face(D, H);
  {
    const { c, g } = right;
    const lw = c.width * 0.8;
    const lh = c.height * 0.72;
    g.save();
    g.translate(c.width / 2, c.height / 2);
    g.rotate(-0.035);
    g.translate(-lw / 2, -lh / 2);
    g.shadowColor = "rgba(0,0,0,0.18)";
    g.shadowBlur = 18;
    g.shadowOffsetY = 6;
    g.fillStyle = PAPER;
    roundRect(g, 0, 0, lw, lh, 10);
    g.fill();
    g.shadowColor = "transparent";
    const pad = lw * 0.07;
    // Header band
    g.fillStyle = INK;
    g.fillRect(0, 0, lw, lh * 0.15);
    mark(g, pad * 0.6, lh * 0.015, lh * 0.12);
    g.fillStyle = YELLOW;
    g.font = `800 ${Math.round(lh * 0.06)}px ${f.sans}`;
    g.textBaseline = "middle";
    g.fillText("MOVEX", pad + lh * 0.14, lh * 0.077);
    g.fillStyle = PAPER;
    g.font = `500 ${Math.round(lh * 0.034)}px ${f.mono}`;
    g.textAlign = "right";
    g.fillText("SAME-DAY", lw - pad, lh * 0.077);
    g.textAlign = "left";
    // From / to
    const row = (label: string, value: string, y: number) => {
      g.fillStyle = GREY;
      g.font = `500 ${Math.round(lh * 0.03)}px ${f.mono}`;
      g.fillText(label, pad, y);
      g.fillStyle = INK;
      g.font = `700 ${Math.round(lh * 0.058)}px ${f.sans}`;
      g.fillText(value, pad, y + lh * 0.06);
    };
    row("FROM", "Yaba, Lagos", lh * 0.24);
    row("TO", "Lekki Phase 1", lh * 0.41);
    // Status pill
    g.fillStyle = GREEN;
    roundRect(g, pad, lh * 0.55, lw * 0.5, lh * 0.075, lh * 0.04);
    g.fill();
    g.fillStyle = "#fff";
    g.font = `600 ${Math.round(lh * 0.034)}px ${f.sans}`;
    g.fillText("●  Out for delivery", pad + lw * 0.04, lh * 0.59);
    // Barcode + tracking ID
    barcode(g, pad, lh * 0.7, lw - pad * 2, lh * 0.15);
    g.fillStyle = INK;
    g.font = `600 ${Math.round(lh * 0.038)}px ${f.mono}`;
    g.fillText("MVX-7Q2K-LAG", pad, lh * 0.92);
    g.restore();
  }

  // -x left side: the mark, big.
  const left = face(D, H);
  {
    const { c, g } = left;
    const size = c.width * 0.62;
    mark(g, (c.width - size) / 2 - size * 0.05, (c.height - size * 0.875) / 2 - size * 0.1, size);
  }

  // +y top: the tape seam runs front to back.
  const top = face(W, D);
  {
    const { c, g } = top;
    tape(g, c.width / 2 - tapeW / 2, 0, tapeW, c.height, f, true);
    // Lid seam either side of the tape.
    g.fillStyle = "rgba(17,17,17,0.18)";
    g.fillRect(0, c.height / 2 - 1.5, c.width / 2 - tapeW / 2, 3);
    g.fillRect(c.width / 2 + tapeW / 2, c.height / 2 - 1.5, c.width / 2, 3);
  }

  // -y bottom
  const bottom = face(W, D);
  {
    const { c, g } = bottom;
    tape(g, c.width / 2 - tapeW / 2, 0, tapeW, c.height, f, true);
    g.fillStyle = INK;
    g.font = `500 ${Math.round(c.height * 0.045)}px ${f.mono}`;
    g.fillText("movexupdate.vercel.app", c.width * 0.05, c.height * 0.92);
  }

  // BoxGeometry group order: +x, -x, +y, -y, +z, -z
  return [right, left, top, bottom, front, back].map(({ c }) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
}

export async function createParcel(host: HTMLElement, opts: ParcelOptions): Promise<ParcelHandle> {
  await document.fonts.ready;
  const f = fonts();

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.domElement.className = "absolute inset-0 block h-full w-full";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.55, 5.6);
  camera.lookAt(0, 0, 0);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 5);
  scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));

  const textures = await buildTextures(f);
  const materials = textures.map(
    (map) => new THREE.MeshStandardMaterial({ map, roughness: 0.7, metalness: 0, envMapIntensity: 0.35 }),
  );
  const geometry = new RoundedBoxGeometry(W, H, D, 6, 0.05);
  const box = new THREE.Mesh(geometry, materials);

  // The parcel turns inside `spin`; `float` handles the idle bob and tilt.
  const float = new THREE.Group();
  const spin = new THREE.Group();
  spin.add(box);
  float.add(spin);
  scene.add(float);

  // Speed lines: the logo's three bars, trailing the parcel. They stretch with spin speed.
  const lines = new THREE.Group();
  const lineMat = new THREE.MeshStandardMaterial({ color: INK, roughness: 0.85, envMapIntensity: 0.2, transparent: true, opacity: 0.9 });
  const lineSpecs: [number, number][] = [
    [0.28, 0.42],
    [0, 0.32],
    [-0.28, 0.38],
  ];
  const lineMeshes = lineSpecs.map(([y, len]) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(1, 0.1, 0.04, 3, 0.02), lineMat);
    m.position.set(-W / 2 - 0.2 - len / 2, y, 0);
    m.scale.x = len;
    m.userData.len = len;
    lines.add(m);
    return m;
  });
  float.add(lines);

  // Ink lines on a light stage, Danfo Yellow on a dark one (as in the reverse logo).
  const syncLineColour = () => {
    const bg = getComputedStyle(host.parentElement ?? host).backgroundColor;
    const [r, g, b] = (bg.match(/[\d.]+/g) ?? ["255", "255", "255"]).map(Number);
    const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
    lineMat.color.set(dark ? YELLOW : INK);
  };
  syncLineColour();
  const themeObserver = new MutationObserver(() => {
    requestAnimationFrame(syncLineColour);
    setTimeout(syncLineColour, 450); // after any background transition settles
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
  const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  schemeQuery.addEventListener("change", syncLineColour);

  // Soft contact shadow on the "floor".
  const sc = document.createElement("canvas");
  sc.width = sc.height = 256;
  const sg = sc.getContext("2d")!;
  const rg = sg.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg.addColorStop(0, "rgba(0,0,0,0.45)");
  rg.addColorStop(0.55, "rgba(0,0,0,0.12)");
  rg.addColorStop(1, "rgba(0,0,0,0)");
  sg.fillStyle = rg;
  sg.fillRect(0, 0, 256, 256);
  const shadowTex = new THREE.CanvasTexture(sc);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.3),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -H / 2 - 0.42;
  scene.add(shadow);

  // Start on a three-quarter view that shows the logo and the shipping label.
  spin.rotation.set(0.32, -0.62, 0);

  // ---- interaction --------------------------------------------------------
  let velYaw = opts.reducedMotion ? 0 : 0.35;
  let velPitch = 0;
  const idleYaw = opts.reducedMotion ? 0 : 0.28;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastT = 0;
  const pointer = new THREE.Vector2();
  const el = renderer.domElement;
  el.style.touchAction = "pan-y";
  el.style.cursor = "grab";

  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = performance.now();
    el.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
  };
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastT) / 1000;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    spin.rotation.y += dx * 0.01;
    spin.rotation.x = THREE.MathUtils.clamp(spin.rotation.x + dy * 0.006, -0.9, 0.9);
    velYaw = (dx * 0.01) / dt;
    velPitch = (dy * 0.006) / dt;
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = now;
  };
  const onUp = (e: PointerEvent) => {
    dragging = false;
    el.style.cursor = "grab";
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };
  const onLeave = () => pointer.set(0, 0);
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointercancel", onUp);
  el.addEventListener("pointerleave", onLeave);

  // ---- sizing & loop ------------------------------------------------------
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole parcel (and its speed lines) in frame on narrow screens.
    camera.position.z = w / h < 1.1 ? 7.6 : 5.6;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let active = true;
  let raf = 0;
  let prev = performance.now();
  let t = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    t += dt;
    if (!dragging) {
      // Ease back toward a slow idle spin; settle the pitch toward a pleasant tilt.
      velYaw += (idleYaw - velYaw) * (1 - Math.exp(-dt * 1.6));
      velPitch *= Math.exp(-dt * 3);
      spin.rotation.y += velYaw * dt;
      spin.rotation.x += velPitch * dt;
      spin.rotation.x += (0.32 - spin.rotation.x) * (1 - Math.exp(-dt * 1.2));
    }
    if (!opts.reducedMotion) {
      float.position.y = Math.sin(t * 1.3) * 0.05;
      shadow.scale.setScalar(1 - Math.sin(t * 1.3) * 0.05);
    }
    // Lean a touch toward the pointer.
    float.rotation.x += (-pointer.y * 0.12 - float.rotation.x) * 0.06;
    float.rotation.z += (-pointer.x * 0.05 - float.rotation.z) * 0.06;
    // Speed lines stretch and slide with spin speed, in the direction of travel.
    const speed = Math.min(1, Math.abs(velYaw) / 6);
    lineMeshes.forEach((m, i) => {
      const len = m.userData.len * (1 + speed * (2.2 + i * 0.4));
      m.scale.x += (len - m.scale.x) * 0.15;
      m.position.x = -W / 2 - 0.2 - m.scale.x / 2 - speed * 0.15;
    });
    lineMat.opacity = 0.75 + speed * 0.25;
    renderer.render(scene, camera);
  };

  const start = () => {
    if (raf) return;
    prev = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVis = () => (document.hidden || !active ? stop() : start());
  document.addEventListener("visibilitychange", onVis);
  start();
  // Render one frame synchronously so the canvas is never blank when shown.
  renderer.render(scene, camera);
  opts.onReady?.();

  return {
    nudge(yaw, pitch = 0) {
      velYaw += yaw;
      velPitch += pitch;
    },
    setActive(a) {
      active = a;
      onVis();
    },
    dispose() {
      stop();
      ro.disconnect();
      themeObserver.disconnect();
      schemeQuery.removeEventListener("change", syncLineColour);
      document.removeEventListener("visibilitychange", onVis);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onLeave);
      geometry.dispose();
      materials.forEach((m) => m.dispose());
      textures.forEach((tx) => tx.dispose());
      lineMeshes.forEach((m) => m.geometry.dispose());
      lineMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      el.remove();
    },
  };
}
