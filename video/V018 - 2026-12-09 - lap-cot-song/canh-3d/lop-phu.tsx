/* Lớp phủ 2D của V018 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N" + tên bản, hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Mọi chữ nhãn ≥ 38px trên khung 1080; phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts).
   Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {Mix, type Sfx} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, timeline} from './moc';
import {ELEM_BY_KEY, poseAll} from './tu-the';
import {bendAt, closeAt, kappaAt, twistAt} from './trang-thai';
import {VERT} from './du-lieu';

const NAVY = '#0b2b57';
const WHITE = '#FFFFFF';
const ORANGE = '#FF8A1F';
const GREEN = '#2FC46B';
const RED = '#FF5A4D';
const BLUE = '#2F8FE8';
const AMBER = '#FFC83D';
const PURPLE = '#9B7BEA';
const TEAL = '#2BC1B0';
const PANEL = 'rgba(6,26,61,0.72)';

const ease = (f: number) => 1 - Math.pow(1 - clamp01(f), 3);
const springIn = (frame: number, t0: number) => spring({frame: frame - Math.round(t0 * FPS), fps: FPS, config: {damping: 13, stiffness: 170}});

/** Điểm 3D trên mảnh `key` theo tư thế lúc t (cộng lệch x, y, z trong hệ mô hình) */
const pt = (key: string, dx = 0, dy = 0, dz = 0) => (t: number) => {
  const i = [...ELEM_BY_KEY.keys()].indexOf(key);
  const p = poseAll({kappa: kappaAt(t), close: closeAt(t), bend: bendAt(t), twist: twistAt(t)})[i].pos;
  return new THREE.Vector3(p.x + dx, p.y + dy, p.z + dz);
};
const fixed = (x: number, y: number, z: number) => () => new THREE.Vector3(x, y, z);

