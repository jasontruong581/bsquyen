/* Vật của cảnh s2, s4, s5 trong "Phố tế bào": dãy nhà tế bào nhỏ ngủ gật bên bờ dưới, biển chỉ đường ba dạng bệnh, biển gỗ "Tiểu đường", thẻ số liệu "Hơn 90%", ruy băng chương.
   Mọi chữ lấy từ canh/chu-tren-hinh.ts. Hình người là dáng "hạt đậu" không mặt. */
import {FONT} from '../../src/common/overlays';
import {countUp, formatVi} from '../../src/dai/chart-math';
import {popScale} from '../../src/dai/flat-math';
import {MAU} from '../../src/dai/layout-ngang';
import {clamp01, MAU_TG, smooth, tho, tron} from '../../src/dai/the-gioi';
import {CHU} from '../canh/chu-tren-hinh';
import {T} from '../canh/moc';

const N = MAU_TG.navy;
const KEM = '#fbf1e1';

/* ---------- dãy nhà tế bào nhỏ bên bờ dưới (mắt ngủ gật, cửa sổ tối) ---------- */
export const DAY_NHA = [2150, 2550, 2950];
const NHA_Y = 1400;
export const NhaNho = ({x, t, seed}: {x: number; t: number; seed: number}) => {
  const th = tho(t, seed + 2, 0.01);
  const y = NHA_Y;
  return (
    <g transform={`translate(${x} ${y}) scale(${th} ${th}) translate(${-x} ${-y})`}>
      <rect x={x - 105} y={y - 100} width={210} height={100} fill={MAU_TG.tuong} stroke={N} strokeWidth={5} />
      <polygon points={`${x - 128},${y - 100} ${x},${y - 185} ${x + 128},${y - 100}`} fill={MAU_TG.mai} stroke={N} strokeWidth={5} strokeLinejoin="round" />
      {[-42, 42].map((dx) => (
        <g key={dx}>
          <rect x={x + dx - 27} y={y - 88} width={54} height={50} rx={13} fill="#9fb3c8" />
          <circle cx={x + dx} cy={y - 60} r={13} fill={N} />
          <circle cx={x + dx - 4} cy={y - 65} r={4} fill="#fff" />
          <path d={`M ${x + dx - 27} ${y - 88} H ${x + dx + 27} V ${y - 64} H ${x + dx - 27} Z`} fill="#e8a57a" />
          <rect x={x + dx - 27} y={y - 88} width={54} height={50} rx={13} fill="none" stroke={N} strokeWidth={4.5} />
          <path d={`M ${x + dx - 18} ${y - 96} L ${x + dx + 16} ${y - 100}`} stroke={N} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      ))}
      <rect x={x - 20} y={y - 34} width={40} height={34} rx={6} fill="#c5d5e4" stroke={N} strokeWidth={4.5} />
    </g>
  );
};

/* ---------- biển ---------- */
/** Biển chỉ đường mũi tên: nảy lên từ chân cột tại giây `tu` */
export const BienChiDuong = ({x, base, text, tu, t}: {x: number; base: number; text: string; tu: number; t: number}) => {
  const s = Math.min(1.06, popScale(t - tu)) * 1.18; // 1,18: biển đủ lớn khi máy quay đã lùi xa
  if (s <= 0.01) return null;
  const y0 = base - 330;
  return (
    <g transform={`translate(${x} ${base}) scale(${s}) translate(${-x} ${-base})`}>
      <ellipse cx={x} cy={base} rx={60} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 11} y={y0 + 20} width={22} height={base - y0 - 20} rx={5} fill="#c99a63" stroke={N} strokeWidth={5} />
      <polygon points={`${x - 170},${y0} ${x + 120},${y0} ${x + 172},${y0 + 55} ${x + 120},${y0 + 110} ${x - 170},${y0 + 110}`} fill="#f3d9a4" stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
      <text x={x - 20} y={y0 + 76} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill={N}>
        {text}
      </text>
    </g>
  );
};
export const BIEN_DANG = [
  {text: CHU.type1, x: 850, tu: T.type1},
  {text: CHU.type2, x: 1300, tu: T.type2},
  {text: CHU.thaiKy, x: 1750, tu: T.gest},
];
export const BIEN_BASE = 1440;

/** Biển gỗ cắm bờ sông (vật trong thế giới), hai dòng chữ (dòng 1 cam đất, dòng 2 navy): nảy lên tại giây `tu`; `cx` tâm ngang, `base` chân cột (mặc định: bờ sông gần nhà tế bào). */
export const BienGoTong = ({t, tu, dong1, dong2, cx = 2180, base = 680}: {t: number; tu: number; dong1: string; dong2: string; cx?: number; base?: number}) => {
  const s = Math.min(1.06, popScale(t - tu));
  if (s <= 0.01) return null;
  const [l1, l2] = [dong1, dong2];
  return (
    <g transform={`translate(${cx} ${base}) scale(${s}) translate(${-cx} ${-base})`}>
      <rect x={cx - 150} y={520} width={22} height={base - 520} rx={5} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={cx + 128} y={520} width={22} height={base - 520} rx={5} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={cx - 290} y={350} width={580} height={190} rx={16} fill="#e8c58e" stroke={N} strokeWidth={6} />
      <rect x={cx - 274} y={366} width={548} height={158} rx={10} fill="none" stroke="#b98a4e" strokeWidth={4} />
      <text x={cx} y={430} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={MAU_TG.camDat}>
        {l1}
      </text>
      <text x={cx} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={N}>
        {l2}
      </text>
    </g>
  );
};

