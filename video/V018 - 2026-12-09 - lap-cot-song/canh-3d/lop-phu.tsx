/* Lớp phủ 2D của V018: nhãn có đường chỉ tới đúng bộ phận, chữ lớn cam viền trắng, các bảng ở nửa dưới khung lúc cột sống nằm chéo ở phần trên
   (số liệu, thói quen, khi nào đi khám), nền trời, phụ đề, watermark, màn kết. Nhãn nằm trong vùng an toàn Reels (y 235-1090, lề 24px), trên phụ đề;
   nhãn bám theo mốc lời đọc (moc.ts). Số trên nhãn và bảng luôn khớp với số trong lời đọc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT, layoutLabel} from '../../src/common/overlays';
import {Mix, type Sfx} from '../../src/common/mix';
import * as G from './cot-song';
import {MAG_POS} from './dung-canh';
import {kappaAt, mascAt, sigmaAt, STACK0} from './hanh-trinh';
import {project} from './may-quay';
import {T, E, S, clamp01, sm, timeline, win} from './moc';

const NAVY = '#123b63';
const ORANGE = '#FF8A1F';
const BLUE = '#2F6FD0';
const SKY = '#4F8FD8';
const DEEP = '#1F4FA8';
const GREEN = '#2E9D4C';
const AMBER = '#B88A00';
const PINK = '#D8567F';
const PURPLE = '#7B52C8';
const RED = '#D9323F';

const {V} = G;
/** Điểm trên cột sống ở độ cao y (toạ độ cột sống), lệch ngang x và lệch ra trước zOff; theo đường cong hiện tại */
const sp = (y: number, zOff = 0, x = 0) => (t: number) => G.toWorld(y, x, 0, zOff, kappaAt(t), sigmaAt(t));
const fixed = (x: number, y: number, z: number) => {
  const v = V(x, y, z);
  return () => v;
};

