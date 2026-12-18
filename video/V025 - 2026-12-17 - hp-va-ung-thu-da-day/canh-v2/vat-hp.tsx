/* Bộ vật vẽ của V025 (SVG, toạ độ khung 1920x1080): vi khuẩn HP (nhân vật của V001, mặt luôn thẳng), dạ dày, lát cắt thành dạ dày,
   quả địa cầu, và các biểu tượng (ống nội soi, túi hơi thở, lọ mẫu phân, ống máu, vỉ thuốc, lịch, huy chương, kính lúp, thuốc lá, lọ muối, xúc xích,
   vòi nước, bát cơm và đũa, điện thoại 115). Mỗi vật vẽ quanh gốc (0,0) và nhận `s` (cỡ); đặt vị trí bằng <g transform>. */
import {HP as HPV001, type Mood} from '../../V001 - 2026-11-25 - hp-va-da-day/canh/Bacteria';
import {CAM, DO, FONT, KEM, NAVY, XANH_LA} from './ve-chung';

export type {Mood};

/** Vi khuẩn HP (thân xoắn, roi, đầu có mặt). Dùng lại nhân vật của V001. `lac`: thân uốn theo thời gian. */
export const HP = ({x, y, t, s = 1, goc = 0, mood = 'vui', op = 1, lac = 6}: {x: number; y: number; t: number; s?: number; goc?: number; mood?: Mood; op?: number; lac?: number}) => (
  <HPV001 x={x} y={y} t={t} scale={s} angle={goc} mood={mood} opacity={op} spin={lac} />
);

/** HP nhỏ không mặt (chấm xoắn xanh) để rải nhiều con */
export const HPNho = ({x, y, t, s = 1, goc = 0, op = 1, seed = 0}: {x: number; y: number; t: number; s?: number; goc?: number; op?: number; seed?: number}) => {
  const pts: string[] = [];
  for (let i = 0; i <= 20; i++) {
    const px = -40 + 4 * i;
    const py = 7 * Math.sin((2 * Math.PI * 2 * i) / 20 - t * 5 - seed);
    pts.push(`${i ? 'L' : 'M'}${px} ${py.toFixed(1)}`);
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`} opacity={op}>
      <path d={pts.join(' ')} fill="none" stroke="#2F6B1F" strokeWidth={16} strokeLinecap="round" />
      <path d={pts.join(' ')} fill="none" stroke="#7CC04B" strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/* ---------- dạ dày ---------- */
/** Đường viền dạ dày (hình chữ J nghiêng), hộp chừng 520 x 560 quanh gốc */
export const DUONG_DA_DAY =
  'M -150 -280 C -150 -220, -170 -170, -205 -110 C -260 -20, -250 120, -170 200 C -80 285, 90 300, 190 220 C 250 172, 270 110, 262 70 ' +
  'L 205 40 C 180 120, 90 175, 10 150 C -70 125, -95 40, -80 -60 C -70 -140, -60 -220, -60 -280 Z';

/** Dạ dày: thành hồng, lòng nhầy nhạt, mép thực quản ở trên và tá tràng ở phải. `axit` 0..1: mực axit vàng xanh sủi bọt bên trong; `viem` 0..1: ửng đỏ. */
export const DaDay = ({t, s = 1, axit = 0, viem = 0, op = 1}: {t: number; s?: number; axit?: number; viem?: number; op?: number}) => (
  <g transform={`scale(${s})`} opacity={op}>
    <defs>
      <clipPath id="long-da-day">
        <path d={DUONG_DA_DAY} transform="translate(0 0) scale(0.9)" />
      </clipPath>
    </defs>
    {/* thực quản và tá tràng */}
    <path d="M -150 -280 L -150 -360 M -60 -280 L -60 -360" stroke="#d98a7c" strokeWidth={14} strokeLinecap="round" />
    <path d="M 250 60 C 300 50, 340 70, 350 120 C 356 160, 340 200, 320 230" fill="none" stroke="#d98a7c" strokeWidth={30} strokeLinecap="round" />
    <path d={DUONG_DA_DAY} fill={viem > 0 ? mix('#f4a7a0', '#e8604f', viem) : '#f4a7a0'} stroke="#c9675a" strokeWidth={12} strokeLinejoin="round" />
    <path d={DUONG_DA_DAY} transform="scale(0.9)" fill="#fbd3c8" />
    {axit > 0 && (
      <g clipPath="url(#long-da-day)">
        <rect x={-300} y={240 - 300 * axit + 6 * Math.sin(t * 2)} width={600} height={400} fill="#d6e46a" opacity={0.75} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const u = (t * 0.6 + i * 0.37) % 1;
          return <circle key={i} cx={-120 + i * 55} cy={230 - u * 260 * axit} r={8 + (i % 3) * 4} fill="#f1f7b5" opacity={(1 - u) * axit} />;
        })}
      </g>
    )}
    {/* nếp niêm mạc */}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-150 + i * 40} ${-40 + i * 50} C ${-60 + i * 30} ${20 + i * 40}, ${60 + i * 20} ${40 + i * 30}, ${150 - i * 10} ${70 + i * 10}`} fill="none" stroke="#e79a8c" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    ))}
  </g>
);

