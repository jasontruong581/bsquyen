import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';
import {MeshoptSimplifier} from 'meshoptimizer';

const [objDir, outFile, reportFile] = process.argv.slice(2);
await MeshoptSimplifier.ready;
const manifest = JSON.parse(fs.readFileSync(path.join(objDir, 'manifest.json'), 'utf8'));
const SCALE = 0.1; // mm -> cm (1 don vi = 1 cm)

function parseObj(file) {
  const pos = []; const idx = [];
  for (const line of fs.readFileSync(file, 'latin1').split('\n')) {
    if (line.startsWith('v ')) { const p = line.split(/\s+/); pos.push(+p[1], +p[2], +p[3]); }
    else if (line.startsWith('f ')) {
      const t = line.trim().split(/\s+/).slice(1).map((x) => parseInt(x.split('/')[0], 10) - 1);
      for (let i = 1; i < t.length - 1; i++) idx.push(t[0], t[i], t[i + 1]);
    }
  }
  return {pos: new Float32Array(pos), idx: new Uint32Array(idx)};
}

function simplify(m, ratio) {
  if (ratio >= 1) return m;
  const target = Math.max(60, Math.floor((m.idx.length / 3) * ratio)) * 3;
  const [ni] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, target, 0.02, []);
  return compact({pos: m.pos, idx: ni});
}
function compact(m) {
  const map = new Int32Array(m.pos.length / 3).fill(-1); const np = []; const ni = new Uint32Array(m.idx.length);
  m.idx.forEach((v, i) => { if (map[v] < 0) { map[v] = np.length / 3; np.push(m.pos[v*3], m.pos[v*3+1], m.pos[v*3+2]); } ni[i] = map[v]; });
  return {pos: new Float32Array(np), idx: ni};
}
// day la he toa do BP3D (mm, z len, y ra truoc) -> three (cm, y len, z ra truoc, x dao dau): (x,y,z)->(x, z, -y), phia truoc = +z
function transform(m, origin) {
  const p = new Float32Array(m.pos.length);
  for (let i = 0; i < p.length; i += 3) {
    const x = m.pos[i] - origin[0], y = m.pos[i+1] - origin[1], z = m.pos[i+2] - origin[2];
    p[i] = x * SCALE; p[i+1] = z * SCALE; p[i+2] = -y * SCALE;
  }
  return {pos: p, idx: m.idx};
}
function normals(m) {
  // hop vi tri trung vi tri de tinh phap tuyen tron
  const key = new Map(); const rep = new Int32Array(m.pos.length / 3);
  for (let i = 0; i < rep.length; i++) { const k = `${m.pos[i*3].toFixed(4)},${m.pos[i*3+1].toFixed(4)},${m.pos[i*3+2].toFixed(4)}`; if (!key.has(k)) key.set(k, i); rep[i] = key.get(k); }
  const acc = new Float32Array(m.pos.length);
  for (let t = 0; t < m.idx.length; t += 3) {
    const a = m.idx[t], b = m.idx[t+1], c = m.idx[t+2]; const P = m.pos;
    const ux = P[b*3]-P[a*3], uy = P[b*3+1]-P[a*3+1], uz = P[b*3+2]-P[a*3+2];
    const vx = P[c*3]-P[a*3], vy = P[c*3+1]-P[a*3+1], vz = P[c*3+2]-P[a*3+2];
    const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx;
    for (const v of [a,b,c]) { const r = rep[v]; acc[r*3]+=nx; acc[r*3+1]+=ny; acc[r*3+2]+=nz; }
  }
  const n = new Float32Array(m.pos.length);
  for (let i = 0; i < rep.length; i++) { const r = rep[i]; const l = Math.hypot(acc[r*3],acc[r*3+1],acc[r*3+2]) || 1; n[i*3]=acc[r*3]/l; n[i*3+1]=acc[r*3+1]/l; n[i*3+2]=acc[r*3+2]/l; }
  return n;
}

