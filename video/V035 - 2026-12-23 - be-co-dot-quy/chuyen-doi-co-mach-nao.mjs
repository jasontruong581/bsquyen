// Chuyển các bộ phận thật của BodyParts3D (OBJ, mm, z lên, trước = -y; bên phải của người = x âm) sang một file .glb (cm; X = sang trái của người,
// Y = lên, Z = ra phía trước) CÙNG HỆ TOẠ ĐỘ với cot-song-day-du.glb (gốc đặt sao cho tâm đốt C3 và C7 trùng, nên xương cổ của hai file khớp từng điểm):
//   so-cham FJ3309 (xương chẩm), so-tran FJ3200, so-dinh FJ3274 + FJ3380, so-thai-duong FJ3281 + FJ3386, so-buom FJ3394,
//   nao-phai / nao-trai: các hồi của đại não (FJ1732..FJ1749, FJ1783..FJ1794, FJ1797..FJ1801, FJ1833..FJ1842; chia bên theo dấu của x),
//   than-nao: não giữa FJ1770 + FJ1817 và hành não FJ1769 + FJ1831,
//   dm-dot-song-phai FJ1725, dm-dot-song-trai FJ1725M (động mạch đốt sống), dm-nen FJ1672 + FJ1844 (động mạch thân nền),
//   dm-nhanh: các nhánh sau (FJ1656, FJ1661, FJ1675, FJ1677, FJ1678, FJ1680, FJ1687, FJ1691, FJ1700..FJ1706 và bản M).
// Đồng thời trích đường tâm của các động mạch (để vẽ ống mịn, cho cục máu đông chạy theo đúng mạch) ra file JSON.
// Dùng: node chuyen-doi-co-mach-nao.mjs <thư mục OBJ> <file .glb ra> <file đường tâm .json ra>   (cần @gltf-transform/core, extensions, functions)
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import fs from 'node:fs';
import path from 'node:path';
import {Document, NodeIO} from '@gltf-transform/core';

const [objDir, outFile, centerFile] = process.argv.slice(2);
const SCALE = 0.1;
// mm: suy ra từ tâm đốt C3 (BP3D: -0,5; -63; 1431,5) trùng nút C3 của cot-song-day-du.glb (0,063; 29,92; -0,456); đối chiếu C7 lệch dưới 0,02 cm
const ORIGIN = [-1.13, -67.56, 1132.3];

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
const fj = (...ids) => ids.map((i) => `FJ${i}`);
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);

// ---- đường tâm của một ống: đường đi ngắn nhất trên mặt lưới giữa hai đầu xa nhau nhất, rồi lấy trung bình các đỉnh quanh từng điểm ----
function centerline(m, spacing = 0.18) {
  const n = m.pos.length / 3;
  const adj = Array.from({length: n}, () => []);
  const d3 = (a, b) => Math.hypot(m.pos[a*3]-m.pos[b*3], m.pos[a*3+1]-m.pos[b*3+1], m.pos[a*3+2]-m.pos[b*3+2]);
  for (let t = 0; t < m.idx.length; t += 3) for (let e = 0; e < 3; e++) { const a = m.idx[t+e], b = m.idx[t+(e+1)%3]; adj[a].push([b, d3(a, b)]); adj[b].push([a, d3(a, b)]); }
  const dijkstra = (src) => {
    const dist = new Float64Array(n).fill(Infinity); const prev = new Int32Array(n).fill(-1); dist[src] = 0;
    const heap = [[0, src]];
    while (heap.length) {
      heap.sort((x, y) => y[0] - x[0]); const [d, u] = heap.pop(); if (d > dist[u]) continue;
      for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; prev[v] = u; heap.push([dist[v], v]); }
    }
    return {dist, prev};
  };
  const far = (dist) => { let b = 0; for (let i = 0; i < n; i++) if (Number.isFinite(dist[i]) && dist[i] > dist[b]) b = i; return b; };
  const a = far(dijkstra(0).dist);
  const da = dijkstra(a); const b = far(da.dist);
  const path = []; for (let v = b; v !== -1; v = da.prev[v]) path.push(v);
  const total = da.dist[b];
  const k = Math.max(2, Math.round(total / spacing));
  // lấy mẫu đều theo chiều dài đường đi
  const acc = [0]; for (let i = 1; i < path.length; i++) acc.push(acc[i-1] + d3(path[i-1], path[i]));
  const out = [];
  for (let s = 0; s <= k; s++) {
    const target = (s / k) * acc[acc.length - 1];
    let j = acc.findIndex((x) => x >= target); if (j < 0) j = path.length - 1;
    const v = path[j];
    const c = [m.pos[v*3], m.pos[v*3+1], m.pos[v*3+2]];
    // trung bình các đỉnh trong bán kính 2.2 × khoảng cách tới lân cận (xấp xỉ bán kính ống, cm) để về giữa lòng ống
    const R = 0.3;
    let sx = 0, sy = 0, sz = 0, cnt = 0;
    for (let i = 0; i < n; i++) { const dx = m.pos[i*3]-c[0], dy = m.pos[i*3+1]-c[1], dz = m.pos[i*3+2]-c[2]; if (dx*dx+dy*dy+dz*dz < R*R) { sx += m.pos[i*3]; sy += m.pos[i*3+1]; sz += m.pos[i*3+2]; cnt++; } }
    out.push(cnt ? [sx/cnt, sy/cnt, sz/cnt] : c);
  }
  return out;
}