const mix = (a: string, b: string, p: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const c = (sh: number) => Math.round(((pa >> sh) & 255) + (((pb >> sh) & 255) - ((pa >> sh) & 255)) * p);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};

/* ---------- lát cắt thành dạ dày ---------- */
/** Lát cắt rộng `w` (mặc định cả khung): axit (trên), lớp nhầy, hàng tế bào niêm mạc, lớp dưới. `y0` là mép trên lớp nhầy.
 *  `kieu` mỗi tế bào (theo chỉ số): 'thuong' | 'viem' | 'teo' | 'ruot' | 'loan'. */
export type KieuTeBao = 'thuong' | 'viem' | 'teo' | 'ruot' | 'loan';
export const SO_TE_BAO = 9;
export const LatCat = ({t, y0 = 560, kieu = () => 'thuong', axit = 1, x0 = 0, w = 1920}: {t: number; y0?: number; kieu?: (i: number) => KieuTeBao; axit?: number; x0?: number; w?: number}) => {
  const cw = w / SO_TE_BAO;
  const nhay = 70;
  const caoTB = 190;
  return (
    <g>
      {axit > 0 && (
        <g opacity={axit}>
          <rect x={x0} y={y0 - 420} width={w} height={420} fill="#eef3b8" />
          {Array.from({length: 14}, (_, i) => {
            const u = (t * 0.35 + i * 0.173) % 1;
            return <circle key={i} cx={x0 + ((i * 137) % w)} cy={y0 - 30 - u * 360} r={10 + (i % 4) * 5} fill="#d6e46a" opacity={0.6 * (1 - u)} />;
          })}
        </g>
      )}
      {/* lớp nhầy */}
      <path d={`M ${x0} ${y0} ${Array.from({length: 25}, (_, i) => `L ${x0 + (w * i) / 24} ${y0 + 10 * Math.sin(i * 0.9 + t * 1.1)}`).join(' ')} L ${x0 + w} ${y0 + nhay + 20} L ${x0} ${y0 + nhay + 20} Z`} fill="#cfe6f2" opacity={0.95} />
      {/* tế bào */}
      {Array.from({length: SO_TE_BAO}, (_, i) => {
        const k = kieu(i);
        const x = x0 + i * cw;
        const y = y0 + nhay;
        const h = k === 'teo' ? caoTB * 0.55 : caoTB;
        const fill = k === 'viem' ? '#f19a8a' : k === 'teo' ? '#f5c4b6' : k === 'ruot' ? '#e8d5f2' : k === 'loan' ? '#d7a6c9' : '#f7b9a9';
        return (
          <g key={i}>
            <rect x={x + 4} y={y + (caoTB - h)} width={cw - 8} height={h} rx={26} fill={fill} stroke="#c9675a" strokeWidth={4} />
            <ellipse cx={x + cw / 2} cy={y + caoTB - h * 0.32} rx={k === 'loan' ? 34 : 24} ry={k === 'loan' ? 28 : 20} fill={k === 'loan' ? '#8e3f7a' : '#a8524a'} opacity={0.75} />
            {k === 'ruot' && <circle cx={x + cw / 2} cy={y + caoTB - h * 0.72} r={26} fill="#fff" stroke="#b79ad1" strokeWidth={4} />}
            {k === 'viem' && <path d={`M ${x + 20} ${y + 28} q 12 -14 24 0 t 24 0`} fill="none" stroke="#c0392b" strokeWidth={5} strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />}
          </g>
        );
      })}
      <rect x={x0} y={y0 + nhay + caoTB} width={w} height={400} fill="#e7a397" />
    </g>
  );
};