// nhom + ti le giam mat
const groupOf = (name) => {
  if (/^C\d|^T\d|^L\d|sacrum/.test(name)) return ['xuong-song', 1];
  if (name.startsWith('disc:')) return ['dia-dem', 1];
  if (name.startsWith('rib:')) return ['xuong-suon', 0.4];
  if (/sternum|clavicle|xiphoid/.test(name)) return ['xuong-nguc', 0.6];
  if (/scapula|hip bone|mandible/.test(name)) return ['xuong-khac', 0.25];
  if (name === 'spinal cord') return null;
  if (/external oblique|serratus anterior/.test(name)) return null;
  if (name.startsWith('muscle:')) return ['co', 0.6];
  if (name === 'skin') return ['da', 0.12];
  if (name === 'diaphragm') return ['co-hoanh', 0.15];
  if (name.startsWith('extra: cartilage')) return ['suon-sun', 1];
  if (name.startsWith('extra: physical anatomical entity')) return ['tuy-song', 1];
  if (name.startsWith('extra: ascending part') || name.startsWith('extra: descending part')) return ['co', 0.4];
  if (name.startsWith('extra: zone of muscle')) return ['co', 0.4];
  return null;
};

// goc toa do: tam xuong cung/L3 de cot song nam giua
const l3 = parseObj(path.join(objDir, manifest['L3'].file + '.obj'));
let o = [0,0,0]; for (let i = 0; i < l3.pos.length; i += 3) { o[0] += l3.pos[i]; o[1] += l3.pos[i+1]; o[2] += l3.pos[i+2]; }
const nL3 = l3.pos.length / 3; o = o.map((v) => v / nL3);
// goc: x, y cua L3; z (chieu cao) lay o thap nhat cua khung (xuong cung) de cot song dung tu ~0 len
const c1 = parseObj(path.join(objDir, manifest['C1 atlas'].file + '.obj')); let zmax = -1e9; for (let i = 2; i < c1.pos.length; i += 3) zmax = Math.max(zmax, c1.pos[i]);
const sac = parseObj(path.join(objDir, manifest['sacrum'].file + '.obj')); let zmin = 1e9; for (let i = 2; i < sac.pos.length; i += 3) zmin = Math.min(zmin, sac.pos[i]);
const origin = [o[0], o[1], (zmax + zmin) / 2];
console.log('origin(mm)', origin.map((v) => v.toFixed(1)), 'chieu cao C1 den xuong cung (cm)', ((zmax - zmin) / 10).toFixed(1));

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('spine');
const report = []; const totals = {};
for (const [name, info] of Object.entries(manifest)) {
  const g = groupOf(name); if (!g) continue; if (process.env.GROUPS && !process.env.GROUPS.split(',').includes(g[0])) continue;
  const raw = parseObj(path.join(objDir, info.file + '.obj'));
  let m = simplify(raw, g[1]); m = transform(m, origin);
  const n = normals(m);
  const acc = (arr, type, tgt) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive()
    .setAttribute('POSITION', acc(m.pos, 'VEC3'))
    .setAttribute('NORMAL', acc(n, 'VEC3'))
    .setIndices(doc.createAccessor().setArray(m.idx).setType('SCALAR').setBuffer(buf))
    .setMaterial(doc.createMaterial(g[0]));
  const mesh = doc.createMesh(name).addPrimitive(prim);
  const node = doc.createNode(name.replace(/^(muscle|rib|bone|disc|extra): /, '$1_').replace(/\s+/g, '_')).setMesh(mesh).setExtras({nhom: g[0], tep: info.file});
  scene.addChild(node);
  const tris = m.idx.length / 3;
  totals[g[0]] = (totals[g[0]] || 0) + tris;
  report.push({name, file: info.file, group: g[0], trisRaw: raw.idx.length / 3, tris});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
import('@gltf-transform/functions').then(()=>0);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({origin, totals, parts: report}, null, 1));
console.log(totals, 'TONG', Object.values(totals).reduce((a, b) => a + b, 0), 'bytes', fs.statSync(outFile).size);