type Pill = {text: string; from: number; to: number; at: (t: number) => THREE.Vector3; side: 1 | -1; dy?: number; dx?: number; bg: string};
export const PILLS: Pill[] = [
  // s2
  {text: '1 ĐỐT SỐNG', from: T.vertebra - 0.1, to: T.cannot - 0.1, at: (t) => mascAt(t).p, side: 1, dy: -330, bg: BLUE},
  {text: 'KHÔNG CÚI, KHÔNG XOAY ĐƯỢC', from: T.cannot - 0.1, to: S(3) - 0.15, at: (t) => mascAt(t).p, side: 1, dy: -330, bg: PURPLE},
  // s3
  {text: '24 ĐỐT SỐNG DI ĐỘNG', from: T.n24 + 0.3, to: T.n7 - 0.1, at: sp(-13.4, 0.6), side: 1, dy: -120, bg: ORANGE},
  {text: '7 ĐỐT SỐNG CỔ', from: T.n7 - 0.1, to: T.n12 - 0.2, at: sp(-2.4, 0.6), side: 1, dy: 40, bg: SKY},
  {text: '12 ĐỐT SỐNG NGỰC', from: T.n12 - 0.1, to: T.n5 - 0.3, at: sp(-10.0, 0.6), side: 1, dy: 0, bg: BLUE},
  {text: '5 ĐỐT SỐNG THẮT LƯNG', from: T.n5 - 0.1, to: S(4) - 0.15, at: sp(-19.0, 0.6), side: -1, dy: 0, bg: DEEP},
  // s4
  {text: 'XƯƠNG CỌ VÀO XƯƠNG', from: T.rub + 0.1, to: S(4) + 2.55, at: sp(-18.6, 0.8), side: 1, dy: -260, bg: PURPLE},
  {text: 'ĐĨA ĐỆM', from: T.disc - 0.2, to: T.outer - 0.1, at: () => MAG_POS, side: -1, dy: -260, bg: GREEN},
  {text: 'VỎ DAI CHẮC', from: T.outer - 0.1, to: T.core - 0.15, at: () => MAG_POS.clone().add(V(2.6, 0.5, 1.4)), side: 1, dy: -230, bg: GREEN},
  {text: 'LÕI MỀM', from: T.core - 0.15, to: S(5) - 0.3, at: () => MAG_POS.clone().add(V(0, 0.5, 0.6)), side: -1, dy: -260, bg: '#3FA566'},
  // s5
  {text: 'ĐĨA THẮT LƯNG: DÀY NHẤT', from: T.lumbarDisc - 0.2, to: T.neckDisc - 0.15, at: sp(G.discY(21), 1.3), side: 1, dy: -180, bg: ORANGE},
  {text: 'Ở CỔ: MỎNG', from: T.neckDisc - 0.1, to: S(6) - 0.2, at: sp(G.discY(3), 0.9), side: 1, dy: -150, bg: ORANGE},
  // s6
  {text: 'XƯƠNG CÙNG: 5 ĐỐT DÍNH LIỀN', from: T.sacrum - 0.1, to: T.coccyx - 0.15, at: sp(G.SAC_Y, 0.2, 1.4), side: 1, dy: -250, bg: DEEP},
  {text: 'XƯƠNG CỤT: 4 ĐỐT', from: T.coccyx - 0.1, to: T.base - 0.15, at: sp(G.COC_Y, 0.2, 0.4), side: 1, dy: -210, bg: DEEP},
  {text: 'NỀN VỮNG', from: T.base - 0.1, to: S(7) - 0.2, at: sp(G.SAC_Y + 0.4, 0.2, 1.4), side: 1, dy: -250, bg: GREEN},
  // s7
  {text: 'THẲNG ĐUỘT → CỨNG', from: T.straight - 0.2, to: T.curve - 0.1, at: sp(-13.4, 0.6), side: 1, dy: -380, bg: PURPLE},
  {text: 'CONG CỔ', from: T.curve + 1.35, to: S(8) - 0.15, at: sp(-2.5, 1.4), side: 1, dy: 20, bg: SKY},
  {text: 'CONG NGỰC', from: T.curve + 1.45, to: S(8) - 0.15, at: sp(-10.5, -1.4), side: -1, dy: 0, bg: BLUE},
  {text: 'CONG THẮT LƯNG', from: T.curve + 1.55, to: S(8) - 0.15, at: sp(-19.8, 3.0), side: 1, dy: 0, bg: DEEP},
  // s8
  {text: 'DÂY CHẰNG', from: T.lig - 0.1, to: T.front - 0.3, at: sp(-6.0, 0.9), side: 1, dy: -200, bg: ORANGE},
  {text: 'DÂY CHẰNG TRƯỚC', from: T.front - 0.3, to: T.back - 0.15, at: sp(-9.0, 0.9), side: 1, dy: -210, bg: ORANGE},
  {text: 'DÂY CHẰNG SAU', from: T.back - 0.15, to: S(9) - 0.1, at: sp(-12.0, -0.9), side: -1, dy: -220, bg: AMBER},
  // s9
  {text: 'CƠ LƯNG', from: T.muscles - 0.1, to: T.abs - 0.25, at: sp(-15.0, -3.0, 1.2), side: -1, dy: -140, bg: PINK},
  {text: 'CƠ BỤNG', from: T.abs - 0.25, to: T.hug - 0.2, at: fixed(0.92, -15.2, G.ABS_Z + 0.5), side: 1, dy: -160, bg: PINK},
  {text: 'ÔM QUANH CỘT SỐNG', from: T.hug - 0.2, to: S(9) + 4.9, at: sp(-17.0, 0.9), side: 1, dy: -260, bg: PINK},
  {text: 'GIỮ ĐƯỜNG CONG TỰ NHIÊN', from: S(9) + 5.0, to: S(10) - 0.3, at: sp(-19.8, 3.1), side: 1, dy: -260, bg: GREEN},
  // s10
  {text: 'ỐNG SỐNG RỖNG', from: T.canal - 0.1, to: T.cord - 0.2, at: sp(-5.0, -0.6), side: 1, dy: -200, bg: BLUE},
  {text: 'TỦY SỐNG', from: T.cord - 0.1, to: T.main - 0.1, at: sp(-7.0, -0.9), side: 1, dy: -190, bg: AMBER},
  {text: 'NỐI NÃO VỚI CƠ THỂ', from: T.main - 0.1, to: T.endL1 - 0.2, at: sp(-3.0, -0.9), side: 1, dy: -190, bg: AMBER},
  {text: 'ĐẾN KHOẢNG ĐỐT THẮT LƯNG 1', from: T.endL1 - 0.1, to: S(11) - 0.1, at: sp(G.SPECS[19].y - 0.1, -0.9), side: 1, dy: -230, bg: ORANGE},
  // s11
  {text: '31 CẶP DÂY THẦN KINH', from: T.n31 - 0.2, to: T.gap - 0.15, at: sp(-5.5, -0.5, 1.4), side: 1, dy: -230, bg: AMBER},
  {text: 'RA QUA KHE GIỮA CÁC ĐỐT', from: T.gap - 0.1, to: T.gap + 1.5, at: sp(-14.0, -0.3, 1.6), side: 1, dy: -230, bg: AMBER},
  {text: 'ĐI KHẮP CƠ THỂ', from: T.gap + 1.6, to: S(12) - 0.1, at: sp(-16.5, 0.2, 3.0), side: 1, dy: -230, bg: AMBER},
  // s13
  {text: 'NGỒI SAI TƯ THẾ', from: T.badPosture - 0.2, to: T.standUp - 0.25, at: sp(-10.0, -2.0), side: -1, dy: -260, bg: PURPLE},
];