const LEFT = (m) => { let s = 0; for (let i = 0; i < m.pos.length; i += 3) s += m.pos[i]; return s > 0; };
const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('co-mach-nao');
const report = [];
const addNode = (name, m) => {
  const n = normals(m);
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(m.pos, 'VEC3')).setAttribute('NORMAL', acc(n, 'VEC3')).setIndices(acc(m.idx, 'SCALAR')).setMaterial(doc.createMaterial(name));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  const b = bb(m);
  report.push({name, tris: m.idx.length / 3, lo: b.lo.map((v) => +v.toFixed(2)), hi: b.hi.map((v) => +v.toFixed(2))});
};
const load = (ids) => merge(ids.map((f) => transform(parseObj(path.join(objDir, `${f}.obj`)))));
const both = (...ids) => ids.flatMap((i) => [`FJ${i}`, `FJ${i}M`]);

addNode('so-cham', load(fj(3309)));
addNode('so-tran', load(fj(3200)));
addNode('so-dinh', load(fj(3274, 3380)));
addNode('so-thai-duong', load(fj(3281, 3386)));
addNode('so-buom', load(fj(3394)));

// đại não: gộp các hồi theo bên (x dương = trái của người)
const gyri = [...range(1732, 1749), ...range(1783, 1794), ...range(1797, 1801), ...range(1833, 1842)]
  .map((i) => `FJ${i}`).filter((f) => fs.existsSync(path.join(objDir, `${f}.obj`)));
const gyriMeshes = gyri.map((f) => ({f, m: transform(parseObj(path.join(objDir, `${f}.obj`)))}));
addNode('nao-phai', merge(gyriMeshes.filter((g) => !LEFT(g.m)).map((g) => g.m)));
addNode('nao-trai', merge(gyriMeshes.filter((g) => LEFT(g.m)).map((g) => g.m)));
addNode('than-nao', load(fj(1770, 1817, 1769, 1831)));

const ART = {
  'dm-dot-song-phai': ['FJ1725'],
  'dm-dot-song-trai': ['FJ1725M'],
  'dm-nen': ['FJ1672', 'FJ1844'],
  'dm-nhanh': [...both(1656, 1661, 1675, 1677, 1678, 1680, 1687, 1691, 1700, 1701, 1702, 1703, 1704, 1705, 1706)],
};
for (const [name, ids] of Object.entries(ART)) addNode(name, load(ids));

// đường tâm: mỗi ống một đường, toạ độ đã đổi sang cm theo cùng hệ với .glb. dsPhai/dsTrai/nen đi từ dưới lên; nhánh sau đi từ gốc ra ngoài
const centers = {};
const centerOf = (key, ids) => { const m = load(ids); let c = centerline(m); if (c[0][1] > c[c.length - 1][1]) c = c.reverse(); centers[key] = c.map((p) => p.map((v) => +v.toFixed(3))); };
centerOf('dsPhai', ['FJ1725']);
centerOf('dsTrai', ['FJ1725M']);
centerOf('nen', ['FJ1672']);
for (const f of fj(1661, 1675, 1677, 1678, 1680, 1687, 1691, 1700, 1701, 1702, 1703, 1704, 1705, 1706)) { centerOf(f, [f]); centerOf(`${f}M`, [`${f}M`]); }
fs.writeFileSync(centerFile, JSON.stringify({origin: ORIGIN, note: 'cm, cùng hệ với co-mach-nao-day-du.glb và cot-song-day-du.glb', centers}));

const io = new NodeIO().registerExtensions([KHRMeshQuantization]);
const {quantize} = await import('@gltf-transform/functions');
await doc.transform(quantize({quantizePosition: 14, quantizeNormal: 10}));
await io.write(outFile, doc);
console.log(JSON.stringify(report, null, 0), '\nbytes', fs.statSync(outFile).size);
