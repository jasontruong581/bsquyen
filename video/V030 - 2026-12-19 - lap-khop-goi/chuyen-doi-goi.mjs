// Chuyển các bộ phận thật của BodyParts3D (OBJ, mm, z lên, trước = -y; bên phải của người = x âm) sang một file .glb (cm; X = sang trái của người (phải khi nhìn từ phía trước),
// Y = lên, Z = ra phía trước; gốc ở giữa khe khớp gối phải). Chân phải: mặt trong gối ở phía +X, mặt ngoài ở phía -X.
//   xuong-dui FJ3365, xuong-chay FJ3387, xuong-mac FJ3366, banh-che FJ3381,
//   co-thang-dui FJ1433, co-rong-ngoai FJ1442, co-rong-trong FJ1443, co-rong-giua FJ1441.
// Chỉnh duy nhất ngoài đổi trục: nhấc nhóm xương đùi, xương bánh chè và các cơ tứ đầu lên 0,55 cm để có khe khớp cho sụn và sụn chêm (mô hình gốc để xương đùi chạm xương chày).
// Dùng: node chuyen-doi-goi.mjs <thư mục OBJ> <file .glb ra> <file báo cáo json ra>
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';

const [objDir, outFile, reportFile] = process.argv.slice(2);
const SCALE = 0.1;
const ORIGIN = [-73, -82, 372]; // mm: giữa khe khớp gối phải
const LIFT = 0.55; // cm: nhấc nhóm xương đùi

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
// (x, y, z) mm -> ((x - ox), (z - oz), -(y - oy)) * 0.1 cm, rồi nhấc theo Y nếu cần
function transform(m, lift) {
  const p = new Float32Array(m.pos.length);
  for (let i = 0; i < p.length; i += 3) {
    p[i] = (m.pos[i] - ORIGIN[0]) * SCALE; p[i + 1] = (m.pos[i + 2] - ORIGIN[2]) * SCALE + lift; p[i + 2] = -(m.pos[i + 1] - ORIGIN[1]) * SCALE;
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
  ['xuong-dui', 'FJ3365', LIFT],
  ['xuong-chay', 'FJ3387', 0],
  ['xuong-mac', 'FJ3366', 0],
  ['banh-che', 'FJ3381', LIFT],
  ['co-thang-dui', 'FJ1433', LIFT],
  ['co-rong-ngoai', 'FJ1442', LIFT],
  ['co-rong-trong', 'FJ1443', LIFT],
  ['co-rong-giua', 'FJ1441', LIFT],
];

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('goi');
const report = [];
for (const [name, file, lift] of PARTS) {
  const m = transform(parseObj(path.join(objDir, `${file}.obj`)), lift);
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(name));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  const b = bb(m);
  report.push({name, file, lift, tris: m.idx.length / 3, lo: b.lo.map((v) => +v.toFixed(2)), hi: b.hi.map((v) => +v.toFixed(2))});
}
const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
fs.writeFileSync(reportFile, JSON.stringify({origin: ORIGIN, lift: LIFT, parts: report}, null, 1));
console.log(JSON.stringify(report, null, 0), '\nbytes', fs.statSync(outFile).size);
