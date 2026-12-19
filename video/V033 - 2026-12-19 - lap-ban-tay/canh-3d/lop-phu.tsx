/* Lớp phủ 2D của V033 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Hộp tick và nhãn ở cột phải (chủ thể lệch trái); mọi chữ nhãn >= 38px trên khung 1080, dòng nguồn trên thẻ >= 34px;
   phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts). Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc.
   Điểm neo của nhãn tính theo hệ trục bàn tay (cm) rồi đổi sang thế giới theo tư thế bàn tay lúc t, nên nhãn bám theo khi bàn tay lật hay nằm xuống bàn. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, timeline} from './moc';
import {CHAINS, nerveBranch, solveHand, tipOf, type FingerId} from './hinh';
import {handToWorld, poseAt} from './trang-thai';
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
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT BÀN TAY', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Cổ tay', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Xương bàn tay', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Xương ngón tay', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Ngón cái đối diện', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Gân gấp', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Gân duỗi', color: ORANGE},
  {from: T.b7 - 0.1, to: S(11) - 0.1, tag: 'BẢN 7', title: 'Ống cổ tay', color: ORANGE},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'XONG', title: 'Bàn tay đã lắp xong', color: GREEN},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'QUAY LẠI TRÒ CHƠI', title: '', color: TEAL},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'BẠN CÓ BIẾT?', title: 'Cơ ở cẳng tay', color: AMBER},
  {from: S(15) - 0.1, to: S(16) - 0.1, tag: 'LƯU Ý', title: 'Tay tê: đi khám', color: RED},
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
  {text: 'Xương cổ tay', marks: [[T.base + 0.9, 'ok']]},
  {text: 'Xương bàn tay', marks: [[T.shape + 0.9, 'ok']]},
  {text: 'Xương ngón', marks: [[T.thumb2 + 1.4, 'ok']]},
  {text: 'Ngón cái xoay', marks: [[T.grip + 1.3, 'ok']]},
  {text: 'Gân gấp', marks: [[E(6) - 0.1, 'ok']]},
  {text: 'Gân duỗi', marks: [[E(9) - 0.1, 'ok']]},
  {text: 'Thần kinh giữa', marks: [[T.half + 1.5, 'ok']]},
];
export const TICK_TIMES = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'ok').map(([at]) => at));
export const FAIL_TIMES = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'fail').map(([at]) => at));
const markAt = (marks: [number, Mark][], t: number): {m: Mark; since: number} => {
  let r: {m: Mark; since: number} = {m: 'none', since: 0};
  for (const [at, m] of marks) if (t >= at) r = {m, since: at};
  return r;
};
const Checklist = ({t, frame}: {t: number; frame: number}) => {
  const k = win(t, T.b1 - 0.4, E(11) + 0.6, 0.45);
  if (k < 0.01) return null;
  const done = ITEMS.filter((it) => markAt(it.marks, t).m === 'ok').length;
  return (
    <div style={{position: 'absolute', right: 24, top: 318, width: 396, padding: '10px 16px 6px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE9F0', marginBottom: 2, whiteSpace: 'nowrap'}}>
        <span>BÀN TAY CẦN</span>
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
/** Đầu một ngón (theo tư thế lúc t), dịch một chút ra khỏi đầu ngón */
const TIP = (f: FingerId) => (t: number) => {
  const pl = solveHand(poseAt(t))[f];
  return tipOf(pl, CHAINS[f]);
};
const BR = (f: FingerId, off = 0) => () => {
  const pts = nerveBranch(f, off);
  return new THREE.Vector3(...pts[pts.length - 1]);
};
const PINK = '#E0457F';
const GOLDBG = '#D6A400';
const BONEBG = '#9A7B4F';
const FLEX = '#D8433C';
const EXT = '#D98A1E';
const MINT = '#1FA36B';
const VIOLET = '#7B5CE0';
const LIME = '#7FA800';
const PILLS: Pill[] = [
  // s1: trò chơi
  {lines: ['NGÓN GIỮA', 'GẬP XUỐNG'], from: T.fold - 0.1, to: T.lift - 0.1, at: TIP(3), bg: TEAL},
  {lines: ['NGÓN ÁP ÚT', 'NHẤC LÊN'], from: T.lift - 0.1, to: T.hard - 0.1, at: TIP(4), bg: ORANGE},
  {lines: ['KHÓ NHẤC', 'LÊN ĐƯỢC'], from: T.hard - 0.1, to: T.b1 - 0.9, at: TIP(4), bg: RED},
  // Bản 1
  {lines: ['CỔ TAY'], from: T.wrist - 0.1, to: T.eight - 0.1, at: M(0, -0.2, 1.6), bg: BONEBG},
  {lines: ['8 XƯƠNG NHỎ'], from: T.eight - 0.1, to: T.rows - 0.1, at: M(0, -0.2, 1.4), bg: BONEBG},
  {lines: ['HÀNG GẦN'], from: T.rows - 0.1, to: T.rows + 0.9, at: M(-0.4, -1.1, 1.2), bg: '#D98A1E'},
  {lines: ['HÀNG XA'], from: T.rows + 0.9, to: T.base - 0.2, at: M(0.2, 0.4, 1.2), bg: '#1F94B8'},
  {lines: ['NỀN CỦA', 'BÀN TAY'], from: T.base - 0.2, to: E(2) + 0.3, at: M(0, -0.2, 1.4), bg: BONEBG},
  // Bản 2
  {lines: ['5 XƯƠNG', 'BÀN TAY'], from: T.five - 0.2, to: T.shape - 0.2, at: M(1, 4, 1.4), bg: BONEBG},
  {lines: ['TẠO HÌNH', 'LÒNG BÀN TAY'], from: T.shape - 0.2, to: E(3) + 0.3, at: M(0.8, 4, 1.6), bg: BONEBG},
  // Bản 3
  {lines: ['14 XƯƠNG', 'NGÓN TAY'], from: T.n14w - 0.2, to: T.thumb2 - 0.2, at: M(2.0, 11, 4.2), bg: BONEBG},
  {lines: ['NGÓN CÁI', 'CHỈ 2 ĐỐT'], from: T.thumb2 - 0.2, to: E(4) + 0.3, at: M(5.7, 5.6, 4.4), bg: ORANGE},
  // Bản 4
  {lines: ['KHỚP GỐC', 'NGÓN CÁI'], from: T.cmc - 0.1, to: T.swivel - 0.1, at: M(1.9, -0.1, 1.4), bg: ORANGE},
  {lines: ['XOAY ĐƯỢC'], from: T.swivel - 0.1, to: T.touch - 0.2, at: M(1.9, -0.1, 1.4), bg: ORANGE},
  {lines: ['CHẠM CÁC', 'NGÓN KHÁC'], from: T.touch - 0.2, to: T.grip - 0.1, at: TIP(1), bg: GREEN},
  {lines: ['CẦM NẮM', 'TINH TẾ'], from: T.grip - 0.1, to: E(5) + 0.3, at: TIP(1), bg: GREEN},
  // Bản 5
  {lines: ['GÂN GẤP'], from: T.b5 + 0.4, to: T.cable - 0.1, at: M(0.6, 4, 2.6), bg: FLEX},
  {lines: ['NHƯ DÂY CÁP'], from: T.cable - 0.1, to: T.curl - 0.1, at: M(0.6, 1.5, 2.4), bg: FLEX},
  {lines: ['CO NGÓN LẠI'], from: T.curl - 0.1, to: T.cross - 0.1, at: M(1.0, 6, 3.0), bg: FLEX},
  {lines: ['QUA CỔ TAY', 'TỚI NGÓN'], from: T.cross - 0.1, to: E(6) + 0.3, at: M(0, -1.0, 2.2), bg: FLEX},
  // Bản 6
  {lines: ['GÂN DUỖI'], from: T.b6 + 0.8, to: T.straight - 0.1, at: M(0.6, 3.5, -0.4), bg: EXT},
  {lines: ['NGÓN THẲNG RA'], from: T.straight - 0.1, to: T.common - 0.2, at: M(0.6, 6, 0.2), bg: EXT},
  {lines: ['CƠ DUỖI', 'CHUNG'], from: T.common - 0.2, to: T.four - 0.1, at: M(-0.4, -4, -1.8), bg: EXT},
  {lines: ['CHIA 4 GÂN'], from: T.four - 0.1, to: E(7) + 0.3, at: M(0.6, 3.2, -0.3), bg: EXT},
  {lines: ['CƠ DUỖI RIÊNG', 'NGÓN TRỎ'], from: T.index8 - 0.2, to: T.little8 - 0.2, at: M(2.4, 5, 0.3), bg: MINT},
  {lines: ['CƠ DUỖI RIÊNG', 'NGÓN ÚT'], from: T.little8 - 0.2, to: T.ring8 - 0.2, at: M(-2.5, 5, 0.9), bg: VIOLET},
  {lines: ['NGÓN ÁP ÚT:', 'KHÔNG CÓ'], from: T.ring8 - 0.2, to: E(8) + 0.3, at: M(-1.0, 6, 0.5), bg: RED},
  {lines: ['DẢI NỐI', 'GIỮA CÁC GÂN'], from: T.bands - 0.2, to: T.hard9 - 0.2, at: M(-0.1, 6, 0.2), bg: LIME},
  {lines: ['KHÓ DUỖI', 'RIÊNG RẼ'], from: T.hard9 - 0.2, to: E(9) + 0.3, at: M(-0.1, 6, 0.2), bg: LIME},
  // Bản 7
  {lines: ['ỐNG CỔ TAY'], from: T.tunnel - 0.1, to: T.nerve - 0.1, at: M(0, 0, 1.9), bg: TEAL},
  {lines: ['DÂY THẦN KINH', 'GIỮA'], from: T.nerve - 0.1, to: T.thumb10 - 0.1, at: M(-0.1, -3, 2.2), bg: GOLDBG},
  {lines: ['CẢM GIÁC NGÓN', 'CÁI, TRỎ, GIỮA'], from: T.thumb10 - 0.2, to: T.half - 0.1, at: BR(2), bg: GOLDBG},
  {lines: ['NỬA NGÓN', 'ÁP ÚT'], from: T.half - 0.1, to: E(10) + 0.3, at: BR(4, 0.35), bg: GOLDBG},
  // s11: xong
  {lines: ['XƯƠNG CỔ TAY'], from: T.pCarpal - 0.15, to: T.pMeta - 0.15, at: M(0, -0.2, 1.4), bg: BONEBG},
  {lines: ['XƯƠNG BÀN TAY'], from: T.pMeta - 0.15, to: T.pFinger - 0.15, at: M(1, 4, 1.4), bg: BONEBG},
  {lines: ['XƯƠNG NGÓN'], from: T.pFinger - 0.15, to: T.pFlex - 0.15, at: M(1.5, 10.5, 4.0), bg: BONEBG},
  {lines: ['GÂN GẤP'], from: T.pFlex - 0.15, to: T.pExt - 0.15, at: M(0.6, 3, 2.6), bg: FLEX},
  {lines: ['GÂN DUỖI'], from: T.pExt - 0.15, to: T.pNerve - 0.15, at: M(0.6, -3, -1.5), bg: EXT},
  {lines: ['DÂY THẦN KINH', 'GIỮA'], from: T.pNerve - 0.15, to: E(11) + 0.3, at: M(-0.1, -3, 2.2), bg: GOLDBG},
  // s12: trò chơi, giải thích
  {lines: ['KHÔNG CÓ CƠ', 'DUỖI RIÊNG'], from: T.noOwn - 0.2, to: T.joined - 0.2, at: M(-1.0, 6, 0.3), bg: RED},
  {lines: ['GÂN NỐI VỚI', 'GÂN BÊN CẠNH'], from: T.joined - 0.2, to: T.when - 0.2, at: M(-0.1, 6, 0.1), bg: LIME},
  {lines: ['NGÓN ÁP ÚT', 'BỊ NÍU THEO'], from: T.pulled - 0.2, to: T.hardLift - 0.2, at: TIP(4), bg: ORANGE},
  {lines: ['KHÓ NHẤC LÊN'], from: T.hardLift - 0.2, to: T.notWeak - 0.2, at: TIP(4), bg: RED},
  {lines: ['CÁCH BÀN TAY', 'ĐƯỢC LẮP'], from: T.notWeak - 0.2, to: E(12) + 0.3, at: M(0.8, 5, 0.3), bg: GREEN},
  // s14: cơ ở cẳng tay
  {lines: ['PHẦN LỚN CƠ'], from: T.most - 0.1, to: T.forearm - 0.1, at: M(-0.3, -10, 1.6), bg: FLEX},
  {lines: ['Ở CẲNG TAY'], from: T.forearm - 0.1, to: T.notHand - 0.1, at: M(-0.3, -12, 1.8), bg: FLEX},
  {lines: ['KHÔNG PHẢI', 'TRONG BÀN TAY'], from: T.notHand - 0.1, to: T.pull - 0.1, at: M(1, 4, 2.4), bg: GOLDBG},
  {lines: ['GÂN DÀI', 'QUA CỔ TAY'], from: T.pull - 0.1, to: E(14) + 0.3, at: M(0, -0.8, 2.2), bg: FLEX},
  // s15: ống cổ tay
  {lines: ['ỐNG CỔ TAY'], from: T.maybe - 0.1, to: E(15) + 0.3, at: M(0, 0, 1.9), bg: TEAL},
];
const FS = 38;
const LH = 44;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = Math.min(1.08, springIn(frame, p.from));
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, handToWorld(t, p.at(t)));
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
const Count = ({n, text, k, color}: {n: string; text: string; k: number; color: string}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 60, opacity: k, transform: `translateX(${(1 - k) * 40}px)`, whiteSpace: 'nowrap'}}>
    <span style={{fontWeight: 900, fontSize: 56, color, minWidth: 84, textAlign: 'right'}}>{n}</span>
    <span style={{fontWeight: 800, fontSize: 44, color: NAVY}}>{text}</span>
  </div>
);

