/* Lớp phủ 2D của V042 theo khuôn ngắn: từ khoá lớn gạch đỏ, phụ đề karaoke, nhãn kẻ tới hình 3D, lớp lóe che chỗ cắt cảnh, hai thẻ "huyết áp cao / đường huyết cao" (s4),
   thanh tuổi và thanh oxy tới cơ quan (s8), mũi tên về tim và não (s9, giọng trầm), bốn thẻ lối sống có dấu tick (s10), phiếu xét nghiệm mỡ máu (s11),
   thẻ dấu hiệu và "GỌI 115" (s12), màn kết thương hiệu và Follow, "Hình minh hoạ", watermark, âm thanh. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS, P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {Mix, type Sfx} from '../../src/common/mix';
import {DO, NhanKe, PhuDeKaraoke, TuKhoa, VienTheoDoi, VANG} from '../../src/common/khuon-ngan';
import {project} from './may-quay';
import {S, E, T, TU_KHOA, CUTS, clamp01, timeline, TOTAL} from './moc';
import {ldlHero, neo, wbcHero} from './gioi-mach';

/* ---------- nhãn kẻ: chữ lấy từ script.json (labels), điểm neo 3D đặt ở đây ---------- */
type Anchor = {p: (t: number) => THREE.Vector3; box: {x: number; y: number}};
const ANCHOR: Record<string, Anchor> = {
  'Hạt LDL': {p: (t) => ldlHero(t), box: {x: 90, y: 1030}},
  'Chỗ thành mạch tổn thương': {p: () => neo.ton(), box: {x: 90, y: 1030}},
  'Lớp lót thành mạch': {p: () => neo.lopLot(), box: {x: 90, y: 1030}},
  'Bạch cầu': {p: (t) => wbcHero(t), box: {x: 90, y: 1030}},
  'Tế bào bọt': {p: (t) => wbcHero(t), box: {x: 90, y: 1030}},
  'Mảng xơ vữa': {p: (t) => neo.mangXo(t), box: {x: 90, y: 1030}},
  'Lớp vỏ xơ': {p: (t) => neo.vo(t), box: {x: 90, y: 930}},
  'Lòng mạch hẹp': {p: () => neo.long(), box: {x: 90, y: 1030}},
};
const Labels = ({t}: {t: number}) => (
  <>
    {timeline.scenes.flatMap((s) =>
      s.labels.map((l, i) => {
        const a = ANCHOR[l.text];
        if (!a) throw new Error(`Nhãn "${l.text}" chưa có điểm neo trong lop-phu.tsx`);
        const to = Math.min(l.t + 2.8, s.start + s.dur + 0.2);
        if (t < l.t - 0.05 || t > to) return null;
        const raw = project(t, a.p(t));
        const at = {x: Math.max(90, Math.min(1080 - SAFE.rightMargin, raw.x)), y: Math.max(SAFE.figureTop + 120, Math.min(SAFE.figureBottom, raw.y))};
        return <NhanKe key={`${s.id}-${i}`} t={t} from={l.t} to={to} text={l.text} at={at} box={a.box} />;
      }),
    )}
  </>
);

/* ---------- từ khoá lớn ---------- */
const holdOf = (k: (typeof TU_KHOA)[number], i: number) => {
  const nextKw = TU_KHOA[i + 1]?.t ?? Infinity;
  const nextScene = k.canh < timeline.scenes.length ? S(k.canh + 1) + 0.05 : timeline.total;
  return Math.max(0.5, Math.min(2.6, nextKw - k.t - 0.05, nextScene - k.t));
};
const TuKhoas = ({t, frame}: {t: number; frame: number}) => (
  <>
    {TU_KHOA.map((k, i) => (
      <TuKhoa key={i} t={t} frame={frame} items={[{t: k.t, text: k.text}]} hold={holdOf(k, i)} />
    ))}
  </>
);