/* ---------- quả địa cầu ---------- */
/** Địa cầu bán kính r; `phu` 0..1: phần được tô cam (quét từ trái) để nói "hơn một nửa" */
export const DiaCau = ({t, r = 220, phu = 0}: {t: number; r?: number; phu?: number}) => {
  const xoay = (t * 12) % 360;
  return (
    <g>
      <defs>
        <clipPath id="dia-cau">
          <circle r={r} />
        </clipPath>
      </defs>
      <circle r={r} fill="#bfe0f2" stroke={NAVY} strokeWidth={8} />
      <g clipPath="url(#dia-cau)">
        {[-1, 0, 1].map((k) => (
          <g key={k} transform={`translate(${((xoay / 360) * 2 * r + k * 2 * r) % (6 * r) - r} 0)`}>
            <path d={`M ${-r * 0.8} ${-r * 0.4} c 60 -60 160 -40 190 10 c 20 40 -30 70 -80 60 c -40 60 -100 50 -110 -20 Z`} fill="#8cc58a" />
            <path d={`M ${r * 0.2} ${r * 0.05} c 50 -30 120 -10 110 50 c -10 60 -70 90 -100 50 c -20 -30 -40 -60 -10 -100 Z`} fill="#8cc58a" />
          </g>
        ))}
        {phu > 0 && <rect x={-r} y={-r} width={2 * r * phu} height={2 * r} fill={CAM} opacity={0.42} />}
      </g>
      <circle r={r} fill="none" stroke={NAVY} strokeWidth={8} />
    </g>
  );
};

