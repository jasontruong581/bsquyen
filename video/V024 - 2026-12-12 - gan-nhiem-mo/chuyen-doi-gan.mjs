// Chuyển gan và các mạch, ống quanh gan của BodyParts3D (OBJ, mm, z lên, trước = -y; bên phải của người = x âm) sang một file .glb (cm).
// Hệ trục ra: nhìn từ phía trước người: X sang phải màn hình (= bên trái người), Y lên, Z ra phía máy quay (trước người); gốc ở giữa khối gan.
// Gan ghép từ các phân thùy (hepatovenous segment II–IX và thùy đuôi) thành MỘT lưới; mỗi nhóm mạch là một nút riêng.
// Dùng: node chuyen-doi-gan.mjs <thư mục OBJ isa_BP3D_4.0_obj_99> <file .glb ra> <file báo cáo json ra>
// Cần @gltf-transform/core, @gltf-transform/extensions, @gltf-transform/functions (cài ở thư mục công cụ riêng, không nằm trong package.json của video).
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';

const [objDir, outFile, reportFile] = process.argv.slice(2);
const SCALE = 0.1;

const PARTS = [
  // gan: thùy đuôi (FJ2816) và phân thùy II–IX
  ['gan', ['FJ2816', 'FJ2818', 'FJ2819', 'FJ2820', 'FJ2821', 'FJ2822', 'FJ2409', 'FJ2823', 'FJ2824', 'FJ1858']],
  ['tui-mat', ['FJ2817']],
  // tĩnh mạch cửa: thân (FJ1853, FJ3102, FJ3122) và hai nhánh phải, trái (FJ1913, FJ2405, FJ1893, FJ2404)
  ['tinh-mach-cua', ['FJ1853', 'FJ3102', 'FJ3122', 'FJ1913', 'FJ2405', 'FJ1893', 'FJ2404']],
  // động mạch gan chung (FJ3078) và động mạch gan riêng (FJ3081)
  ['dong-mach-gan', ['FJ3078', 'FJ3081']],
  // tĩnh mạch chủ dưới (FJ3441, FJ3659) và ba tĩnh mạch gan (FJ2414, FJ2415, FJ2416)
  ['tinh-mach-chu', ['FJ3441', 'FJ3659', 'FJ2414', 'FJ2415', 'FJ2416']],
  // ống mật: ống gan chung (FJ3079), ống túi mật (FJ3080), ống gan trái, phải (FJ3096, FJ3123)
  ['ong-mat', ['FJ3079', 'FJ3080', 'FJ3096', 'FJ3123']],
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
  return {pos, idx};
}
const merge = (files) => {
  const pos = []; const idx = [];
  for (const f of files) {
    const m = parseObj(path.join(objDir, `${f}.obj`));
    const base = pos.length / 3;
    for (const v of m.pos) pos.push(v);
    for (const i of m.idx) idx.push(i + base);
  }
  return {pos: new Float32Array(pos), idx: new Uint32Array(idx)};
};
const bbRaw = (p) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < p.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[i+k]); hi[k] = Math.max(hi[k], p[i+k]); } return {lo, hi}; };
// (x, y, z) mm -> ((x - ox), (z - oz), -(y - oy)) * 0.1 cm
function transform(m, o) {
  const p = new Float32Array(m.pos.length);
  for (let i = 0; i < p.length; i += 3) {
    p[i] = (m.pos[i] - o[0]) * SCALE; p[i + 1] = (m.pos[i + 2] - o[2]) * SCALE; p[i + 2] = -(m.pos[i + 1] - o[1]) * SCALE;
  }
  return {pos: p, idx: m.idx};
}
function normals(m) {
  const key = new Map(); const rep = new Int32Array(m.pos.length / 3);
  for (let i = 0; i < rep.length; i++) { const k = `${m.pos[i*3].toFixed(3)},${m.pos[i*3+1].toFixed(3)},${m.pos[i*3+2].toFixed(3)}`; if (!key.has(k)) key.set(k, i); rep[i] = key.get(k); }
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

const raw = PARTS.map(([name, files]) => [name, files, merge(files)]);
// gốc = tâm hộp bao của gan
const g = bbRaw(raw[0][2].pos);
const ORIGIN = [0, 1, 2].map((k) => (g.lo[k] + g.hi[k]) / 2);

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('gan-va-mach');
const report = [];
for (const [name, files, mRaw] of raw) {
  const m = transform(mRaw, ORIGIN);
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(name));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  const b = bbRaw(m.pos);
  report.push({name, files, tris: m.idx.length / 3, lo: b.lo.map((v) => +v.toFixed(2)), hi: b.hi.map((v) => +v.toFixed(2))});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({originMm: ORIGIN.map((v) => +v.toFixed(2)), parts: report}, null, 1));
console.log(report.map((r) => `${r.name} ${r.tris} lo=${r.lo} hi=${r.hi}`).join('\n'), '\nbytes', fs.statSync(outFile).size);
