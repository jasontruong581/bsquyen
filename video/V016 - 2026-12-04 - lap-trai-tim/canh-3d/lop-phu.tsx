/* Lớp phủ 2D của V016: nhãn có đường chỉ tới đúng bộ phận, chữ lớn cam viền trắng, chú giải màu máu, các bảng ở nửa dưới khung lúc tim thu nhỏ lên phần trên
   (số liệu, thói quen, khi nào hỏi bác sĩ), nền trời có nhịp tim, phụ đề, watermark, màn kết.
   Nhãn nằm trong vùng an toàn Reels (y 235-1090, lề 24px), trên phụ đề; nhãn bám theo mốc lời đọc (moc.ts). */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT, layoutLabel} from '../../src/common/overlays';
import {Mix, type Sfx} from '../../src/common/mix';
import {CORONARIES, NODE_P, VALVES, V, heartToWorld} from './giai-phau';
import {thump} from './hanh-trinh';
import {project} from './may-quay';
import {T, E, S, clamp01, sm, timeline, win} from './moc';

const NAVY = '#123b63';
const ORANGE = '#FF8A1F';
const PINK = '#D8567F';
const BLUE = '#3F82E0';
const SKY = '#4F7FC0';
const TEAL = '#1B9E88';
const AMBER = '#B88A00';
const RED = '#D9323F';
const GREEN = '#2E9D4C';
const CORAL = '#E5484D';
const DEEP = '#2F5FD0';

type Pill = {text: string; from: number; to: number; at: () => THREE.Vector3; side: 1 | -1; dy?: number; bg: string; dx?: number};
const L = (x: number, y: number, z: number) => {
  const p = heartToWorld(V(x, y, z));
  return () => p;
};
const lazy = (f: () => THREE.Vector3) => {
  let v: THREE.Vector3 | null = null;
  return () => (v ??= heartToWorld(f()));
};

const BLOCK_A = L(0.4, -1.6, 1.5);
const SEPTUM_A = L(-0.4, -0.5, 0.6);
const RV_A = L(-1.7, -0.7, 1.0);
const LV_A = L(1.5, -1.0, 0.6);
const RA_A = L(-2.2, 2.2, 0.6);
const LA_A = L(1.9, 2.3, -0.3);
const WALL_L = L(2.05, -0.6, 0.42);
const WALL_R = L(-2.45, -0.2, 0.42);
const TRI_A = L(VALVES.tri.c.x, VALVES.tri.c.y, VALVES.tri.c.z);
const MIT_A = L(VALVES.mit.c.x, VALVES.mit.c.y, VALVES.mit.c.z);
const PUL_A = L(VALVES.pul.c.x, VALVES.pul.c.y, VALVES.pul.c.z);
const AOR_A = L(VALVES.aor.c.x, VALVES.aor.c.y, VALVES.aor.c.z);
const PULM_A = L(-0.15, 3.3, 0.6);
const AORTA_A = L(1.3, 4.65, -0.8);
const SVC_A = L(-1.9, 4.2, -0.1);
const COR_A = lazy(() => CORONARIES()[1].getPointAt(0.4));
const NODE_AA = lazy(() => NODE_P());
const LUNG_RA = L(-3.9, 3.2, -1.2);
const LUNG_LA = L(3.9, 2.7, -1.2);

