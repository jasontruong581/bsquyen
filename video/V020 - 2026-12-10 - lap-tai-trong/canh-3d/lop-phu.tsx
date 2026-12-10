/* Lớp phủ 2D của V020 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Mọi chữ nhãn ≥ 36px trên khung 1080; phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts).
   Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {modelToWorld, project} from './may-quay';
import {T, S, E, W, clamp01, sm, win, timeline} from './moc';
import * as H from './hinh';
import {STAGE, STAGE_WINDOWS, onStage} from './trang-thai';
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
const PANEL = 'rgba(6,26,61,0.72)';

const ease = (f: number) => 1 - Math.pow(1 - clamp01(f), 3);
const springIn = (frame: number, t0: number) => spring({frame: frame - Math.round(t0 * FPS), fps: FPS, config: {damping: 13, stiffness: 170}});

/* ---------- tiêu đề "Bản N" ---------- */
type Head = {from: number; to: number; tag: string; title: string; color: string};
const HEADS: Head[] = [
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT CHIẾC TAI', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Vành tai, ống tai', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Màng nhĩ', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Ba xương nhỏ', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Ốc tai', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Tế bào lông', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Ống bán khuyên', color: ORANGE},
  {from: T.b7 - 0.1, to: S(9) - 0.1, tag: 'BẢN 7', title: 'Dây thần kinh', color: ORANGE},
  {from: S(9) - 0.1, to: S(10) - 0.1, tag: 'XONG', title: 'Âm thanh đi vào não', color: GREEN},
  {from: S(10) - 0.1, to: S(11) - 0.1, tag: 'BẠN CÓ BIẾT?', title: 'Tế bào lông', color: AMBER},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'ÂM THANH QUÁ LỚN', title: '', color: BLUE},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'NGƯỜI TRẺ', title: '', color: PURPLE},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'QUY TẮC DỄ NHỚ', title: '', color: TEAL},
  {from: S(14) - 0.1, to: S(16) - 0.1, tag: 'LƯU Ý', title: 'Khi nào đi khám', color: RED},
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