/* ---------- lớp lóe tối che chỗ cắt cảnh ---------- */
const Flash = ({t}: {t: number}) => {
  let a = 0;
  for (const [c] of CUTS) {
    if (c === 0) continue;
    a = Math.max(a, Math.max(0, 1 - Math.abs(t - c) / 0.07));
  }
  if (a <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, background: '#1A0A14', opacity: a * 0.9}} />;
};
/** Màn tối nhẹ giữ giọng trầm ở s9 (mảng nứt, cục máu), và đỏ nhẹ ở s12 */
const GiongTram = ({t}: {t: number}) => {
  const a = Math.min(P(t, S(9) - 0.2, 0.8), 1 - P(t, S(10) - 0.3, 0.3));
  const b = Math.min(P(t, S(12) - 0.2, 0.5), 1 - P(t, S(13) - 0.3, 0.3));
  if (a <= 0.001 && b <= 0.001) return null;
  return (
    <>
      {a > 0.001 && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(16,6,14,0) 35%, rgba(16,6,14,0.55) 100%)', opacity: a}} />}
      {b > 0.001 && <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(110,0,10,0) 30%, rgba(110,0,10,0.5) 100%)', opacity: b}} />}
    </>
  );
};

/* ---------- khối nhỏ dùng chung ---------- */
const Pill = ({children, bg = 'rgba(12,14,22,0.82)', color = '#fff', border = 'rgba(255,255,255,0.22)', size = 44}: {children: React.ReactNode; bg?: string; color?: string; border?: string; size?: number}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, background: bg, border: `3px solid ${border}`, borderRadius: 999, padding: '8px 28px', fontFamily: FONT, fontWeight: 900, fontSize: size, color, whiteSpace: 'nowrap', boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>{children}</div>
);
const Ico = ({children, bg = 'rgba(255,255,255,0.12)', size = 92}: {children: React.ReactNode; bg?: string; size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flex: 'none', background: bg, borderRadius: 24}}>
    {children}
  </svg>
);
const line = {stroke: '#fff', strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
const Tick = ({k, color = '#1FA85A'}: {k: number; color?: string}) => (
  <svg width={64} height={64} viewBox="0 0 64 64" style={{flex: 'none'}}>
    <circle cx={32} cy={32} r={27} fill={color} opacity={clamp01(k * 2)} transform={`scale(${0.6 + 0.4 * k})`} style={{transformOrigin: '32px 32px'}} />
    <path d="M18 33 L28 43 L46 22" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - clamp01((k - 0.3) / 0.7))} />
  </svg>
);
const sp = (frame: number, at: number, d = 13, st = 190) => spring({frame: frame - Math.round(at * FPS), fps: FPS, config: {damping: d, stiffness: st}});

