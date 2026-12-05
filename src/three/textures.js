import * as THREE from 'three';

// Little "V" crochet stitches drawn on a canvas, used as colour + bump map.
export function stitchTexture(base, dark, light) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  g.lineCap = 'round';
  g.lineWidth = 4.5;
  for (let y = 0; y < 16; y++) {
    for (let x = -1; x < 17; x++) {
      const ox = x * 16 + (y % 2 ? 8 : 0);
      const oy = y * 16;
      g.strokeStyle = light;
      g.beginPath(); g.moveTo(ox, oy + 1); g.lineTo(ox + 8, oy + 13); g.stroke();
      g.strokeStyle = dark;
      g.beginPath(); g.moveTo(ox + 16, oy + 1); g.lineTo(ox + 8, oy + 13); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 4;
  return t;
}

// Diagonal wound strands, used on the yarn ball.
export function strandTexture(base, dark, light) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  g.lineCap = 'round';
  for (let y0 = -256; y0 <= 256; y0 += 32) {
    g.lineWidth = 10; g.strokeStyle = light;
    g.beginPath(); g.moveTo(0, y0); g.lineTo(256, y0 + 256); g.stroke();
    g.lineWidth = 4; g.strokeStyle = dark;
    g.beginPath(); g.moveTo(0, y0 + 14); g.lineTo(256, y0 + 270); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 4;
  return t;
}

// Grey twisted-ply stripes along a thread. The material colour tints it.
export function twistTexture(len, tr) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#D8D8D8';
  g.fillRect(0, 0, 64, 64);
  g.lineCap = 'butt';
  for (let k = -1; k < 3; k++) {
    g.strokeStyle = '#FFFFFF'; g.lineWidth = 14;
    g.beginPath(); g.moveTo(-8, k * 32 + 40); g.lineTo(72, k * 32 - 40); g.stroke();
    g.strokeStyle = '#A9A9A9'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(-8, k * 32 + 54); g.lineTo(72, k * 32 - 26); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 4;
  t.repeat.set(Math.max(1, len / (tr * 2.6)), 1);
  return t;
}

export function stitchMaterial(colors, repeat) {
  const t = stitchTexture(colors[0], colors[1], colors[2]);
  t.repeat.set(repeat[0], repeat[1]);
  return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 2, roughness: 0.9, metalness: 0 });
}

export function disposeObject(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        if (m.bumpMap && m.bumpMap !== m.map) m.bumpMap.dispose();
        m.dispose();
      });
    }
  });
}
