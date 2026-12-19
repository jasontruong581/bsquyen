/* Lớp phủ 2D của V029 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Hộp tick và nhãn ở cột phải (chủ thể lệch trái); mọi chữ nhãn >= 38px trên khung 1080, dòng nguồn trên thẻ >= 34px;
   phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts). Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, timeline} from './moc';
import {STAGE_P} from './trang-thai';
import * as H from './hinh';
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
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT LÁ PHỔI', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Khí quản', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Phế quản gốc', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Cây phế quản', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Phế nang', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Màng phổi', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Cơ hoành', color: ORANGE},
  {from: T.b7 - 0.1, to: S(9) - 0.1, tag: 'BẢN 7', title: 'Lông chuyển', color: ORANGE},
  {from: S(9) - 0.1, to: S(10) - 0.1, tag: 'XONG', title: 'Khí vào, bụi ra', color: GREEN},
  {from: S(10) - 0.1, to: S(11) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'SÂN TENNIS?', title: '', color: AMBER},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'KHÓI THUỐC', title: 'Nhắm vào bản 7', color: RED},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'TIN VUI', title: '', color: GREEN},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'ĐI KHÁM', title: '', color: BLUE},
  {from: S(15) - 0.1, to: S(16) - 0.1, tag: 'LƯU Ý', title: 'Hỏi bác sĩ', color: PURPLE},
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
  {text: 'Dẫn khí vào', marks: [[T.enter + 0.9, 'ok']]},
  {text: 'Chia hai bên', marks: [[T.oneTube + 0.4, 'fail'], [T.lead + 1.4, 'ok']]},
  {text: 'Có cây phế quản', marks: [[T.bronchiole + 1.3, 'ok']]},
  {text: 'Trao đổi khí', marks: [[T.co2 + 1.3, 'ok']]},
  {text: 'Phổi trượt êm', marks: [[T.chestWall + 1.0, 'ok']]},
  {text: 'Hút khí vào', marks: [[T.space + 1.0, 'ok']]},
  {text: 'Tự dọn bụi', marks: [[T.push + 1.5, 'ok']]},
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
        <span>PHỔI CẦN</span>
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
const M = (x: number, y: number, z = 0.6) => () => new THREE.Vector3(x, y, z);
/** Điểm trên cảnh phóng to (toạ độ cục bộ, 1 đơn vị = 0,1 cm) */
const G = (x: number, y: number, z = 0.5) => () => new THREE.Vector3(STAGE_P.x + H.STAGE_SCALE * x, STAGE_P.y + H.STAGE_SCALE * y, STAGE_P.z + H.STAGE_SCALE * z);
const AIR = '#C99A2E';
const LUNGC = '#D9587A';
const CYAN = '#1FA3C9';
const DIA = '#C4504A';
const PILLS: Pill[] = [
  // Bản 1
  {lines: ['KHÍ QUẢN'], from: T.trachea - 0.1, to: T.larynx - 0.1, at: M(0, 9, 1.6), bg: AIR},
  {lines: ['THANH QUẢN'], from: T.larynx - 0.1, to: T.enter - 0.1, at: M(0, 15.2, 2.4), bg: '#C97A55'},
  {lines: ['KHÔNG KHÍ', 'ĐI VÀO'], from: T.enter - 0.1, to: T.but - 0.1, at: M(0, 11, 1.6), bg: CYAN},
  {lines: ['MỚI CÓ', 'MỘT ỐNG'], from: T.but - 0.1, to: S(3) - 0.1, at: M(0, 4.2, 1.4), bg: RED},
  // Bản 2
  {lines: ['PHẾ QUẢN GỐC'], from: T.b2 + 0.5, to: T.left - 0.1, at: M(0, 1.5, 1.0), bg: AIR},
  {lines: ['BÊN TRÁI'], from: T.left - 0.1, to: T.right - 0.1, at: M(4.3, -0.4, 0.6), bg: AIR},
  {lines: ['BÊN PHẢI'], from: T.right - 0.1, to: T.join - 0.1, at: M(-2.6, -0.2, 0.2), bg: AIR},
  {lines: ['NỐI VÀO', 'ĐÁY KHÍ QUẢN'], from: T.join - 0.1, to: T.lead - 0.1, at: M(0, 3.2, 1.0), bg: AIR},
  {lines: ['DẪN KHÍ VÀO', 'HAI LÁ PHỔI'], from: T.lead - 0.1, to: E(3) + 0.3, at: M(-3.6, -2.6, 0.4), bg: CYAN},
  // Bản 3
  {lines: ['CÂY PHẾ QUẢN'], from: T.tree - 0.1, to: T.branch - 0.1, at: M(-4.5, -1.5, 1.0), bg: AIR},
  {lines: ['CHIA NHÁNH', 'NHỎ DẦN'], from: T.branch - 0.1, to: T.smallest - 0.1, at: M(5.5, -3.5, 3.0), bg: AIR},
  {lines: ['TIỂU PHẾ QUẢN'], from: T.bronchiole - 0.1, to: E(4) - 1.2, at: M(-9.8, -6.5, 3.5), bg: '#D49A1E'},
  {lines: ['HAI LÁ PHỔI'], from: E(4) - 1.0, to: E(4) + 0.3, at: M(-9.6, -2.0, 4.5), bg: LUNGC},
  // Bản 4 (phóng to)
  {lines: ['PHẾ NANG'], from: T.b4 + 1.2, to: T.end - 0.1, at: G(0, 0.8), bg: LUNGC},
  {lines: ['TIỂU PHẾ QUẢN'], from: T.end - 0.1, to: T.sacs - 0.1, at: G(-5.5, 6.7), bg: '#D49A1E'},
  {lines: ['CỤM TÚI KHÍ'], from: T.sacs - 0.1, to: T.mesh - 0.1, at: G(2.5, 2.7, 1.0), bg: LUNGC},
  {lines: ['MẠNG', 'MAO MẠCH'], from: T.mesh - 0.1, to: T.oxy - 0.1, at: G(-1.4, -3.5, 1.6), bg: '#D8433C'},
  {lines: ['ÔXY', 'VÀO MÁU'], from: T.oxy - 0.1, to: T.co2 - 0.1, at: G(0.1, -2.0, 1.0), bg: CYAN},
  {lines: ['KHÍ CACBONIC', 'RA NGOÀI'], from: T.co2 - 0.1, to: E(5) + 0.4, at: G(-0.3, 1.8, 0.4), bg: '#D9822B'},
  // Bản 5
  {lines: ['MÀNG PHỔI'], from: T.pleura - 0.1, to: T.twoLayers - 0.1, at: M(-9.5, -3, 6.0), bg: CYAN},
  {lines: ['HAI LỚP', 'BỌC QUANH PHỔI'], from: T.twoLayers - 0.1, to: T.fluid - 1.0, at: M(-9.8, -5, 5.5), bg: CYAN},
  {lines: ['LỚP NGOÀI'], from: T.fluid - 0.7, to: T.fluid + 0.7, at: G(5.5, 2.45, 2.2), bg: '#3E9DC0'},
  {lines: ['CHẤT LỎNG', 'TRƠN'], from: T.fluid + 0.7, to: T.slide - 0.1, at: G(-3, 1.55, 2.2), bg: '#4AA5D8'},
  {lines: ['TRƯỢT', 'LÊN NHAU'], from: T.slide - 0.1, to: T.chestWall - 0.1, at: G(4, 1.5, 2.2), bg: BLUE},
  {lines: ['THÀNH NGỰC'], from: T.chestWall - 0.1, to: E(6) + 0.3, at: G(-5.5, 4.3, 2.2), bg: '#C46F52'},
  // Bản 6
  {lines: ['CƠ HOÀNH'], from: T.dia - 0.1, to: T.lie - 0.1, at: M(0, -8.2, 5.0), bg: DIA},
  {lines: ['PHỔI NẰM', 'TRÊN CƠ HOÀNH'], from: T.lie - 0.1, to: T.inhale - 0.1, at: M(-7, -8.5, 4.0), bg: LUNGC},
  {lines: ['HÍT VÀO'], from: T.inhale - 0.1, to: T.pull - 0.1, at: M(0, -8.2, 5.0), bg: CYAN},
  {lines: ['KÉO', 'XUỐNG'], from: T.pull - 0.1, to: T.space - 0.1, at: M(0, -19.5, 6.5), bg: DIA},
  {lines: ['THÊM CHỖ', 'TRONG LỒNG NGỰC'], from: T.space - 0.1, to: E(7) + 0.3, at: M(-8.5, -1, 5.0), bg: CYAN},
  // Bản 7 (phóng to)
  {lines: ['CHẤT NHẦY'], from: T.mucus - 0.1, to: T.cilia - 0.1, at: G(-3.5, 0.2, 1.4), bg: '#A8B31E'},
  {lines: ['LÔNG CHUYỂN'], from: T.cilia - 0.1, to: T.trap - 0.1, at: G(2.0, -1.5, 0.4), bg: CYAN},
  {lines: ['BẪY BỤI', 'VÀ VI TRÙNG'], from: T.trap - 0.1, to: T.push - 0.1, at: G(-2.0, 0.3, 1.0), bg: '#7A6A5A'},
  {lines: ['QUÉT RA', 'NGOÀI'], from: T.push - 0.1, to: E(8) + 0.3, at: G(4.5, 0.4, 1.0), bg: GREEN},
  // s9: một vòng đủ bộ
  {lines: ['KHÍ QUẢN'], from: T.pTrachea - 0.15, to: T.pAlv - 0.1, at: M(0, 9, 1.6), bg: AIR},
  {lines: ['PHẾ NANG'], from: T.pAlv - 0.1, to: T.pPleura - 0.1, at: M(-9.0, -6.0, 5.0), bg: LUNGC},
  {lines: ['MÀNG PHỔI'], from: T.pPleura - 0.1, to: T.pDia - 0.1, at: M(-10.2, -2.5, 5.0), bg: CYAN},
  {lines: ['CƠ HOÀNH'], from: T.pDia - 0.1, to: T.pCilia - 0.1, at: M(0, -8.2, 5.0), bg: DIA},
  {lines: ['LÔNG CHUYỂN'], from: T.pCilia - 0.1, to: E(9) + 0.3, at: M(0, 6.5, 1.6), bg: '#2FA9B8'},
  // s12 - s13: khói thuốc, bỏ thuốc (cảnh phóng to)
  {lines: ['KHÓI THUỐC'], from: T.smoke - 0.1, to: T.tar - 0.1, at: G(-3.0, 5.0, 1.8), bg: '#7D868B'},
  {lines: ['HẮC ÍN,', 'KHÍ XYANUA'], from: T.tar - 0.1, to: T.paralyze - 0.1, at: G(-1.0, 4.0, 1.8), bg: '#7D868B'},
  {lines: ['LÔNG CHUYỂN', 'BỊ TÊ LIỆT'], from: T.paralyze - 0.1, to: T.infect - 0.1, at: G(0.5, -1.6, 0.4), bg: RED},
  {lines: ['DỄ NHIỄM', 'TRÙNG'], from: T.infect - 0.1, to: E(12) + 0.3, at: G(3.5, 0.3, 1.0), bg: '#D9822B'},
  {lines: ['LÔNG CHUYỂN', 'MỌC LẠI'], from: T.regrow - 0.1, to: T.months - 0.1, at: G(0.5, -1.5, 0.4), bg: GREEN},
  {lines: ['SAU VÀI', 'THÁNG'], from: T.months - 0.1, to: E(13) + 0.3, at: G(2.5, -1.3, 0.4), bg: GREEN},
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
const Card = ({t, a, b, tag, children, src, color = RED}: {t: number; a: number; b: number; tag: string; children: React.ReactNode; src?: string; color?: string}) => {
  const k = win(t, a, b, 0.4);
  if (k < 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 24, right: 24, top: CARD_TOP + (1 - k) * -30, opacity: k, borderRadius: 30, background: 'rgba(255,255,255,0.96)', border: '4px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,0.22)', fontFamily: FONT, color: NAVY, padding: '10px 26px 10px', overflow: 'hidden'}}>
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
    {/* s1: 12 đến 20 lần mỗi phút */}
    <Card t={t} a={T.n12 - 0.5} b={T.design - 0.4} tag="MỖI PHÚT HÍT THỞ KHOẢNG" src="Nguồn: Cleveland Clinic" color={TEAL}>
      <div style={{fontSize: 92, lineHeight: 1.05, whiteSpace: 'nowrap', opacity: sm(t, T.n12 - 0.45, 0.3)}}>
        12–20 <span style={{fontSize: 52, color: NAVY}}>lần</span>
      </div>
    </Card>
    {/* s10: 17 nghìn đến gần 29 nghìn lần thở mỗi ngày (tính từ 12–20 lần/phút) */}
    <Card t={t} a={T.n17 - 0.55} b={E(10) + 0.4} tag="NẾU GIỮ NHỊP ẤY CẢ NGÀY, BẠN THỞ" src="Tính từ 12–20 lần/phút, Cleveland Clinic" color={NAVY}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14, height: 112, whiteSpace: 'nowrap', opacity: sm(t, T.n17 - 0.5, 0.3)}}>
        <span style={{fontSize: 80, color: TEAL}}>≈ 17 nghìn</span>
        <span style={{fontSize: 44, color: NAVY}}>đến</span>
        <span style={{fontSize: 80, color: ORANGE, opacity: sm(t, T.n29 - 0.5, 0.3)}}>29 nghìn</span>
      </div>
      <div style={{fontSize: 44, color: NAVY, height: 54, whiteSpace: 'nowrap', opacity: sm(t, T.n29 - 0.3, 0.3)}}>lần thở mỗi ngày</div>
    </Card>
    {/* s11: 70 đến 140 mét vuông, chưa tới một sân tennis */}
    <Card t={t} a={T.n70 - 0.55} b={E(11) + 0.4} tag="DIỆN TÍCH BỀ MẶT PHỔI, ƯỚC TÍNH" src="Nguồn: Cureus 2022 (bài tổng quan)" color={NAVY}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14, height: 112, whiteSpace: 'nowrap', opacity: sm(t, T.n70 - 0.5, 0.3)}}>
        <span style={{fontSize: 92, color: PURPLE}}>70–140</span>
        <span style={{fontSize: 52, color: NAVY}}>m²</span>
      </div>
      <div style={{fontSize: 44, color: NAVY, height: 54, whiteSpace: 'nowrap', opacity: sm(t, T.notYet - 0.3, 0.3)}}>chưa tới một sân tennis</div>
    </Card>
    {/* s12: hắc ín, xyanua làm tê liệt lông chuyển */}
    <Card t={t} a={S(12) + 0.05} b={E(12) + 0.4} tag="KHÓI THUỐC LÁ" src="Nguồn: Cleveland Clinic" color={NAVY}>
      <Row k={sm(t, T.tar - 0.35, 0.3)} text="Hắc ín và khí độc xyanua" color={RED} size={44} />
      <Row k={sm(t, T.paralyze - 0.35, 0.3)} text="Làm tê liệt lông chuyển" color={ORANGE} size={44} />
      <Row k={sm(t, T.infect - 0.35, 0.3)} text="Phổi dễ nhiễm trùng hơn" color={PURPLE} size={44} />
    </Card>
    {/* s13: lông chuyển mọc lại sau vài tháng */}
    <Card t={t} a={S(13) + 0.05} b={E(13) + 0.4} tag="SAU KHI BỎ THUỐC" src="Nguồn: Cleveland Clinic" color={GREEN}>
      <div style={{fontSize: 54, lineHeight: 1.12, whiteSpace: 'nowrap', opacity: sm(t, T.regrow - 0.5, 0.3)}}>Lông chuyển mọc lại</div>
      <div style={{fontSize: 54, lineHeight: 1.12, whiteSpace: 'nowrap', opacity: sm(t, T.months - 0.45, 0.3)}}>sau vài tháng</div>
      <div style={{fontSize: 40, color: NAVY, height: 52, whiteSpace: 'nowrap', opacity: sm(t, T.level - 0.3, 0.3)}}>Mức hồi phục tùy thời gian đã hút</div>
    </Card>
    {/* s14: dấu hiệu nên đi khám (NHS) */}
    <Card t={t} a={S(14) + 0.05} b={E(14) + 0.45} tag="ĐI KHÁM NẾU BẠN CÓ" src="Nguồn: NHS (Anh)" color={NAVY}>
      <Row k={sm(t, T.n3 - 0.45, 0.3)} text="Ho hơn 3 tuần" color={BLUE} />
      <Row k={sm(t, T.blood - 0.4, 0.3)} text="Ho ra máu" color={RED} />
      <Row k={sm(t, T.weight - 0.4, 0.3)} text="Sụt cân không rõ lý do" color={ORANGE} />
      <div style={{fontWeight: 700, fontSize: 36, color: '#58708E', height: 46, whiteSpace: 'nowrap', opacity: sm(t, T.other - 0.3, 0.3)}}>Thường do bệnh khác, vẫn nên kiểm tra</div>
      <Row k={sm(t, T.severe - 0.4, 0.3)} text="Khó thở nặng, đau ngực dữ dội: cấp cứu" color={RED} size={38} h={52} />
    </Card>
    {/* s15: nhóm nên hỏi bác sĩ về tầm soát (CDC) */}
    <Card t={t} a={S(15) + 0.05} b={E(15) + 0.45} tag="HỎI BÁC SĨ VỀ TẦM SOÁT UNG THƯ PHỔI NẾU" src="Nguồn: CDC (Hoa Kỳ)" color={NAVY}>
      <Row k={sm(t, T.n50 - 0.4, 0.3)} text="Từ 50 đến 80 tuổi" color={PURPLE} />
      <Row k={sm(t, T.smoking - 0.4, 0.3)} text="Hút thuốc nhiều năm" color={ORANGE} />
      <Row k={sm(t, T.n15 - 0.5, 0.3)} text="Đang hút, hoặc bỏ trong 15 năm qua" color={BLUE} size={40} />
    </Card>
  </>
);

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [S(5) + 0.4, E(5) + 0.3, 'hình minh hoạ · phế nang, mao mạch vẽ to hơn thật'],
    [T.fluid - 0.3, E(6) + 0.3, 'hình minh hoạ · cắt ngang màng phổi, vẽ to hơn thật'],
    [S(8) + 0.5, E(8) + 0.3, 'hình minh hoạ · lông chuyển vẽ to hơn thật'],
    [S(12) + 0.5, E(13) + 0.3, 'hình minh hoạ · lông chuyển, khói vẽ to hơn thật'],
    [T.bronchiole - 0.2, E(4) - 1.0, 'hình minh hoạ · nhánh nhỏ vẽ thêm'],
    [0, T.b1 - 0.6, 'hình minh hoạ · bao phổi, nhánh nhỏ vẽ thêm'],
    [E(4) - 1.0, S(5) + 0.4, 'hình minh hoạ · bao phổi, nhánh nhỏ vẽ thêm'],
    [S(6), T.fluid - 0.3, 'hình minh hoạ · bao phổi, màng phổi vẽ'],
    [S(7), E(7) + 0.3, 'hình minh hoạ · bao phổi, nhánh nhỏ vẽ thêm'],
    [T.done - 0.3, S(12) - 0.5, 'hình minh hoạ · bao phổi, nhánh nhỏ vẽ thêm'],
    [E(13) + 0.3, timeline.total, 'hình minh hoạ · bao phổi, nhánh nhỏ vẽ thêm'],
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

export const LapLaPhoiOverlay = ({t, frame}: {t: number; frame: number}) => (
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
