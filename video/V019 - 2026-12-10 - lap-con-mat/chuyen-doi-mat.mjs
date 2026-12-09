// Chuyển các bộ phận mắt phải của BodyParts3D (OBJ, mm, z lên, trước = -y) sang một file .glb (cm, gốc ở tâm nhãn cầu, hướng nhìn = +y, mũi/dây thị giác lệch +x)
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';
import {MeshoptSimplifier} from 'meshoptimizer';

const [objDir, outFile, reportFile] = process.argv.slice(2);
await MeshoptSimplifier.ready;
const SCALE = 0.1;
// [tên nút, nhóm, các file FJ, tỉ lệ giữ mặt]
const PARTS = [
  ['cung-mac', 'cung-mac', ['FJ1368'], 0.5],
  ['giac-mac', 'giac-mac', ['FJ1340'], 1],
  ['mong-mat', 'mong-mat', ['FJ1348'], 1],
  ['thuy-tinh-the', 'thuy-tinh-the', ['FJ1356'], 1],
  ['dich-kinh', 'dich-kinh', ['FJ1382'], 1],
  ['vong-mac', 'vong-mac', ['FJ1367'], 0.5],
  ['day-thi-giac', 'day-thi-giac', ['FJ1364', 'FJ1819'], 1],
];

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
// bỏ các mảnh rời rất nhỏ (rác trong dữ liệu gốc)
function dropSmall(m, minTris = 60) {
  const par = new Int32Array(m.pos.length / 3).map((_, i) => i);
  const find = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
  for (let t = 0; t < m.idx.length; t += 3) { const r = find(m.idx[t]); par[find(m.idx[t + 1])] = r; par[find(m.idx[t + 2])] = r; }
  const cnt = new Map();
  for (let t = 0; t < m.idx.length; t += 3) { const r = find(m.idx[t]); cnt.set(r, (cnt.get(r) || 0) + 1); }
  const keep = [];
  for (let t = 0; t < m.idx.length; t += 3) if (cnt.get(find(m.idx[t])) >= minTris) keep.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  return compact({pos: m.pos, idx: new Uint32Array(keep)});
}
function simplify(m, ratio) {
  if (ratio >= 1) return m;
  const target = Math.max(60, Math.floor((m.idx.length / 3) * ratio)) * 3;
  const [ni] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, target, 0.01, []);
  return compact({pos: m.pos, idx: ni});
}
function compact(m) {
  const map = new Int32Array(m.pos.length / 3).fill(-1); const np = []; const ni = new Uint32Array(m.idx.length);
  m.idx.forEach((v, i) => { if (map[v] < 0) { map[v] = np.length / 3; np.push(m.pos[v*3], m.pos[v*3+1], m.pos[v*3+2]); } ni[i] = map[v]; });
  return {pos: new Float32Array(np), idx: ni};
}
function merge(ms) {
  const pos = []; const idx = []; let off = 0;
  for (const m of ms) { pos.push(...m.pos); for (const i of m.idx) idx.push(i + off); off += m.pos.length / 3; }
  return {pos: new Float32Array(pos), idx: new Uint32Array(idx)};
}
// (x, y, z) -> ((x - cx), -(y - cy), -(z - cz)) cm : xoay 180 độ quanh trục x; hướng nhìn (BP3D -y) thành +y
function transform(m, o) {
  const p = new Float32Array(m.pos.length);
  for (let i = 0; i < p.length; i += 3) {
    p[i] = (m.pos[i] - o[0]) * SCALE; p[i+1] = -(m.pos[i+1] - o[1]) * SCALE; p[i+2] = -(m.pos[i+2] - o[2]) * SCALE;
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

// tâm nhãn cầu (mm): x, z là tâm hộp bao của võng mạc; y là giữa mặt trước giác mạc và mặt sau củng mạc
const ret = dropSmall(parseObj(path.join(objDir, 'FJ1367.obj')));
const bb = (m, ax) => { let lo = 1e9, hi = -1e9; for (let i = ax; i < m.pos.length; i += 3) { lo = Math.min(lo, m.pos[i]); hi = Math.max(hi, m.pos[i]); } return [lo, hi]; };
const cor = dropSmall(parseObj(path.join(objDir, 'FJ1340.obj')));
const scl = dropSmall(parseObj(path.join(objDir, 'FJ1368.obj')));
const [rx0, rx1] = bb(ret, 0); const [rz0, rz1] = bb(ret, 2);
const origin = [(rx0 + rx1) / 2, (bb(cor, 1)[0] + bb(scl, 1)[1]) / 2, (rz0 + rz1) / 2];
console.log('origin(mm)', origin.map((v) => v.toFixed(2)), 'cornea front y', bb(cor, 1)[0], 'sclera back y', bb(scl, 1)[1]);

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('mat');
const report = [];
for (const [name, group, files, ratio] of PARTS) {
  const raw = merge(files.map((f) => dropSmall(parseObj(path.join(objDir, f + '.obj')))));
  let m = simplify(raw, ratio); m = transform(m, origin);
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(group));
  const mesh = doc.createMesh(name).addPrimitive(prim);
  scene.addChild(doc.createNode(name).setMesh(mesh).setExtras({nhom: group, tep: files.join('+')}));
  report.push({name, files, trisRaw: raw.idx.length / 3, tris: m.idx.length / 3});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({origin, parts: report}, null, 1));
console.log(report.map((r) => `${r.name} ${r.trisRaw}->${r.tris}`).join('\n'), '\nbytes', fs.statSync(outFile).size);