/* ---------- biểu tượng ---------- */
const IcoHuyetAp = () => (
  <Ico>
    <path d="M18 66 A32 32 0 1 1 82 66" {...line} />
    <path d="M50 62 L66 36" stroke={DO} strokeWidth={7} strokeLinecap="round" />
    <circle cx={50} cy={62} r={7} fill="#fff" />
    <path d="M24 80 H76" {...line} />
  </Ico>
);
const IcoDuong = () => (
  <Ico>
    <rect x={24} y={34} width={36} height={36} rx={5} {...line} />
    <path d="M24 34 L36 22 H72 L60 34 M60 34 V70 L72 58 V22" {...line} />
    <path d="M34 52 H50" stroke={VANG} strokeWidth={5} strokeLinecap="round" />
  </Ico>
);
const IcoOxy = () => (
  <Ico bg="rgba(80,170,255,0.25)" size={64}>
    <path d="M50 12 C50 12 24 44 24 60 A26 26 0 0 0 76 60 C76 44 50 12 50 12 Z" {...line} />
    <text x={50} y={68} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#fff">O₂</text>
  </Ico>
);
const IcoTim = () => (
  <Ico bg="rgba(255,255,255,0.1)">
    <path d="M50 84 C20 62 14 40 28 28 C38 20 48 26 50 34 C52 26 62 20 72 28 C86 40 80 62 50 84 Z" {...line} />
  </Ico>
);
const IcoNao = () => (
  <Ico bg="rgba(255,255,255,0.1)">
    <path d="M50 18 C36 10 18 20 20 36 C10 42 14 60 26 62 C28 76 46 82 50 72 C54 82 72 76 74 62 C86 60 90 42 80 36 C82 20 64 10 50 18 Z M50 18 V72" {...line} />
  </Ico>
);
const IcoRau = () => (
  <Ico bg="rgba(40,180,90,0.28)" size={80}>
    <path d="M20 74 C20 40 44 20 78 20 C78 56 56 78 20 74 Z" {...line} />
    <path d="M20 74 C36 56 50 44 66 32" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoChay = () => (
  <Ico bg="rgba(40,180,90,0.28)" size={80}>
    <circle cx={60} cy={20} r={8} fill="#fff" />
    <path d="M58 32 L44 50 L58 60 L50 84 M44 50 L24 46 M58 38 L76 46 L84 38" {...line} />
  </Ico>
);
const IcoCan = () => (
  <Ico bg="rgba(40,180,90,0.28)" size={80}>
    <rect x={18} y={36} width={64} height={46} rx={10} {...line} />
    <path d="M30 36 A20 20 0 0 1 70 36" {...line} />
    <path d="M50 58 L58 44" stroke={VANG} strokeWidth={5} strokeLinecap="round" />
  </Ico>
);
const IcoThuoc = () => (
  <Ico bg="rgba(40,180,90,0.28)" size={80}>
    <rect x={14} y={56} width={52} height={16} rx={3} fill="none" stroke="#fff" strokeWidth={7} />
    <path d="M66 58 V70" stroke="#fff" strokeWidth={5} />
    <path d="M74 62 Q84 56 74 48 M82 62 Q94 54 84 42" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={50} cy={50} r={40} stroke={DO} strokeWidth={9} fill="none" />
    <path d="M22 78 L78 22" stroke={DO} strokeWidth={9} strokeLinecap="round" />
  </Ico>
);
const IcoDauNguc = () => (
  <Ico bg="rgba(255,59,48,0.25)">
    <path d="M50 84 C20 62 14 40 28 28 C38 20 48 26 50 34 C52 26 62 20 72 28 C86 40 80 62 50 84 Z" {...line} />
    <path d="M54 30 L44 50 L56 52 L46 70" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Ico>
);
const IcoKhoTho = () => (
  <Ico bg="rgba(255,59,48,0.25)">
    <path d="M50 14 V50 M50 50 Q34 56 26 78 Q22 90 36 88 Q50 84 50 62 M50 50 Q66 56 74 78 Q78 90 64 88 Q50 84 50 62" {...line} />
    <path d="M12 38 q6 -6 12 0 t12 0" stroke={VANG} strokeWidth={4} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoMeoMieng = () => (
  <Ico bg="rgba(255,59,48,0.25)">
    <circle cx={50} cy={50} r={34} {...line} />
    <circle cx={38} cy={42} r={4} fill="#fff" />
    <circle cx={62} cy={42} r={4} fill="#fff" />
    <path d="M36 68 Q50 62 66 72" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoYeuTay = () => (
  <Ico bg="rgba(255,59,48,0.25)">
    <path d="M30 14 Q22 40 34 58 L40 82 M46 22 Q54 34 52 54" {...line} />
    <path d="M70 40 V74 M60 64 L70 76 L80 64" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Ico>
);
const IcoNoiKho = () => (
  <Ico bg="rgba(255,59,48,0.25)">
    <path d="M18 24 H82 Q90 24 90 32 V56 Q90 64 82 64 H54 L36 80 V64 H18 Q10 64 10 56 V32 Q10 24 18 24 Z" {...line} />
    <path d="M24 44 q6 -8 12 0 t12 0 t12 0 t12 0" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoDienThoai = () => (
  <svg width={86} height={86} viewBox="0 0 100 100">
    <path d="M26 14 L40 12 L48 34 L38 42 Q46 60 62 68 L70 58 L90 66 L88 80 Q86 90 74 90 Q22 84 10 28 Q10 16 26 14 Z" fill="#fff" />
  </svg>
);

/* ---------- s4: huyết áp cao, đường huyết cao ---------- */
const TheNguyenNhan = ({t, frame}: {t: number; frame: number}) => {
  const from = T.huyet - 0.1;
  const to = T.bam - 0.15;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.25) * (1 - P(t, to - 0.3, 0.3));
  const cards = [
    {at: T.huyet, text: 'Huyết áp cao', icon: <IcoHuyetAp />},
    {at: T.duong, text: 'Đường huyết cao', icon: <IcoDuong />},
  ];
  return (
    <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 440, display: 'flex', flexDirection: 'column', gap: 14, opacity: a}}>
      {cards.map((c, i) => {
        const k = sp(frame, c.at);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(12,14,22,0.82)', border: '3px solid rgba(255,159,64,0.7)', borderRadius: 28, padding: '10px 20px 10px 12px', opacity: t >= c.at - 0.05 ? 1 : 0, transform: `scale(${0.7 + 0.3 * k})`}}>
            {c.icon}
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 46, color: '#fff'}}>{c.text}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- s8: thanh tuổi và thanh oxy tới cơ quan ---------- */
const Thanh = ({y, label, left, right, k, mau, icon}: {y: number; label: string; left: string; right: string; k: number; mau: string; icon?: React.ReactNode}) => (
  <div style={{position: 'absolute', left: 70, width: 1080 - 70 - SAFE.rightMargin, top: y}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontWeight: 900, fontSize: 36, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,0.7)', marginBottom: 8}}>
      {icon}
      <span>{label}</span>
    </div>
    <div style={{height: 24, borderRadius: 12, background: 'rgba(255,255,255,0.22)', overflow: 'hidden', border: '3px solid rgba(255,255,255,0.5)'}}>
      <div style={{width: `${k * 100}%`, height: '100%', background: mau}} />
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontWeight: 700, fontSize: 28, color: 'rgba(255,255,255,0.9)', marginTop: 4, textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}>
      <span>{left}</span>
      <span>{right}</span>
    </div>
  </div>
);
const ThanhTuoiOxy = ({t}: {t: number}) => {
  const from = T.hep - 0.2;
  const to = E(8) + 0.1;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  const ox = 1 - 0.55 * P(t, T.oxy, T.it - T.oxy + 0.4);
  const tuoi = P(t, T.cham8 - 0.1, E(8) - T.cham8);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a}}>
      <Thanh y={440} label="Oxy tới cơ quan" left="đủ" right="ít dần" k={ox} mau="linear-gradient(90deg, #4AA8FF, #2A6AC0)" icon={<IcoOxy />} />
      {t >= T.cham8 - 0.2 && <Thanh y={650} label="Theo năm tháng" left="trẻ" right="lớn tuổi" k={tuoi} mau="linear-gradient(90deg, #F0B040, #C06A20)" />}
    </div>
  );
};

