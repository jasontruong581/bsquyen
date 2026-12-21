// Chuyển các bộ phận thật của BodyParts3D (OBJ, mm, z lên, trước = -y; bên phải của người = x âm) sang một file .glb (cm; X = sang trái của người (phải khi nhìn từ phía trước),
// Y = lên, Z = ra phía trước; gốc ở giữa tuỵ):
//   tuy FJ1895, ong-tuy FJ1896, ta-trang FJ2573, da-day FJ2564, lach FJ2561, tui-mat FJ2817,
//   ong-mat FJ3079 + FJ3080 + FJ3096 + FJ3123 (ống gan chung, ống nang, ống gan trái, ống gan phải),
//   gan FJ2816 + FJ2819 + FJ2820 + FJ2821 + FJ2822 + FJ2823 + FJ2824 (thuỳ đuôi và các vùng gan phải/trái),
//   cot-song FJ3155 + FJ3156 + FJ3157 + FJ3159 + FJ3162 (đốt sống ngực 11, 12 và thắt lưng 1, 2, 3).
// Dùng (cần @gltf-transform/core, extensions, functions cài ở thư mục nháp, không có trong package.json của video):
//   node chuyen-doi-tuy.mjs <thư mục OBJ> <file .glb ra> <file báo cáo json ra>
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';
import {MeshoptSimplifier} from 'meshoptimizer';

const [objDir, outFile, reportFile] = process.argv.slice(2);
const SCALE = 0.1;
const ORIGIN = [12, -120, 1041]; // mm: giữa tuỵ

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
function merge(ms) {
  const pos = []; const idx = []; let off = 0;
  for (const m of ms) { for (const v of m.pos) pos.push(v); for (const i of m.idx) idx.push(i + off); off += m.pos.length / 3; }
  return {pos: new Float32Array(pos), idx: new Uint32Array(idx)};
}
// (x, y, z) mm -> ((x - ox), (z - oz), -(y - oy)) * 0.1 cm
function transform(m) {
  const p = new Float32Array(m.pos.length);
  for (let i = 0; i < p.length; i += 3) {
    p[i] = (m.pos[i] - ORIGIN[0]) * SCALE; p[i + 1] = (m.pos[i + 2] - ORIGIN[2]) * SCALE; p[i + 2] = -(m.pos[i + 1] - ORIGIN[1]) * SCALE;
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

const PARTS = [
  ['tuy', ['FJ1895']],
  ['ong-tuy', ['FJ1896']],
  ['ta-trang', ['FJ2573']],
  ['da-day', ['FJ2564']],
  ['lach', ['FJ2561']],
  ['gan', ['FJ2816', 'FJ2819', 'FJ2820', 'FJ2821', 'FJ2822', 'FJ2823', 'FJ2824']],
  ['tui-mat', ['FJ2817']],
  ['ong-mat', ['FJ3079', 'FJ3080', 'FJ3096', 'FJ3123']],
  ['cot-song', ['FJ3155', 'FJ3156', 'FJ3157', 'FJ3159', 'FJ3162']],
];

// Gan có hơn 100 nghìn tam giác và cột sống gần 15 nghìn (chỉ làm mốc vị trí): giản lược để file nhẹ
await MeshoptSimplifier.ready;
const GIAN_LUOC = {gan: 0.22, 'cot-song': 0.5};
const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('canh-tuy-tuy');
const report = [];
for (const [name, files] of PARTS) {
  const raw = merge(files.map((f) => parseObj(path.join(objDir, `${f}.obj`))));
  let m = transform(raw);
  if (GIAN_LUOC[name]) {
    const [idx] = MeshoptSimplifier.simplify(m.idx, m.pos, 3, Math.floor((m.idx.length * GIAN_LUOC[name]) / 3) * 3, 0.02);
    // bỏ các đỉnh không còn được dùng
    const used = new Map(); const pos = []; const nidx = new Uint32Array(idx.length);
    idx.forEach((v, i) => { if (!used.has(v)) { used.set(v, used.size); pos.push(m.pos[v*3], m.pos[v*3+1], m.pos[v*3+2]); } nidx[i] = used.get(v); });
    m = {pos: new Float32Array(pos), idx: nidx};
  }
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(name));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  const b = bb(m);
  report.push({name, files, tris: m.idx.length / 3, lo: b.lo.map((v) => +v.toFixed(2)), hi: b.hi.map((v) => +v.toFixed(2))});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({origin: ORIGIN, parts: report}, null, 1));
console.log(JSON.stringify(report, null, 0), '\nbytes', fs.statSync(outFile).size);
