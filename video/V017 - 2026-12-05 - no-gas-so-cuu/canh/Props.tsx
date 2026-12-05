/* Các vật vẽ bằng SVG cho V017: bình gas, van, khói gas, công tắc, ngọn lửa, điện thoại, cửa sổ, bàn tay hình học, vòi nước, gạc, ống dây, chai xịt.
   Gốc toạ độ cục bộ nằm ở tâm vật; không có người bị nạn, không có vết thương, không có lửa nổ. */
import type {ReactNode} from 'react';
import {FONT, NAVY} from '../../src/common/overlays';

export const RED = '#E4573D';
export const GREEN = '#2FA37F';
export const YELLOW = '#FFC93C';
const SW = 6;
const stroke = {stroke: NAVY, strokeWidth: SW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/* ---------- nhãn gắn vào hình ---------- */
export const Chip = ({text, size = 30, fill = '#fff', color = NAVY, w}: {text: string; size?: number; fill?: string; color?: string; w?: number}) => {
  const width = w ?? text.length * size * 0.58 + 48;
  return (
    <g>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.9} rx={size * 0.95} fill={fill} stroke={NAVY} strokeWidth={5} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={color}>
        {text}
      </text>
    </g>
  );
};

/** Biển cấm: vòng đỏ, gạch chéo, hình bên trong */
export const No = ({r = 82, children}: {r?: number; children: ReactNode}) => {
  const q = (r - 8) * 0.707;
  return (
    <g>
      <circle r={r} fill="#fff" stroke={NAVY} strokeWidth={SW} />
      <g>{children}</g>
      <circle r={r - 8} fill="none" stroke={RED} strokeWidth={14} />
      <path d={`M ${-q} ${-q} L ${q} ${q}`} stroke={RED} strokeWidth={14} strokeLinecap="round" />
    </g>
  );
};

