/* Vật vẽ của khe D (Chương 5 "Chẩn đoán" và Chương 6 "Xử lý và phòng ngừa"), phần dùng chung và phòng khám: bác sĩ (áo choàng trắng, không tên),
   tay với tới vật (IK hai khúc), máy siêu âm + màn hình, đầu dò, giường khám, giá ống nghiệm, kính hiển vi, phiếu kết quả, sóng lan, biểu tượng thẻ.
   Mọi vật vẽ quanh gốc cục bộ (ghi rõ ở từng vật), đặt bằng <g transform="translate(x y) scale(s)">. Không dùng 3D. */
import {useId, type ReactNode} from 'react';
import {Bong, DA_NGUOI, DA_TOI, NguoiDung, ngau, type NetMat, type Toc} from './ve-giau';
import {CAM, DO, NAVY, XANH_LA} from './ve-chung';

const rad = (d: number) => (d * Math.PI) / 180;
const kep = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export const MAU_MAU = '#c9392e';
export const XANH_YTE = '#5fb7a6';
export const TRANG_AO = '#f6f7f4';

/* ---------- tay với tới một điểm ---------- */
/** Góc [vai, khuỷu] của NguoiDung để bàn tay chạm điểm (tx, ty) trong toạ độ cục bộ của người (s = 1). side -1: tay bên trái màn hình. ha: độ hạ của ngồi (70). */
export const tayDen = (side: -1 | 1, tx: number, ty: number, ha = 0): [number, number] => {
  const sx = side * 58;
  const sy = -382 + ha;
  const u = side * (tx - sx);
  const v = ty - sy;
  const d = kep(Math.hypot(u, v), 12, 196);
  const phi = Math.atan2(u, v);
  const al = Math.acos(kep((102 * 102 + d * d - 96 * 96) / (2 * 102 * d), -1, 1));
  const th1 = phi - al;
  const ex = 102 * Math.sin(th1);
  const ey = 102 * Math.cos(th1);
  const th2 = Math.atan2(d * Math.sin(phi) - ex, d * Math.cos(phi) - ey);
  return [(th1 * 180) / Math.PI, ((th2 - th1) * 180) / Math.PI];
};

/** Như tayDen nhưng nhận điểm theo toạ độ cảnh: người đặt ở (px, py) tỉ lệ s */
export const tayToi = (side: -1 | 1, px: number, py: number, s: number, X: number, Y: number, ha = 0): [number, number] => tayDen(side, (X - px) / s, (Y - py) / s, ha);

/** Trộn hai tư thế tay */
export const tron = (a: [number, number], b: [number, number], p: number): [number, number] => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
export const NGHI: [number, number] = [8, 6];

/* ---------- bác sĩ ---------- */
/** Bác sĩ: áo choàng trắng, áo trong màu ngọc, ống nghe, bút ở túi; không tên, không huy hiệu */
export const BacSi = ({s = 1, toc = 'nu', mat = 'binh', tayT = NGHI, tayP = NGHI, ngoi = false, tho = 0, nghieng = 0, dauNghieng = 0, children}: {s?: number; toc?: Toc; mat?: NetMat; tayT?: [number, number]; tayP?: [number, number]; ngoi?: boolean; tho?: number; nghieng?: number; dauNghieng?: number; children?: ReactNode}) => (
  <NguoiDung s={s} ao={TRANG_AO} quan="#56607a" giay="#2f2b2a" toc={toc} mat={mat} kinh tayT={tayT} tayP={tayP} ngoi={ngoi} tho={tho} nghieng={nghieng} dauNghieng={dauNghieng}>
    <path d="M -17 -386 L 0 -346 L 17 -386 C 8 -380 -8 -380 -17 -386 Z" fill={XANH_YTE} />
    <path d="M -34 -378 C -44 -330 -22 -296 0 -294 C 22 -296 44 -330 34 -378" fill="none" stroke="#4b4f58" strokeWidth={5} strokeLinecap="round" />
    <circle cx={0} cy={-292} r={10} fill="#c8ccd4" stroke="#4b4f58" strokeWidth={3} />
    <rect x={30} y={-296} width={36} height={40} rx={6} fill="#000" opacity={0.07} />
    <path d="M 40 -300 L 40 -272" stroke="#2c6fb0" strokeWidth={4} strokeLinecap="round" />
    <path d="M -2 -386 L -2 -232" stroke="#000" strokeOpacity={0.08} strokeWidth={3} />
    {children}
  </NguoiDung>
);

