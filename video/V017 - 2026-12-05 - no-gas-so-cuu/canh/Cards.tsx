/* Hai thẻ duy nhất của V017, cùng nằm ở dải y 500–1105 (lề phải 160), nguồn ghi ngay trên thẻ:
   Thẻ 1 (cảnh 8): khi nào bỏng cần đi cấp cứu ngay (NHS, BV Tâm Anh).
   Thẻ 2 (cảnh 9): dấu hiệu hít khói, khí nóng cần đi cấp cứu (Cleveland Clinic, Healthline). */
import type {ReactNode} from 'react';
import {spring} from 'remotion';
import {FONT, NAVY} from '../../src/common/overlays';
import {FPS, P} from '../../src/timeline';
import {T, smooth} from './Motion';
import {E} from './timeline';

const sp = (frame: number, at: number, damping = 12) => spring({frame: frame - Math.round(at * FPS), fps: FPS, config: {damping, stiffness: 150}});
const C = {x: 56, y: 500, w: 864, h: 605};
const RED = '#E4573D';
const stroke = {stroke: NAVY, strokeWidth: 4.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const Frame = () => (
  <g>
    <rect x={C.x + 6} y={C.y + 12} width={C.w} height={C.h} rx={40} fill={NAVY} opacity={0.16} />
    <rect x={C.x} y={C.y} width={C.w} height={C.h} rx={40} fill="rgba(255,255,255,0.97)" stroke={NAVY} strokeWidth={6} />
  </g>
);

const Cross = () => (
  <g>
    <circle r={34} fill={RED} stroke={NAVY} strokeWidth={4.5} />
    <rect x={-6} y={-20} width={12} height={40} rx={3} fill="#fff" />
    <rect x={-20} y={-6} width={40} height={12} rx={3} fill="#fff" />
  </g>
);

const Tile = ({i, x, y, w, title, art, at, t, frame, color = NAVY, fill = '#F4F8FB', size = 34}: {i: number; x: number; y: number; w: number; title: string; art: ReactNode; at: number; t: number; frame: number; color?: string; fill?: string; size?: number}) => {
  const s = Math.min(1, t >= at - 0.05 ? sp(frame, at, 11) : 0);
  const hot = t >= at && t < at + 1.2;
  return (
    <g transform={`translate(${x} ${y})`} opacity={0.28 + 0.72 * s} key={i}>
      <rect x={0} y={0} width={w} height={126} rx={28} fill={hot ? '#FFF2D6' : fill} stroke={NAVY} strokeWidth={4.5} />
      <g transform="translate(66 63)">
        <circle r={46} fill="#fff" stroke={NAVY} strokeWidth={4.5} />
        <g transform="scale(0.9)">{art}</g>
      </g>
      <text x={128} y={77} fontFamily={FONT} fontWeight={900} fontSize={size} fill={color}>
        {title}
      </text>
    </g>
  );
};

/* ---------- biểu tượng nhỏ trong ô ---------- */
const ArtBig = () => (
  <g>
    <ellipse rx={26} ry={20} fill="#F4CDA8" {...stroke} />
    <path d="M -34 -4 H -42 M 34 -4 H 42 M -4 -28 V -36 M -4 28 V 36" stroke={RED} strokeWidth={5} strokeLinecap="round" />
  </g>
);
const ArtDeep = () => (
  <g>
    <rect x={-26} y={-26} width={52} height={14} rx={5} fill="#F4CDA8" {...stroke} />
    <rect x={-26} y={-8} width={52} height={14} rx={5} fill="#E9A98B" {...stroke} />
    <rect x={-26} y={10} width={52} height={14} rx={5} fill="#C9776B" {...stroke} />
    <path d="M 0 -34 V 34" stroke={RED} strokeWidth={5} strokeLinecap="round" strokeDasharray="1 9" />
  </g>
);
const ArtFace = () => (
  <g>
    <circle r={26} fill="#F4CDA8" {...stroke} />
    <circle r={34} fill="none" stroke={RED} strokeWidth={4.5} strokeDasharray="8 7" />
  </g>
);
const ArtHand = () => (
  <g>
    {[-15, -5, 5, 15].map((x, i) => (
      <rect key={i} x={x - 4} y={-30 + Math.abs(x) * 0.3} width={8} height={26} rx={4} fill="#F4CDA8" {...stroke} />
    ))}
    <rect x={-22} y={-8} width={44} height={36} rx={14} fill="#F4CDA8" {...stroke} />
  </g>
);
const ArtFoot = () => (
  <g>
    <path d="M -14 -30 C -2 -34 8 -26 8 -12 C 8 0 22 6 24 18 C 26 28 18 32 4 32 H -12 C -22 32 -24 22 -22 12 C -20 0 -22 -22 -14 -30 Z" fill="#F4CDA8" {...stroke} />
  </g>
);
const ArtBody = () => (
  <g>
    <circle cx={0} cy={-24} r={11} fill="#F4CDA8" {...stroke} />
    <rect x={-17} y={-10} width={34} height={44} rx={12} fill="#F4CDA8" {...stroke} />
    <circle cx={0} cy={16} r={11} fill="none" stroke={RED} strokeWidth={4.5} strokeDasharray="6 5" />
  </g>
);
const ArtCough = () => (
  <g>
    <circle cx={-14} cy={0} r={12} fill="#F4CDA8" {...stroke} />
    <path d="M 4 -16 Q 18 -8 18 0 M 8 -26 Q 28 -14 28 0 M 4 16 Q 18 8 18 0 M 8 26 Q 28 14 28 0" fill="none" stroke={RED} strokeWidth={4.5} strokeLinecap="round" />
  </g>
);
const ArtVoice = () => (
  <g>
    <rect x={-8} y={-26} width={16} height={32} rx={8} fill="#F4CDA8" {...stroke} />
    <path d="M -22 -2 Q -22 18 0 18 Q 22 18 22 -2 M 0 18 V 30" fill="none" stroke={NAVY} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M -30 -34 L -18 -22 M 30 -34 L 18 -22" stroke={RED} strokeWidth={4.5} strokeLinecap="round" />
  </g>
);
const ArtLungs = () => (
  <g>
    <path d="M -3 -26 V 4 M 3 -26 V 4" stroke={NAVY} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M -6 -6 C -22 -10 -32 10 -28 26 C -22 32 -8 28 -6 14 Z" fill="#F7B2BD" {...stroke} />
    <path d="M 6 -6 C 22 -10 32 10 28 26 C 22 32 8 28 6 14 Z" fill="#F7B2BD" {...stroke} />
  </g>
);
const ArtNose = () => (
  <g>
    <path d="M 0 -30 L 14 18 H -14 Z" fill="#F4CDA8" {...stroke} />
    <path d="M -10 22 C -10 12 10 12 10 22" fill="none" stroke={NAVY} strokeWidth={4.5} />
    <path d="M 22 -20 C 30 -8 32 0 28 10 C 22 8 20 -4 22 -20 Z" fill="#FF8A3D" {...stroke} />
  </g>
);
const ArtDrop = () => (
  <g>
    <path d="M 0 -30 C 16 -8 22 2 22 12 C 22 24 12 32 0 32 C -12 32 -22 24 -22 12 C -22 2 -16 -8 0 -30 Z" fill="#3A3F4B" {...stroke} />
    <path d="M -8 8 Q -8 18 2 20" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  </g>
);

/* ---------- Thẻ 1 ---------- */
export const Card1 = ({t, frame}: {t: number; frame: number}) => {
  const a0 = T.c1;
  if (t < a0 - 0.05) return null;
  const inn = Math.min(1, sp(frame, a0, 13));
  const out = smooth(P(t, E(8) - 0.05, 0.35));
  if (out >= 1) return null;
  const tw = (C.w - 60) / 2;
  const tiles = [
    {title: 'BỎNG LỚN', art: <ArtBig />},
    {title: 'BỎNG SÂU', art: <ArtDeep />},
    {title: 'Ở MẶT', art: <ArtFace />},
    {title: 'Ở TAY', art: <ArtHand />},
    {title: 'Ở CHÂN', art: <ArtFoot />},
    {title: 'VÙNG KÍN', art: <ArtBody />},
  ];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(0 ${(1 - inn) * 80})`} opacity={inn * (1 - out)}>
        <Frame />
        <g transform={`translate(${C.x + 60} ${C.y + 54})`}>
          <Cross />
        </g>
        <text x={C.x + 112} y={C.y + 68} fontFamily={FONT} fontWeight={900} fontSize={42} fill={NAVY}>
          BỎNG: ĐI CẤP CỨU NGAY
        </text>
        {tiles.map((c, i) => (
          <Tile key={i} i={i} x={C.x + 20 + (i % 2) * (tw + 20)} y={C.y + 104 + Math.floor(i / 2) * 140} w={tw} title={c.title} art={c.art} at={T.c1Tiles[i]} t={t} frame={frame} />
        ))}
        <text x={C.x + C.w - 28} y={C.y + C.h - 22} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={25} fill="#4A5D70">
          Nguồn: NHS · BV Đa khoa Tâm Anh
        </text>
      </g>
    </svg>
  );
};

/* ---------- Thẻ 2 ---------- */
export const Card2 = ({t, frame}: {t: number; frame: number}) => {
  const a0 = T.c2;
  if (t < a0 - 0.05) return null;
  const inn = Math.min(1, sp(frame, a0, 13));
  const out = smooth(P(t, E(9) - 0.05, 0.35));
  if (out >= 1) return null;
  const tw = (C.w - 60) / 2;
  const tiles = [
    {title: 'HO', art: <ArtCough />},
    {title: 'KHÀN TIẾNG', art: <ArtVoice />, size: 32},
    {title: 'KHÓ THỞ', art: <ArtLungs />},
    {title: 'CHÁY LÔNG MŨI', art: <ArtNose />, size: 30},
    {title: 'ĐỜM ĐEN', art: <ArtDrop />},
  ];
  const go = Math.min(1, t >= T.c2Go - 0.05 ? sp(frame, T.c2Go, 11) : 0);
  const even = Math.min(1, t >= T.c2Even - 0.05 ? sp(frame, T.c2Even, 13) : 0);
  const gx = C.x + 20 + tw + 20;
  const gy = C.y + 104 + 2 * 140;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(0 ${(1 - inn) * 80})`} opacity={inn * (1 - out)}>
        <Frame />
        <g transform={`translate(${C.x + 62} ${C.y + 54}) scale(0.95)`}>
          <circle r={38} fill="#fff" stroke={NAVY} strokeWidth={4.5} />
          <ArtLungs />
        </g>
        <text x={C.x + 112} y={C.y + 68} fontFamily={FONT} fontWeight={900} fontSize={42} fill={NAVY}>
          HÍT KHÓI, KHÍ NÓNG
        </text>
        {tiles.map((c, i) => (
          <Tile key={i} i={i} x={C.x + 20 + (i % 2) * (tw + 20)} y={C.y + 104 + Math.floor(i / 2) * 140} w={tw} title={c.title} art={c.art} at={T.c2Tiles[i]} t={t} frame={frame} size={c.size} />
        ))}
        <g transform={`translate(${gx} ${gy})`} opacity={0.25 + 0.75 * go}>
          <rect x={0} y={0} width={tw} height={126} rx={28} fill={RED} stroke={NAVY} strokeWidth={4.5} />
          <text x={tw / 2} y={54} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fff">
            ĐI CẤP CỨU
          </text>
          <text x={tw / 2} y={96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fff">
            NGAY
          </text>
        </g>
        <text x={C.x + C.w / 2} y={C.y + C.h - 48} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={NAVY} opacity={even}>
          Kể cả khi thấy ổn, vẫn nên đi khám
        </text>
        <text x={C.x + C.w - 28} y={C.y + C.h - 16} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#4A5D70">
          Nguồn: Cleveland Clinic · Healthline
        </text>
      </g>
    </svg>
  );
};
