// Chuyển bộ phận thật của BodyParts3D (bên phải, OBJ, mm, z lên, trước = -y) sang một file .glb (cm; X = hướng vào trong đầu (từ vành tai về phía não),
// Y = lên, Z = ra phía trước; gốc tại tâm hố tai (concha) của vành tai phải):
//   vanh-tai = vành tai phải (FJ2811, tách khỏi vành tai trái).
// Dùng: node chuyen-doi-tai.mjs <thư mục OBJ> <file .glb ra> <file báo cáo json ra> [ox oy oz (mm, mặc định tâm hố tai)]
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';
import {MeshoptSimplifier} from 'meshoptimizer';

const [objDir, outFile, reportFile, ...rest] = process.argv.slice(2);
await MeshoptSimplifier.ready;
const SCALE = 0.1;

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
function compact(m) {
  const map = new Int32Array(m.pos.length / 3).fill(-1); const np = []; const ni = new Uint32Array(m.idx.length);
  m.idx.forEach((v, i) => { if (map[v] < 0) { map[v] = np.length / 3; np.push(m.pos[v*3], m.pos[v*3+1], m.pos[v*3+2]); } ni[i] = map[v]; });
  return {pos: new Float32Array(np), idx: ni};
}
// các thành phần liên thông; trả về mảng {m, cx}
function components(m) {
  const par = new Int32Array(m.pos.length / 3).map((_, i) => i);
  const find = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
  for (let t = 0; t < m.idx.length; t += 3) { const r = find(m.idx[t]); par[find(m.idx[t + 1])] = r; par[find(m.idx[t + 2])] = r; }
  const groups = new Map();
  for (let t = 0; t < m.idx.length; t += 3) { const r = find(m.idx[t]); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(m.idx[t], m.idx[t + 1], m.idx[t + 2]); }
  return [...groups.values()].filter((g) => g.length / 3 >= 60).map((g) => {
    const c = compact({pos: m.pos, idx: new Uint32Array(g)});
    let cx = 0; for (let i = 0; i < c.pos.length; i += 3) cx += c.pos[i]; cx /= c.pos.length / 3;
    return {m: c, cx};
  });
}
function simplify(m, ratio) {
  if (ratio >= 1) return m;
  const target = Math.max(60, Math.floor((m.idx.length / 3) * ratio)) * 3;
  const [ni] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, target, 0.01, []);
  return compact({pos: m.pos, idx: ni});
}
// (x, y, z) mm -> ((x - ox), (z - oz), -(y - oy)) * 0.1 cm
function transform(m, o) {
  const p = new Float32Array(m.pos.length);
  for (let i = 0; i < p.length; i += 3) {
    p[i] = (m.pos[i] - o[0]) * SCALE; p[i+1] = (m.pos[i+2] - o[2]) * SCALE; p[i+2] = -(m.pos[i+1] - o[1]) * SCALE;
  }
  return {pos: p, idx: m.idx};
}
function normals(m) {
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

const bb = (m) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < m.pos.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], m.pos[i+k]); hi[k] = Math.max(hi[k], m.pos[i+k]); } return {lo, hi}; };

const earAll = components(parseObj(path.join(objDir, 'FJ2811.obj')));
const right = earAll.filter((c) => c.cx < 0);
const rightEar = right.length === 1 ? right[0].m : compactMerge(right.map((c) => c.m));
function compactMerge(ms) { const pos = []; const idx = []; let off = 0; for (const m of ms) { pos.push(...m.pos); for (const i of m.idx) idx.push(i + off); off += m.pos.length / 3; } return {pos: new Float32Array(pos), idx: new Uint32Array(idx)}; }
const eb = bb(rightEar);
console.log('vanh tai phai (mm) lo', eb.lo.map((v) => v.toFixed(1)), 'hi', eb.hi.map((v) => v.toFixed(1)), 'so thanh phan', right.length);
const origin = rest.length >= 3 ? rest.slice(0, 3).map(Number) : [(eb.lo[0] + eb.hi[0]) / 2, (eb.lo[1] + eb.hi[1]) / 2, (eb.lo[2] + eb.hi[2]) / 2];

const PARTS = [['vanh-tai', rightEar, 1]];

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('tai');
const report = [];
for (const [name, raw, ratio] of PARTS) {
  let m = simplify(raw, ratio); m = transform(m, origin);
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(name));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  const b = bb(m);
  report.push({name, trisRaw: raw.idx.length / 3, tris: m.idx.length / 3, lo: b.lo.map((v) => +v.toFixed(2)), hi: b.hi.map((v) => +v.toFixed(2))});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({origin, parts: report}, null, 1));
console.log(JSON.stringify(report), '\nbytes', fs.statSync(outFile).size);