/* ---------- đầu dò + sóng ---------- */
/** Đầu dò siêu âm: gốc ở mặt tiếp xúc, hướng lên (xoay `goc` độ), dây cáp lượn lên */
export const DauDo = ({goc = 0, mau = '#e9edf1', cap = true, kieu = 'sieu'}: {goc?: number; mau?: string; cap?: boolean; kieu?: 'sieu' | 'xo'}) => (
  <g transform={`rotate(${goc})`}>
    <Bong x={0} y={4} rx={34} ry={6} op={0.8} />
    {kieu === 'sieu' ? (
      <g>
        <path d="M -26 0 L 26 0 L 20 -78 Q 0 -90 -20 -78 Z" fill={mau} stroke="#aab4be" strokeWidth={3} strokeLinejoin="round" />
        <path d="M -26 0 L 26 0 L 25 -12 L -25 -12 Z" fill="#7bc0d8" />
        <path d="M -12 -20 L -9 -70" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      </g>
    ) : (
      <g>
        <path d="M -30 0 L 30 0 L 30 -16 L 14 -22 L 14 -74 Q 0 -84 -14 -74 L -14 -22 L -30 -16 Z" fill={mau} stroke="#aab4be" strokeWidth={3} strokeLinejoin="round" />
        <rect x={-30} y={-6} width={60} height={6} fill="#f0a24a" />
        <path d="M -8 -30 L -6 -66" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </g>
    )}
    {cap && <path d="M 0 -84 C 10 -130 -40 -130 -30 -176 C -26 -204 30 -200 40 -236" fill="none" stroke="#4b4f58" strokeWidth={7} strokeLinecap="round" />}
  </g>
);

/** Sóng lan tròn từ (0,0): n vòng, bán kính tới r1, mờ dần; `cung` (độ) giới hạn góc quạt quanh hướng xuống */
export const SongLan = ({t, n = 3, r0 = 20, r1 = 150, mau = '#4fa3d1', w = 5, toc = 0.7, cung = 360, huong = 90}: {t: number; n?: number; r0?: number; r1?: number; mau?: string; w?: number; toc?: number; cung?: number; huong?: number}) => (
  <g fill="none" stroke={mau} strokeWidth={w} strokeLinecap="round">
    {Array.from({length: n}, (_, i) => {
      const p = ((((t * toc + i / n) % 1) + 1) % 1);
      const r = r0 + (r1 - r0) * p;
      const op = (1 - p) * 0.9 * Math.min(1, p * 6);
      if (cung >= 360) return <circle key={i} r={r} opacity={op} />;
      const a0 = rad(huong - cung / 2);
      const a1 = rad(huong + cung / 2);
      return <path key={i} d={`M ${r * Math.cos(a0)} ${r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)}`} opacity={op} />;
    })}
  </g>
);

