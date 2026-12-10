/* Lớp phủ 2D của V019 (kể theo "Bản 1 đến Bản 7"): tiêu đề "Bản N", hộp tick các yêu cầu đã đạt dần, thẻ số liệu có dòng nguồn, nhãn có đường chỉ tới bộ phận,
   dòng "hình minh hoạ", phụ đề, watermark, màn kết. Mọi chữ nhãn ≥ 36px trên khung 1080; phụ đề ở y 1150 (trên vùng nút Reels, theo common/layout.ts).
   Số trên thẻ khớp với số trong lời đọc và có nguồn ở NGUON.md. Nô-nô chỉ là biểu tượng nhỏ ở góc. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS} from '../../src/timeline';
import {Captions, Outro, Watermark, FONT} from '../../src/common/overlays';
import {Mix, type Sfx} from '../../src/common/mix';
import {project} from './may-quay';
import {T, S, E, clamp01, sm, win, timeline} from './moc';
import {X0, Y_RETINA, elongAt} from './trang-thai';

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

const fixed = (x: number, y: number, z = 0) => () => new THREE.Vector3(x, y, z);

/* ---------- tiêu đề "Bản N" ---------- */
type Head = {from: number; to: number; tag: string; title: string; color: string};
const HEADS: Head[] = [
  {from: 0, to: T.b1 - 0.1, tag: 'LẮP CON MẮT', title: '', color: ORANGE},
  {from: T.b1 - 0.1, to: T.b2 - 0.1, tag: 'BẢN 1', title: 'Quả cầu kín', color: ORANGE},
  {from: T.b2 - 0.1, to: T.b3 - 0.1, tag: 'BẢN 2', title: 'Giác mạc', color: ORANGE},
  {from: T.b3 - 0.1, to: T.b4 - 0.9, tag: 'BẢN 3', title: 'Mống mắt, đồng tử', color: ORANGE},
  {from: T.b4 - 0.9, to: T.b5 - 0.1, tag: 'BẢN 4', title: 'Thủy tinh thể', color: ORANGE},
  {from: T.b5 - 0.1, to: T.b6 - 0.1, tag: 'BẢN 5', title: 'Dịch trong', color: ORANGE},
  {from: T.b6 - 0.1, to: T.b7 - 0.1, tag: 'BẢN 6', title: 'Võng mạc', color: ORANGE},
  {from: T.b7 - 0.1, to: S(10) - 0.1, tag: 'BẢN 7', title: 'Dây thần kinh', color: ORANGE},
  {from: S(10) - 0.1, to: S(11) - 0.1, tag: 'XONG', title: 'Bình thường', color: GREEN},
  {from: S(11) - 0.1, to: S(12) - 0.1, tag: 'MẮT CẬN', title: 'Dài ra', color: PURPLE},
  {from: S(12) - 0.1, to: S(13) - 0.1, tag: 'BẠN CÓ BIẾT?', title: '', color: AMBER},
  {from: S(13) - 0.1, to: S(14) - 0.1, tag: 'NGOÀI TRỜI', title: '', color: TEAL},
  {from: S(14) - 0.1, to: S(15) - 0.1, tag: 'ĐÃ CẬN RỒI', title: '', color: PURPLE},
  {from: S(15) - 0.1, to: S(16) - 0.1, tag: 'LƯU Ý', title: 'Khi nào đi khám', color: RED},
  {from: S(16) - 0.1, to: E(16) + 0.2, tag: 'CHÚC MỪNG', title: '', color: GREEN},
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
  {text: 'Cho ánh sáng vào', marks: [[T.nothing, 'fail'], [T.cornea + 0.9, 'ok']]},
  {text: 'Chỉnh lượng sáng', marks: [[T.adjust + 1.6, 'ok']]},
  {text: 'Hội tụ ảnh', marks: [[T.spread + 0.2, 'fail'], [T.converge + 1.0, 'ok']]},
  {text: 'Giữ hình cầu', marks: [[T.round + 0.4, 'ok']]},
  {text: 'Nhận ảnh', marks: [[T.signal, 'ok']]},
  {text: 'Gửi tin về não', marks: [[T.brain, 'ok']]},
];
const markAt = (marks: [number, Mark][], t: number): {m: Mark; since: number} => {
  let r: {m: Mark; since: number} = {m: 'none', since: 0};
  for (const [at, m] of marks) if (t >= at) r = {m, since: at};
  return r;
};
const Checklist = ({t, frame}: {t: number; frame: number}) => {
  const k = win(t, T.b1 - 0.4, E(10) + 0.8, 0.45);
  if (k < 0.01) return null;
  const done = ITEMS.filter((it) => markAt(it.marks, t).m === 'ok').length;
  return (
    <div style={{position: 'absolute', left: 24, top: 330, width: 396, padding: '12px 16px 8px', borderRadius: 26, background: PANEL, border: '3px solid rgba(255,255,255,0.28)', opacity: k, transform: `translateX(${(1 - k) * -40}px)`, fontFamily: FONT, color: WHITE}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800, fontSize: 36, color: '#BFE0FF', marginBottom: 4, whiteSpace: 'nowrap'}}>
        <span>MẮT CẦN</span>
        <span style={{color: done === 6 ? GREEN : AMBER}}>{done}/6</span>
      </div>
      {ITEMS.map((it, i) => {
        const {m, since} = markAt(it.marks, t);
        const pop = m === 'none' ? 0 : Math.min(1.15, springIn(frame, since));
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 50, fontWeight: 700, fontSize: 36, whiteSpace: 'nowrap', color: m === 'ok' ? WHITE : m === 'fail' ? '#FFB3AB' : '#9DB6D6'}}>
            <div style={{width: 38, height: 38, borderRadius: 11, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: m === 'ok' ? GREEN : m === 'fail' ? RED : 'rgba(255,255,255,0.14)', border: m === 'none' ? '3px dashed rgba(255,255,255,0.45)' : 'none', transform: `scale(${m === 'none' ? 1 : pop})`}}>
              {m === 'ok' && (
                <svg width={26} height={26} viewBox="0 0 28 28">
                  <path d="M4 15 L11 22 L24 6" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - ease((t - since) / 0.3))} />
                </svg>
              )}
              {m === 'fail' && (
                <svg width={24} height={24} viewBox="0 0 26 26">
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
const retinaBack = (t: number, dx: number, dy = 0) => new THREE.Vector3(X0 + dx, Y_RETINA - elongAt(t) + dy, 0);
const PILLS: Pill[] = [
  // Bản 1
  {lines: ['QUẢ CẦU KÍN'], from: T.closed - 0.1, to: T.nothing - 0.1, at: fixed(X0 - 1.28, 0.1), bg: BLUE},
  {lines: ['ÁNH SÁNG', 'KHÔNG VÀO'], from: T.nothing - 0.1, to: T.b2 - 0.1, at: fixed(X0 - 0.5, 1.24), bg: RED},
  // Bản 2
  {lines: ['GIÁC MẠC'], from: T.cornea - 0.1, to: T.b3 - 0.2, at: fixed(X0 - 0.55, 1.17), bg: BLUE},
  // Bản 3
  {lines: ['MỐNG MẮT'], from: T.iris - 0.1, to: T.pupil - 0.1, at: fixed(X0 - 0.5, 0.95), bg: ORANGE},
  {lines: ['ĐỒNG TỬ'], from: T.pupil - 0.1, to: T.adjust - 0.2, at: fixed(X0 - 0.28, 1.0), bg: '#E8702A'},
  {lines: ['CHỈNH', 'LƯỢNG SÁNG'], from: T.adjust - 0.2, to: E(4) + 0.2, at: fixed(X0 - 0.5, 0.95), bg: ORANGE},
  // Bản 4
  {lines: ['THỦY TINH THỂ'], from: T.lens - 0.1, to: T.converge - 0.3, at: fixed(X0 - 0.5, 0.68), bg: BLUE},
  {lines: ['HỘI TỤ', 'ÁNH SÁNG'], from: T.converge - 0.3, to: E(5) + 0.2, at: fixed(X0 - 0.5, 0.68), bg: BLUE},
  {lines: ['LINH HOẠT'], from: T.thick - 0.3, to: T.thin - 0.3, at: fixed(X0 - 0.5, 0.68), bg: BLUE},
  {lines: ['CỨNG DẦN', 'THEO TUỔI'], from: T.thin - 0.3, to: E(6) + 0.1, at: fixed(X0 - 0.5, 0.68), bg: BLUE},
  // Bản 5
  {lines: ['DỊCH TRONG'], from: T.gel - 0.1, to: T.round - 0.2, at: fixed(X0 - 0.9, -0.3), bg: '#2FA56B'},
  {lines: ['GIỮ HÌNH CẦU'], from: T.round - 0.2, to: E(7) + 0.2, at: fixed(X0 - 0.95, -0.2), bg: GREEN},
  // Bản 6
  {lines: ['VÕNG MẠC'], from: T.retina - 0.1, to: T.signal - 0.4, at: fixed(X0 - 0.95, -0.55), bg: '#D6A400'},
  {lines: ['BIẾN ÁNH SÁNG', 'THÀNH TÍN HIỆU'], from: T.signal - 0.4, to: E(8) + 0.2, at: fixed(X0 - 0.95, -0.55), bg: '#D6A400'},
  // Bản 7
  {lines: ['DÂY THẦN KINH', 'THỊ GIÁC'], from: T.nerve - 0.1, to: T.brain - 0.6, at: fixed(0.62, -2.0, -0.45), bg: '#D6A400'},
  {lines: ['VỀ NÃO'], from: T.brain - 0.6, to: E(9) + 0.3, at: fixed(0.75, -2.0, -0.5), bg: '#D6A400'},
  // mắt bình thường, mắt cận
  {lines: ['HỘI TỤ ĐÚNG', 'TRÊN VÕNG MẠC'], from: T.exact - 0.3, to: E(10) + 0.3, at: fixed(X0 - 0.05, Y_RETINA, 0), bg: GREEN},
  {lines: ['NHÃN CẦU', 'DÀI RA'], from: T.longer - 0.4, to: T.focusFront - 0.2, at: (t) => retinaBack(t, -0.8, -0.2), bg: PURPLE},
  {lines: ['HỘI TỤ TRƯỚC', 'VÕNG MẠC'], from: T.focusFront - 0.2, to: T.blur - 0.3, at: fixed(X0, Y_RETINA, 0), bg: RED},
  {lines: ['NHÌN XA', 'BỊ MỜ'], from: T.blur - 0.3, to: T.myopia - 0.1, at: (t) => retinaBack(t, -0.4, 0), bg: RED},
  {lines: ['CẬN THỊ'], from: T.myopia - 0.1, to: S(12) + 0.1, at: (t) => retinaBack(t, -0.9, -0.1), bg: PURPLE},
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

/* ---------- vạch "vị trí cũ" của đáy mắt khi nhãn cầu dài ra ---------- */
const OldBack = ({t}: {t: number}) => {
  const e = elongAt(t);
  const k = sm(t, T.longer + 0.3, 0.5) * (1 - sm(t, S(12) - 0.1, 0.4)) * Math.min(1, e / 0.2);
  if (k < 0.01) return null;
  const a = project(t, new THREE.Vector3(X0 - 1.15, -1.16, 0));
  const b = project(t, new THREE.Vector3(X0 + 1.15, -1.16, 0));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff" strokeWidth={5} strokeDasharray="16 12" strokeLinecap="round" />
      <text x={a.x + (b.x - a.x) * 0.6} y={a.y - 14} fontFamily={FONT} fontWeight={800} fontSize={38} fill="#fff" stroke={NAVY} strokeWidth={8} paintOrder="stroke">đáy mắt trước đó</text>
    </svg>
  );
};

/* ---------- thẻ thông tin: dòng nhỏ viết hoa, ý lớn, dòng nguồn ---------- */
const CARD_TOP = 300;
const Card = ({t, a, b, tag, children, src, color = RED}: {t: number; a: number; b: number; tag: string; children: React.ReactNode; src?: string; color?: string}) => {
  const k = win(t, a, b, 0.4);
  if (k < 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 24, right: 24, top: CARD_TOP + (1 - k) * -30, opacity: k, borderRadius: 30, background: 'rgba(255,255,255,0.96)', border: '4px solid #fff', boxShadow: '0 10px 0 rgba(0,0,0,0.22)', fontFamily: FONT, color: NAVY, padding: '10px 26px 10px', overflow: 'hidden'}}>
      <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 0.5, color: '#58708E', whiteSpace: 'nowrap'}}>{tag}</div>
      <div style={{fontWeight: 900, color}}>{children}</div>
      {src && <div style={{fontWeight: 600, fontSize: 28, color: '#6C7F96', marginTop: 2, whiteSpace: 'nowrap'}}>{src}</div>}
    </div>
  );
};

