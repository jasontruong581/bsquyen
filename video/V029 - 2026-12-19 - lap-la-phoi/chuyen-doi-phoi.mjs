// Chuyển các bộ phận thật của BodyParts3D (OBJ, mm, z lên, trước = -y; bên phải của người = x âm) sang một file .glb (cm; X = sang trái của người (phải khi nhìn từ phía trước),
// Y = lên, Z = ra phía trước; gốc ở giữa ngực, ngang chỗ khí quản chẻ đôi cộng thêm một chút):
//   khi-quan FJ2541, thanh-quan FJ2808 + FJ2440, pq-goc-phai FJ2539, pq-goc-trai FJ2450,
//   cay-pq-phai / cay-pq-trai: 98 mảnh "bronchial tree" FJ2441 đến FJ2538 (phế quản thùy và phế quản phân thùy), chia phải/trái theo vị trí x của từng mảnh,
//   co-hoanh FJ3131, suon (24 xương sườn FJ3225 đến FJ3236, FJ3330 đến FJ3332, FJ3334 đến FJ3348 số chẵn và FJ3347, FJ3348 + 14 sụn sườn),
//   xuong-uc (FJ3290, FJ3178, FJ3153), cot-song-nguc (12 đốt ngực), xuong-don (xương đòn FJ3237, FJ3362), tim (FJ2428, FJ2438, FJ2439: thành tâm thất và hai tâm nhĩ, chỉ làm mốc mờ).
// BodyParts3D không có mô phổi, nên hai lá phổi không nằm trong file này: video dựng bao phổi bằng mã lệnh quanh cây phế quản thật (xem canh-3d/hinh.ts).
// Dùng (chạy ở thư mục có cài @gltf-transform/core, extensions, functions): node chuyen-doi-phoi.mjs <thư mục OBJ> <file .glb ra> <file báo cáo json ra>
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';

const [objDir, outFile, reportFile] = process.argv.slice(2);
const SCALE = 0.1;
const ORIGIN = [0, -90, 1260]; // mm: giữa ngực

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

const ids = (from, to) => Array.from({length: to - from + 1}, (_, i) => `FJ${from + i}`);
// 98 mảnh cây phế quản FJ2441..FJ2538; mảnh nào nằm ở x âm (bên phải của người) thuộc phổi phải
const TREE = ids(2441, 2538).filter((f) => f !== 'FJ2450'); // FJ2450 là phế quản gốc trái, tách riêng
const treeSide = (f) => { const b = bb(parseObj(path.join(objDir, `${f}.obj`))); return (b.lo[0] + b.hi[0]) / 2 < 0 ? 'phai' : 'trai'; };
const treeR = []; const treeL = [];
for (const f of TREE) (treeSide(f) === 'phai' ? treeR : treeL).push(f);

const PARTS = [
  ['khi-quan', ['FJ2541']],
  ['thanh-quan', ['FJ2808', 'FJ2440']],
  ['pq-goc-phai', ['FJ2539']],
  ['pq-goc-trai', ['FJ2450']],
  ['cay-pq-phai', treeR],
  ['cay-pq-trai', treeL],
  ['co-hoanh', ['FJ3131']],
  ['suon', [
    ...ids(3225, 3236), 'FJ3330', 'FJ3331', 'FJ3332', 'FJ3334', 'FJ3336', 'FJ3338', 'FJ3340', 'FJ3342', 'FJ3344', 'FJ3346', 'FJ3347', 'FJ3348',
    'FJ3239', 'FJ3242', 'FJ3245', 'FJ3248', 'FJ3251', 'FJ3254', 'FJ3255', 'FJ3333', 'FJ3335', 'FJ3337', 'FJ3339', 'FJ3341', 'FJ3343', 'FJ3345',
  ]],
  ['xuong-uc', ['FJ3290', 'FJ3178', 'FJ3153']],
  ['cot-song-nguc', ['FJ3154', 'FJ3155', 'FJ3156', 'FJ3158', 'FJ3160', 'FJ3163', 'FJ3166', 'FJ3169', 'FJ3171', 'FJ3173', 'FJ3174', 'FJ3175']],
  ['xuong-don', ['FJ3237', 'FJ3362']],
  ['tim', ['FJ2428', 'FJ2438', 'FJ2439']],
];

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('phoi');
const report = [];
for (const [name, files] of PARTS) {
  const raw = merge(files.map((f) => parseObj(path.join(objDir, `${f}.obj`))));
  const m = transform(raw);
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(name));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  const b = bb(m);
  report.push({name, files: files.length > 12 ? `${files.length} mảnh: ${files[0]}..${files[files.length - 1]}` : files, tris: m.idx.length / 3, lo: b.lo.map((v) => +v.toFixed(2)), hi: b.hi.map((v) => +v.toFixed(2))});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({origin: ORIGIN, treeRight: treeR, treeLeft: treeL, parts: report}, null, 1));
console.log(JSON.stringify(report.map((r) => ({n: r.name, tris: r.tris, lo: r.lo, hi: r.hi}))), '\nbytes', fs.statSync(outFile).size, 'phai', treeR.length, 'trai', treeL.length);