/* ---------- màn hình siêu âm ---------- */
/** Nội dung màn hình siêu âm quạt 304x196 (gốc góc trên trái): nền hạt, quạt xám, gan sáng (mo 0..1 càng cao càng sáng/trắng), thận sẫm, con trỏ đo */
export const ManSieuAm = ({t, mo = 0.2, w = 304, h = 196, hien: hienGan = 1}: {t: number; mo?: number; w?: number; h?: number; hien?: number}) => {
  const cx = w / 2;
  const sang = Math.round(120 + 110 * mo);
  const gan = `rgb(${sang},${sang + 2},${sang + 4})`;
  return (
    <g>
      <rect width={w} height={h} rx={6} fill="#0b1822" />
      <defs>
        <clipPath id="clip-quat">
          <path d={`M ${cx - 16} 8 L ${cx - w * 0.44} ${h - 10} Q ${cx} ${h + 4} ${cx + w * 0.44} ${h - 10} L ${cx + 16} 8 Z`} />
        </clipPath>
        <linearGradient id="grad-quat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a99a3" />
          <stop offset="100%" stopColor="#2b3a45" />
        </linearGradient>
      </defs>
      <g clipPath="url(#clip-quat)">
        <rect width={w} height={h} fill="url(#grad-quat)" />
        {Array.from({length: 90}, (_, i) => (
          <circle key={i} cx={cx - 120 + 240 * ngau(i)} cy={10 + (h - 20) * ngau(i + 90)} r={1.2 + 1.6 * ngau(i + 7)} fill="#dfe8ee" opacity={0.18 + 0.2 * Math.abs(Math.sin(t * 2 + i))} />
        ))}
        {/* gan: khối sáng lớn bên trái màn hình */}
        <g opacity={hienGan}>
          <path d={`M ${cx - 118} ${h * 0.3} C ${cx - 100} ${h * 0.12} ${cx + 10} ${h * 0.1} ${cx + 70} ${h * 0.3} C ${cx + 100} ${h * 0.45} ${cx + 50} ${h * 0.7} ${cx - 20} ${h * 0.78} C ${cx - 90} ${h * 0.84} ${cx - 130} ${h * 0.6} ${cx - 118} ${h * 0.3} Z`} fill={gan} opacity={0.82} />
          {Array.from({length: 46}, (_, i) => (
            <circle key={i} cx={cx - 100 + 160 * ngau(i + 200)} cy={h * 0.18 + h * 0.5 * ngau(i + 300)} r={1.6 + 2.4 * ngau(i + 11)} fill="#fff" opacity={0.25 * mo + 0.1} />
          ))}
          <path d={`M ${cx - 112} ${h * 0.34} C ${cx - 90} ${h * 0.18} ${cx - 10} ${h * 0.16} ${cx + 40} ${h * 0.28}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
          <ellipse cx={cx + 62} cy={h * 0.78} rx={34} ry={14} fill="#1b2a34" opacity={0.9} />
        </g>
      </g>
      <path d={`M ${cx - 16} 8 L ${cx - w * 0.44} ${h - 10} Q ${cx} ${h + 4} ${cx + w * 0.44} ${h - 10} L ${cx + 16} 8 Z`} fill="none" stroke="#5fb7e0" strokeWidth={2} opacity={0.6} />
      <circle cx={w - 16} cy={14} r={4} fill={0.5 + 0.5 * Math.sin(t * 5) > 0.5 ? '#5fe08f' : '#2e6b48'} />
      <path d={`M 12 ${h - 12} H 52 M 12 ${h - 20} H 36`} stroke="#5fb7e0" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** Màn hình đo độ xơ cứng: nền tối, dải sóng cắt lan xuống và cột đo màu (không có số) */
export const ManDoXo = ({t, w = 304, h = 196, muc = 0.5}: {t: number; w?: number; h?: number; muc?: number}) => (
  <g>
    <rect width={w} height={h} rx={6} fill="#0b1822" />
    <g transform={`translate(18 20)`}>
      {Array.from({length: 7}, (_, i) => {
        const y = 12 + i * 22;
        const pts = Array.from({length: 40}, (_, j) => `${(j * 5.4).toFixed(1)},${(y + 7 * Math.sin(j * 0.55 - t * 6 - i * 0.7) * Math.exp(-j / 30)).toFixed(1)}`);
        return <polyline key={i} points={pts.join(' ')} fill="none" stroke="#7fd1e8" strokeWidth={2.6} opacity={0.9 - i * 0.08} />;
      })}
    </g>
    <rect x={w - 54} y={20} width={26} height={h - 40} rx={8} fill="#1b2a34" />
    <rect x={w - 54} y={20 + (h - 40) * (1 - muc)} width={26} height={(h - 40) * muc} rx={8} fill="#f0b85a" />
    <path d={`M ${w - 62} ${20 + (h - 40) * (1 - muc)} h -10`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Xe máy siêu âm: gốc ở sàn giữa chân xe; cao ~ 540 (s = 1). `man` vẽ trong khung màn hình 304x196 */
export const MayYTe = ({man, tenMay = false}: {man: ReactNode; tenMay?: boolean}) => (
  <g>
    <Bong x={0} y={4} rx={150} ry={20} />
    <rect x={-110} y={-84} width={220} height={52} rx={14} fill="#dfe6ea" stroke="#b6c2ca" strokeWidth={3} />
    <circle cx={-80} cy={-20} r={20} fill="#3a3f48" />
    <circle cx={80} cy={-20} r={20} fill="#3a3f48" />
    <circle cx={-80} cy={-20} r={7} fill="#9aa3ad" />
    <circle cx={80} cy={-20} r={7} fill="#9aa3ad" />
    <rect x={-20} y={-310} width={40} height={230} rx={10} fill="#cfd8de" />
    <rect x={-136} y={-206} width={272} height={58} rx={14} fill="#eef2f4" stroke="#b6c2ca" strokeWidth={3} />
    {Array.from({length: 9}, (_, i) => (
      <rect key={i} x={-116 + i * 26} y={-192} width={18} height={12} rx={3} fill="#b9c4cc" />
    ))}
    <rect x={-116} y={-172} width={150} height={10} rx={4} fill="#c9d3d9" />
    <circle cx={96} cy={-176} r={14} fill="#f0a24a" />
    <g transform="translate(0 -430)">
      <rect x={-176} y={-126} width={352} height={252} rx={22} fill="#33475b" stroke="#22303f" strokeWidth={4} />
      <rect x={-164} y={-114} width={328} height={228} rx={14} fill="#0b1822" />
      <g transform="translate(-152 -102) scale(1)">{man}</g>
      <rect x={-176} y={-126} width={352} height={60} rx={22} fill="url(#vg-sang)" opacity={0.18} />
    </g>
    <path d="M 136 -190 C 170 -190 176 -150 150 -120" fill="none" stroke="#4b4f58" strokeWidth={6} strokeLinecap="round" />
    {tenMay && <rect x={-50} y={-146} width={100} height={8} rx={4} fill={CAM} opacity={0.6} />}
  </g>
);

/* ---------- giường khám ---------- */
/** Giường khám có ga rủ che chân giường: gốc như Giuong (đầu giường bên trái, mặt nệm ở y = 0) */
export const GiuongKham = ({dai = 640}: {dai?: number}) => (
  <g>
    <Bong x={dai / 2} y={176} rx={dai * 0.6} ry={22} />
    <rect x={-30} y={-110} width={34} height={286} rx={12} fill="#9aa7b5" />
    <rect x={dai - 6} y={-6} width={30} height={182} rx={12} fill="#9aa7b5" />
    <rect x={14} y={80} width={20} height={96} rx={6} fill="#8795a4" />
    <rect x={dai - 40} y={80} width={20} height={96} rx={6} fill="#8795a4" />
    <rect x={0} y={20} width={dai} height={84} rx={12} fill="#a9bcc9" />
    <rect x={0} y={-10} width={dai} height={46} rx={16} fill="#e8f1f6" stroke="#c4d3dd" strokeWidth={4} />
    <path d={`M 10 60 H ${dai - 10}`} stroke="#fff" strokeWidth={4} opacity={0.4} />
  </g>
);

/* ---------- ống nghiệm, giá, phiếu ---------- */
/** Ống nghiệm máu đứng: gốc ở đáy giữa ống; cao 120, rộng 28; mức máu 0..1 */
export const OngMau = ({muc = 0.62, nap = '#e8a53a', nhan = true}: {muc?: number; nap?: string; nhan?: boolean}) => (
  <g>
    <rect x={-14} y={-118} width={28} height={104} fill="#e9f5fb" opacity={0.85} />
    <rect x={-14} y={-118 + 104 * (1 - muc)} width={28} height={104 * muc} fill={MAU_MAU} />
    <path d="M -14 -118 V -14 A 14 14 0 0 0 14 -14 V -118" fill="none" stroke="#9bb7c7" strokeWidth={3.5} strokeLinecap="round" />
    <rect x={-17} y={-130} width={34} height={16} rx={5} fill={nap} stroke="#00000022" strokeWidth={2} />
    {nhan && <rect x={-9} y={-90} width={18} height={28} rx={3} fill="#fff" opacity={0.85} />}
    <path d="M -8 -104 V -40" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
  </g>
);

/** Giá ống nghiệm (nhìn trước), gốc ở đáy giữa giá; n ống, ống `sang` (chỉ số) nhấc lên một chút */
export const GiaOng = ({n = 5, nang = -1, nangDo = 0, t = 0}: {n?: number; nang?: number; nangDo?: number; t?: number}) => {
  const rong = n * 46 + 24;
  return (
    <g>
      <Bong x={0} y={6} rx={rong * 0.6} ry={12} />
      {Array.from({length: n}, (_, i) => {
        const x = -rong / 2 + 36 + i * 46;
        const y = i === nang ? -64 * nangDo + 2 * Math.sin(t * 3) : 0;
        return (
          <g key={i} transform={`translate(${x} ${-32 + y})`}>
            <OngMau muc={0.45 + 0.35 * ngau(i + 4)} nap={['#e8a53a', '#7c5cc4', '#e6e6e6', '#4f9a6a', '#e8a53a'][i % 5]} />
          </g>
        );
      })}
      <rect x={-rong / 2} y={-58} width={rong} height={10} rx={5} fill="#b9834f" />
      <rect x={-rong / 2} y={-34} width={rong} height={34} rx={8} fill="#c99560" stroke="#a97544" strokeWidth={3} />
      <rect x={-rong / 2} y={-34} width={rong} height={8} rx={4} fill="#fff" opacity={0.2} />
    </g>
  );
};

/** Phiếu giấy (HTML-free, SVG): khung trắng có đường gạch; gốc ở góc trên trái */
export const Phieu = ({w = 360, h = 420, xoay = 0, children}: {w?: number; h?: number; xoay?: number; children?: ReactNode}) => (
  <g transform={`rotate(${xoay})`}>
    <rect x={10} y={16} width={w} height={h} rx={14} fill="#3a2614" opacity={0.14} />
    <rect width={w} height={h} rx={14} fill="#fffdf8" stroke="#e7d6b8" strokeWidth={4} />
    <path d={`M ${w - 50} 0 L ${w} 50 L ${w - 50} 50 Z`} fill="#efe2cb" />
    <rect x={26} y={24} width={w * 0.45} height={10} rx={5} fill="#d7c7a8" />
    {children}
  </g>
);

/* ---------- kính hiển vi ---------- */
/** Kính hiển vi nhìn nghiêng: gốc ở giữa đế; cao ~ 280 */
export const KinhHienVi = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <Bong x={0} y={4} rx={110} ry={14} />
    <rect x={-100} y={-24} width={200} height={26} rx={10} fill="#4a5568" />
    <rect x={-100} y={-24} width={200} height={8} rx={4} fill="#fff" opacity={0.2} />
    <path d="M 40 -24 C 70 -90 70 -190 20 -246 L -6 -226 C 30 -170 30 -90 8 -24 Z" fill="#5a6b80" />
    <path d="M -30 -170 L 4 -252 L 34 -236 L 0 -156 Z" fill="#2f3a4a" />
    <rect x={-20} y={-264} width={30} height={26} rx={6} fill="#2f3a4a" transform="rotate(26 -5 -250)" />
    <rect x={-50} y={-120} width={92} height={10} rx={5} fill="#9aa7b5" />
    <rect x={-40} y={-128} width={72} height={8} rx={3} fill="#d9e8f0" opacity={0.9} />
    <rect x={-52} y={-92} width={100} height={12} rx={5} fill="#7b8a9c" />
    <circle cx={-30} cy={-150} r={14} fill="#9aa7b5" />
    <circle cx={-30} cy={-150} r={6} fill="#cfd8de" />
  </g>
);

/** Vòng nhìn qua kính: mô gan hồng nhạt với giọt mỡ vàng, gốc ở tâm vòng, bán kính r; `viem` 0..1 thêm chấm tế bào viêm tím nhạt */
export const VongKinh = ({r = 150, t = 0, mo = 0.5, viem = 0}: {r?: number; t?: number; mo?: number; viem?: number}) => {
  const id = `vk${useId().replace(/:/g, '')}`;
  return (
  <g>
    <circle r={r + 14} fill="#fffdf8" stroke="#c9b894" strokeWidth={6} />
    <clipPath id={id}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#f4d4d0" />
    <g clipPath={`url(#${id})`}>
      {Array.from({length: 26}, (_, i) => {
        const a = ngau(i) * Math.PI * 2;
        const d = r * 0.85 * Math.sqrt(ngau(i + 40));
        return <circle key={`c${i}`} cx={d * Math.cos(a)} cy={d * Math.sin(a)} r={r * 0.15 + r * 0.1 * ngau(i + 9)} fill="#e7b3ae" opacity={0.7} />;
      })}
      {Array.from({length: Math.round(4 + 14 * mo)}, (_, i) => {
        const a = ngau(i + 70) * Math.PI * 2;
        const d = r * 0.8 * Math.sqrt(ngau(i + 120));
        const rr = r * 0.07 + r * 0.09 * ngau(i + 14) + 1.6 * Math.sin(t * 1.4 + i);
        return (
          <g key={`m${i}`}>
            <circle cx={d * Math.cos(a)} cy={d * Math.sin(a)} r={rr} fill="#fbe9a8" stroke="#e8c96a" strokeWidth={2.5} />
            <circle cx={d * Math.cos(a) - rr * 0.3} cy={d * Math.sin(a) - rr * 0.3} r={rr * 0.25} fill="#fff" opacity={0.7} />
          </g>
        );
      })}
      {viem > 0 &&
        Array.from({length: 10}, (_, i) => {
          const a = ngau(i + 300) * Math.PI * 2;
          const d = r * 0.8 * Math.sqrt(ngau(i + 330));
          return <circle key={`v${i}`} cx={d * Math.cos(a)} cy={d * Math.sin(a)} r={6} fill="#8d6bb0" opacity={0.75 * viem} />;
        })}
      <ellipse cx={-r * 0.35} cy={-r * 0.5} rx={r * 0.5} ry={r * 0.16} fill="#fff" opacity={0.18} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.5})`} />
    </g>
  </g>
  );
};

/** Vòng "kính lúp" tròn viền kem: nền trắng ấm, nội dung (con) bị cắt trong vòng bán kính r, gốc ở tâm */
export const VongLup = ({r = 150, children}: {r?: number; children?: ReactNode}) => {
  const id = `vl${useId().replace(/:/g, '')}`;
  return (
    <g>
      <circle cx={6} cy={12} r={r + 14} fill="#3a2614" opacity={0.15} />
      <circle r={r + 14} fill="#fffdf8" stroke="#c9b894" strokeWidth={7} />
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="#fff3df" />
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={`M ${-r * 0.7} ${-r * 0.5} A ${r * 0.85} ${r * 0.85} 0 0 1 ${-r * 0.2} ${-r * 0.82}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

/** Bụng tròn đặt đè lên thân áo của NguoiDung (toạ độ cục bộ s = 1), màu áo `ao` */
export const Bung = ({ao = '#7fa7d4', co = 1}: {ao?: string; co?: number}) => (
  <g>
    <ellipse cx={0} cy={-262} rx={82 * co} ry={62 * co} fill={ao} />
    <ellipse cx={14 * co} cy={-250} rx={70 * co} ry={50 * co} fill="#000" opacity={0.07} />
    <path d={`M ${-52 * co} ${-300} Q 0 ${-318} ${52 * co} ${-300}`} stroke="#fff" strokeOpacity={0.25} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d={`M 0 ${-250} q 4 6 0 12`} stroke="#000" strokeOpacity={0.2} strokeWidth={4} strokeLinecap="round" fill="none" />
  </g>
);

/* ---------- biểu tượng cho thẻ (viewBox -50..50) ---------- */
export const IcGiotMau = ({mau = MAU_MAU}: {mau?: string}) => (
  <g>
    <path d="M 0 -36 C 16 -10 26 2 26 14 A 26 26 0 0 1 -26 14 C -26 2 -16 -10 0 -36 Z" fill={mau} />
    <path d="M -10 2 C -14 10 -14 18 -8 24" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
  </g>
);
export const IcSongAm = () => (
  <g fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round">
    <path d="M -8 -34 L 8 -34 L 6 -6 L -6 -6 Z" fill="#e9edf1" />
    <path d="M -22 6 Q 0 -4 22 6" />
    <path d="M -32 20 Q 0 4 32 20" />
    <path d="M -40 34 Q 0 12 40 34" />
  </g>
);
export const IcDiem = ({mau = CAM}: {mau?: string}) => (
  <g fill="none" strokeLinecap="round">
    <path d="M -34 14 A 34 34 0 0 1 34 14" stroke="#d7c7a8" strokeWidth={9} />
    <path d="M -34 14 A 34 34 0 0 1 0 -20" stroke={XANH_LA} strokeWidth={9} />
    <path d="M 0 -20 A 34 34 0 0 1 34 14" stroke={mau} strokeWidth={9} />
    <path d="M 0 14 L 18 -12" stroke={NAVY} strokeWidth={6} />
    <circle cx={0} cy={14} r={6} fill={NAVY} />
  </g>
);
export const IcKinhHV = () => (
  <g>
    <path d="M -22 30 H 22" stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
    <path d="M 10 28 C 28 10 24 -14 6 -26" fill="none" stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
    <path d="M -14 -6 L -2 -34 L 12 -28 L 0 0 Z" fill={XANH_YTE} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-22} y={8} width={26} height={5} rx={2} fill={NAVY} />
  </g>
);
export const IcKeHoach = () => (
  <g>
    <rect x={-26} y={-34} width={52} height={68} rx={8} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <rect x={-12} y={-40} width={24} height={14} rx={5} fill={NAVY} />
    {[-10, 6, 22].map((y) => (
      <g key={y}>
        <path d={`M -16 ${y} l 5 5 l 9 -10`} fill="none" stroke={XANH_LA} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M 4 ${y} h 14`} stroke="#c9b894" strokeWidth={4.5} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
export const IcDo = ({mau = DO}: {mau?: string}) => (
  <g fill="none" strokeLinecap="round">
    <path d="M -34 -22 L 34 -22 M -34 -22 V -12 M 34 -22 V -12 M -17 -22 V -14 M 0 -22 V -10 M 17 -22 V -14" stroke={NAVY} strokeWidth={5} />
    <path d="M -34 8 Q -17 -6 0 8 T 34 8" stroke={mau} strokeWidth={6} />
    <path d="M -34 28 Q -17 14 0 28 T 34 28" stroke={mau} strokeWidth={6} opacity={0.55} />
  </g>
);

/* ---------- vật nhỏ khác ---------- */
/** Chiếc ghế (nhìn trước, có lưng), gốc ở sàn giữa chân ghế; mặt ghế cao 90 */
export const GheDon = ({mau = '#b9834f', dem = '#d98c6c', s = 1}: {mau?: string; dem?: string; s?: number}) => (
  <g transform={`scale(${s})`}>
    <Bong x={0} y={6} rx={70} ry={10} />
    <rect x={-50} y={-190} width={100} height={110} rx={14} fill={mau} />
    <rect x={-40} y={-182} width={80} height={92} rx={10} fill={dem} />
    <rect x={-56} y={-94} width={112} height={22} rx={8} fill={mau} />
    <rect x={-52} y={-86} width={104} height={14} rx={7} fill={dem} />
    <rect x={-50} y={-76} width={12} height={76} rx={4} fill={mau} />
    <rect x={38} y={-76} width={12} height={76} rx={4} fill={mau} />
  </g>
);

/** Bàn làm việc nhìn trước: gốc ở sàn giữa bàn; mặt bàn cao `cao` (mặc định 230); rộng `rong` */
export const BanLamViec = ({rong = 520, cao = 230, mau = '#c99560'}: {rong?: number; cao?: number; mau?: string}) => (
  <g>
    <Bong x={0} y={8} rx={rong * 0.58} ry={16} />
    <rect x={-rong / 2 + 14} y={-cao + 24} width={16} height={cao - 24} fill="#a97544" />
    <rect x={rong / 2 - 30} y={-cao + 24} width={16} height={cao - 24} fill="#a97544" />
    <rect x={-rong / 2 + 30} y={-cao + 24} width={rong - 60} height={60} fill="#b6824e" />
    <rect x={-rong / 2} y={-cao} width={rong} height={28} rx={8} fill={mau} />
    <rect x={-rong / 2} y={-cao} width={rong} height={8} rx={4} fill="#fff" opacity={0.25} />
  </g>
);

/** Bảng kẹp hồ sơ (clipboard) nhỏ để trên bàn */
export const BangKep = ({w = 120, h = 150, xoay = 0}: {w?: number; h?: number; xoay?: number}) => (
  <g transform={`rotate(${xoay})`}>
    <rect x={4} y={8} width={w} height={h} rx={10} fill="#3a2614" opacity={0.15} />
    <rect width={w} height={h} rx={10} fill="#a97544" />
    <rect x={10} y={14} width={w - 20} height={h - 24} rx={5} fill="#fffdf8" />
    <rect x={w / 2 - 20} y={-6} width={40} height={20} rx={6} fill="#8a8f98" />
    {[34, 54, 74, 94].map((y) => (
      <rect key={y} x={22} y={y} width={w - 44 - (y % 3) * 8} height={6} rx={3} fill="#d7c7a8" />
    ))}
  </g>
);

/** Vòng thước dây quanh bụng (nhìn trước) tại (0,0), rộng r */
export const ThuocDay = ({r = 92}: {r?: number}) => (
  <g>
    <path d={`M ${-r} -6 Q 0 ${16} ${r} -6`} fill="none" stroke="#e8a53a" strokeWidth={14} strokeLinecap="round" />
    <path d={`M ${-r} -6 Q 0 ${16} ${r} -6`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray="2 16" opacity={0.75} />
    <path d={`M ${r - 8} -4 q 30 6 36 34`} fill="none" stroke="#e8a53a" strokeWidth={14} strokeLinecap="round" />
  </g>
);

export {DA_NGUOI, DA_TOI};
