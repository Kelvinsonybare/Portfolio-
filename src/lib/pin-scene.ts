/**
 * The SafeNG pin in 3D: the brand symbol (pin, check, alert badge, signal arc)
 * extruded from the logo artwork, standing on a round city map dotted with
 * reports. It replays the 800 ms confirm sequence from the SafeNG motion
 * system: the pin drops, the check draws in, the badge pops, the arc follows.
 */
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { ShowpieceHandle, ShowpieceOptions } from "./showpiece";

// Brand colours (SafeNG guidelines).
const CIVIC = "#16A34A";
const VERIFIED = "#0B4D2A";
const VERIFIED_DARK = "#073A1F";
const ALERT = "#DC2626";
const MINT = "#DCF5E3";
const NG_MINT = "#86EFAC";
const CLOUD = "#F4F7F5";
const LINE = "#DDE6E0";

// Symbol artwork from the SafeNG logo pack (symbol viewBox 303.5 117.5 34.5 36).
const PIN =
  "M 318.824219 119.59375 C 311.179688 119.59375 306.085938 125.324219 306.085938 132.332031 C 306.085938 141.886719 318.824219 152.078125 318.824219 152.078125 C 318.824219 152.078125 331.5625 141.886719 331.5625 132.332031 C 331.5625 130.824219 331.328125 129.375 330.882812 128.03125 C 329.0625 128.515625 327.128906 127.886719 325.941406 126.425781 C 324.757812 124.960938 324.539062 122.941406 325.390625 121.257812 C 323.527344 120.199219 321.3125 119.59375 318.824219 119.59375 Z";
const CHECK =
  "M 314.105469 131.957031 L 317.191406 135.042969 L 324.140625 127.535156 C 324.679688 126.957031 325.585938 126.921875 326.167969 127.460938 C 326.746094 127.996094 326.78125 128.902344 326.246094 129.484375 L 318.28125 138.082031 C 318.019531 138.367188 317.648438 138.535156 317.257812 138.542969 C 316.867188 138.550781 316.492188 138.398438 316.21875 138.125 L 312.078125 133.984375 C 311.515625 133.421875 311.515625 132.515625 312.078125 131.957031 C 312.636719 131.394531 313.546875 131.394531 314.105469 131.957031 Z";
const ARC =
  "M 335.855469 120.449219 C 337.339844 122.148438 337.339844 124.683594 335.855469 126.378906 C 335.625 126.644531 335.222656 126.671875 334.957031 126.441406 C 334.691406 126.210938 334.664062 125.808594 334.894531 125.542969 C 335.960938 124.324219 335.960938 122.503906 334.894531 121.285156 C 334.664062 121.019531 334.691406 120.617188 334.957031 120.386719 C 335.222656 120.15625 335.625 120.183594 335.855469 120.449219 Z";
const BADGE = { x: 329.652344, y: 123.414062, r: 3.504 };
const TIP = { x: 318.824219, y: 152.078125 };

const S = 1.9 / (152.08 - 119.59); // SVG units → world units (pin ≈ 1.9 tall)
const DEPTH = 4.2; // pin thickness in SVG units

function shapesOf(d: string) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
  return data.paths.flatMap((p) => SVGLoader.createShapes(p));
}

/** Extrude SVG shapes, convert to world space (y up, tip at the origin) and centre the depth on z = 0. */
function extrude(shapes: THREE.Shape[], depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 5,
    curveSegments: 28,
  });
  g.translate(-TIP.x, -TIP.y, -depth / 2);
  // Flip y (SVG is y-down) and z together so the winding, and the normals, stay correct.
  g.scale(S, -S, -S);
  g.computeVertexNormals();
  return g;
}