/* ---------- tiêu đề "Bản N" ---------- */
type Head = {from: number; to: number; tag: string; title: string; color: string};
const HEADS: Head[] = [
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Một thanh xương dài', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Cắt thành 24 khúc', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Thêm đĩa đệm', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Thêm nền đỡ', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Uốn thành chữ S', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Dây chằng và cơ', color: ORANGE},
  {from: T.b7 - 0.1, to: S(13) - 0.1, tag: 'BẢN 7', title: 'Ống sống và thần kinh', color: ORANGE},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'XONG', title: 'Đủ cả 7 bản', color: GREEN},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(15) - 0.1, to: S(16) - 0.1, tag: 'NGỒI LÂU', title: 'Việc nhỏ cho lưng', color: PURPLE},
  {from: S(16) - 0.1, to: S(17) - 0.1, tag: 'LƯU Ý', title: 'Khi nào đi khám', color: RED},
];
const Header = ({t, frame}: {t: number; frame: number}) => {
  const h = HEADS.find((x) => t >= x.from && t < x.to);
  if (!h) return null;
  const s = Math.min(1.06, springIn(frame, h.from));
  const out = clamp01((t - (h.to - 0.2)) / 0.2);
  return (
    <div style={{position: 'absolute', left: 26, top: 208, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${s})`, transformOrigin: 'left center', opacity: 1 - out}}>
      <div style={{background: h.color, color: h.color === AMBER ? NAVY : WHITE, fontFamily: FONT, fontWeight: 900, fontSize: 56, padding: '2px 26px', borderRadius: 18, boxShadow: '0 6px 0 rgba(0,0,0,0.28)', letterSpacing: 1, whiteSpace: 'nowrap'}}>{h.tag}</div>
      {h.title && <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, color: WHITE, textShadow: '0 3px 10px rgba(0,0,0,0.55)', whiteSpace: 'nowrap'}}>{h.title}</div>}
    </div>
  );
};

/* ---------- hộp tick ---------- */
type Mark = 'none' | 'fail' | 'ok';
const ITEMS: {text: string; marks: [number, Mark][]}[] = [
  {text: 'Đứng vững', marks: [[T.stand + 0.65, 'ok']]},
  {text: 'Cúi, xoay được', marks: [[T.bendWord, 'fail'], [T.flex + 0.5, 'ok']]},
  {text: 'Êm, không cọ', marks: [[T.rubBone + 0.2, 'fail'], [T.disc + 0.5, 'ok']]},
  {text: 'Có nền đỡ', marks: [[T.onBase + 0.5, 'ok']]},
  {text: 'Không cứng đơ', marks: [[T.stiff + 0.3, 'fail'], [T.letterS, 'ok']]},
  {text: 'Giữ vững', marks: [[T.keepCurve - 0.6, 'ok']]},
  {text: 'Bảo vệ thần kinh', marks: [[T.gap + 1.2, 'ok']]},
];
const markAt = (marks: [number, Mark][], t: number): {m: Mark; since: number} => {
  let r: {m: Mark; since: number} = {m: 'none', since: 0};
  for (const [at, m] of marks) if (t >= at) r = {m, since: at};
  return r;
};
const Checklist = ({t, frame}: {t: number; frame: number}) => {
  const k = win(t, T.b1 - 0.4, E(13) + 0.6, 0.45);
  if (k < 0.01) return null;
  const done = ITEMS.filter((it) => markAt(it.marks, t).m === 'ok').length;
  return (
    <div style={{position: 'absolute', left: 24, top: 575, width: 452, padding: '14px 18px 12px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * -40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE0FF', marginBottom: 6, whiteSpace: 'nowrap'}}>
        <span>CỘT SỐNG CẦN</span>
        <span style={{color: done === 7 ? GREEN : AMBER}}>{done}/7</span>
      </div>
      {ITEMS.map((it, i) => {
        const {m, since} = markAt(it.marks, t);
        const pop = m === 'none' ? 0 : Math.min(1.15, springIn(frame, since));
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, height: 54, fontWeight: 700, fontSize: 40, whiteSpace: 'nowrap', color: m === 'ok' ? WHITE : m === 'fail' ? '#FFB3AB' : '#9DB6D6'}}>
            <div style={{width: 40, height: 40, borderRadius: 12, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: m === 'ok' ? GREEN : m === 'fail' ? RED : 'rgba(255,255,255,0.14)', border: m === 'none' ? '3px dashed rgba(255,255,255,0.45)' : 'none', transform: `scale(${m === 'none' ? 1 : pop})`}}>
              {m === 'ok' && (
                <svg width={28} height={28} viewBox="0 0 28 28">
                  <path d="M4 15 L11 22 L24 6" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - ease((t - since) / 0.3))} />
                </svg>
              )}
              {m === 'fail' && (
                <svg width={26} height={26} viewBox="0 0 26 26">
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

/* ---------- nhãn có đường chỉ ---------- */
type Pill = {lines: string[]; from: number; to: number; at: (t: number) => THREE.Vector3; bg: string; y?: number};
const PILLS: Pill[] = [
  // Bản 1
  {lines: ['THANH XƯƠNG DÀI'], from: T.rod + 0.1, to: T.stand - 0.1, at: fixed(0.06, 12, 0.4), bg: BLUE},
  {lines: ['ĐỨNG VỮNG'], from: T.stand - 0.1, to: T.cannot - 0.1, at: fixed(0.06, -6, 0.4), bg: GREEN},
  {lines: ['KHÔNG CÚI,', 'KHÔNG XOAY'], from: T.cannot, to: E(2) + 0.3, at: fixed(0.06, 10, 0.4), bg: RED},
  // Bản 2
  {lines: ['24 ĐỐT SỐNG'], from: T.vertWord - 0.2, to: T.n7 - 0.2, at: pt('T6', 3, 0, 0), bg: ORANGE},
  {lines: ['7 ĐỐT CỔ'], from: T.n7 - 0.1, to: T.n12 - 0.2, at: pt('C4', 3, 0, 0), bg: BLUE},
  {lines: ['12 ĐỐT NGỰC'], from: T.n12 - 0.1, to: T.n5 - 0.2, at: pt('T6', 3, 0, 0), bg: '#D6A400'},
  {lines: ['5 ĐỐT', 'THẮT LƯNG'], from: T.n5 - 0.1, to: E(3) + 0.1, at: pt('L3', 3, 0, 0), bg: '#E8702A'},
  // s4
  {lines: ['XƯƠNG CỌ', 'VÀO XƯƠNG'], from: T.rubBone - 0.3, to: E(4) + 0.1, at: pt('L3', 2.5, -1.7, 1), bg: RED},
  // Bản 3
  {lines: ['ĐĨA ĐỆM'], from: T.disc - 0.1, to: T.outer - 0.3, at: pt('L3L4', 2.4, 0, 0), bg: TEAL},
  {lines: ['VỎ NGOÀI:', 'DAI, NHIỀU LỚP'], from: T.outer - 0.1, to: T.core - 0.3, at: pt('L3L4', -5.2, 0.5, 4.2), bg: TEAL},
  {lines: ['LÕI: MỀM', 'NHƯ GEL'], from: T.core - 0.2, to: S(6) - 0.3, at: pt('L3L4', 0, 4.5, 0), bg: '#D6A400'},
  {lines: ['THẮT LƯNG:', 'DÀY NHẤT'], from: T.lumbarThick - 0.2, to: T.neckThin - 0.25, at: pt('L4L5', 2.4, 0, 0), bg: ORANGE},
  {lines: ['CỔ: MỎNG NHẤT'], from: T.neckThin - 0.2, to: E(6) + 0.1, at: pt('C4C5', 2.4, 0, 0), bg: BLUE},
  // Bản 4
  {lines: ['XƯƠNG CÙNG:', '5 ĐỐT DÍNH LIỀN'], from: T.sacrum - 0.1, to: T.coccyx - 0.1, at: pt('S', 0, 3, 2), bg: PURPLE},
  {lines: ['XƯƠNG CỤT:', '4 ĐỐT NHỎ'], from: T.coccyx - 0.1, to: T.onBase - 0.3, at: pt('S', 0, -6.5, 0), bg: PURPLE},
  {lines: ['NỀN ĐỠ'], from: T.onBase - 0.1, to: T.b5 - 0.2, at: fixed(6, -39, 0.4), bg: GREEN},
  // Bản 5
  {lines: ['THẲNG ĐUỘT:', 'CỨNG'], from: T.stiff - 0.1, to: T.curve - 0.1, at: pt('T6', 3, 0, 0), bg: RED},
  // Bản 6
  {lines: ['DÂY CHẰNG', 'DỌC TRƯỚC'], from: T.front - 0.4, to: T.back - 0.25, at: pt('L2', 0, 0, 5), bg: ORANGE},
  {lines: ['DÂY CHẰNG', 'DỌC SAU'], from: T.back - 0.25, to: S(10) + 0.2, at: pt('L2', 0, 0, 1.3), bg: '#E8702A'},
  {lines: ['CƠ LƯNG'], from: T.muscles - 0.1, to: T.abs - 0.2, at: fixed(-5.5, 6, -6.5), bg: '#D8566A'},
  {lines: ['CƠ BỤNG', '(hình vẽ minh hoạ)'], from: T.abs - 0.2, to: T.keepCurve - 0.2, at: fixed(2.3, -12, 11.9), bg: '#D8566A'},
  {lines: ['GIỮ ĐƯỜNG CONG', 'TỰ NHIÊN'], from: T.keepCurve - 0.2, to: S(11) + 0.2, at: pt('L3', 3, 0, 0), bg: GREEN},
  // Bản 7
  {lines: ['ỐNG SỐNG RỖNG'], from: T.canal - 0.1, to: T.cord - 0.25, at: pt('T6', 0.06, 0, -3.8), bg: BLUE},
  {lines: ['TỦY SỐNG'], from: T.cord - 0.25, to: T.mainLine - 0.1, at: pt('T6', 0.06, 0, -3.8), bg: '#D6A400'},
  {lines: ['ĐƯỜNG DÂY', 'NỐI NÃO - CƠ THỂ'], from: T.mainLine - 0.1, to: T.endL1 - 0.2, at: pt('T3', 0.06, 0, -2.5), bg: '#D6A400'},
  {lines: ['TỚI KHOẢNG', 'ĐỐT L1'], from: T.endL1 - 0.1, to: E(11) + 0.3, at: pt('L1', 0.06, -1.4, -0.4), bg: ORANGE},
  {lines: ['RA QUA KHE', 'GIỮA CÁC ĐỐT'], from: T.gap - 0.1, to: T.body - 0.1, at: pt('T6', 6, 0, -2.3), bg: '#D6A400'},
  {lines: ['ĐI KHẮP CƠ THỂ'], from: T.body - 0.1, to: E(12) + 0.3, at: pt('T9', 9, -2.5, -2), bg: '#D6A400'},
  // sau
  {lines: ['THẮT LƯNG'], from: T.n619 - 0.3, to: E(14) + 0.1, at: pt('L3', 0, 0, 4), bg: RED},
  {lines: ['NGỒI SAI', 'TƯ THẾ'], from: T.badPosture - 0.4, to: T.standUp - 0.4, at: pt('T9', 3, 0, 0), bg: PURPLE},
];
const FS = 40;
const LH = 46;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = Math.min(1.08, springIn(frame, p.from));
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, p.at(t));
  const w = Math.max(...p.lines.map((l) => l.length)) * FS * 0.62 + 56;
  const h = p.lines.length * LH + 26;
  const left = Math.max(24, Math.min(1056 - w, 1056 - w - 0));
  const cx = left + w / 2;
  const cy = Math.max(620, Math.min(1090 - h / 2, p.y ?? a.y));
  const ex = a.x < left ? left : a.x > left + w ? left + w : a.x;
  const ey = a.x < left || a.x > left + w ? cy : a.y < cy ? cy - h / 2 : cy + h / 2;
  const sc = s * (1 - out);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <g opacity={Math.min(1, s)}>
          <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <line x1={a.x} y1={a.y} x2={ex} y2={ey} stroke={NAVY} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={a.x} cy={a.y} r={12} fill="#fff" stroke={NAVY} strokeWidth={4} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, transform: `scale(${sc})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: p.bg, border: '4px solid #fff', borderRadius: 26, boxShadow: '0 6px 0 rgba(0,0,0,0.3)', fontFamily: FONT, fontWeight: 900, fontSize: FS, lineHeight: `${LH}px`, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 0.5, textShadow: '0 2px 0 rgba(0,0,0,0.3)'}}>
        {p.lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </>
  );
};

