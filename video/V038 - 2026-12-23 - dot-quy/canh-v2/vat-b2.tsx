/* Vật vẽ riêng của khe B (Chương 2 BE-FAST), bản giàu chi tiết: đồ đạc trong phòng (ghế, bàn, sofa, chậu cây), đồng hồ báo thức, đồng hồ cát,
   điện thoại cầm tay và sóng gọi, mắt, cảnh nhìn qua cửa sổ tròn (rõ → mờ → nhìn đôi → tối), bong bóng thoại, hàng 100 hình người, ống kính mặt.
   Người, đầu và phòng lấy từ ve-giau.tsx. Mọi vật vẽ quanh gốc (0, 0). Không dùng ngẫu nhiên thật. */
import type {ReactNode} from 'react';
import {CAM, DO, FONT, KEM, NAVY, XANH_LA, hien} from './ve-chung';
import {Bong, ngau} from './ve-giau';

/** Giải bài toán hai đoạn tay (xem viTriTay trong ve-giau): trả [góc vai, góc khuỷu] để bàn tay chạm (x, y) cục bộ của NguoiDung (s = 1, đứng) */
export const tayDen = (side: -1 | 1, x: number, y: number): [number, number] => {
  const L1 = 102;
  const L2 = 96;
  const u = side * (x - side * 58);
  const v = y + 382;
  const d = Math.min(Math.hypot(u, v), L1 + L2 - 1);
  const thetaT = Math.atan2(u, v);
  const alpha = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const a = thetaT - alpha;
  const eu = L1 * Math.sin(a);
  const ev = L1 * Math.cos(a);
  const f = Math.atan2(u - eu, v - ev);
  const n360 = (v: number) => ((v % 360) + 360) % 360;
  return [n360((a * 180) / Math.PI), n360(((f - a) * 180) / Math.PI)];
};

/* ---------- lớp sáng đáy khung ---------- */
/** Dải kem mờ dần ở đáy (y 900 → 1080): phụ đề luôn đọc được trên nền sáng */
export const LopSangDay = () => (
  <g>
    <defs>
      <linearGradient id="vb-ke" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={KEM} stopOpacity={0} />
        <stop offset="0.55" stopColor={KEM} stopOpacity={0.8} />
        <stop offset="1" stopColor={KEM} stopOpacity={0.95} />
      </linearGradient>
    </defs>
    <rect x={0} y={890} width={1920} height={190} fill="url(#vb-ke)" />
  </g>
);

/* ---------- đồ đạc ---------- */
/** Ghế gỗ nhìn từ trước, gốc ở giữa chân ghế */
export const Ghe = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <Bong x={0} y={6} rx={120} ry={16} />
    <rect x={-78} y={-430} width={20} height={430} rx={8} fill="#94643a" />
    <rect x={58} y={-430} width={20} height={430} rx={8} fill="#94643a" />
    <rect x={-84} y={-440} width={168} height={34} rx={14} fill="#a8733f" />
    <rect x={-80} y={-436} width={160} height={8} rx={4} fill="#fff" opacity={0.2} />
    <rect x={-70} y={-340} width={140} height={16} rx={6} fill="#a8733f" />
    <rect x={-70} y={-290} width={140} height={14} rx={6} fill="#a8733f" />
    <rect x={-90} y={-190} width={180} height={26} rx={10} fill="#b17a45" />
    <rect x={-90} y={-190} width={180} height={7} rx={3} fill="#fff" opacity={0.2} />
  </g>
);