function mapTexture() {
  const N = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d")!;
  g.fillStyle = CLOUD;
  g.fillRect(0, 0, N, N);

  // Lagoon sweeping across the lower half.
  g.fillStyle = "#CFE8EC";
  g.beginPath();
  g.moveTo(0, N * 0.78);
  g.bezierCurveTo(N * 0.25, N * 0.66, N * 0.45, N * 0.9, N * 0.7, N * 0.76);
  g.bezierCurveTo(N * 0.85, N * 0.68, N * 0.95, N * 0.74, N, N * 0.7);
  g.lineTo(N, N);
  g.lineTo(0, N);
  g.closePath();
  g.fill();

  // City blocks on a slightly rotated grid.
  g.save();
  g.translate(N / 2, N / 2);
  g.rotate(-0.32);
  g.translate(-N / 2, -N / 2);
  let seed = 11;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cell = 64;
  for (let x = -N * 0.3; x < N * 1.3; x += cell) {
    for (let y = -N * 0.3; y < N * 1.3; y += cell) {
      const tone = rand();
      g.fillStyle = tone > 0.86 ? "#C6EBD1" : tone > 0.6 ? MINT : "#E9F1EC";
      g.beginPath();
      g.roundRect(x + 7, y + 7, cell - 14, cell - 14, 6);
      g.fill();
    }
  }
  // Major roads.
  g.strokeStyle = "#FFFFFF";
  g.lineCap = "round";
  g.lineWidth = 16;
  for (const x of [N * 0.18, N * 0.56, N * 0.94]) {
    g.beginPath();
    g.moveTo(x, -N * 0.3);
    g.lineTo(x, N * 1.3);
    g.stroke();
  }
  for (const y of [N * 0.3, N * 0.62]) {
    g.beginPath();
    g.moveTo(-N * 0.3, y);
    g.lineTo(N * 1.3, y);
    g.stroke();
  }
  g.restore();

  // A ring road, like a city expressway.
  g.strokeStyle = "#FFFFFF";
  g.lineWidth = 18;
  g.beginPath();
  g.ellipse(N * 0.5, N * 0.45, N * 0.34, N * 0.26, -0.2, 0.3, Math.PI * 1.75);
  g.stroke();
  g.strokeStyle = LINE;
  g.lineWidth = 2;
  g.stroke();

  // Fine map grid, as in the SafeNG app.
  g.strokeStyle = "rgba(11,77,42,0.08)";
  g.lineWidth = 1;
  for (let i = 0; i < N; i += 48) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i, N);
    g.moveTo(0, i);
    g.lineTo(N, i);
    g.stroke();
  }

  // Edge vignette so the disc reads as a lens on the city.
  const vg = g.createRadialGradient(N / 2, N / 2, N * 0.3, N / 2, N / 2, N * 0.5);
  vg.addColorStop(0, "rgba(11,77,42,0)");
  vg.addColorStop(1, "rgba(11,77,42,0.14)");
  g.fillStyle = vg;
  g.fillRect(0, 0, N, N);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const easeOutBack = (x: number, k = 1.9) => 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

/** A drop that lands at t = 0.45 with a short settle, all inside 800 ms. */
function dropY(t: number) {
  if (t <= 0) return 2.4;
  if (t < 0.45) {
    const k = t / 0.45;
    return 2.4 * (1 - k * k);
  }
  const k = clamp01((t - 0.45) / 0.35);
  return Math.sin(k * Math.PI) * 0.12 * (1 - k);
}