/* ---------- s9: mũi tên về tim và não (giọng trầm: không màu tươi, không nhân vật) ---------- */
const MuiTenTimNao = ({t, frame}: {t: number; frame: number}) => {
  const from = T.nhoi - 0.15;
  const to = S(10) - 0.35;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.4) * (1 - P(t, to - 0.3, 0.3));
  const cards = [
    {at: T.nhoi, text: 'Nhồi máu cơ tim', icon: <IcoTim />},
    {at: T.dotquy, text: 'Đột quỵ', icon: <IcoNao />},
  ];
  return (
    <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 440, display: 'flex', flexDirection: 'column', gap: 16, opacity: a}}>
      {cards.map((c, i) => {
        const k = sp(frame, c.at, 16, 150);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(24,10,16,0.86)', border: '3px solid rgba(220,120,120,0.55)', borderRadius: 28, padding: '10px 24px 10px 12px', opacity: t >= c.at - 0.05 ? 1 : 0, transform: `translateY(${(1 - k) * 24}px)`}}>
            {c.icon}
            <svg width={52} height={70} viewBox="0 0 52 70" style={{flex: 'none'}}>
              <path d="M26 64 V10 M10 26 L26 8 L42 26" stroke="rgba(235,150,150,0.95)" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 46, color: '#fff'}}>{c.text}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- s10: bốn thẻ lối sống có dấu tick ---------- */
const LOI_SONG = [
  {at: T.an, text: 'Rau, trái cây, ngũ cốc', icon: <IcoRau />},
  {at: T.van, text: 'Vận động đều', icon: <IcoChay />},
  {at: T.can, text: 'Cân nặng hợp lý', icon: <IcoCan />},
  {at: T.bo, text: 'Bỏ thuốc lá', icon: <IcoThuoc />},
];
const TheLoiSong = ({t, frame}: {t: number; frame: number}) => {
  const from = T.an - 0.15;
  const to = S(11) - 0.2;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  return (
    <div style={{position: 'absolute', left: 50, right: SAFE.rightMargin - 30, top: 430, display: 'flex', flexDirection: 'column', gap: 12, opacity: a}}>
      {LOI_SONG.map((c, i) => {
        const k = sp(frame, c.at);
        const tk = sp(frame, c.at + 0.35, 14, 170);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(12,14,22,0.82)', border: '3px solid rgba(80,210,130,0.6)', borderRadius: 28, padding: '8px 18px 8px 10px', opacity: t >= c.at - 0.05 ? 1 : 0, transform: `scale(${0.7 + 0.3 * k})`}}>
            {c.icon}
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: '#fff', flex: 1}}>{c.text}</div>
            <Tick k={t >= c.at + 0.3 ? tk : 0} />
          </div>
        );
      })}
    </div>
  );
};