const FIRST = T.rightSide;
export const PILLS: Pill[] = [
  {text: 'KHỐI CƠ RỖNG', from: T.block, to: T.fist, at: BLOCK_A, side: 1, dy: -230, bg: DEEP},
  {text: 'CỠ NẮM TAY', from: T.fist, to: T.oneCavity, at: BLOCK_A, side: 1, dy: -230, bg: AMBER},
  {text: '1 KHOANG: MÁU TRỘN LẪN', from: T.oneCavity, to: S(3) - 0.15, at: SEPTUM_A, side: 1, dy: -330, bg: '#8A4FD0'},
  {text: 'VÁCH CƠ', from: T.septum, to: T.right, at: SEPTUM_A, side: 1, dy: -260, bg: ORANGE},
  {text: 'BÊN PHẢI → PHỔI', from: T.right, to: T.left, at: RV_A, side: -1, dy: -270, bg: DEEP},
  {text: 'BÊN TRÁI → CƠ THỂ', from: T.left, to: S(4) - 0.1, at: LV_A, side: 1, dy: 220, bg: CORAL},
  {text: 'TÂM NHĨ PHẢI', from: T.atria, to: S(5) - 0.1, at: RA_A, side: -1, dy: -150, bg: SKY},
  {text: 'TÂM NHĨ TRÁI', from: T.atria + 0.25, to: S(5) - 0.1, at: LA_A, side: 1, dy: -150, bg: SKY},
  {text: 'TÂM THẤT PHẢI', from: T.vent - 0.4, to: T.four, at: RV_A, side: -1, dy: -90, bg: DEEP},
  {text: 'TÂM THẤT TRÁI', from: T.vent - 0.15, to: T.four, at: LV_A, side: 1, dy: 250, bg: CORAL},
  {text: 'BỐN NGĂN', from: T.four - 0.1, to: S(6) - 0.15, at: SEPTUM_A, side: 1, dy: -330, bg: ORANGE},
  {text: 'THÀNH DÀY', from: T.thick - 0.35, to: S(7) - 0.2, at: WALL_L, side: 1, dy: 0, bg: '#B3202F'},
  {text: 'THÀNH MỎNG HƠN', from: T.thick + 0.1, to: S(7) - 0.2, at: WALL_R, side: -1, dy: -200, bg: '#D8567F'},
  {text: 'VAN BA LÁ', from: T.tri - 0.1, to: S(8) - 0.1, at: TRI_A, side: -1, dy: -170, bg: AMBER},
  {text: 'VAN HAI LÁ', from: T.mitral - 0.1, to: T.oneWay - 0.1, at: MIT_A, side: 1, dy: -170, bg: AMBER},
  {text: 'MỞ MỘT CHIỀU', from: T.oneWay - 0.1, to: S(9) - 0.1, at: MIT_A, side: 1, dy: 230, bg: GREEN},
  {text: 'VAN ĐỘNG MẠCH PHỔI', from: T.pulValve - 0.5, to: T.aorValve - 0.15, at: PUL_A, side: -1, dy: -190, bg: DEEP},
  {text: 'VAN ĐỘNG MẠCH CHỦ', from: T.aorValve - 0.35, to: T.fourValves - 0.1, at: AOR_A, side: 1, dy: -190, bg: CORAL},
  {text: 'ĐỦ 4 VAN', from: T.fourValves - 0.1, to: S(10) - 0.1, at: MIT_A, side: 1, dy: 240, bg: AMBER},
  {text: 'ĐỘNG MẠCH PHỔI', from: T.pulArtery - 0.1, to: T.aorta - 0.2, at: PULM_A, side: -1, dy: -150, bg: DEEP},
  {text: 'ĐỘNG MẠCH CHỦ', from: T.aorta - 0.1, to: T.venaCava - 0.2, at: AORTA_A, side: 1, dy: 80, bg: CORAL},
  {text: 'TĨNH MẠCH CHỦ', from: T.venaCava - 0.1, to: S(11) - 0.1, at: SVC_A, side: -1, dy: 100, bg: DEEP},
  {text: 'MẠCH VÀNH', from: T.coronary - 0.1, to: T.feed - 0.1, at: COR_A, side: 1, dy: -200, bg: GREEN},
  {text: 'NUÔI CƠ TIM', from: T.feed - 0.1, to: S(12) - 0.1, at: COR_A, side: 1, dy: -200, bg: GREEN},
  {text: 'NÚT XOANG', from: T.node - 0.15, to: T.signal - 0.1, at: NODE_AA, side: 1, dy: -120, bg: AMBER},
  {text: 'TÍN HIỆU ĐIỆN', from: T.signal - 0.1, to: T.beat + 0.6, at: NODE_AA, side: 1, dy: -120, bg: AMBER},
  {text: 'TÂM NHĨ PHẢI', from: T.ra - 0.1, to: T.triFlow - 0.15, at: RA_A, side: -1, dy: -150, bg: SKY},
  {text: 'VAN BA LÁ', from: T.triFlow - 0.15, to: T.rv - 0.15, at: TRI_A, side: -1, dy: 190, bg: AMBER},
  {text: 'TÂM THẤT PHẢI', from: T.rv - 0.15, to: T.pulFlow - 0.15, at: RV_A, side: -1, dy: 230, bg: DEEP},
  {text: 'VAN ĐM PHỔI', from: T.pulFlow - 0.15, to: T.toLungs - 0.1, at: PUL_A, side: -1, dy: -180, bg: AMBER},
  {text: 'LÊN PHỔI', from: T.toLungs - 0.1, to: S(14) - 0.15, at: LUNG_RA, side: -1, dy: 150, bg: PINK},
  {text: 'PHỔI: LẤY OXY', from: T.lungO2 - 0.15, to: T.la - 0.15, at: LUNG_LA, side: -1, dy: 200, bg: PINK},
  {text: 'TÂM NHĨ TRÁI', from: T.la - 0.15, to: T.mitFlow - 0.1, at: LA_A, side: 1, dy: -160, bg: SKY},
  {text: 'VAN HAI LÁ', from: T.mitFlow - 0.1, to: T.lv - 0.1, at: MIT_A, side: 1, dy: 210, bg: AMBER},
  {text: 'TÂM THẤT TRÁI', from: T.lv - 0.1, to: T.aorFlow - 0.1, at: LV_A, side: 1, dy: 250, bg: CORAL},
  {text: 'VAN ĐM CHỦ', from: T.aorFlow - 0.1, to: T.bodyFlow - 0.1, at: AOR_A, side: 1, dy: -170, bg: AMBER},
  {text: 'ĐI KHẮP CƠ THỂ', from: T.bodyFlow - 0.1, to: E(14) + 0.1, at: AORTA_A, side: 1, dy: 90, bg: CORAL},
];
void FIRST;