export async function createPin(host: HTMLElement, opts: ShowpieceOptions): Promise<ShowpieceHandle> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.domElement.className = "absolute inset-0 block h-full w-full";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const target = new THREE.Vector3(0, 0.62, 0);

  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(3, 6, 4);
  scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.3));

  // ---- the world: a map disc that the pin stands on -----------------------
  const world = new THREE.Group();
  scene.add(world);

  const MAP_R = 2.3;
  const mapTex = mapTexture();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(MAP_R, MAP_R, 0.16, 128, 1), [
    new THREE.MeshStandardMaterial({ color: VERIFIED, roughness: 0.5, envMapIntensity: 0.6 }),
    new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.85, envMapIntensity: 0.4 }),
    new THREE.MeshStandardMaterial({ color: VERIFIED_DARK, roughness: 0.6 }),
  ]);
  disc.position.y = -0.08;
  world.add(disc);

  // Thin Ng-mint rim on the top edge.
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(MAP_R, 0.018, 8, 160),
    new THREE.MeshStandardMaterial({ color: NG_MINT, roughness: 0.4 }),
  );
  rim.rotation.x = Math.PI / 2;
  world.add(rim);

  // Other reports on the map: verified (green) and one live alert (red).
  const dotGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.04, 24);
  const greenMat = new THREE.MeshStandardMaterial({ color: CIVIC, roughness: 0.4 });
  const redMat = new THREE.MeshStandardMaterial({ color: ALERT, roughness: 0.4, emissive: ALERT, emissiveIntensity: 0.15 });
  const reports: [number, number, boolean][] = [
    [-1.3, -0.6, false],
    [-0.7, 1.1, false],
    [1.2, 0.9, false],
    [0.9, -1.25, false],
    [-1.55, 0.55, false],
    [1.55, -0.3, true],
  ];
  const ringGeo = new THREE.RingGeometry(0.9, 1, 64);
  const pulses: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; offset: number }[] = [];
  for (const [x, z, live] of reports) {
    const d = new THREE.Mesh(dotGeo, live ? redMat : greenMat);
    d.position.set(x, 0.02, z);
    world.add(d);
    if (live) {
      for (let i = 0; i < 2; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: ALERT, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
        const ring = new THREE.Mesh(ringGeo, mat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(x, 0.011, z);
        world.add(ring);
        pulses.push({ mesh: ring, mat, offset: i * 0.5 });
      }
    }
  }

  // Landing ripple under the pin.
  const rippleMats = [0, 1].map(
    () => new THREE.MeshBasicMaterial({ color: CIVIC, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  );
  const ripples = rippleMats.map((m) => {
    const r = new THREE.Mesh(ringGeo, m);
    r.rotation.x = -Math.PI / 2;
    r.position.y = 0.012;
    world.add(r);
    return r;
  });

  // Soft contact shadow under the pin.
  const sc = document.createElement("canvas");
  sc.width = sc.height = 128;
  const sg = sc.getContext("2d")!;
  const rg = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, "rgba(7,58,31,0.45)");
  rg.addColorStop(1, "rgba(7,58,31,0)");
  sg.fillStyle = rg;
  sg.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(sc);
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.006;
  world.add(shadow);

  // ---- the pin ------------------------------------------------------------
  const pin = new THREE.Group(); // drop + bob
  const pinSpin = new THREE.Group(); // gentle independent sway
  pin.add(pinSpin);
  world.add(pin);

  const pinMat = new THREE.MeshPhysicalMaterial({ color: CIVIC, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 0.9 });
  const whiteMat = new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", roughness: 0.3, clearcoat: 0.4 });
  const badgeMat = new THREE.MeshPhysicalMaterial({ color: ALERT, roughness: 0.3, clearcoat: 0.6, emissive: ALERT, emissiveIntensity: 0.08 });

  const pinGeo = extrude(shapesOf(PIN), DEPTH, 0.7);
  pinSpin.add(new THREE.Mesh(pinGeo, pinMat));

  // The check sits proud of both faces, pivoting from where the stroke starts
  // so it can "draw in" from the left.
  const checkStart = new THREE.Vector3((312.1 - TIP.x) * S, -(133 - TIP.y) * S, 0);
  const checkGeo = extrude(shapesOf(CHECK), 0.9, 0.25);
  checkGeo.translate(-checkStart.x, -checkStart.y, 0);
  const checks = [0, Math.PI].map((turn) => {
    // The back copy is the front one turned about the pin's centre line, so it
    // sits in the same place and reads the right way round from behind.
    const face = new THREE.Group();
    face.rotation.y = turn;
    const pivot = new THREE.Group();
    pivot.position.set(checkStart.x, checkStart.y, (DEPTH / 2 + 0.7) * S + 0.004);
    pivot.add(new THREE.Mesh(checkGeo, whiteMat));
    face.add(pivot);
    pinSpin.add(face);
    return pivot;
  });

  // Alert badge and its signal arc, in the notch at the top right.
  const badgeShape = new THREE.Shape().absarc(BADGE.x, BADGE.y, BADGE.r, 0, Math.PI * 2, false);
  const badgeGeo = extrude([badgeShape], DEPTH, 0.7);
  const badgeCentre = new THREE.Vector3((BADGE.x - TIP.x) * S, -(BADGE.y - TIP.y) * S, 0);
  badgeGeo.translate(-badgeCentre.x, -badgeCentre.y, 0);
  const badge = new THREE.Mesh(badgeGeo, badgeMat);
  badge.position.copy(badgeCentre);
  pinSpin.add(badge);

  const arcMat = new THREE.MeshPhysicalMaterial({ color: ALERT, roughness: 0.35, transparent: true, opacity: 1 });
  const arcGeo = extrude(shapesOf(ARC), DEPTH * 0.6, 0.35);
  arcGeo.translate(-badgeCentre.x, -badgeCentre.y, 0);
  const arc = new THREE.Mesh(arcGeo, arcMat);
  arc.position.copy(badgeCentre);
  pinSpin.add(arc);

  world.rotation.y = -0.45;

  // ---- the confirm sequence -------------------------------------------------
  let seqT = opts.reducedMotion ? 10 : -0.25; // seconds since the drop started
  const replay = () => {
    seqT = opts.reducedMotion ? 10 : 0;
  };
  const applySequence = (t: number) => {
    pin.position.y = dropY(t);
    // Squash on landing.
    const land = clamp01((t - 0.45) / 0.2);
    const squash = t > 0.45 ? Math.sin(land * Math.PI) * 0.08 : 0;
    pin.scale.set(1 + squash, 1 - squash, 1 + squash);
    // Check draws in 0.45 → 0.65.
    const c = easeOutCubic(clamp01((t - 0.45) / 0.2));
    checks.forEach((ch) => ch.scale.set(Math.max(0.001, c), Math.max(0.001, Math.min(1, c * 1.4)), 1));
    // Badge pops 0.6 → 0.75.
    const b = clamp01((t - 0.6) / 0.15);
    badge.scale.setScalar(Math.max(0.001, b === 0 ? 0 : easeOutBack(b)));
    // Arc follows 0.7 → 0.8.
    const a = clamp01((t - 0.7) / 0.1);
    arc.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * a));
    arcMat.opacity = a;
    arc.visible = a > 0.01;
    // Shadow grows as the pin falls.
    const h = pin.position.y;
    shadow.scale.setScalar(0.55 + 0.45 * (1 - Math.min(1, h / 2.4)));
    shadowMat.opacity = 1 - Math.min(0.8, h / 2.4);
    // Two ripples from the landing.
    ripples.forEach((r, i) => {
      const k = clamp01((t - 0.45 - i * 0.18) / 0.9);
      r.scale.setScalar(0.12 + k * 1.1);
      rippleMats[i].opacity = k > 0 && k < 1 ? (1 - k) * 0.55 : 0;
    });
  };
  applySequence(opts.reducedMotion ? 10 : 0);

  // ---- interaction --------------------------------------------------------
  const idleYaw = opts.reducedMotion ? 0 : 0.18;
  let velYaw = idleYaw;
  let pitch = 0.42; // camera elevation (radians)
  let velPitch = 0;
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let lastY = 0;
  let lastT = 0;
  const pointer = new THREE.Vector2();
  const el = renderer.domElement;
  el.style.touchAction = "pan-y";
  el.style.cursor = "grab";

  const onDown = (e: PointerEvent) => {
    dragging = true;
    moved = 0;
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
    moved += Math.abs(dx) + Math.abs(dy);
    world.rotation.y += dx * 0.01;
    pitch = THREE.MathUtils.clamp(pitch + dy * 0.004, 0.12, 0.95);
    velYaw = (dx * 0.01) / dt;
    velPitch = (dy * 0.004) / dt;
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = now;
  };
  const onUp = (e: PointerEvent) => {
    if (dragging && moved < 6) replay(); // a click or tap, not a drag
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
  let dist = 8.6;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    dist = w / h < 1.5 ? 10.6 : 8.6;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const placeCamera = () => {
    const p = pitch + pointer.y * 0.06;
    camera.position.set(Math.sin(pointer.x * 0.08) * dist * 0.15, target.y + Math.sin(p) * dist, Math.cos(p) * dist);
    camera.lookAt(target);
  };

  let active = true;
  let raf = 0;
  let prev = performance.now();
  let clock = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    clock += dt;
    if (!dragging) {
      velYaw += (idleYaw - velYaw) * (1 - Math.exp(-dt * 1.4));
      velPitch *= Math.exp(-dt * 3);
      world.rotation.y += velYaw * dt;
      pitch = THREE.MathUtils.clamp(pitch + velPitch * dt, 0.12, 0.95);
      pitch += (0.42 - pitch) * (1 - Math.exp(-dt * 0.8));
    }
    if (seqT < 2) {
      seqT += dt;
      applySequence(seqT);
    }
    if (!opts.reducedMotion) {
      // Live alert pulses on the map; the signal arc breathes.
      pulses.forEach((p) => {
        const k = ((clock * 0.8 + p.offset) % 1 + 1) % 1;
        p.mesh.scale.setScalar(0.08 + k * 0.32);
        p.mat.opacity = (1 - k) * 0.6;
      });
      if (seqT >= 0.8) arcMat.opacity = 0.75 + Math.sin(clock * 3) * 0.25;
      pinSpin.rotation.y = Math.sin(clock * 0.7) * 0.06;
    }
    placeCamera();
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
  placeCamera();
  renderer.render(scene, camera);
  start();
  opts.onReady?.();

  return {
    nudge(yaw, p = 0) {
      velYaw += yaw;
      velPitch += p * 0.4;
    },
    action: replay,
    setActive(a) {
      const was = active;
      active = a;
      // Replay the drop each time the piece scrolls back into view.
      if (a && !was) replay();
      onVis();
    },
    dispose() {
      stop();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      mapTex.dispose();
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      el.remove();
    },
  };
}