const PILL_H = 74;
const FS = 40;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = spring({frame: frame - Math.round(p.from * FPS), fps: FPS, config: {damping: 12, stiffness: 170}});
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, p.at(t));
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
  {text: 'NGỒI CẢ NGÀY LÀ LƯNG KÊU?', from: 0.15, to: S(2) - 0.2, y: 270},
  {text: 'CHÚC MỪNG!', from: T.party + 0.1, to: E(15) + 0.9, y: 245},
  {text: 'BẠN VỪA LẮP XONG CỘT SỐNG!', from: T.party + 0.9, to: E(15) + 0.9, size: 44, y: 365},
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

/* ---------- nền: trời xanh nhạt có hạt tròn trôi, vòng sáng ở giữa ---------- */
const BUBBLES = Array.from({length: 16}, (_, i) => ({x: (i * 173) % 1000, y: (i * 311) % 1920, r: 8 + ((i * 37) % 26), sp: 10 + ((i * 13) % 17), ph: i}));
export const Sky = ({t}: {t: number}) => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #e3f3ff 0%, #bfe0fb 55%, #98c7f3 100%)'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <circle cx={540} cy={680} r={400 + 20 * Math.sin(t * 0.8)} fill="rgba(255,255,255,0.24)" />
      <circle cx={540} cy={680} r={540 + 30 * Math.sin(t * 0.8 + 1)} fill="none" stroke="rgba(255,255,255,0.38)" strokeWidth={6} />
      {BUBBLES.map((b, i) => (
        <circle key={i} cx={b.x + 28 * Math.sin(t * 0.5 + b.ph)} cy={(((b.y - t * b.sp) % 1920) + 1920) % 1920} r={b.r} fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.45)" strokeWidth={2} />
      ))}
    </svg>
  </>
);

/* ---------- bảng ở nửa dưới khung (cột sống nằm chéo ở phần trên) ---------- */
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

/* số liệu toàn cầu: 619 triệu người đau thắt lưng năm 2020 (GBD 2021, Lancet Rheumatology) */
const Numbers = ({t}: {t: number}) => {
  const k1 = sm(t, T.n619 - 0.5, 0.5);
  const k2 = sm(t, T.common + 0.8, 0.5);
  return (
    <Panel t={t} a={T.know - 0.2} b={E(12) + 0.45}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', fontWeight: 900, fontSize: 30, opacity: sm(t, T.know, 0.4)}}>ĐAU THẮT LƯNG TRÊN THẾ GIỚI, NĂM 2020</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 58, textAlign: 'center', fontWeight: 900, fontSize: 82, lineHeight: 1.1, color: RED, whiteSpace: 'nowrap', opacity: k1, transform: `scale(${0.9 + 0.1 * k1})`}}>≈ 619 TRIỆU NGƯỜI</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 156, textAlign: 'center', fontWeight: 800, fontSize: 31, color: '#4a6177', opacity: k2, transform: `translateY(${(1 - k2) * 20}px)`}}>NGUYÊN NHÂN HÀNG ĐẦU GÂY HẠN CHẾ SINH HOẠT</div>
      <Tiny style={{left: 0, right: 0, top: 203, textAlign: 'center'}}>Nguồn: GBD 2021 (Lancet Rheumatology, 2023)</Tiny>
    </Panel>
  );
};

