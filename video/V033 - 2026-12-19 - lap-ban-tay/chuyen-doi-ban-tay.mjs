// Chuyển các bộ phận bàn tay phải thật của BodyParts3D (OBJ, mm, z lên, trước = -y; bên phải của người = x âm) sang một file .glb (cm; tư thế: bàn tay phải đưa lên, lòng bàn tay quay về phía máy quay:
// X = sang phải khi nhìn vào lòng bàn tay (ngón cái ở bên phải), Y = lên (về phía đầu ngón tay), Z = ra phía lòng bàn tay; gốc ở giữa cổ tay):
//   xương cổ tay: thuyền FJ3383, nguyệt FJ3374, tháp FJ3390, đậu FJ3382, thang FJ3388, thê FJ3389, cả FJ3361, móc FJ3367
//   xương bàn tay I-V: FJ3350, FJ3352, FJ3354, FJ3356, FJ3358
//   xương ngón: cái (gần FJ3327, xa FJ3198); trỏ (FJ3322, FJ3303, FJ3193); giữa (FJ3325, FJ3306, FJ3196); áp út (FJ3326, FJ3292, FJ3197); út (FJ3323, FJ3304, FJ3194)
//   xương quay FJ3349, xương trụ FJ3391, dây chằng giữ gân gấp (võng mạc gấp) FJ1471
//   cơ duỗi các ngón FJ1492, cơ duỗi ngón út FJ1491, cơ duỗi ngón trỏ FJ1493, cơ duỗi ngón cái dài FJ1495 và ngắn FJ1494, cơ dạng ngón cái dài FJ1484
//   cơ gấp các ngón nông FJ1475 + FJ1499, cơ gấp các ngón sâu FJ1497, cơ gấp ngón cái dài FJ1498
// Dùng: node chuyen-doi-ban-tay.mjs <thư mục OBJ> <file .glb ra> <file báo cáo json ra>
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';

const [objDir, outFile, reportFile] = process.argv.slice(2);
const SCALE = 0.1;
const ORIGIN = [-256, -120, 793]; // mm: giữa cổ tay (quanh xương cả)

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
  for (const m of ms) { pos.push(...m.pos); for (const i of m.idx) idx.push(i + off); off += m.pos.length / 3; }
  return {pos: new Float32Array(pos), idx: new Uint32Array(idx)};
}
// (x, y, z) mm -> (-(x - ox), -(z - oz), -(y - oy)) * 0.1 cm  (phép quay 180 độ quanh trục nhìn, ngón tay hướng lên)
function transform(m) {
  const p = new Float32Array(m.pos.length);
  for (let i = 0; i < p.length; i += 3) {
    p[i] = -(m.pos[i] - ORIGIN[0]) * SCALE; p[i + 1] = -(m.pos[i + 2] - ORIGIN[2]) * SCALE; p[i + 2] = -(m.pos[i + 1] - ORIGIN[1]) * SCALE;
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
/** Trục dài (PCA, lặp luỹ thừa), tâm và hai đầu theo trục: đầu gần = đầu có Y lớn hơn... trả cả hai đầu, dựng lúc chạy xác định gần/xa */
function axisOf(m) {
  const n = m.pos.length / 3; const c = [0, 0, 0];
  for (let i = 0; i < m.pos.length; i += 3) for (let k = 0; k < 3; k++) c[k] += m.pos[i + k] / n;
  const cov = [[0,0,0],[0,0,0],[0,0,0]];
  for (let i = 0; i < m.pos.length; i += 3) { const d = [m.pos[i]-c[0], m.pos[i+1]-c[1], m.pos[i+2]-c[2]]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) cov[a][b] += d[a]*d[b]/n; }
  let v = [0.1, 1, 0.1];
  for (let it = 0; it < 60; it++) { const w = [0,1,2].map((a) => cov[a][0]*v[0]+cov[a][1]*v[1]+cov[a][2]*v[2]); const l = Math.hypot(...w) || 1; v = w.map((x) => x / l); }
  if (v[1] < 0) v = v.map((x) => -x); // hướng về phía đầu ngón (Y lớn)
  let lo = 1e9, hi = -1e9;
  for (let i = 0; i < m.pos.length; i += 3) { const s = (m.pos[i]-c[0])*v[0]+(m.pos[i+1]-c[1])*v[1]+(m.pos[i+2]-c[2])*v[2]; lo = Math.min(lo, s); hi = Math.max(hi, s); }
  const r2 = (a) => a.map((x) => +x.toFixed(3));
  return {center: r2(c), dir: r2(v), prox: r2(c.map((x, k) => x + v[k] * lo)), dist: r2(c.map((x, k) => x + v[k] * hi))};
}

const PARTS = [
  ['xc-thuyen', ['FJ3383']], ['xc-nguyet', ['FJ3374']], ['xc-tamgiac', ['FJ3390']], ['xc-dau', ['FJ3382']],
  ['xc-thang', ['FJ3388']], ['xc-the', ['FJ3389']], ['xc-ca', ['FJ3361']], ['xc-moc', ['FJ3367']],
  ['xbt-1', ['FJ3350']], ['xbt-2', ['FJ3352']], ['xbt-3', ['FJ3354']], ['xbt-4', ['FJ3356']], ['xbt-5', ['FJ3358']],
  ['xn-1-1', ['FJ3327']], ['xn-1-3', ['FJ3198']],
  ['xn-2-1', ['FJ3322']], ['xn-2-2', ['FJ3303']], ['xn-2-3', ['FJ3193']],
  ['xn-3-1', ['FJ3325']], ['xn-3-2', ['FJ3306']], ['xn-3-3', ['FJ3196']],
  ['xn-4-1', ['FJ3326']], ['xn-4-2', ['FJ3292']], ['xn-4-3', ['FJ3197']],
  ['xn-5-1', ['FJ3323']], ['xn-5-2', ['FJ3304']], ['xn-5-3', ['FJ3194']],
  ['xuong-quay', ['FJ3349']], ['xuong-tru', ['FJ3391']],
  ['day-chang', ['FJ1471']],
  ['co-duoi-chung', ['FJ1492']], ['co-duoi-ut', ['FJ1491']], ['co-duoi-tro', ['FJ1493']],
  ['co-duoi-cai-dai', ['FJ1495']], ['co-duoi-cai-ngan', ['FJ1494']], ['co-doi-cai', ['FJ1484']],
  ['co-gap-nong', ['FJ1475', 'FJ1499']], ['co-gap-sau', ['FJ1497']], ['co-gap-cai', ['FJ1498']],
];

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('ban-tay');
const report = [];
for (const [name, files] of PARTS) {
  const raw = merge(files.map((f) => parseObj(path.join(objDir, `${f}.obj`))));
  const m = transform(raw);
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(name));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  const b = bb(m);
  report.push({name, files, tris: m.idx.length / 3, lo: b.lo.map((v) => +v.toFixed(2)), hi: b.hi.map((v) => +v.toFixed(2)), axis: axisOf(m)});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({origin: ORIGIN, parts: report}, null, 1));
console.log(report.map((r) => `${r.name} ${r.tris}`).join('\n'), '\nbytes', fs.statSync(outFile).size);