const PILL_H = 74;
const FS = 40;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = spring({frame: frame - Math.round(p.from * FPS), fps: FPS, config: {damping: 12, stiffness: 170}});
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, p.at());
  const w = p.text.length * FS * 0.66 + 64;
  const m = 24 + w * 0.05;
  const cx = Math.max(w / 2 + m, Math.min(1056 - w / 2 - w * 0.05, a.x + p.side * (170 + w / 2) + (p.dx ?? 0)));
  const cy = Math.max(235, Math.min(1090, a.y + (p.dy ?? 0)));
  const ex = a.x < cx - w / 2 ? cx - w / 2 : a.x > cx + w / 2 ? cx + w / 2 : a.x;
  const ey = ex === cx - w / 2 || ex === cx + w / 2 ? cy : a.y < cy ? cy - PILL_H / 2 : cy + PILL_H / 2;
  const sc = Math.min(1.08, s) * (1 - out);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <g opacity={Math.min(1, s)}>
          <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
          <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke={NAVY} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={a.x} cy={a.y} r={14} fill="#fff" stroke={NAVY} strokeWidth={4.5} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: cx - w / 2, top: cy - PILL_H / 2, width: w, height: PILL_H, transform: `scale(${sc})`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: p.bg, border: '5px solid #fff', borderRadius: 38, boxShadow: '0 6px 0 rgba(18,59,99,0.35)', fontFamily: FONT, fontWeight: 900, fontSize: FS, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 1, textShadow: '0 2px 0 rgba(0,0,0,0.28)'}}>
        {p.text}
      </div>
    </>
  );
};

/* ---------- chữ lớn cam viền trắng ---------- */
type Big = {text: string; from: number; to: number; size?: number; y?: number};
export const BIGS: Big[] = [
  {text: 'TIM ĐẬP ≈ 100.000 LẦN/NGÀY', from: 0.15, to: S(2) - 0.2, y: 270},
  {text: 'CHÚC MỪNG!', from: T.party + 0.1, to: E(17) + 0.9, y: 245},
  {text: 'BẠN VỪA LẮP XONG MỘT TRÁI TIM!', from: T.party + 0.9, to: E(17) + 0.9, size: 44, y: 365},
];
const BigText = ({b, t, frame}: {b: Big; t: number; frame: number}) => {
  if (t < b.from - 0.05 || t > b.to + 0.3) return null;
  const s = spring({frame: frame - Math.round(b.from * FPS), fps: FPS, config: {damping: 10, stiffness: 150}});
  const out = clamp01((t - b.to) / 0.3);
  const {lines, size} = layoutLabel(b.text, b.size);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: b.y ?? 270, display: 'flex', justifyContent: 'center', transform: `scale(${Math.min(1.08, s) * (1 - out * 0.3)}) rotate(-3deg)`, opacity: 1 - out}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.18, textAlign: 'center', whiteSpace: 'nowrap', color: ORANGE, WebkitTextStroke: '16px #fff', paintOrder: 'stroke fill', letterSpacing: 1, textShadow: '0 10px 0 rgba(18,59,99,0.3)'}}>
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
  );
};

