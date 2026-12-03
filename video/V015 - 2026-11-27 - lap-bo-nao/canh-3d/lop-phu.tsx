/* Lớp phủ 2D của V015: nhãn có đường chỉ tới đúng bộ phận, chữ lớn cam viền trắng, nền ngày - đêm (mặt trăng, sao), các bảng ở nửa dưới khung lúc mô hình thu nhỏ
   (biểu đồ chu kỳ giấc ngủ, số giờ ngủ khuyến nghị, thói quen ngủ, khi nào hỏi bác sĩ), phụ đề, watermark, màn kết.
   Nhãn nằm trong vùng an toàn Reels (y 235-1090, lề 24px), trên phụ đề; nhãn bám theo mốc lời đọc (moc.ts). */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT, layoutLabel} from '../../src/common/overlays';
import {Mix, type Sfx} from '../../src/common/mix';
import {HIPPO_CURVE, NET_NODES, V, surfaceZ, vesselCurves} from './giai-phau';
import {nonoAt, night} from './hanh-trinh';
import {project} from './may-quay';
import {T, E, S, clamp01, sm, timeline, win} from './moc';

const NAVY = '#123b63';
const ORANGE = '#FF8A1F';
const PINK = '#D8567F';
const BLUE = '#3F82E0';
const SKY = '#4F7FC0';
const TEAL = '#1B9E88';
const VIOLET = '#7B5BE0';
const AMBER = '#B88A00';
const RED = '#D9323F';
const AQUA = '#1B8FB0';
const GREEN = '#2E9D4C';
const CB = '#E07A1F';

type Pill = {text: string; from: number; to: number; at: (t: number) => THREE.Vector3; side: 1 | -1; dy?: number; bg: string; /** vị trí tuyệt đối của nhãn (px), dùng khi nhãn không chỉ vào một điểm cố định */ cx?: number; cy?: number; noLine?: boolean};
const K = (v: THREE.Vector3) => () => v;
const surf = (x: number, y: number, lift = 0.05) => V(x, y, (surfaceZ(x, y) ?? 2.2) + lift);

const SKULL_A = V(2.3, 1.9, 1.5);
const FRONTAL_A = surf(2.1, 0.9);
const PARIETAL_A = surf(-0.7, 1.5);
const TEMPORAL_A = surf(0.5, -1.0);
const OCCIPITAL_A = surf(-2.7, 0.3);
const TOP_R = V(0.5, 2.25, 1.0);
const TOP_L = V(0.5, 2.25, -1.0);
const CEREBELLUM_A = V(-2.4, -1.95, 1.93);
const STEM_A = V(0.1, -2.7, 0.45);
const CORD_A = V(-0.45, -3.8, 0.2);
const HIPPO_A = HIPPO_CURVE.getPointAt(0.35);
const NET_A = NET_NODES[7].clone();
const MENINGES_A = V(3.3, 1.2, 0.9);
const CSF_A = V(3.55, -0.5, 0.8);
const VESSEL_A = vesselCurves(0.06, 1)[0].getPointAt(0.55);
const SPOT_A = surf(0.9, 1.5);

const NONO = (t: number) => nonoAt(t).p;

