/* Lớp phủ 2D của V031 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   hình dây thanh nhìn từ trên xuống (minh hoạ), dòng "hình minh hoạ", phụ đề, watermark, màn kết. Hộp tick và nhãn ở cột phải (chủ thể lệch trái); mọi chữ nhãn >= 38px trên khung 1080,
   dòng nguồn trên thẻ >= 34px; phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts). Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, timeline} from './moc';
import {cordsClosed} from './trang-thai';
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
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP MỘT CỔ HỌNG', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Miệng và lưỡi', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Họng', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.1, tag: 'BẢN 3', title: 'Nắp thanh quản', color: ORANGE},
  {from: T.b4 - 0.1, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Dây thanh', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Khí quản', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Thực quản', color: ORANGE},
  {from: T.b7 - 0.1, to: S(10) - 0.1, tag: 'BẢN 7', title: 'Phản xạ ho', color: ORANGE},
  {from: S(10) - 0.1, to: S(11) - 0.1, tag: 'XONG', title: 'Một lần nuốt', color: GREEN},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'ĂN UỐNG AN TOÀN', title: '', color: TEAL},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'NÊN ĐI KHÁM', title: '', color: BLUE},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'KHẨN CẤP', title: '', color: RED},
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
const ITEMS: {text: string; at: number}[] = [
  {text: 'Đẩy miếng ăn', at: T.auto + 1.0},
  {text: 'Đường qua họng', at: E(3) - 0.2},
  {text: 'Che đường thở', at: T.cover + 1.0},
  {text: 'Khép dây thanh', at: T.close + 1.1},
  {text: 'Dẫn khí xuống', at: E(6) - 0.4},
  {text: 'Dẫn thức ăn', at: E(8) - 0.3},
  {text: 'Ho đẩy vật lạ', at: T.push9 + 1.4},
];
export const TICK_TIMES = ITEMS.map((i) => i.at);
const Checklist = ({t, frame}: {t: number; frame: number}) => {
  const k = win(t, T.b1 - 0.4, E(10) + 0.6, 0.45);
  if (k < 0.01) return null;
  const done = ITEMS.filter((it) => t >= it.at).length;
  return (
    <div style={{position: 'absolute', right: 24, top: 318, width: 396, padding: '10px 16px 6px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * 40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE9F0', marginBottom: 2, whiteSpace: 'nowrap'}}>
        <span>CỔ HỌNG</span>
        <span style={{color: done === 7 ? GREEN : AMBER}}>{done}/7</span>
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
type Pill = {lines: string[]; from: number; to: number; at: [number, number, number]; bg: string};
const TONGUE = '#D9615E';
const PINK = '#E0457F';
const MINT = '#1FA974';
const CART = '#4F86C6';
const GOLDBG = '#D6A400';
const BROWN = '#B77A1E';
const AIRBG = '#2F8FE8';
const ESOBG = '#E08A3C';
const PILLS: Pill[] = [
  // Bản 1
  {lines: ['LƯỠI'], from: T.tongue - 0.1, to: T.press - 0.1, at: [-0.2, 4.6, 3.4], bg: TONGUE},
  {lines: ['MIẾNG ĂN'], from: T.food - 0.1, to: T.palate - 0.1, at: [-0.2, 5.7, 5.2], bg: GOLDBG},
  {lines: ['VÒM MIỆNG'], from: T.palate - 0.1, to: T.push - 0.1, at: [-0.2, 7.3, 3.2], bg: BROWN},
  {lines: ['ĐẨY RA SAU'], from: T.push - 0.1, to: T.throat1 - 0.1, at: [-0.2, 6.0, 2.2], bg: GOLDBG},
  {lines: ['VÀO HỌNG'], from: T.throat1 - 0.1, to: T.volunt - 0.3, at: [-0.2, 5.4, 0.8], bg: GOLDBG},
  {lines: ['BẠN', 'CHỦ ĐỘNG'], from: T.volunt - 0.3, to: T.auto - 0.1, at: [-0.2, 4.6, 3.4], bg: TONGUE},
  {lines: ['CƠ THỂ', 'TỰ LO'], from: T.auto - 0.1, to: E(2) + 0.3, at: [-0.3, 3.6, -0.5], bg: MINT},
  // Bản 2
  {lines: ['HỌNG'], from: T.pharynx - 0.1, to: T.tube - 0.1, at: [-0.5, 3.4, -1.2], bg: '#D8433C'},
  {lines: ['ỐNG CƠ', 'GIỮA CỔ'], from: T.tube - 0.1, to: T.breathe - 0.2, at: [-0.5, 5.0, -1.2], bg: '#D8433C'},
  {lines: ['ĐƯỜNG THỞ'], from: T.breathe - 0.2, to: T.eat - 0.2, at: [-0.22, 4.4, -0.1], bg: AIRBG},
  {lines: ['THỨC ĂN,', 'NƯỚC'], from: T.eat - 0.2, to: T.meet - 0.2, at: [-0.22, 3.6, -0.3], bg: GOLDBG},
  {lines: ['HAI ĐƯỜNG', 'GẶP NHAU'], from: T.meet - 0.2, to: E(3) + 0.3, at: [-0.22, 2.6, -0.1], bg: '#D8433C'},
  // Bản 3
  {lines: ['NẮP', 'THANH QUẢN'], from: T.epi - 0.1, to: T.leaf - 0.1, at: [-0.1, 2.8, 0.6], bg: MINT},
  {lines: ['HÌNH', 'CHIẾC LÁ'], from: T.leaf - 0.1, to: T.behindTongue - 0.1, at: [-0.1, 2.4, 0.6], bg: MINT},
  {lines: ['NGAY SAU LƯỠI'], from: T.behindTongue - 0.1, to: T.swallow - 0.4, at: [-0.4, 3.8, 1.0], bg: TONGUE},
  {lines: ['LẬT RA SAU'], from: T.flip - 0.1, to: T.cover - 0.1, at: [-0.1, 1.8, -0.2], bg: MINT},
  {lines: ['CHE MIỆNG', 'THANH QUẢN'], from: T.cover - 0.1, to: T.notEnter - 0.1, at: [-0.1, 1.6, 0.2], bg: MINT},
  {lines: ['KHÔNG LỌT', 'VÀO KHÍ QUẢN'], from: T.notEnter - 0.1, to: E(4) + 0.3, at: [-0.1, -1.4, -0.4], bg: AIRBG},
  // Bản 4
  {lines: ['THANH QUẢN'], from: T.larynx - 0.1, to: T.cords - 0.1, at: [-1.6, 1.0, 0.2], bg: CART},
  {lines: ['DÂY THANH'], from: T.cords - 0.1, to: T.larynx2 - 0.1, at: [-0.3, 0.45, 0.3], bg: PINK},
  {lines: ['GIỮA CỔ'], from: T.larynx2 - 0.1, to: T.above - 0.1, at: [-1.6, 1.0, 0.2], bg: CART},
  {lines: ['KHÍ QUẢN'], from: T.above - 0.1, to: T.above + 0.65, at: [-0.1, -4.0, -0.4], bg: AIRBG},
  {lines: ['THỰC QUẢN'], from: T.above + 0.6, to: T.breath - 0.5, at: [-0.1, -4.0, -1.6], bg: ESOBG},
  // Bản 5
  {lines: ['KHÍ QUẢN'], from: T.trachea - 0.1, to: T.lungs - 0.1, at: [-0.1, -6.5, -0.5], bg: AIRBG},
  {lines: ['VÀO PHỔI'], from: T.lungs - 0.1, to: T.rings - 0.1, at: [-4.2, -16.5, -2.6], bg: AIRBG},
  {lines: ['VÒNG SỤN', 'CHỮ C'], from: T.rings - 0.1, to: T.frontOf - 0.1, at: [-1.1, -5.6, -0.4], bg: CART},
  {lines: ['TRƯỚC', 'THỰC QUẢN'], from: T.frontOf - 0.1, to: E(6) + 0.3, at: [-0.1, -6.0, -0.5], bg: AIRBG},
  // Bản 6
  {lines: ['THỰC QUẢN'], from: T.esoph - 0.1, to: T.behindTr - 0.1, at: [0.0, -7.7, -2.2], bg: ESOBG},
  {lines: ['SAU', 'KHÍ QUẢN'], from: T.behindTr - 0.1, to: T.long - 0.2, at: [0.0, -7.7, -2.2], bg: ESOBG},
  {lines: ['DẠ DÀY'], from: T.stomach - 0.1, to: E(7) + 0.3, at: [4.5, -31.0, 3.0], bg: '#E0766E'},
  {lines: ['SÓNG', 'CO CƠ'], from: T.wave - 0.1, to: T.perist - 0.1, at: [0.0, -12.0, -3.2], bg: ESOBG},
  {lines: ['NHU ĐỘNG'], from: T.perist - 0.1, to: T.ring - 0.2, at: [0.1, -16.0, -3.3], bg: ESOBG},
  {lines: ['VÒNG CƠ', 'CUỐI THỰC QUẢN'], from: T.ring - 0.2, to: T.acid - 0.1, at: [1.6, -27.6, 1.1], bg: RED},
  {lines: ['AXIT KHÔNG', 'TRÀO LÊN'], from: T.acid - 0.1, to: E(8) + 0.3, at: [2.6, -29.8, 1.8], bg: '#8BA81E'},
  // Bản 7
  {lines: ['PHẢN XẠ HO'], from: T.cough - 0.1, to: T.wrong - 0.1, at: [-0.2, -1.0, -0.4], bg: MINT},
  {lines: ['VẬT LỌT', 'NHẦM'], from: T.wrong - 0.1, to: T.coughOut - 0.1, at: [-0.2, -4.0, -0.7], bg: '#B5824A'},
  {lines: ['HO ĐẨY RA'], from: T.coughOut - 0.1, to: E(9) + 0.3, at: [-0.2, 2.0, 0.0], bg: MINT},
  // cảnh 10: xong
  {lines: ['NẮP VÀ DÂY', 'THANH ĐÓNG'], from: T.shut - 0.2, to: T.foodDown - 0.1, at: [-0.1, 1.2, 0.2], bg: MINT},
  {lines: ['THỨC ĂN XUỐNG', 'THỰC QUẢN'], from: T.foodDown - 0.1, to: T.airIn - 0.1, at: [-0.3, -3.0, -1.4], bg: ESOBG},
  {lines: ['KHÔNG KHÍ VÀO', 'KHÍ QUẢN'], from: T.airIn - 0.1, to: E(10) + 0.3, at: [-0.2, -5.0, -0.9], bg: AIRBG},
];
const FS = 38;
const LH = 44;
const PillLabel = ({p, t, frame}: {p: Pill; t: number; frame: number}) => {
  if (t < p.from - 0.05 || t > p.to + 0.3) return null;
  const s = Math.min(1.08, springIn(frame, p.from));
  const out = clamp01((t - p.to) / 0.25);
  const a = project(t, new THREE.Vector3(...p.at));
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

/* ---------- dây thanh nhìn từ trên xuống (hình minh hoạ, vẽ bằng code): mở khi thở, khép khi nuốt ---------- */
const GLOTTIS_WINDOW: [number, number] = [T.breath - 0.4, E(5) + 0.3];
const Glottis = ({t}: {t: number}) => {
  const k = win(t, GLOTTIS_WINDOW[0], GLOTTIS_WINDOW[1], 0.4);
  if (k < 0.01) return null;
  const closed = cordsClosed(t);
  const th = ((26 * (1 - closed) + 1.5) * Math.PI) / 180;
  const L = 124;
  const A = {x: 190, y: 44};
  const cord = (s: 1 | -1) => {
    const b = {x: A.x + s * L * Math.sin(th), y: A.y + L * Math.cos(th)};
    const pts = [A, b, {x: b.x + s * 40, y: b.y + 6}, {x: A.x + s * 26, y: A.y + 12}];
    return pts.map((p) => `${p.x},${p.y}`).join(' ');
  };
  const open = closed < 0.5;
  return (
    <div style={{position: 'absolute', right: 24, top: 770, width: 404, height: 316, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', fontFamily: FONT, color: WHITE, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 16, top: 6, fontWeight: 800, fontSize: 32, color: '#BFE9F0', whiteSpace: 'nowrap'}}>NHÌN TỪ TRÊN XUỐNG</div>
      <svg width={360} height={210} viewBox="0 0 380 222" style={{position: 'absolute', left: 22, top: 44}}>
        <path d="M 190 14 C 100 18, 52 84, 74 154 C 100 208, 280 208, 306 154 C 328 84, 280 18, 190 14 Z" fill="#2A1620" stroke="#B88A99" strokeWidth={5} />
        <polygon points={cord(1)} fill="#FF7092" stroke="#FFC2D0" strokeWidth={3} strokeLinejoin="round" />
        <polygon points={cord(-1)} fill="#FF7092" stroke="#FFC2D0" strokeWidth={3} strokeLinejoin="round" />
        <text x={190} y={42} textAnchor="middle" fontSize={20} fontWeight={700} fill="#E6F7FF" fontFamily={FONT}>trước</text>
        <text x={190} y={200} textAnchor="middle" fontSize={20} fontWeight={700} fill="#E6F7FF" fontFamily={FONT}>sau</text>
      </svg>
      <div style={{position: 'absolute', left: 16, bottom: 8, fontWeight: 900, fontSize: 38, color: open ? GREEN : AMBER, whiteSpace: 'nowrap'}}>{open ? 'KHI THỞ: MỞ' : 'KHI NUỐT: KHÉP'}</div>
    </div>
  );
};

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
    {/* s7: độ dài thực quản người lớn (thẻ nhỏ ở cột phải) */}
    <Card t={t} a={T.long - 0.3} b={T.linkDown - 0.5} tag="ĐỘ DÀI, NGƯỜI LỚN" src="Nguồn: Cleveland Clinic" color={ESOBG} right width={500}>
      <div style={{fontSize: 70, lineHeight: 1.05, whiteSpace: 'nowrap', opacity: sm(t, T.n25 - 0.45, 0.3)}}>≈ 25–33 cm</div>
    </Card>
    {/* s11: số lần nuốt và thời gian dừng thở */}
    <Card t={t} a={T.n500 - 0.55} b={E(11) + 0.4} tag="MỖI NGÀY BẠN NUỐT" src="Nguồn: Cleveland Clinic; Martin-Harris 2008 (NIH)" color={NAVY}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 104, opacity: sm(t, T.n500 - 0.5, 0.3), whiteSpace: 'nowrap'}}>
        <span style={{fontSize: 80, color: ORANGE}}>500–700</span>
        <span style={{fontSize: 42, color: NAVY, lineHeight: 1.1}}>lần</span>
      </div>
      {t >= T.pause - 0.4 && (
        <>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 100, opacity: sm(t, T.pause - 0.2, 0.3), whiteSpace: 'nowrap'}}>
            <span style={{fontSize: 60, color: BLUE}}>dừng thở ≈ 1–1,5 giây</span>
          </div>
          <div style={{fontSize: 38, fontWeight: 700, color: NAVY, opacity: sm(t, T.pause - 0.2, 0.3), whiteSpace: 'nowrap', marginTop: -6}}>mỗi lần nuốt nước (người lớn khỏe mạnh)</div>
        </>
      )}
    </Card>
    {/* s12: ăn uống an toàn */}
    <Card t={t} a={S(12) + 0.05} b={E(12) + 0.4} tag="NGHẸN DỄ XẢY RA HƠN KHI" src="Nguồn: Cleveland Clinic" color={NAVY}>
      <Row k={sm(t, S(12) + 0.1, 0.3)} text="Cười, nói, ăn quá nhanh" color={ORANGE} />
      {t >= T.tip1 - 0.4 && <div style={{fontWeight: 800, fontSize: 32, color: '#58708E', margin: '6px 0 2px', opacity: sm(t, T.tip1 - 0.4, 0.3), whiteSpace: 'nowrap'}}>CÁCH ĐỠ NGHẸN</div>}
      {t >= T.cut - 0.3 && <Row k={sm(t, T.cut - 0.3, 0.3)} text="Cắt nhỏ thức ăn" color={GREEN} h={54} />}
      {t >= T.slow - 0.4 && <Row k={sm(t, T.slow - 0.4, 0.3)} text="Ăn chậm, nhai kỹ" color={GREEN} h={54} />}
      {t >= T.upright - 0.3 && <Row k={sm(t, T.upright - 0.3, 0.3)} text="Ngồi thẳng, đừng nằm ăn" color={GREEN} h={54} size={44} />}
    </Card>
    {/* s13: khi nào nên đi khám */}
    <Card t={t} a={S(13) + 0.05} b={E(13) + 0.4} tag="NÊN ĐI KHÁM, ĐỪNG CHỜ, NẾU" src="Nguồn: NHS; Merck Manual (bản cho người bệnh)" color={NAVY}>
      {t >= T.hard - 0.3 && <Row k={sm(t, T.hard - 0.3, 0.3)} text="Khó nuốt" color={BLUE} />}
      {t >= T.cough13 - 0.3 && <Row k={sm(t, T.cough13 - 0.3, 0.3)} text="Ho hoặc sặc mỗi lần ăn uống" color={BLUE} size={42} />}
      {t >= T.pain - 0.4 && <Row k={sm(t, T.pain - 0.4, 0.3)} text="Nuốt đau" color={BLUE} />}
      {t >= T.weight - 0.3 && <Row k={sm(t, T.weight - 0.3, 0.3)} text="Sụt cân" color={BLUE} />}
    </Card>
    {/* s14: nghẹn nặng */}
    <Card t={t} a={S(14) + 0.05} b={E(14) + 0.5} tag="AI ĐÓ BỊ NGHẸN NẶNG" src="Nguồn: Cleveland Clinic" color={RED}>
      {t >= T.em - 0.5 && <div style={{fontSize: 80, lineHeight: 1.1, whiteSpace: 'nowrap', opacity: sm(t, T.em - 0.5, 0.3)}}>Gọi cấp cứu ngay</div>}
    </Card>
  </>
);

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [T.food - 0.3, T.auto, 'hình minh hoạ · miếng ăn vẽ'],
    [T.breathe - 0.3, E(3) + 0.2, 'hình minh hoạ · hạt khí, miếng ăn vẽ'],
    [T.flip - 0.4, E(4) + 0.2, 'hình minh hoạ · chuyển động dựng thêm'],
    [T.breath - 0.4, E(5) + 0.2, 'hình minh hoạ · dây thanh vẽ nhìn từ trên'],
    [T.rings - 0.3, E(6) + 0.2, 'hình minh hoạ · vòng sụn C vẽ'],
    [T.wave - 0.5, E(8) + 0.2, 'hình minh hoạ · sóng co, vòng cơ, hạt vẽ'],
    [T.wrong - 0.3, E(9) + 0.2, 'hình minh hoạ · vật lạ và hơi ho vẽ'],
    [T.shut - 0.3, E(10) + 0.2, 'hình minh hoạ · các hạt vẽ thêm'],
    [S(11) + 0.3, E(11) + 0.2, 'hình minh hoạ · các hạt vẽ thêm'],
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

export const LapCoHongOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Glottis t={t} />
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