/** Biển gỗ của bản thử: "Tiểu đường: đường huyết quá cao", nảy lên lúc nói "Đó chính là" (s4) */
export const BienGo = ({t}: {t: number}) => {
  const [l1, l2] = CHU.tieuDuong.split(': ');
  return <BienGoTong t={t} tu={T.thatIs} dong1={l1 + ':'} dong2={l2} />;
};

/* ---------- hàng người hạt đậu không mặt (thẻ số liệu "Hơn 90%": 10 hình người, 9 đổi màu cam) ---------- */
export const Nguoi = ({x, y, mau, s}: {x: number; y: number; mau: string; s: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-34} r={13} fill={mau} stroke={N} strokeWidth={3.5} />
    <path d="M -17 22 C -19 -6 -12 -17 0 -17 C 12 -17 19 -6 17 22 Z" fill={mau} stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);
/** Hàng người không mặt (SVG, đặt trong <svg> hoặc <g>): người i nảy ra tại tu + 0.08 i; `soCam` người đầu đổi từ xám xanh sang cam tại tuCam + 0.07 i. x0/y = người đầu, buoc = khoảng cách ngang, co = cỡ. */
export const HangNguoi = ({t, tu, tuCam, so = 10, soCam = 9, x0 = 566, y = 104, buoc = 38, co = 0.62}: {t: number; tu: number; tuCam: number; so?: number; soCam?: number; x0?: number; y?: number; buoc?: number; co?: number}) => (
  <>
    {Array.from({length: so}, (_, i) => {
      const a = smooth((t - tu - 0.08 * i) / 0.25);
      const cam = i < soCam ? smooth((t - tuCam - 0.07 * i) / 0.3) : 0;
      return <Nguoi key={i} x={x0 + i * buoc} y={y + 8 * (1 - a)} s={co * (0.4 + 0.6 * a)} mau={tron('#aebdcc', '#f26e21', cam)} />;
    })}
  </>
);
export const THE_SO = {x: 900, y: 70, w: 940, h: 262};
/** `ra` = giây thẻ bắt đầu mờ đi */
export const TheSoLieu = ({t, ra}: {t: number; ra: number}) => {
  const vao = Math.min(1.04, popScale(t - T.more + 0.15));
  const roi = 1 - smooth((t - ra) / 0.4);
  if (vao <= 0.01 || roi <= 0.01) return null;
  const g = CHU.the90;
  const so = countUp(t, T.more, 1.2, g.giaTri);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}} opacity={roi}>
      <g transform={`translate(${THE_SO.x + THE_SO.w / 2} ${THE_SO.y + THE_SO.h / 2}) scale(${vao}) rotate(-0.6) translate(${-THE_SO.w / 2} ${-THE_SO.h / 2})`}>
        <rect x={6} y={10} width={THE_SO.w} height={THE_SO.h} rx={24} fill="#3b2a1e" opacity={0.18} />
        <rect x={0} y={0} width={THE_SO.w} height={THE_SO.h} rx={24} fill="#fffaf0" stroke={N} strokeWidth={5} />
        <HangNguoi t={t} tu={T.more} tuCam={T.n90} />
        <text x={36} y={118} fontFamily={FONT} fontWeight={800} fontSize={104} fill={MAU.cam}>
          {g.tienTo}
          {formatVi(Math.round(so))}
          {g.donVi}
        </text>
        <text x={38} y={176} fontFamily={FONT} fontWeight={700} fontSize={36} fill={N}>
          {g.nhan}
        </text>
        <text x={38} y={232} fontFamily={FONT} fontWeight={600} fontSize={28} fill="#4a5b6e">
          {g.nguon}
        </text>
      </g>
    </svg>
  );
};

/* ---------- ruy băng chương: dải nhỏ ở góc trên trái, hiện trên cảnh đang chạy ---------- */
export const RuyBang = ({t, tu, den, text}: {t: number; tu: number; den: number; text: string}) => {
  if (t < tu || t > den) return null;
  const vao = smooth(clamp01((t - tu) / 0.45));
  const ra = smooth(clamp01((t - (den - 0.4)) / 0.4));
  const dx = -640 * (1 - vao) - 640 * ra;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${dx} 60)`}>
        <path d="M 0 0 H 640 L 612 36 L 640 72 H 0 Z" fill={N} />
        <path d="M 0 72 H 36 L 0 100 Z" fill="#0b2744" />
        <text x={36} y={50} fontFamily={FONT} fontWeight={700} fontSize={36} fill={KEM}>
          {text}
        </text>
      </g>
    </svg>
  );
};