/** Bàn nhỏ, gốc giữa chân bàn; `children` đặt trên mặt bàn (y = -250) */
export const BanBen = ({s = 1, rong = 170, cao = 250, children}: {s?: number; rong?: number; cao?: number; children?: ReactNode}) => (
  <g transform={`scale(${s})`}>
    <Bong x={0} y={6} rx={rong * 0.75} ry={14} />
    <rect x={-rong / 2} y={-cao} width={rong} height={22} rx={8} fill="#b17a45" />
    <rect x={-rong / 2} y={-cao} width={rong} height={7} rx={3} fill="#fff" opacity={0.22} />
    <rect x={-rong / 2 + 14} y={-cao + 22} width={14} height={cao - 22} fill="#94643a" />
    <rect x={rong / 2 - 28} y={-cao + 22} width={14} height={cao - 22} fill="#94643a" />
    <rect x={-rong / 2 + 14} y={-cao * 0.45} width={rong - 28} height={11} fill="#a8733f" />
    <g transform={`translate(0 ${-cao})`}>{children}</g>
  </g>
);

/** Bình hoa nhỏ (đặt trên bàn, gốc ở đáy bình) */
export const BinhHoa = ({t = 0}: {t?: number}) => (
  <g>
    <path d="M -22 0 C -34 -30, -22 -58, -12 -68 L 12 -68 C 22 -58, 34 -30, 22 0 Z" fill="#8fb3d9" />
    <path d="M -22 0 C -34 -30, -22 -58, -12 -68 L -4 -68 C -14 -50, -18 -26, -12 0 Z" fill="#fff" opacity={0.25} />
    {[-16, 0, 16].map((g, i) => (
      <g key={i}>
        <path d={`M 0 -66 Q ${g * 1.4} -100 ${g * 2.2 + 3 * Math.sin(t * 1.1 + i)} -130`} stroke="#5f9a5a" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={g * 2.2 + 3 * Math.sin(t * 1.1 + i)} cy={-134} r={14} fill={['#f08a7a', '#f6c86a', '#e9a3c4'][i]} />
        <circle cx={g * 2.2 + 3 * Math.sin(t * 1.1 + i)} cy={-134} r={5} fill="#fff6dc" />
      </g>
    ))}
  </g>
);

/** Chậu cây lá lớn đứng sàn, gốc ở đáy chậu */
export const ChauCay = ({t = 0, s = 1}: {t?: number; s?: number}) => (
  <g transform={`scale(${s})`}>
    <Bong x={0} y={10} rx={78} ry={13} />
    <path d="M -42 -76 L 42 -76 L 32 6 L -32 6 Z" fill="#c4704f" />
    <rect x={-48} y={-86} width={96} height={16} rx={6} fill="#d98463" />
    {[-44, -22, 0, 22, 44].map((g, i) => (
      <path key={i} d={`M 0 -86 Q ${g * 1.2} ${-170 - 26 * ngau(i)} ${g * 2.4 + 5 * Math.sin(t * 0.9 + i)} ${-210 - 36 * ngau(i + 2)}`} stroke="#5f9a5a" strokeWidth={10} fill="none" strokeLinecap="round" />
    ))}
    {[-44, -22, 0, 22, 44].map((g, i) => (
      <ellipse key={`l${i}`} cx={g * 2.4 + 5 * Math.sin(t * 0.9 + i)} cy={-214 - 36 * ngau(i + 2)} rx={32} ry={15} fill={i % 2 ? '#7fb36f' : '#6aa35f'} transform={`rotate(${g} ${g * 2.4} ${-214 - 36 * ngau(i + 2)})`} />
    ))}
  </g>
);

