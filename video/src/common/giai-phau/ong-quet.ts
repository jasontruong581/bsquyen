/* Ống quét: một đường tâm, tiết diện elip đổi bán kính dọc đường, màu đỉnh theo nhiễu để bề mặt có vân.
   Khác bản gốc ở chỗ khung (pháp tuyến, trùng pháp tuyến) tính bằng truyền song song, không dùng khung Frenet hay
   khung cố định theo trục Z, nên ống không lật ở đoạn cong gắt hay khi tiếp tuyến song song một trục. Đường tâm được khử điểm
   trùng rồi chia lại đều theo độ dài cung: điểm điều khiển thưa hay trùng không còn làm vòng cắt giật.

   Phỏng theo sweep() trong styles/bio-cellular-micro/demo/index.html của doorlessai/explainer-video
   Copyright (c) 2026 Crazy Mei (@CrazyKaomei / github.com/kaomei)
   MIT License: được dùng, sửa, phân phối miễn giữ dòng bản quyền này và thông báo giấy phép
   (toàn văn: https://opensource.org/license/mit). Phần phần mềm này được cung cấp "nguyên trạng", không kèm bảo đảm nào. */
import * as THREE from 'three';
import {nhieu3, nhieuTang} from './ngau-nhien';

export type Diem = THREE.Vector3 | [number, number, number];
/** Bán kính tiết diện: một số (tròn) hoặc [rx, ry] (elip; rx theo pháp tuyến N, ry theo trùng pháp tuyến B) */
export type MatCat = number | [number, number];

export type TuyChonOng = {
  /** Điểm điều khiển của đường tâm (cho phép thưa, trùng, gần trùng) */
  duong: Diem[];
  /** Bán kính theo u in [0, 1] dọc độ dài cung */
  banKinh: (u: number) => MatCat;
  /** Số cạnh của tiết diện (mặc định 16) */
  canh?: number;
  /** Khoảng cách giữa hai vòng, đơn vị thế giới (mặc định: độ dài / 120, ít nhất 24 vòng) */
  khoangCach?: number;
  /** Ghi đè số đoạn */
  buoc?: number;
  /** Hướng gợi ý cho pháp tuyến N của vòng đầu (mặc định +Y) */
  huongLen?: Diem;
  /** Dịch đỉnh theo hướng ra ngoài trong mặt phẳng tiết diện (nếp gấp, gồ ghề). p là điểm trên elip, chưa dịch */
  nanSong?: (u: number, a: number, p: THREE.Vector3) => number;
  /** Màu đỉnh: lerp giữa a và b theo nhiễu, nhân thêm hạt mịn. Đặt vật liệu `vertexColors` và màu vật liệu trắng */
  mau?: {a: THREE.ColorRepresentation; b?: THREE.ColorRepresentation; bienDo?: number; tanSo?: number; hatGiong?: number | string};
  /** Đóng đầu (u = 0) / cuối (u = 1) bằng nắp hình quạt */
  capDau?: boolean;
  capCuoi?: boolean;
};

export type Ong = {
  geometry: THREE.BufferGeometry;
  buoc: number;
  canh: number;
  chieuDai: number;
  /** Các điểm tâm đã chia đều (buoc + 1 điểm) */
  diemTam: THREE.Vector3[];
  tam: (u: number, out?: THREE.Vector3) => THREE.Vector3;
  khung: (u: number) => {t: THREE.Vector3; n: THREE.Vector3; b: THREE.Vector3};
  /** Bán kính tiết diện ở u */
  matCat: (u: number) => {rx: number; ry: number};
  /** Điểm trên mặt thật của lưới (nội suy hai chiều), a là góc quanh ống (rad) */
  viTri: (u: number, a: number, out?: THREE.Vector3) => THREE.Vector3;
  /** Pháp tuyến mượt của mặt tại (u, a), hướng ra ngoài */
  phap: (u: number, a: number, out?: THREE.Vector3) => THREE.Vector3;
  /** Các điểm của vòng cắt tại u (canh điểm) */
  vong: (u: number) => THREE.Vector3[];
};

const toV3 = (p: Diem) => (p instanceof THREE.Vector3 ? p.clone() : new THREE.Vector3(p[0], p[1], p[2]));
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const TAU = Math.PI * 2;

/** Bỏ điểm trùng hoặc gần trùng liên tiếp (cách nhau dưới eps) */
export const loaiTrung = (points: Diem[], eps = 1e-4): THREE.Vector3[] => {
  const out: THREE.Vector3[] = [];
  for (const p of points) {
    const v = toV3(p);
    if (!out.length || out[out.length - 1].distanceTo(v) > eps) out.push(v);
  }
  return out;
};

