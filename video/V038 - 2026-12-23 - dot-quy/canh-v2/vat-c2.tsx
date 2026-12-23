/* Vật vẽ "giàu chi tiết" riêng của khe C (V038, Chương 3 và 4): tế bào thần kinh có sợi nhánh, đồng hồ có viền và kim giây, trang lịch, lát cắt não kiểu chụp cắt lớp,
   màn hình chụp, đoạn mạch cắt dọc có ba lớp thành, ống thông và lưới lấy cục máu, túi truyền dịch, xe cấp cứu/xe máy/xe hơi, bệnh viện, ghế sofa, sổ tay, trục thời gian.
   Mọi vật vẽ quanh gốc (0, 0) (trừ khi ghi khác), đặt bằng <g transform="translate(x y) scale(s)">. Hình minh hoạ: không mặt trên cơ quan/tế bào. Không dùng ngẫu nhiên thật: ngau(n). */
import type {ReactNode} from 'react';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {MAU_MAU} from './vat-nao';
import {CAM, DO, NAVY, XANH_LA, hien} from './ve-chung';
import {ngau} from './ve-giau';

const rad = (d: number) => (d * Math.PI) / 180;
const lerpMau = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;

/** Gradient riêng của khe C (id bắt đầu bằng "vc-"); đặt một lần trong mỗi <Svg> dùng các vật bên dưới */
export const DefsC = () => (
  <defs>
    <linearGradient id="vc-vien-dh" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#4a78a6" />
      <stop offset="1" stopColor="#0f2f50" />
    </linearGradient>
    <radialGradient id="vc-mat-dh" cx="40%" cy="35%" r="78%">
      <stop offset="62%" stopColor="#fff" stopOpacity={0} />
      <stop offset="100%" stopColor="#cdb88f" stopOpacity={0.6} />
    </radialGradient>
    <linearGradient id="vc-kinh" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity={0.55} />
      <stop offset="0.45" stopColor="#fff" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="vc-long" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e7897d" />
      <stop offset="0.35" stopColor="#fbd9d2" />
      <stop offset="1" stopColor="#f2aaa0" />
    </linearGradient>
    <linearGradient id="vc-trang" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#dde7ef" />
    </linearGradient>
    <linearGradient id="vc-xanh" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#6fb780" />
      <stop offset="1" stopColor="#3d8b4f" />
    </linearGradient>
    <linearGradient id="vc-cam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f59a4d" />
      <stop offset="1" stopColor="#d9631a" />
    </linearGradient>
    <linearGradient id="vc-kinh-xanh" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#d5ecf9" />
      <stop offset="1" stopColor="#8fbfe0" />
    </linearGradient>
    <radialGradient id="vc-den-do" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor="#ff5a4a" stopOpacity={0.9} />
      <stop offset="1" stopColor="#ff5a4a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="vc-den-xanh" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor="#4aa3ff" stopOpacity={0.9} />
      <stop offset="1" stopColor="#4aa3ff" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="vc-sofa" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#a9c3da" />
      <stop offset="1" stopColor="#86a5c2" />
    </linearGradient>
  </defs>
);

/** Thẻ nền sáng bo góc có bóng mềm (SVG). (x, y) là góc trên trái. */
export const Panel = ({x, y, w, h, r = 32, fill = '#fffdf8', stroke = '#efe2cb', op = 1}: {x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string; op?: number}) => (
  <g opacity={op}>
    <rect x={x + 4} y={y + 22} width={w - 8} height={h} rx={r} fill="#5a3d22" opacity={0.06} />
    <rect x={x + 2} y={y + 12} width={w - 4} height={h} rx={r} fill="#5a3d22" opacity={0.08} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={3} />
  </g>
);

/** Lớp sáng ở đáy khung để phụ đề luôn dễ đọc trên sàn/đường tối */
export const DaySang = ({tu = 900}: {tu?: number}) => (
  <g>
    <defs>
      <linearGradient id="vc-day-sang" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fbf3e2" stopOpacity={0} />
        <stop offset="0.4" stopColor="#fbf3e2" stopOpacity={0.88} />
        <stop offset="1" stopColor="#fbf3e2" stopOpacity={0.97} />
      </linearGradient>
    </defs>
    <rect x={0} y={tu} width={1920} height={1080 - tu} fill="url(#vc-day-sang)" />
  </g>
);

/* ---------- đồng hồ, lịch ---------- */
/** Đồng hồ có viền xanh, mặt sáng, vạch phút, kim giờ/phút (`goc` độ của kim phút) và kim giây đỏ tuỳ chọn (`giay` độ) */
export const DongHo2 = ({r = 110, goc = 0, giay, mau = NAVY, bong = true}: {r?: number; goc?: number; giay?: number; mau?: string; bong?: boolean}) => (
  <g>
    {bong && <ellipse cx={0} cy={r * 1.06} rx={r * 0.92} ry={r * 0.13} fill="url(#vg-bong)" />}
    <circle r={r} fill="url(#vc-vien-dh)" />
    <circle r={r * 0.9} fill="#fffaf2" />
    <circle r={r * 0.9} fill="url(#vc-mat-dh)" />
    {Array.from({length: 60}, (_, i) => {
      const a = (i * Math.PI) / 30;
      const lon = i % 5 === 0;
      const d = lon ? 0.18 : 0.07;
      return <line key={i} x1={Math.sin(a) * r * 0.82} y1={-Math.cos(a) * r * 0.82} x2={Math.sin(a) * r * (0.82 - d)} y2={-Math.cos(a) * r * (0.82 - d)} stroke={mau} strokeWidth={lon ? r * 0.045 : r * 0.02} strokeLinecap="round" opacity={lon ? 1 : 0.55} />;
    })}
    <g transform={`rotate(${goc / 12})`}>
      <line x1={0} y1={r * 0.08} x2={0} y2={-r * 0.46} stroke="#000" strokeOpacity={0.15} strokeWidth={r * 0.095} strokeLinecap="round" transform="translate(2 3)" />
      <line x1={0} y1={r * 0.08} x2={0} y2={-r * 0.46} stroke={mau} strokeWidth={r * 0.085} strokeLinecap="round" />
    </g>
    <g transform={`rotate(${goc})`}>
      <line x1={0} y1={r * 0.1} x2={0} y2={-r * 0.72} stroke={mau} strokeWidth={r * 0.06} strokeLinecap="round" />
    </g>
    {giay !== undefined && (
      <g transform={`rotate(${giay})`}>
        <line x1={0} y1={r * 0.2} x2={0} y2={-r * 0.78} stroke={DO} strokeWidth={r * 0.028} strokeLinecap="round" />
      </g>
    )}
    <circle r={r * 0.08} fill={mau} />
    <circle r={r * 0.035} fill="#fffaf2" />
    <circle r={r * 0.9} fill="url(#vc-kinh)" />
  </g>
);

