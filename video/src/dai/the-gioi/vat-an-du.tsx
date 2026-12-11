/* Vật ẩn dụ của "Phố tế bào" (SVG, mọi chuyển động tính từ giây t): hạt glucose, chìa khoá insulin, ổ khoá và cửa, ngôi nhà tế bào, xưởng tuỵ.
   Quy ước: vật có hai chấm mắt và không miệng; mắt chớp mỗi 3-5 giây; thân "thở" nhẹ; ở đoạn nặng dùng `nhamMat`/`ton` trung tính, không dùng nét vui.
   Màu theo sách phong cách hướng hình (plans/261211-0013-video-benh-tieu-duong/huong-hinh-v2.md, mục 2.1). Gradient dùng chung nằm ở <TheGioiDefs/>, đặt một lần trong <svg> gốc. */
import {MAU} from '../layout-ngang';
import {clamp01, smooth, type Pt} from './the-gioi-math';

export const MAU_TG = {
  navy: MAU.navy,
  kem: '#fbf1e1',
  kemXa: '#f3e2c8',
  longMach: '#ffe4dc',
  longMachSau: '#f7c9c0',
  thanhMach: '#c9736b',
  hongCau: '#d9605a',
  glucose: '#ffb020',
  glucoseVien: '#c97a00',
  insulin: '#1f6fb8',
  insulinSang: '#7db7e8',
  tuong: '#fff4dc',
  mai: '#f08a4b',
  den: '#ffd54a',
  tuy: '#f2c063',
  tuyVien: '#c98f2b',
  camDat: '#c0561b',
} as const;

/** mix hai màu #rrggbb */
export const tron = (a: string, b: string, p: number) => {
  const k = clamp01(p);
  const ch = (s: string, i: number) => parseInt(s.slice(1 + 2 * i, 3 + 2 * i), 16);
  const c = (i: number) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * k);
  return `#${[0, 1, 2].map((i) => c(i).toString(16).padStart(2, '0')).join('')}`;
};

/** Gradient dùng chung của các vật ẩn dụ */
export const TheGioiDefs = () => (
  <defs>
    <radialGradient id="tg-gold" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffe27a" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffe27a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="tg-keyglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#bfe0fa" stopOpacity="0.95" />
      <stop offset="0.6" stopColor="#9fd0f5" stopOpacity="0.35" />
      <stop offset="1" stopColor="#9fd0f5" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="tg-warm" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffe58a" stopOpacity="0.85" />
      <stop offset="0.5" stopColor="#ffd37a" stopOpacity="0.3" />
      <stop offset="1" stopColor="#ffd37a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="tg-bokeh" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
      <stop offset="0.6" stopColor="#fff6dc" stopOpacity="0.5" />
      <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="tg-lumen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffeee8" />
      <stop offset="1" stopColor="#f7c9c0" />
    </linearGradient>
    <linearGradient id="tg-xuong" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f8d995" />
      <stop offset="1" stopColor="#e8ad4e" />
    </linearGradient>
    <linearGradient id="tg-doi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f6d9a6" />
      <stop offset="1" stopColor="#ecc088" />
    </linearGradient>
    <linearGradient id="tg-dat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f3e2c8" />
      <stop offset="1" stopColor="#e8cba2" />
    </linearGradient>
    <linearGradient id="tg-troi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffe6cf" />
      <stop offset="0.55" stopColor="#fdf0df" />
      <stop offset="1" stopColor="#f9dccb" />
    </linearGradient>
  </defs>
);

/* ---------- mắt ---------- */
/** 0..1: độ nhắm của cú chớp (một lần mỗi 3-5 giây, lệch pha theo seed) */
export const chop = (t: number, seed = 0) => {
  const chuKy = 3.4 + (seed % 3) * 0.7;
  const k = (((t + seed * 1.37) % chuKy) + chuKy) % chuKy;
  return k < 0.16 ? Math.sin((Math.PI * k) / 0.16) : 0;
};
/** nhịp thở: hệ số cỡ quanh 1 (biên độ 1,5%, chu kỳ 2,5-4 giây tuỳ seed) */
export const tho = (t: number, seed = 0, bienDo = 0.015) => 1 + bienDo * Math.sin((2 * Math.PI * (t + seed * 0.7)) / (2.5 + (seed % 4) * 0.5));