/* ---------- thẻ thông tin: dòng nhỏ viết hoa, ý lớn, dòng nguồn ---------- */
const CARD_TOP = 300;
const Card = ({t, a, b, tag, children, src, color = RED}: {t: number; a: number; b: number; tag: string; children: React.ReactNode; src?: string; color?: string}) => {
  const k = win(t, a, b, 0.4);
  if (k < 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 24, right: 24, top: CARD_TOP + (1 - k) * -30, opacity: k, borderRadius: 30, background: 'rgba(255,255,255,0.96)', border: '4px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,0.22)', fontFamily: FONT, color: NAVY, padding: '12px 26px 12px', overflow: 'hidden'}}>
      <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 1, color: '#58708E'}}>{tag}</div>
      <div style={{fontWeight: 900, color}}>{children}</div>
      {src && <div style={{fontWeight: 600, fontSize: 28, color: '#6C7F96', marginTop: 2}}>{src}</div>}
    </div>
  );
};

const Tile = ({n, label, color, k}: {n: string; label: string; color: string; k: number}) => (
  <div style={{flex: 1, textAlign: 'center', opacity: k, transform: `scale(${0.8 + 0.2 * k})`}}>
    <div style={{fontSize: 92, lineHeight: 1, fontWeight: 900, color}}>{n}</div>
    <div style={{fontSize: 36, fontWeight: 800, color: NAVY}}>{label}</div>
  </div>
);

