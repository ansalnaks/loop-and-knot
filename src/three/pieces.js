import * as THREE from 'three';
import { stitchMaterial, disposeObject } from './textures.js';

/*
 * 3D crochet models for the product cards. One shared renderer draws every card:
 * a fixed full-screen canvas, scissored to each card's image area.
 */

const metal = () => new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 0.6, roughness: 0.35 });

function scrunchie(colors, ruffles) {
  const R = 1;
  const r = 0.44;
  const geo = new THREE.TorusGeometry(R, r, 48, 160);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const th = Math.atan2(v.y, v.x);
    const cx = Math.cos(th) * R;
    const cy = Math.sin(th) * R;
    const k = 1 + 0.2 * Math.sin(th * ruffles);
    pos.setXYZ(i, cx + (v.x - cx) * k, cy + (v.y - cy) * k, v.z * k);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, stitchMaterial(colors, [14, 2]));
  m.scale.setScalar(0.9);
  return m;
}

function daisy() {
  const g = new THREE.Group();
  const pm = stitchMaterial(['#FFFFFF', '#D4D9DD', '#F4F5F6'], [2, 2]);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), pm);
    m.position.set(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0);
    m.rotation.z = a;
    m.scale.set(1, 0.3, 0.22);
    g.add(m);
  }
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), stitchMaterial(['#F2B544', '#C98A1F', '#FFD966'], [2, 2]));
  c.scale.set(1, 1, 0.6);
  c.position.z = 0.05;
  g.add(c);
  g.scale.setScalar(0.85);
  return g;
}

function tote() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.82, 1.2, 4, 1), stitchMaterial(['#2F7D5B', '#1D5A40', '#4FA882'], [4, 2]));
  body.rotation.y = Math.PI / 4;
  body.position.y = -0.15;
  g.add(body);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.12, 4, 1), stitchMaterial(['#1F5C43', '#143F2E', '#2F7D5B'], [4, 1]));
  rim.rotation.y = Math.PI / 4;
  rim.position.y = 0.5;
  g.add(rim);
  const hm = stitchMaterial(['#6B4529', '#472D1A', '#8A5E3B'], [6, 1]);
  [1, -1].forEach((s) => {
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 10, 28, Math.PI), hm);
    h.position.set(0, 0.55, s * 0.62);
    g.add(h);
  });
  g.scale.setScalar(0.95);
  return g;
}

function charm() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.85, 40, 28), stitchMaterial(['#7C6CF0', '#5546C4', '#A99DFF'], [8, 4]));
  b.position.y = -0.2;
  g.add(b);
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 12, 24), metal());
  r1.position.y = 0.74;
  g.add(r1);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.04, 12, 24), metal());
  r2.position.y = 1.08;
  r2.rotation.y = Math.PI / 2;
  g.add(r2);
  return g;
}

function pouch() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.SphereGeometry(1, 44, 30), stitchMaterial(['#3A9BD1', '#2272A3', '#6EC0EC'], [8, 4]));
  b.scale.set(1, 0.92, 0.52);
  b.position.y = -0.25;
  g.add(b);
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 12, 24), metal());
  r1.position.y = 0.72;
  g.add(r1);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.04, 12, 24), metal());
  r2.position.y = 1.06;
  r2.rotation.y = Math.PI / 2;
  g.add(r2);
  g.scale.setScalar(0.95);
  return g;
}

// tx = forward tilt; swing = sway instead of a full turn (flat pieces look thin edge-on).
const KINDS = [
  { make: () => scrunchie(['#C2185B', '#86103C', '#EE5E92'], 16), tx: 0.95, swing: true },
  { make: daisy, tx: -0.3, swing: true },
  { make: tote, tx: 0.25 },
  { make: charm, tx: 0.05 },
  { make: () => scrunchie(['#F28B50', '#C2602A', '#FFB27E'], 12), tx: 0.95, swing: true },
  { make: pouch, tx: 0.05 },
];