/** Sofa nhìn từ trước, gốc ở mép trái chân sofa */
export const Sofa = ({w = 640}: {w?: number}) => (
  <g>
    <Bong x={w / 2} y={8} rx={w * 0.56} ry={20} />
    <rect x={14} y={-310} width={w - 28} height={230} rx={50} fill="#b9785a" />
    <rect x={30} y={-300} width={w - 60} height={22} rx={11} fill="#fff" opacity={0.16} />
    {[0, 1].map((i) => (
      <rect key={i} x={50 + i * ((w - 100) / 2)} y={-270} width={(w - 100) / 2 - 10} height={150} rx={30} fill="#c78565" />
    ))}
    <rect x={-22} y={-200} width={92} height={196} rx={38} fill="#cf8e6c" />
    <rect x={w - 70} y={-200} width={92} height={196} rx={38} fill="#cf8e6c" />
    <rect x={-22} y={-200} width={92} height={22} rx={11} fill="#fff" opacity={0.18} />
    <rect x={w - 70} y={-200} width={92} height={22} rx={11} fill="#fff" opacity={0.18} />
    {[0, 1].map((i) => (
      <rect key={`s${i}`} x={64 + i * ((w - 128) / 2)} y={-132} width={(w - 128) / 2 - 8} height={100} rx={26} fill="#d79a76" />
    ))}
    <path d={`M 80 -100 H ${w - 80}`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />
    <rect x={10} y={-10} width={26} height={14} rx={5} fill="#6b4a33" />
    <rect x={w - 36} y={-10} width={26} height={14} rx={5} fill="#6b4a33" />
  </g>
);

/* ---------- điện thoại và sóng gọi ---------- */
/** Điện thoại cầm tay nhỏ (gốc ở tâm), xoay `goc` độ */
export const DienThoaiCam = ({goc = 0, s = 1}: {goc?: number; s?: number}) => (
  <g transform={`rotate(${goc}) scale(${s})`}>
    <rect x={-22} y={-42} width={44} height={84} rx={10} fill="#1d3557" stroke="#0f1d33" strokeWidth={3} />
    <rect x={-17} y={-35} width={34} height={64} rx={6} fill="#2e5b8e" />
    <rect x={-15} y={-33} width={12} height={60} rx={5} fill="#fff" opacity={0.12} />
    <circle cx={0} cy={36} r={3} fill="#6f8fb5" />
  </g>
);

/** Sóng gọi lan ra từ gốc: các cung tròn mờ dần */
export const SongGoi = ({t, at, r = 60, mau = XANH_LA, so = 3, nua = 0}: {t: number; at: number; r?: number; mau?: string; so?: number; nua?: number}) => {
  const p = hien(t, at, 0.3);
  if (p <= 0) return null;
  return (
    <g opacity={p}>
      {Array.from({length: so}, (_, j) => {
        const ph = ((((t - at) * 0.9 + j / so) % 1) + 1) % 1;
        const rr = r + 90 * ph;
        return nua ? (
          <path key={j} d={`M ${-rr * 0.7} ${-rr * 0.7} A ${rr} ${rr} 0 0 1 ${rr * 0.7} ${-rr * 0.7}`} fill="none" stroke={mau} strokeWidth={9} strokeLinecap="round" opacity={0.65 * (1 - ph)} />
        ) : (
          <circle key={j} r={rr} fill="none" stroke={mau} strokeWidth={9} opacity={0.5 * (1 - ph)} />
        );
      })}
    </g>
  );
};

/** Huy hiệu "115": viên thuốc xanh có biểu tượng ống nghe và số lớn (tâm ở gốc) */
export const HuyHieuGoi = ({so, t, at}: {so: string; t: number; at: number}) => {
  const rung = 1 + 0.03 * Math.sin((t - at) * 14);
  return (
    <g transform={`scale(${rung})`}>
      <rect x={-150} y={-56} width={300} height={112} rx={56} fill="#000" opacity={0.1} transform="translate(0 8)" />
      <rect x={-150} y={-56} width={300} height={112} rx={56} fill={XANH_LA} stroke="#fff" strokeWidth={6} />
      <circle cx={-92} cy={0} r={38} fill="#fff" />
      <path d="M -108 -14 C -108 -6, -98 6, -86 14 L -78 6 L -86 -4 L -82 -10 L -92 -20 Z" fill={XANH_LA} stroke={XANH_LA} strokeWidth={5} strokeLinejoin="round" />
      <text x={32} y={4} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#fff">
        {so}
      </text>
    </g>
  );
};

/* ---------- đồng hồ báo thức ---------- */
/** Đồng hồ báo thức có bóng, chuông, búa, chân; kim chạy từ `at`; rung + vạch tiếng chuông khi `rung` > 0 */
export const DongHoBaoThuc = ({t, at, rung = 0, r = 200}: {t: number; at: number; rung?: number; r?: number}) => {
  const lac = rung * 2.4 * Math.sin(t * 36);
  const phut = (t - at) * 210;
  const gio = (t - at) * 17.5 + 40;
  return (
    <g transform={`rotate(${lac})`}>
      <circle cx={-r * 0.66} cy={-r * 0.82} r={r * 0.26} fill="#e0623d" stroke={NAVY} strokeWidth={r * 0.05} />
      <circle cx={r * 0.66} cy={-r * 0.82} r={r * 0.26} fill="#e0623d" stroke={NAVY} strokeWidth={r * 0.05} />
      <path d={`M ${-r * 0.8} ${-r * 0.98} Q ${-r * 0.66} ${-r * 1.04} ${-r * 0.52} ${-r * 0.96}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={r * 0.04} fill="none" strokeLinecap="round" />
      <path d={`M ${-r * 0.5} ${r * 0.88} L ${-r * 0.7} ${r * 1.12} M ${r * 0.5} ${r * 0.88} L ${r * 0.7} ${r * 1.12}`} stroke={NAVY} strokeWidth={r * 0.1} strokeLinecap="round" />
      <path d={`M ${-r * 0.2} ${-r * 1.08} H ${r * 0.2}`} stroke={NAVY} strokeWidth={r * 0.08} strokeLinecap="round" />
      <circle r={r} fill="#fff6e6" stroke={NAVY} strokeWidth={r * 0.08} />
      <circle r={r * 0.92} fill="none" stroke="#e6d4b2" strokeWidth={r * 0.03} />
      <circle r={r * 0.86} fill="none" stroke="#f0e2c8" strokeWidth={r * 0.04} />
      <path d={`M ${-r * 0.7} ${-r * 0.5} A ${r * 0.86} ${r * 0.86} 0 0 1 ${r * 0.3} ${-r * 0.8}`} stroke="#fff" strokeOpacity={0.85} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
      {Array.from({length: 12}, (_, j) => (
        <path key={j} d={`M 0 ${-r * 0.74} V ${-r * (j % 3 === 0 ? 0.62 : 0.68)}`} stroke={NAVY} strokeWidth={r * (j % 3 === 0 ? 0.05 : 0.03)} strokeLinecap="round" transform={`rotate(${j * 30})`} />
      ))}
      <path d={`M 0 0 V ${-r * 0.44}`} stroke={NAVY} strokeWidth={r * 0.085} strokeLinecap="round" transform={`rotate(${gio})`} />
      <path d={`M 0 0 V ${-r * 0.66}`} stroke={DO} strokeWidth={r * 0.055} strokeLinecap="round" transform={`rotate(${phut})`} />
      <circle r={r * 0.07} fill={NAVY} />
      {rung > 0 && (
        <g stroke={CAM} strokeWidth={r * 0.04} strokeLinecap="round" fill="none" opacity={rung * (0.55 + 0.45 * Math.sin(t * 24))}>
          <path d={`M ${-r * 1.18} ${-r * 0.9} Q ${-r * 1.34} ${-r * 0.7} ${-r * 1.28} ${-r * 0.48}`} />
          <path d={`M ${-r * 1.32} ${-r * 1.0} Q ${-r * 1.54} ${-r * 0.7} ${-r * 1.42} ${-r * 0.38}`} />
          <path d={`M ${r * 1.18} ${-r * 0.9} Q ${r * 1.34} ${-r * 0.7} ${r * 1.28} ${-r * 0.48}`} />
          <path d={`M ${r * 1.32} ${-r * 1.0} Q ${r * 1.54} ${-r * 0.7} ${r * 1.42} ${-r * 0.38}`} />
        </g>
      )}
    </g>
  );
};

/** Đồng hồ cát (tâm ở gốc, cao ~ 2h): cát dưới dâng chậm theo `t` */
export const DongHoCat = ({t, h = 100}: {t: number; h?: number}) => {
  const w = h * 0.62;
  const muc = 0.25 + 0.25 * (0.5 + 0.5 * Math.sin(t * 0.7));
  return (
    <g>
      <rect x={-w - 14} y={-h - 16} width={2 * w + 28} height={18} rx={8} fill="#8a6a4a" />
      <rect x={-w - 14} y={h - 2} width={2 * w + 28} height={18} rx={8} fill="#8a6a4a" />
      <path d={`M ${-w} ${-h} H ${w} C ${w} ${-h * 0.2}, ${6} ${-h * 0.1}, 6 0 C 6 ${h * 0.1}, ${w} ${h * 0.2}, ${w} ${h} H ${-w} C ${-w} ${h * 0.2}, -6 ${h * 0.1}, -6 0 C -6 ${-h * 0.1}, ${-w} ${-h * 0.2}, ${-w} ${-h} Z`} fill="#eaf4fa" stroke="#6f8fb5" strokeWidth={6} strokeLinejoin="round" />
      <path d={`M ${-w * 0.7} ${-h * (0.9 - muc * 0.3)} H ${w * 0.7} L 4 ${-h * 0.12} H -4 Z`} fill="#e9b45a" opacity={0.9} />
      <path d={`M ${-w * 0.8} ${h * 0.96} H ${w * 0.8} Q 0 ${h * (0.96 - muc * 1.2)} ${-w * 0.8} ${h * 0.96} Z`} fill="#e9b45a" />
      <path d={`M 0 ${-h * 0.1} V ${h * 0.5}`} stroke="#e9b45a" strokeWidth={4} />
      <path d={`M ${-w * 0.8} ${-h * 0.8} Q ${-w * 0.9} ${-h * 0.2} ${-w * 0.25} ${-h * 0.05}`} stroke="#fff" strokeOpacity={0.7} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---------- mắt và cảnh nhìn ---------- */
/** Mắt nhỏ minh hoạ (huy hiệu): hạnh nhân trắng, mống mắt màu, lông mi; rộng ±r */
export const IconMat = ({r = 70, mau = '#8a5bbf'}: {r?: number; mau?: string}) => (
  <g>
    {[-0.6, -0.3, 0, 0.3, 0.6].map((u, i) => (
      <path key={i} d={`M ${u * r} ${-r * 0.42 * (1 - u * u * 0.6)} l ${u * 10} ${-14}`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
    ))}
    <path d={`M ${-r} 0 Q 0 ${-r * 0.95} ${r} 0 Q 0 ${r * 0.95} ${-r} 0 Z`} fill="#fff" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
    <circle r={r * 0.42} fill={mau} />
    <circle r={r * 0.2} fill="#1d2a44" />
    <circle cx={-r * 0.14} cy={-r * 0.16} r={r * 0.1} fill="#fff" />
  </g>
);

/** Cảnh ngoài trời nhiều lớp, vẽ trong hộp -500..500 (r = 500 đơn vị): trời, nắng, mây, đồi, nhà, cây, hàng rào, đường, hoa, chim */
const CanhNgoai = ({t}: {t: number}) => (
  <g>
    <rect x={-500} y={-500} width={1000} height={1000} fill="url(#vg-troi-ngay)" />
    <circle cx={230} cy={-260} r={150} fill="url(#vg-hao-quang)" />
    <circle cx={230} cy={-260} r={62} fill="#f6c24a" />
    <g fill="#fff" opacity={0.95}>
      <ellipse cx={-200 + 14 * Math.sin(t * 0.2)} cy={-300} rx={110} ry={34} />
      <ellipse cx={-150 + 14 * Math.sin(t * 0.2)} cy={-336} rx={64} ry={36} />
      <ellipse cx={330} cy={-120} rx={80} ry={22} opacity={0.8} />
    </g>
    <path d="M -500 80 Q -300 -80 -80 50 Q 120 -40 500 60 V 500 H -500 Z" fill="#a7d09a" />
    <path d="M -500 160 Q -200 40 100 150 Q 300 80 500 140 V 500 H -500 Z" fill="#8cc08a" />
    <rect x={-310} y={20} width={220} height={170} fill="#f0c7a0" />
    <path d="M -340 24 L -200 -90 L -60 24 Z" fill="#c0563b" />
    <rect x={-160} y={-70} width={34} height={60} fill="#b9694d" />
    <rect x={-250} y={100} width={50} height={90} fill="#8a5a2b" />
    <rect x={-170} y={60} width={56} height={48} fill="#bfe0f2" stroke="#8a5a2b" strokeWidth={8} />
    <rect x={-300} y={60} width={40} height={48} fill="#bfe0f2" stroke="#8a5a2b" strokeWidth={8} />
    <rect x={150} y={60} width={26} height={190} fill="#8a5a2b" />
    <circle cx={163} cy={10} r={108} fill="#3d8b4f" />
    <circle cx={110} cy={50} r={66} fill="#4a9a5a" />
    <circle cx={222} cy={44} r={64} fill="#4a9a5a" />
    <circle cx={146} cy={-26} r={40} fill="#6fba7a" opacity={0.8} />
    <path d="M -500 230 H 500" stroke="#c9a679" strokeWidth={10} />
    {Array.from({length: 13}, (_, i) => (
      <rect key={i} x={-480 + i * 76} y={190} width={16} height={74} rx={4} fill="#fff8ec" />
    ))}
    <path d="M -90 500 Q -50 330 -60 270 L 60 270 Q 110 340 220 500 Z" fill="#e6d3b0" />
    {Array.from({length: 9}, (_, i) => (
      <g key={i}>
        <circle cx={-470 + i * 110} cy={330 + 22 * (i % 3)} r={14} fill={['#f08a7a', '#f6c86a', '#e9a3c4'][i % 3]} />
        <circle cx={-470 + i * 110} cy={330 + 22 * (i % 3)} r={5} fill="#fff6dc" />
      </g>
    ))}
    <path d={`M ${-30 + 20 * Math.sin(t * 0.5)} -180 q 14 -14 28 0 q 14 -14 28 0`} stroke="#3a4560" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

/** Cửa sổ tròn "thứ người đó nhìn thấy" (bán kính r): rõ → mờ → nhìn đôi → tối một nửa → tối cả khung */
export const CuaSoNhin = ({t, tMo, tDoi, tMat, tHai, r = 190}: {t: number; tMo: number; tDoi: number; tMat: number; tHai: number; r?: number}) => {
  const mo = hien(t, tMo, 0.6);
  const doi = hien(t, tDoi, 0.5);
  const roiDoi = hien(t, tMat, 0.4);
  const blur = 15 * mo * (1 - hien(t, tDoi, 0.4)) + 2.5 * hien(t, tDoi, 0.4) * (1 - roiDoi);
  const lech = 46 * doi * (1 - roiDoi);
  const toi1 = hien(t, tMat, 0.5);
  const toi2 = hien(t, tHai, 0.6);
  const k = r / 500;
  return (
    <g>
      <defs>
        <clipPath id="b2-cat-cua">
          <circle r={r} />
        </clipPath>
        <filter id="b2-mo-nhin" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <circle r={r + 22} fill="#000" opacity={0.08} cy={10} />
      <circle r={r + 16} fill="#fff" />
      <g clipPath="url(#b2-cat-cua)">
        <g filter="url(#b2-mo-nhin)">
          <g transform={`scale(${k})`} opacity={1 - 0.38 * doi * (1 - roiDoi)}>
            <CanhNgoai t={t} />
          </g>
          <g transform={`translate(${lech} ${lech * 0.25}) scale(${k})`} opacity={0.55 * doi * (1 - roiDoi)}>
            <CanhNgoai t={t} />
          </g>
        </g>
        <rect x={0} y={-r} width={r} height={2 * r} fill="#232938" opacity={0.94 * toi1} />
        <rect x={-r} y={-r} width={r} height={2 * r} fill="#232938" opacity={0.94 * toi2} />
        <path d={`M ${-r * 0.7} ${-r * 0.55} A ${r * 0.85} ${r * 0.85} 0 0 1 ${-r * 0.1} ${-r * 0.85}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
      <circle r={r + 8} fill="none" stroke={NAVY} strokeWidth={14} />
    </g>
  );
};

/** Chuỗi bong bóng nghĩ từ đầu người tới cửa sổ nhìn, từ (x1,y1) đến (x2,y2) */
export const VetNghi = ({x1, y1, x2, y2, op = 1}: {x1: number; y1: number; x2: number; y2: number; op?: number}) => (
  <g opacity={op}>
    {[0.14, 0.34, 0.56].map((u, i) => (
      <circle key={i} cx={x1 + (x2 - x1) * u} cy={y1 + (y2 - y1) * u - 16 * Math.sin(u * 3)} r={8 + 7 * i} fill="#fff" stroke="#c9b894" strokeWidth={4} />
    ))}
  </g>
);

/* ---------- bong bóng thoại ---------- */
/** Bong bóng thoại bo tròn, đuôi nhọn về `tip`, gốc đuôi ở cạnh `canh` ('d' dưới, 'p' phải, 't' trái) tại toạ độ `g` dọc cạnh */
export const BongThoai = ({x, y, w, h, tip, canh = 'd', g, vien = '#8aa0b8', children}: {x: number; y: number; w: number; h: number; tip: [number, number]; canh?: 'd' | 'p' | 't'; g?: number; vien?: string; children?: ReactNode}) => {
  const bx = canh === 'd' ? g ?? x + w * 0.35 : canh === 'p' ? x + w : x;
  const by = canh === 'd' ? y + h : g ?? y + h * 0.6;
  const tail =
    canh === 'd'
      ? `M ${bx - 22} ${by - 4} L ${tip[0]} ${tip[1]} L ${bx + 26} ${by - 4} Z`
      : `M ${bx + (canh === 'p' ? -4 : 4)} ${by - 22} L ${tip[0]} ${tip[1]} L ${bx + (canh === 'p' ? -4 : 4)} ${by + 24} Z`;
  return (
    <g>
      <rect x={x + 5} y={y + 10} width={w} height={h} rx={h / 2.6} fill="#3a2614" opacity={0.1} />
      <path d={tail} fill="#fff" stroke={vien} strokeWidth={8} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx={h / 2.6} fill="#fff" stroke={vien} strokeWidth={8} />
      {canh === 'd' ? <rect x={bx - 16} y={by - 10} width={38} height={14} fill="#fff" /> : <rect x={bx - (canh === 'p' ? 10 : 6)} y={by - 18} width={14} height={38} fill="#fff" />}
      {children}
    </g>
  );
};

/* ---------- hình người nhỏ ---------- */
/** Hình người nhỏ (đầu + thân) cho lưới 100 người; `sang` tô màu nhấn */
export const NguoiNho = ({x, y, mau = '#cfc3a8'}: {x: number; y: number; mau?: string}) => (
  <g transform={`translate(${x} ${y})`} fill={mau}>
    <circle cx={0} cy={-8} r={6.5} />
    <path d="M -9 16 L -8 0 Q 0 -3 8 0 L 9 16 Z" />
  </g>
);

/* ---------- sao chóng mặt ---------- */
/** Ngôi sao nhỏ năm cánh, tâm ở gốc */
export const Sao = ({r = 14, mau = '#f6c24a'}: {r?: number; mau?: string}) => {
  const pts = Array.from({length: 10}, (_, i) => {
    const rr = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={mau} stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />;
};