const Cards = ({t}: {t: number}) => {
  const k7 = sm(t, T.n7 - 0.1, 0.35);
  const k12 = sm(t, T.n12 - 0.1, 0.35);
  const k5 = sm(t, T.n5 - 0.1, 0.35);
  const kN = clamp01((t - T.n31) / (T.gap + 1.2 - T.n31));
  const n31 = Math.min(31, Math.round(31 * ease(kN)));
  const n619 = Math.round(619 * ease((t - T.n619 + 0.4) / 0.8));
  const heights = sm(t, T.lumbarThick - 0.1, 0.5);
  return (
    <>
      <Card t={t} a={T.vertWord - 0.3} b={E(3) + 0.1} tag="TỔNG CỘNG: 24 ĐỐT SỐNG DI ĐỘNG" color={NAVY} src="Nguồn: OpenStax Anatomy & Physiology 2e; Mayfield Clinic">
        <div style={{display: 'flex', gap: 10, paddingTop: 2}}>
          <Tile n="7" label="CỔ" color={BLUE} k={k7} />
          <Tile n="12" label="NGỰC" color="#D6A400" k={k12} />
          <Tile n="5" label="THẮT LƯNG" color="#E8702A" k={k5} />
        </div>
      </Card>
      <Card t={t} a={T.lower - 0.1} b={E(6) + 0.1} tag="ĐĨA ĐỆM · THEO VÙNG" src="Nguồn: OpenStax Anatomy & Physiology 2e" color={NAVY}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 26, height: 118, paddingTop: 4}}>
          <div style={{flex: 1, fontSize: 40, lineHeight: 1.15}}>
            <span style={{color: ORANGE}}>Thắt lưng: dày nhất</span>
            <br />
            <span style={{color: BLUE}}>Cổ: mỏng nhất</span>
          </div>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, paddingBottom: 6}}>
            <div style={{width: 60, height: 22 * (0.4 + 0.6 * heights), borderRadius: 8, background: TEAL, opacity: sm(t, T.neckThin - 0.1, 0.4) + 0.3}} />
            <div style={{width: 60, height: 90 * (0.2 + 0.8 * heights), borderRadius: 8, background: TEAL}} />
          </div>
        </div>
      </Card>
      <Card t={t} a={T.sacrum - 0.2} b={T.onBase - 0.2} tag="NỀN CỦA CỘT SỐNG" color={NAVY} src="Nguồn: OpenStax; Mayfield Clinic">
        <div style={{display: 'flex', gap: 14, paddingTop: 2}}>
          <Tile n="5" label="XƯƠNG CÙNG · DÍNH LIỀN" color={PURPLE} k={sm(t, T.five - 0.1, 0.35)} />
          <Tile n="4" label="XƯƠNG CỤT · ĐỐT NHỎ" color={PURPLE} k={sm(t, T.four - 0.1, 0.35)} />
        </div>
      </Card>
      <Card t={t} a={T.endL1 - 0.2} b={E(11) + 0.3} tag="TỦY SỐNG" color={NAVY} src="Nguồn: Mayfield Clinic, Anatomy of the Spine">
        <div style={{fontSize: 48, lineHeight: 1.15, paddingTop: 2}}>
          Chạy từ thân não tới <span style={{color: ORANGE}}>khoảng đốt L1</span>
        </div>
      </Card>
      <Card t={t} a={T.n31 - 0.3} b={E(12) + 0.35} tag="DÂY THẦN KINH TỦY" color={AMBER} src="Nguồn: Mayfield Clinic, Anatomy of the Spine">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
          <span style={{fontSize: 112, lineHeight: 1.05, color: '#D6A400', minWidth: 150, textAlign: 'right'}}>{n31}</span>
          <span style={{fontSize: 52, color: NAVY}}>/ 31 cặp</span>
        </div>
      </Card>
      <Card t={t} a={T.know - 0.2} b={E(14) + 0.35} tag="ĐAU THẮT LƯNG TRÊN THẾ GIỚI · NĂM 2020" src="Nguồn: GBD 2021, Lancet Rheumatology, 2023">
        <div style={{fontSize: 96, lineHeight: 1.08, whiteSpace: 'nowrap', opacity: sm(t, T.n619 - 0.3, 0.4)}}>≈ {n619} triệu người</div>
        <div style={{fontSize: 38, fontWeight: 800, color: NAVY, opacity: sm(t, T.leading, 0.5)}}>Nguyên nhân hàng đầu gây hạn chế sinh hoạt</div>
      </Card>
    </>
  );
};