const backOut = (x) => { x = Math.min(1, Math.max(0, x)); const c1 = 1.70158; const c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };

export function createPieces({ reduce = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.id = 'gl2';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    canvas.remove();
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.85;
  renderer.setClearColor(0x000000, 0);
  renderer.setScissorTest(true);

  let W = 0;
  let H = 0;
  const size = () => { W = window.innerWidth; H = window.innerHeight; renderer.setSize(W, H, false); };
  size();
  window.addEventListener('resize', size);

  let px = -1;
  let py = -1;
  const onMove = (e) => { px = e.clientX; py = e.clientY; };
  const onLeave = () => { px = -1; py = -1; };
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerleave', onLeave);

  const items = new Set();

  function add(el, kindIndex, phase = 0) {
    const k = KINDS[kindIndex % KINDS.length];
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9a8a80, 0.75));
    const d = new THREE.DirectionalLight(0xffffff, 1.0);
    d.position.set(2.5, 4, 5);
    scene.add(d);
    const p = new THREE.PointLight(0xffd2b0, 0.5, 20);
    p.position.set(-3, -1, 3);
    scene.add(p);
    const cam = new THREE.PerspectiveCamera(35, 4 / 3, 0.1, 30);
    cam.position.set(0, 0, 5.6);
    const spin = new THREE.Group();
    const tilt = new THREE.Group();
    tilt.add(k.make());
    spin.add(tilt);
    scene.add(spin);
    const item = { el, scene, cam, spin, tilt, baseX: k.tx, swing: !!k.swing, phase: phase + kindIndex * 0.7, start: null, hover: 0, mx: 0, my: 0, rot: 0 };
    items.add(item);
    return () => { items.delete(item); disposeObject(scene); };
  }

  let raf = 0;
  let last = performance.now();
  let disposed = false;
  function loop(now) {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now / 1000;
    const sy = window.pageYOffset || 0;
    renderer.setScissor(0, 0, W, H);
    renderer.setViewport(0, 0, W, H);
    renderer.clear();
    items.forEach((it) => {
      const r = it.el.getBoundingClientRect();
      if (r.width < 2 || r.bottom < 0 || r.top > H || r.right < 0 || r.left > W) return;
      if (it.start === null) it.start = t;
      const k = backOut((t - it.start) / 0.9);
      const inside = px >= r.left && px <= r.right && py >= r.top && py <= r.bottom;
      it.hover += ((inside ? 1 : 0) - it.hover) * 0.12;
      it.mx += ((inside ? (px - r.left) / r.width - 0.5 : 0) - it.mx) * 0.12;
      it.my += ((inside ? (py - r.top) / r.height - 0.5 : 0) - it.my) * 0.12;
      it.rot += dt * (reduce ? 0 : 0.45 + it.hover * 1.1);
      if (it.swing) {
        const a = it.rot * 1.3 + it.phase + sy * 0.004;
        it.spin.rotation.y = Math.sin(a) * 0.8 + it.mx * 0.7;
        it.tilt.rotation.z = Math.cos(a) * 0.12;
      } else {
        it.spin.rotation.y = it.rot + sy * 0.0035 + it.mx * 0.9 + it.phase;
      }
      it.tilt.rotation.x = it.baseX + it.my * 0.6;
      it.spin.scale.setScalar(Math.max(0.001, k) * (1 + 0.08 * it.hover));
      const x = r.left;
      const y = H - r.bottom;
      renderer.setViewport(x, y, r.width, r.height);
      renderer.setScissor(x, y, r.width, r.height);
      it.cam.aspect = r.width / r.height;
      it.cam.updateProjectionMatrix();
      renderer.render(it.scene, it.cam);
    });
  }
  raf = requestAnimationFrame(loop);
  document.documentElement.classList.add('has3d');

  return {
    add,
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      items.forEach((it) => disposeObject(it.scene));
      items.clear();
      renderer.dispose();
      canvas.remove();
      document.documentElement.classList.remove('has3d');
    },
  };
}
