/* Lớp phủ 2D của V032 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   thang đường máu (Bản 7), dòng "hình minh hoạ", phụ đề, watermark, màn kết. Hộp tick và nhãn ở cột phải (chủ thể lệch trái); mọi chữ nhãn >= 38px trên khung 1080,
   dòng nguồn trên thẻ >= 34px; phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts). Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md.
   Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, kf, timeline} from './moc';
import * as H from './hinh';
import {ENZ_WINDOW, ISL_WINDOW} from './trang-thai';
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
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT TUYẾN TUỴ', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Thân tuỵ', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Ống tuỵ', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Men tiêu hoá', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Tiểu đảo tuỵ', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Tế bào beta', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Tế bào an-pha', color: ORANGE},
  {from: T.b7 - 0.1, to: S(11) - 0.1, tag: 'BẢN 7', title: 'Vòng điều hoà', color: ORANGE},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'XONG', title: 'Tuỵ đã lắp xong', color: GREEN},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'ĐƯỜNG HUYẾT', title: '', color: TEAL},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'DẤU HIỆU', title: '', color: BLUE},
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
  {text: 'Có thân tuỵ', marks: [[T.spine + 1.0, 'ok']]},
  {text: 'Có ống tuỵ', marks: [[T.digest + 1.0, 'ok']]},
  {text: 'Có men tiêu hoá', marks: [[E(5) - 0.2, 'ok']]},
  {text: 'Có tiểu đảo', marks: [[E(6) - 0.25, 'ok']]},
  {text: 'Làm ra insulin', marks: [[E(7) - 0.5, 'ok']]},
  {text: 'Làm ra glucagon', marks: [[T.use + 0.1, 'ok']]},
  {text: 'Cân bằng đường', marks: [[T.range + 0.9, 'ok']]},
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
        <span>TUỴ CẦN</span>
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
type Pill = {lines: string[]; from: number; to: number; at: () => THREE.Vector3; bg: string};
const M = (x: number, y: number, z = 0) => () => new THREE.Vector3(x, y, z);
const stageWorld = (c: THREE.Vector3, x: number, y: number, z: number) => new THREE.Vector3(c.x + H.STAGE_SCALE * x, c.y + H.STAGE_SCALE * y, c.z + H.STAGE_SCALE * z);
const SI = (x: number, y: number, z = 0.6) => () => stageWorld(H.STAGE_I, x, y, z);
const SE = (x: number, y: number, z = 0.6) => () => stageWorld(H.STAGE_E, x, y, z);
const cellPos = (kind: 'beta' | 'alpha', n: number) => H.CELLS.filter((c) => c.kind === kind)[n].p;
const PINK = '#E0457F';
const GOLDBG = '#D6A400';
const PAN = '#E8702A';
const BILEBG = '#7FA320';
const ENZ = '#1FA68A';
const SUGAR = '#C99A00';
const BETAC = '#5A74E8';
const ALPHAC = '#E8802A';
const LIVERBG = '#B04A3C';
const PILLS: Pill[] = [
  // mở đầu
  {lines: ['TUYẾN TUỴ'], from: T.organ - 0.1, to: T.behind - 0.1, at: M(0.5, 0.3, 1.8), bg: PAN},
  {lines: ['DẠ DÀY'], from: T.behind - 0.1, to: T.design - 0.1, at: M(3.0, 7.0, 3.6), bg: PINK},
  // Bản 1
  {lines: ['THÂN TUỴ'], from: T.body - 0.1, to: T.fish - 0.1, at: M(0, 0.6, 1.6), bg: PAN},
  {lines: ['HÌNH CON CÁ'], from: T.fish - 0.1, to: T.cm15 - 0.1, at: M(2.0, 1.5, 0.6), bg: PAN},
  {lines: ['DẠ DÀY'], from: T.stomach - 0.1, to: T.spine - 0.1, at: M(2.4, 6.0, 5.0), bg: PINK},
  {lines: ['CỘT SỐNG'], from: T.spine - 0.1, to: S(3) - 0.1, at: M(-1.2, 0.0, -6.0), bg: '#A57A3A'},
  // s3
  {lines: ['ĐẦU TUỴ', 'RỘNG NHẤT'], from: T.head - 0.1, to: T.duodenum - 0.1, at: M(-4.6, -0.6, 1.9), bg: '#E89A1E'},
  {lines: ['TÁ TRÀNG'], from: T.duodenum - 0.1, to: T.tail - 0.15, at: M(-7.0, -2.6, 1.5), bg: GOLDBG},
  {lines: ['ĐUÔI TUỴ', 'MẢNH NHẤT'], from: T.tail - 0.1, to: T.spleen - 0.1, at: M(5.0, 2.8, -0.6), bg: PURPLE},
  {lines: ['LÁCH'], from: T.spleen - 0.1, to: S(4) + 0.1, at: M(7.6, 4.4, -1.0), bg: '#8A5BC0'},
  // Bản 2
  {lines: ['ỐNG TUỴ'], from: T.duct - 0.1, to: T.bile - 0.1, at: M(0.9, 1.45, 1.0), bg: GOLDBG},
  {lines: ['ỐNG MẬT'], from: T.bile - 0.1, to: T.both - 0.1, at: M(-3.4, 4.2, 1.8), bg: BILEBG},
  {lines: ['CÙNG ĐỔ VÀO', 'TÁ TRÀNG'], from: T.both - 0.1, to: E(4) + 0.3, at: M(-5.6, -3.0, 0.8), bg: GOLDBG},
  // Bản 3
  {lines: ['DỊCH TUỴ'], from: T.perDay - 0.1, to: T.cut - 1.0, at: M(0.9, 1.45, 1.0), bg: ENZ},
  {lines: ['MEN TIÊU HOÁ'], from: T.enzyme - 0.1, to: T.carb - 0.2, at: SE(4.6, 4.9), bg: ENZ},
  {lines: ['BỘT ĐƯỜNG'], from: T.carb - 0.2, to: T.fat - 0.2, at: SE(-3.4, 2.7), bg: '#D98A1E'},
  {lines: ['CHẤT BÉO'], from: T.fat - 0.2, to: T.protein - 0.2, at: SE(2.5, 3.0), bg: GOLDBG},
  {lines: ['CHẤT ĐẠM'], from: T.protein - 0.2, to: E(5) + 0.3, at: SE(-0.3, -2.9), bg: PINK},
  // Bản 4
  {lines: ['MỖI CHẤM', 'LÀ MỘT CỤM'], from: T.scatter + 0.2, to: T.cluster - 0.1, at: () => H.ISLET_DOTS[18].p.clone(), bg: TEAL},
  {lines: ['CỤM TẾ BÀO', 'NHỎ XÍU'], from: T.cluster - 0.1, to: T.hormone - 0.8, at: () => H.ISLET_DOTS[26].p.clone(), bg: TEAL},
  {lines: ['TIỂU ĐẢO TUỴ'], from: T.hormone - 0.2, to: E(6) + 0.3, at: SI(-1.4, 2.6), bg: TEAL},
  // Bản 5
  {lines: ['TẾ BÀO BETA'], from: T.beta - 0.1, to: T.makeInsulin - 0.1, at: () => stageWorld(H.STAGE_I, ...cellPos('beta', 3)), bg: BETAC},
  {lines: ['INSULIN'], from: T.makeInsulin - 0.1, to: T.meal - 0.1, at: () => stageWorld(H.STAGE_I, ...cellPos('beta', 5)), bg: '#2F8FE8'},
  {lines: ['ĐƯỜNG', 'VÀO MÁU'], from: T.meal - 0.1, to: T.rise - 0.1, at: SI(4.5, -0.4, 1.0), bg: SUGAR},
  {lines: ['ĐƯỜNG MÁU', 'TĂNG'], from: T.rise - 0.1, to: T.signal - 0.1, at: SI(2.2, -2.9, 1.0), bg: SUGAR},
  {lines: ['TIẾT', 'INSULIN'], from: T.signal - 0.1, to: E(7) + 0.2, at: SI(-1.0, -2.5, 1.2), bg: '#2F8FE8'},
  // s8
  {lines: ['INSULIN', 'LÀ CHÌA KHOÁ'], from: T.key - 0.1, to: T.open - 0.1, at: SI(-1.8, 1.8, 1.4), bg: '#2F8FE8'},
  {lines: ['CỬA TẾ BÀO'], from: T.open - 0.1, to: T.glucoseIn - 0.1, at: SI(1.0, 0.0, 1.0), bg: GOLDBG},
  {lines: ['ĐƯỜNG', 'CHUI VÀO'], from: T.glucoseIn - 0.1, to: T.energy - 0.1, at: SI(3.2, -0.6, 0.8), bg: SUGAR},
  {lines: ['NĂNG LƯỢNG'], from: T.energy - 0.1, to: E(8) + 0.3, at: SI(4.2, 1.8, 0.6), bg: ORANGE},
  // Bản 6
  {lines: ['TẾ BÀO', 'AN-PHA'], from: T.b6 + 0.2, to: T.makeGlucagon - 0.1, at: () => stageWorld(H.STAGE_I, ...cellPos('alpha', 2)), bg: ALPHAC},
  {lines: ['GLUCAGON'], from: T.makeGlucagon - 0.1, to: T.tellLiver - 0.1, at: () => stageWorld(H.STAGE_I, ...cellPos('alpha', 1)), bg: ALPHAC},
  {lines: ['GAN'], from: T.tellLiver + 0.8, to: T.store - 0.1, at: M(-7.0, 7.4, 2.0), bg: LIVERBG},
  {lines: ['ĐƯỜNG', 'DỰ TRỮ'], from: T.store - 0.1, to: T.use - 0.1, at: M(-7.2, 5.0, 1.0), bg: '#B88A2E'},
  {lines: ['ĐƯỜNG RA', 'DÙNG'], from: T.use - 0.1, to: E(9) + 0.3, at: M(-3.8, -0.6, 3.5), bg: SUGAR},
  // s11
  {lines: ['MEN TIÊU HOÁ', 'VÀO TÁ TRÀNG'], from: T.enzymeDone - 0.1, to: T.steady - 0.2, at: M(-5.6, -3.0, 0.8), bg: ENZ},
];
const FS = 38;
const LH = 44;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = Math.min(1.08, springIn(frame, p.from));
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, p.at());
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
const Card = ({t, a, b, tag, children, src, color = RED, left = false, width}: {t: number; a: number; b: number; tag: string; children: React.ReactNode; src?: string; color?: string; left?: boolean; width?: number}) => {
  const k = win(t, a, b, 0.4);
  if (k < 0.01) return null;
  const pos = left ? {left: 24, top: CARD_TOP + (1 - k) * -30, width} : {left: 24, right: 24, top: CARD_TOP + (1 - k) * -30};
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
    {/* s2: tuỵ dài khoảng 15 cm (Cleveland Clinic: 6 inch) */}
    <Card t={t} a={T.cm15 - 0.45} b={T.behindStomach - 0.15} tag="TUỴ DÀI KHOẢNG" src="Nguồn: Cleveland Clinic" color={PAN} left width={612}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16, whiteSpace: 'nowrap', opacity: sm(t, T.cm15 - 0.45, 0.3)}}>
        <span style={{fontSize: 80, lineHeight: 1.1}}>≈ 15 cm</span>
        <span style={{fontSize: 36, color: NAVY}}>cỡ bàn tay</span>
      </div>
    </Card>
    {/* s5: 1 đến 4 lít dịch tuỵ mỗi ngày */}
    <Card t={t} a={T.n1 - 0.55} b={T.enzyme - 0.1} tag="MỖI NGÀY, TUỴ LÀM RA" src="Nguồn: Cleveland Clinic" color={ENZ} left width={612}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16, whiteSpace: 'nowrap', opacity: sm(t, T.n1 - 0.5, 0.3)}}>
        <span style={{fontSize: 88, lineHeight: 1.1}}>≈ 1–4 lít</span>
      </div>
      <div style={{fontSize: 42, color: NAVY, lineHeight: 1.15, whiteSpace: 'nowrap', opacity: sm(t, T.liters - 0.2, 0.3)}}>dịch tuỵ giàu men</div>
    </Card>
    {/* s6: khoảng 1 triệu tiểu đảo */}
    <Card t={t} a={T.million - 0.45} b={T.hormone - 0.85} tag="TRONG TUỴ CÓ KHOẢNG" src="Nguồn: Atkinson và cs., 2020" color={TEAL} left width={612}>
      <div style={{fontSize: 88, lineHeight: 1.1, whiteSpace: 'nowrap', opacity: sm(t, T.million - 0.45, 0.3)}}>≈ 1 triệu</div>
      <div style={{fontSize: 42, color: NAVY, lineHeight: 1.15, whiteSpace: 'nowrap', opacity: sm(t, T.million - 0.4, 0.3)}}>tiểu đảo tuỵ</div>
    </Card>
    {/* s12: 1 gam, 1 đến 2 phần trăm khối tuỵ */}
    <Card t={t} a={S(12) + 0.05} b={E(12) + 0.4} tag="1 TRIỆU TIỂU ĐẢO CỘNG LẠI" src="Nguồn: Atkinson và cs., Diabetologia 2020" color={NAVY}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 104, whiteSpace: 'nowrap', opacity: sm(t, T.gram - 0.5, 0.3)}}>
        <span style={{fontSize: 88, lineHeight: 1.05, color: TEAL}}>≈ 1 gam</span>
        <span style={{fontSize: 42, color: NAVY, lineHeight: 1.1}}>cân nặng</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 104, whiteSpace: 'nowrap', opacity: sm(t, T.pct1 - 0.5, 0.3)}}>
        <span style={{fontSize: 88, lineHeight: 1.05, color: ORANGE}}>1–2%</span>
        <span style={{fontSize: 42, color: NAVY, lineHeight: 1.1}}>khối tuỵ</span>
      </div>
      <Row k={sm(t, T.rest - 0.35, 0.3)} text="Phần lớn còn lại lo tiêu hoá" color={ENZ} size={42} />
    </Card>
    {/* s13: đường huyết đôi khi không có triệu chứng */}
    <Card t={t} a={S(13) + 0.05} b={E(13) + 0.4} tag="ĐƯỜNG HUYẾT CAO" src="Nguồn: CDC" color={NAVY}>
      <Row k={sm(t, T.noSym - 0.4, 0.3)} text="Đôi khi không có triệu chứng rõ" color={ORANGE} size={44} />
      <Row k={sm(t, T.bloodTest - 0.4, 0.3)} text="Muốn biết: xét nghiệm máu" color={BLUE} size={46} />
    </Card>
    {/* s14: các dấu hiệu chung (NIDDK) */}
    <Card t={t} a={S(14) + 0.05} b={E(14) + 0.4} tag="DẤU HIỆU THƯỜNG GẶP CỦA ĐÁI THÁO ĐƯỜNG" src="Nguồn: NIDDK (NIH)" color={NAVY}>
      <Row k={sm(t, T.urine - 0.3, 0.25)} text="Đi tiểu nhiều" size={38} h={44} />
      <Row k={sm(t, T.thirst - 0.3, 0.25)} text="Khát nhiều" size={38} h={44} />
      <Row k={sm(t, T.hungry - 0.3, 0.25)} text="Đói nhiều" size={38} h={44} />
      <Row k={sm(t, T.blur - 0.3, 0.25)} text="Nhìn mờ" size={38} h={44} />
      <Row k={sm(t, T.tired - 0.3, 0.25)} text="Mệt" size={38} h={44} />
      <Row k={sm(t, T.sore - 0.3, 0.25)} text="Vết loét lâu lành" size={38} h={44} />
      <Row k={sm(t, T.infect - 0.3, 0.25)} text="Hay bị nhiễm trùng" size={38} h={44} />
      <Row k={sm(t, T.doctor - 0.4, 0.3)} text="Nói với bác sĩ để được xét nghiệm" color={GREEN} size={38} h={54} />
    </Card>
    {/* s15: ai nên hỏi bác sĩ về xét nghiệm */}
    <Card t={t} a={S(15) + 0.05} b={E(15) + 0.45} tag="HỎI BÁC SĨ VỀ XÉT NGHIỆM ĐƯỜNG HUYẾT" src="Nguồn: NIDDK (NIH)" color={NAVY}>
      <Row k={sm(t, T.age35 - 0.3, 0.3)} text="Từ 35 tuổi trở lên" />
      <Row k={sm(t, T.over - 0.3, 0.3)} text="Thừa cân, kèm yếu tố nguy cơ khác" size={40} />
      <div style={{height: 14}} />
      <Row k={sm(t, T.retest - 0.3, 0.3)} text="Kết quả bình thường: thử lại mỗi 3 năm" color={BLUE} size={38} />
    </Card>
  </>
);