export const PILLS: Pill[] = [
  {text: 'HỘP SỌ', from: T.skull, to: T.skull + 2.3, at: K(SKULL_A), side: 1, dy: -160, bg: SKY},
  {text: 'ĐẠI NÃO', from: T.cerebrum, to: T.hemi - 0.1, at: K(PARIETAL_A), side: -1, dy: -130, bg: PINK},
  {text: 'BÁN CẦU TRÁI', from: T.hemi - 0.1, to: T.hemi + 2.0, at: K(TOP_L), side: -1, dy: -80, bg: PINK},
  {text: 'BÁN CẦU PHẢI', from: T.hemi + 0.35, to: T.hemi + 2.0, at: K(TOP_R), side: 1, dy: 130, bg: PINK},
  {text: 'THÙY TRÁN', from: T.frontal, to: T.frontal + 1.9, at: K(FRONTAL_A), side: 1, dy: -150, bg: PINK},
  {text: 'THÙY ĐỈNH', from: T.parietal, to: T.parietal + 2.0, at: K(PARIETAL_A), side: -1, dy: -130, bg: BLUE},
  {text: 'THÙY THÁI DƯƠNG', from: T.temporal, to: T.temporal + 1.9, at: K(TEMPORAL_A), side: 1, dy: 170, bg: TEAL},
  {text: 'THÙY CHẨM', from: T.occipital, to: T.occipital + 2.1, at: K(OCCIPITAL_A), side: -1, dy: -150, bg: VIOLET},
  {text: 'TIỂU NÃO', from: T.cerebellum, to: T.cerebellum + 2.1, at: K(CEREBELLUM_A), side: -1, dy: 150, bg: CB},
  {text: 'THÂN NÃO', from: T.stem, to: T.stem + 1.6, at: K(STEM_A), side: 1, dy: -50, bg: GREEN},
  {text: 'TỦY SỐNG', from: T.cord, to: T.cord + 1.5, at: K(CORD_A), side: 1, dy: 60, bg: GREEN},
  {text: 'VIỆC TỰ ĐỘNG', from: T.auto, to: T.auto + 1.4, at: K(STEM_A), side: -1, dy: -40, bg: GREEN},
  {text: 'NHỊP THỨC – NGỦ', from: T.sleepWake - 0.4, to: T.sleepWake + 1.5, at: K(STEM_A), side: 1, dy: -70, bg: GREEN},
  {text: 'HỒI HẢI MÃ', from: T.hippo, to: T.hippo + 2.0, at: K(HIPPO_A), side: 1, dy: 190, bg: AMBER},
  {text: '≈ 86 TỶ TẾ BÀO THẦN KINH', from: T.billions, to: T.soft - 0.3, at: K(NET_A), side: -1, dy: -180, bg: AMBER},
  {text: 'MÀNG NÃO: 3 LỚP', from: T.meninges, to: T.meninges + 1.8, at: K(MENINGES_A), side: -1, dy: -210, bg: SKY},
  {text: 'DỊCH NÃO TỦY', from: T.csf, to: T.csf + 1.8, at: K(CSF_A), side: -1, dy: 230, bg: AQUA},
  {text: 'CHIẾM ≈ 2% CÂN NẶNG', from: T.weight, to: T.energy - 0.2, at: K(TOP_R), side: -1, dy: -160, bg: PINK},
  {text: 'DÙNG ≈ 20–25% NĂNG LƯỢNG', from: T.energy, to: T.vessels - 0.2, at: K(V(2.7, 2.0, 1.7)), side: -1, dy: -150, bg: AMBER},
  {text: 'MẠCH MÁU', from: T.vessels, to: T.vessels + 1.9, at: K(VESSEL_A), side: 1, dy: 170, bg: RED},
  {text: 'NÃO VẪN HOẠT ĐỘNG KHI NGỦ', from: T.notOff - 0.1, to: T.modes + 2.4, at: K(SPOT_A), side: -1, dy: -190, bg: AMBER},
  {text: 'NGỦ SÂU = NGỦ SÓNG CHẬM', from: T.deep - 0.1, to: T.early - 0.1, at: NONO, side: 1, bg: SKY, cx: 540, cy: 275, noLine: true},
  {text: 'NHIỀU HƠN Ở ĐẦU ĐÊM', from: T.early - 0.1, to: T.rem - 0.25, at: NONO, side: 1, bg: SKY, cx: 540, cy: 275, noLine: true},
  {text: 'GIAI ĐOẠN REM', from: T.rem - 0.25, to: T.eyes - 0.05, at: NONO, side: 1, bg: VIOLET, cx: 540, cy: 275, noLine: true},
  {text: 'MẮT CHUYỂN ĐỘNG', from: T.eyes - 0.05, to: T.active - 0.2, at: NONO, side: 1, bg: VIOLET, cx: 540, cy: 275, noLine: true},
  {text: 'NÃO HOẠT ĐỘNG MẠNH', from: T.active - 0.2, to: T.awake - 0.4, at: NONO, side: 1, bg: VIOLET, cx: 540, cy: 275, noLine: true},
  {text: 'GẦN GIỐNG LÚC THỨC', from: T.awake - 0.4, to: T.dream - 0.1, at: NONO, side: 1, bg: VIOLET, cx: 540, cy: 275, noLine: true},
  {text: 'GIẤC MƠ', from: T.dream - 0.1, to: S(14) - 0.35, at: NONO, side: 1, bg: VIOLET, cx: 540, cy: 275, noLine: true},
  {text: 'NGỦ & GHI NHỚ', from: T.memory - 0.1, to: T.study - 0.1, at: K(HIPPO_A), side: 1, dy: 190, bg: AMBER},
  {text: 'NÃO KÍCH HOẠT LẠI KÝ ỨC', from: T.replay - 0.2, to: T.longTerm - 0.3, at: K(HIPPO_A), side: -1, dy: -210, bg: AMBER},
  {text: 'TRÍ NHỚ LÂU DÀI', from: T.longTerm - 0.2, to: E(14) + 0.1, at: K(PARIETAL_A), side: -1, dy: -150, bg: PINK},
  {text: 'HỆ GLYMPHATIC', from: T.glym - 0.1, to: T.clear - 0.3, at: K(VESSEL_A), side: 1, dy: -170, bg: AQUA},
  {text: 'CÓ THỂ GIÚP DỌN CHẤT THẢI', from: T.clear - 0.3, to: T.fresh - 0.5, at: K(VESSEL_A), side: -1, dy: 190, bg: AQUA},
  {text: 'CÒN MỚI, ĐANG NGHIÊN CỨU', from: T.fresh - 0.5, to: E(15) + 0.2, at: K(VESSEL_A), side: -1, dy: 190, bg: SKY},
];