/** Hai chấm mắt không miệng. nhin = hướng nhìn (-1..1), nham = 0..1 nhắm thêm (mệt, lo) */
export const Mat = ({x = 0, y = 0, gap = 20, r = 7, t, seed = 0, nhin = {x: 0, y: 0}, nham = 0}: {x?: number; y?: number; gap?: number; r?: number; t: number; seed?: number; nhin?: Pt; nham?: number}) => {
  const k = Math.max(chop(t, seed), nham);
  const sy = Math.max(0.08, 1 - 0.92 * k);
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${(s * gap) / 2} 0) scale(1 ${sy})`}>
          <circle r={r} fill="#fff" />
          <circle cx={nhin.x * r * 0.38} cy={nhin.y * r * 0.38} r={r * 0.58} fill={MAU_TG.navy} />
          <circle cx={nhin.x * r * 0.38 - r * 0.17} cy={nhin.y * r * 0.38 - r * 0.2} r={r * 0.16} fill="#fff" />
        </g>
      ))}
    </g>
  );
};

/* ---------- hạt glucose: lục giác bo tròn ---------- */
const hex = (R: number) =>
  Array.from({length: 6}, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(R * Math.cos(a)).toFixed(1)},${(R * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
const HEX_CACHE = new Map<number, string>();
const hexOf = (R: number) => {
  let s = HEX_CACHE.get(R);
  if (!s) HEX_CACHE.set(R, (s = hex(R)));
  return s;
};

export const HatGlucose = ({x, y, t, seed = 0, R = 32, nhin, sang = 0, op = 1, xoay = 0, co = 1}: {x: number; y: number; t: number; seed?: number; R?: number; nhin?: Pt; /** 0..1: hạt đã vào nhà, phát sáng */ sang?: number; op?: number; xoay?: number; /** hệ số cỡ (nảy ra, co lại) */ co?: number}) => {
  const bob = tho(t, seed, 0.03);
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${xoay}) scale(${(bob * co).toFixed(4)})`} opacity={op}>
      {sang > 0.02 && <circle r={R * 2.1} fill="url(#tg-gold)" opacity={sang} />}
      <polygon points={hexOf(R)} fill={sang > 0.5 ? '#ffc933' : MAU_TG.glucose} stroke={MAU_TG.glucoseVien} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${-R * 0.55} ${-R * 0.55} Q ${-R * 0.1} ${-R * 0.85} ${R * 0.35} ${-R * 0.6}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={4} strokeLinecap="round" />
      <Mat y={R * 0.06} gap={R * 0.62} r={R * 0.2} t={t} seed={seed} nhin={nhin} />
    </g>
  );
};