/* ---------- s11: phiếu xét nghiệm mỡ máu ---------- */
const HANG = [
  {text: 'Cholesterol toàn phần', at: T.xet + 0.3, mau: '#F0B040'},
  {text: 'LDL', at: T.xet + 1.0, mau: '#E0702A'},
  {text: 'HDL', at: T.xet + 1.7, mau: '#4AA8FF'},
  {text: 'Triglyceride', at: T.xet + 2.4, mau: '#F2D060'},
];
const PhieuMoMau = ({t, frame}: {t: number; frame: number}) => {
  const from = S(11) + 0.3;
  const to = S(12) - 0.2;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.4) * (1 - P(t, to - 0.3, 0.3));
  const slide = 1 - P(t, from, 0.5);
  const W = 1080 - 110 - SAFE.rightMargin;
  const hoi = sp(frame, T.bacsi - 0.05);
  const thuoc = sp(frame, T.thuoc - 0.05);
  return (
    <div style={{position: 'absolute', left: 55, top: 440, width: W, opacity: a, transform: `translateY(${slide * 70}px) perspective(1400px) rotateX(5deg) rotateY(-6deg) rotateZ(-1.2deg)`, transformOrigin: 'center'}}>
      <div style={{background: 'rgba(250,251,255,0.96)', borderRadius: 26, padding: '18px 26px 20px', boxShadow: '0 22px 50px rgba(0,0,0,0.45)', border: '4px solid #fff'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 38, color: '#14141A', borderBottom: '4px solid #14141A22', paddingBottom: 8, marginBottom: 6}}>XÉT NGHIỆM MỠ MÁU</div>
        {HANG.map((h, i) => {
          const k = sp(frame, h.at);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '8px 0', borderBottom: i < HANG.length - 1 ? '3px solid #14141A14' : 'none'}}>
              <div style={{width: 34, height: 34, borderRadius: 17, background: h.mau, border: '3px solid #14141A33', flex: 'none'}} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: '#14141A', flex: 1}}>{h.text}</div>
              {t >= h.at - 0.05 && <Tick k={k} />}
            </div>
          );
        })}
      </div>
      {t >= T.bacsi - 0.05 && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: -150, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <div style={{opacity: clamp01(hoi * 2), transform: `scale(${0.7 + 0.3 * hoi})`}}>
            <Pill bg="#fff" color="#14141A" border={VANG} size={40}>Cao thì bác sĩ bàn cùng bạn</Pill>
          </div>
          {t >= T.thuoc - 0.05 && (
            <div style={{opacity: clamp01(thuoc * 2), transform: `scale(${0.7 + 0.3 * thuoc})`}}>
              <Pill bg="#fff" color="#14141A" border="#4AA8FF" size={40}>Thuốc: khi cần, theo bác sĩ</Pill>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------- s12: dấu hiệu gọi 115 ---------- */
const CARDS = [
  {at: T.dau, text: 'Đau tức ngực', icon: <IcoDauNguc />},
  {at: T.kho, text: 'Khó thở', icon: <IcoKhoTho />},
  {at: T.meo, text: 'Méo miệng', icon: <IcoMeoMieng />},
  {at: T.yeu, text: 'Yếu tay', icon: <IcoYeuTay />},
  {at: T.noi, text: 'Nói khó', icon: <IcoNoiKho />},
];
const CanhBao = ({t, frame}: {t: number; frame: number}) => {
  const from = S(12) - 0.05;
  const to = S(13) - 0.05;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  const call = sp(frame, T.goi, 11, 200);
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,18,0.0) 0%, rgba(6,8,18,0.55) 22%, rgba(6,8,18,0.55) 80%, rgba(6,8,18,0) 100%)'}} />
      <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 420, display: 'flex', flexWrap: 'wrap', gap: 12}}>
        {CARDS.map((c, i) => {
          const k = sp(frame, c.at);
          return (
            <div key={i} style={{width: i === 4 ? '100%' : 'calc(50% - 6px)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(255,59,48,0.14)', border: '3px solid rgba(255,59,48,0.55)', borderRadius: 26, padding: '8px 16px', opacity: t >= c.at - 0.05 ? 1 : 0, transform: `scale(${0.7 + 0.3 * k})`}}>
              {c.icon}
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: '#fff'}}>{c.text}</div>
            </div>
          );
        })}
      </div>
      {t >= T.goi - 0.05 && (
        <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 880, transform: `scale(${0.75 + 0.25 * call})`, transformOrigin: 'center top', opacity: clamp01(call * 2)}}>
          <div style={{background: DO, borderRadius: 36, padding: '16px 28px 18px', boxShadow: `0 0 ${30 + 40 * pulse}px rgba(255,59,48,${0.45 + 0.3 * pulse})`, display: 'flex', alignItems: 'center', gap: 22, border: '4px solid #fff'}}>
            <IcoDienThoai />
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 92, lineHeight: 1, color: '#fff', letterSpacing: 2}}>GỌI 115</div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- màn kết: thương hiệu và Follow ---------- */
const ManKet = ({t, frame}: {t: number; frame: number}) => {
  const from = E(13) + 0.05;
  if (t < from) return null;
  const a = P(t, from, 0.4);
  const s = spring({frame: frame - Math.round(from * FPS), fps: FPS, config: {damping: 14, stiffness: 150}});
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, rgba(26,10,20,0.55) 0%, rgba(26,10,20,0.92) 70%)', opacity: a}} />
      <div style={{position: 'absolute', left: 0, right: SAFE.rightMargin - 80, top: 640, textAlign: 'center', opacity: a, transform: `scale(${0.8 + 0.2 * s})`}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1.05, color: '#fff', WebkitTextStroke: '10px #0B0B0F', paintOrder: 'stroke fill', letterSpacing: 2}}>HIỂU ĐÚNG</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1.05, color: VANG, WebkitTextStroke: '10px #0B0B0F', paintOrder: 'stroke fill', letterSpacing: 2}}>Y KHOA</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: 'rgba(255,255,255,0.9)', marginTop: 20, textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>Hiểu rõ hơn về cơ thể mình</div>
      </div>
      <VienTheoDoi t={t} frame={frame} from={from + 0.2} to={TOTAL + 1} ten="Hiểu Đúng Y Khoa" top={1030} />
    </>
  );
};

