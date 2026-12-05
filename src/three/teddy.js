import * as THREE from 'three';
import { strandTexture, twistTexture, disposeObject } from './textures.js';

/*
 * A teddy bear wound from thread. Every body part is one long thread that spirals
 * over an ellipsoid. Scroll progress (0 to 1) decides how much of each thread is drawn,
 * so scrolling back up unwinds it again. A hook rides the thread tip and a thread
 * runs back to a yarn ball that shrinks as yarn is used.
 */

const FOV = 32;
const CAM_Z = 9;
const RAD = 5; // radial segments of every thread tube

const TAN = '#C98A4B';
const CREAM = '#EAD2AB';
const PINK = '#E48F7C';
const ORANGE = '#E0540F';

// s and e are the scroll progress where each part starts and finishes winding.
const DEFS = [
  { c: [0, -0.35, 0], r: [0.95, 1.05, 0.85], col: TAN, tr: 0.05, s: 0.04, e: 0.2 },
  { c: [0, -0.3, 0.5], r: [0.6, 0.68, 0.42], col: CREAM, tr: 0.04, s: 0.2, e: 0.26 },
  { c: [-0.62, -1.2, 0.5], r: [0.4, 0.36, 0.55], col: TAN, tr: 0.045, s: 0.26, e: 0.32 },
  { c: [0.62, -1.2, 0.5], r: [0.4, 0.36, 0.55], col: TAN, tr: 0.045, s: 0.32, e: 0.38 },
  { c: [-1.02, -0.2, 0.2], r: [0.3, 0.56, 0.3], rot: 0.45, col: TAN, tr: 0.04, s: 0.38, e: 0.44 },
  { c: [1.02, -0.2, 0.2], r: [0.3, 0.56, 0.3], rot: -0.45, col: TAN, tr: 0.04, s: 0.44, e: 0.5 },
  { c: [0, 1.0, 0.05], r: [0.82, 0.74, 0.74], col: TAN, tr: 0.05, s: 0.5, e: 0.64 },
  { c: [-0.62, 1.62, 0], r: [0.3, 0.3, 0.2], col: TAN, tr: 0.035, s: 0.64, e: 0.68 },
  { c: [0.62, 1.62, 0], r: [0.3, 0.3, 0.2], col: TAN, tr: 0.035, s: 0.68, e: 0.72 },
  { c: [-0.62, 1.62, 0.12], r: [0.17, 0.17, 0.1], col: PINK, tr: 0.028, s: 0.72, e: 0.745 },
  { c: [0.62, 1.62, 0.12], r: [0.17, 0.17, 0.1], col: PINK, tr: 0.028, s: 0.745, e: 0.77 },
  { c: [0, 0.82, 0.62], r: [0.36, 0.28, 0.3], col: CREAM, tr: 0.035, s: 0.77, e: 0.8 },
  { kind: 'ring', col: ORANGE, tr: 0.045, s: 0.8, e: 0.89 },
  { c: [0.5, -0.05, 0.85], r: [0.2, 0.5, 0.1], rot: -0.12, col: ORANGE, tr: 0.04, s: 0.89, e: 0.92 },
  { kind: 'mouth', col: '#3A2418', tr: 0.018, s: 0.93, e: 0.95 },
];

export const PART_COUNT = DEFS.length;

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const backOut = (x) => { x = clamp(x, 0, 1); const c1 = 1.70158; const c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };

class FnCurve extends THREE.Curve {
  constructor(fn) {
    super();
    this.fn = fn;
    this.arcLengthDivisions = 800;
  }
  getPoint(t, target) {
    return (target || new THREE.Vector3()).copy(this.fn(t));
  }
}

// A spiral from pole to pole over an ellipsoid, N turns.
function ellipsoidFn(c, r, N, rot = 0) {
  const tmp = new THREE.Vector3();
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  return (t) => {
    const phi = Math.PI * t;
    const th = t * N * 2 * Math.PI;
    const x = r[0] * Math.sin(phi) * Math.cos(th);
    const y = r[1] * Math.cos(phi);
    const z = r[2] * Math.sin(phi) * Math.sin(th);
    return tmp.set(c[0] + x * cr - y * sr, c[1] + x * sr + y * cr, c[2] + z);
  };
}

// Thread coiled around a ring: the scarf.
function ringFn() {
  const tmp = new THREE.Vector3();
  const K = 26;
  const Rt = 0.2;
  return (t) => {
    const u = t * 2 * Math.PI;
    const v = t * K * 2 * Math.PI;
    const ox = Math.cos(u);
    const oz = Math.sin(u);
    const rr = Rt * Math.cos(v);
    const ry = Rt * Math.sin(v);
    return tmp.set(0.88 * ox + rr * ox * 0.9, 0.36 + ry, 0.78 * oz + rr * oz * 0.9);
  };
}

function mouthFn() {
  const tmp = new THREE.Vector3();
  return (t) => {
    const k = 2 * t - 1;
    return tmp.set(k * 0.2, 0.6 + 0.08 * k * k, 0.83);
  };
}