/** Trang lịch có hai vòng gáy, dải đỏ trên cùng, lưới ngày. Rộng 210, cao 240 (gốc ở giữa). */
export const TrangLich2 = ({w = 210, h = 240}: {w?: number; h?: number}) => (
  <g>
    <rect x={-w / 2 + 3} y={-h / 2 + 12} width={w} height={h} rx={22} fill="#5a3d22" opacity={0.12} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#fffdf6" stroke="#d9c19a" strokeWidth={5} />
    <path d={`M ${-w / 2} ${-h / 2 + 24} Q ${-w / 2} ${-h / 2} ${-w / 2 + 24} ${-h / 2} H ${w / 2 - 24} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 24} V ${-h / 2 + h * 0.27} H ${-w / 2} Z`} fill={DO} />
    <rect x={-w / 2 + 8} y={-h / 2 + 6} width={w - 16} height={10} rx={5} fill="#fff" opacity={0.22} />
    {[-0.27, 0.27].map((u) => (
      <g key={u}>
        <rect x={w * u - 7} y={-h / 2 - 18} width={14} height={40} rx={7} fill="#cfd6de" stroke={NAVY} strokeWidth={3} />
      </g>
    ))}
    {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={(c - 1.5) * w * 0.2 - 11} y={-h * 0.1 + r * h * 0.15 - 9} width={22} height={18} rx={5} fill={r === 1 && c === 2 ? CAM : '#e6d6b4'} opacity={r === 1 && c === 2 ? 0.9 : 0.85} />))}
  </g>
);

/* ---------- tế bào thần kinh ---------- */
const NORON = [244, 178, 60];
const NORON_V = [217, 138, 16];
const NORON_XAM = [163, 155, 144];
const NORON_XAM_V = [125, 118, 109];
const GOC_NHANH = [-2.85, -2.3, -1.75, -1.15, -0.55, 0.1, 2.95];

/** Tế bào thần kinh: thân, nhân, sợi nhánh phân nhánh, sợi trục có bao và chân cuối. `p` 0..1: yếu dần thành xám, sợi nhánh co lại. Cao khoảng 190, rộng 150. */
export const NoronChiTiet = ({s = 1, p = 0, t = 0, seed = 0}: {s?: number; p?: number; t?: number; seed?: number}) => {
  const u = smooth(clamp01(p));
  const mau = lerpMau(NORON, NORON_XAM, u);
  const vien = lerpMau(NORON_V, NORON_XAM_V, u);
  const co = 1 - 0.42 * u;
  const w = ((t * 0.55 + ngau(seed + 3)) % 1 + 1) % 1;
  // điểm trên sợi trục (Bezier bậc hai)
  const bx = (1 - w) * (1 - w) * 0 + 2 * (1 - w) * w * -12 + w * w * 8;
  const by = (1 - w) * (1 - w) * 20 + 2 * (1 - w) * w * 62 + w * w * 112;
  return (
    <g transform={`scale(${s})`}>
      <g fill="none" strokeLinecap="round" opacity={0.95 - 0.4 * u}>
        {GOC_NHANH.map((a, i) => {
          const L = (56 + 20 * ngau(seed * 7 + i)) * co;
          const c = (ngau(seed * 5 + i + 9) - 0.5) * 34 * co;
          const ex = Math.cos(a) * L;
          const ey = Math.sin(a) * L;
          const mx = Math.cos(a) * L * 0.55 + -Math.sin(a) * c;
          const my = Math.sin(a) * L * 0.55 + Math.cos(a) * c;
          const sx = Math.cos(a) * 16;
          const sy = Math.sin(a) * 16;
          const tx = Math.cos(a) * L * 0.62 + -Math.sin(a) * c * 0.5;
          const ty = Math.sin(a) * L * 0.62 + Math.cos(a) * c * 0.5;
          return (
            <g key={i}>
              <path d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} stroke={vien} strokeWidth={6.5} />
              <path d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} stroke={mau} strokeWidth={4} />
              {[-0.6, 0.6].map((d) => (
                <path key={d} d={`M ${tx} ${ty} L ${tx + Math.cos(a + d) * 24 * co} ${ty + Math.sin(a + d) * 24 * co}`} stroke={mau} strokeWidth={3} />
              ))}
              <circle cx={ex} cy={ey} r={3.4} fill={mau} />
            </g>
          );
        })}
        {/* sợi trục */}
        <path d="M 0 20 Q -12 62 8 112" stroke={vien} strokeWidth={7.5} />
        <path d="M 0 20 Q -12 62 8 112" stroke={mau} strokeWidth={4.8} />
        {[0.28, 0.5, 0.72].map((q, i) => {
          const x = 2 * (1 - q) * q * -12 + q * q * 8;
          const y = (1 - q) * (1 - q) * 20 + 2 * (1 - q) * q * 62 + q * q * 112;
          return <ellipse key={i} cx={x} cy={y} rx={7} ry={11} fill={lerpMau([255, 232, 184], [214, 208, 200], u)} stroke={vien} strokeWidth={2.4} transform={`rotate(${-12 + i * 12} ${x} ${y})`} />;
        })}
        {[-0.7, 0, 0.7].map((d, i) => (
          <g key={i}>
            <path d={`M 8 112 L ${8 + Math.sin(d) * 30 * co} ${112 + Math.cos(d) * 26 * co}`} stroke={mau} strokeWidth={3.4} />
            <circle cx={8 + Math.sin(d) * 30 * co} cy={112 + Math.cos(d) * 26 * co} r={6.5} fill={mau} stroke={vien} strokeWidth={2} />
          </g>
        ))}
      </g>
      {/* thân tế bào */}
      <path d="M -20 -2 C -22 -18 -6 -26 8 -23 C 22 -22 28 -8 24 6 C 22 20 6 26 -8 22 C -20 18 -24 8 -20 -2 Z" fill={mau} stroke={vien} strokeWidth={3.5} transform={`scale(${1 - 0.16 * u})`} />
      <circle cx={2} cy={0} r={8.5 - 2 * u} fill={lerpMau([255, 243, 214], [226, 221, 214], u)} opacity={0.95} />
      <circle cx={-8} cy={-12} r={4} fill="#fff" opacity={0.55 * (1 - u)} />
      {/* xung thần kinh chạy trên sợi trục (chỉ khi còn khoẻ) */}
      <circle cx={bx} cy={by} r={4.6} fill="#fff" opacity={(1 - u * 1.6 > 0 ? 1 - u * 1.6 : 0) * 0.9} />
    </g>
  );
};

