import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { drawFront, drawSide, drawFoil } from './label.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping;
const env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.5, ...o });
const mesh = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; };

function carton(p, w, h, d) {
  const side = std({ map: tex(drawSide(p, d, h, h > d)) }), top = std({ map: tex(drawSide(p, w, d, false)) });
  const front = std({ map: tex(drawFront(p, w, h)), roughness: 0.42 });
  const m = mesh(new RoundedBoxGeometry(w, h, d, 3, 0.09), [side, side, top, top, front, front]);
  m.position.y = h / 2;
  return m;
}

function strip(p, capsule) {
  const g = new THREE.Group(), w = 10, d = 4.2;
  const foil = tex(drawFoil(p, w, d));
  const base = mesh(new RoundedBoxGeometry(w, 0.08, d, 2, 0.04), std({ map: foil, metalness: 0.55, roughness: 0.32 }));
  base.position.y = 0.05; g.add(base);
  const { main, accent } = p.pack3d;
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x = -4 + i * 2, z = -1 + j * 2;
    if (capsule) {
      [[main, -1], [accent, 1]].forEach(([c, s]) => {
        const half = mesh(new THREE.CapsuleGeometry(0.42, 0.5, 8, 20), std({ color: c, roughness: 0.18 }));
        half.rotation.z = Math.PI / 2; half.position.set(x + s * 0.26, 0.32, z); half.scale.setScalar(s > 0 ? 0.99 : 1); g.add(half);
      });
    } else {
      const pill = mesh(new THREE.SphereGeometry(0.66, 28, 18), std({ color: '#f1ece0', roughness: 0.25 }));
      pill.scale.y = 0.42; pill.position.set(x, 0.16, z); g.add(pill);
    }
  }
  return g;
}

const lathe = (pts, m) => mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 64), m);

function wrapLabel(p, r, h, y) {
  // front artwork sits on the camera-facing third of the cylinder
  const arc = 2.3, m = mesh(new THREE.CylinderGeometry(r, r, h, 64, 1, true, -arc / 2, arc), std({ map: tex(drawFront(p, r * arc, h)), roughness: 0.45 }));
  const back = mesh(new THREE.CylinderGeometry(r - 0.005, r - 0.005, h, 64, 1, true), std({ color: p.pack3d.main }));
  const g = new THREE.Group(); g.add(back, m); g.position.y = y; return g;
}

function bottle(p, s = 1) {
  const g = new THREE.Group();
  const amber = p.category === 'cold-allergy' || p.name.startsWith('Antiseptic') ? '#5a2408' : '#e9edf2';
  g.add(lathe([[0, 0], [2.2, 0], [2.4, 0.2], [2.4, 7.2], [2.2, 7.9], [1.2, 8.7], [1, 9], [1, 9.6]], std({ color: amber, roughness: 0.12, metalness: 0.05 })));
  g.add(wrapLabel(p, 2.43, 5.6, 3.8));
  const cap = lathe([[0, 11], [1.15, 11], [1.25, 10.85], [1.25, 9.35], [0, 9.35]].reverse(), std({ color: p.pack3d.main, roughness: 0.35 })); g.add(cap);
  for (let i = 0; i < 36; i++) { const r = mesh(new THREE.BoxGeometry(0.06, 1.2, 0.08), std({ color: p.pack3d.main })); const a = i / 36 * 6.283; r.position.set(Math.cos(a) * 1.26, 10.1, Math.sin(a) * 1.26); r.rotation.y = -a; g.add(r); }
  g.scale.setScalar(s); return g;
}

function dropper(p) {
  const g = new THREE.Group();
  g.add(lathe([[0, 0], [1.4, 0], [1.5, 0.15], [1.5, 4], [1.3, 4.5], [0.7, 4.8], [0.7, 5]], std({ color: '#f4f6fa', roughness: 0.3 })));
  g.add(wrapLabel(p, 1.52, 3.2, 2.1));
  g.add(lathe([[0.85, 4.9], [0.85, 6], [0.5, 6.4], [0.34, 8], [0, 8.1]], std({ color: p.pack3d.main, roughness: 0.35 })));
  return g;
}