export function createTeddy({ panel, reduce = false }) {
  const state = { intro: 0, base: 0, scroll: 0 };
  const built = [];
  const faceMeshes = [];
  let ok = true;
  let ready = false;
  let disposed = false;
  let raf = 0;
  let captionCb = null;
  let partIndex = 0;
  let Pc = 0;
  let last = performance.now();

  let renderer; let scene; let camera; let ted; let ball; let hook; let tipCap; let threadMesh; let shadow;
  const canvas = document.createElement('canvas');
  canvas.className = 'gl';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'A teddy bear being wound from crochet thread as you scroll');
  panel.appendChild(canvas);

  const tipW = new THREE.Vector3();

  function resize() {
    if (!renderer) return;
    const w = Math.max(1, panel.clientWidth);
    const h = Math.max(1, panel.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.8;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 50);
    camera.position.z = CAM_Z;
    scene.add(new THREE.HemisphereLight(0xfff0e0, 0x6a4128, 0.45));
    const dl = new THREE.DirectionalLight(0xfff3e6, 0.95);
    dl.position.set(3, 5, 6);
    scene.add(dl);
    const pl = new THREE.PointLight(0xffb27a, 0.35, 30);
    pl.position.set(-4, -1, 4);
    scene.add(pl);
    ted = new THREE.Group();
    scene.add(ted);

    // yarn ball
    const bt = strandTexture('#D9601A', '#A8450F', '#F08A45');
    bt.repeat.set(8, 4);
    ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 48, 36),
      new THREE.MeshStandardMaterial({ map: bt, bumpMap: bt, bumpScale: 2, roughness: 0.9 })
    );
    scene.add(ball);

    // crochet hook
    hook = new THREE.Group();
    const brass = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.8, roughness: 0.3 });
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 1.5, 16), brass);
    handle.position.y = 0.95;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.4, 12), brass);
    shaft.position.y = 0.1;
    const head = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.018, 8, 14, Math.PI * 1.4), brass);
    head.rotation.z = 2.4;
    head.position.set(0.03, -0.02, 0);
    hook.add(handle, shaft, head);
    scene.add(hook);

    // thread from ball to hook, tip cap, soft shadow
    threadMesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ color: 0xd9601a, roughness: 0.9 }));
    scene.add(threadMesh);
    tipCap = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), new THREE.MeshStandardMaterial({ color: 0xd6a064, roughness: 0.9 }));
    scene.add(tipCap);
    const sc = document.createElement('canvas');
    sc.width = sc.height = 128;
    const sg = sc.getContext('2d');
    const gr = sg.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, 'rgba(60,30,15,.45)');
    gr.addColorStop(1, 'rgba(60,30,15,0)');
    sg.fillStyle = gr;
    sg.fillRect(0, 0, 128, 128);
    shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    scene.add(shadow);
    resize();
  } catch (e) {
    ok = false;
    canvas.remove();
  }

  function buildPart(d) {
    let fn; let segs;
    if (d.kind === 'ring') { fn = ringFn(); segs = 1000; }
    else if (d.kind === 'mouth') { fn = mouthFn(); segs = 60; }
    else {
      const avg = (d.r[0] + d.r[1] + d.r[2]) / 3;
      const N = Math.max(6, Math.round((Math.PI * avg) / (1.7 * d.tr)));
      fn = ellipsoidFn(d.c, d.r, N, d.rot);
      segs = N * 36;
    }
    const curve = new FnCurve(fn);
    const geo = new THREE.TubeGeometry(curve, segs, d.tr, RAD, false);
    const len = curve.getLength();
    const mat = new THREE.MeshStandardMaterial({ color: d.col, map: twistTexture(len, d.tr), roughness: 0.92, metalness: 0 });
    const mesh = new THREE.Mesh(geo, mat);
    geo.setDrawRange(0, 0);
    mesh.visible = false;
    ted.add(mesh);
    built.push({ d, curve, mesh, segs, color: new THREE.Color(d.col) });
  }

  function makeFace() {
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b1210, roughness: 0.25, metalness: 0.2 });
    const white = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pink = new THREE.MeshStandardMaterial({ color: 0xf4a9a0, roughness: 0.9 });
    const add = (geo, mat, x, y, z, start, sx = 1, sy = 1, sz = 1) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.scale.set(0.0001, 0.0001, 0.0001);
      ted.add(m);
      faceMeshes.push({ m, start, s: [sx, sy, sz] });
    };
    [-1, 1].forEach((sd, i) => {
      add(new THREE.SphereGeometry(0.09, 24, 16), dark, sd * 0.3, 1.1, 0.72, 0.92 + i * 0.005);
      add(new THREE.SphereGeometry(0.026, 12, 8), white, sd * 0.3 + 0.03, 1.13, 0.8, 0.925 + i * 0.005);
      add(new THREE.SphereGeometry(0.1, 20, 14), pink, sd * 0.5, 0.88, 0.6, 0.935 + i * 0.005, 1, 1, 0.5);
    });
    add(new THREE.SphereGeometry(0.1, 24, 16), dark, 0, 0.9, 0.91, 0.93, 1.2, 0.85, 0.9);
  }

  // Build one part per call so a loading screen can show real progress.
  function step() {
    if (!ok) return { progress: 1, done: true };
    if (partIndex < DEFS.length) {
      buildPart(DEFS[partIndex]);
      partIndex += 1;
      return { progress: partIndex / (DEFS.length + 1), done: false };
    }
    makeFace();
    ready = true;
    return { progress: 1, done: true };
  }

  function frame(now) {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    const target = Math.max(state.scroll, state.base);
    Pc += (target - Pc) * (1 - Math.exp(-dt * 7));
    if (Math.abs(target - Pc) < 0.0004) Pc = target;
    const P = Pc;
    if (captionCb) captionCb(P);
    if (!ready) return;

    const mobile = window.innerWidth <= 860;
    const halfH = Math.tan(((FOV / 2) * Math.PI) / 180) * CAM_Z;
    const halfW = halfH * camera.aspect;
    let fit = Math.min(1, (halfW * 2 * (mobile ? 0.8 : 0.72)) / 3.1);
    if (mobile) fit = Math.min(fit, 0.62);
    const I = state.intro;
    const tx = mobile ? 0 : halfW * 0.06;
    const ty = mobile ? -halfH * 0.28 : -halfH * 0.02;
    const bob = reduce ? 0 : Math.sin(now / 1100) * 0.03;

    const spin = smooth((P - 0.955) / 0.045) * Math.PI * 2;
    ted.rotation.y = -0.55 + P * 1.1 + spin + (reduce ? 0 : Math.sin(now / 1500) * 0.08);
    ted.position.set(tx, ty + bob, 0);
    ted.scale.setScalar(fit * Math.max(I, 0.0001));
    scene.updateMatrixWorld(true);

    // how much of each thread is drawn
    let active = null;
    let activeA = 0;
    for (let i = 0; i < built.length; i++) {
      const b = built[i];
      const d = b.d;
      const a = clamp((P - d.s) / (d.e - d.s), 0, 1);
      const n = Math.floor(a * b.segs);
      b.mesh.geometry.setDrawRange(0, n * RAD * 6);
      b.mesh.visible = n > 0;
      if (!active && a < 1 && P < 0.955 && (a > 0 || P <= d.s)) { active = b; activeA = a; }
    }
    for (let f = 0; f < faceMeshes.length; f++) {
      const fm = faceMeshes[f];
      const k = backOut((P - fm.start) / 0.03);
      fm.m.scale.set(Math.max(fm.s[0] * k, 0.0001), Math.max(fm.s[1] * k, 0.0001), Math.max(fm.s[2] * k, 0.0001));
    }

    // yarn ball shrinks as yarn is used
    const consume = clamp(P / 0.93, 0, 1);
    const bs = fit * (1 - 0.5 * consume) * I;
    const bx = mobile ? halfW * 0.55 : -Math.min(halfW * 0.7, 2.7);
    const by = mobile ? -halfH * 0.72 : -halfH * 0.62;
    ball.position.set(bx, by, 0.3);
    ball.scale.setScalar(Math.max(bs, 0.0001));
    ball.rotation.set(0.3, P * 34, 0.1);

    shadow.position.set(tx, ty - 1.78 * fit, 0);
    shadow.scale.setScalar(fit * I);
    shadow.material.opacity = clamp(P * 5, 0, 1);

    // hook, thread and tip cap follow the active thread tip
    if (active) {
      const tl = active.curve.getPointAt(Math.max(activeA, 0.0001));
      ted.localToWorld(tipW.copy(tl));
      hook.visible = true;
      hook.position.copy(tipW);
      hook.rotation.set(0.25, 0, -0.75);
      hook.scale.setScalar(fit * I);
      tipCap.visible = activeA > 0;
      tipCap.position.copy(tipW);
      tipCap.scale.setScalar(active.d.tr * fit * 1.05);
      tipCap.material.color.copy(active.color);
      const p0 = new THREE.Vector3(bx, by + 0.45 * bs, 0.3);
      const p2 = tipW.clone();
      const mid = p0.clone().add(p2).multiplyScalar(0.5);
      mid.y -= 0.5 * fit;
      mid.z += 0.5;
      const pts = [];
      for (let q = 0; q <= 14; q++) {
        const u = q / 14;
        const w = 1 - u;
        pts.push(new THREE.Vector3(
          w * w * p0.x + 2 * w * u * mid.x + u * u * p2.x,
          w * w * p0.y + 2 * w * u * mid.y + u * u * p2.y,
          w * w * p0.z + 2 * w * u * mid.z + u * u * p2.z
        ));
      }
      const ng = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.024 * fit, 5, false);
      threadMesh.geometry.dispose();
      threadMesh.geometry = ng;
      threadMesh.material.color.copy(active.color);
      threadMesh.visible = I > 0.05;
    } else {
      hook.visible = false;
      tipCap.visible = false;
      threadMesh.visible = false;
    }

    renderer.render(scene, camera);
  }

  if (ok) {
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(frame);
  }

  return {
    ok,
    state,
    step,
    resize,
    onCaption(cb) { captionCb = cb; },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      if (ok) {
        disposeObject(scene);
        renderer.dispose();
      }
      canvas.remove();
    },
  };
}
