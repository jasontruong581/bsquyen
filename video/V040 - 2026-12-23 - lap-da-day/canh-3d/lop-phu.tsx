/* Lớp phủ 2D của V040 (kể theo "Bản 1 đến Bản 6"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ chữ có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Hộp tick và nhãn ở cột phải (chủ thể lệch trái); mọi chữ nhãn >= 38px trên khung 1080, dòng nguồn trên thẻ >= 34px;
   phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts). Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc.
   Điểm neo của nhãn tính theo toạ độ thế giới (lát cắt: slab(x, y, z); cơ quan: cm) rồi chiếu lên khung bằng máy quay lúc t, nên nhãn bám theo khi máy quay bay. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, timeline} from './moc';
import {slab} from './hinh';
import {MUSIC, MUSIC_END, MUSIC_END_AT, buildSfx} from '../sfx-map';

const NAVY = '#0b2b57';
const WHITE = '#FFFFFF';
const ORANGE = '#FF8A1F';
const GREEN = '#2FC46B';
const RED = '#FF5A4D';
const BLUE = '#2F8FE8';
const AMBER = '#FFC83D';
const TEAL = '#2BC1B0';
const PANEL = 'rgba(6,30,48,0.74)';

const ease = (f: number) => 1 - Math.pow(1 - clamp01(f), 3);
const springIn = (frame: number, t0: number) => spring({frame: frame - Math.round(t0 * FPS), fps: FPS, config: {damping: 13, stiffness: 170}});

/* ---------- tiêu đề "Bản N" ---------- */
type Head = {from: number; to: number; tag: string; title: string; color: string};
const HEADS: Head[] = [
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT DẠ DÀY', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Túi cơ', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Tuyến axit', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Lớp chắn nhầy', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Mối nối kín', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Lớp lót thay mới', color: ORANGE},
  {from: T.b6 - 0.1, to: S(8) - 0.1, tag: 'BẢN 6', title: 'Prostaglandin', color: ORANGE},
  {from: S(8) - 0.1, to: S(9) - 0.1, tag: 'XONG', title: 'Dạ dày đã lắp xong', color: GREEN},
  {from: S(9) - 0.1, to: S(12) - 0.1, tag: 'LÁ CHẮN YẾU ĐI', title: '', color: AMBER},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'LƯU Ý', title: 'Nên đi khám', color: AMBER},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'LƯU Ý', title: 'Đi cấp cứu', color: RED},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'LƯU Ý', title: 'Hỏi bác sĩ', color: AMBER},
  {from: S(15) - 0.1, to: S(16) - 0.1, tag: 'QUAY LẠI CÂU HỎI', title: '', color: TEAL},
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
const ITEMS: {text: string; at: number}[] = [
  {text: 'Túi cơ 3 lớp', at: E(2) - 0.2},
  {text: 'Tuyến axit', at: E(3) - 0.2},
  {text: 'Lớp nhầy', at: E(4) - 0.2},
  {text: 'Mối nối kín', at: E(5) - 0.2},
  {text: 'Lớp lót mới', at: E(6) - 0.2},
  {text: 'Prostaglandin', at: E(7) - 0.2},
];
export const TICK_TIMES = ITEMS.map((it) => it.at);
const Checklist = ({t, frame}: {t: number; frame: number}) => {
  const k = win(t, T.b1 - 0.4, E(8) + 0.6, 0.45);
  if (k < 0.01) return null;
  const done = ITEMS.filter((it) => t >= it.at).length;
  return (
    <div style={{position: 'absolute', right: 24, top: 318, width: 396, padding: '10px 16px 6px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE9F0', marginBottom: 2, whiteSpace: 'nowrap'}}>
        <span>DẠ DÀY CẦN</span>
        <span style={{color: done === ITEMS.length ? GREEN : AMBER}}>{done}/{ITEMS.length}</span>
      </div>
      {ITEMS.map((it, i) => {
        const ok = t >= it.at;
        const pop = ok ? Math.min(1.15, springIn(frame, it.at)) : 0;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 46, fontWeight: 700, fontSize: 36, whiteSpace: 'nowrap', color: ok ? WHITE : '#9DC4CC'}}>
            <div style={{width: 36, height: 36, borderRadius: 11, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: ok ? GREEN : 'rgba(255,255,255,0.14)', border: ok ? 'none' : '3px dashed rgba(255,255,255,0.45)', transform: `scale(${ok ? pop : 1})`}}>
              {ok && (
                <svg width={24} height={24} viewBox="0 0 28 28">
                  <path d="M4 15 L11 22 L24 6" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - ease((t - it.at) / 0.3))} />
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
type Pill = {lines: string[]; from: number; to: number; at: THREE.Vector3; bg: string};
const SL = (x: number, y: number, z = 0) => new THREE.Vector3(...slab(x, y, z));
const OR = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const PINK = '#E0457F';
const VIOLET = '#7B5CE0';
const MINT = '#1FA36B';
const MUS = '#D8433C';
const HPC = '#8A9A2B';
const MUCC = '#C9A227';

const PILLS: Pill[] = [
  // s1: câu hỏi
  {lines: ['AXIT MẠNH'], from: T.acid1 - 0.1, to: T.vay - 0.1, at: OR(1, 0.5, 3), bg: RED},
  {lines: ['KHÔNG TỰ', 'TIÊU HÓA'], from: T.vay - 0.1, to: T.why - 0.1, at: OR(3, -2, 3), bg: TEAL},
  {lines: ['VÌ SAO?'], from: T.why - 0.1, to: T.engineer - 0.1, at: OR(3, -2, 3), bg: AMBER},
  {lines: ['LẮP QUA', '6 BẢN'], from: T.engineer - 0.1, to: T.wall - 0.4, at: OR(1, 0.5, 3), bg: GREEN},
  // Bản 1 (trên dạ dày thật): sợi cơ vẽ minh hoạ, ba lớp bóc dần từ trên xuống
  {lines: ['THÀNH', 'DẠ DÀY'], from: T.wall - 0.1, to: T.four - 0.1, at: OR(4.2, 0.5, 3), bg: ORANGE},
  {lines: ['4 LỚP'], from: T.four - 0.1, to: T.muscle2 - 0.3, at: OR(4.2, 0.5, 3), bg: BLUE},
  {lines: ['LỚP CƠ'], from: T.muscle2 - 0.2, to: T.obl - 0.2, at: OR(4.2, 0.5, 3), bg: MUS},
  {lines: ['CƠ CHÉO'], from: T.obl - 0.2, to: T.circ - 0.15, at: OR(1.5, -3.8, 3), bg: '#E8745F'},
  {lines: ['CƠ VÒNG'], from: T.circ - 0.2, to: T.lon - 0.15, at: OR(5, -0.3, 3), bg: '#D8433C'},
  {lines: ['CƠ DỌC'], from: T.lon - 0.2, to: T.squeeze - 0.15, at: OR(3.2, 3.8, 3), bg: '#B83A5E'},
  {lines: ['ÉP RỒI THẢ'], from: T.squeeze - 0.15, to: T.mix - 0.15, at: OR(4.5, 0, 3), bg: ORANGE},
  {lines: ['NHÀO TRỘN', 'THỨC ĂN'], from: T.mix - 0.15, to: E(2) - 0.1, at: OR(4.5, 0, 3), bg: GREEN},  // Bản 2
  {lines: ['TUYẾN AXIT'], from: T.gland - 0.1, to: T.parietal - 0.15, at: SL(0, 1.2, -0.2), bg: VIOLET},
  {lines: ['TẾ BÀO THÀNH'], from: T.parietal - 0.15, to: T.hcl - 0.15, at: SL(0.3, 0.3, -0.4), bg: VIOLET},
  {lines: ['AXIT', 'CLOHIĐRIC'], from: T.hcl - 0.15, to: T.ph3 - 0.15, at: SL(0, 1.5, -0.3), bg: RED},
  {lines: ['pH CHỈ 1–3'], from: T.ph3 - 0.15, to: E(3) + 0.3, at: SL(1.5, 3.4, 0), bg: RED},
  // Bản 3
  {lines: ['TẾ BÀO', 'BỀ MẶT'], from: T.surface4 - 0.1, to: T.mucus4 - 0.1, at: SL(2.05, 2.4, 0), bg: ORANGE},
  {lines: ['CHẤT NHẦY'], from: T.mucus4 - 0.1, to: T.bic4 - 0.1, at: SL(1.5, 3.3, 0), bg: MUCC},
  {lines: ['BICARBONAT'], from: T.bic4 - 0.1, to: T.shield4 - 0.1, at: SL(-1, 3.3, 0), bg: TEAL},
  {lines: ['SÁT TẾ BÀO', 'pH KHOẢNG 7'], from: T.near4 - 0.1, to: T.lumen4 - 0.1, at: SL(1.5, 3.0, 0), bg: GREEN},
  {lines: ['TRONG LÒNG', 'pH CHỈ 1–3'], from: T.lumen4 - 0.1, to: E(4) + 0.3, at: SL(1.5, 4.4, 0), bg: RED},
  // Bản 4
  {lines: ['TẾ BÀO LÓT'], from: T.b4 + 0.4, to: T.join5 - 0.1, at: SL(2.05, 2.4, 0), bg: ORANGE},
  {lines: ['MỐI NỐI CHẶT'], from: T.join5 - 0.1, to: T.acid5 - 0.1, at: SL(1.5, 2.9, 0), bg: MINT},
  {lines: ['AXIT KHÔNG', 'LỌT QUA'], from: T.acid5 - 0.1, to: E(5) + 0.3, at: SL(1.5, 3.4, 0), bg: RED},
  // Bản 5
  {lines: ['TẾ BÀO MẦM'], from: T.stem6 - 0.2, to: T.born6 - 0.1, at: SL(-2.7, 1.5, -0.2), bg: GREEN},
  {lines: ['TẾ BÀO MỚI', 'ĐẨY LÊN'], from: T.born6 - 0.1, to: T.fast6 - 0.1, at: SL(-1.8, 2.4, 0), bg: ORANGE},
  {lines: ['THAY MỚI', 'KHOẢNG 3 NGÀY'], from: T.fast6 - 0.1, to: E(6) + 0.3, at: SL(-1.0, 2.9, 0), bg: GREEN},
  // Bản 6
  {lines: ['PROSTAGLANDIN'], from: T.b6 + 0.4, to: T.body7 - 0.1, at: SL(0, 1.5, 0), bg: PINK},
  {lines: ['CƠ THỂ', 'TỰ TẠO RA'], from: T.body7 - 0.1, to: T.help7 - 0.1, at: SL(0, 1.5, 0), bg: PINK},
  {lines: ['TĂNG NHẦY'], from: T.mucus7 - 0.1, to: T.bic7 - 0.1, at: SL(1.5, 3.3, 0), bg: MUCC},
  {lines: ['TĂNG', 'BICARBONAT'], from: T.bic7 - 0.1, to: T.blood7 - 0.15, at: SL(-1, 3.3, 0), bg: TEAL},
  {lines: ['GIỮ DÒNG MÁU', 'NUÔI NIÊM MẠC'], from: T.blood7 - 0.15, to: E(7) + 0.3, at: SL(2, -2.3, -0.6), bg: RED},
  // s8: nhắc lại
  {lines: ['3 LỚP CƠ'], from: T.muscle8 - 0.15, to: T.gland8 - 0.2, at: SL(2.5, -3.9, 1.8), bg: MUS},
  {lines: ['TUYẾN AXIT'], from: T.gland8 - 0.15, to: T.four8 - 0.1, at: SL(0, 1.2, -0.2), bg: VIOLET},
  {lines: ['CHẤT NHẦY +', 'BICARBONAT'], from: T.mucus8 - 0.2, to: T.tight8 - 0.2, at: SL(1.5, 3.3, 0), bg: TEAL},
  {lines: ['MỐI NỐI KÍN'], from: T.tight8 - 0.2, to: T.renew8 - 0.2, at: SL(1.5, 2.9, 0), bg: MINT},
  {lines: ['LỚP LÓT', 'THAY MỚI'], from: T.renew8 - 0.2, to: T.pg8 - 0.2, at: SL(-1.0, 2.9, 0), bg: GREEN},
  {lines: ['PROSTAGLANDIN'], from: T.pg8 - 0.2, to: E(8) + 0.3, at: SL(0, 1.5, 0), bg: PINK},
  // s9: lá chắn yếu đi
  {lines: ['VI KHUẨN HP'], from: T.hp9 - 0.2, to: T.drug9 - 0.2, at: SL(-0.5, 4.3, 0), bg: HPC},
  {lines: ['THUỐC GIẢM ĐAU', 'KHÁNG VIÊM'], from: T.drug9 - 0.2, to: E(9) + 0.3, at: SL(2.8, 5.0, 0), bg: ORANGE},
  // s10
  {lines: ['HP LÀM GIẢM', 'KHẢ NĂNG BẢO VỆ'], from: T.reduce10 - 0.2, to: T.drug10 - 0.2, at: SL(-0.5, 3.6, 0), bg: HPC},
  {lines: ['THUỐC CHẶN', 'PROSTAGLANDIN'], from: T.block10 - 0.2, to: T.weak10 - 0.2, at: SL(2.8, 4.0, 0), bg: ORANGE},
  {lines: ['LỚP CHẮN', 'SUY YẾU'], from: T.weak10 - 0.2, to: E(10) + 0.3, at: SL(1.5, 3.0, 0), bg: RED},
  // s11: loét
  {lines: ['AXIT VÀ MEN', 'TIÊU HÓA'], from: T.acid11 - 0.2, to: T.hurt11 - 0.2, at: SL(0, 3.9, 0), bg: RED},
  {lines: ['TỔN THƯƠNG', 'NIÊM MẠC'], from: T.hurt11 - 0.2, to: T.ulcer11 - 0.2, at: SL(0, 2.6, 0), bg: ORANGE},
  {lines: ['VẾT LOÉT'], from: T.ulcer11 - 0.2, to: T.stomachW - 0.2, at: SL(0, 2.4, 0), bg: RED},
  {lines: ['DẠ DÀY HOẶC', 'TÁ TRÀNG'], from: T.stomachW - 0.2, to: S(12) - 0.45, at: SL(0, 2.4, 0), bg: ORANGE},
  // s15: quay lại câu hỏi (không có nhãn s12 đến s14: dành chỗ cho thẻ cảnh báo)
  {lines: ['CHẤT NHẦY +', 'BICARBONAT'], from: T.mucus15 - 0.2, to: T.tight15 - 0.2, at: SL(1.5, 3.3, 0), bg: TEAL},
  {lines: ['MỐI NỐI KÍN'], from: T.tight15 - 0.2, to: T.renew15 - 0.2, at: SL(1.5, 2.9, 0), bg: MINT},
  {lines: ['LỚP LÓT', 'THAY MỚI'], from: T.renew15 - 0.2, to: T.pg15 - 0.2, at: SL(-1.0, 2.9, 0), bg: GREEN},
  {lines: ['PROSTAGLANDIN'], from: T.pg15 - 0.2, to: E(15) + 0.3, at: SL(0, 1.5, 0), bg: PINK},
];
const FS = 38;
const LH = 44;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = Math.min(1.08, springIn(frame, p.from));
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, p.at);
  const w = Math.max(...p.lines.map((l) => l.length)) * FS * 0.68 + 44;
  const h = p.lines.length * LH + 24;
  // cảnh lát cắt: nhãn ở dải trên bên trái (hộp tick ở góc phải trên); cảnh cơ quan: nhãn ở cột phải
  const inSlab = p.at.x > 40;
  const left = inSlab ? Math.max(24, Math.min(640 - w, a.x - w / 2)) : 1080 - 24 - w;
  const cy = inSlab ? 395 + h / 2 - 34 : Math.max(770 + h / 2, Math.min(1090 - h / 2, a.y));
  const sc = s * (1 - out);
  // đầu đường chỉ: mép trái của nhãn (cột phải) hoặc cạnh dưới nhãn (dải trên)
  const lx = inSlab ? Math.max(left + 20, Math.min(left + w - 20, a.x)) : left;
  const ly = inSlab ? cy + h / 2 : cy;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
        <g opacity={Math.min(1, s)}>
          <line x1={a.x} y1={a.y} x2={lx} y2={ly} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <line x1={a.x} y1={a.y} x2={lx} y2={ly} stroke={NAVY} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={a.x} cy={a.y} r={12} fill="#fff" stroke={NAVY} strokeWidth={4} />
        </g>
      </svg>
      <div style={{position: 'absolute', left, top: cy - h / 2, width: w, height: h, transform: `scale(${sc})`, transformOrigin: inSlab ? 'center center' : 'right center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: p.bg, border: '4px solid #fff', borderRadius: 24, boxShadow: '0 6px 0 rgba(0,0,0,0.3)', fontFamily: FONT, fontWeight: 900, fontSize: FS, lineHeight: `${LH}px`, color: '#fff', whiteSpace: 'nowrap', letterSpacing: 0.5, textShadow: '0 2px 0 rgba(0,0,0,0.3)'}}>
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
const Card = ({t, a, b, tag, tagColor = '#58708E', children, src, color = RED}: {t: number; a: number; b: number; tag: string; tagColor?: string; children: React.ReactNode; src?: string; color?: string}) => {
  const k = win(t, a, b, 0.4);
  if (k < 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 24, right: 24, top: CARD_TOP + (1 - k) * -30, opacity: k, borderRadius: 30, background: 'rgba(255,255,255,0.96)', border: '4px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,0.22)', fontFamily: FONT, color: NAVY, padding: '10px 26px 10px', overflow: 'hidden'}}>
      <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 0.5, color: tagColor, whiteSpace: 'nowrap'}}>{tag}</div>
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
    {/* s1: độ pH dịch vị (trước khi hộp tick xuất hiện) */}
    <Card t={t} a={T.ph1 - 0.3} b={T.engineer - 0.1} tag="ĐỘ pH CỦA DỊCH VỊ" src="Nguồn: Tarnawski 2014 (WJG), Healthline" color={NAVY}>
      <div style={{fontSize: 96, lineHeight: 1.05, whiteSpace: 'nowrap', color: RED, opacity: sm(t, T.range1 - 0.45, 0.3)}}>từ 1 đến 3</div>
    </Card>
    {/* s12: nên đi khám */}
    <Card t={t} a={T.see12 - 0.5} b={E(12) + 0.45} tag="HÃY ĐI KHÁM NẾU" src="Nguồn: NHS (Anh), NIDDK (Mỹ)" color={NAVY}>
      <Row k={sm(t, T.pain12 - 0.4, 0.3)} text="Đau bụng cứ quay lại" />
      <Row k={sm(t, T.indig12 - 0.4, 0.3)} text="Khó tiêu mãi không hết" />
      <Row k={sm(t, T.full12 - 0.4, 0.3)} text="Mau no, đầy hơi" color={ORANGE} />
    </Card>
    {/* s13: đi cấp cứu ngay */}
    <Card t={t} a={S(13) + 0.05} b={E(13) + 0.45} tag="ĐI CẤP CỨU NGAY NẾU" tagColor={RED} src="Nguồn: NHS (Anh), NIDDK (Mỹ)" color={NAVY}>
      <Row k={sm(t, T.blood13 - 0.5, 0.3)} text="Nôn ra máu đỏ tươi" />
      <Row k={sm(t, T.coffee13 - 0.4, 0.3)} text="Nôn giống bã cà phê" />
      <Row k={sm(t, T.stool13 - 0.4, 0.3)} text="Phân đen, dính, rất hôi" size={44} />
      <Row k={sm(t, T.severe13 - 0.4, 0.3)} text="Đau bụng dữ dội đột ngột" size={44} />
    </Card>
    {/* s14: đang dùng thuốc giảm đau kháng viêm kéo dài */}
    <Card t={t} a={S(14) + 0.05} b={E(14) + 0.45} tag="DÙNG THUỐC GIẢM ĐAU KHÁNG VIÊM KÉO DÀI?" color={NAVY}>
      <Row k={sm(t, T.doc14 - 0.4, 0.3)} text="Hỏi bác sĩ" color={BLUE} />
      <Row k={sm(t, T.stop14 - 0.4, 0.3)} text="Đừng tự ý ngưng thuốc" />
      <Row k={sm(t, E(14) - 1.7, 0.3)} text="Đừng tự thêm thuốc" />
    </Card>
  </>
);

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [0.2, T.b1 - 0.3, 'Mô hình 3D: BodyParts3D (CC BY 4.0)'],
    [T.b1 - 0.3, E(2) - 0.1, 'hình minh hoạ · sợi cơ vẽ'],
    [E(2) + 0.2, S(9) - 0.1, 'hình minh hoạ · vẽ to hơn thật'],
    [S(9), S(12) - 0.4, 'hình minh hoạ · vi khuẩn, thuốc vẽ chung'],
    [S(12) + 0.8, S(15) - 1.4, 'Mô hình 3D: BodyParts3D (CC BY 4.0)'],
    [S(15), S(16) - 0.2, 'hình minh hoạ · vẽ to hơn thật'],
  ];  const it = items.find(([a, b]) => t >= a && t < b);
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

export const LapDaDayOverlay = ({t, frame}: {t: number; frame: number}) => (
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
    <Mix tl={timeline} music={MUSIC} musicEnd={MUSIC_END} musicEndAt={MUSIC_END_AT} sfx={buildSfx({ticks: TICK_TIMES, pills: PILL_TIMES})} />
  </AbsoluteFill>
);
