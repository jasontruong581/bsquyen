/* Khung dựng chung cho các chương "thế giới" của V037: nền kem/đào, máy quay Hermite theo mốc lời đọc, lớp thị sai, hạt bụi sáng, độ dốc sáng, ruy băng chương.
   Mỗi chương tự dựng một `Chuong*` (ch-*.tsx) dùng <TheGioiHa> và các hàm tc/K dưới đây. Mọi mốc máy quay tính từ ranh cảnh (canh) hoặc từ khoá lời (tuKhoa),
   nên đổi giọng không làm lệch hình. */
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {DoDocSang, HatBuiSang, makeCamera, TheGioiDefs, type Cam, type CamKey, type Pt} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {chuongTaiKhung, khungBatDauChuong, nhanChuong, RuyBangChuong} from './day-du-chung';
import {canh, tuKhoa} from './moc-day-du';
import {CAM_DAT, KEM, NAVY} from './vat-ha';

export const HOME: Pt = {x: 960, y: 540};

/** Giây tuyệt đối tại tỉ lệ p (0..1) của khoảng cảnh [lời bắt đầu, cảnh kế bắt đầu) */
export const tc = (id: string, p: number) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c.batDau + p * (c.hetCanh - c.batDau);
};
/** Mốc máy quay tại tỉ lệ p của cảnh id */
export const K = (id: string, p: number, x: number, y: number, z: number, v?: number): CamKey => (v === undefined ? [tc(id, p), x, y, z] : [tc(id, p), x, y, z, v]);
/** Mốc máy quay tại chữ khoá trong lời của cảnh (cộng lệch giây `d`) */
export const KT = (id: string, khoa: string | number, x: number, y: number, z: number, d = 0, v?: number): CamKey => (v === undefined ? [tuKhoa(id, khoa) + d, x, y, z] : [tuKhoa(id, khoa) + d, x, y, z, v]);
/** Bảo đảm mốc tăng dần (khoảng cách tối thiểu 0,15 s) để makeCamera không báo lỗi khi mốc từ khoá sát nhau */
export const lamMay = (keys: CamKey[], troi: {px: number; zoom: number} | false = {px: 5, zoom: 0.004}) => {
  const out: CamKey[] = [];
  for (const k of keys) {
    const truoc = out[out.length - 1];
    out.push(truoc && k[0] < truoc[0] + 0.15 ? ([truoc[0] + 0.15, ...k.slice(1)] as CamKey) : k);
  }
  return makeCamera(out, {troi});
};

/** Độ hiện 0..1 trong khoảng [a, b] giây, mờ vào/ra mỗi bên `m` giây */
export const trong = (t: number, a: number, b: number, m = 0.5) => Math.max(0, Math.min(1, (t - a) / m, (b - t) / m));

export const NEN_HA: [string, string] = ['#fff4e2', '#fde2cc'];

/** Chữ trong thế giới: nét kem ngoài cho dễ đọc */
export const ChuThe = ({x, y, co = 44, mau = NAVY, anchor = 'middle', children, op = 1, dam = 800}: {x: number; y: number; co?: number; mau?: string; anchor?: 'start' | 'middle' | 'end'; children: ReactNode; op?: number; dam?: number}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={dam} fontSize={co} fill={mau} stroke={KEM} strokeWidth={co * 0.2} strokeLinejoin="round" paintOrder="stroke" opacity={op}>
    {children}
  </text>
);

/** Đám mây mềm (lớp trời) */
export const May = ({x, y, s = 1, op = 0.8}: {x: number; y: number; s?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} fill="#fffaf0">
    <ellipse cx={0} cy={0} rx={120} ry={38} />
    <ellipse cx={-50} cy={-26} rx={52} ry={40} />
    <ellipse cx={30} cy={-38} rx={60} ry={46} />
    <ellipse cx={80} cy={-10} rx={44} ry={30} />
  </g>
);