/** Dấu tích xanh trong vòng tròn */
export const Tick = ({r = 30}: {r?: number}) => (
  <g>
    <circle r={r} fill={GREEN} stroke={NAVY} strokeWidth={5} />
    <path d={`M ${-r * 0.42} ${r * 0.02} L ${-r * 0.1} ${r * 0.36} L ${r * 0.46} ${-r * 0.34}`} fill="none" stroke="#fff" strokeWidth={r * 0.26} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* ---------- ngọn lửa, công tắc, điện thoại ---------- */
export const Flame = ({k = 1, t = 0}: {k?: number; t?: number}) => {
  const w = 1 + 0.06 * Math.sin(t * 9);
  return (
    <g transform={`scale(${k * w} ${k * (1 + 0.05 * Math.sin(t * 7 + 1))})`}>
      <path d="M 0 -48 C 14 -26 34 -14 34 10 C 34 30 18 44 0 44 C -18 44 -34 30 -34 10 C -34 -4 -26 -14 -18 -24 C -16 -10 -10 -4 -4 -2 C -8 -22 -4 -36 0 -48 Z" fill="#FF8A3D" {...stroke} />
      <path d="M 0 -6 C 8 6 18 12 18 24 C 18 34 10 40 0 40 C -10 40 -18 34 -18 24 C -18 14 -8 8 0 -6 Z" fill={YELLOW} stroke="none" />
    </g>
  );
};

export const SwitchPlate = () => (
  <g>
    <rect x={-44} y={-58} width={88} height={116} rx={16} fill="#EEF3F8" {...stroke} />
    <rect x={-20} y={-34} width={40} height={68} rx={10} fill="#C9D3DD" {...stroke} />
    <rect x={-20} y={-34} width={40} height={32} rx={10} fill="#fff" {...stroke} />
    <circle cx={0} cy={-52} r={0} fill="none" />
  </g>
);

export const Phone = () => (
  <g>
    <rect x={-30} y={-58} width={60} height={116} rx={14} fill="#2B3A55" {...stroke} />
    <rect x={-22} y={-44} width={44} height={74} rx={6} fill="#9BD0F2" stroke="none" />
    <circle cx={0} cy={44} r={5} fill="#EEF3F8" stroke="none" />
  </g>
);

export const Ice = () => (
  <g>
    <rect x={-38} y={-34} width={76} height={68} rx={12} fill="#CFEFFF" {...stroke} transform="rotate(-8)" />
    <path d="M -22 -14 L -4 -22 M -22 6 L 10 -4" stroke="#fff" strokeWidth={6} strokeLinecap="round" transform="rotate(-8)" />
  </g>
);

export const Tube = () => (
  <g transform="rotate(-18)">
    <path d="M -20 -48 H 20 L 24 30 H -24 Z" fill="#fff" {...stroke} />
    <rect x={-24} y={30} width={48} height={22} rx={4} fill="#3FB7A8" {...stroke} />
    <rect x={-12} y={-64} width={24} height={16} rx={4} fill="#3FB7A8" {...stroke} />
    <path d="M -14 -18 H 14 M -14 0 H 14" stroke="#3FB7A8" strokeWidth={7} strokeLinecap="round" />
  </g>
);

export const Butter = () => (
  <g>
    <path d="M -46 -8 L -26 -34 H 46 V 22 H -46 Z" fill="#FFE27A" {...stroke} />
    <path d="M -46 -8 H 46 M 46 -34 V 22" fill="none" {...stroke} />
    <path d="M -46 -8 L -26 -34" fill="none" {...stroke} />
    <rect x={-46} y={-8} width={92} height={30} fill="#FFD24D" stroke="none" />
    <rect x={-46} y={-8} width={92} height={30} fill="none" {...stroke} />
  </g>
);

export const Jar = () => (
  <g>
    <rect x={-38} y={-22} width={76} height={62} rx={16} fill="#F7C7D9" {...stroke} />
    <rect x={-42} y={-44} width={84} height={26} rx={8} fill="#fff" {...stroke} />
    <path d="M -18 6 H 18" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const Needle = () => (
  <g transform="rotate(35)">
    <path d="M 0 -52 L 5 20 H -5 Z" fill="#C9D3DD" {...stroke} />
    <rect x={-9} y={20} width={18} height={30} rx={6} fill={RED} {...stroke} />
  </g>
);

/* ---------- bình gas và khói gas ---------- */
export const Cylinder = ({t, valve = 0}: {t: number; valve?: number}) => (
  <g>
    <ellipse cx={0} cy={210} rx={124} ry={20} fill="#0B2540" opacity={0.28} />
    <rect x={-100} y={-120} width={200} height={322} rx={66} fill="url(#g17-cyl)" {...stroke} />
    <rect x={-72} y={-94} width={24} height={250} rx={12} fill="#fff" opacity={0.3} />
    <rect x={-100} y={20} width={200} height={72} fill="#FFF3D6" {...stroke} />
    <text x={0} y={74} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={NAVY}>
      GAS
    </text>
    <rect x={-86} y={186} width={172} height={24} rx={8} fill="#8A2E1D" {...stroke} />
    <rect x={-34} y={-152} width={68} height={42} rx={10} fill="#9AA7B5" {...stroke} />
    <rect x={-12} y={-196} width={24} height={48} rx={4} fill="#C9D3DD" {...stroke} />
    <rect x={12} y={-172} width={54} height={24} rx={8} fill="#9AA7B5" {...stroke} />
    <g transform={`translate(0 -204) rotate(${valve * 180})`}>
      <circle r={36} fill={valve > 0.5 ? '#9FD9C2' : YELLOW} {...stroke} />
      <path d="M -36 0 H 36 M 0 -36 V 36" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

/** Khói gas nhạt bốc lên từ (x, y); amount 0..1 */
export const Wisps = ({t, amount, x = 0, y = -200}: {t: number; amount: number; x?: number; y?: number}) => {
  if (amount < 0.02) return null;
  return (
    <g>
      {Array.from({length: 9}, (_, i) => {
        const ph = (t * 0.32 + i / 9) % 1;
        const cx = x + 34 * Math.sin(ph * 5 + i * 1.7) + (i % 2 ? 22 : -22) * ph;
        const cy = y - ph * 250;
        return <circle key={i} cx={cx} cy={cy} r={12 + ph * 46} fill="#F4FAFF" stroke="#7FB0D4" strokeWidth={3} opacity={(1 - ph) * 0.75 * amount} />;
      })}
    </g>
  );
};

/* ---------- cửa sổ: open 0..1 ---------- */
export const Window = ({open}: {open: number}) => {
  const gap = 150 * open;
  return (
    <g>
      <rect x={-150} y={-196} width={300} height={392} rx={18} fill="#BFE3F7" {...stroke} />
      <rect x={-136} y={-182} width={272} height={364} rx={8} fill="url(#g17-sky-in)" stroke="none" />
      <g>
        <rect x={-136} y={-182} width={136 - gap * 0.5} height={364} rx={6} fill="#CFEAFB" opacity={0.78} {...stroke} />
        <rect x={gap * 0.5} y={-182} width={136 - gap * 0.5} height={364} rx={6} fill="#CFEAFB" opacity={0.78} {...stroke} />
        <path d={`M ${-136 + (136 - gap * 0.5) / 2} -182 V 182 M ${gap * 0.5 + (136 - gap * 0.5) / 2} -182 V 182`} stroke="#fff" strokeWidth={5} opacity={0.5} />
      </g>
      <path d="M -150 -2 H 150" stroke={NAVY} strokeWidth={5} opacity={0.35} />
    </g>
  );
};

/** Vệt gió thoát ra: xuôi theo chiều dài path đã dựng sẵn */
export const Wind = ({t, amount, y = 0}: {t: number; amount: number; y?: number}) => {
  if (amount < 0.02) return null;
  return (
    <g opacity={amount} fill="none" stroke="#3E7FB0" strokeWidth={8} strokeLinecap="round">
      {[-90, 0, 90].map((dy, i) => (
        <path key={i} d={`M -60 ${y + dy} q 40 -22 80 0 t 80 0`} strokeDasharray="60 40" strokeDashoffset={-((t * 160 + i * 40) % 100)} />
      ))}
    </g>
  );
};

/* ---------- bàn tay hình học (không vẽ vết thương) ---------- */
export const Hand = ({children, sleeve = true}: {children?: ReactNode; sleeve?: boolean}) => (
  <g>
    {sleeve && <rect x={-88} y={150} width={176} height={48} rx={20} fill="#6FA3C7" {...stroke} />}
    {[
      {x: -66, h: 116, w: 36},
      {x: -26, h: 140, w: 38},
      {x: 14, h: 128, w: 38},
      {x: 52, h: 100, w: 34},
    ].map((f, i) => (
      <rect key={i} x={f.x} y={30 - f.h} width={f.w} height={f.h + 40} rx={f.w / 2} fill="#F4CDA8" {...stroke} />
    ))}
    <rect x={-92} y={40} width={34} height={96} rx={17} fill="#F4CDA8" {...stroke} transform="rotate(26 -75 90)" />
    <rect x={-80} y={14} width={168} height={152} rx={56} fill="#F4CDA8" {...stroke} />
    <path d="M -50 -2 Q -48 12 -44 24 M -10 -6 Q -8 10 -6 24 M 30 -4 Q 32 10 34 24" stroke="#D9A982" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
    {children}
  </g>
);

export const RingJewel = () => (
  <g>
    <ellipse cx={-7} cy={-6} rx={25} ry={10} fill="none" stroke={NAVY} strokeWidth={14} />
    <ellipse cx={-7} cy={-6} rx={25} ry={10} fill="none" stroke={YELLOW} strokeWidth={7} />
  </g>
);

export const WatchJewel = () => (
  <g>
    <rect x={-86} y={134} width={172} height={30} rx={8} fill="#2B3A55" {...stroke} />
    <rect x={-42} y={118} width={84} height={62} rx={16} fill="#EEF3F8" {...stroke} />
    <path d="M 0 132 V 150 L 14 158" fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const Cloth = ({w = 120, h = 86}: {w?: number; h?: number}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#E9DDF8" {...stroke} />
    {[-1, 0, 1].map((i) => (
      <path key={i} d={`M ${-w / 2} ${i * 24} H ${w / 2} M ${i * 34} ${-h / 2} V ${h / 2}`} stroke="#9B7FD1" strokeWidth={5} opacity={0.7} />
    ))}
  </g>
);

/* ---------- vòi nước ---------- */
export const Tap = ({t, on}: {t: number; on: number}) => (
  <g>
    <rect x={-60} y={-280} width={240} height={44} rx={20} fill="#C9D3DD" {...stroke} />
    <rect x={-60} y={-252} width={44} height={56} rx={14} fill="#9AA7B5" {...stroke} />
    <rect x={84} y={-320} width={22} height={44} rx={6} fill="#9AA7B5" {...stroke} />
    <rect x={56} y={-340} width={78} height={26} rx={13} fill={RED} {...stroke} />
    {on > 0.02 && (
      <g opacity={on}>
        {[-20, 10, 40].map((dx, i) => (
          <path key={i} d={`M ${-38 + dx * 0.4} -196 V -70`} stroke="#8CD0FF" strokeWidth={9} strokeLinecap="round" strokeDasharray="34 22" strokeDashoffset={-((t * 330 + i * 30) % 56)} />
        ))}
      </g>
    )}
  </g>
);

/** Giọt nước chảy xuống hai bên bàn tay */
export const Runoff = ({t, on}: {t: number; on: number}) => {
  if (on < 0.02) return null;
  return (
    <g opacity={on * 0.9}>
      {Array.from({length: 8}, (_, i) => {
        const ph = (t * 0.9 + i / 8) % 1;
        const side = i % 2 ? 1 : -1;
        return <circle key={i} cx={side * (112 + (i % 3) * 14)} cy={30 + ph * 250} r={7 - ph * 3} fill="#8CD0FF" stroke="#fff" strokeWidth={2} opacity={1 - ph * 0.7} />;
      })}
    </g>
  );
};

/** Vòng đồng hồ 20 phút: p 0..1 là phần đã đi */
export const TimerRing = ({p, r = 84}: {p: number; r?: number}) => {
  const c = 2 * Math.PI * r;
  return (
    <g>
      <circle r={r + 12} fill="#fff" stroke={NAVY} strokeWidth={SW} />
      <circle r={r - 4} fill="none" stroke="#D9E6F2" strokeWidth={16} />
      <circle r={r - 4} fill="none" stroke="#3E9BE8" strokeWidth={16} strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90)" />
      <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill={NAVY}>
        20
      </text>
      <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={NAVY}>
        phút
      </text>
    </g>
  );
};

/** Gạc phủ nhẹ lên tay */
export const Gauze = ({p}: {p: number}) => (
  <g opacity={p} transform={`translate(0 ${(1 - p) * -30})`}>
    <rect x={-92} y={-52} width={184} height={236} rx={44} fill="#fff" opacity={0.82} stroke={NAVY} strokeWidth={5} strokeDasharray="14 10" />
    <path d="M -80 -20 L 80 40 M -80 30 L 80 90 M -80 80 L 80 140 M -80 130 L 80 190" stroke="#CFE0EE" strokeWidth={6} opacity={0.9} />
  </g>
);

/* ---------- bếp, ống dây, chai xịt ---------- */
export const Burner = ({t, flame}: {t: number; flame: number}) => (
  <g>
    <rect x={-120} y={20} width={240} height={26} rx={10} fill="#C9D3DD" {...stroke} />
    <ellipse cx={0} cy={14} rx={64} ry={14} fill="#4B5A73" {...stroke} />
    {flame > 0.02 && (
      <g transform={`translate(0 -22) scale(${0.62 * flame})`} opacity={Math.min(1, flame * 1.4)}>
        <Flame t={t} />
      </g>
    )}
  </g>
);

export const HosePath = ({d, bulge}: {d: string; bulge?: {x: number; y: number}}) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke={NAVY} strokeWidth={26} />
    <path d={d} stroke="#4B5A73" strokeWidth={15} />
    <path d={d} stroke="#8CA0B8" strokeWidth={4} strokeDasharray="2 18" />
    {bulge && (
      <g transform={`translate(${bulge.x} ${bulge.y})`}>
        <circle r={26} fill="#4B5A73" {...stroke} />
        <path d="M -12 -14 L 4 -2 L -6 8 L 12 18" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )}
  </g>
);

export const SprayBottle = () => (
  <g>
    <rect x={-34} y={-30} width={68} height={110} rx={20} fill="#BFE3F7" {...stroke} />
    <rect x={-34} y={10} width={68} height={70} rx={20} fill="#6EC5FF" opacity={0.6} stroke="none" />
    <rect x={-18} y={-52} width={36} height={26} rx={6} fill="#C9D3DD" {...stroke} />
    <path d="M -18 -66 H -62 V -48 H -18 Z" fill={RED} {...stroke} />
  </g>
);

/** Hạt bọt xà phòng nổi lên quanh (x, y); amount 0..1 */
export const Bubbles = ({t, amount, x, y}: {t: number; amount: number; x: number; y: number}) => {
  if (amount < 0.02) return null;
  return (
    <g>
      {Array.from({length: 7}, (_, i) => {
        const ph = (t * 0.5 + i / 7) % 1;
        const r = (13 + (i % 3) * 8) * (0.5 + 0.5 * amount);
        return <circle key={i} cx={x + (i - 3) * 16 + 6 * Math.sin(t * 3 + i)} cy={y - 8 - ph * 80 - (i % 2) * 8} r={r} fill="#fff" fillOpacity={0.8} stroke="#2F6E9C" strokeWidth={3.5} opacity={amount * (1 - ph * 0.5)} />;
      })}
    </g>
  );
};

/* ---------- biểu tượng lưu, gửi ---------- */
export const Bookmark = () => (
  <path d="M -44 -62 H 44 V 62 L 0 30 L -44 62 Z" fill={YELLOW} {...stroke} />
);
export const ShareIcon = () => (
  <g>
    <circle cx={-34} cy={0} r={18} fill="#fff" {...stroke} />
    <circle cx={34} cy={-38} r={18} fill="#fff" {...stroke} />
    <circle cx={34} cy={38} r={18} fill="#fff" {...stroke} />
    <path d="M -20 -8 L 20 -32 M -20 8 L 20 32" stroke={NAVY} strokeWidth={SW} strokeLinecap="round" />
  </g>
);