/** Lát cắt ngang não kiểu chụp cắt lớp (rộng ~ 264, cao ~ 224). `vung` 0..1: vùng sẫm (thiếu máu) bên phải; `quet` 0..1 vạch quét (−1 = không) */
export const LatCatNao = ({s = 1, vung = 0, quet = -1}: {s?: number; vung?: number; quet?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx={134} ry={114} fill="#dfe3e8" />
    <ellipse rx={134} ry={114} fill="none" stroke="#f6f8fa" strokeWidth={10} />
    <ellipse rx={116} ry={96} fill="#6e747c" />
    <g fill="none" stroke="#8d939b" strokeWidth={4} strokeLinecap="round" opacity={0.85}>
      <path d="M -100 -30 C -80 -62 -50 -66 -28 -80" />
      <path d="M 100 -30 C 80 -62 50 -66 28 -80" />
      <path d="M -104 10 C -86 -8 -70 -4 -58 -22 C -50 -34 -36 -34 -30 -48" />
      <path d="M 104 10 C 86 -8 70 -4 58 -22 C 50 -34 36 -34 30 -48" />
      <path d="M -96 48 C -76 30 -60 40 -46 24" />
      <path d="M 96 48 C 76 30 60 40 46 24" />
      <path d="M -70 78 C -50 64 -34 72 -20 62" />
      <path d="M 70 78 C 50 64 34 72 20 62" />
    </g>
    <path d="M 0 -94 L 0 94" stroke="#a2a8af" strokeWidth={2.5} />
    <path d="M -6 -30 C -34 -40 -40 -4 -22 14 C -14 24 -8 8 -6 -2 Z M 6 -30 C 34 -40 40 -4 22 14 C 14 24 8 8 6 -2 Z" fill="#2f343a" />
    <path d="M 44 -78 C 100 -62 112 4 80 60 C 66 36 50 -10 44 -78 Z" fill="#3b4047" opacity={vung} />
    <path d="M -94 -70 C -70 -90 -30 -96 0 -92" stroke="#fff" strokeOpacity={0.18} strokeWidth={6} fill="none" strokeLinecap="round" />
    {quet >= 0 && <rect x={-130} y={-108 + 216 * quet - 3} width={260} height={6} rx={3} fill="#9fe0b8" opacity={0.9} />}
  </g>
);

/** Màn hình máy tính chụp hình ảnh não: khung xanh đậm, lát cắt lớn, ba ảnh nhỏ bên phải, vạch quét. Rộng 480, cao ~ 390 gồm chân. */
export const ManHinhCT = ({s = 1, quet = 0, vung = 0.8, nhoAnh = true}: {s?: number; quet?: number; vung?: number; nhoAnh?: boolean}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={226} rx={150} ry={14} fill="url(#vg-bong)" />
    <rect x={-34} y={168} width={68} height={44} fill="#3c5878" />
    <rect x={-120} y={206} width={240} height={20} rx={10} fill={NAVY} />
    <rect x={-240} y={-172} width={480} height={344} rx={28} fill={NAVY} />
    <rect x={-240} y={-172} width={480} height={344} rx={28} fill="url(#vc-kinh)" opacity={0.35} />
    <rect x={-222} y={-154} width={444} height={308} rx={14} fill="#0f2236" />
    <g transform="translate(-72 0)">
      <LatCatNao s={0.92} vung={vung} quet={quet} />
    </g>
    {nhoAnh &&
      [-104, 0, 104].map((y, i) => (
        <g key={i} transform={`translate(150 ${y})`}>
          <rect x={-48} y={-42} width={96} height={84} rx={10} fill="#1a3350" stroke={i === 1 ? '#9fe0b8' : '#2f4d70'} strokeWidth={3} />
          <g transform="scale(0.28)">
            <LatCatNao vung={i === 1 ? vung : 0} />
          </g>
        </g>
      ))}
    <path d="M -222 -154 L -40 -154 L -222 20 Z" fill="#fff" opacity={0.05} />
    <circle cx={206} cy={160} r={5} fill="#5fe08f" />
  </g>
);

/* ---------- mạch máu, ống thông ---------- */
/** Đoạn mạch cắt dọc: thành ngoài, lớp cơ, lớp lót và lòng mạch; mờ dần ở hai đầu. (x0..x1, y là trục giữa) `id` duy nhất cho mask. */
export const ThanhMach = ({id, x0, x1, y, h = 176, thanh = 36, op = 1}: {id: string; x0: number; x1: number; y: number; h?: number; thanh?: number; op?: number}) => {
  const top = y - h / 2;
  const L = x1 - x0;
  const nho = Math.min(80, L * 0.14);
  return (
    <g opacity={op}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity={0} />
          <stop offset={nho / L} stopColor="#fff" stopOpacity={1} />
          <stop offset={1 - nho / L} stopColor="#fff" stopOpacity={1} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={x0} y={top - 30} width={L} height={h + 80}>
          <rect x={x0} y={top - 30} width={L} height={h + 80} fill={`url(#${id}-g)`} />
        </mask>
      </defs>
      <ellipse cx={(x0 + x1) / 2} cy={y + h / 2 + 22} rx={L * 0.46} ry={16} fill="url(#vg-bong)" />
      <g mask={`url(#${id}-m)`}>
        <rect x={x0} y={top} width={L} height={h} fill="#b7564c" />
        <rect x={x0} y={top + 9} width={L} height={h - 18} fill="#d98276" />
        <rect x={x0} y={top + 22} width={L} height={h - 44} fill="#f0a59b" />
        <rect x={x0} y={top + thanh} width={L} height={h - 2 * thanh} fill="url(#vc-long)" />
        <rect x={x0} y={top + thanh} width={L} height={14} fill="#a8433a" opacity={0.28} />
        <rect x={x0} y={top + thanh + 8} width={L} height={5} rx={2.5} fill="#fff" opacity={0.4} transform="translate(0 6)" />
        {/* thớ cơ trên thành */}
        <g stroke="#a8433a" strokeOpacity={0.3} strokeWidth={2.5}>
          {Array.from({length: Math.floor(L / 34)}, (_, i) => (
            <g key={i}>
              <line x1={x0 + 14 + i * 34} y1={top + 12} x2={x0 + 28 + i * 34} y2={top + 20} />
              <line x1={x0 + 14 + i * 34} y1={top + h - 12} x2={x0 + 28 + i * 34} y2={top + h - 20} />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

/** Hồng cầu chảy trong lòng mạch. Bị tắc (`xDung` có giá trị) thì dồn lại trước cục máu. `chay` 0..1 tốc độ/độ rõ. */
export const HongCau = ({t, x0, x1, y, h = 176, thanh = 36, so = 9, chay = 1, xDung, op = 1, seed = 0}: {t: number; x0: number; x1: number; y: number; h?: number; thanh?: number; so?: number; chay?: number; xDung?: number; op?: number; seed?: number}) => {
  const L = x1 - x0;
  const lo = (h - 2 * thanh) / 2 - 20 * (h / 176);
  const ks = h / 176;
  return (
    <g opacity={op}>
      {Array.from({length: so}, (_, k) => {
        const f = ((k / so + t * 0.1 * chay) % 1 + 1) % 1;
        let x = x0 + L * f;
        const dy = (ngau(k * 3 + seed) - 0.5) * 2 * lo + 4 * Math.sin(t * 1.5 + k);
        if (xDung !== undefined) {
          if (x > xDung - 40) x = xDung - 42 - (k % 4) * 22;
          if (x < x0 + 40) return null;
        }
        return (
          <g key={k} transform={`translate(${x} ${y + dy}) rotate(${(ngau(k + 5) - 0.5) * 50}) scale(${ks})`} opacity={xDung !== undefined || chay > 0.2 ? 1 : 0.4}>
            <ellipse rx={19} ry={13} fill={MAU_MAU} stroke="#8f2a24" strokeWidth={2.4} />
            <ellipse rx={8} ry={5} fill="#a8322b" />
            <path d="M -12 -6 Q -2 -11 8 -9" stroke="#fff" strokeOpacity={0.45} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/** Hạt thuốc nhỏ (xanh ngọc, dấu cộng) chạy trong lòng mạch từ xa tới xb */
export const HatThuoc = ({t, xa, xb, y, so = 5, op = 1}: {t: number; xa: number; xb: number; y: number; so?: number; op?: number}) => (
  <g opacity={op}>
    {Array.from({length: so}, (_, k) => {
      const f = ((k / so + t * 0.22) % 1 + 1) % 1;
      const x = xa + (xb - xa) * f;
      const dy = (ngau(k * 7 + 2) - 0.5) * 46 + 5 * Math.sin(t * 2 + k);
      return (
        <g key={k} transform={`translate(${x} ${y + dy})`} opacity={Math.min(1, f * 6) * Math.min(1, (1 - f) * 6)}>
          <circle r={11} fill="#3fb6c9" stroke="#1f8799" strokeWidth={2.4} />
          <path d="M -5 0 H 5 M 0 -5 V 5" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

/** Ống thông nhỏ + dây dẫn tới điểm (xm, y), lưới lấy cục máu (mở theo `luoi` 0..1) ở đầu. Gốc ngoài ở x0. */
export const OngThongLuoi = ({x0, xm, y, luoi = 0, w = 12, kich = 1}: {x0: number; xm: number; y: number; luoi?: number; w?: number; kich?: number}) => (
  <g>
    <line x1={x0} y1={y} x2={xm} y2={y} stroke="#0e3151" strokeWidth={w + 3} strokeLinecap="round" />
    <line x1={x0} y1={y} x2={xm} y2={y} stroke="#3c78ad" strokeWidth={w - 2} strokeLinecap="round" />
    <line x1={x0} y1={y - 2} x2={xm} y2={y - 2} stroke="#fff" strokeOpacity={0.4} strokeWidth={2.4} strokeLinecap="round" />
    {luoi > 0.02 && (
      <g transform={`translate(${xm} ${y}) scale(${kich})`}>
        <clipPath id="vc-clip-luoi">
          <ellipse rx={62} ry={46 * luoi} />
        </clipPath>
        <ellipse rx={62} ry={46 * luoi} fill="#f3d77a" opacity={0.2} />
        <g clipPath="url(#vc-clip-luoi)" stroke="#c79a2e" strokeWidth={3} fill="none">
          {[-60, -36, -12, 12, 36, 60].map((x) => (
            <g key={x}>
              <line x1={x - 24} y1={-50} x2={x + 24} y2={50} />
              <line x1={x + 24} y1={-50} x2={x - 24} y2={50} />
            </g>
          ))}
        </g>
        <ellipse rx={62} ry={46 * luoi} fill="none" stroke="#c79a2e" strokeWidth={5} />
      </g>
    )}
  </g>
);

/** Túi truyền dịch treo trên giá: gốc tại móc treo. Ống dẫn xuống tới (dx, dy) so với gốc (dy tính từ đầu ống). */
export const TuiTruyen = ({s = 1, t = 0, dx = 0, dy = 160, cot = true}: {s?: number; t?: number; dx?: number; dy?: number; cot?: boolean}) => {
  const rot = ((t * 1.3) % 1 + 1) % 1;
  return (
    <g transform={`scale(${s})`}>
      {cot && (
        <g>
          <rect x={-86} y={-44} width={10} height={700} rx={5} fill="#aeb8c4" />
          <path d="M -86 -40 H 0" stroke="#aeb8c4" strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      <path d="M 0 -40 V 10" stroke="#aeb8c4" strokeWidth={5} />
      <circle cx={0} cy={-6} r={7} fill="none" stroke="#7f8b99" strokeWidth={4} />
      <path d="M -50 22 C -58 60 -58 150 -46 188 C -20 204 20 204 46 188 C 58 150 58 60 50 22 C 20 10 -20 10 -50 22 Z" fill="#e3f2fb" stroke="#8fb8d3" strokeWidth={4} />
      <path d="M -52 96 C -54 140 -52 170 -44 188 C -20 204 20 204 44 188 C 52 170 54 140 52 96 C 20 108 -20 88 -52 96 Z" fill="#bfe0f2" opacity={0.9} />
      <rect x={-32} y={50} width={64} height={46} rx={8} fill="#fff" opacity={0.95} />
      <path d="M -18 72 H 18 M 0 58 V 86" stroke="#3fb6c9" strokeWidth={6} strokeLinecap="round" />
      <path d="M -40 30 C -42 60 -42 100 -38 130" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} fill="none" strokeLinecap="round" />
      <rect x={-8} y={198} width={16} height={22} rx={4} fill="#9fb4c4" />
      <rect x={-17} y={222} width={34} height={64} rx={14} fill="#f2f9fd" stroke="#8fb8d3" strokeWidth={4} />
      <circle cx={0} cy={236 + 28 * rot} r={5} fill="#7fcfe0" opacity={1 - rot * 0.4} />
      <path d={`M 0 288 C 0 ${288 + dy * 0.45}, ${dx} ${288 + dy * 0.45}, ${dx} ${288 + dy}`} stroke="#bcd6e6" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M 0 288 C 0 ${288 + dy * 0.45}, ${dx} ${288 + dy * 0.45}, ${dx} ${288 + dy}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---------- xe, bệnh viện ---------- */
/** Xe cấp cứu nhìn nghiêng, mũi xe bên phải. Gốc giữa mặt đất; rộng ~ 370, cao ~ 175. `t` giây (đèn nháy xanh/đỏ, bánh quay). */
export const XeCapCuu2 = ({s = 1, t = 0, chay = true}: {s?: number; t?: number; chay?: boolean}) => {
  const nhay = Math.sin(t * 11) > 0;
  const quay = chay ? t * 520 : 0;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={2} rx={188} ry={13} fill="url(#vg-bong)" />
      {/* quầng đèn */}
      <circle cx={26} cy={-170} r={92} fill="url(#vc-den-do)" opacity={nhay ? 0.9 : 0.15} />
      <circle cx={56} cy={-170} r={92} fill="url(#vc-den-xanh)" opacity={nhay ? 0.15 : 0.9} />
      {/* thùng xe */}
      <rect x={-184} y={-152} width={256} height={118} rx={16} fill="url(#vc-trang)" stroke="#bfccd8" strokeWidth={4} />
      {/* cabin */}
      <path d="M 66 -152 L 118 -152 Q 138 -152 150 -128 L 180 -88 Q 188 -76 188 -62 L 188 -34 L 66 -34 Z" fill="url(#vc-trang)" stroke="#bfccd8" strokeWidth={4} strokeLinejoin="round" />
      <path d="M 80 -140 L 114 -140 Q 126 -140 132 -128 L 154 -96 L 80 -96 Z" fill="url(#vc-kinh-xanh)" stroke="#8aa6bd" strokeWidth={3} />
      <path d="M 84 -136 L 100 -136 L 84 -108 Z" fill="#fff" opacity={0.5} />
      {/* sọc đỏ và xanh */}
      <rect x={-184} y={-88} width={252} height={14} fill={DO} />
      <rect x={-184} y={-70} width={252} height={6} fill="#2f6fb3" />
      <path d="M 66 -88 H 168 L 176 -74 H 66 Z" fill={DO} opacity={0.0} />
      {/* chữ thập */}
      <g transform="translate(-112 -118)" fill={DO}>
        <rect x={-8} y={-26} width={16} height={52} rx={3} />
        <rect x={-26} y={-8} width={52} height={16} rx={3} />
      </g>
      {/* cửa */}
      <path d="M -176 -148 V -38 M -10 -148 V -38 M 28 -148 V -38" stroke="#bfccd8" strokeWidth={2.6} />
      <rect x={14} y={-110} width={9} height={4} rx={2} fill="#9aa8b6" />
      <rect x={-188} y={-150} width={7} height={112} rx={3} fill="#cfd8e0" />
      {/* thanh đèn trên nóc */}
      <rect x={4} y={-166} width={86} height={16} rx={8} fill="#d3dde6" stroke="#aebdcb" strokeWidth={3} />
      <rect x={12} y={-176} width={30} height={14} rx={7} fill={nhay ? '#ff5a4a' : '#c46f66'} />
      <rect x={52} y={-176} width={30} height={14} rx={7} fill={nhay ? '#6d93c0' : '#4aa3ff'} />
      {/* đèn pha + cản */}
      <path d="M 186 -62 C 196 -62 200 -54 198 -46 L 186 -46 Z" fill="#fff0a8" />
      {nhay && <path d="M 198 -56 L 330 -90 L 330 -10 Z" fill="#fff0a8" opacity={0.2} />}
      <rect x={176} y={-44} width={20} height={12} rx={5} fill="#7d8794" />
      <rect x={-192} y={-44} width={14} height={12} rx={5} fill="#7d8794" />
      {/* bánh xe */}
      {[-112, 112].map((x) => (
        <g key={x} transform={`translate(${x} -30)`}>
          <circle r={40} fill="#cfd8e0" />
          <path d="M -36 0 A 36 36 0 0 1 36 0" fill="#9aa8b6" opacity={0.0} />
          <circle r={33} fill="#222c3a" />
          <circle r={19} fill="#d9e0e7" />
          <g transform={`rotate(${quay})`} stroke="#8f9bab" strokeWidth={4} strokeLinecap="round">
            {[0, 72, 144, 216, 288].map((a) => (
              <line key={a} x1={0} y1={0} x2={Math.sin(rad(a)) * 16} y2={-Math.cos(rad(a)) * 16} />
            ))}
          </g>
          <circle r={5} fill="#5d6a7a" />
        </g>
      ))}
    </g>
  );
};

/** Xe máy nhìn nghiêng, mũi xe bên phải. Gốc giữa mặt đất, rộng ~ 270, cao ~ 170 */
export const XeMay2 = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={2} rx={140} ry={10} fill="url(#vg-bong)" />
    {[-92, 94].map((x) => (
      <g key={x} transform={`translate(${x} -42)`}>
        <circle r={42} fill="#222c3a" />
        <circle r={30} fill="#e6ebf0" />
        <g stroke="#9aa8b6" strokeWidth={3}>
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <line key={a} x1={Math.sin(rad(a)) * -28} y1={Math.cos(rad(a)) * 28} x2={Math.sin(rad(a)) * 28} y2={-Math.cos(rad(a)) * 28} />
          ))}
        </g>
        <circle r={7} fill="#5d6a7a" />
      </g>
    ))}
    {/* chắn bùn sau và đuôi */}
    <path d="M -132 -66 C -128 -92 -60 -96 -50 -70 L -56 -62 C -80 -74 -110 -72 -126 -58 Z" fill={CAM} stroke="#b8561a" strokeWidth={3} />
    {/* thân và yên */}
    <path d="M -64 -86 C -40 -110 20 -112 44 -92 L 60 -66 L 40 -50 L -50 -52 Z" fill="url(#vc-cam)" stroke="#b8561a" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -118 -96 C -80 -116 -44 -114 -30 -100 L -34 -90 C -60 -98 -100 -94 -120 -90 Z" fill="#2c3646" />
    <rect x={-40} y={-48} width={86} height={22} rx={10} fill="#4f5f75" />
    <rect x={-30} y={-44} width={70} height={6} rx={3} fill="#fff" opacity={0.25} />
    {/* ống xả */}
    <path d="M -34 -36 L -120 -32 L -126 -42 L -34 -48 Z" fill="#aab4c0" stroke="#7d8794" strokeWidth={2.5} />
    {/* càng trước + ghi đông */}
    <path d="M 66 -138 L 94 -42" stroke="#9aa8b6" strokeWidth={11} strokeLinecap="round" />
    <path d="M 66 -138 L 94 -42" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />
    <path d="M 52 -130 L 60 -150 L 90 -152" stroke="#222c3a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M 40 -152 L 54 -152" stroke="#222c3a" strokeWidth={14} strokeLinecap="round" />
    <path d="M 74 -160 L 84 -184 L 96 -184" stroke="#7d8794" strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={92} cy={-120} r={14} fill="#fff3b0" stroke="#d9a63a" strokeWidth={4} />
    <path d="M 58 -112 C 66 -116 78 -112 86 -100 L 82 -96 C 74 -104 64 -106 56 -102 Z" fill={CAM} stroke="#b8561a" strokeWidth={3} />
    <path d="M 78 -62 C 96 -76 120 -70 124 -48 L 112 -44 C 108 -58 92 -62 82 -52 Z" fill={CAM} stroke="#b8561a" strokeWidth={3} />
    <rect x={-146} y={-98} width={12} height={8} rx={3} fill="#ff6a5a" />
  </g>
);

/** Xe hơi (sedan) nhìn nghiêng, mũi xe bên phải. Gốc giữa mặt đất, rộng ~ 300, cao ~ 150 */
export const XeHoi2 = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={2} rx={160} ry={12} fill="url(#vg-bong)" />
    <path d="M -150 -34 L -150 -70 Q -148 -86 -130 -88 L -86 -92 L -52 -138 Q -44 -148 -28 -148 L 52 -148 Q 68 -148 78 -138 L 108 -94 L 138 -88 Q 154 -84 154 -68 L 154 -34 Z" fill="#8fb3d9" stroke="#5f84ad" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -150 -34 L -150 -52 L 154 -52 L 154 -34 Z" fill="#000" opacity={0.1} />
    <path d="M -40 -134 L 46 -134 Q 56 -134 62 -126 L 88 -94 L -70 -94 Z" fill="url(#vc-kinh-xanh)" stroke="#5f84ad" strokeWidth={3} />
    <path d="M 8 -134 V -94" stroke="#5f84ad" strokeWidth={4} />
    <path d="M -36 -130 L -8 -130 L -36 -100 Z" fill="#fff" opacity={0.45} />
    <path d="M -100 -88 V -40 M 100 -90 V -40" stroke="#5f84ad" strokeWidth={2.6} />
    <rect x={-84} y={-76} width={16} height={5} rx={2.5} fill="#e8f2fb" />
    <rect x={20} y={-76} width={16} height={5} rx={2.5} fill="#e8f2fb" />
    <path d="M -50 -140 Q 0 -152 50 -140" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 142 -74 C 154 -74 160 -66 158 -58 L 142 -58 Z" fill="#fff0a8" />
    <rect x={-156} y={-70} width={9} height={16} rx={3} fill="#e8564a" />
    <rect x={146} y={-44} width={14} height={10} rx={4} fill="#9aa8b6" />
    {[-88, 92].map((x) => (
      <g key={x} transform={`translate(${x} -32)`}>
        <circle r={38} fill="#d6e4f3" />
        <circle r={31} fill="#222c3a" />
        <circle r={18} fill="#d9e0e7" />
        <g stroke="#8f9bab" strokeWidth={3.4}>
          {[0, 60, 120].map((a) => (
            <line key={a} x1={Math.sin(rad(a)) * -16} y1={Math.cos(rad(a)) * 16} x2={Math.sin(rad(a)) * 16} y2={-Math.cos(rad(a)) * 16} />
          ))}
        </g>
        <circle r={4.5} fill="#5d6a7a" />
      </g>
    ))}
  </g>
);

/** Tòa nhà bệnh viện: thân chính, hai cánh thấp, cửa kính có mái đỏ, biển chữ thập. Rộng ~ 520, cao ~ 350 (gốc giữa chân). */
export const BenhVien2 = ({s = 1, den = 0}: {s?: number; den?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={290} ry={16} fill="url(#vg-bong)" />
    {/* cánh thấp */}
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d > 0 ? 168 : -262} y={-150} width={94} height={150} rx={8} fill="url(#vc-trang)" stroke="#aebfce" strokeWidth={4} />
        <rect x={d > 0 ? 168 : -262} y={-150} width={94} height={20} rx={6} fill="#dbe9f4" />
        {[0, 1].map((r) =>
          [0, 1].map((c) => <rect key={`${r}${c}`} x={(d > 0 ? 182 : -248) + c * 40} y={-114 + r * 52} width={28} height={34} rx={5} fill="url(#vc-kinh-xanh)" stroke="#8aa6bd" strokeWidth={2.4} />),
        )}
      </g>
    ))}
    {/* thân chính */}
    <rect x={-172} y={-268} width={344} height={268} rx={12} fill="url(#vc-trang)" stroke="#aebfce" strokeWidth={4} />
    <rect x={-172} y={-268} width={344} height={34} rx={10} fill="#dbe9f4" />
    <rect x={-172} y={-240} width={344} height={6} fill="#c3d5e4" />
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <g key={`${r}${c}`} transform={`translate(${-138 + c * 72} ${-216 + r * 58})`}>
          <rect width={48} height={38} rx={6} fill="url(#vc-kinh-xanh)" stroke="#8aa6bd" strokeWidth={2.6} />
          <path d="M 4 4 L 20 4 L 4 22 Z" fill="#fff" opacity={0.5} />
          <rect x={22} y={0} width={4} height={38} fill="#fff" opacity={0.7} />
          {(r * 4 + c) % 5 === 1 && <rect width={48} height={38} rx={6} fill="#ffe7a3" opacity={0.35 + 0.2 * den} />}
        </g>
      )),
    )}
    {/* cửa chính */}
    <rect x={-72} y={-92} width={144} height={92} rx={8} fill="#cfe0ee" stroke="#8aa6bd" strokeWidth={4} />
    <rect x={-62} y={-82} width={56} height={82} fill="url(#vc-kinh-xanh)" stroke="#8aa6bd" strokeWidth={3} />
    <rect x={6} y={-82} width={56} height={82} fill="url(#vc-kinh-xanh)" stroke="#8aa6bd" strokeWidth={3} />
    <path d="M -58 -78 L -30 -78 L -58 -42 Z M 10 -78 L 38 -78 L 10 -42 Z" fill="#fff" opacity={0.5} />
    <path d="M -90 -96 H 90 L 76 -112 H -76 Z" fill={DO} />
    <rect x={-90} y={-100} width={180} height={8} fill="#a52d22" />
    {/* biển chữ thập */}
    <g transform="translate(0 -306)">
      <rect x={-38} y={-38} width={76} height={76} rx={14} fill="#fff" stroke={DO} strokeWidth={5} />
      <path d="M -9 -26 H 9 V -9 H 26 V 9 H 9 V 26 H -9 V 9 H -26 V -9 H -9 Z" fill={DO} />
    </g>
    <rect x={-6} y={-270} width={12} height={34} fill="#aebfce" />
    {/* bậc thềm */}
    <rect x={-96} y={0} width={192} height={10} rx={4} fill="#cfd8e0" />
  </g>
);

/** Mắt nhìn (biểu tượng "nhận ra"): mi, lòng trắng, mống mắt chuyển sắc, đồng tử, tia sáng, lông mày. Rộng ~ 140. */
export const MatNhin2 = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <defs>
      <radialGradient id="vc-mong" cx="40%" cy="38%" r="70%">
        <stop offset="0" stopColor="#9fd0e8" />
        <stop offset="1" stopColor="#3f6f98" />
      </radialGradient>
      <clipPath id="vc-clip-mat">
        <path d="M -68 0 Q 0 -60 68 0 Q 0 60 -68 0 Z" />
      </clipPath>
    </defs>
    <path d="M -68 0 Q 0 -60 68 0 Q 0 60 -68 0 Z" fill="#fffdf8" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    <g clipPath="url(#vc-clip-mat)">
      <circle r={30} fill="url(#vc-mong)" />
      <circle r={30} fill="none" stroke="#2c5a82" strokeWidth={3} />
      <circle r={13} fill="#10263c" />
      <circle cx={9} cy={-10} r={6.5} fill="#fff" />
      <circle cx={-8} cy={9} r={3} fill="#fff" opacity={0.7} />
      <path d="M -68 -6 Q 0 -66 68 -6 L 68 -40 L -68 -40 Z" fill="#000" opacity={0.07} />
    </g>
    <g stroke={NAVY} strokeWidth={5} strokeLinecap="round">
      {[-48, -28, -8, 14, 34, 52].map((x, i) => (
        <line key={i} x1={x} y1={-26 + Math.abs(x) * 0.14} x2={x * 1.1} y2={-38 + Math.abs(x) * 0.18} />
      ))}
    </g>
    <path d="M -56 -52 Q 0 -84 58 -52" stroke="#5a3d2b" strokeWidth={8} strokeLinecap="round" fill="none" />
  </g>
);

/** Điện thoại thông minh nhìn thẳng (rộng 150, cao 290 ở s = 1), hiện chữ `so` và nút gọi xanh; bóng kính. */
export const DienThoai2 = ({s = 1, so = '115', xoay = 0, cuocGoi = true}: {s?: number; so?: string; xoay?: number; cuocGoi?: boolean}) => (
  <g transform={`rotate(${xoay}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={300} rx={28} fill="#0f2f50" />
    <rect x={-80} y={-150} width={160} height={300} rx={28} fill="url(#vc-kinh)" opacity={0.3} />
    <rect x={-70} y={-134} width={140} height={268} rx={14} fill="#fff6e8" />
    <rect x={-20} y={-144} width={40} height={5} rx={2.5} fill="#3c5878" />
    {cuocGoi && (
      <g>
        <rect x={-70} y={-134} width={140} height={64} rx={14} fill="#2f6fb3" />
        <text y={-92} textAnchor="middle" fontFamily="inherit" fontWeight={900} fontSize={52} fill="#fff">
          {so}
        </text>
        <circle cy={-6} r={36} fill="#e0eef8" />
        <path d="M -14 -6 a 14 14 0 0 1 28 0" stroke="#2f6fb3" strokeWidth={6} fill="none" />
        <circle cy={74} r={30} fill={DO} />
        <path d="M -18 78 C -10 66 10 66 18 78" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" />
      </g>
    )}
  </g>
);

/* ---------- nội thất, vật nhỏ ---------- */
/** Ghế sofa nhìn thẳng: lưng, đệm, hai tay vịn, chân. Gốc giữa mặt đất. Rộng w (mặc định 780). Mặt ngồi ở y = -176 (người `ngoi` của ve-giau). */
export const GheSofa = ({w = 780}: {w?: number}) => (
  <g>
    <ellipse cx={0} cy={4} rx={w * 0.56} ry={20} fill="url(#vg-bong)" />
    <rect x={-w / 2 + 40} y={-46} width={22} height={46} rx={6} fill="#8a6a4a" />
    <rect x={w / 2 - 62} y={-46} width={22} height={46} rx={6} fill="#8a6a4a" />
    {/* lưng */}
    <rect x={-w / 2 + 20} y={-376} width={w - 40} height={230} rx={56} fill="#86a5c2" />
    <rect x={-w / 2 + 44} y={-352} width={(w - 100) / 2} height={170} rx={40} fill="url(#vc-sofa)" />
    <rect x={44 - 0} y={-352} width={(w - 100) / 2 - 4} height={170} rx={40} fill="url(#vc-sofa)" />
    <path d={`M ${-w / 2 + 70} -330 Q ${-w / 2 + 110} -352 ${-w / 2 + 170} -336`} stroke="#fff" strokeOpacity={0.3} strokeWidth={6} fill="none" strokeLinecap="round" />
    {/* thân ghế và đệm ngồi */}
    <rect x={-w / 2} y={-200} width={w} height={156} rx={34} fill="#7899b8" />
    <rect x={-w / 2 + 70} y={-186} width={(w - 140) / 2 - 4} height={34} rx={14} fill="#a9c3da" />
    <rect x={4} y={-186} width={(w - 140) / 2 - 4} height={34} rx={14} fill="#a9c3da" />
    <rect x={-w / 2} y={-110} width={w} height={8} fill="#000" opacity={0.08} />
    {/* tay vịn */}
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d * (w / 2 - 36) - 36} y={-268} width={72} height={226} rx={34} fill="url(#vc-sofa)" stroke="#7899b8" strokeWidth={4} />
        <rect x={d * (w / 2 - 36) - 24} y={-262} width={16} height={190} rx={8} fill="#fff" opacity={0.22} />
      </g>
    ))}
  </g>
);

/** Sổ tay có vòng gáy: nền giấy kẻ dòng; con vẽ trong khung (-125..125, -140..150). Rộng ~ 290, cao ~ 350 */
export const SoTay = ({s = 1, xoay = 0, children}: {s?: number; xoay?: number; children?: ReactNode}) => (
  <g transform={`rotate(${xoay}) scale(${s})`}>
    <rect x={-138} y={-148} width={286} height={344} rx={22} fill="#5a3d22" opacity={0.12} />
    <rect x={-145} y={-168} width={290} height={344} rx={22} fill="#fffdf6" stroke="#d9c19a" strokeWidth={5} />
    <rect x={-145} y={-168} width={290} height={50} rx={22} fill="#e9a07a" />
    <rect x={-145} y={-150} width={290} height={32} fill="#e9a07a" />
    {Array.from({length: 7}, (_, i) => (
      <rect key={i} x={-112 + i * 38} y={-186} width={12} height={36} rx={6} fill="#cfd6de" stroke={NAVY} strokeWidth={3} />
    ))}
    {Array.from({length: 5}, (_, i) => (
      <line key={i} x1={-108} y1={60 + i * 24} x2={108} y2={60 + i * 24} stroke="#cfdbe6" strokeWidth={3} />
    ))}
    {children}
    {/* bút */}
    <g transform="translate(96 40) rotate(28)">
      <rect x={-7} y={-110} width={14} height={150} rx={5} fill="#3f6c9a" />
      <rect x={-7} y={-110} width={14} height={20} rx={5} fill="#cfd6de" />
      <path d="M -7 40 L 7 40 L 0 62 Z" fill="#f2d4a8" />
      <path d="M -2 56 L 2 56 L 0 62 Z" fill="#3a3330" />
    </g>
  </g>
);

/** Vạch thời gian đẹp: nền be bo tròn, vạch giờ nhỏ, cửa sổ đỏ tới mốc `d45` (0..1), đoạn xanh kéo dài tới `d24`, cờ "khởi phát" ở gốc. */
export const TrucDep = ({t, at, d45 = 1, d24 = 0, X0 = 240, pxGio = 57.5, YB = 590}: {t: number; at: number; d45?: number; d24?: number; X0?: number; pxGio?: number; YB?: number}) => {
  const X45 = X0 + 4.5 * pxGio;
  const X24 = X0 + 24 * pxGio;
  const op = hien(t, at, 0.5);
  if (op <= 0) return null;
  const rXanh = (X24 - X45) * d24;
  return (
    <g opacity={op}>
      <rect x={X0 + 3} y={YB - 24} width={X24 - X0} height={64} rx={32} fill="#5a3d22" opacity={0.1} />
      <rect x={X0} y={YB - 32} width={X24 - X0} height={64} rx={32} fill="#f1e3c9" stroke="#dcc9a6" strokeWidth={4} />
      <rect x={X0 + 10} y={YB - 24} width={X24 - X0 - 20} height={8} rx={4} fill="#fff" opacity={0.5} />
      {Array.from({length: 25}, (_, i) => {
        const x = X0 + i * pxGio;
        const lon = i % 6 === 0;
        return <line key={i} x1={x} y1={YB - 40 - (lon ? 14 : 0)} x2={x} y2={YB - 40} stroke="#b9a37c" strokeWidth={lon ? 4 : 2.6} strokeLinecap="round" opacity={0.8} />;
      })}
      {rXanh > 1 && (
        <g>
          <rect x={X45 - 32} y={YB - 32} width={32 + rXanh} height={64} rx={32} fill="url(#vc-xanh)" />
          <rect x={X45} y={YB - 24} width={Math.max(0, rXanh - 10)} height={8} rx={4} fill="#fff" opacity={0.3} />
        </g>
      )}
      {d45 > 0 && (
        <g>
          <rect x={X0} y={YB - 32} width={Math.max(0, (X45 - X0) * d45)} height={64} rx={32} fill="url(#vc-cam)" />
          <rect x={X0 + 10} y={YB - 24} width={Math.max(0, (X45 - X0) * d45 - 20)} height={8} rx={4} fill="#fff" opacity={0.35} />
        </g>
      )}
      {d45 > 0.98 && <circle cx={X45} cy={YB} r={13} fill="#fff" stroke={CAM} strokeWidth={6} />}
      {d24 > 0.98 && <circle cx={X24} cy={YB} r={13} fill="#fff" stroke={XANH_LA} strokeWidth={6} />}
      {/* cờ khởi phát */}
      <g>
        <line x1={X0} y1={YB - 120} x2={X0} y2={YB + 40} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
        <path d={`M ${X0 + 3} ${YB - 120} L ${X0 + 70} ${YB - 100} L ${X0 + 3} ${YB - 78} Z`} fill={NAVY} />
        <circle cx={X0} cy={YB} r={16} fill="#fffaf2" stroke={NAVY} strokeWidth={7} />
      </g>
    </g>
  );
};

/** Cổ áo nới lỏng (cận cảnh trong khung tròn): cổ, vai áo, hai ve áo mở dần theo `mo` 0..1, cúc. Vẽ quanh gốc, khoảng ±100. */
export const CoAoCanh = ({mo = 0, ao = '#a9cfa4'}: {mo?: number; ao?: string}) => {
  const m = smooth(clamp01(mo));
  return (
    <g>
      <ellipse cx={0} cy={-124} rx={70} ry={50} fill="#f4cfae" />
      <path d="M -38 -120 L -38 -20 C -20 6 20 6 38 -20 L 38 -120 Z" fill="#f4cfae" />
      <path d="M -60 -118 C -40 -88 40 -88 60 -118" stroke="#e2b08a" strokeWidth={4} fill="none" />
      <path d="M -26 -40 C -14 -26 14 -26 26 -40 L 26 -20 C 14 0 -14 0 -26 -20 Z" fill="#000" opacity={0.08} />
      <path d={`M -150 120 L -140 30 C -110 6 -60 -4 ${-22 - 6 * m} -8 L 0 ${50 + 30 * m} L ${22 + 6 * m} -8 C 60 -4 110 6 140 30 L 150 120 Z`} fill={ao} />
      <path d={`M ${-22 - 6 * m} -8 L ${-52 - 24 * m} ${34 + 4 * m} L ${-14 - 6 * m} ${64 + 22 * m} L 0 ${50 + 30 * m} Z`} fill="#c3e0be" stroke="#000" strokeOpacity={0.18} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M ${22 + 6 * m} -8 L ${52 + 24 * m} ${34 + 4 * m} L ${14 + 6 * m} ${64 + 22 * m} L 0 ${50 + 30 * m} Z`} fill="#c3e0be" stroke="#000" strokeOpacity={0.18} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M 0 ${50 + 30 * m} L 0 120`} stroke="#000" strokeOpacity={0.15} strokeWidth={4} />
      <circle cx={0} cy={72 + 30 * m} r={7} fill="#fffaf2" stroke="#000" strokeOpacity={0.3} strokeWidth={2} />
      <circle cx={0} cy={112} r={7} fill="#fffaf2" stroke="#000" strokeOpacity={0.3} strokeWidth={2} />
      {/* nút cổ: cài khi chặt, bung khi nới */}
      <circle cx={0} cy={44} r={8} fill="#fffaf2" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} opacity={1 - m} />
    </g>
  );
};

/** Hai tay IK: tính [góc vai, góc khuỷu] để bàn tay chạm điểm đích (toạ độ cục bộ của NguoiDung, tính cả `ha` = 70 khi ngồi thì truyền ty đã trừ 70). side -1: tay bên trái màn hình */
export const tayDenDiem = (side: -1 | 1, tx: number, ty: number): [number, number] => {
  const sx = side * 58;
  const sy = -382;
  const L1 = 102;
  const L2 = 96;
  const X = (tx - sx) * side;
  const Y = ty - sy;
  const d = Math.min(L1 + L2 - 1, Math.max(Math.abs(L1 - L2) + 1, Math.hypot(X, Y)));
  const phi = Math.atan2(X, Y);
  const cosA = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d);
  const a = phi - Math.acos(Math.max(-1, Math.min(1, cosA)));
  const ex = L1 * Math.sin(a);
  const ey = L1 * Math.cos(a);
  const b = Math.atan2(X - ex, Y - ey) - a;
  return [(a * 180) / Math.PI, (b * 180) / Math.PI];
};

/** Điện thoại cầm tay (vẽ trong toạ độ cục bộ của NguoiDung, tại bàn tay (x, y)); nghiêng `g` độ */
export const DienThoaiCamTay = ({x, y, g = 0, sang = true}: {x: number; y: number; g?: number; sang?: boolean}) => (
  <g transform={`translate(${x} ${y}) rotate(${g})`}>
    <rect x={-15} y={-34} width={30} height={64} rx={7} fill="#0f2f50" />
    <rect x={-12} y={-29} width={24} height={50} rx={4} fill={sang ? '#7fb8e8' : '#1a3350'} />
    <rect x={-5} y={-32} width={10} height={2.6} rx={1.3} fill="#3c5878" />
    <path d="M 8 14 C 18 18 20 28 12 32 L 4 28 Z" fill="#f4cfae" stroke="#e2b08a" strokeWidth={2.4} />
  </g>
);

/** Sóng điện thoại nhỏ ở hai bên điểm (0, 0), `t` giây */
export const SongNho = ({t, mau = CAM}: {t: number; mau?: string}) => (
  <g fill="none" stroke={mau} strokeWidth={6} strokeLinecap="round">
    {[0, 1, 2].map((i) => {
      const op = Math.max(0, Math.sin(Math.PI * 2 * (t * 1.1 - i * 0.2))) * 0.85;
      const r = 22 + i * 18;
      return <path key={i} d={`M ${r * 0.5} ${-r * 0.8} Q ${r * 1.1} 0 ${r * 0.5} ${r * 0.8}`} opacity={op} />;
    })}
  </g>
);