/** Dãy đồi xa (lớp xa): sóng mềm màu đào nhạt, trải từ x0 đến x1, đáy ở y */
export const Doi = ({x0, x1, y, cao = 120, mau = '#f6d7bd', pha = 0}: {x0: number; x1: number; y: number; cao?: number; mau?: string; pha?: number}) => {
  const buoc = 260;
  let d = `M ${x0} ${y + 900}`;
  for (let x = x0; x <= x1; x += buoc) d += ` L ${x} ${y - cao * (0.5 + 0.5 * Math.sin(x * 0.0037 + pha))}`;
  d += ` L ${x1} ${y + 900} Z`;
  return <path d={d} fill={mau} />;
};

/** Mặt đất: dải màu từ x0 đến x1, mặt trên ở y (viền navy mảnh) */
export const MatDat = ({x0, x1, y, mau = '#e8c9a0', day = 600}: {x0: number; x1: number; y: number; mau?: string; day?: number}) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={day} fill={mau} />
    <line x1={x0} y1={y} x2={x1} y2={y} stroke={NAVY} strokeWidth={6} />
    {Array.from({length: Math.ceil((x1 - x0) / 220)}, (_, i) => (
      <path key={i} d={`M ${x0 + i * 220 + 40} ${y + 40} h 70`} stroke="#d1ad7f" strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

/**
 * Vỏ của một chương thế giới. `lop` là hàm vẽ các lớp (nhận máy quay) bên trong <svg>; `tren` vẽ lên trên (nhãn, HUD màn hình).
 * Tự vẽ ruy băng chương (trừ chương 0) và nền. `toi` 0..1: phủ ám xanh lạnh cho đoạn nặng.
 */
export const TheGioiHa = ({frame, cam, lop, tren, toi = 0, chuong, nen = NEN_HA, bui = true}: {frame: number; cam: Cam; lop: ReactNode; tren?: ReactNode; toi?: number; chuong: number; nen?: [string, string]; bui?: boolean}) => {
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{background: `linear-gradient(170deg, ${nen[0]} 0%, ${nen[1]} 100%)`}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        {lop}
        {bui && <HatBuiSang t={t} cam={cam} home={HOME} />}
      </svg>
      {toi > 0 && <AbsoluteFill style={{background: `rgba(70,86,110,${0.42 * toi})`, mixBlendMode: 'multiply'}} />}
      <DoDocSang t={t} />
      {tren && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          {tren}
        </svg>
      )}
      {chuong > 0 && chuongTaiKhung(frame) === chuong && <RuyBangChuong frame={frame} ten={nhanChuong(chuong)} batDau={khungBatDauChuong(chuong)} />}
    </AbsoluteFill>
  );
};

/** Chấm sáng cảnh báo (vòng tròn đập) tại điểm p của lớp hiện tại */
export const VongCanhBao = ({x, y, t, mau = CAM_DAT, r = 40}: {x: number; y: number; t: number; mau?: string; r?: number}) => (
  <circle cx={x} cy={y} r={r * (1 + 0.15 * Math.sin(t * 6))} fill="none" stroke={mau} strokeWidth={7} opacity={0.8} />
);

/** Dòng chữ trên màn hình (toạ độ 1920x1080), hiện mờ vào/ra trong [tu, den]; đặt trong phần `tren` */
export const ChuMan = ({t, tu, den, y = 170, x = 960, co = 48, mau = NAVY, children}: {t: number; tu: number; den: number; y?: number; x?: number; co?: number; mau?: string; children: ReactNode}) => {
  if (t < tu || t > den) return null;
  const a = Math.max(0, Math.min(1, (t - tu) / 0.5, (den - t) / 0.5));
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={co} fill={mau} stroke={KEM} strokeWidth={co * 0.22} strokeLinejoin="round" paintOrder="stroke" opacity={a}>
      {children}
    </text>
  );
};

/** Nội suy mượt từ a sang b trong [t0, t1] (ngoài khoảng giữ nguyên) */
export const ramp = (t: number, t0: number, t1: number, a: number, b: number) => {
  const k = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
  return a + (b - a) * k * k * (3 - 2 * k);
};