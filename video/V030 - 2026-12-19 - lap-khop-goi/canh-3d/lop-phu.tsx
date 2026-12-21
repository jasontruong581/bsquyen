/* Lớp phủ 2D của V030 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Hộp tick và nhãn ở cột phải (chủ thể lệch trái); mọi chữ nhãn >= 38px trên khung 1080, dòng nguồn trên thẻ >= 34px;
   phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts). Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, W, clamp01, sm, win, timeline} from './moc';
import {femurDy, rubShake} from './trang-thai';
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
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT KHỚP GỐI', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Hai xương lớn', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Sụn khớp', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Sụn chêm', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Dây chằng chéo', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Dây chằng bên', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Bánh chè và gân', color: ORANGE},
  {from: T.b7 - 0.1, to: S(9) - 0.1, tag: 'BẢN 7', title: 'Màng hoạt dịch', color: ORANGE},
  {from: S(9) - 0.1, to: S(10) - 0.1, tag: 'XONG', title: 'Khớp gối hoàn chỉnh', color: GREEN},
  {from: S(10) - 0.1, to: S(11) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'SỤN KHỚP', title: '', color: TEAL},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'TIẾNG LỤC CỤC', title: '', color: BLUE},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'LƯU Ý', title: 'Khi nào đi khám', color: RED},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'VIỆC BẠN LÀM ĐƯỢC', title: '', color: PURPLE},
  {from: S(15) - 0.1, to: timeline.total + 0.2, tag: 'CHÚC MỪNG', title: '', color: GREEN},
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
  {text: 'Hai xương lớn', marks: [[T.tibia + 1.2, 'ok']]},
  {text: 'Mặt khớp trơn', marks: [[T.rub + 0.35, 'fail'], [T.ice + 1.3, 'ok']]},
  {text: 'Đệm giảm xóc', marks: [[T.cushion + 1.2, 'ok']]},
  {text: 'Giữ trước-sau', marks: [[T.back + 1.0, 'ok']]},
  {text: 'Giữ hai bên', marks: [[T.sway + 1.3, 'ok']]},
  {text: 'Nối cơ đùi', marks: [[T.down + 1.8, 'ok']]},
  {text: 'Bôi trơn khớp', marks: [[T.thin + 0.5, 'ok']]},
];
export const TICK_TIMES = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'ok').map(([at]) => at));
export const FAIL_TIMES = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'fail').map(([at]) => at));
const markAt = (marks: [number, Mark][], t: number): {m: Mark; since: number} => {
  let r: {m: Mark; since: number} = {m: 'none', since: 0};
  for (const [at, m] of marks) if (t >= at) r = {m, since: at};
  return r;
};
const Checklist = ({t, frame}: {t: number; frame: number}) => {
  const k = win(t, T.b1 - 0.4, E(9) + 0.6, 0.45);
  if (k < 0.01) return null;
  const done = ITEMS.filter((it) => markAt(it.marks, t).m === 'ok').length;
  return (
    <div style={{position: 'absolute', right: 24, top: 318, width: 396, padding: '10px 16px 6px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE9F0', marginBottom: 2, whiteSpace: 'nowrap'}}>
        <span>GỐI CẦN</span>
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
/** Điểm cố định (xương chày, dây chằng bên...) */
const M = (x: number, y: number, z = 0) => () => new THREE.Vector3(x, y, z);
/** Điểm gắn vào cụm xương đùi: đi theo độ nhấc và rung của cụm */
const F = (x: number, y: number, z = 0) => (t: number) => new THREE.Vector3(x + rubShake(t), y + femurDy(t), z);
const PINK = '#E0457F';
const KNEE = '#E8702A';
const CART = '#1FA7C9';
const MEN = '#D9892B';
const LIG = '#C98A12';
const GRN = '#1FA878';
const MUS = '#D8433C';
const PILLS: Pill[] = [
  // Bản 1
  {lines: ['XƯƠNG ĐÙI'], from: T.femur - 0.1, to: T.tibia - 0.1, at: F(-1.2, 4.0, 0.2), bg: KNEE},
  {lines: ['XƯƠNG CHÀY'], from: T.tibia - 0.1, to: T.but - 0.1, at: M(0.8, -3.5, 1.4), bg: KNEE},
  {lines: ['HAI ĐẦU XƯƠNG', 'TRẦN CỌ NHAU'], from: T.bare - 0.2, to: S(3) - 0.1, at: M(0.0, 0.1, 3.0), bg: RED},
  // Bản 2
  {lines: ['SỤN KHỚP'], from: T.cart - 0.1, to: T.layer - 0.1, at: M(2.0, 0.1, 2.0), bg: CART},
  {lines: ['PHỦ ĐẦU', 'XƯƠNG ĐÙI'], from: T.layer - 0.1, to: W(3, 'chày') - 0.1, at: F(2.4, 0.0, 1.6), bg: CART},
  {lines: ['PHỦ ĐẦU', 'XƯƠNG CHÀY'], from: W(3, 'chày') - 0.1, to: T.healthy - 0.1, at: M(-2.4, -0.2, 2.0), bg: CART},
  {lines: ['ÍT MA SÁT'], from: T.friction - 0.1, to: E(3) + 0.3, at: M(1.6, 0.1, 2.3), bg: CART},
  // Bản 3
  {lines: ['SỤN CHÊM'], from: T.menisc - 0.1, to: T.each - 0.1, at: M(2.8, 0.2, 0.4), bg: MEN},
  {lines: ['HAI SỤN CHÊM'], from: T.each - 0.1, to: T.cshape - 0.1, at: M(-2.6, 0.2, 0.2), bg: MEN},
  {lines: ['HÌNH CHỮ C'], from: T.cshape - 0.1, to: T.between - 0.1, at: M(2.8, 0.2, -1.6), bg: MEN},
  {lines: ['GIỮA ĐÙI', 'VÀ CHÀY'], from: T.between - 0.1, to: T.cushion - 0.1, at: M(3.0, 0.3, 0.0), bg: MEN},
  {lines: ['ĐỆM', 'GIẢM XÓC'], from: T.cushion - 0.1, to: E(4) + 0.3, at: M(2.8, 0.3, 0.4), bg: MEN},
  // Bản 4
  {lines: ['CHÉO TRƯỚC'], from: T.acl - 0.1, to: T.cross - 0.1, at: M(0.2, 0.9, 0.5), bg: '#D8982B'},
  {lines: ['CHÉO SAU'], from: T.cross - 0.1, to: T.xshape - 0.1, at: M(0.4, 1.6, -1.8), bg: PINK},
  {lines: ['HÌNH CHỮ X'], from: T.xshape - 0.1, to: T.control - 0.1, at: M(0.0, 1.2, -0.6), bg: LIG},
  {lines: ['KIỂM SOÁT', 'TRƯỚC – SAU'], from: T.control - 0.1, to: E(5) + 0.3, at: M(0.1, 1.2, -0.6), bg: LIG},
  // Bản 5
  {lines: ['DÂY CHẰNG BÊN'], from: T.lig - 0.1, to: T.inside - 0.1, at: M(4.1, 0.0, -0.2), bg: GRN},
  {lines: ['BÊN TRONG GỐI'], from: T.inside - 0.1, to: T.outside - 0.1, at: M(4.0, -1.2, -0.2), bg: GRN},
  {lines: ['BÊN NGOÀI GỐI'], from: T.outside - 0.1, to: T.sway - 0.1, at: M(-4.2, -0.4, -1.5), bg: BLUE},
  {lines: ['KHÔNG CHO LẮC', 'QUÁ NHIỀU'], from: T.sway - 0.1, to: E(6) + 0.3, at: M(-4.2, -0.4, -1.5), bg: BLUE},
  // Bản 6
  {lines: ['XƯƠNG BÁNH CHÈ'], from: T.patella - 0.1, to: T.third - 0.1, at: F(-0.8, 1.5, 4.0), bg: '#C8742E'},
  {lines: ['XƯƠNG THỨ BA'], from: T.third - 0.1, to: T.protect - 0.1, at: F(-0.8, 1.5, 4.0), bg: '#C8742E'},
  {lines: ['CHE CHẮN', 'PHÍA TRƯỚC'], from: T.protect - 0.1, to: T.quadTendon - 0.1, at: F(-0.8, 1.5, 4.0), bg: '#C8742E'},
  {lines: ['GÂN CƠ TỨ ĐẦU'], from: T.quadTendon - 0.1, to: T.thighMuscles - 0.1, at: F(-0.6, 6.0, 2.6), bg: '#B58A3E'},
  {lines: ['CƠ MẶT TRƯỚC', 'ĐÙI'], from: T.thighMuscles - 0.1, to: T.pTendon - 0.1, at: F(-1.5, 10.0, 4.6), bg: MUS},
  {lines: ['GÂN BÁNH CHÈ'], from: T.pTendon - 0.1, to: E(7) + 0.3, at: F(-0.7, -3.0, 3.2), bg: '#B58A3E'},
  // Bản 7
  {lines: ['MÀNG HOẠT DỊCH'], from: T.membrane - 0.1, to: T.lined - 0.1, at: M(4.5, 0.9, 0.0), bg: '#C9A227'},
  {lines: ['LÓT GIỮA', 'CÁC XƯƠNG'], from: T.lined - 0.1, to: T.protect7 - 0.1, at: M(4.5, 0.9, 0.0), bg: '#C9A227'},
  {lines: ['BẢO VỆ,', 'BÔI TRƠN'], from: T.protect7 - 0.1, to: T.film - 0.1, at: M(4.5, 0.9, 0.0), bg: '#C9A227'},
  {lines: ['LỚP DỊCH MỎNG'], from: T.film - 0.1, to: E(8) + 0.3, at: M(-2.2, 0.3, 1.8), bg: CART},
  // s9: ráp xong
  {lines: ['HAI XƯƠNG LỚN'], from: T.d1 - 0.15, to: T.d2 - 0.15, at: M(0.5, -3.5, 1.4), bg: KNEE},
  {lines: ['SỤN TRƠN'], from: T.d2 - 0.15, to: T.d3 - 0.15, at: M(2.0, 0.1, 2.0), bg: CART},
  {lines: ['SỤN CHÊM'], from: T.d3 - 0.15, to: T.d4 - 0.15, at: M(2.8, 0.2, 0.4), bg: MEN},
  {lines: ['DÂY CHẰNG'], from: T.d4 - 0.15, to: T.d5 - 0.15, at: M(4.1, 0.0, -0.2), bg: GRN},
  {lines: ['BÁNH CHÈ', 'VÀ GÂN'], from: T.d5 - 0.15, to: T.d6 - 0.15, at: F(-0.8, 1.5, 4.0), bg: '#C8742E'},
  {lines: ['MÀNG BÔI TRƠN'], from: T.d6 - 0.15, to: E(9) + 0.3, at: M(4.5, 0.9, 0.0), bg: '#C9A227'},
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
const Card = ({t, a, b, tag, children, src, color = RED, right = false, width, srcSize = 34}: {t: number; a: number; b: number; tag: string; children: React.ReactNode; src?: string; color?: string; right?: boolean; width?: number; srcSize?: number}) => {
  const k = win(t, a, b, 0.4);
  if (k < 0.01) return null;
  const pos = right ? {right: 24, top: 330 + (1 - k) * -30, width} : (width ? {left: 24, width, top: CARD_TOP + (1 - k) * -30} : {left: 24, right: 24, top: CARD_TOP + (1 - k) * -30});
  return (
    <div style={{position: 'absolute', ...pos, opacity: k, borderRadius: 30, background: 'rgba(255,255,255,0.96)', border: '4px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,0.22)', fontFamily: FONT, color: NAVY, padding: '10px 26px 10px', overflow: 'hidden'}}>
      <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 0.5, color: '#58708E', whiteSpace: 'nowrap'}}>{tag}</div>
      <div style={{fontWeight: 900, color}}>{children}</div>
      {src && <div style={{fontWeight: 600, fontSize: srcSize, color: '#6C7F96', marginTop: 8, whiteSpace: 'nowrap'}}>{src}</div>}
    </div>
  );
};
const Row = ({text, k, color = RED, size = 46, h = 58}: {text: React.ReactNode; k: number; color?: string; size?: number; h?: number}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, height: h, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
    <div style={{width: 18, height: 18, borderRadius: 9, background: color, flex: 'none'}} />
    <div style={{fontWeight: 900, fontSize: size, color: NAVY, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

/** Lưỡi giày trượt băng trên mặt băng (hình minh hoạ cho thẻ sụn) */
const Skate = ({k}: {k: number}) => (
  <svg width={190} height={120} viewBox="0 0 190 120" style={{opacity: k}}>
    <rect x={8} y={92} width={174} height={20} rx={6} fill="#BFE9F7" />
    <path d="M18 100 H172" stroke="#fff" strokeWidth={3} strokeDasharray="12 10" />
    <path d="M36 36 L100 36 L112 62 L148 74 Q158 78 150 86 L30 86 Q22 86 22 78 Z" fill="#2F8FE8" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <path d="M18 92 H164 Q176 92 168 98 H24 Q14 98 18 92 Z" fill="#C9D4E0" stroke={NAVY} strokeWidth={4} />
    <path d="M178 70 h22 M182 82 h22" stroke={NAVY} strokeWidth={4} strokeLinecap="round" opacity={0.5} transform="translate(-30 0)" />
  </svg>
);

const Cards = ({t}: {t: number}) => (
  <>
    {/* s1: đi bộ, lực qua gối khoảng 2 đến 3 lần trọng lượng (thẻ nhỏ ở cột phải, không che khớp) */}
    <Card t={t} a={T.force - 0.3} b={T.design - 0.4} tag="MỖI BƯỚC ĐI BỘ" src="Nguồn: D'Lima, 2012" color={RED} right width={470}>
      <div style={{fontSize: 84, lineHeight: 1.05, whiteSpace: 'nowrap', opacity: sm(t, T.two - 0.45, 0.3)}}>≈ 2–3 lần</div>
      <div style={{fontSize: 40, color: NAVY, lineHeight: 1.15, whiteSpace: 'nowrap', opacity: sm(t, T.force - 0.1, 0.3)}}>trọng lượng cơ thể</div>
      <div style={{fontSize: 36, color: '#58708E', lineHeight: 1.2, whiteSpace: 'nowrap', opacity: sm(t, T.force - 0.1, 0.3)}}>lực truyền qua gối</div>
    </Card>
    {/* s3: sụn khỏe ít ma sát hơn lưỡi giày trượt băng trên băng */}
    <Card t={t} a={T.healthy - 0.4} b={E(3) + 0.4} tag="SỤN KHỎE" src="Nguồn: ĐH Washington, Chỉnh hình" srcSize={30} color={CART} width={596}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: sm(t, T.healthy - 0.35, 0.3)}}>
        <div style={{whiteSpace: 'nowrap'}}>
          <div style={{fontSize: 62, lineHeight: 1.08}}>ÍT MA SÁT HƠN</div>
          <div style={{fontSize: 36, color: NAVY, lineHeight: 1.15, opacity: sm(t, T.skate - 0.3, 0.3)}}>lưỡi giày trượt</div>
          <div style={{fontSize: 36, color: NAVY, lineHeight: 1.15, opacity: sm(t, T.skate - 0.3, 0.3)}}>băng trên băng</div>
        </div>
        <div style={{position: 'absolute', right: 14, bottom: 52, transform: 'scale(0.62)', transformOrigin: 'right bottom'}}><Skate k={sm(t, T.skate - 0.3, 0.3)} /></div>
      </div>
    </Card>
    {/* s10: khớp lớn nhất; xuống cầu thang hơn 3 lần */}
    <Card t={t} a={S(10) + 0.1} b={E(10) + 0.4} tag="KHỚP GỐI" src="Nguồn: Cleveland Clinic; D'Lima, 2012" color={NAVY}>
      <Row k={sm(t, T.biggest - 0.4, 0.3)} text="Khớp lớn nhất cơ thể" color={AMBER} size={50} />
      <div style={{opacity: sm(t, T.stairs - 0.35, 0.3), height: 142, whiteSpace: 'nowrap'}}>
        <div style={{fontSize: 34, color: '#58708E', fontWeight: 800, lineHeight: 1.2}}>XUỐNG CẦU THANG</div>
        <span style={{fontSize: 80, color: RED, lineHeight: 1.05}}>hơn 3 lần</span>
        <span style={{fontSize: 40, color: NAVY}}> trọng lượng cơ thể</span>
      </div>
      <div style={{opacity: sm(t, T.replaced - 0.35, 0.3), fontSize: 34, fontWeight: 700, color: '#6C7F96', whiteSpace: 'nowrap'}}>đo ở người đã thay khớp gối</div>
    </Card>
    {/* s11: sụn không có mạch máu */}
    <Card t={t} a={S(11) + 0.05} b={E(11) + 0.4} tag="SỤN KHỚP" src="Nguồn: Northwestern Medicine" color={NAVY}>
      <Row k={sm(t, T.noVessel - 0.4, 0.3)} text="Không có mạch máu" color={CART} />
      <Row k={sm(t, T.hard - 0.4, 0.3)} text="Tổn thương thì khó lành hơn" color={AMBER} size={44} />
    </Card>
    {/* s12: tiếng lục cục */}
    <Card t={t} a={S(12) + 0.05} b={E(12) + 0.4} tag="TIẾNG LỤC CỤC" src="Nguồn: Cleveland Clinic, NHS" color={NAVY}>
      <Row k={sm(t, W(12, 'Dịch') - 0.3, 0.3)} text="Dịch khớp có chứa khí" color={BLUE} />
      <Row k={sm(t, T.pressure - 0.4, 0.3)} text="Áp suất đổi: túi khí hình thành, dịch chuyển" color={TEAL} size={36} />
      <Row k={sm(t, T.painless - 0.3, 0.3)} text="Không đau, không sưng: thường không đáng lo" color={GREEN} size={36} />
    </Card>
    {/* s13: khi nào đi khám */}
    <Card t={t} a={S(13) + 0.05} b={E(13) + 0.45} tag="HÃY ĐI KHÁM HOẶC HỎI BÁC SĨ NẾU" src="Nguồn: NHS (Anh)" color={NAVY}>
      <Row k={sm(t, T.pain - 0.3, 0.3)} text="Gối kêu kèm đau, sưng" size={42} h={54} />
      <Row k={sm(t, T.lock - 0.3, 0.3)} text="Gối kẹt hoặc khuỵu" size={42} h={54} />
      <Row k={sm(t, T.badSwell - 0.3, 0.3)} text="Gối sưng to, biến dạng" size={42} h={54} />
      <Row k={sm(t, T.weight - 0.3, 0.3)} text="Không đặt chân xuống được" size={42} h={54} />
      <Row k={sm(t, T.weeks - 0.3, 0.3)} text="Đau vài tuần không đỡ" size={42} h={54} />
    </Card>
    {/* s14: việc làm được */}
    <Card t={t} a={S(14) + 0.05} b={E(14) + 0.45} tag="VIỆC BẠN LÀM ĐƯỢC" src="Nguồn: OrthoInfo (AAOS)" color={NAVY}>
      <Row k={sm(t, T.train - 0.3, 0.3)} text="Tập cho cơ nâng đỡ gối khỏe hơn" color={GREEN} size={42} />
      <Row k={sm(t, T.relieve - 0.3, 0.3)} text="Giúp giảm áp lực lên khớp" color={TEAL} size={42} />
      <Row k={sm(t, T.ifPain - 0.3, 0.3)} text="Tập mà đau: dừng và hỏi bác sĩ" color={RED} size={42} />
    </Card>
  </>
);

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [T.force, T.design, 'hình minh hoạ · mũi tên lực vẽ'],
    [T.cart - 0.2, T.menisc - 0.2, 'hình minh hoạ · sụn vẽ lên mặt xương'],
    [T.menisc - 0.2, S(5), 'hình minh hoạ · sụn chêm vẽ'],
    [S(5), S(7), 'hình minh hoạ · dây chằng vẽ'],
    [T.membrane - 0.2, S(9) - 0.1, 'hình minh hoạ · màng và dịch vẽ'],
    [S(9) - 0.1, S(11) - 0.1, 'hình minh hoạ · sụn, sụn chêm, dây chằng vẽ'],
    [S(12) + 0.2, S(13) - 0.1, 'hình minh hoạ · bọt khí vẽ to hơn thật'],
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
    <svg width={96} height={96} viewBox="-60 -60 120 120" style={{position: 'absolute', right: 30, top: 206 + bob, opacity: 0.95 * (1 - sm(t, E(15) - 0.1, 0.4))}}>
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

export const LapKhopGoiOverlay = ({t, frame}: {t: number; frame: number}) => (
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
