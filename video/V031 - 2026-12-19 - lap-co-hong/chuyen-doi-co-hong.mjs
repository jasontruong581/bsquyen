// Chuyển các bộ phận thật của BodyParts3D (OBJ, mm, z lên, trước = -y; bên phải của người = x âm) sang một file .glb (cm; X = sang trái của người,
// Y = lên, Z = ra phía trước; gốc ở giữa thanh quản, ngang sụn nhẫn):
//   luoi FJ2761, ham-duoi FJ3289, ham-tren FJ3269 + FJ3375, rang-duoi FJ1254..1260 + FJ1268..1274, rang-tren FJ1261..1267 + FJ1275..1281, vom-mem FJ2741 + FJ2753 + FJ2762,
//   hong FJ2740 + FJ2742 + FJ2747 + FJ2752 + FJ2754 + FJ2759 (các cơ siết họng), nap-thanh-quan FJ2770, xuong-mong FJ2772, sun-giap FJ2808, sun-nhan FJ2769,
//   sun-phieu FJ2775 + FJ2792, day-thanh-trai FJ2787 + FJ2788, day-thanh-phai FJ2805 + FJ2806, khi-quan FJ2541, phe-quan FJ2450 + FJ2539,
//   thuc-quan FJ2563, da-day FJ2564, dot-song-co FJ3161 + FJ3164 + FJ3167 + FJ3170 + FJ3172 + FJ3176 + FJ3177.
// Dùng: node chuyen-doi-co-hong.mjs <thư mục OBJ> <file .glb ra> <file báo cáo json ra>   (cần @gltf-transform/core, extensions, functions)
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';

const [objDir, outFile, reportFile] = process.argv.slice(2);
const SCALE = 0.1;
const ORIGIN = [0, -105, 1400]; // mm: giữa thanh quản, ngang sụn nhẫn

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

const fj = (a, b) => Array.from({length: b - a + 1}, (_, i) => `FJ${a + i}`);
const TEETH_LOWER = [...fj(1254, 1260), ...fj(1268, 1274)];
const TEETH_UPPER = [...fj(1261, 1267), ...fj(1275, 1281)];
const PARTS = [
  ['luoi', ['FJ2761']],
  ['ham-duoi', ['FJ3289']],
  ['ham-tren', ['FJ3269', 'FJ3375']],
  ['rang-duoi', TEETH_LOWER],
  ['rang-tren', TEETH_UPPER],
  ['vom-mem', ['FJ2741', 'FJ2753', 'FJ2762']],
  ['hong', ['FJ2740', 'FJ2742', 'FJ2747', 'FJ2752', 'FJ2754', 'FJ2759']],
  ['nap-thanh-quan', ['FJ2770']],
  ['xuong-mong', ['FJ2772']],
  ['sun-giap', ['FJ2808']],
  ['sun-nhan', ['FJ2769']],
  ['sun-phieu', ['FJ2775', 'FJ2792']],
  ['day-thanh-trai', ['FJ2787', 'FJ2788']],
  ['day-thanh-phai', ['FJ2805', 'FJ2806']],
  ['khi-quan', ['FJ2541']],
  ['phe-quan', ['FJ2450', 'FJ2539']],
  ['thuc-quan', ['FJ2563']],
  ['da-day', ['FJ2564']],
  ['dot-song-co', ['FJ3161', 'FJ3164', 'FJ3167', 'FJ3170', 'FJ3172', 'FJ3176', 'FJ3177']],
];

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('co-hong');
const report = [];
for (const [name, files] of PARTS) {
  const raw = merge(files.map((f) => parseObj(path.join(objDir, `${f}.obj`))));
  const m = transform(raw);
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