/* ---------- biểu tượng ---------- */
const NET = {stroke: NAVY, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Ống nội soi: dây mềm cong, đầu có đèn sáng */
export const OngNoiSoi = ({s = 1, sang = 1}: {s?: number; sang?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-150} y={-150} width={90} height={150} rx={18} fill="#4b5d73" {...NET} />
    <circle cx={-105} cy={-110} r={14} fill="#9fb4c9" />
    <path d="M -105 0 C -105 120, 40 140, 60 40 C 72 -20, 120 -40, 150 -10" fill="none" stroke="#2f3d4f" strokeWidth={22} strokeLinecap="round" />
    <circle cx={150} cy={-10} r={16} fill="#fff6b0" opacity={sang} />
    <circle cx={150} cy={-10} r={34} fill="#fff6b0" opacity={0.35 * sang} />
  </g>
);

/** Túi đựng hơi thở (test hơi thở) */
export const TuiHoiTho = ({s = 1, phong = 1}: {s?: number; phong?: number}) => (
  <g transform={`scale(${s})`}>
    <path d={`M -80 -40 C -80 ${-110 - 30 * phong}, 80 ${-110 - 30 * phong}, 80 -40 L 80 100 C 80 140, -80 140, -80 100 Z`} fill="#e6f1fb" {...NET} />
    <rect x={-22} y={-150 - 30 * phong} width={44} height={46} rx={8} fill="#8fb3d9" {...NET} />
    <path d="M -50 20 H 50 M -50 60 H 30" stroke="#8fb3d9" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** Ly nước (dung dịch uống) */
export const Ly = ({s = 1, mau = '#cde8f7'}: {s?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <path d="M -60 -90 L 60 -90 L 45 90 L -45 90 Z" fill="#ffffff" {...NET} />
    <path d="M -54 -30 L 54 -30 L 45 90 L -45 90 Z" fill={mau} />
    <path d="M -60 -90 L 60 -90 L 45 90 L -45 90 Z" fill="none" {...NET} />
  </g>
);

/** Lọ đựng mẫu phân (nắp cam) */
export const LoMau = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={150} rx={18} fill="#f4f8fb" {...NET} />
    <rect x={-70} y={-100} width={140} height={46} rx={12} fill={CAM} {...NET} />
    <rect x={-40} y={0} width={80} height={50} rx={6} fill="#fff" stroke="#9fb4c9" strokeWidth={5} />
  </g>
);

/** Ống máu */
export const OngMau = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s}) rotate(18)`}>
    <rect x={-28} y={-120} width={56} height={240} rx={28} fill="#f4f8fb" {...NET} />
    <rect x={-22} y={-10} width={44} height={124} rx={20} fill="#c0392b" />
    <rect x={-34} y={-150} width={68} height={46} rx={10} fill="#7a5ab5" {...NET} />
  </g>
);

/** Viên thuốc con nhộng hai màu */
export const VienThuoc = ({s = 1, a = CAM, b = '#ffffff', goc = -30}: {s?: number; a?: string; b?: string; goc?: number}) => (
  <g transform={`scale(${s}) rotate(${goc})`}>
    <path d="M 0 -32 H -50 A 32 32 0 0 0 -50 32 H 0 Z" fill={a} {...NET} />
    <path d="M 0 -32 H 50 A 32 32 0 0 1 50 32 H 0 Z" fill={b} {...NET} />
  </g>
);

/** Viên nén tròn */
export const VienNen = ({s = 1, mau = '#ffffff'}: {s?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <circle r={40} fill={mau} {...NET} />
    <path d="M -26 0 H 26" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Tờ lịch: `so` (số lớn) và `nhan` (chữ dưới); số lấy từ chu-*.ts */
export const ToLich = ({s = 1, so, nhan}: {s?: number; so: string; nhan: string}) => (
  <g transform={`scale(${s})`}>
    <rect x={-110} y={-120} width={220} height={240} rx={22} fill="#fff" {...NET} />
    <path d="M -110 -60 H 110 V -98 A 22 22 0 0 0 88 -120 H -88 A 22 22 0 0 0 -110 -98 Z" fill={DO} />
    <circle cx={-55} cy={-120} r={10} fill={NAVY} />
    <circle cx={55} cy={-120} r={10} fill={NAVY} />
    <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={86} fill={NAVY}>
      {so}
    </text>
    <text y={92} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={NAVY}>
      {nhan}
    </text>
  </g>
);

/** Huy chương (chung, không biểu trưng nào) */
export const HuyChuong = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -60 -170 L -20 -40 M 60 -170 L 20 -40" stroke={NAVY} strokeWidth={30} />
    <path d="M -60 -170 L -20 -40 M 60 -170 L 20 -40" stroke={DO} strokeWidth={18} />
    <circle r={90} fill="#e9b949" stroke="#b7862a" strokeWidth={10} />
    <circle r={62} fill="none" stroke="#f7dc8a" strokeWidth={6} />
    <path d="M 0 -34 L 10 -10 L 36 -10 L 15 6 L 23 32 L 0 16 L -23 32 L -15 6 L -36 -10 L -10 -10 Z" fill="#f7dc8a" />
    <path d={`M ${-70 + ((t * 120) % 200)} -60 l 30 -30`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Kính lúp */
export const KinhLup = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 60 60 L 150 150" stroke="#7a5a3a" strokeWidth={30} strokeLinecap="round" />
    <circle r={90} fill="#e8f4fb" fillOpacity={0.6} stroke={NAVY} strokeWidth={14} />
    <path d="M -50 -30 A 60 60 0 0 1 -10 -62" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Điếu thuốc lá */
export const ThuocLa = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-120} y={-18} width={190} height={36} rx={8} fill="#fff" {...NET} />
    <rect x={70} y={-18} width={60} height={36} rx={8} fill="#e3a55a" {...NET} />
    <rect x={-128} y={-14} width={12} height={28} rx={4} fill="#e8604f" />
    {[0, 1].map((i) => (
      <path key={i} d={`M -140 -30 c -20 -20 ${10 + 10 * Math.sin(t * 2 + i)} -40 -10 -60`} fill="none" stroke="#b0b8c2" strokeWidth={6} strokeLinecap="round" opacity={0.7} transform={`translate(${-12 * i} 0)`} />
    ))}
  </g>
);

/** Lọ muối */
export const LoMuoi = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -55 -40 C -55 -100, 55 -100, 55 -40 L 60 110 H -60 Z" fill="#fff" {...NET} />
    <path d="M -55 -40 C -55 -100, 55 -100, 55 -40 Z" fill="#c7d3df" {...NET} />
    {[-20, 0, 20].map((x) => (
      <circle key={x} cx={x} cy={-62} r={5} fill={NAVY} />
    ))}
    <text y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={NAVY}>
      NaCl
    </text>
  </g>
);

/** Xúc xích (thịt chế biến sẵn) */
export const XucXich = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -120 -10 C -120 -60, 120 -60, 120 -10 C 120 40, -120 40, -120 -10 Z" fill="#c9604a" {...NET} />
    <path d="M -80 -30 Q -40 -50 0 -30 T 80 -30" fill="none" stroke="#f3b4a8" strokeWidth={6} strokeLinecap="round" />
    <path d="M -130 -10 l -18 -10 M -130 -10 l -18 10 M 130 -10 l 18 -10 M 130 -10 l 18 10" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Vòi nước và đôi tay (rửa tay) */
export const RuaTay = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -90 -150 H 30 V -110 H -50 V -90 H -90 Z" fill="#9fb4c9" {...NET} />
    {[0, 1, 2].map((i) => {
      const u = (t * 1.4 + i / 3) % 1;
      return <ellipse key={i} cx={-70} cy={-70 + u * 90} rx={8} ry={12} fill="#7fbfe6" opacity={1 - u} />;
    })}
    <path d="M -150 60 C -150 0, -100 -10, -70 20 L -40 50 C -20 70, -40 100, -70 90 L -120 80 Z" fill="#f2c9a0" {...NET} />
    <path d="M 10 60 C 10 0, -40 -10, -70 20 L -100 50 C -120 70, -100 100, -70 90 L -20 80 Z" fill="#f6d6b4" {...NET} />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={-120 + i * 36} cy={10 + 14 * Math.sin(t * 3 + i)} r={10 + (i % 2) * 5} fill="#fff" stroke="#bcd9ee" strokeWidth={3} />
    ))}
  </g>
);

/** Bát cơm bốc khói và đôi đũa */
export const BatDua = ({s = 1, t = 0, khoi = 1}: {s?: number; t?: number; khoi?: number}) => (
  <g transform={`scale(${s})`}>
    {khoi > 0 &&
      [0, 1, 2].map((i) => <path key={i} d={`M ${-40 + i * 40} -70 c -16 -20 ${16 + 6 * Math.sin(t * 2 + i)} -40 0 -70`} fill="none" stroke="#c9b9a6" strokeWidth={6} strokeLinecap="round" opacity={0.7 * khoi} />)}
    <ellipse cx={0} cy={-40} rx={110} ry={30} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
    <path d="M -120 -40 C -110 60, 110 60, 120 -40 Z" fill="#7fb2d6" {...NET} />
    <path d="M 60 -120 L 170 -10 M 85 -132 L 185 -28" stroke="#a5713f" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Muỗng */
export const Muong = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s}) rotate(-35)`}>
    <ellipse cx={0} cy={-70} rx={36} ry={50} fill="#dfe7ef" {...NET} />
    <rect x={-10} y={-22} width={20} height={150} rx={10} fill="#dfe7ef" {...NET} />
  </g>
);