/** Chia đường cong qua các điểm thành n + 1 điểm cách đều theo độ dài cung */
export const chiaDeu = (points: Diem[], n: number, eps?: number): {pts: THREE.Vector3[]; chieuDai: number} => {
  const clean = loaiTrung(points, eps);
  if (clean.length < 2) throw new Error('Đường tâm cần ít nhất hai điểm khác nhau');
  const curve = new THREE.CatmullRomCurve3(clean, false, 'centripetal');
  curve.arcLengthDivisions = Math.max(200, n * 4);
  return {pts: curve.getSpacedPoints(n), chieuDai: curve.getLength()};
};

export const taoOng = (opt: TuyChonOng): Ong => {
  const canh = opt.canh ?? 16;
  const clean = loaiTrung(opt.duong, 1e-4);
  if (clean.length < 2) throw new Error('Đường tâm cần ít nhất hai điểm khác nhau');
  const rough = new THREE.CatmullRomCurve3(clean, false, 'centripetal');
  rough.arcLengthDivisions = 400;
  const chieuDai = rough.getLength();
  const buoc = opt.buoc ?? Math.max(24, Math.ceil(chieuDai / (opt.khoangCach ?? chieuDai / 120)));
  const {pts} = chiaDeu(clean, buoc);

  // tiếp tuyến: sai phân trung tâm trên các điểm đã chia đều
  const T = pts.map((_, i) => pts[Math.min(buoc, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize());
  // khung truyền song song: xoay pháp tuyến cùng phép xoay đưa T[i-1] về T[i]
  const hint = opt.huongLen ? toV3(opt.huongLen) : new THREE.Vector3(0, 1, 0);
  const N: THREE.Vector3[] = [];
  const B: THREE.Vector3[] = [];
  const n0 = hint.clone().addScaledVector(T[0], -hint.dot(T[0]));
  if (n0.lengthSq() < 1e-6) {
    const ax = Math.abs(T[0].x) < Math.abs(T[0].y) && Math.abs(T[0].x) < Math.abs(T[0].z) ? new THREE.Vector3(1, 0, 0) : Math.abs(T[0].y) < Math.abs(T[0].z) ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
    n0.copy(ax).addScaledVector(T[0], -ax.dot(T[0]));
  }
  N.push(n0.normalize());
  const q = new THREE.Quaternion();
  for (let i = 1; i <= buoc; i++) {
    q.setFromUnitVectors(T[i - 1], T[i]);
    const n = N[i - 1].clone().applyQuaternion(q);
    n.addScaledVector(T[i], -n.dot(T[i])).normalize();
    N.push(n);
  }
  for (let i = 0; i <= buoc; i++) B.push(new THREE.Vector3().crossVectors(T[i], N[i]).normalize());

  const sec = (u: number) => {
    const r = opt.banKinh(clamp01(u));
    const [rx, ry] = typeof r === 'number' ? [r, r] : r;
    return {rx: Math.max(1e-3, rx), ry: Math.max(1e-3, ry)};
  };

  // đỉnh, màu
  const colA = new THREE.Color(opt.mau?.a ?? '#ffffff');
  const colB = new THREE.Color(opt.mau?.b ?? opt.mau?.a ?? '#ffffff');
  const grain = opt.mau?.bienDo ?? 0.08;
  const freq = opt.mau?.tanSo ?? 0.25;
  const seed = opt.mau?.hatGiong ?? 7;
  const nv = (buoc + 1) * canh;
  const pos = new Float32Array(nv * 3);
  const col = new Float32Array(nv * 3);
  const tmp = new THREE.Vector3();
  const rad = new THREE.Vector3();
  const tint = new THREE.Color();
  for (let i = 0; i <= buoc; i++) {
    const u = i / buoc;
    const {rx, ry} = sec(u);
    for (let j = 0; j < canh; j++) {
      const a = (j / canh) * TAU;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      tmp.copy(pts[i]).addScaledVector(N[i], ca * rx).addScaledVector(B[i], sa * ry);
      if (opt.nanSong) {
        rad.copy(N[i]).multiplyScalar(ca / rx).addScaledVector(B[i], sa / ry).normalize();
        tmp.addScaledVector(rad, opt.nanSong(u, a, tmp));
      }
      const k = (i * canh + j) * 3;
      pos[k] = tmp.x;
      pos[k + 1] = tmp.y;
      pos[k + 2] = tmp.z;
      const m = nhieuTang(tmp.x * freq, tmp.y * freq, tmp.z * freq, seed, 3) * 0.5 + 0.5;
      const g = 1 + grain * nhieu3(tmp.x * freq * 4, tmp.y * freq * 4, tmp.z * freq * 4, seed);
      tint.copy(colA).lerp(colB, m).multiplyScalar(g);
      col[k] = tint.r;
      col[k + 1] = tint.g;
      col[k + 2] = tint.b;
    }
  }

  // chỉ số: mặt ống, rồi nắp
  const idx: number[] = [];
  for (let i = 0; i < buoc; i++) {
    for (let j = 0; j < canh; j++) {
      const a = i * canh + j;
      const b = i * canh + ((j + 1) % canh);
      const c = (i + 1) * canh + j;
      const d = (i + 1) * canh + ((j + 1) % canh);
      idx.push(a, b, c, b, d, c);
    }
  }
  const tubeCount = idx.length;
  const extra: number[] = [];
  const cap = (ring: number, end: boolean) => {
    const centre = nv + extra.length / 3;
    const p = pts[ring];
    extra.push(p.x, p.y, p.z);
    for (let j = 0; j < canh; j++) {
      const a = ring * canh + j;
      const b = ring * canh + ((j + 1) % canh);
      if (end) idx.push(centre, a, b);
      else idx.push(centre, b, a);
    }
  };
  const caps: [number, boolean][] = [];
  if (opt.capDau) caps.push([0, false]);
  if (opt.capCuoi) caps.push([buoc, true]);
  const colExtra: number[] = [];
  for (const [ring, end] of caps) {
    cap(ring, end);
    const k = ring * canh * 3;
    colExtra.push(col[k], col[k + 1], col[k + 2]);
  }
  const posAll = new Float32Array(pos.length + extra.length);
  posAll.set(pos);
  posAll.set(extra, pos.length);
  const colAll = new Float32Array(col.length + colExtra.length);
  colAll.set(col);
  colAll.set(colExtra, col.length);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(posAll, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colAll, 3));
  geometry.setIndex(idx);
  geometry.computeVertexNormals();
  geometry.userData = {buoc, canh, tubeCount, indexCount: idx.length};
  geometry.computeBoundingSphere();

  // truy vấn
  const norm = geometry.getAttribute('normal') as THREE.BufferAttribute;
  const posA = geometry.getAttribute('position') as THREE.BufferAttribute;
  const locU = (u: number) => {
    const x = clamp01(u) * buoc;
    const i = Math.min(Math.floor(x), buoc - 1);
    return {i, f: x - i};
  };
  const bilinear = (attr: THREE.BufferAttribute, u: number, a: number, out: THREE.Vector3) => {
    const {i, f} = locU(u);
    const y = (((a / TAU) % 1) + 1) % 1 * canh;
    const j = Math.floor(y) % canh;
    const g = y - Math.floor(y);
    const j1 = (j + 1) % canh;
    const at = (r: number, c: number, v: THREE.Vector3) => v.fromBufferAttribute(attr, r * canh + c);
    const p00 = at(i, j, new THREE.Vector3());
    const p01 = at(i, j1, new THREE.Vector3());
    const p10 = at(i + 1, j, new THREE.Vector3());
    const p11 = at(i + 1, j1, new THREE.Vector3());
    return out.copy(p00.lerp(p01, g)).lerp(p10.lerp(p11, g), f);
  };
  const tam = (u: number, out = new THREE.Vector3()) => {
    const {i, f} = locU(u);
    return out.copy(pts[i]).lerp(pts[i + 1], f);
  };
  const khung = (u: number) => {
    const {i, f} = locU(u);
    const t = T[i].clone().lerp(T[i + 1], f).normalize();
    const n = N[i].clone().lerp(N[i + 1], f);
    n.addScaledVector(t, -n.dot(t)).normalize();
    return {t, n, b: new THREE.Vector3().crossVectors(t, n).normalize()};
  };
  return {
    geometry,
    buoc,
    canh,
    chieuDai,
    diemTam: pts,
    tam,
    khung,
    matCat: sec,
    viTri: (u, a, out = new THREE.Vector3()) => bilinear(posA, u, a, out),
    phap: (u, a, out = new THREE.Vector3()) => bilinear(norm, u, a, out).normalize(),
    vong: (u) => Array.from({length: canh}, (_, j) => bilinear(posA, u, (j / canh) * TAU, new THREE.Vector3())),
  };
};

/** Cho ống mọc dần: f in [0, 1] là phần đã mọc. Cắt theo cả vòng (không cắt giữa vòng) nên mép đầu ống không răng cưa */
export const moDan = (geometry: THREE.BufferGeometry, f: number) => {
  const {buoc, canh, indexCount} = geometry.userData as {buoc: number; canh: number; indexCount: number};
  const k = clamp01(f);
  geometry.setDrawRange(0, k >= 1 ? indexCount : Math.floor(k * buoc) * canh * 6);
};
