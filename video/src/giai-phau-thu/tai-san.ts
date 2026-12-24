/* Dữ liệu hình của cảnh thử "giải phẫu": một đoạn dạ dày dựng bằng ống quét (vỏ ngoài, lòng có nếp gấp, mặt cắt 4 lớp),
   hai cây mạch (động mạch đỏ, tĩnh mạch tím) bám mặt ngoài, và thân gốc động mạch làm lòng mạch cho hồng cầu chảy.
   Dựng một lần khi cần (once), mọi thứ tất định theo hạt giống. Hình MINH HOẠ, không phải giải phẫu chính xác. */
import * as THREE from 'three';
import {nhieu3, nhieuTang, taoCayMach, taoDongMau, taoMatCat, taoOng, gopNhanh, type Nhanh, type Ong} from '../common/giai-phau';
import {makeCamera, type CamKey} from '../common/camera-hermite';

const once = <T,>(f: () => T) => {
  let v: T | undefined;
  return () => (v ??= f());
};
const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* ---------- đoạn dạ dày: đường tâm hình chữ J, cắt ngang ở u = 1 ---------- */
const DUONG: [number, number, number][] = [
  [-20, 22, 0], [-26, 10, 0], [-24, -4, 2], [-14, -14, 5], [0, -18, 6], [14, -16, 4], [26, -10, 0], [34, -4, -4],
];
/** Bán kính ngoài [rx, ry]: vòm ở đáy vị (u < 0.12), thân phình nhẹ, thu hẹp dần về chỗ cắt */
const BANKINH = (u: number): [number, number] => {
  const dome = u < 0.12 ? Math.sqrt(Math.max(0, 1 - ((0.12 - u) / 0.12) ** 2)) : 1;
  const body = (1 + 0.12 * Math.sin(Math.PI * Math.min(1, u * 1.1)) - 0.1 * smooth(0.75, 1, u)) * dome;
  return [12 * body, 10 * body];
};
/** Độ dày các lớp từ ngoài vào: thanh mạc, cơ, dưới niêm, niêm mạc (tổng 2.6) */
const LOP = [0, 0.35, 1.45, 1.95, 2.6];
export const MAU_LOP = ['#E9B8A4', '#C0505A', '#F4DEC8', '#E58A90'];

const vo = (d: number, nanSong?: (u: number, a: number, p: THREE.Vector3) => number, mau?: Parameters<typeof taoOng>[0]['mau']) =>
  taoOng({
    duong: DUONG,
    banKinh: (u) => {
      const [a, b] = BANKINH(u);
      return [Math.max(0.02, a - d), Math.max(0.02, b - d)];
    },
    canh: 72,
    buoc: 170,
    nanSong,
    mau,
    huongLen: [0, 1, 0],
  });

export const taiSan = once(() => {
  const ngoai = vo(0, (_u, _a, p) => 0.3 * nhieuTang(p.x * 0.22, p.y * 0.22, p.z * 0.22, 'vo', 2) + 0.07 * nhieu3(p.x * 1.3, p.y * 1.3, p.z * 1.3, 'vo2'), {a: '#CF7F7C', b: '#F0BDA8', bienDo: 0.16, tanSo: 0.22, hatGiong: 'vo'});
  // nếp gấp niêm mạc: gờ ở chỗ nhiễu đổi dấu, nhô vào lòng
  const nep = (_u: number, _a: number, p: THREE.Vector3) => -0.85 * (1 - Math.abs(nhieuTang(p.x * 0.13, p.y * 0.13, p.z * 0.13, 'nep', 2))) ** 3;
  const trong = vo(LOP[4], nep, {a: '#D8606E', b: '#EE9AA0', bienDo: 0.1, tanSo: 0.2, hatGiong: 'nep'});
  const lop = LOP.slice(1, 4).map((d) => vo(d));
  const vong = [ngoai.vong(1), ...lop.map((o) => o.vong(1)), trong.vong(1)];
  const tCut = ngoai.khung(1).t;
  const matCat = taoMatCat(vong, MAU_LOP, tCut);
  const tamCat = ngoai.tam(1);

  // hai cây mạch bám mặt ngoài. a = -PI/2 là phía +Z (phía máy quay)
  const H = -Math.PI / 2;
  const dongMach = taoCayMach({
    be: ngoai,
    hatGiong: 21,
    doSau: 3,
    mau: {a: '#A8283A', b: '#E0606A', bienDo: 0.22, tanSo: 1.1, hatGiong: 'dm'},
    nanSong: (_u, _a, p) => 0.1 * nhieu3(p.x * 2.6, p.y * 2.6, p.z * 2.6, 'dmb') + 0.05 * nhieu3(p.x * 6, p.y * 6, p.z * 6, 'dmc'),
    goc: [
      {u: 0.82, a: H + 0.1, huong: Math.PI, banKinh: 2.1, dai: 24, nang: 1.0}, // thân gốc: máy quay đi vào trong lòng
      {u: 0.9, a: H + 1.0, huong: Math.PI + 0.3, banKinh: 1.0, dai: 21, nang: 0.8},
      {u: 0.9, a: H - 1.0, huong: Math.PI - 0.3, banKinh: 1.0, dai: 20, nang: 0.8},
      {u: 0.5, a: H + 0.3, huong: 0.3, banKinh: 0.9, dai: 17, nang: 0.8},
    ],
  });
  const tinhMach = taoCayMach({
    be: ngoai,
    hatGiong: 77,
    doSau: 3,
    mau: {a: '#5A57A0', b: '#7C78C4', bienDo: 0.1, tanSo: 0.9, hatGiong: 'tm'},
    nanSong: (_u, _a, p) => 0.05 * nhieu3(p.x * 2.4, p.y * 2.4, p.z * 2.4, 'tmb'),
    goc: [
      {u: 0.86, a: H - 0.45, huong: Math.PI + 0.1, banKinh: 1.2, dai: 22, nang: 0.8},
      {u: 0.34, a: H - 1.2, huong: 0.2, banKinh: 0.9, dai: 18, nang: 0.8},
      {u: 0.2, a: H + 0.6, huong: 0.1, banKinh: 0.8, dai: 14, nang: 0.8},
    ],
  });

  const maoMach = taoCayMach({
    be: ngoai,
    hatGiong: 303,
    doSau: 4,
    tiLeBanKinh: 0.85,
    tiLeDai: 0.8,
    gocRe: 0.7,
    uon: 0.45,
    canh: 6,
    mau: {a: '#D44A58', b: '#F08A8E', bienDo: 0.12, tanSo: 1, hatGiong: 'mm'},
    goc: Array.from({length: 14}, (_, i) => ({u: 0.18 + 0.055 * i, a: -Math.PI / 2 + (i % 2 ? 1 : -1) * (0.3 + 0.12 * (i % 5)), huong: (i % 2 ? 1 : -1) * Math.PI / 2 + 0.4 * (i % 3 - 1), banKinh: 0.34, dai: 9, nang: 0.6})),
  });
  const than = dongMach.nhanh[0];
  const phanCon = gopNhanh(dongMach.nhanh.slice(1));
  const hinhTinhMach = gopNhanh([...tinhMach.nhanh, ...maoMach.nhanh]);
  const dong = taoDongMau({ong: than.ong, banKinhTe: 0.3, tocDo: 5, matDo: 1.15, hatGiong: 'hc'});
  return {ngoai, trong, matCat, tamCat, tCut, than, phanCon, hinhTinhMach, dong};
});