/* ---------- chìa khoá insulin: tâm ở giữa thân, đầu chìa (mặt có mắt) ở bên trái, đầu răng ở bên phải ---------- */
export const CHIA_DAI = 190;
export const ChiaKhoa = ({x, y, goc = 0, s = 1, t, seed = 0, nhin, op = 1, mat = true, sang = 1, matThang = 1}: {x: number; y: number; goc?: number; s?: number; t: number; seed?: number; nhin?: Pt; op?: number; mat?: boolean; /** độ đậm vầng sáng quanh chìa */ sang?: number; /** 1: mắt luôn thẳng đứng dù chìa xoay */ matThang?: number}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${goc.toFixed(2)}) scale(${s})`} opacity={op}>
    {sang > 0.02 && <circle cx={-10} r={150} fill="url(#tg-keyglow)" opacity={sang} />}
    {/* thân và răng */}
    <rect x={-48} y={-11} width={125} height={22} rx={6} fill={MAU_TG.insulin} stroke={MAU_TG.navy} strokeWidth={4.5} />
    <rect x={38} y={8} width={14} height={24} rx={3} fill={MAU_TG.insulin} stroke={MAU_TG.navy} strokeWidth={4.5} />
    <rect x={58} y={8} width={14} height={17} rx={3} fill={MAU_TG.insulin} stroke={MAU_TG.navy} strokeWidth={4.5} />
    <path d="M -38 -4 H 66" stroke={MAU_TG.insulinSang} strokeWidth={4} strokeLinecap="round" />
    {/* đầu chìa: một khuôn mặt tròn, hai chấm mắt */}
    <g transform="translate(-75 0)">
      <circle r={40} fill={MAU_TG.insulin} stroke={MAU_TG.navy} strokeWidth={5} />
      <circle r={30} fill={MAU_TG.insulinSang} opacity={0.55} />
      {mat && (
        <g transform={`rotate(${(-goc * matThang) / s})`}>
          <Mat gap={24} r={9} y={-1} t={t} seed={seed} nhin={nhin} />
        </g>
      )}
    </g>
  </g>
);

/* ---------- ổ khoá và cửa ---------- */
/** mo 0..1: ổ khoá mở (quai bật lên, thân chuyển xanh lá) */
export const OKhoa = ({x, y, mo, rung = 0, ri = 0}: {x: number; y: number; mo: number; rung?: number; /** 0..1: rỉ sét (thân ngả nâu, vệt cam) */ ri?: number}) => {
  const k = smooth(clamp01(mo));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rung})`}>
      <g transform={`translate(0 ${-18 * k}) rotate(${-34 * k} 28 -50)`}>
        <path d="M -28 -48 V -76 a 28 28 0 0 1 56 0 V -48" fill="none" stroke={MAU_TG.navy} strokeWidth={21} strokeLinecap="round" />
        <path d="M -28 -48 V -76 a 28 28 0 0 1 56 0 V -48" fill="none" stroke="#8aa0b6" strokeWidth={11} strokeLinecap="round" />
      </g>
      <rect x={-53} y={-52} width={106} height={104} rx={18} fill={tron(tron('#7b8da0', '#2e9e6b', k), '#8a6a4a', ri * 0.55)} stroke={MAU_TG.navy} strokeWidth={5} />
      <rect x={-53} y={-52} width={106} height={34} rx={16} fill="#fff" opacity={0.18 * (1 - ri)} />
      {ri > 0.02 && (
        <g opacity={ri}>
          <path d="M -40 -44 C -20 -52 -6 -40 -14 -26 C -24 -22 -38 -28 -40 -44 Z" fill="#b5651d" opacity={0.85} />
          <path d="M 18 14 C 36 6 50 20 42 36 C 30 46 14 34 18 14 Z" fill="#b5651d" opacity={0.8} />
          <path d="M -26 40 C -14 30 2 36 -2 46 C -10 50 -22 50 -26 40 Z" fill="#c8782a" opacity={0.8} />
          <path d="M 30 52 V 70" stroke="#b5651d" strokeWidth={6} strokeLinecap="round" />
          <path d="M -34 52 V 62" stroke="#c8782a" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      <rect x={-56} y={-9} width={26} height={18} rx={7} fill={MAU_TG.navy} />
      <circle cx={8} cy={0} r={9} fill={MAU_TG.navy} opacity={0.6} />
    </g>
  );
};

/** Tấm cửa giữa lòng mạch và gian trong nhà (cao 320, rộng 32): mo 0..1 là mở, xếp mỏng về phía nhà */
export const TamCua = ({x, y, mo, cao = 320}: {x: number; y: number; mo: number; cao?: number}) => {
  const k = smooth(clamp01(mo));
  return (
    <g transform={`translate(${x + 16} ${y}) scale(${1 - 0.9 * k} 1) translate(-16 0)`}>
      <rect x={-16} y={-cao / 2} width={32} height={cao} rx={4} fill="#a7c4de" stroke={MAU_TG.navy} strokeWidth={5} />
      <path d={`M -2 ${-cao / 2 + 12} V ${cao / 2 - 12}`} stroke="#6f8fae" strokeWidth={3} />
      <path d={`M 8 ${-cao / 2 + 12} V ${cao / 2 - 12}`} stroke="#6f8fae" strokeWidth={3} />
    </g>
  );
};