/* ---------- thói quen (s15) và khi nào đi khám (s16) ---------- */
const Row = ({icon, text, k}: {icon: React.ReactNode; text: string; k: number}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, height: 74, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
    {icon}
    <div style={{fontWeight: 900, fontSize: 52, color: NAVY, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);
const Dot = ({children, bg}: {children: React.ReactNode; bg: string}) => (
  <div style={{width: 64, height: 64, borderRadius: 32, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{children}</div>
);
const Habits = ({t}: {t: number}) => (
  <Card t={t} a={T.standUp - 0.3} b={E(15) + 0.4} tag="TỐT CHO LƯNG · NÊN LÀM" color={NAVY} src="Nguồn: NHS; NIAMS (NIH)">
    <Row k={sm(t, T.standUp - 0.1, 0.35)} text="Đứng dậy" icon={<Dot bg={GREEN}><svg width={36} height={36} viewBox="0 0 36 36"><path d="M18 30 V8 M8 17 L18 7 L28 17" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg></Dot>} />
    <Row k={sm(t, T.walk - 0.1, 0.35)} text="Đi lại" icon={<Dot bg={BLUE}><svg width={36} height={36} viewBox="0 0 36 36"><circle cx={20} cy={7} r={4} fill="#fff" /><path d="M20 12 L16 24 L24 32 M16 24 L8 31 M20 12 L30 18 M20 12 L10 17" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></svg></Dot>} />
    <Row k={sm(t, T.moveLight - 0.1, 0.35)} text="Vận động nhẹ" icon={<Dot bg={ORANGE}><svg width={36} height={36} viewBox="0 0 36 36"><path d="M4 22 q7 -16 14 0 t14 0" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></svg></Dot>} />
  </Card>
);
const Doctor = ({t}: {t: number}) => (
  <Card t={t} a={S(16) + 0.1} b={E(16) + 0.4} tag="KHI NÀO NÊN ĐI KHÁM" color={NAVY} src="Nguồn: NIAMS (NIH); NHS">
    <div style={{display: 'flex', alignItems: 'center', gap: 22, paddingTop: 4}}>
      <Dot bg={RED}><svg width={40} height={40} viewBox="0 0 40 40"><rect x={16} y={6} width={8} height={28} rx={3} fill="#fff" /><rect x={6} y={16} width={28} height={8} rx={3} fill="#fff" /></svg></Dot>
      <div style={{fontSize: 46, lineHeight: 1.2}}>
        Đau kéo dài, hoặc kèm <span style={{color: RED}}>tê, yếu chân</span>
        <br />
        <span style={{color: RED}}>→ nên đi khám</span>
      </div>
    </div>
  </Card>
);

/* ---------- đường chữ S vẽ theo đường tâm cột sống ---------- */
const SPath = ({t}: {t: number}) => {
  const a = T.curve + 1.7;
  const b = T.letterS + 0.6;
  const k = win(t, a, S(9) + 0.1, 0.35);
  if (k < 0.01) return null;
  const draw = ease((t - a) / (b - a));
  const pts = VERT.map((v) => project(t, new THREE.Vector3(0.06, v.c[1], v.za + 1.4)));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - draw} />
      <path d={d} pathLength={1} fill="none" stroke={ORANGE} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - draw} />
    </svg>
  );
};

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [T.rod, T.cut + 0.3, 'hình minh hoạ · thanh xương vẽ bằng đồ hoạ'],
    [T.outer - 0.3, S(6) + 0.8, 'hình minh hoạ · đĩa đệm vẽ to hơn thật'],
    [T.front - 0.5, S(11) - 0.1, 'hình minh hoạ · dây chằng, cơ bụng vẽ bằng đồ hoạ'],
    [T.canal - 0.2, T.done - 0.2, 'hình minh hoạ · tủy sống, dây thần kinh vẽ bằng đồ hoạ'],
  ];
  const it = items.find(([a, b]) => t >= a && t < b);
  if (!it) return null;
  const k = win(t, it[0], it[1], 0.3);
  return (
    <div style={{position: 'absolute', left: 24, top: 1098, opacity: k * 0.95, background: 'rgba(0,0,0,0.38)', color: '#E6F1FF', borderRadius: 14, padding: '2px 16px', fontFamily: FONT, fontWeight: 600, fontSize: 28, whiteSpace: 'nowrap'}}>
      {it[2]}
    </div>
  );
};