/* ---------- hộp tick ---------- */
type Mark = 'none' | 'fail' | 'ok';
const ITEMS: {text: string; marks: [number, Mark][]}[] = [
  {text: 'Đón âm thanh', marks: [[T.enter + 0.9, 'ok']]},
  {text: 'Rung theo âm', marks: [[T.nothing + 0.2, 'fail'], [T.vib + 0.3, 'ok']]},
  {text: 'Truyền rung động', marks: [[T.chain + 1.3, 'ok']]},
  {text: 'Sóng trong dịch', marks: [[T.ripple + 1.5, 'ok']]},
  {text: 'Ra tín hiệu điện', marks: [[T.elec + 0.2, 'ok']]},
  {text: 'Giữ thăng bằng', marks: [[T.balance + 0.4, 'ok']]},
  {text: 'Gửi tin về não', marks: [[T.brain, 'ok']]},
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
    <div style={{position: 'absolute', left: 24, top: 318, width: 396, padding: '10px 16px 6px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * -40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE0FF', marginBottom: 2, whiteSpace: 'nowrap'}}>
        <span>TAI CẦN</span>
        <span style={{color: done === 7 ? GREEN : AMBER}}>{done}/7</span>
      </div>
      {ITEMS.map((it, i) => {
        const {m, since} = markAt(it.marks, t);
        const pop = m === 'none' ? 0 : Math.min(1.15, springIn(frame, since));
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 46, fontWeight: 700, fontSize: 36, whiteSpace: 'nowrap', color: m === 'ok' ? WHITE : m === 'fail' ? '#FFB3AB' : '#9DB6D6'}}>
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

/* ---------- nhãn có đường chỉ (cột trái, dưới hộp tick) ---------- */
type Pill = {lines: string[]; from: number; to: number; at: (t: number) => THREE.Vector3; bg: string};
const M = (x: number, y: number, z = 0) => (t: number) => modelToWorld(t, new THREE.Vector3(x, y, z));
const MV = (v: THREE.Vector3) => (t: number) => modelToWorld(t, v);
const ST = (x: number, y: number, z = 0) => () => STAGE.clone().add(new THREE.Vector3(x, y, z));
const BROWN = '#B77A1E';
const GOLDBG = '#D6A400';
const PILLS: Pill[] = [
  // Bản 1
  {lines: ['VÀNH TAI'], from: T.pinna - 0.1, to: T.canal - 0.1, at: M(0, 1.2, 0.9), bg: ORANGE},
  {lines: ['ỐNG TAI'], from: T.canal - 0.1, to: T.enter - 0.1, at: M(2.1, -0.15, 0), bg: BLUE},
  {lines: ['SÓNG ÂM VÀO'], from: T.enter - 0.1, to: T.nothing - 0.1, at: M(1.4, -0.1, 0), bg: BLUE},
  {lines: ['CHƯA AI', 'NHẬN RA'], from: T.nothing - 0.1, to: T.b2 - 0.1, at: M(3.35, -0.36, 0), bg: RED},
  // Bản 2
  {lines: ['MÀNG NHĨ'], from: T.drum - 0.1, to: T.wave2 - 0.1, at: MV(H.DRUM_C), bg: '#E8702A'},
  {lines: ['RUNG THEO', 'SÓNG ÂM'], from: T.wave2 - 0.1, to: E(3) + 0.2, at: MV(H.DRUM_C), bg: '#E8702A'},
  // Bản 3
  {lines: ['TAI GIỮA'], from: T.mid - 0.1, to: T.malleus - 0.15, at: M(4.15, 0.95, 0), bg: BLUE},
  {lines: ['XƯƠNG BÚA'], from: T.malleus - 0.15, to: T.incus - 0.15, at: MV(H.MAL_HEAD), bg: BROWN},
  {lines: ['XƯƠNG ĐE'], from: T.incus - 0.15, to: T.stapes - 0.15, at: MV(H.INC_BODY), bg: '#2B7FC0'},
  {lines: ['XƯƠNG', 'BÀN ĐẠP'], from: T.stapes - 0.15, to: T.chain - 0.15, at: M(4.6, -0.38, 0), bg: '#2F9D62'},
  {lines: ['CHUYỂN', 'RUNG ĐỘNG'], from: T.chain - 0.15, to: E(4) + 0.2, at: M(4.2, 0.1, 0), bg: BLUE},
  // Bản 4
  {lines: ['ỐC TAI'], from: T.coch - 0.1, to: T.fluid - 0.1, at: MV(H.cochPoint(0.12)), bg: TEAL},
  {lines: ['ĐẦY DỊCH'], from: T.fluid - 0.1, to: T.ripple - 0.1, at: MV(H.cochPoint(0.3)), bg: TEAL},
  {lines: ['DỊCH GỢN', 'THÀNH SÓNG'], from: T.ripple - 0.1, to: STAGE_WINDOWS[0][0] + 0.2, at: MV(H.cochPoint(0.45)), bg: TEAL},
  // Bản 5 (mô hình phóng to)
  {lines: ['TẾ BÀO LÔNG'], from: T.hair - 0.1, to: T.ride - 0.1, at: ST(0.5, 0.4, 0.3), bg: '#E0457F'},
  {lines: ['LƯỚT THEO', 'SÓNG'], from: T.ride - 0.1, to: T.convert - 0.1, at: ST(-0.7, 0.05, 0.5), bg: '#E0457F'},
  {lines: ['THÀNH TÍN', 'HIỆU ĐIỆN'], from: T.convert - 0.1, to: E(6) + 0.1, at: ST(1.5, -0.38, 0), bg: GOLDBG},
  // Bản 6
  {lines: ['ỐNG BÁN', 'KHUYÊN'], from: T.loops - 0.1, to: T.rotate - 0.1, at: MV(H.scAt(1, 0.5)), bg: PURPLE},
  {lines: ['ĐẦU XOAY'], from: T.rotate - 0.1, to: T.tell - 0.1, at: MV(H.scAt(0, 0.5)), bg: PURPLE},
  {lines: ['BÁO CHO NÃO'], from: T.tell - 0.1, to: T.balance - 0.1, at: MV(H.scAt(2, 0.5)), bg: PURPLE},
  {lines: ['GIỮ', 'THĂNG BẰNG'], from: T.balance - 0.1, to: E(7) + 0.2, at: MV(H.VEST), bg: PURPLE},
  // Bản 7
  {lines: ['DÂY THẦN KINH', 'THÍNH GIÁC'], from: T.nerve - 0.1, to: T.carry - 0.1, at: M(7.6, -0.6, -0.2), bg: GOLDBG},
  {lines: ['TÍN HIỆU ĐIỆN'], from: T.carry - 0.1, to: T.brain - 0.45, at: M(8.8, -0.7, -0.08), bg: GOLDBG},
  {lines: ['NÃO'], from: T.brain - 0.45, to: E(8) + 0.3, at: MV(H.BRAIN_C.clone().add(new THREE.Vector3(-1.2, 1.7, 0))), bg: '#E0457F'},
  // s9: tín hiệu đi hết đường
  {lines: ['ỐNG TAI'], from: T.pCanal - 0.15, to: T.pDrum - 0.1, at: M(2.1, -0.15, 0), bg: BLUE},
  {lines: ['MÀNG NHĨ'], from: T.pDrum - 0.1, to: T.pBones - 0.1, at: MV(H.DRUM_C), bg: '#E8702A'},
  {lines: ['BA XƯƠNG NHỎ'], from: T.pBones - 0.1, to: T.pCoch - 0.15, at: M(4.2, 0.1, 0), bg: BROWN},
  {lines: ['ỐC TAI'], from: T.pCoch - 0.15, to: T.pBrain - 0.15, at: MV(H.cochPoint(0.3)), bg: TEAL},
  {lines: ['VỀ NÃO'], from: T.pBrain - 0.15, to: T.hear - 0.1, at: M(8.6, -0.7, -0.1), bg: GOLDBG},
  {lines: ['NGHE ĐƯỢC!'], from: T.hear - 0.1, to: E(9) + 0.3, at: MV(H.BRAIN_C.clone().add(new THREE.Vector3(-1.2, 1.7, 0))), bg: GREEN},
  // s10: tế bào lông và âm thanh quá lớn
  {lines: ['TẾ BÀO LÔNG'], from: T.know - 0.1, to: T.loud - 0.2, at: ST(0.5, 0.4, 0.3), bg: '#E0457F'},
  {lines: ['ÂM THANH', 'QUÁ LỚN'], from: T.loud - 0.2, to: T.die - 0.1, at: ST(-1.2, 0.2, 0.4), bg: ORANGE},
  {lines: ['TỔN THƯƠNG', 'DẦN'], from: T.die - 0.1, to: T.regrow - 0.15, at: ST(0.9, 0.12, 0.3), bg: '#7E8798'},
  {lines: ['KHÔNG', 'MỌC LẠI'], from: T.regrow - 0.15, to: S(11) - 0.3, at: ST(0.9, 0.12, 0.3), bg: RED},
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
  const left = 24;
  const cy = Math.max(760 + h / 2, Math.min(1090 - h / 2, a.y));
  const ex = left + w;
  const sc = s * (1 - out);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <g opacity={Math.min(1, s)}>
          <line x1={a.x} y1={a.y} x2={ex} y2={cy} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <line x1={a.x} y1={a.y} x2={ex} y2={cy} stroke={NAVY} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={a.x} cy={a.y} r={12} fill="#fff" stroke={NAVY} strokeWidth={4} />
        </g>
      </svg>
      <div style={{position: 'absolute', left, top: cy - h / 2, width: w, height: h, transform: `scale(${sc})`, transformOrigin: 'left center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: p.bg, border: '4px solid #fff', borderRadius: 24, boxShadow: '0 6px 0 rgba(0,0,0,0.3)', fontFamily: FONT, fontWeight: 900, fontSize: FS, lineHeight: `${LH}px`, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 0.5, textShadow: '0 2px 0 rgba(0,0,0,0.3)'}}>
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

const Cards = ({t}: {t: number}) => {
  const bigW = W(13, 'lớn');
  return (
    <>
      {/* s11: ngưỡng 70 và 85 dBA */}
      <Card t={t} a={S(11) + 0.05} b={E(11) + 0.4} tag="ĐỘ LỚN ÂM THANH, ĐO BẰNG dBA (đề-xi-ben)" src="Nguồn: NIDCD (NIH), nói về nghe lâu hoặc lặp lại" color={NAVY}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 100, opacity: sm(t, S(11) + 0.1, 0.3), whiteSpace: 'nowrap'}}>
          <span style={{fontSize: 70, color: GREEN, minWidth: 250}}>≤ 70</span>
          <span style={{fontSize: 40, color: NAVY, lineHeight: 1.1}}>dù nghe lâu cũng ít khi<br />gây mất thính lực</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 100, opacity: sm(t, T.n85 - 0.6, 0.3), whiteSpace: 'nowrap'}}>
          <span style={{fontSize: 70, color: RED, minWidth: 250}}>≥ 85</span>
          <span style={{fontSize: 40, color: NAVY, lineHeight: 1.1}}>nghe lâu hoặc lặp lại<br />có thể gây mất thính lực</span>
        </div>
      </Card>
      {/* s12: hơn 1 tỷ người trẻ */}
      <Card t={t} a={S(12) + 0.05} b={E(12) + 0.4} tag="MỘT NGHIÊN CỨU ƯỚC TÍNH" src="Nguồn: BMJ Global Health (2022), ước tính" color={PURPLE}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 128, whiteSpace: 'nowrap'}}>
          <span style={{fontSize: 118, lineHeight: 1.05, opacity: sm(t, T.n1 - 0.55, 0.3)}}>&gt; 1 tỷ</span>
          <span style={{fontSize: 46, color: NAVY, lineHeight: 1.15, opacity: sm(t, T.n1 - 0.45, 0.3)}}>người trẻ<br />12–34 tuổi</span>
        </div>
        <div style={{fontSize: 40, lineHeight: 1.15, color: NAVY, height: 96, whiteSpace: 'nowrap', opacity: sm(t, S(12) + 0.1, 0.3)}}>có thể có nguy cơ mất thính lực<br />vì nghe không an toàn</div>
      </Card>
      {/* s13: quá lớn, quá gần, quá lâu */}
      <Card t={t} a={S(13) + 0.05} b={E(13) + 0.4} tag="TRÁNH ÂM THANH" src="Nguồn: NIDCD (NIH)" color={NAVY}>
        <Row k={sm(t, bigW - 0.35, 0.3)} text="Quá lớn" color={ORANGE} />
        <Row k={sm(t, T.close - 0.35, 0.3)} text="Quá gần" color={ORANGE} />
        <Row k={sm(t, T.longTime - 0.35, 0.3)} text="Kéo dài quá lâu" color={ORANGE} />
        <div style={{fontWeight: 900, fontSize: 40, color: GREEN, opacity: sm(t, T.plug - 0.5, 0.4), height: 56, whiteSpace: 'nowrap'}}>Nơi ồn: nút bịt tai hoặc tránh xa</div>
      </Card>
      {/* s14, s15: khi nào đi khám */}
      <Card t={t} a={S(14) + 0.05} b={E(15) + 0.45} tag="NÊN ĐI KHÁM TAI MŨI HỌNG HOẶC ĐO THÍNH LỰC KHI" src="Nguồn: NIDCD (NIH)" color={NAVY}>
        <Row k={sm(t, T.tinnitus - 0.3, 0.3)} text="Ù tai" />
        <Row k={sm(t, W(14, 'nghe') - 0.3, 0.3)} text="Nghe kém" />
        <Row k={sm(t, T.dizzy - 0.3, 0.3)} text="Chóng mặt" />
        <div style={{fontWeight: 900, fontSize: 42, color: RED, opacity: sm(t, T.sudden - 0.4, 0.4), height: 60, whiteSpace: 'nowrap'}}>Nghe kém đột ngột: đi khám ngay</div>
      </Card>
    </>
  );
};

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const stage = onStage(t) || STAGE_WINDOWS.some(([a, b]) => t >= a && t <= b);
  const items: [number, number, string][] = [
    [T.canal, STAGE_WINDOWS[0][0] + 0.2, 'hình minh hoạ · tai giữa và tai trong vẽ phóng to'],
    [STAGE_WINDOWS[0][0] + 0.2, STAGE_WINDOWS[0][1], 'hình minh hoạ · phóng to tế bào lông'],
    [STAGE_WINDOWS[0][1], S(10) - 0.15, 'hình minh hoạ · tai giữa và tai trong vẽ phóng to'],
    [S(10) - 0.15, S(11) - 0.1, 'hình minh hoạ · phóng to tế bào lông'],
    [S(11) - 0.1, S(16) - 0.3, 'hình minh hoạ · tai giữa và tai trong vẽ phóng to'],
  ];
  const it = items.find(([a, b]) => t >= a && t < b);
  if (!it) return null;
  const k = win(t, it[0], it[1], 0.3);
  void stage;
  return (
    <div style={{position: 'absolute', left: 24, top: 1088, opacity: k * 0.95, background: 'rgba(0,0,0,0.38)', color: '#E6F1FF', borderRadius: 14, padding: '2px 16px', fontFamily: FONT, fontWeight: 600, fontSize: 38, whiteSpace: 'nowrap'}}>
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

export const LapTaiTrongOverlay = ({t, frame}: {t: number; frame: number}) => (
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