function vial(p) {
  const g = new THREE.Group();
  const glass = new THREE.MeshStandardMaterial({ color: '#dcebf5', roughness: 0.05, transparent: true, opacity: 0.42 });
  const inner = lathe([[0, 0.12], [1.32, 0.12], [1.32, 2.2], [0, 2.2]], std({ color: '#fdfdfb', roughness: 0.7 })); g.add(inner);
  g.add(lathe([[0, 0], [1.4, 0], [1.5, 0.15], [1.5, 4], [1.2, 4.6], [0.75, 4.9], [0.75, 5.2]], glass));
  g.add(wrapLabel(p, 1.52, 2.3, 1.75));
  g.add(lathe([[0.95, 5], [0.95, 5.9], [0, 5.9]], std({ color: '#d3d8df', metalness: 0.9, roughness: 0.25 })));
  g.add(lathe([[0.9, 5.9], [0.9, 6.15], [0, 6.15]], std({ color: p.pack3d.main, roughness: 0.3 })));
  return g;
}

function tube(p) {
  const L = 11, R = 1.35, U = 64, V = 24, pos = [], uv = [], idx = [];
  for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) {
    const t = j / V, a = i / U * Math.PI * 2, e = Math.pow(t, 1.3);
    const rz = R * (1 - e) + 0.06 * e, rx = R * (1 - e) + R * 1.5 * e;
    pos.push(Math.sin(a) * rx, -Math.cos(a) * rz * -1, L * (t - 0.5)); uv.push(t, i / U + 0.14);
  }
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const a = j * (U + 1) + i, b = a + U + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const art = drawFront(p, L, 3.4), full = document.createElement('canvas');
  full.width = art.width; full.height = art.height * 2.5; const x = full.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, full.width, full.height);
  x.drawImage(art, 0, 0); x.drawImage(art, 0, full.height - art.height); // both sides of the seam
  const top = document.createElement('canvas'); top.width = full.width; top.height = full.height;
  const tctx = top.getContext('2d'); tctx.fillStyle = '#fff'; tctx.fillRect(0, 0, top.width, top.height);
  // a=0 faces up: centre the artwork there
  tctx.drawImage(art, 0, -art.height / 2); tctx.drawImage(art, 0, top.height - art.height / 2);
  const g = new THREE.Group(), t = tex(top); t.wrapT = THREE.RepeatWrapping;
  g.add(mesh(geo, std({ map: t, roughness: 0.3, side: THREE.DoubleSide })));
  const cap = mesh(new THREE.CylinderGeometry(1.1, 1.3, 2, 40), std({ color: p.pack3d.main, roughness: 0.35 }));
  cap.rotation.x = -Math.PI / 2; cap.position.z = -L / 2 - 0.9; g.add(cap);
  g.rotation.y = Math.PI / 2; g.position.y = R;
  const o = new THREE.Group(); o.add(g); return o;
}

function sachet(p) {
  const w = 8.4, h = 11, geo = new THREE.PlaneGeometry(w, h, 40, 50), q = geo.attributes.position;
  for (let i = 0; i < q.count; i++) { const u = q.getX(i) / w * 2, v = q.getY(i) / h * 2; const b = Math.max(0, 1 - Math.pow(Math.abs(u), 4)) * Math.max(0, 1 - Math.pow(Math.abs(v), 5)); q.setZ(i, b * 0.9 + Math.sin(u * 9 + v * 4) * 0.035 * b); }
  geo.computeVertexNormals();
  const m = mesh(geo, std({ map: tex(drawFront(p, w, h)), roughness: 0.5, side: THREE.DoubleSide }));
  m.position.y = h / 2; m.rotation.x = -0.12; const g = new THREE.Group(); g.add(m); return g;
}

const place = (o, x, z, ry = 0) => { const g = new THREE.Group(); g.add(o); g.position.set(x, 0, z); g.rotation.y = ry; return g; };

function product(p) {
  const g = new THREE.Group(), s = p.pack3d.shape;
  if (s === 'b') g.add(place(carton(p, 12, 6.4, 2.8), 0, -1.6, 0.42), place(strip(p), 0.6, 3.6, 0.16));
  if (s === 'c') g.add(place(carton(p, 7.6, 10.4, 3), -0.8, -1.6, 0.42), place(strip(p, true), 1, 3.6, 0.16));
  if (s === 's') g.add(place(carton(p, 5.8, 11.8, 5), -2.9, -1.8, 0.42), place(bottle(p), 3, 1.4, -0.1));
  if (s === 'd') g.add(place(carton(p, 4.4, 8.6, 4), -2.2, -1.2, 0.42), place(dropper(p), 2.2, 1.6, -0.1));
  if (s === 'v') g.add(place(carton(p, 5, 8, 4.6), -2.3, -1.4, 0.42), place(vial(p), 2.2, 1.6, -0.1));
  if (s === 't') g.add(place(carton(p, 13, 3.8, 3.4), 0, -1.8, 0.3), place(tube(p), 0.6, 3, 0.14));
  if (s === 'p') g.add(place(sachet(p), -1.2, -1.2, 0.25), place(sachet(p), 2, 1, -0.12));
  return g;
}