/* thói quen vận động (NHS) */
const Icon = {
  stand: (
    <svg width={86} height={86} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <path d="M 0 24 L 0 -22 M -16 -8 L 0 -24 L 16 -8" fill="none" stroke={GREEN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  walk: (
    <svg width={86} height={86} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <circle cx={4} cy={-24} r={9} fill={ORANGE} />
      <path d="M 4 -12 L -2 8 L 14 18 M -2 8 L -16 18 M 4 -12 L 20 -2 M 4 -12 L -12 -2" fill="none" stroke={NAVY} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  move: (
    <svg width={86} height={86} viewBox="-55 -55 110 110">
      <circle r={44} fill="#fff" stroke={NAVY} strokeWidth={7} />
      <path d="M -26 10 q 13 -34 26 0 t 26 0" fill="none" stroke={ORANGE} strokeWidth={9} strokeLinecap="round" />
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
  <Panel t={t} a={T.standUp - 0.3} b={E(13) + 0.3}>
    <div style={{position: 'absolute', left: 30, top: 12, fontWeight: 900, fontSize: 32}}>TỐT CHO LƯNG</div>
    <Card t={t} at={T.standUp - 0.1} i={0} icon={Icon.stand} lines={['ĐỨNG DẬY']} />
    <Card t={t} at={W13('đi')} i={1} icon={Icon.walk} lines={['ĐI LẠI']} />
    <Card t={t} at={W13('vận')} i={2} icon={Icon.move} lines={['VẬN ĐỘNG', 'NHẸ']} />
    <Tiny style={{right: 24, top: 18}}>Nguồn: NHS, NIAMS</Tiny>
  </Panel>
);
const Closing = ({t}: {t: number}) => (
  <Panel t={t} a={S(14) + 0.1} b={E(14) + 0.35}>
    <div style={{position: 'absolute', left: 40, top: 52, display: 'flex', alignItems: 'center', gap: 26}}>
      {Icon.doctor}
      <div style={{fontWeight: 900, fontSize: 38, lineHeight: 1.25}}>
        ĐAU KÉO DÀI, KÈM TÊ HOẶC YẾU CHÂN?
        <br />
        <span style={{color: RED}}>NÊN ĐI KHÁM</span>
      </div>
    </div>
    <Tiny style={{right: 24, top: 18}}>Nguồn: NIAMS, NHS</Tiny>
  </Panel>
);

function W13(prefix: string) {
  const norm = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
  const sc = timeline.scenes[12];
  const w = sc.words.filter((x) => x.t0 > T.standUp).find((x) => norm(x.text).startsWith(norm(prefix)));
  return (w ? w.t0 : T.standUp) - 0.15;
}

/* ---------- âm thanh: nhẹ, không âm báo ồn đè lên giọng ---------- */
export const sfxList = (): Sfx[] => [
  {t: 0.3, src: 'sfx/pop-03.wav', v: 0.3},
  {t: 0.2, src: 'sfx/whoosh-02.wav', v: 0.2},
  {t: T.vertebra - 0.1, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.cannot, src: 'sfx/click-01.wav', v: 0.2},
  {t: STACK0, src: 'sfx/whoosh-02.wav', v: 0.22},
  {t: STACK0 + 0.6, src: 'sfx/pop-03.wav', v: 0.18},
  {t: STACK0 + 1.3, src: 'sfx/pop-03.wav', v: 0.18},
  {t: T.n7, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.n12, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.n5, src: 'sfx/ping-01.wav', v: 0.16},
  {t: T.rub, src: 'sfx/click-01.wav', v: 0.2},
  {t: T.disc - 2.3, src: 'sfx/whoosh-02.wav', v: 0.2},
  {t: T.disc, src: 'sfx/pop-01.wav', v: 0.24},
  {t: T.thick, src: 'sfx/pop-01.wav', v: 0.2},
  {t: T.sacrum - 0.3, src: 'sfx/whoosh-02.wav', v: 0.22},
  {t: T.coccyx - 0.3, src: 'sfx/pop-03.wav', v: 0.22},
  {t: T.curve, src: 'sfx/riser-01.wav', v: 0.14},
  {t: T.lig, src: 'sfx/whoosh-02.wav', v: 0.16},
  {t: T.muscles, src: 'sfx/pop-03.wav', v: 0.24},
  {t: T.hug, src: 'sfx/whoosh-02.wav', v: 0.18},
  {t: T.cord, src: 'sfx/ping-01.wav', v: 0.2},
  {t: T.n31, src: 'sfx/riser-01.wav', v: 0.14},
  {t: T.standUp, src: 'sfx/pop-01.wav', v: 0.22},
  {t: T.party, src: 'sfx/ding-01.wav', v: 0.35},
  ...PILLS.map((p) => ({t: p.from, src: 'sfx/pop-01.wav', v: 0.14})),
];

export const LapCotSongOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Numbers t={t} />
    <Habits t={t} />
    <Closing t={t} />
    {BIGS.map((b, i) => (
      <BigText key={i} b={b} t={t} frame={frame} />
    ))}
    <Captions t={t} tl={timeline} />
    <Watermark t={t} tl={timeline} />
    <Outro t={t} tl={timeline} note="Cùng khám phá cơ thể qua từng video" />
    <Mix tl={timeline} sfx={sfxList()} />
  </AbsoluteFill>
);