/* ---------- chú giải màu máu (đỏ: giàu oxy, xanh: nghèo oxy) ---------- */
const Legend = ({t}: {t: number}) => {
  const k = win(t, S(13) - 0.1, E(14) + 0.1, 0.4);
  if (k < 0.01) return null;
  const Dot = ({c}: {c: string}) => <div style={{width: 34, height: 34, borderRadius: 17, background: c, border: '4px solid #fff', boxShadow: '0 2px 0 rgba(18,59,99,0.3)'}} />;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 245, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * -24}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 26px', background: 'rgba(255,255,255,0.94)', border: '5px solid #fff', borderRadius: 44, boxShadow: '0 6px 0 rgba(18,59,99,0.28)', fontFamily: FONT, fontWeight: 900, fontSize: 32, color: NAVY, whiteSpace: 'nowrap'}}>
        <Dot c="#FF3B4A" /> GIÀU OXY
        <div style={{width: 3, height: 34, background: '#c8d3df', margin: '0 6px'}} />
        <Dot c="#2F7BFF" /> NGHÈO OXY
      </div>
    </div>
  );
};

/* ---------- nền: trời xanh nhạt có hạt tròn trôi, vòng sáng nhịp theo tim, đường điện tim chạy ở đáy ---------- */
const BUBBLES = Array.from({length: 16}, (_, i) => ({x: (i * 173) % 1000, y: (i * 311) % 1920, r: 8 + ((i * 37) % 26), sp: 10 + ((i * 13) % 17), ph: i}));
const ECG = (() => {
  // một nhịp điện tim: đường phẳng, sóng P, phức bộ QRS, sóng T
  const beat: [number, number][] = [[0, 0], [0.1, 0], [0.16, -10], [0.22, 0], [0.3, 0], [0.34, 8], [0.38, -70], [0.43, 42], [0.47, 0], [0.58, 0], [0.66, -16], [0.74, 0], [1, 0]];
  const pts: string[] = [];
  const W = 360;
  for (let b = -1; b < 5; b++) beat.forEach(([u, v]) => pts.push(`${(b + u) * W},${v}`));
  return {d: 'M ' + pts.join(' L '), W};
})();
export const Sky = ({t}: {t: number}) => {
  const th = thump(t);
  const shift = (t * 150) % ECG.W;
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #e6efff 0%, #c3d6ff 55%, #9dbcf7 100%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={540} cy={640} r={380 + 40 * th} fill="rgba(255,255,255,0.22)" />
        <circle cx={540} cy={640} r={520 + 60 * th} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={6} />
        {BUBBLES.map((b, i) => (
          <circle key={i} cx={b.x + 28 * Math.sin(t * 0.5 + b.ph)} cy={(((b.y - t * b.sp) % 1920) + 1920) % 1920} r={b.r} fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.45)" strokeWidth={2} />
        ))}
        <g transform={`translate(${-shift} 1640)`} opacity={0.5}>
          <path d={ECG.d} fill="none" stroke="#fff" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
          <path d={ECG.d} fill="none" stroke="#E5484D" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      </svg>
    </>
  );
};

