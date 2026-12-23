/* Vật vẽ riêng của khe C (V038, Chương 3 và 4): tế bào thần kinh trong não, đồng hồ, đồng hồ cát, trang lịch, mắt, điện thoại, xe, bệnh viện, màn hình chụp,
   giường nằm, mặt trời/trăng. Mọi vật quanh gốc (0, 0), đặt bằng <g transform="translate(x y) scale(s)">. 2D phẳng, nét dày, màu ấm; không 3D. */
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {Nao, MAU_MAU} from './vat-nao';
import {CAM, DO, FONT, NAVY, XANH_LA} from './ve-chung';

const DA = '#f2c9a0';
const TOC = '#5b3a29';

/** Đường viền não (cùng hình với <Nao/>), dùng để cắt chấm tế bào và phủ xám */
export const NAO_D =
  'M -190 20 C -222 -45, -190 -130, -112 -146 C -72 -184, 22 -190, 78 -158 C 142 -164, 205 -112, 192 -42 C 218 2, 198 66, 152 82 C 142 130, 78 142, 44 114 C 12 146, -52 140, -78 108 C -134 124, -190 86, -190 20 Z';

/** Phủ xám cả não (não "già đi"), `p` 0..1 */
export const PhuXamNao = ({s = 1, p = 0}: {s?: number; p?: number}) => (
  <g transform={`scale(${s})`} opacity={p * 0.6}>
    <path d={NAO_D} fill="#8a8378" />
  </g>
);

/* ---------- tế bào thần kinh ---------- */
const ngauNhien = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const CHAM: {x: number; y: number; r: number}[] = (() => {
  const out: {x: number; y: number; r: number}[] = [];
  let i = 0;
  for (let y = -160, hang = 0; y <= 150; y += 25, hang++) {
    for (let x = -215; x <= 225; x += 27) {
      out.push({x: x + (hang % 2 ? 13 : 0) + (ngauNhien(i * 2 + 1) - 0.5) * 12, y: y + (ngauNhien(i * 2 + 2) - 0.5) * 12, r: ngauNhien(i * 3 + 7)});
      i++;
    }
  }
  return out;
})();
const mauCham = (u: number) => {
  const a = [240, 162, 27];
  const b = [141, 133, 123];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
};

/** Chấm tế bào thần kinh trên não (cắt theo hình não). `p` 0..1: tỉ lệ đã tắt; `vung` giới hạn vùng tắt (toạ độ hệ não), ngoài vùng luôn sáng. `id` duy nhất cho clipPath. */
export const TeBaoNao = ({id, s = 1, p = 0, vung, op = 1}: {id: string; s?: number; p?: number; vung?: {x0: number; x1: number; y0: number; y1: number}; op?: number}) => (
  <g transform={`scale(${s})`} opacity={op}>
    <clipPath id={id}>
      <path d={NAO_D} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      {CHAM.map((c, i) => {
        const trong = !vung || (c.x >= vung.x0 && c.x <= vung.x1 && c.y >= vung.y0 && c.y <= vung.y1);
        const u = trong ? smooth(clamp01((p - c.r * 0.8) / 0.2)) : 0;
        return <circle key={i} cx={c.x} cy={c.y} r={7.5 - 3 * u} fill={mauCham(u)} stroke="#fff3d6" strokeWidth={u > 0.5 ? 0 : 1.5} />;
      })}
    </g>
  </g>
);