/* ---------- Nô-nô: biểu tượng nhỏ ở góc, chỉ là thương hiệu ---------- */
const Nono = ({t}: {t: number}) => {
  const bob = Math.sin(t * 2.6) * 3;
  return (
    <svg width={96} height={96} viewBox="-60 -60 120 120" style={{position: 'absolute', right: 30, top: 206 + bob, opacity: 0.95 * (1 - sm(t, E(17) - 0.1, 0.4))}}>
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

/* ---------- âm thanh: nhẹ, không âm báo ồn đè lên giọng ---------- */
export const sfxList = (): Sfx[] => {
  const marks = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'ok').map(([at]) => at));
  return [
    {t: 0.3, src: 'sfx/whoosh-02.wav', v: 0.2},
    {t: T.rod, src: 'sfx/pop-03.wav', v: 0.25},
    {t: T.cannot + 0.4, src: 'sfx/click-01.wav', v: 0.2},
    {t: T.cut + 0.2, src: 'sfx/whoosh-02.wav', v: 0.2},
    {t: T.n7, src: 'sfx/ping-01.wav', v: 0.16},
    {t: T.n12, src: 'sfx/ping-01.wav', v: 0.16},
    {t: T.n5, src: 'sfx/ping-01.wav', v: 0.16},
    {t: T.rubBone, src: 'sfx/click-01.wav', v: 0.2},
    {t: T.addDisc, src: 'sfx/whoosh-02.wav', v: 0.2},
    {t: T.disc, src: 'sfx/pop-01.wav', v: 0.24},
    {t: T.sacrum - 0.4, src: 'sfx/whoosh-02.wav', v: 0.2},
    {t: T.curve, src: 'sfx/riser-01.wav', v: 0.14},
    {t: T.lig, src: 'sfx/whoosh-02.wav', v: 0.16},
    {t: T.muscles, src: 'sfx/pop-03.wav', v: 0.22},
    {t: T.cord, src: 'sfx/ping-01.wav', v: 0.2},
    {t: T.n31, src: 'sfx/riser-01.wav', v: 0.14},
    {t: T.done, src: 'sfx/ding-01.wav', v: 0.3},
    {t: T.standUp, src: 'sfx/pop-01.wav', v: 0.2},
    ...marks.map((at) => ({t: at, src: 'sfx/pop-01.wav', v: 0.16})),
    ...PILLS.map((p) => ({t: p.from, src: 'sfx/pop-01.wav', v: 0.1})),
  ];
};

export const LapCotSongOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <SPath t={t} />
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Header t={t} frame={frame} />
    <Checklist t={t} frame={frame} />
    <Cards t={t} />
    <Habits t={t} />
    <Doctor t={t} />
    <Disclaimer t={t} />
    <Nono t={t} />
    <Captions t={t} tl={timeline} />
    <Watermark t={t} tl={timeline} />
    <Outro t={t} tl={timeline} note="Cùng khám phá cơ thể qua từng video" />
    <Mix tl={timeline} sfx={sfxList()} />
  </AbsoluteFill>
);

export const _unused = SAFE;