/** Điện thoại với số gọi (chữ lấy từ chu-*.ts) */
export const DienThoai = ({s = 1, so, t = 0}: {s?: number; so: string; t?: number}) => (
  <g transform={`scale(${s}) rotate(${4 * Math.sin(t * 9) * (Math.sin(t * 1.5) > 0.6 ? 1 : 0)})`}>
    <rect x={-90} y={-160} width={180} height={320} rx={30} fill="#2f3d4f" />
    <rect x={-74} y={-126} width={148} height={240} rx={12} fill="#fdf3e4" />
    <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill={DO}>
      {so}
    </text>
    <circle cy={136} r={12} fill="#9fb4c9" />
  </g>
);

/** Kệ đồng hồ cát nhỏ (thời gian nhiều năm) */
export const DongHoCat = ({s = 1, t = 0}: {s?: number; t?: number}) => {
  const u = (t * 0.15) % 1;
  return (
    <g transform={`scale(${s})`}>
      <path d="M -70 -110 H 70 M -70 110 H 70" stroke="#7a5a3a" strokeWidth={14} strokeLinecap="round" />
      <path d="M -55 -100 C -55 -30, 55 -30, 55 -100 Z M -55 100 C -55 30, 55 30, 55 100 Z" fill="none" {...NET} />
      <path d="M -55 -100 C -55 -40, 0 -10, 0 0 C 0 -10, 55 -40, 55 -100" fill="none" {...NET} />
      <path d="M -55 100 C -55 40, 0 10, 0 0 C 0 10, 55 40, 55 100" fill="none" {...NET} />
      <path d={`M ${-45 * (1 - u)} ${-100 + 60 * u} Q 0 ${-20 + 10 * u} ${45 * (1 - u)} ${-100 + 60 * u} Z`} fill="#e3b35a" opacity={1 - u * 0.8} />
      <path d={`M -45 98 Q 0 ${98 - 60 * u} 45 98 Z`} fill="#e3b35a" />
    </g>
  );
};

