/* Lớp phủ 2D của V021 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Hộp tick và nhãn ở cột phải (chủ thể lệch trái); mọi chữ nhãn >= 38px trên khung 1080, dòng nguồn trên thẻ >= 34px;
   phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts). Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, timeline} from './moc';
import {nephWorld, onStage} from './trang-thai';
import {MUSIC, MUSIC_END, MUSIC_END_AT, buildSfx} from '../sfx-map';

const NAVY = '#0b2b57';
const WHITE = '#FFFFFF';
const ORANGE = '#FF8A1F';
const GREEN = '#2FC46B';
const RED = '#FF5A4D';
const BLUE = '#2F8FE8';
const AMBER = '#FFC83D';
const PURPLE = '#9B7BEA';
const TEAL = '#2BC1B0';
const PANEL = 'rgba(6,30,48,0.74)';

const ease = (f: number) => 1 - Math.pow(1 - clamp01(f), 3);
const springIn = (frame: number, t0: number) => spring({frame: frame - Math.round(t0 * FPS), fps: FPS, config: {damping: 13, stiffness: 170}});

/* ---------- tiêu đề "Bản N" ---------- */
type Head = {from: number; to: number; tag: string; title: string; color: string};
const HEADS: Head[] = [
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT QUẢ THẬN', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Thân thận', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Động mạch thận', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Bên trong thận', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Đơn vị lọc', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Tĩnh mạch thận', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Niệu quản', color: ORANGE},
  {from: T.b7 - 0.1, to: S(10) - 0.1, tag: 'BẢN 7', title: 'Bàng quang', color: ORANGE},
  {from: S(10) - 0.1, to: S(11) - 0.1, tag: 'XONG', title: 'Máu vào, nước tiểu ra', color: GREEN},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'THẬN CÒN GIÚP', title: '', color: TEAL},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'BỆNH THẬN MẠN', title: '', color: PURPLE},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'XÉT NGHIỆM', title: '', color: BLUE},
  {from: S(15) - 0.1, to: S(16) - 0.1, tag: 'LƯU Ý', title: 'Hỏi bác sĩ', color: RED},
  {from: S(16) - 0.1, to: timeline.total + 0.2, tag: 'CHÚC MỪNG', title: '', color: GREEN},
];
const Header = ({t, frame}: {t: number; frame: number}) => {
  const h = HEADS.find((x) => t >= x.from && t < x.to);
  if (!h) return null;
  const s = Math.min(1.06, springIn(frame, h.from));
  const out = clamp01((t - (h.to - 0.2)) / 0.2);
  return (
    <div style={{position: 'absolute', left: 26, top: 208, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${s})`, transformOrigin: 'left center', opacity: 1 - out}}>
      <div style={{background: h.color, color: h.color === AMBER ? NAVY : WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 56, padding: '2px 26px', borderRadius: 18, boxShadow: '0 6px 0 rgba(0,0,0,0.28)', letterSpacing: 1, whiteSpace: 'nowrap'}}>{h.tag}</div>
      {h.title && <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: WHITE, textShadow: '0 3px 10px rgba(0,0,0,0.55)', whiteSpace: 'nowrap'}}>{h.title}</div>}
    </div>
  );
};

/* ---------- hộp tick (cột phải) ---------- */
type Mark = 'none' | 'fail' | 'ok';
const ITEMS: {text: string; marks: [number, Mark][]}[] = [
  {text: 'Có thân thận', marks: [[T.spine + 1.0, 'ok']]},
  {text: 'Máu chảy vào', marks: [[T.noBlood + 0.3, 'fail'], [T.flow + 1.3, 'ok']]},
  {text: 'Có bể thận', marks: [[T.gather + 1.4, 'ok']]},
  {text: 'Lọc được máu', marks: [[T.waterOut + 0.9, 'ok']]},
  {text: 'Máu sạch đi ra', marks: [[T.leave + 1.1, 'ok']]},
  {text: 'Dẫn nước tiểu', marks: [[T.carry + 1.4, 'ok']]},
  {text: 'Chứa nước tiểu', marks: [[T.store + 0.5, 'ok']]},
];
export const TICK_TIMES = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'ok').map(([at]) => at));
export const FAIL_TIMES = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'fail').map(([at]) => at));
const markAt = (marks: [number, Mark][], t: number): {m: Mark; since: number} => {
  let r: {m: Mark; since: number} = {m: 'none', since: 0};
  for (const [at, m] of marks) if (t >= at) r = {m, since: at};
  return r;
};
const Checklist = ({t, frame}: {t: number; frame: number}) => {
  const k = win(t, T.b1 - 0.4, E(10) + 0.6, 0.45);
  if (k < 0.01) return null;
  const done = ITEMS.filter((it) => markAt(it.marks, t).m === 'ok').length;
  return (
    <div style={{position: 'absolute', right: 24, top: 318, width: 396, padding: '10px 16px 6px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE9F0', marginBottom: 2, whiteSpace: 'nowrap'}}>
        <span>THẬN CẦN</span>
        <span style={{color: done === 7 ? GREEN : AMBER}}>{done}/7</span>
      </div>
      {ITEMS.map((it, i) => {
        const {m, since} = markAt(it.marks, t);
        const pop = m === 'none' ? 0 : Math.min(1.15, springIn(frame, since));
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 46, fontWeight: 700, fontSize: 36, whiteSpace: 'nowrap', color: m === 'ok' ? WHITE : m === 'fail' ? '#FFB3AB' : '#9DC4CC'}}>
            <div style={{width: 36, height: 36, borderRadius: 11, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: m === 'ok' ? GREEN : m === 'fail' ? RED : 'rgba(255,255,255,0.14)', border: m === 'none' ? '3px dashed rgba(255,255,255,0.45)' : 'none', transform: `scale(${m === 'none' ? 1 : pop})`}}>
              {m === 'ok' && (
                <svg width={24} height={24} viewBox="0 0 28 28">
                  <path d="M4 15 L11 22 L24 6" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - ease((t - since) / 0.3))} />
                </svg>
              )}
              {m === 'fail' && (
                <svg width={22} height={22} viewBox="0 0 26 26">
                  <path d="M5 5 L21 21 M21 5 L5 21" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
                </svg>
              )}
            </div>
            {it.text}
          </div>
        );
      })}
    </div>
  );
};

/* ---------- nhãn có đường chỉ (cột phải, dưới hộp tick) ---------- */
type Pill = {lines: string[]; from: number; to: number; at: (t: number) => THREE.Vector3; bg: string};
const M = (x: number, y: number, z = 0) => () => new THREE.Vector3(x, y, z);
const N = (x: number, y: number, z = 0.5) => () => nephWorld(x, y, z);
const PINK = '#E0457F';
const BROWN = '#B77A1E';
const GOLDBG = '#D6A400';
const KID = '#E8702A';
const PILLS: Pill[] = [
  // Bản 1
  {lines: ['THẬN PHẢI'], from: T.body - 0.1, to: T.bean - 0.1, at: M(-5.4, -2.0, 2.6), bg: KID},
  {lines: ['HÌNH HẠT ĐẬU'], from: T.bean - 0.1, to: T.fist - 0.1, at: M(-5.5, -3.8, 2.4), bg: KID},
  {lines: ['TO CỠ', 'NẮM TAY'], from: T.fist - 0.1, to: T.both - 0.15, at: M(-5.5, -1.0, 2.8), bg: KID},
  {lines: ['THẬN TRÁI'], from: T.both - 0.1, to: T.spine - 0.1, at: M(5.8, 0.5, 1.4), bg: KID},
  {lines: ['CỘT SỐNG'], from: T.spine - 0.1, to: T.but - 0.1, at: M(0.4, 2.0, -2.2), bg: BROWN},
  {lines: ['CHƯA CÓ', 'MÁU VÀO'], from: T.noBlood - 0.2, to: S(3) - 0.1, at: M(-3.2, -0.6, 2.5), bg: RED},
  // Bản 2
  {lines: ['ĐỘNG MẠCH', 'THẬN'], from: T.artery - 0.1, to: T.flow - 0.1, at: M(-1.6, 0.05, 2.6), bg: '#D8433C'},
  {lines: ['MÁU CHƯA LỌC', 'CHẢY VÀO'], from: T.flow - 0.1, to: T.branch - 0.1, at: M(-0.4, 0.3, 2.9), bg: '#D8433C'},
  {lines: ['CHIA NHỎ DẦN'], from: T.branch - 0.1, to: E(3) + 0.3, at: M(-3.7, -0.6, 2.1), bg: '#D8433C'},
  // Bản 3
  {lines: ['VỎ THẬN'], from: T.cortex - 0.1, to: T.medulla - 0.1, at: M(-8.45, -1.2, 0.7), bg: '#D9663F'},
  {lines: ['TỦY THẬN'], from: T.medulla - 0.1, to: T.pelvis - 0.1, at: M(-7.5, 0.4, 0.7), bg: '#B83D55'},
  {lines: ['BỂ THẬN'], from: T.pelvis - 0.1, to: T.gather - 0.1, at: M(-5.7, -1.2, 0.7), bg: GOLDBG},
  {lines: ['GOM', 'NƯỚC TIỂU'], from: T.gather - 0.1, to: T.ureterWord - 0.1, at: M(-5.7, -1.2, 0.7), bg: GOLDBG},
  {lines: ['XUỐNG', 'NIỆU QUẢN'], from: T.ureterWord - 0.1, to: S(5) + 0.1, at: M(-4.0, -1.8, 0.7), bg: GOLDBG},
  // Bản 4
  {lines: ['NEPHRON'], from: T.neph - 0.1, to: T.glom - 0.1, at: N(2.0, -3.0), bg: TEAL},
  {lines: ['CẦU THẬN'], from: T.glom - 0.1, to: T.bloodFlows - 0.1, at: N(0.5, 2.1), bg: '#D8433C'},
  {lines: ['MÁU', 'CHẢY QUA'], from: T.bloodFlows - 0.1, to: T.waterOut - 0.1, at: N(-0.8, 2.2), bg: '#D8433C'},
  {lines: ['NƯỚC, CHẤT THẢI', 'LỌT SANG ỐNG'], from: T.waterOut - 0.1, to: T.tubuleIn - 0.1, at: N(0.2, 0.2), bg: BLUE},
  {lines: ['ỐNG THẬN'], from: T.tubuleIn - 0.1, to: T.giveBack - 0.1, at: N(0.1, -2.6), bg: GOLDBG},
  {lines: ['TRẢ LẠI NƯỚC', 'CHO MÁU'], from: T.giveBack - 0.1, to: T.mineral - 0.1, at: N(0.6, -1.0), bg: BLUE},
  {lines: ['TRẢ KHOÁNG,', 'DƯỠNG CHẤT'], from: T.mineral - 0.1, to: T.rest - 0.1, at: N(0.1, -2.4), bg: GREEN},
  {lines: ['NƯỚC TIỂU'], from: T.rest - 0.1, to: S(7) - 0.2, at: N(3.2, -5.0), bg: GOLDBG},
  // Bản 5
  {lines: ['TĨNH MẠCH', 'THẬN'], from: T.vein - 0.1, to: T.filtered - 0.1, at: M(-2.3, -1.0, 2.3), bg: BLUE},
  {lines: ['MÁU ĐÃ LỌC', 'RỜI THẬN'], from: T.filtered - 0.1, to: T.back - 0.1, at: M(-2.0, -1.0, 2.6), bg: BLUE},
  {lines: ['QUAY LẠI', 'DÒNG MÁU'], from: T.back - 0.1, to: E(7) + 0.3, at: M(-1.15, 3.0, 3.2), bg: BLUE},
  // Bản 6
  {lines: ['NIỆU QUẢN'], from: T.ureter - 0.1, to: T.carry - 0.1, at: M(-3.3, -9.5, 2.9), bg: GOLDBG},
  {lines: ['ĐƯA NƯỚC TIỂU', 'XUỐNG'], from: T.carry - 0.1, to: T.toBladder - 0.1, at: M(-3.3, -12.5, 3.4), bg: GOLDBG},
  {lines: ['BÀNG QUANG'], from: T.toBladder - 0.1, to: E(8) + 0.3, at: M(0.1, -22.0, 3.4), bg: '#E8806A'},
  // Bản 7
  {lines: ['BÀNG QUANG'], from: T.bladder - 0.1, to: T.store - 0.1, at: M(0.1, -22.2, 3.6), bg: '#E8806A'},
  {lines: ['CHỨA', 'NƯỚC TIỂU'], from: T.store - 0.1, to: E(9) + 0.3, at: M(0.1, -22.8, 2.4), bg: '#E8806A'},
  // s10: một vòng đi hết đường
  {lines: ['ĐỘNG MẠCH'], from: T.pArtery - 0.15, to: T.pFilter - 0.1, at: M(-1.6, 0.05, 2.6), bg: '#D8433C'},
  {lines: ['LỌC Ở THẬN'], from: T.pFilter - 0.1, to: T.pVein - 0.15, at: M(-5.5, -2.0, 2.6), bg: TEAL},
  {lines: ['TĨNH MẠCH'], from: T.pVein - 0.15, to: T.pUrine - 0.15, at: M(-2.0, -1.0, 2.6), bg: BLUE},
  {lines: ['NIỆU QUẢN'], from: T.pUrine - 0.15, to: T.pBladder - 0.15, at: M(-3.3, -9.5, 2.9), bg: GOLDBG},
  {lines: ['BÀNG QUANG'], from: T.pBladder - 0.15, to: E(10) + 0.3, at: M(0.1, -22.0, 3.4), bg: '#E8806A'},
];
const FS = 38;
const LH = 44;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = Math.min(1.08, springIn(frame, p.from));
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, p.at(t));
  const w = Math.max(...p.lines.map((l) => l.length)) * FS * 0.68 + 44;
  const h = p.lines.length * LH + 24;
  const right = 24;
  const left = 1080 - right - w;
  const cy = Math.max(770 + h / 2, Math.min(1090 - h / 2, a.y));
  const sc = s * (1 - out);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <g opacity={Math.min(1, s)}>
          <line x1={a.x} y1={a.y} x2={left} y2={cy} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <line x1={a.x} y1={a.y} x2={left} y2={cy} stroke={NAVY} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={a.x} cy={a.y} r={12} fill="#fff" stroke={NAVY} strokeWidth={4} />
        </g>
      </svg>
      <div style={{position: 'absolute', left, top: cy - h / 2, width: w, height: h, transform: `scale(${sc})`, transformOrigin: 'right center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: p.bg, border: '4px solid #fff', borderRadius: 24, boxShadow: '0 6px 0 rgba(0,0,0,0.3)', fontFamily: FONT, fontWeight: 900, fontSize: FS, lineHeight: `${LH}px`, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 0.5, textShadow: '0 2px 0 rgba(0,0,0,0.3)'}}>
        {p.lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </>
  );
};
export const PILL_TIMES = PILLS.map((p) => p.from);

/* ---------- thẻ thông tin: dòng nhỏ viết hoa, ý lớn, dòng nguồn ---------- */
const CARD_TOP = 300;
const Card = ({t, a, b, tag, children, src, color = RED, right = false, width}: {t: number; a: number; b: number; tag: string; children: React.ReactNode; src?: string; color?: string; right?: boolean; width?: number}) => {
  const k = win(t, a, b, 0.4);
  if (k < 0.01) return null;
  const pos = right ? {right: 24, top: 780 + (1 - k) * -30, width} : {left: 24, right: 24, top: CARD_TOP + (1 - k) * -30};
  return (
    <div style={{position: 'absolute', ...pos, opacity: k, borderRadius: 30, background: 'rgba(255,255,255,0.96)', border: '4px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,0.22)', fontFamily: FONT, color: NAVY, padding: '10px 26px 10px', overflow: 'hidden'}}>
      <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 0.5, color: '#58708E', whiteSpace: 'nowrap'}}>{tag}</div>
      <div style={{fontWeight: 900, color}}>{children}</div>
      {src && <div style={{fontWeight: 600, fontSize: 34, color: '#6C7F96', marginTop: 8, whiteSpace: 'nowrap'}}>{src}</div>}
    </div>
  );
};
const Row = ({text, k, color = RED, size = 46, h = 58}: {text: React.ReactNode; k: number; color?: string; size?: number; h?: number}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, height: h, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
    <div style={{width: 18, height: 18, borderRadius: 9, background: color, flex: 'none'}} />
    <div style={{fontWeight: 900, fontSize: size, color: NAVY, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

const Cards = ({t}: {t: number}) => (
  <>
    {/* s5: khoảng một triệu nephron mỗi thận (thẻ nhỏ ở cột phải, không che nephron) */}
    <Card t={t} a={T.million - 0.4} b={T.glom - 0.3} tag="MỖI THẬN CÓ KHOẢNG" src="Nguồn: NIDDK (NIH)" color={TEAL} right width={420}>
      <div style={{fontSize: 84, lineHeight: 1.05, whiteSpace: 'nowrap', opacity: sm(t, T.million - 0.45, 0.3)}}>≈ 1 triệu</div>
      <div style={{fontSize: 46, color: NAVY, lineHeight: 1.15, whiteSpace: 'nowrap', opacity: sm(t, T.million - 0.4, 0.3)}}>nephron</div>
    </Card>
    {/* s11: 140 lít và 1 đến 2 lít */}
    <Card t={t} a={T.n140 - 0.55} b={E(11) + 0.4} tag="MỖI NGÀY, THẬN KHỎE LỌC" src="Nguồn: NIDDK (NIH), đổi từ 150 quart" color={NAVY}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 110, opacity: sm(t, T.n140 - 0.5, 0.3), whiteSpace: 'nowrap'}}>
        <span style={{fontSize: 84, color: RED}}>≈ 140 lít</span>
        <span style={{fontSize: 42, color: NAVY, lineHeight: 1.1}}>máu được lọc</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 100, opacity: sm(t, T.n1 - 0.5, 0.3), whiteSpace: 'nowrap'}}>
        <span style={{fontSize: 70, color: GOLDBG}}>1–2 lít</span>
        <span style={{fontSize: 42, color: NAVY, lineHeight: 1.1}}>thành nước tiểu</span>
      </div>
    </Card>
    {/* s12: cân bằng nước và muối khoáng */}
    <Card t={t} a={S(12) + 0.05} b={E(12) + 0.4} tag="THẬN CÒN GIÚP" src="Nguồn: NIDDK (NIH)" color={NAVY}>
      <Row k={sm(t, T.water - 0.35, 0.3)} text="Cân bằng nước trong máu" color={BLUE} />
      <Row k={sm(t, T.salt - 0.35, 0.3)} text="Cân bằng muối khoáng" color={TEAL} />
      <Row k={sm(t, T.nerve - 0.35, 0.3)} text="Để thần kinh, cơ hoạt động" color={GREEN} size={42} />
    </Card>
    {/* s13: 14% và 87% (CDC) */}
    <Card t={t} a={S(13) + 0.05} b={E(13) + 0.4} tag="HOA KỲ, ƯỚC TÍNH" src="Nguồn: CDC (Hoa Kỳ)" color={PURPLE}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 112, whiteSpace: 'nowrap', opacity: sm(t, T.n14 - 0.5, 0.3)}}>
        <span style={{fontSize: 92, lineHeight: 1.05}}>14%</span>
        <span style={{fontSize: 40, color: NAVY, lineHeight: 1.12}}>người trưởng thành<br />có bệnh thận mạn</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 112, whiteSpace: 'nowrap', opacity: sm(t, T.n87 - 0.5, 0.3)}}>
        <span style={{fontSize: 92, lineHeight: 1.05, color: ORANGE}}>87%</span>
        <span style={{fontSize: 40, color: NAVY, lineHeight: 1.12}}>trong số đó không<br />biết mình có bệnh</span>
      </div>
    </Card>
    {/* s14: không triệu chứng sớm, xét nghiệm */}
    <Card t={t} a={S(14) + 0.05} b={E(14) + 0.4} tag="BỆNH THẬN GIAI ĐOẠN SỚM" src="Nguồn: NIDDK (NIH)" color={NAVY}>
      <Row k={sm(t, T.noSym - 0.4, 0.3)} text="Thường không có triệu chứng" color={ORANGE} size={44} />
      <Row k={sm(t, T.bloodTest - 0.4, 0.3)} text="Máu: creatinine, ước tính mức lọc" color={BLUE} size={40} />
      <Row k={sm(t, T.urineTest - 0.4, 0.3)} text="Nước tiểu: tìm an-bu-min" color={GOLDBG} size={44} />
    </Card>
    {/* s15: nhóm nên hỏi bác sĩ */}
    <Card t={t} a={S(15) + 0.05} b={E(15) + 0.45} tag="HỎI BÁC SĨ VỀ XÉT NGHIỆM THẬN NẾU CÓ" src="Nguồn: NIDDK (NIH)" color={NAVY}>
      <Row k={sm(t, T.diabetes - 0.3, 0.3)} text="Đái tháo đường (kiểm tra mỗi năm)" size={40} />
      <Row k={sm(t, T.hbp - 0.3, 0.3)} text="Tăng huyết áp" />
      <Row k={sm(t, T.heart - 0.3, 0.3)} text="Bệnh tim" />
      <Row k={sm(t, T.family - 0.3, 0.3)} text="Người nhà từng suy thận" />
    </Card>
  </>
);

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [T.spine - 0.2, T.noBlood, 'hình minh hoạ · cột sống vẽ'],
    [T.flow - 0.3, E(3) + 0.2, 'hình minh hoạ · hạt máu vẽ'],
    [T.inside + 0.2, S(5) + 0.4, 'hình minh hoạ · vỏ, tủy vẽ trên mặt cắt thận'],
    [S(5) + 0.4, E(6) + 0.2, 'hình minh hoạ · phóng to một nephron'],
    [E(6) + 0.2, S(7) - 0.2, 'hình minh hoạ · mặt cắt thận'],
    [T.filtered - 0.3, E(7) + 0.2, 'hình minh hoạ · hạt máu vẽ'],
    [T.carry - 0.8, E(9) + 0.2, 'hình minh hoạ · hạt nước tiểu vẽ'],
    [T.pArtery - 0.3, T.pBladder + 1.5, 'hình minh hoạ · các hạt vẽ thêm'],
  ];
  const it = items.find(([a, b]) => t >= a && t < b);
  if (!it) return null;
  const k = win(t, it[0], it[1], 0.3);
  return (
    <div style={{position: 'absolute', left: 24, top: 1088, opacity: k * 0.95, background: 'rgba(0,0,0,0.38)', color: '#E6F7FF', borderRadius: 14, padding: '2px 16px', fontFamily: FONT, fontWeight: 600, fontSize: 38, whiteSpace: 'nowrap'}}>
      {it[2]}
    </div>
  );
};

/* ---------- Nô-nô: biểu tượng nhỏ ở góc, chỉ là thương hiệu ---------- */
const Nono = ({t}: {t: number}) => {
  const bob = Math.sin(t * 2.6) * 3;
  return (
    <svg width={96} height={96} viewBox="-60 -60 120 120" style={{position: 'absolute', right: 30, top: 206 + bob, opacity: 0.95 * (1 - sm(t, E(16) - 0.1, 0.4))}}>
      {[0.55, 1.05, 2.1, 2.6].map((a, i) => (
        <ellipse key={i} cx={Math.cos(a) * 46} cy={-Math.sin(a) * 42} rx={11} ry={20} fill="#FFD23C" stroke="#B58A00" strokeWidth={4} transform={`rotate(${-(a * 57.3) + 90} ${Math.cos(a) * 46} ${-Math.sin(a) * 42})`} />
      ))}
      <ellipse cx={0} cy={0} rx={40} ry={37} fill="#FFD23C" stroke="#B58A00" strokeWidth={5} />
      <ellipse cx={-14} cy={-6} rx={7} ry={9} fill="#fff" />
      <ellipse cx={14} cy={-6} rx={7} ry={9} fill="#fff" />
      <circle cx={-13} cy={-4} r={4} fill="#101820" />
      <circle cx={15} cy={-4} r={4} fill="#101820" />
      <path d="M -11 12 Q 0 22 11 12" fill="none" stroke="#2B0B0E" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};

export const LapQuaThanOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Header t={t} frame={frame} />
    <Checklist t={t} frame={frame} />
    <Cards t={t} />
    <Disclaimer t={t} />
    <Nono t={t} />
    <Captions t={t} tl={timeline} />
    <Watermark t={t} tl={timeline} />
    <Outro t={t} tl={timeline} note="Cùng khám phá cơ thể qua từng video" />
    <Mix tl={timeline} music={MUSIC} musicEnd={MUSIC_END} musicEndAt={MUSIC_END_AT} sfx={buildSfx({ticks: TICK_TIMES, fails: FAIL_TIMES, pills: PILL_TIMES})} />
  </AbsoluteFill>
);

export const _unused = [onStage];