/* ---------- thời gian ---------- */
/** Đồng hồ kim: `goc` độ của kim phút (kim giờ theo tỉ lệ 1/12) */
export const DongHo = ({r = 110, goc = 0, mau = NAVY, op = 1}: {r?: number; goc?: number; mau?: string; op?: number}) => (
  <g opacity={op}>
    <circle r={r} fill="#fffaf2" stroke={mau} strokeWidth={r * 0.09} />
    {Array.from({length: 12}, (_, i) => {
      const a = (i * Math.PI) / 6;
      const d = i % 3 === 0 ? 0.2 : 0.11;
      return <line key={i} x1={Math.sin(a) * r * 0.82} y1={-Math.cos(a) * r * 0.82} x2={Math.sin(a) * r * (0.82 - d)} y2={-Math.cos(a) * r * (0.82 - d)} stroke={mau} strokeWidth={r * 0.045} strokeLinecap="round" />;
    })}
    <line x1={0} y1={0} x2={0} y2={-r * 0.48} stroke={mau} strokeWidth={r * 0.085} strokeLinecap="round" transform={`rotate(${goc / 12})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.74} stroke={CAM} strokeWidth={r * 0.06} strokeLinecap="round" transform={`rotate(${goc})`} />
    <circle r={r * 0.075} fill={mau} />
  </g>
);

/** Đồng hồ cát cao khoảng 330 (gốc ở giữa). `p` 0..1: cát đã chảy xuống */
export const DongHoCat = ({s = 1, p = 0}: {s?: number; p?: number}) => {
  const H = 135;
  const w = (y: number) => 6 + 64 * (Math.abs(y) / H);
  const y0 = -H * (1 - p); // mặt cát trên (cát chiếm từ y0 tới cổ)
  const h = H * p; // cao cát dưới
  const yDay = H - h;
  const CAT = '#e8a838';
  return (
    <g transform={`scale(${s})`}>
      <polygon points={`-70,${-H} 70,${-H} 6,0 -6,0`} fill="#fffaf2" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      <polygon points={`-6,0 6,0 70,${H} -70,${H}`} fill="#fffaf2" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      {p < 0.995 && <polygon points={`${-w(y0)},${y0} ${w(y0)},${y0} 6,0 -6,0`} fill={CAT} />}
      {p > 0.005 && <polygon points={`${-w(yDay)},${yDay} ${w(yDay)},${yDay} 70,${H} -70,${H}`} fill={CAT} />}
      {p > 0.01 && p < 0.99 && <line x1={0} y1={0} x2={0} y2={yDay} stroke={CAT} strokeWidth={4} />}
      <rect x={-86} y={-H - 22} width={172} height={22} rx={8} fill={NAVY} />
      <rect x={-86} y={H} width={172} height={22} rx={8} fill={NAVY} />
    </g>
  );
};

/** Trang lịch bóc (rộng 210, cao 240) */
export const TrangLich = ({w = 210, h = 240}: {w?: number; h?: number}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#fffaf2" stroke="#d9c19a" strokeWidth={5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.26} rx={22} fill={DO} />
    <rect x={-w / 2} y={-h / 2 + h * 0.13} width={w} height={h * 0.13} fill={DO} />
    <circle cx={-w * 0.25} cy={-h / 2} r={9} fill={NAVY} />
    <circle cx={w * 0.25} cy={-h / 2} r={9} fill={NAVY} />
    {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={(c - 1) * w * 0.26} cy={-h * 0.1 + r * h * 0.17} r={9} fill="#d9c19a" />))}
  </g>
);

/** Mặt trời mọc (bán kính 70 + tia) */
export const MatTroi = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: 10}, (_, i) => {
      const a = (i * Math.PI * 2) / 10;
      return <line key={i} x1={Math.cos(a) * 92} y1={Math.sin(a) * 92} x2={Math.cos(a) * 120} y2={Math.sin(a) * 120} stroke="#f6b73c" strokeWidth={12} strokeLinecap="round" />;
    })}
    <circle r={72} fill="#f6b73c" />
    <circle r={72} fill="none" stroke="#e8981a" strokeWidth={6} />
  </g>
);

/** Trăng lưỡi liềm (cao khoảng 92) */
export const TrangLiem = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -46 A 46 46 0 0 0 0 46 A 30 46 0 0 1 0 -46 Z" fill="#f2dc86" stroke="#d9bc54" strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/* ---------- mắt, bản đồ ---------- */
export const MatNhin = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -64 0 Q 0 -56 64 0 Q 0 56 -64 0 Z" fill="#fffaf2" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
    <circle r={24} fill="#6b8fb8" />
    <circle r={11} fill={NAVY} />
    <circle cx={7} cy={-8} r={5} fill="#fff" />
  </g>
);

export const GhimBanDo = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -44 C 24 -44 38 -26 38 -8 C 38 16 0 48 0 48 C 0 48 -38 16 -38 -8 C -38 -26 -24 -44 0 -44 Z" fill={CAM} stroke="#b8561a" strokeWidth={5} strokeLinejoin="round" />
    <circle cy={-10} r={13} fill="#fffaf2" />
  </g>
);

/* ---------- điện thoại ---------- */
/** Điện thoại đứng (rộng 300, cao 580), hiện số cấp cứu và nút gọi xanh */
export const DienThoai = ({s = 1, so = '115', xoay = 0}: {s?: number; so?: string; xoay?: number}) => (
  <g transform={`rotate(${xoay}) scale(${s})`}>
    <rect x={-150} y={-290} width={300} height={580} rx={46} fill={NAVY} />
    <rect x={-128} y={-258} width={256} height={516} rx={26} fill="#fff6e8" />
    <rect x={-34} y={-276} width={68} height={8} rx={4} fill="#3c5878" />
    <text y={-40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={128} fill={NAVY}>
      {so}
    </text>
    <rect x={-70} y={-20} width={140} height={10} rx={5} fill="#e7d6b8" />
    <circle cy={150} r={68} fill={XANH_LA} />
    <path d="M -38 -30 C -44 14 -10 46 34 40" transform="translate(0 150)" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" />
    <circle cx={-38} cy={120} r={16} fill="#fff" />
    <circle cx={34} cy={190} r={16} fill="#fff" />
  </g>
);

/** Sóng rung/đổ chuông hai bên điện thoại. `x` nửa rộng điện thoại (đã nhân tỉ lệ), `t` giây */
export const SongChuong = ({t, x = 150}: {t: number; x?: number}) => (
  <g fill="none" stroke={CAM} strokeWidth={10} strokeLinecap="round">
    {[-1, 1].flatMap((d) =>
      [0, 1, 2].map((i) => {
        const op = Math.max(0, Math.sin(Math.PI * 2 * (t * 1.1 - i * 0.18))) * 0.85;
        const r = 40 + i * 38;
        return <path key={`${d}${i}`} d={`M ${d * (x + 30 + i * 30)} ${-r} Q ${d * (x + 30 + i * 30 + r * 0.5)} 0 ${d * (x + 30 + i * 30)} ${r}`} opacity={op} />;
      }),
    )}
  </g>
);

/* ---------- xe, bệnh viện ---------- */
/** Xe cấp cứu (rộng 264, cao 150, gốc ở giữa mặt đất). `den` 0..1 độ sáng đèn trên nóc */
export const XeCapCuu = ({s = 1, den = 0.5}: {s?: number; den?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-130} y={-130} width={192} height={100} rx={14} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <path d="M 60 -130 L 100 -130 Q 118 -130 126 -108 L 134 -78 L 134 -30 L 60 -30 Z" fill="#fff" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 72 -118 L 98 -118 Q 108 -118 112 -104 L 118 -86 L 72 -86 Z" fill="#bcd7ee" />
    <rect x={-128} y={-56} width={190} height={12} fill={DO} />
    <g transform="translate(-52 -92)" fill={DO}>
      <rect x={-8} y={-24} width={16} height={48} rx={3} />
      <rect x={-24} y={-8} width={48} height={16} rx={3} />
    </g>
    <rect x={-6} y={-146} width={44} height={16} rx={8} fill={den > 0.5 ? DO : '#d99a92'} />
    {[-70, 92].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-26} r={24} fill={NAVY} />
        <circle cx={x} cy={-26} r={9} fill="#fff" />
      </g>
    ))}
  </g>
);

/** Xe máy (rộng 260, cao 150) */
export const XeMay = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <circle cx={-88} cy={-42} r={40} fill="#fff" stroke={NAVY} strokeWidth={10} />
    <circle cx={88} cy={-42} r={40} fill="#fff" stroke={NAVY} strokeWidth={10} />
    <path d="M 72 -132 L 88 -42" stroke={NAVY} strokeWidth={10} strokeLinecap="round" />
    <path d="M 56 -118 L 74 -148 L 104 -148" stroke={NAVY} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <rect x={-56} y={-92} width={104} height={50} rx={16} fill={CAM} stroke="#b8561a" strokeWidth={4} />
    <path d="M -70 -100 Q -20 -118 30 -100 L 30 -90 L -70 -90 Z" fill={NAVY} />
    <path d="M -88 -42 L -50 -50" stroke={NAVY} strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Xe hơi nhà (rộng 260, cao 150) */
export const XeHoi = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -122 -40 L -122 -80 Q -120 -96 -102 -98 L -62 -100 L -32 -140 Q -26 -148 -12 -148 L 52 -148 Q 66 -148 72 -140 L 98 -100 L 116 -96 Q 128 -92 128 -78 L 128 -40 Z" fill="#8fb3d9" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -24 -132 L 48 -132 L 76 -100 L -48 -100 Z" fill="#e8f2fb" />
    {[-72, 78].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-38} r={28} fill={NAVY} />
        <circle cx={x} cy={-38} r={10} fill="#fff" />
      </g>
    ))}
  </g>
);

/** Toà nhà bệnh viện (rộng 300, cao 330, gốc ở giữa chân) */
export const BenhVien = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-150} y={-300} width={300} height={300} rx={16} fill="#fff" stroke={NAVY} strokeWidth={7} />
    <rect x={-150} y={-300} width={300} height={56} rx={16} fill="#e8f2fb" stroke={NAVY} strokeWidth={7} />
    {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-112 + c * 82} y={-232 + r * 54} width={50} height={36} rx={6} fill="#bcd7ee" stroke={NAVY} strokeWidth={3} />))}
    <rect x={-34} y={-70} width={68} height={70} rx={8} fill={XANH_LA} />
    <circle cy={-330} r={34} fill="#fff" stroke={DO} strokeWidth={7} />
    <g fill={DO}>
      <rect x={-6} y={-350} width={12} height={40} rx={2} />
      <rect x={-20} y={-336} width={40} height={12} rx={2} />
    </g>
  </g>
);

/* ---------- màn hình chụp ---------- */
/** Màn hình chụp hình ảnh não (rộng 400, cao 280 + chân). `quet` 0..1 vị trí vạch quét */
export const ManHinhChup = ({s = 1, quet = 0}: {s?: number; quet?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-200} y={-150} width={400} height={290} rx={26} fill={NAVY} />
    <rect x={-182} y={-132} width={364} height={254} rx={14} fill="#1d3550" />
    <g transform="translate(0 -6)">
      <Nao s={0.52} />
    </g>
    <line x1={-176} y1={-120 + 236 * quet} x2={176} y2={-120 + 236 * quet} stroke="#9fe0b8" strokeWidth={5} opacity={0.85} strokeLinecap="round" />
    <rect x={-50} y={140} width={100} height={22} fill="#3c5878" />
    <rect x={-100} y={160} width={200} height={16} rx={8} fill={NAVY} />
  </g>
);

/* ---------- giường, người nằm ---------- */
const Giuong = ({goi = 1}: {goi?: 1 | 2}) => (
  <g>
    <rect x={-290} y={40} width={18} height={44} fill="#b08a5e" />
    <rect x={272} y={40} width={18} height={44} fill="#b08a5e" />
    <rect x={-310} y={0} width={620} height={46} rx={14} fill="#c9a77c" />
    <rect x={-300} y={-26} width={600} height={36} rx={16} fill="#f6e7cf" stroke="#d9c19a" strokeWidth={4} />
    <rect x={-292} y={-64} width={154} height={42} rx={18} fill="#fff" stroke="#e7d6b8" strokeWidth={4} />
    {goi === 2 && <rect x={-282} y={-92} width={134} height={34} rx={16} fill="#fff7ea" stroke="#e7d6b8" strokeWidth={4} />}
  </g>
);

const MatNgu = ({x, y}: {x: number; y: number}) => (
  <g stroke={NAVY} strokeWidth={4} strokeLinecap="round" fill="none">
    <path d={`M ${x - 18} ${y} Q ${x - 10} ${y + 7} ${x - 2} ${y}`} />
    <path d={`M ${x + 8} ${y} Q ${x + 16} ${y + 7} ${x + 24} ${y}`} />
    <path d={`M ${x - 8} ${y + 20} Q ${x + 6} ${y + 26} ${x + 20} ${y + 20}`} />
  </g>
);

/** Người nằm ngửa trên giường, gối hai lớp (đầu hơi cao), cổ áo nới lỏng. Rộng 620, cao khoảng 190. */
export const NguoiNamNgua = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <Giuong goi={2} />
    <rect x={-190} y={-78} width={250} height={60} rx={30} fill="#8fb3d9" transform="rotate(-5 -190 -46)" />
    <rect x={-30} y={-84} width={330} height={72} rx={30} fill="#a6c48a" stroke="#86a76c" strokeWidth={4} />
    <circle cx={-216} cy={-116} r={38} fill={DA} />
    <path d="M -252 -126 C -246 -164 -184 -164 -178 -126 C -196 -142 -232 -142 -252 -126 Z" fill={TOC} />
    <MatNgu x={-214} y={-120} />
    <path d="M -178 -92 L -158 -78 L -176 -66" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </g>
);

/** Người nằm nghiêng trên giường (tư thế an toàn khi buồn nôn). Rộng 620, cao khoảng 140. */
export const NguoiNamNghieng = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <Giuong />
    <rect x={-180} y={-64} width={300} height={58} rx={29} fill="#8fb3d9" />
    <rect x={60} y={-56} width={150} height={48} rx={24} fill="#6f86a8" />
    <path d="M 200 -54 C 250 -64 262 -20 220 -8 L 190 -8 Z" fill="#6f86a8" />
    <rect x={20} y={-70} width={280} height={68} rx={30} fill="#a6c48a" stroke="#86a76c" strokeWidth={4} />
    <circle cx={-198} cy={-72} r={36} fill={DA} />
    <path d="M -232 -80 C -228 -116 -170 -112 -164 -80 C -180 -94 -214 -92 -232 -80 Z" fill={TOC} />
    <MatNgu x={-196} y={-76} />
    <rect x={-150} y={-42} width={120} height={26} rx={13} fill="#7a9cc4" />
    <circle cx={-26} cy={-29} r={14} fill={DA} />
  </g>
);

/** Ghế dài hai chỗ (rộng 700): lưng ghế vẽ trước người, mặt ghế vẽ sau người để che chân */
export const LungGhe = () => (
  <g>
    <rect x={-350} y={-130} width={700} height={190} rx={52} fill="#d9b48a" stroke="#c39b6c" strokeWidth={5} />
  </g>
);
export const MatGhe = () => (
  <g>
    <rect x={-330} y={0} width={660} height={96} rx={32} fill="#e4c29a" stroke="#c39b6c" strokeWidth={5} />
    <rect x={-380} y={-96} width={70} height={190} rx={32} fill="#d3ab7c" stroke="#c39b6c" strokeWidth={5} />
    <rect x={310} y={-96} width={70} height={190} rx={32} fill="#d3ab7c" stroke="#c39b6c" strokeWidth={5} />
    <rect x={-300} y={96} width={22} height={34} fill="#9c7a52" />
    <rect x={278} y={96} width={22} height={34} fill="#9c7a52" />
  </g>
);

/** Hạt máu chảy: dùng cho vài đoạn mạch ngang */
export const HatMauNgang = ({t, x0, x1, y, so = 5, op = 1}: {t: number; x0: number; x1: number; y: number; so?: number; op?: number}) => (
  <g opacity={op}>
    {Array.from({length: so}, (_, k) => {
      const u = (((t * 0.3 + k / so) % 1) + 1) % 1;
      return <circle key={k} cx={x0 + (x1 - x0) * u} cy={y} r={9} fill={MAU_MAU} />;
    })}
  </g>
);