/* ---------- bảng ở nửa dưới khung (tim thu nhỏ lên phần trên) ---------- */
const PX = 70;
const PY = 905;
const PW = 850;
const PH = 245;
const Panel = ({t, a, b, children}: {t: number; a: number; b: number; children: React.ReactNode}) => {
  const k = win(t, a, b, 0.45);
  if (k < 0.01) return null;
  return (
    <div style={{position: 'absolute', left: PX, top: PY + (1 - k) * 40, width: PW, height: PH, opacity: k, borderRadius: 38, background: 'rgba(255,255,255,0.94)', border: '5px solid #fff', boxShadow: '0 10px 0 rgba(18,59,99,0.28)', fontFamily: FONT, color: NAVY, overflow: 'hidden'}}>
      {children}
    </div>
  );
};
const Tiny = ({children, style}: {children: React.ReactNode; style?: React.CSSProperties}) => (
  <div style={{position: 'absolute', fontFamily: FONT, fontWeight: 700, fontSize: 24, color: '#5b6b7b', ...style}}>{children}</div>
);

/* số liệu của tim (Texas Heart Institute) */
const Stat = ({x, at, t, big, small, color}: {x: number; at: number; t: number; big: string; small: string; color: string}) => {
  const k = sm(t, at, 0.5);
  return (
    <div style={{position: 'absolute', left: x, top: 76, width: 400, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${0.9 + 0.1 * k})`}}>
      <div style={{fontWeight: 900, fontSize: 50, color, lineHeight: 1.1, whiteSpace: 'nowrap'}}>{big}</div>
      <div style={{fontWeight: 800, fontSize: 28, color: '#4a6177', marginTop: 6, lineHeight: 1.2}}>{small}</div>
    </div>
  );
};
const Numbers = ({t}: {t: number}) => (
  <Panel t={t} a={S(15) + 0.05} b={E(15) + 0.5}>
    <div style={{position: 'absolute', left: 30, top: 14, fontWeight: 900, fontSize: 32}}>MỘT TRÁI TIM MỖI NGÀY</div>
    <Stat x={20} at={T.liters - 0.4} t={t} big="≈ 7.571 LÍT" small="MÁU TIM ĐẨY ĐI" color={RED} />
    <Stat x={430} at={T.grams - 0.3} t={t} big="200–425 GAM" small="CÂN NẶNG QUẢ TIM" color={DEEP} />
    <div style={{position: 'absolute', left: 424, top: 84, width: 3, height: 110, background: '#dbe7f6'}} />
    <Tiny style={{right: 24, top: 18}}>Nguồn: Texas Heart Institute</Tiny>
  </Panel>
);

/* thói quen chung (NHLBI) */
const Icon = {
  move: (
    <svg width={86} height={86} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <circle cx={6} cy={-24} r={9} fill={ORANGE} />
      <path d="M 6 -12 L -2 8 L 14 18 M -2 8 L -16 18 M 6 -12 L 22 -4 M 6 -12 L -12 -2" fill="none" stroke={NAVY} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  eat: (
    <svg width={86} height={86} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <circle cx={0} cy={6} r={24} fill="#FF3B4A" />
      <path d="M 0 -14 q 6 -16 18 -16 q 0 14 -18 16" fill="#2FC46B" />
    </svg>
  ),
  sleep: (
    <svg width={86} height={86} viewBox="-55 -55 110 110">
      <rect x={-46} y={-46} width={92} height={92} rx={14} fill="#2b2f78" stroke={NAVY} strokeWidth={6} />
      <circle cx={-6} cy={-6} r={24} fill="#FFF1B8" />
      <circle cx={6} cy={-14} r={22} fill="#2b2f78" />
      <path d="M 24 22 l 4 -10 l 4 10 l 10 4 l -10 4 l -4 10 l -4 -10 l -10 -4 z" fill="#FFF3B0" />
    </svg>
  ),
  doctor: (
    <svg width={96} height={96} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <rect x={-8} y={-26} width={16} height={52} rx={4} fill={RED} />
      <rect x={-26} y={-8} width={52} height={16} rx={4} fill={RED} />
    </svg>
  ),
};
const Card = ({t, at, i, icon, lines}: {t: number; at: number; i: number; icon: React.ReactNode; lines: string[]}) => {
  const k = sm(t, at, 0.5);
  return (
    <div style={{position: 'absolute', left: 24 + i * 270, top: 66, width: 252, height: 160, borderRadius: 26, background: '#f1f6fd', border: '4px solid #dbe7f6', opacity: k, transform: `translateY(${(1 - k) * 30}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
      {icon}
      {lines.map((l, j) => (
        <div key={j} style={{fontWeight: 900, fontSize: 28, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap'}}>
          {l}
        </div>
      ))}
    </div>
  );
};
const Habits = ({t}: {t: number}) => (
  <Panel t={t} a={S(16) + 0.1} b={T.doctor - 0.3}>
    <div style={{position: 'absolute', left: 30, top: 12, fontWeight: 900, fontSize: 32}}>THÓI QUEN TỐT CHO CƠ THỂ</div>
    <Card t={t} at={T.habit - 0.3} i={0} icon={Icon.move} lines={['VẬN ĐỘNG', 'ĐỀU ĐẶN']} />
    <Card t={t} at={T.eat - 0.2} i={1} icon={Icon.eat} lines={['ĂN UỐNG', 'CÂN BẰNG']} />
    <Card t={t} at={T.sleep - 0.2} i={2} icon={Icon.sleep} lines={['NGỦ', 'ĐỦ GIẤC']} />
    <Tiny style={{right: 24, top: 18}}>Nguồn: NHLBI</Tiny>
  </Panel>
);
const Closing = ({t}: {t: number}) => (
  <Panel t={t} a={T.doctor - 0.2} b={E(16) + 0.35}>
    <div style={{position: 'absolute', left: 40, top: 62, display: 'flex', alignItems: 'center', gap: 26}}>
      {Icon.doctor}
      <div style={{fontWeight: 900, fontSize: 40, lineHeight: 1.25}}>
        CÓ BĂN KHOĂN VỀ SỨC KHỎE?
        <br />
        <span style={{color: RED}}>HÃY TRAO ĐỔI VỚI BÁC SĨ</span>
      </div>
    </div>
  </Panel>
);

/* ---------- âm thanh: nhẹ, không âm báo ồn đè lên giọng ---------- */
export const sfxList = (): Sfx[] => [
  {t: 0.3, src: 'sfx/pop-03.wav', v: 0.3},
  {t: T.build, src: 'sfx/whoosh-02.wav', v: 0.22},
  {t: T.block - 0.25, src: 'sfx/pop-03.wav', v: 0.3},
  {t: T.oneCavity, src: 'sfx/whoosh-02.wav', v: 0.16},
  {t: T.septum - 0.1, src: 'sfx/pop-01.wav', v: 0.26},
  {t: T.rightSide - 0.15, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.leftSide - 0.15, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.atria - 0.55, src: 'sfx/pop-03.wav', v: 0.26},
  {t: T.atria - 0.3, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.vent, src: 'sfx/pop-01.wav', v: 0.2},
  {t: T.thick - 0.35, src: 'sfx/whoosh-02.wav', v: 0.2},
  {t: T.tri - 0.2, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.mitral - 0.2, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.pulValve - 0.5, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.aorValve - 0.3, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.pulArtery - 0.15, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.aorta - 0.15, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.venaCava - 0.15, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.coronary, src: 'sfx/whoosh-02.wav', v: 0.2},
  {t: T.node - 0.1, src: 'sfx/ping-01.wav', v: 0.2},
  {t: T.signal, src: 'sfx/riser-01.wav', v: 0.14},
  {t: T.beat, src: 'sfx/pop-03.wav', v: 0.3},
  {t: S(13), src: 'sfx/whoosh-02.wav', v: 0.16},
  {t: T.party, src: 'sfx/ding-01.wav', v: 0.35},
  ...PILLS.map((p) => ({t: p.from, src: 'sfx/pop-01.wav', v: 0.16})),
];

export const LapTraiTimOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Legend t={t} />
    <Numbers t={t} />
    <Habits t={t} />
    <Closing t={t} />
    {BIGS.map((b, i) => (
      <BigText key={i} b={b} t={t} frame={frame} />
    ))}
    <Captions t={t} tl={timeline} />
    <Watermark t={t} tl={timeline} />
    <Outro t={t} tl={timeline} note="Thêm bài kiến thức ở phần bình luận" />
    <Mix tl={timeline} sfx={sfxList()} />
  </AbsoluteFill>
);