const Cards = ({t}: {t: number}) => (
  <>
    {/* s13: 27 xương = 8 + 5 + 14 */}
    <Card t={t} a={T.know + 0.1} b={E(13) + 0.4} tag="MỖI BÀN TAY CÓ" src="Nguồn: Cedars-Sinai (cộng 8 + 5 + 14)" color={NAVY}>
      <div style={{fontSize: 84, lineHeight: 1.05, whiteSpace: 'nowrap', color: RED, opacity: sm(t, T.n27 - 0.45, 0.3)}}>27 xương</div>
      <Count n="8" text="xương cổ tay" k={sm(t, T.n8 - 0.4, 0.3)} color={ORANGE} />
      <Count n="5" text="xương lòng bàn tay" k={sm(t, T.n5 - 0.4, 0.3)} color={BLUE} />
      <Count n="14" text="xương các ngón" k={sm(t, T.n14 - 0.4, 0.3)} color={GREEN} />
    </Card>
    {/* s15: khi nào nên đi khám */}
    <Card t={t} a={S(15) + 0.05} b={E(15) + 0.45} tag="HÃY ĐI KHÁM NẾU TAY" src="Nguồn: NHS (Anh), OrthoInfo (AAOS)" color={NAVY}>
      <Row k={sm(t, T.numb - 0.4, 0.3)} text="Tê, ngứa ran, nhất là về đêm" size={42} />
      <Row k={sm(t, T.weak - 0.4, 0.3)} text="Yếu, khó cầm nắm" />
      <Row k={sm(t, T.worse - 0.4, 0.3)} text="Nặng dần hoặc không hết" color={ORANGE} />
      <Row k={sm(t, T.onlyDoc - 0.4, 0.3)} text="Chỉ bác sĩ mới xác định được" size={42} color={BLUE} />
    </Card>
  </>
);

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [T.b4, E(5) + 0.2, 'hình minh hoạ · chuyển động ngón cái vẽ'],
    [T.b5 + 0.6, T.b7 - 0.2, 'hình minh hoạ · xung sáng vẽ'],
    [T.bands - 0.2, E(9) + 0.3, 'hình minh hoạ · dải nối vẽ to hơn thật'],
    [T.nerve - 0.2, E(11) + 0.2, 'hình minh hoạ · dây thần kinh giữa vẽ'],
    [S(12), S(13) - 0.1, 'hình minh hoạ · gân và dải nối vẽ'],
    [S(14), S(15) - 0.2, 'Nguồn: Physiol Rev 2024 (PMC)'],
    [S(15), S(16) - 0.2, 'hình minh hoạ · dây thần kinh giữa vẽ'],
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

export const LapBanTayOverlay = ({t, frame}: {t: number; frame: number}) => (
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

export const _unused = [PURPLE, PINK];