function facing(p) { // single pack, facing out, for the shelf
  const s = p.pack3d.shape;
  if (s === 'b') return [carton(p, 12, 6.4, 5), 12];
  if (s === 'c') return [carton(p, 7.6, 10.4, 5), 7.6];
  if (s === 's') return [bottle(p, 1.15), 5.6];
  if (s === 'd') return [carton(p, 4.6, 9, 4), 4.6];
  if (s === 'v') return [carton(p, 5.4, 8.6, 4.6), 5.4];
  if (s === 't') return [carton(p, 14, 4, 4), 14];
  return [sachet(p), 8.4];
}

function lights(scene, span) {
  scene.environment = env; scene.environmentIntensity = 0.62;
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * 6.283, l = new THREE.DirectionalLight('#fff', 1.45 / 11);
    l.position.set(-7 + Math.cos(a) * (i % 2 ? 7 : 3.5), 42, 17 + Math.sin(a) * (i % 2 ? 7 : 3.5)); l.castShadow = true;
    l.shadow.mapSize.set(1024, 1024); l.shadow.radius = 5; l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03;
    Object.assign(l.shadow.camera, { left: -span, right: span, top: 22, bottom: -22, near: 1, far: 100 });
    scene.add(l);
  }
}
const dispose = (s) => s.traverse((o) => { o.geometry?.dispose(); [o.material].flat().forEach((m) => { m?.map?.dispose(); m?.dispose?.(); }); });

window.renderPack = (p, size) => {
  const scene = new THREE.Scene(); lights(scene, 16);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.3, color: '#0d1b4c' }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const g = product(p); scene.add(g);
  const cam = new THREE.PerspectiveCamera(20, 1, 1, 200);
  const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
  const dist = Math.max(s.x * 1.12, s.y * 1.3, 11) / (2 * Math.tan(10 * Math.PI / 180)) + s.z / 2;
  cam.position.set(c.x, c.y + dist * 0.34, c.z + dist * 0.95); cam.lookAt(c.x, c.y - 0.4, c.z);
  renderer.setSize(size, size, false); renderer.render(scene, cam);
  const url = renderer.domElement.toDataURL('image/png'); dispose(scene); return url;
};

window.renderShelf = (list, W, H, span) => {
  const scene = new THREE.Scene(); lights(scene, span / 2 + 6);
  const items = list.map((p) => [...facing(p), p]);
  const gap = 0.9, total = items.reduce((s, i) => s + i[1] + gap, 0); let x = -total / 2;
  const board = mesh(new RoundedBoxGeometry(span * 1.4, 1.5, 14, 3, 0.12), std({ color: '#ffffff', roughness: 0.6 })); board.position.set(0, -0.75, 0); scene.add(board);
  items.forEach(([o, w, p], i) => {
    const pos = place(o, x + w / 2, 1.5, Math.sin(i * 12.9) * 0.05); scene.add(pos);
    if (p.pack3d.shape !== 's' && i % 3 !== 1) { const [b] = facing(p); scene.add(place(b, x + w / 2 + 0.2, -3.6, 0)); }
    if (p.pack3d.shape === 'b' && i % 2 === 0) { const [b] = facing(p); b.position.y += 6.4; scene.add(place(b, x + w / 2 - 0.3, 1.2, 0.05)); }
    if (p.pack3d.shape === 't') { const [b] = facing(p); b.position.y += 4; scene.add(place(b, x + w / 2 + 0.2, 1.2, -0.04)); }
    x += w + gap;
  });
  const cam = new THREE.PerspectiveCamera(6, W / H, 10, 3000), dist = span / (2 * Math.tan(3 * Math.PI / 180) * (W / H));
  const viewH = span * H / W;
  cam.position.set(0, viewH / 2 - 1.6 + dist * 0.08, dist); cam.lookAt(0, viewH / 2 - 1.6, 0);
  renderer.setSize(W, H, false); renderer.render(scene, cam);
  const url = renderer.domElement.toDataURL('image/png'); dispose(scene); return [url, total];
};
window.ready = true;