const PILL_H = 74;
const FS = 40;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = spring({frame: frame - Math.round(p.from * FPS), fps: FPS, config: {damping: 12, stiffness: 170}});
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, p.at(t));
  const w = p.text.length * FS * 0.66 + 64;
  // chừa thêm 5% bề rộng mỗi bên cho lúc nhãn nảy phóng to
  const m = 24 + w * 0.05;
  const cx = p.cx ?? Math.max(w / 2 + m, Math.min(1056 - w / 2 - w * 0.05, a.x + p.side * (170 + w / 2)));
  const cy = p.cy ?? Math.max(235, Math.min(1090, a.y + (p.dy ?? 0)));
  const ex = a.x < cx - w / 2 ? cx - w / 2 : a.x > cx + w / 2 ? cx + w / 2 : a.x;
  const ey = ex === cx - w / 2 || ex === cx + w / 2 ? cy : a.y < cy ? cy - PILL_H / 2 : cy + PILL_H / 2;
  const sc = Math.min(1.08, s) * (1 - out);
  return (
    <>
      {!p.noLine && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
          <g opacity={Math.min(1, s)}>
            <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
            <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke={NAVY} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={a.x} cy={a.y} r={14} fill="#fff" stroke={NAVY} strokeWidth={4.5} />
          </g>
        </svg>
      )}
      <div style={{position: 'absolute', left: cx - w / 2, top: cy - PILL_H / 2, width: w, height: PILL_H, transform: `scale(${sc})`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: p.bg, border: '5px solid #fff', borderRadius: 38, boxShadow: '0 6px 0 rgba(18,59,99,0.35)', fontFamily: FONT, fontWeight: 900, fontSize: FS, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 1, textShadow: '0 2px 0 rgba(0,0,0,0.28)'}}>
        {p.text}
      </div>
    </>
  );
};