const Sun = () => (
  <svg width={64} height={64} viewBox="-32 -32 64 64" style={{flex: 'none'}}>
    <circle r={13} fill={AMBER} />
    {Array.from({length: 8}, (_, i) => (
      <line key={i} x1={20 * Math.cos((i * Math.PI) / 4)} y1={20 * Math.sin((i * Math.PI) / 4)} x2={29 * Math.cos((i * Math.PI) / 4)} y2={29 * Math.sin((i * Math.PI) / 4)} stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
    ))}
  </svg>
);

const Cards = ({t}: {t: number}) => {
  const n80 = Math.round(80 * ease((t - T.n80 + 0.3) / 0.8));
  const kNum = sm(t, T.n80 - 0.45, 0.3);
  const k90 = t >= T.n90 - 0.05;
  return (
    <>
      <Card t={t} a={T.n80 - 1.0} b={E(12) + 0.35} tag="TRẺ HỌC ĐỦ 12 NĂM · ĐÔNG VÀ ĐÔNG NAM Á" src="Nguồn: NEI (NIH), các nước phát triển ở vùng này" color={RED}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'nowrap'}}>
          <span style={{fontSize: 118, lineHeight: 1.05, minWidth: 330, opacity: kNum}}>{n80}{k90 ? '–90' : ''}%</span>
          <span style={{fontSize: 52, color: NAVY, opacity: kNum}}>trẻ bị cận thị</span>
        </div>
      </Card>
      <Card t={t} a={S(13) + 0.1} b={E(13) + 0.35} tag="NGHIÊN CỨU CLEERE · HƠN 1.200 TRẺ 6–14 TUỔI" src="Nguồn: NEI (NIH). Chưa rõ vì sao ngoài trời có tác dụng" color={NAVY}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, paddingTop: 2}}>
          <div style={{opacity: sm(t, T.outdoor - 0.9, 0.4), display: 'flex'}}><Sun /></div>
          <div style={{fontSize: 46, lineHeight: 1.2, whiteSpace: 'nowrap', opacity: sm(t, T.outdoor - 0.9, 0.4)}}>
            Chơi ngoài trời nhiều hơn
            <br />
            <span style={{color: GREEN}}>→ ít nguy cơ bị cận hơn</span>
          </div>
        </div>
      </Card>
      <Card t={t} a={S(14) + 0.1} b={E(14) + 0.35} tag="KHI ĐÃ BỊ CẬN RỒI" src="Nguồn: NEI (NIH)" color={NAVY}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, paddingTop: 2}}>
          <Sun />
          <div style={{fontSize: 46, lineHeight: 1.2, whiteSpace: 'nowrap'}}>
            Ngoài trời dường như
            <br />
            <span style={{color: PURPLE}}>không làm cận chậm lại</span>
          </div>
        </div>
      </Card>
    </>
  );
};