const Dau = () => (
  <div style={{position: 'absolute', top: SAFE.watermarkTop, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff', opacity: 0.55, letterSpacing: 2, textShadow: '0 2px 6px rgba(0,0,0,0.5)'}}>HIỂU ĐÚNG Y KHOA</div>
);
const Minh = ({t}: {t: number}) => {
  if (t >= E(13) + 0.05) return null;
  return <div style={{position: 'absolute', left: 40, top: SAFE.figureBottom - 90, fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.75)', textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>Hình minh hoạ</div>;
};

/* ---------- âm thanh: theo docs/video-nhac-sfx.md; pop-06 rồi digital-clouds từ s10; giọng trầm ở s9: chỉ thump-soft-01 hoặc im lặng ---------- */
export const sfxList = (): Sfx[] => [
  {t: 0.9, src: 'light-sweep-01', v: 0.18},
  {t: S(2) - 0.14, src: 'swoosh-core-01', v: 0.3},
  {t: T.chui, src: 'whoosh-02', v: 0.24},
  {t: S(3) - 0.1, src: 'light-sweep-01', v: 0.22},
  {t: T.ldl, src: 'pop-03', v: 0.22},
  {t: T.chol, src: 'chime-soft-01', v: 0.2},
  {t: T.nhieu, src: 'pop-01', v: 0.18},
  {t: S(4) - 0.14, src: 'swoosh-core-01', v: 0.26},
  {t: T.ton, src: 'click-01', v: 0.22},
  {t: T.huyet, src: 'tick-core-01', v: 0.2},
  {t: T.duong, src: 'tick-core-01', v: 0.2},
  {t: T.bam, src: 'snap-fit-01', v: 0.22},
  {t: S(5) - 0.14, src: 'light-sweep-01', v: 0.2},
  {t: T.lot, src: 'pop-01', v: 0.2},
  {t: T.giu, src: 'click-01', v: 0.2},
  {t: T.bien, src: 'tick-soft-01', v: 0.22},
  {t: T.bach, src: 'pop-03', v: 0.22},
  {t: S(6) - 0.12, src: 'swoosh-core-01', v: 0.22},
  {t: T.nuot, src: 'pop-03', v: 0.24},
  {t: T.phinh, src: 'splash-01', v: 0.18},
  {t: T.te, src: 'chime-soft-01', v: 0.22},
  {t: S(7) - 0.14, src: 'whoosh-02', v: 0.22},
  {t: T.dong7, src: 'pop-01', v: 0.2},
  {t: T.mang7, src: 'stamp-impact-01', v: 0.26},
  {t: T.vo, src: 'snap-fit-01', v: 0.24},
  {t: S(8) - 0.14, src: 'swoosh-core-01', v: 0.24},
  {t: T.hep, src: 'tick-core-01', v: 0.22},
  {t: T.oxy, src: 'pop-01', v: 0.16},
  // s9: trầm. Chỉ một tiếng thump nhẹ lúc nứt và một lúc cục máu chặn dòng
  {t: T.nut, src: 'thump-soft-01', v: 0.3},
  {t: T.chan, src: 'thump-soft-01', v: 0.26},
  {t: S(10) - 0.12, src: 'window-open-01', v: 0.2},
  {t: T.ngan, src: 'chime-soft-01', v: 0.22},
  ...LOI_SONG.map((c): Sfx => ({t: c.at + 0.35, src: 'tick-core-01', v: 0.24})),
  {t: S(11) - 0.12, src: 'light-sweep-01', v: 0.22},
  ...HANG.map((h): Sfx => ({t: h.at, src: 'tick-core-01', v: 0.22})),
  {t: T.bacsi, src: 'ping-01', v: 0.18},
  {t: S(12) - 0.1, src: 'hard-pop-01', v: 0.26},
  ...CARDS.map((c): Sfx => ({t: c.at, src: 'tick-soft-01', v: 0.22})),
  {t: T.goi, src: 'hard-pop-01', v: 0.32},
  {t: S(13) - 0.12, src: 'light-sweep-01', v: 0.24},
  {t: S(13) + 1.5, src: 'pop-01', v: 0.16},
  {t: T.follow, src: 'sparkle-02', v: 0.24},
];

export const MangXoVuaOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <GiongTram t={t} />
    <Labels t={t} />
    <TheNguyenNhan t={t} frame={frame} />
    <ThanhTuoiOxy t={t} />
    <MuiTenTimNao t={t} frame={frame} />
    <TheLoiSong t={t} frame={frame} />
    <PhieuMoMau t={t} frame={frame} />
    <CanhBao t={t} frame={frame} />
    <TuKhoas t={t} frame={frame} />
    <Minh t={t} />
    <ManKet t={t} frame={frame} />
    <PhuDeKaraoke t={t} tl={timeline} />
    <Dau />
    <Flash t={t} />
    <Mix tl={timeline} sfx={sfxList()} music="pop-06" musicEnd="digital-clouds" musicEndAt={S(10)} />
  </AbsoluteFill>
);