/* ---------- chữ lớn cam viền trắng ---------- */
type Big = {text: string; from: number; to: number; size?: number; y?: number};
export const BIGS: Big[] = [
  {text: 'NÃO CÓ TẮT KHI NGỦ?', from: 0.15, to: S(2) - 0.2, y: 270},
  {text: 'CHÚC MỪNG!', from: T.party + 0.1, to: E(19) + 0.9, y: 245},
  {text: 'BẠN VỪA LẮP XONG BỘ NÃO!', from: T.party + 0.9, to: E(19) + 0.9, size: 44, y: 365},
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

/* ---------- nền: ban ngày trời xanh nhạt có hạt tròn trôi; ban đêm trời chàm, mặt trăng ngủ và sao nhấp nháy ---------- */
const BUBBLES = Array.from({length: 16}, (_, i) => ({x: (i * 173) % 1000, y: (i * 311) % 1920, r: 8 + ((i * 37) % 26), sp: 10 + ((i * 13) % 17), ph: i}));
const STARS = Array.from({length: 34}, (_, i) => ({x: (i * 227 + 60) % 1040, y: (i * 389 + 120) % 1750, r: 4 + ((i * 7) % 9), ph: i * 1.7}));
export const Sky = ({t}: {t: number}) => {
  const n = night(t);
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #e6efff 0%, #c3d6ff 55%, #9dbcf7 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #171a45 0%, #2b2f78 55%, #3d4296 100%)', opacity: n}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {BUBBLES.map((b, i) => (
          <circle key={i} cx={b.x + 28 * Math.sin(t * 0.5 + b.ph)} cy={(((b.y - t * b.sp) % 1920) + 1920) % 1920} r={b.r} fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.45)" strokeWidth={2} opacity={1 - n} />
        ))}
        <g opacity={n}>
          {STARS.map((s, i) => {
            const tw = 0.55 + 0.45 * Math.sin(t * 1.6 + s.ph);
            return <path key={i} d={`M ${s.x} ${s.y - s.r * 2} L ${s.x + s.r * 0.6} ${s.y - s.r * 0.6} L ${s.x + s.r * 2} ${s.y} L ${s.x + s.r * 0.6} ${s.y + s.r * 0.6} L ${s.x} ${s.y + s.r * 2} L ${s.x - s.r * 0.6} ${s.y + s.r * 0.6} L ${s.x - s.r * 2} ${s.y} L ${s.x - s.r * 0.6} ${s.y - s.r * 0.6} Z`} fill="#FFF3B0" opacity={tw} />;
          })}
          {/* mặt trăng khuyết nhắm mắt ngủ, nằm ở góc trên phải, sau mô hình */}
          <g transform={`translate(880 350) rotate(${-12 + 3 * Math.sin(t * 0.8)})`}>
            <defs>
              <mask id="moon-mask">
                <rect x={-120} y={-120} width={240} height={240} fill="#fff" />
                <circle cx={52} cy={-20} r={84} fill="#000" />
              </mask>
            </defs>
            <circle r={96} fill="#FFF1B8" mask="url(#moon-mask)" />
            <path d="M -62 -10 q 12 14 26 0" stroke="#7a6a2b" strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cx={-48} cy={26} r={9} fill="#FF9B8A" opacity={0.8} />
          </g>
        </g>
      </svg>
    </>
  );
};

/* ---------- bảng ở nửa dưới khung (mô hình thu nhỏ lên phần trên) ---------- */
const PX = 70;
const PY = 790;
const PW = 850;
const PH = 320;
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