/* ---------- thang đường máu (Bản 7): insulin hạ xuống, glucagon nâng lên, giữ trong ngưỡng ---------- */
const GAUGE = {x: 36, y: 318, w: 600, h: 440};
const sugarMarker = (t: number) =>
  kf(
    [
      [S(10), 0.88],
      [T.insDown - 0.1, 0.88],
      [T.insDown + 1.4, 0.3],
      [T.glucUp - 0.3, 0.3],
      [T.glucUp + 1.2, 0.5],
      [T.balance + 0.4, 0.5],
    ],
    t,
  ) +
  0.025 * Math.sin(t * 3) * sm(t, T.balance, 0.6);
const Gauge = ({t}: {t: number}) => {
  const k = win(t, S(10) + 0.05, E(10) + 0.5, 0.4);
  if (k < 0.01) return null;
  const barX = 90;
  const barW = 96;
  const top = 92;
  const bot = 408;
  const yOf = (v: number) => bot - v * (bot - top);
  const m = sugarMarker(t);
  const insA = win(t, T.insDown - 0.2, T.glucUp - 0.2, 0.25);
  const gluA = win(t, T.glucUp - 0.2, T.balance + 0.3, 0.25);
  const inBand = m > 0.42 && m < 0.58;
  return (
    <div style={{position: 'absolute', left: GAUGE.x, top: GAUGE.y, width: GAUGE.w, height: GAUGE.h, opacity: k, borderRadius: 30, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', fontFamily: FONT, color: WHITE}}>
      <div style={{position: 'absolute', left: 28, top: 10, fontWeight: 800, fontSize: 36, color: '#BFE9F0', whiteSpace: 'nowrap'}}>ĐƯỜNG MÁU</div>
      <svg width={GAUGE.w} height={GAUGE.h} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={barX} y={top} width={barW} height={bot - top} rx={26} fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
        <rect x={barX - 6} y={yOf(0.58)} width={barW + 12} height={yOf(0.42) - yOf(0.58)} rx={10} fill={GREEN} opacity={0.82} />
        <circle cx={barX + barW / 2} cy={yOf(m)} r={30} fill={inBand ? '#7CF0A8' : AMBER} stroke="#fff" strokeWidth={5} />
        {insA > 0.01 && (
          <g opacity={insA} transform={`translate(${barX + barW + 70}, ${yOf(0.7)})`}>
            <path d="M0 -50 L0 50 M-26 24 L0 52 L26 24" stroke="#5AA8FF" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        )}
        {gluA > 0.01 && (
          <g opacity={gluA} transform={`translate(${barX + barW + 70}, ${yOf(0.34)})`}>
            <path d="M0 50 L0 -50 M-26 -24 L0 -52 L26 -24" stroke="#FF9A3D" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', left: barX + barW + 12, top: yOf(0.58) - 6, fontWeight: 800, fontSize: 34, color: '#9CF0BC', whiteSpace: 'nowrap', opacity: sm(t, T.range - 0.6, 0.4)}}>ngưỡng khoẻ mạnh</div>
      <div style={{position: 'absolute', left: barX + barW + 120, top: yOf(0.7) - 40, fontWeight: 900, fontSize: 40, color: '#8EC4FF', lineHeight: '42px', opacity: insA}}>INSULIN<br />HẠ</div>
      <div style={{position: 'absolute', left: barX + barW + 120, top: yOf(0.34) - 40, fontWeight: 900, fontSize: 40, color: '#FFB36B', lineHeight: '42px', opacity: gluA}}>GLUCAGON<br />NÂNG</div>
      <div style={{position: 'absolute', left: barX + barW + 12, top: top - 8, fontWeight: 700, fontSize: 34, color: '#BFE9F0', whiteSpace: 'nowrap'}}>cao</div>
      <div style={{position: 'absolute', left: barX + barW + 12, top: bot - 38, fontWeight: 700, fontSize: 34, color: '#BFE9F0', whiteSpace: 'nowrap'}}>thấp</div>
    </div>
  );
};

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [T.duct - 0.3, T.cut - 1.0, 'hình minh hoạ · hạt dịch vẽ'],
    [ENZ_WINDOW[0] + 0.3, ENZ_WINDOW[1], 'hình minh hoạ · men và thức ăn vẽ'],
    [S(6) - 0.1, ISL_WINDOW[0] + 0.2, 'hình minh hoạ · chấm sáng vẽ thêm'],
    [ISL_WINDOW[0] + 0.3, S(8) - 0.05, 'hình minh hoạ · tiểu đảo vẽ to hơn thật'],
    [S(8) - 0.05, S(9) - 0.1, 'hình minh hoạ · cửa tế bào vẽ'],
    [S(9) - 0.1, ISL_WINDOW[1], 'hình minh hoạ · tiểu đảo vẽ to hơn thật'],
    [T.tellLiver - 0.2, E(9) + 0.2, 'hình minh hoạ · đường đi vẽ'],
    [S(10), E(10) + 0.3, 'hình minh hoạ · thang đường máu'],
    [T.done, S(12) - 0.2, 'hình minh hoạ · các hạt vẽ thêm'],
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

export const LapTuyenTuyOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Header t={t} frame={frame} />
    <Checklist t={t} frame={frame} />
    <Gauge t={t} />
    <Cards t={t} />
    <Disclaimer t={t} />
    <Nono t={t} />
    <Captions t={t} tl={timeline} />
    <Watermark t={t} tl={timeline} />
    <Outro t={t} tl={timeline} note="Cùng khám phá cơ thể qua từng video" />
    <Mix tl={timeline} music={MUSIC} musicEnd={MUSIC_END} musicEndAt={MUSIC_END_AT} sfx={buildSfx({ticks: TICK_TIMES, fails: FAIL_TIMES, pills: PILL_TIMES})} />
  </AbsoluteFill>
);