/** Đèn tín hiệu xanh (tín hiệu đến sớm) */
export const DenTinHieu = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-60} y={-170} width={120} height={300} rx={30} fill="#2f3d4f" />
    <circle cy={-110} r={36} fill="#5a4a4a" />
    <circle cy={-20} r={36} fill="#6a5a3a" />
    <circle cy={70} r={36} fill="#6fdc8c" />
    <circle cy={70} r={60 + 6 * Math.sin(t * 3)} fill="#6fdc8c" opacity={0.25} />
    <rect x={-12} y={130} width={24} height={140} fill="#2f3d4f" />
  </g>
);

/** Tia cấp cứu: tam giác chú ý (dùng cho Chương 7, không nhấp nháy) */
export const ChuY = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -90 L 92 70 H -92 Z" fill="#ffe1a8" stroke={DO} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-8} y={-34} width={16} height={60} rx={8} fill={DO} />
    <circle cy={46} r={10} fill={DO} />
  </g>
);

/** Ống nghiệm sủi (nuôi cấy, Lịch sử) */
export const OngNghiem = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -34 -120 V 90 A 34 34 0 0 0 34 90 V -120" fill="#f4f8fb" {...NET} />
    <path d="M -28 10 V 90 A 28 28 0 0 0 28 90 V 10 Z" fill="#b9dd8e" />
    {[0, 1, 2].map((i) => {
      const u = (t * 0.8 + i / 3) % 1;
      return <circle key={i} cx={-10 + i * 10} cy={100 - 90 * u} r={6} fill="#fff" opacity={1 - u} />;
    })}
    <rect x={-44} y={-134} width={88} height={20} rx={8} fill="#9fb4c9" {...NET} />
  </g>
);

/** Lam kính sinh thiết (mẫu mô) */
export const LamKinh = ({s = 1, viem = 1}: {s?: number; viem?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-150} y={-50} width={300} height={100} rx={10} fill="#e9f4fb" {...NET} />
    <ellipse cx={20} cy={0} rx={60} ry={30} fill={viem ? '#e8604f' : '#f4a7a0'} opacity={0.75} />
    <rect x={-140} y={-40} width={70} height={80} rx={6} fill="#fff" stroke="#9fb4c9" strokeWidth={4} />
  </g>
);

/** Bóng đèn ý tưởng / trái tim — trái tim (không phải lỗi của ai) */
export const TraiTim = ({s = 1, t = 0}: {s?: number; t?: number}) => {
  const p = 1 + 0.04 * Math.sin(t * 4);
  return (
    <g transform={`scale(${s * p})`}>
      <path d="M 0 70 C -120 -10, -90 -110, 0 -60 C 90 -110, 120 -10, 0 70 Z" fill="#f08a7a" stroke="#c0392b" strokeWidth={8} strokeLinejoin="round" />
      <path d="M -50 -50 C -70 -40, -74 -20, -66 -6" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** Mũi tên đi lên (tăng theo thời gian) trên hệ trục nhỏ */
export const DoThiTang = ({s = 1, p = 1}: {s?: number; p?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 110 H 160 M -150 110 V -120" stroke={NAVY} strokeWidth={8} strokeLinecap="round" />
    <path d="M -130 80 L -60 50 L 0 10 L 60 -20 L 130 -80" fill="none" stroke={DO} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="400 400" strokeDashoffset={400 * (1 - p)} />
  </g>
);

/** Áo blouse bác sĩ (biểu tượng, không mặt người cụ thể) */
export const BacSi = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -110 160 C -110 40, 110 40, 110 160 Z" fill="#ffffff" {...NET} />
    <path d="M 0 60 L -30 160 M 0 60 L 30 160" stroke="#c7d3df" strokeWidth={6} />
    <path d="M -40 70 C -60 110, -40 140, -10 130" fill="none" stroke={NAVY} strokeWidth={6} />
    <circle cx={-10} cy={132} r={10} fill={NAVY} />
    <circle cy={-10} r={58} fill="#f2c9a0" {...NET} />
    <path d="M -58 -20 C -50 -80, 50 -80, 58 -20 C 30 -46, -30 -46, -58 -20 Z" fill="#3b2a22" />
    <path d="M -20 10 Q 0 24 20 10" fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
    <circle cx={-20} cy={-12} r={5} fill={NAVY} />
    <circle cx={20} cy={-12} r={5} fill={NAVY} />
  </g>
);

export const MAU_VAT = {xanhLa: XANH_LA, kem: KEM};