/* ---------- máy quay: các mốc [t, mắt, điểm nhìn] đổi sang toạ độ (phương vị, góc nâng, khoảng cách) của makeCamera ---------- */
type Moc = {t: number; mat: THREE.Vector3; nhin: THREE.Vector3};
const FOV = 50;
const tuMoc = (m: Moc[]): {keys: CamKey[]; tieuCu: (t: number) => number} => {
  const keys: CamKey[] = m.map(({t, mat, nhin}) => {
    const v = mat.clone().sub(nhin);
    const d = v.length();
    const az = Math.atan2(v.x, v.z);
    const el = Math.asin(v.y / d);
    return [t, THREE.MathUtils.radToDeg(az), THREE.MathUtils.radToDeg(el), d, nhin.x, nhin.y, nhin.z];
  });
  // gỡ nhảy góc 360 độ giữa hai mốc liền nhau để phương vị không quay vòng ngược
  for (let i = 1; i < keys.length; i++) {
    while (keys[i][1] - keys[i - 1][1] > 180) keys[i][1] -= 360;
    while (keys[i][1] - keys[i - 1][1] < -180) keys[i][1] += 360;
  }
  const tieuCu = (t: number) => {
    if (t <= keys[0][0]) return keys[0][3];
    for (let i = 1; i < keys.length; i++) {
      if (t <= keys[i][0]) {
        const f = smooth(keys[i - 1][0], keys[i][0], t);
        return keys[i - 1][3] + (keys[i][3] - keys[i - 1][3]) * f;
      }
    }
    return keys[keys.length - 1][3];
  };
  return {keys, tieuCu};
};

export const mayQuay = once(() => {
  const {than, ngoai, tamCat, tCut} = taiSan();
  const P = (s: number) => than.ong.tam(s);
  const T = (s: number) => than.ong.khung(s).t;
  const kc = (s: number, tien: number) => ({mat: P(s), nhin: P(s).add(T(s).multiplyScalar(tien))});
  const A = kc(0.36, 3.6);
  const B = kc(0.62, 3.6);
  const ra = P(0.7);
  // hướng "lên khỏi mặt cơ quan" tại chỗ đó: từ điểm gần nhất trên trục cơ quan tới thân gốc
  const gan = ngoai.diemTam.reduce((best, p) => (p.distanceTo(ra) < best.distanceTo(ra) ? p : best));
  const lenTrenMat = ra.clone().sub(gan).normalize();
  const cuoi = tamCat.clone();
  const moc: Moc[] = [
    {t: 0, ...A},
    {t: 5.2, ...B},
    {t: 8, mat: ra.clone().addScaledVector(lenTrenMat, 8).addScaledVector(T(0.7), -9), nhin: P(0.78)},
    {t: 11.5, mat: new THREE.Vector3(14, -6, 54), nhin: new THREE.Vector3(10, -12, 8)},
    {t: 14.8, mat: new THREE.Vector3(52, 10, 40), nhin: new THREE.Vector3(14, -4, -2)},
    {t: 18, mat: cuoi.clone().addScaledVector(tCut, 36).add(new THREE.Vector3(0, 7, 2)), nhin: cuoi.clone().addScaledVector(tCut, -6).add(new THREE.Vector3(0, 1, 0))},
  ];
  const {keys, tieuCu} = tuMoc(moc);
  return {...makeCamera(keys, FOV, 0.1), tieuCu, fov: FOV};
});

export type {Nhanh, Ong};