/* biểu đồ minh họa năm chu kỳ ngủ: ngủ sâu nhiều ở đầu đêm, REM dài dần về cuối đêm (theo NHLBI), có chú thích là hình minh họa */
const CYC = 5;
const DEEP = [1.0, 0.9, 0.66, 0.38, 0.14];
const REM_LEN = [0.07, 0.1, 0.15, 0.21, 0.28];
const HW = 640;
const HH = 150;
const hypnoPoints = () => {
  const pts: [number, number][] = [];
  const rem: [number, number, number][] = [];
  const deep: [number, number, number][] = [];
  const cw = HW / CYC;
  for (let i = 0; i < CYC; i++) {
    const x0 = i * cw;
    const d = DEEP[i];
    const seg: [number, number][] = [[0, 0.4], [0.14, 0.62], [0.27, d], [0.5, d], [0.62, 0.62], [0.7, 0.42], [0.74, 0.06], [0.74 + REM_LEN[i], 0.06], [0.74 + REM_LEN[i] + 0.06, 0.42]];
    seg.forEach(([u, v]) => pts.push([x0 + u * cw, v * HH]));
    rem.push([x0 + 0.74 * cw, x0 + (0.74 + REM_LEN[i]) * cw, 0.06 * HH]);
    deep.push([x0 + 0.27 * cw, x0 + 0.5 * cw, d * HH]);
  }
  pts.push([HW, 0.4 * HH]);
  return {pts, rem, deep};
};
const HYPNO = hypnoPoints();
const Hypnogram = ({t}: {t: number}) => {
  const reveal = clamp01((t - (T.cycles - 0.2)) / (T.minutes + 0.9 - (T.cycles - 0.2)));
  const path = HYPNO.pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const brace = sm(t, T.minutes - 0.1, 0.5);
  const cw = HW / CYC;
  return (
    <Panel t={t} a={T.cycles - 0.5} b={T.deep - 0.15}>
      <div style={{position: 'absolute', left: 30, top: 14, fontWeight: 900, fontSize: 34}}>MỘT ĐÊM NGỦ (MINH HỌA)</div>
      <svg width={PW} height={PH} style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="hypno-clip">
            <rect x={0} y={-20} width={HW * reveal} height={HH + 40} />
          </clipPath>
        </defs>
        <g transform="translate(160 118)">
          <line x1={0} y1={HH} x2={HW + 10} y2={HH} stroke="#c8d3df" strokeWidth={3} />
          {[0.06, 0.42, 1.0].map((v, i) => (
            <line key={i} x1={0} y1={v * HH} x2={HW} y2={v * HH} stroke="#e3ebf3" strokeWidth={2} strokeDasharray="6 8" />
          ))}
          <g clipPath="url(#hypno-clip)">
            <path d={path} fill="none" stroke="#fff" strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
            <path d={path} fill="none" stroke={NAVY} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
            {HYPNO.deep.map(([a, b, y], i) => (
              <line key={`d${i}`} x1={a} y1={y} x2={b} y2={y} stroke={SKY} strokeWidth={16} strokeLinecap="round" />
            ))}
            {HYPNO.rem.map(([a, b, y], i) => (
              <line key={`r${i}`} x1={a} y1={y} x2={b} y2={y} stroke={VIOLET} strokeWidth={16} strokeLinecap="round" />
            ))}
          </g>
          {/* một chu kỳ khoảng 80-100 phút */}
          <g opacity={brace}>
            <path d={`M ${cw} ${-6} v -16 h ${cw} v 16`} fill="none" stroke={ORANGE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
        <text x={150} y={127 + 0.06 * HH + 9} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill={VIOLET}>REM</text>
        <text x={150} y={127 + 0.62 * HH} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#6b7f95">NGỦ NHẸ</text>
        <text x={150} y={127 + HH} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill={SKY}>NGỦ SÂU</text>
        <text x={160} y={PH - 14} fontFamily={FONT} fontWeight={800} fontSize={26} fill="#6b7f95">ĐẦU ĐÊM</text>
        <text x={160 + HW} y={PH - 14} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#6b7f95">CUỐI ĐÊM</text>
      </svg>
      <div style={{position: 'absolute', left: 160 + cw * 1.5 - 175, top: 58, width: 350, textAlign: 'center', opacity: brace, fontWeight: 900, fontSize: 26, color: '#b25a00', background: '#fff', borderRadius: 14, padding: '2px 0'}}>1 CHU KỲ ≈ 80–100 PHÚT</div>
      <Tiny style={{right: 24, top: 18}}>Nguồn: NHLBI</Tiny>
    </Panel>
  );
};

/* số giờ ngủ khuyến nghị (CDC): hai thanh ngang tỉ lệ theo số giờ */
const HOUR_PX = 62;
const Bars = ({t}: {t: number}) => {
  const a = sm(t, T.hours - 0.3, 0.7);
  const b = sm(t, T.nine - 0.4, 0.7);
  return (
    <Panel t={t} a={S(16) + 0.2} b={E(16) + 0.2}>
      <div style={{position: 'absolute', left: 30, top: 14, fontWeight: 900, fontSize: 34}}>NGỦ BAO LÂU MỖI ĐÊM?</div>
      <div style={{position: 'absolute', left: 30, top: 74, fontWeight: 800, fontSize: 28, color: '#4a6177'}}>NGƯỜI 18–60 TUỔI</div>
      <div style={{position: 'absolute', left: 30, top: 112, width: 7 * HOUR_PX * a, height: 62, borderRadius: 31, background: TEAL, border: '4px solid #fff', boxShadow: '0 4px 0 rgba(18,59,99,0.25)', color: '#fff', fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', paddingLeft: 22, whiteSpace: 'nowrap', overflow: 'hidden'}}>≥ 7 GIỜ</div>
      <div style={{position: 'absolute', left: 30, top: 184, fontWeight: 800, fontSize: 28, color: '#4a6177', opacity: b}}>TRẺ 6–12 TUỔI</div>
      <div style={{position: 'absolute', left: 30, top: 222, width: 12 * HOUR_PX * b, height: 62, borderRadius: 31, background: 'rgba(123,91,224,0.28)', overflow: 'hidden', border: '4px solid #fff'}}>
        <div style={{width: (9 / 12) * 100 + '%', height: '100%', background: VIOLET, color: '#fff', fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', paddingLeft: 22, whiteSpace: 'nowrap'}}>9–12 GIỜ</div>
      </div>
      <Tiny style={{right: 24, top: 18}}>Nguồn: CDC</Tiny>
    </Panel>
  );
};

/* ba thói quen (CDC, NHS): đồng hồ, phòng tối yên tĩnh, tắt màn hình */
const Icon = {
  clock: (
    <svg width={110} height={110} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <line x1={0} y1={0} x2={0} y2={-26} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
      <line x1={0} y1={0} x2={20} y2={10} stroke={ORANGE} strokeWidth={7} strokeLinecap="round" />
      <circle r={5} fill={NAVY} />
    </svg>
  ),
  room: (
    <svg width={110} height={110} viewBox="-55 -55 110 110">
      <rect x={-46} y={-46} width={92} height={92} rx={14} fill="#2b2f78" stroke={NAVY} strokeWidth={6} />
      <circle cx={-6} cy={-6} r={24} fill="#FFF1B8" />
      <circle cx={6} cy={-14} r={22} fill="#2b2f78" />
      <path d="M 24 22 l 4 -10 l 4 10 l 10 4 l -10 4 l -4 10 l -4 -10 l -10 -4 z" fill="#FFF3B0" />
    </svg>
  ),
  phone: (
    <svg width={110} height={110} viewBox="-55 -55 110 110">
      <rect x={-28} y={-48} width={56} height={96} rx={12} fill="#fff" stroke={NAVY} strokeWidth={6} />
      <rect x={-21} y={-36} width={42} height={68} rx={4} fill="#1b2340" />
      <path d="M -9 -14 a 14 14 0 1 0 18 0" fill="none" stroke="#7BE3EE" strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={-20} x2={0} y2={-4} stroke="#7BE3EE" strokeWidth={5} strokeLinecap="round" />
    </svg>
  ),
  doctor: (
    <svg width={110} height={110} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <rect x={-8} y={-26} width={16} height={52} rx={4} fill={RED} />
      <rect x={-26} y={-8} width={52} height={16} rx={4} fill={RED} />
    </svg>
  ),
};
const Card = ({t, at, i, icon, lines}: {t: number; at: number; i: number; icon: React.ReactNode; lines: string[]}) => {
  const k = sm(t, at, 0.5);
  return (
    <div style={{position: 'absolute', left: 24 + i * 270, top: 84, width: 252, height: 212, borderRadius: 26, background: '#f1f6fd', border: '4px solid #dbe7f6', opacity: k, transform: `translateY(${(1 - k) * 30}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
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
  <Panel t={t} a={S(17) + 0.1} b={E(17) + 0.4}>
    <div style={{position: 'absolute', left: 30, top: 14, fontWeight: 900, fontSize: 34}}>THÓI QUEN GIÚP NGỦ DỄ HƠN</div>
    <Card t={t} at={T.sameTime - 0.6} i={0} icon={Icon.clock} lines={['CÙNG GIỜ', 'MỖI NGÀY']} />
    <Card t={t} at={T.room - 0.2} i={1} icon={Icon.room} lines={['YÊN TĨNH,', 'TỐI, MÁT']} />
    <Card t={t} at={T.screens - 0.1} i={2} icon={Icon.phone} lines={['TẮT MÀN HÌNH', 'TRƯỚC ≥ 30 PHÚT']} />
    <Tiny style={{right: 24, top: 18}}>Nguồn: CDC, NHS</Tiny>
  </Panel>
);

/* khi nào hỏi bác sĩ, rồi câu chốt */
const Closing = ({t}: {t: number}) => (
  <>
    <Panel t={t} a={S(18) + 0.05} b={T.notWaste - 0.25}>
      <div style={{position: 'absolute', left: 40, top: 110, display: 'flex', alignItems: 'center', gap: 26}}>
        {Icon.doctor}
        <div style={{fontWeight: 900, fontSize: 40, lineHeight: 1.25}}>
          THƯỜNG XUYÊN KHÓ NGỦ?
          <br />
          <span style={{color: RED}}>HÃY TRAO ĐỔI VỚI BÁC SĨ</span>
        </div>
      </div>
      <Tiny style={{right: 24, top: 18}}>Nguồn: CDC</Tiny>
    </Panel>
    <Panel t={t} a={T.notWaste - 0.15} b={E(18) + 0.35}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center', fontWeight: 900, fontSize: 48, lineHeight: 1.25}}>
        NGỦ KHÔNG PHẢI LÀ <span style={{color: ORANGE}}>LÃNG PHÍ</span>
        <div style={{fontSize: 34, color: '#3d6a99', marginTop: 12}}>LÀ LÚC BỘ NÃO LÀM VIỆC THEO CÁCH KHÁC</div>
      </div>
    </Panel>
  </>
);

/* ---------- âm thanh: nhẹ, không âm báo ồn đè lên giọng ---------- */
export const sfxList = (): Sfx[] => [
  {t: 0.3, src: 'sfx/pop-03.wav', v: 0.3},
  {t: T.build, src: 'sfx/whoosh-02.wav', v: 0.22},
  {t: T.skull - 0.3, src: 'sfx/pop-03.wav', v: 0.3},
  {t: T.cerebrum - 0.25, src: 'sfx/whoosh-02.wav', v: 0.22},
  {t: T.frontal, src: 'sfx/pop-01.wav', v: 0.24},
  {t: T.parietal, src: 'sfx/pop-01.wav', v: 0.24},
  {t: T.temporal, src: 'sfx/pop-01.wav', v: 0.24},
  {t: T.occipital, src: 'sfx/pop-01.wav', v: 0.24},
  {t: T.cerebellum - 0.3, src: 'sfx/pop-03.wav', v: 0.26},
  {t: T.stem - 0.3, src: 'sfx/whoosh-02.wav', v: 0.22},
  {t: T.hippo - 0.2, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.meninges, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.vessels, src: 'sfx/pop-03.wav', v: 0.22},
  {t: T.dark, src: 'sfx/whoosh-02.wav', v: 0.16},
  {t: T.deep - 0.45, src: 'sfx/riser-01.wav', v: 0.16},
  {t: S(14), src: 'sfx/whoosh-02.wav', v: 0.2},
  {t: T.glym, src: 'sfx/ping-01.wav', v: 0.14},
  {t: T.party, src: 'sfx/ding-01.wav', v: 0.35},
  ...PILLS.filter((p) => !p.noLine).map((p) => ({t: p.from, src: 'sfx/pop-01.wav', v: 0.2})),
];

export const LapBoNaoOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Hypnogram t={t} />
    <Bars t={t} />
    <Habits t={t} />
    <Closing t={t} />
    {BIGS.map((b, i) => (
      <BigText key={i} b={b} t={t} frame={frame} />
    ))}
    <Captions t={t} tl={timeline} />
    {/* ban đêm nền tối nên đổi watermark sang màu sáng */}
    <div style={{filter: `grayscale(1) brightness(${1 + 8 * night(t)})`}}>
      <Watermark t={t} tl={timeline} />
    </div>
    <Outro t={t} tl={timeline} note="Thêm bài kiến thức ở phần bình luận" />
    <Mix tl={timeline} sfx={sfxList()} />
  </AbsoluteFill>
);