/* ---------- ngôi nhà tế bào: gốc toạ độ ở giữa cửa (x = 0 là mặt cửa, y = 0 là tâm lòng mạch cao 320) ---------- */
const CuaSoMat = ({cx, cy, sang, t, seed, nhin, ton, id}: {cx: number; cy: number; sang: number; t: number; seed: number; nhin: Pt; ton: number; id: string}) => {
  const w = 132;
  const h = 150;
  const lidDark = 0.58 + 0.12 * ton; // mệt: mi sụp hơn
  const lid = lidDark * (1 - smooth(sang));
  const lidK = h * Math.max(lid, chop(t, seed));
  const kinh = tron('#9fb3c8', '#fff3bd', sang);
  return (
    <g>
      {sang > 0.02 && <circle cx={cx} cy={cy} r={230} fill="url(#tg-warm)" opacity={sang * 0.9} />}
      <clipPath id={id}>
        <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={26} />
      </clipPath>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={26} fill={kinh} />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + nhin.x * 24} cy={cy + 6 + nhin.y * 18} r={29} fill={MAU_TG.navy} />
        <circle cx={cx + nhin.x * 24 - 9} cy={cy + 6 + nhin.y * 18 - 10} r={8} fill="#fff" />
        {/* mi trên: rèm kéo xuống */}
        <rect x={cx - w / 2 - 2} y={cy - h / 2 - 2} width={w + 4} height={lidK + 2} fill="#e8a57a" />
        <path d={`M ${cx - w / 2} ${cy - h / 2 + lidK} H ${cx + w / 2}`} stroke={MAU_TG.navy} strokeWidth={4} />
      </g>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={26} fill="none" stroke={MAU_TG.navy} strokeWidth={5} />
      <rect x={cx - w / 2 - 12} y={cy + h / 2 - 2} width={w + 24} height={15} rx={5} fill="#e3b783" stroke={MAU_TG.navy} strokeWidth={4} />
      {/* lông mày phẳng, hơi chùng khi mệt */}
      <path d={`M ${cx - 40} ${cy - h / 2 - 22 + ton * 6} L ${cx + 40} ${cy - h / 2 - 22 - ton * 4}`} stroke={MAU_TG.navy} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

export const NhaTeBao = ({t, sang1, sang2, gianSang, nhin, ton = 0}: {t: number; /** 0..1 đèn cửa sổ trái/phải (cũng là mắt trái/phải) */ sang1: number; sang2: number; /** 0..1 gian trong nhà sáng lên */ gianSang: number; nhin: Pt; /** 0..1 vẻ mệt (không dùng nét vui) */ ton?: number}) => {
  const ts = tho(t, 2, 0.008);
  return (
    <g transform={`translate(0 350) scale(${ts} ${ts}) translate(0 -350)`}>
      {/* khung nhà */}
      <rect x={12} y={-450} width={706} height={800} rx={8} fill={MAU_TG.tuong} stroke={MAU_TG.navy} strokeWidth={5} />
      {/* ván tường */}
      <path d={Array.from({length: 9}, (_, i) => `M ${80 + i * 72} -440 V 232`).join(' ')} stroke="#f1dfb6" strokeWidth={4} />
      <rect x={12} y={238} width={706} height={112} fill="#f3ddb3" stroke={MAU_TG.navy} strokeWidth={5} />
      <path d="M 60 262 h 64 M 170 262 h 90 M 330 262 h 60 M 480 262 h 110 M 100 306 h 100 M 260 306 h 70 M 400 306 h 120 M 570 306 h 80" stroke="#d9bb86" strokeWidth={6} strokeLinecap="round" />
      {/* mái */}
      <polygon points="-44,-450 365,-702 774,-450" fill={MAU_TG.mai} stroke={MAU_TG.navy} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 70 -468 L 365 -650 L 660 -468 M 20 -440 L 365 -652 L 710 -440" fill="none" stroke="#f5a470" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
      <path d="M -44 -450 H 774" stroke={MAU_TG.navy} strokeWidth={5} />
      {/* ánh sáng bên trong hắt ra tường khi sáng đèn */}
      <rect x={12} y={-450} width={706} height={800} rx={8} fill="url(#tg-warm)" opacity={0.0} />
      {/* gian trong nhà (mặt cắt): tối khi cửa đóng, vàng ấm khi đường vào */}
      <rect x={16} y={-160} width={640} height={320} fill={tron('#cdbda8', '#ffe9a6', gianSang)} stroke={MAU_TG.navy} strokeWidth={5} />
      <rect x={16} y={-160} width={640} height={60} fill="#7a5b3a" opacity={0.16 * (1 - gianSang)} />
      <rect x={16} y={140} width={640} height={20} fill={tron('#a99679', '#e9c66a', gianSang)} opacity={0.7} />
      {gianSang > 0.02 && <ellipse cx={330} cy={0} rx={340} ry={180} fill="url(#tg-warm)" opacity={gianSang * 0.7} />}
      {/* kệ lọ mờ ở nền gian trong */}
      <g opacity={0.6 - 0.3 * gianSang}>
        <rect x={90} y={-72} width={170} height={12} rx={4} fill="#a08a6b" />
        <rect x={104} y={-108} width={30} height={36} rx={7} fill="#b9a48a" />
        <rect x={148} y={-96} width={26} height={24} rx={6} fill="#c7b296" />
        <circle cx={218} cy={-92} r={20} fill="#a9b98a" />
        <rect x={452} y={-72} width={120} height={12} rx={4} fill="#a08a6b" />
        <rect x={470} y={-106} width={34} height={34} rx={7} fill="#c7b296" />
        <rect x={520} y={-94} width={28} height={22} rx={6} fill="#b9a48a" />
      </g>
      {/* đèn treo và lò năng lượng: sáng lên khi đường vào tới */}
      <path d="M 330 -160 V -108" stroke={MAU_TG.navy} strokeWidth={4} />
      <circle cx={330} cy={-92} r={20} fill={tron('#bcae98', '#fff0a0', gianSang)} stroke={MAU_TG.navy} strokeWidth={4.5} />
      <rect x={574} y={34} width={76} height={110} rx={14} fill="#9db1c4" stroke={MAU_TG.navy} strokeWidth={5} />
      <rect x={594} y={4} width={34} height={36} rx={6} fill="#8aa0b6" stroke={MAU_TG.navy} strokeWidth={4.5} />
      <rect x={588} y={78} width={48} height={42} rx={9} fill={tron('#5d6c7c', '#ffb347', gianSang)} stroke={MAU_TG.navy} strokeWidth={4} />
      {gianSang > 0.3 && <ellipse cx={612} cy={99} rx={50} ry={44} fill="url(#tg-gold)" opacity={gianSang} />}
      {/* khung cửa */}
      <rect x={-26} y={-170} width={46} height={340} rx={6} fill="#c5d5e4" stroke={MAU_TG.navy} strokeWidth={5} />
      {/* hai cửa sổ = hai con mắt */}
      <CuaSoMat cx={200} cy={-300} sang={sang1} t={t} seed={1} nhin={nhin} ton={ton} id="tg-cs1" />
      <CuaSoMat cx={430} cy={-300} sang={sang2} t={t} seed={2} nhin={nhin} ton={ton} id="tg-cs2" />
      {/* cửa tròn trên gác: đèn phụ */}
      <circle cx={315} cy={-545} r={34} fill={tron('#9fb3c8', '#fff3bd', Math.max(sang1, sang2))} stroke={MAU_TG.navy} strokeWidth={5} />
    </g>
  );
};

/* ---------- xưởng tuỵ: thân là một tạng tuỵ lớn, ống khói thở, cửa sổ tròn thấy chìa đang đúc, bánh răng quay ---------- */
const TUY_D = 'M780 255 C790 205 880 190 940 215 C1010 240 1050 232 1072 250 C1092 270 1040 292 980 286 C920 282 880 302 820 294 C790 291 775 276 780 255 Z';
const KHOI_VONG = [0, 1, 2, 3];
export const XuongTuy = ({t, nhip = 1, mieng = true}: {t: number; /** 0..1: mức làm việc (khói, bánh răng, chìa trong cửa sổ); thiếu thì hạ thấp */ nhip?: number; /** vẽ miệng ra ở đầu tuỵ; tắt khi cảnh tự vẽ hộc ra chìa riêng */ mieng?: boolean}) => {
  const th = tho(t, 1, 0.014);
  const gocBanh = t * 24 * nhip;
  return (
    <g transform={`scale(${th})`}>
      {/* ống khói */}
      <rect x={-250} y={-156} width={56} height={110} rx={8} fill="#dcab4d" stroke={MAU_TG.tuyVien} strokeWidth={6} />
      <rect x={-262} y={-172} width={80} height={24} rx={8} fill="#c98f2b" stroke={MAU_TG.tuyVien} strokeWidth={4} />
      {KHOI_VONG.map((i) => {
        const age = (t * 0.32 + i / 4) % 1;
        const o = Math.sin(Math.PI * age) * 0.75 * (0.25 + 0.75 * nhip);
        return <circle key={i} cx={-222 + 14 * Math.sin(age * 5 + i) + age * 30} cy={-196 - age * 190} r={22 + age * 34} fill="#fff9ec" stroke="#f0dcc0" strokeWidth={3} opacity={o} />;
      })}
      {/* bánh răng */}
      <g transform={`translate(110 -112) rotate(${gocBanh})`}>
        {Array.from({length: 8}, (_, i) => (
          <rect key={i} x={-9} y={-44} width={18} height={20} rx={4} fill="#c98f2b" transform={`rotate(${i * 45})`} />
        ))}
        <circle r={34} fill="#dcab4d" stroke={MAU_TG.tuyVien} strokeWidth={5} />
        <circle r={11} fill="#fff4dc" stroke={MAU_TG.tuyVien} strokeWidth={4} />
      </g>
      {/* thân tuỵ */}
      <g transform="scale(2.3) translate(-936 -246)">
        <path d={TUY_D} fill="url(#tg-xuong)" stroke={MAU_TG.tuyVien} strokeWidth={6 / 2.3} strokeLinejoin="round" />
        <path d="M 800 238 C 840 214 900 210 940 226" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" />
        <path d="M 830 288 C 900 296 960 282 1040 284" fill="none" stroke="#c98f2b" strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />
      </g>
      {/* cửa sổ tròn: những chiếc chìa nhỏ đang đúc */}
      <circle cx={-60} cy={6} r={62} fill="#fff4dc" stroke={MAU_TG.tuyVien} strokeWidth={7} />
      <clipPath id="tg-xuong-cs">
        <circle cx={-60} cy={6} r={55} />
      </clipPath>
      <g clipPath="url(#tg-xuong-cs)">
        <circle cx={-60} cy={6} r={55} fill="#ffe9b0" />
        {[0, 1, 2].map((i) => {
          const px = -60 + ((((t * 26 * nhip + i * 66) % 198) + 198) % 198) - 99;
          return (
            <g key={i} transform={`translate(${px} ${6 + 12 * Math.sin(t * 3 + i * 2)}) rotate(${-14 + 8 * Math.sin(t * 2 + i)}) scale(0.34)`}>
              <circle cx={-56} r={24} fill={MAU_TG.insulin} stroke={MAU_TG.navy} strokeWidth={9} />
              <rect x={-40} y={-9} width={112} height={18} rx={5} fill={MAU_TG.insulin} stroke={MAU_TG.navy} strokeWidth={9} />
              <rect x={30} y={6} width={13} height={22} fill={MAU_TG.insulin} stroke={MAU_TG.navy} strokeWidth={8} />
            </g>
          );
        })}
      </g>
      {/* miệng ra: nơi chìa rời xưởng */}
      {mieng && (
        <>
          <rect x={300} y={-8} width={64} height={78} rx={14} fill="#c98f2b" stroke={MAU_TG.navy} strokeWidth={5} />
          <rect x={316} y={8} width={40} height={46} rx={8} fill="#7a5320" />
        </>
      )}
    </g>
  );
};