/* ---------- khi nào đi khám (s15) ---------- */
const Row = ({text, k}: {text: string; k: number}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 60, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
    <div style={{width: 18, height: 18, borderRadius: 9, background: RED, flex: 'none'}} />
    <div style={{fontWeight: 900, fontSize: 46, color: NAVY, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);
const Doctor = ({t}: {t: number}) => (
  <Card t={t} a={S(15) + 0.1} b={E(15) + 0.4} tag="NÊN ĐƯA TRẺ ĐI KHÁM MẮT KHI TRẺ" src="Nguồn: NEI (NIH); NHS (Anh)" color={NAVY}>
    <Row k={sm(t, T.squint - 0.1, 0.35)} text="Nheo mắt" />
    <Row k={sm(t, T.tv - 0.1, 0.35)} text="Ngồi sát tivi" />
    <Row k={sm(t, T.far - 0.5, 0.35)} text="Than nhìn chữ ở xa không rõ" />
    <div style={{fontWeight: 900, fontSize: 40, color: GREEN, opacity: sm(t, T.regular - 0.3, 0.4), height: 52, whiteSpace: 'nowrap'}}>Khám mắt định kỳ cũng rất quan trọng</div>
  </Card>
);

/* ---------- dòng cảnh báo hình minh hoạ ---------- */
const Disclaimer = ({t}: {t: number}) => {
  const items: [number, number, string][] = [
    [T.light, S(9) - 0.1, 'hình minh hoạ · tia sáng vẽ bằng đồ hoạ'],
    [S(10), T.longer - 0.4, 'hình minh hoạ · tia sáng vẽ bằng đồ hoạ'],
    [T.longer - 0.4, S(13), 'hình minh hoạ · nhãn cầu vẽ dài hơn thật'],
  ];
  const it = items.find(([a, b]) => t >= a && t < b);
  if (!it) return null;
  const k = win(t, it[0], it[1], 0.3);
  return (
    <div style={{position: 'absolute', left: 24, top: 1098, opacity: k * 0.95, background: 'rgba(0,0,0,0.38)', color: '#E6F1FF', borderRadius: 14, padding: '2px 16px', fontFamily: FONT, fontWeight: 600, fontSize: 38, whiteSpace: 'nowrap'}}>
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

/* ---------- âm thanh: nhẹ, không âm báo ồn đè lên giọng ---------- */
export const sfxList = (): Sfx[] => {
  const marks = ITEMS.flatMap((it) => it.marks.filter(([, m]) => m === 'ok').map(([at]) => at));
  return [
    {t: 0.3, src: 'sfx/whoosh-02.wav', v: 0.2},
    {t: T.b1, src: 'sfx/pop-03.wav', v: 0.25},
    {t: T.light, src: 'sfx/riser-01.wav', v: 0.12},
    {t: T.nothing + 0.3, src: 'sfx/click-01.wav', v: 0.2},
    {t: T.b2 - 0.3, src: 'sfx/whoosh-02.wav', v: 0.2},
    {t: T.cornea, src: 'sfx/ping-01.wav', v: 0.18},
    {t: T.iris, src: 'sfx/pop-01.wav', v: 0.22},
    {t: T.lens, src: 'sfx/pop-03.wav', v: 0.22},
    {t: T.converge, src: 'sfx/riser-01.wav', v: 0.14},
    {t: T.gel, src: 'sfx/pop-01.wav', v: 0.2},
    {t: T.retina, src: 'sfx/pop-03.wav', v: 0.22},
    {t: T.nerve, src: 'sfx/whoosh-02.wav', v: 0.18},
    {t: T.done, src: 'sfx/ding-01.wav', v: 0.3},
    {t: T.longer, src: 'sfx/riser-01.wav', v: 0.12},
    ...marks.map((at) => ({t: at, src: 'sfx/pop-01.wav', v: 0.16})),
    ...PILLS.map((p) => ({t: p.from, src: 'sfx/pop-01.wav', v: 0.1})),
  ];
};

export const LapConMatOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <OldBack t={t} />
    {PILLS.map((p, i) => (
      <PillLabel key={i} p={p} t={t} frame={frame} />
    ))}
    <Header t={t} frame={frame} />
    <Checklist t={t} frame={frame} />
    <Cards t={t} />
    <Doctor t={t} />
    <Disclaimer t={t} />
    <Nono t={t} />
    <Captions t={t} tl={timeline} />
    <Watermark t={t} tl={timeline} />
    <Outro t={t} tl={timeline} note="Cùng khám phá cơ thể qua từng video" />
    <Mix tl={timeline} sfx={sfxList()} />
  </AbsoluteFill>
);
