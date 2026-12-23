/* Lớp phủ 2D của V036 theo khuôn ngắn: từ khoá lớn gạch đỏ, phụ đề karaoke, nhãn kẻ tới hình 3D, lớp lóe che chỗ cắt cảnh, vòng xoáy lúc chui vào vết đứt,
   cảnh báo "sai chỗ" (s7), chú thích lưới não (s12), thẻ huyết áp / bỏ thuốc lá (s13), lưới dấu hiệu "đi khám" và "GỌI 115" (s14), "Hình minh hoạ", watermark, âm thanh.
   Không có màn kết riêng: khung cuối trùng khung đầu (bàn tay, vết đã đóng vảy) để video lặp tròn. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS, P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {Mix, type Sfx} from '../../src/common/mix';
import {NhanKe, PhuDeKaraoke, TuKhoa, DO, VANG} from '../../src/common/khuon-ngan';
import {project} from './may-quay';
import {S, E, T, TU_KHOA, CUTS, clamp01, timeline, theGioiAt} from './moc';
import {VET, MANG_BAM, PLAQUE_TOP, radiusAt} from './mach';
import {elemPoint} from './te-bao';
import {CHAN_ANCHOR} from './nguoi';
import {timAnchor} from './tim';

/* ---------- nhãn kẻ: chữ lấy từ script.json (labels), điểm neo 3D đặt ở đây ---------- */
type Anchor = {p: (t: number) => THREE.Vector3; box: {x: number; y: number}};
const ANCHOR: Record<string, Anchor> = {
  'Mạch máu bị thương': {p: (t) => new THREE.Vector3(0.1, 0.05, -radiusAt(0, t, 'vet') + 0.05), box: {x: 90, y: 1010}},
  'Tiểu cầu': {p: (t) => elemPoint(VET, 'decoy', 1, t), box: {x: 90, y: 1010}},
  'Sợi fibrin': {p: (t) => elemPoint(VET, 'fib', 3, t), box: {x: 90, y: 1010}},
  'Hồng cầu': {p: (t) => elemPoint(VET, 'rbc', 0, t), box: {x: 90, y: 1010}},
  'Mảng bám nứt': {p: () => PLAQUE_TOP.clone().add(new THREE.Vector3(0.2, 0.05, 0.1)), box: {x: 90, y: 1010}},
  'Tĩnh mạch sâu ở chân': {p: () => CHAN_ANCHOR.clone(), box: {x: 90, y: 1010}},
  'Rung nhĩ': {p: () => timAnchor(), box: {x: 90, y: 1010}},
};
void MANG_BAM;
const Labels = ({t}: {t: number}) => (
  <>
    {timeline.scenes.flatMap((s) =>
      s.labels.map((l, i) => {
        const a = ANCHOR[l.text];
        if (!a) throw new Error(`Nhãn "${l.text}" chưa có điểm neo trong lop-phu.tsx`);
        const to = Math.min(l.t + 2.6, s.start + s.dur + 0.2);
        if (t < l.t - 0.05 || t > to) return null;
        const raw = project(t, a.p(t));
        // điểm neo luôn nằm trong vùng hình (không để đường kẻ chạy ra ngoài khung)
        const at = {x: Math.max(90, Math.min(1080 - SAFE.rightMargin, raw.x)), y: Math.max(SAFE.figureTop + 120, Math.min(SAFE.figureBottom, raw.y))};
        return <NhanKe key={`${s.id}-${i}`} t={t} from={l.t} to={to} text={l.text} at={at} box={a.box} />;
      }),
    )}
  </>
);

/* ---------- từ khoá lớn: mỗi từ có thời gian giữ riêng, tắt trước từ kế và trước khi cảnh sau vào ---------- */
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

/* ---------- lớp lóe che chỗ cắt cảnh, vòng xoáy lúc chui vào vết đứt ---------- */
/* Chỗ cắt cảnh chỉ nhấp nháy rất ngắn (±2 khung) và tối màu, để chữ phụ đề luôn đọc được; chỉ cú lóe sang bộ não là trắng */
const FLASH_COLOR: Record<number, string> = {[S(3)]: '#FF4A3C', [T.dotQuy - 0.04]: '#FFFFFF'};
const Flash = ({t}: {t: number}) => {
  let a = 0;
  let color = '#160A18';
  for (const [c] of CUTS) {
    if (c === 0) continue;
    const k = Math.max(0, 1 - Math.abs(t - c) / (c === T.dotQuy - 0.04 ? 0.1 : 0.07));
    if (k > a) {
      a = k;
      color = FLASH_COLOR[c] ?? '#160A18';
    }
  }
  if (a <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, background: color, opacity: a * 0.9}} />;
};
const Chui = ({t}: {t: number}) => {
  const a = P(t, T.chui, 1.2) * (1 - P(t, S(3) - 0.05, 0.1));
  if (a <= 0.001) return null;
  const k = P(t, T.chui, S(3) - T.chui);
  return <div style={{position: 'absolute', inset: 0, opacity: a, background: `radial-gradient(circle at 50% 46%, rgba(120,0,16,0) ${Math.round(46 - 34 * k)}%, rgba(70,0,10,${0.45 + 0.4 * k}) ${Math.round(100 - 20 * k)}%)`}} />;
};

/* ---------- biểu tượng đơn giản (SVG) ---------- */
const Ico = ({children, bg = 'rgba(255,255,255,0.12)', size = 92}: {children: React.ReactNode; bg?: string; size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flex: 'none', background: bg, borderRadius: 24}}>
    {children}
  </svg>
);
const line = {stroke: '#fff', strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
const IcoHuyetAp = () => (
  <Ico>
    <path d="M18 66 A32 32 0 1 1 82 66" {...line} />
    <path d="M50 62 L66 36" stroke={DO} strokeWidth={7} strokeLinecap="round" />
    <circle cx={50} cy={62} r={7} fill="#fff" />
    <path d="M24 80 H76" {...line} />
  </Ico>
);
const IcoCamThuoc = () => (
  <Ico>
    <rect x={12} y={56} width={52} height={16} rx={3} fill="none" stroke="#fff" strokeWidth={7} />
    <path d="M64 58 V70" stroke="#fff" strokeWidth={5} />
    <path d="M72 62 Q82 56 72 48 M80 62 Q92 54 82 42" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={50} cy={50} r={40} stroke={DO} strokeWidth={9} fill="none" />
    <path d="M22 78 L78 22" stroke={DO} strokeWidth={9} strokeLinecap="round" />
  </Ico>
);
const IcoChanSung = () => (
  <Ico bg="rgba(255,212,59,0.22)">
    <path d="M40 10 Q36 40 40 52 Q26 62 32 78 Q40 90 56 86 Q68 80 62 62 Q60 40 62 10" {...line} />
    <path d="M70 46 L86 46 M70 62 L86 62" stroke={VANG} strokeWidth={5} strokeLinecap="round" />
    <path d="M78 40 L78 68" stroke={VANG} strokeWidth={0} />
  </Ico>
);
const IcoKhoTho = () => (
  <Ico bg="rgba(255,59,48,0.25)">
    <path d="M50 14 V50 M50 50 Q34 56 26 78 Q22 90 36 88 Q50 84 50 62 M50 50 Q66 56 74 78 Q78 90 64 88 Q50 84 50 62" {...line} />
    <path d="M12 38 q6 -6 12 0 t12 0" stroke={VANG} strokeWidth={4} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoDauNguc = () => (
  <Ico bg="rgba(255,59,48,0.25)">
    <path d="M50 84 C20 62 14 40 28 28 C38 20 48 26 50 34 C52 26 62 20 72 28 C86 40 80 62 50 84 Z" {...line} />
    <path d="M54 30 L44 50 L56 52 L46 70" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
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

/* ---------- s7: cảnh báo "sai chỗ" ---------- */
const CanhBaoTamGiac = ({t, frame}: {t: number; frame: number}) => {
  const from = T.trong7 - 0.1;
  const to = E(7) + 0.4;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.2) * (1 - P(t, to - 0.3, 0.3));
  const s = spring({frame: frame - Math.round(from * FPS), fps: FPS, config: {damping: 10, stiffness: 200}});
  const pulse = 1 + 0.07 * Math.sin(t * 9);
  return (
    <div style={{position: 'absolute', left: 90, top: 470, opacity: a, transform: `scale(${(0.5 + 0.5 * s) * pulse})`, transformOrigin: 'left top'}}>
      <svg width={150} height={134} viewBox="0 0 150 134">
        <path d="M75 8 L142 124 H8 Z" fill={DO} stroke="#fff" strokeWidth={8} strokeLinejoin="round" />
        <rect x={69} y={44} width={12} height={46} rx={6} fill="#fff" />
        <circle cx={75} cy={105} r={7.5} fill="#fff" />
      </svg>
    </div>
  );
};

/* ---------- s12: chú thích lưới não ---------- */
const ChuThichNao = ({t}: {t: number}) => {
  const a = P(t, T.gan + 0.9, 0.4) * (1 - P(t, E(12) + 0.2, 0.35));
  if (a <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: 70, right: SAFE.rightMargin - 30, top: 1090, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(12,14,22,0.82)', border: '3px solid rgba(255,255,255,0.18)', borderRadius: 999, padding: '12px 30px'}}>
        <div style={{width: 34, height: 34, borderRadius: 17, background: DO, boxShadow: '0 0 16px rgba(255,59,48,0.8)'}} />
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#fff'}}>Mạch máu bị tắc</div>
      </div>
    </div>
  );
};

/* ---------- s13: huyết áp, thuốc lá ---------- */
const PhongNgua = ({t, frame}: {t: number; frame: number}) => {
  const items = [
    {at: T.huyet, icon: <IcoHuyetAp />, text: 'Huyết áp ổn'},
    {at: T.bo, icon: <IcoCamThuoc />, text: 'Bỏ thuốc lá'},
  ];
  const a = 1 - P(t, E(13) + 0.05, 0.3);
  if (t < T.huyet - 0.1 || a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: SAFE.rightMargin - 30, top: 340, display: 'flex', gap: 14, opacity: a}}>
      {items.map((x, i) => {
        const k = spring({frame: frame - Math.round(x.at * FPS), fps: FPS, config: {damping: 13, stiffness: 190}});
        return (
          <div key={i} style={{flex: 1, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(12,14,22,0.8)', border: '3px solid rgba(255,255,255,0.2)', borderRadius: 28, padding: '10px 18px 10px 12px', opacity: t >= x.at - 0.05 ? 1 : 0, transform: `scale(${0.7 + 0.3 * k})`}}>
            {x.icon}
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 38, lineHeight: 1.1, color: '#fff'}}>{x.text}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- s14: một bên chân sưng đau = đi khám; kèm khó thở, đau ngực, méo miệng, yếu tay, nói khó = GỌI 115 ---------- */
const CARDS = [
  {at: T.kho, text: 'Khó thở', icon: <IcoKhoTho />},
  {at: T.dau, text: 'Đau ngực', icon: <IcoDauNguc />},
  {at: T.meo, text: 'Méo miệng', icon: <IcoMeoMieng />},
  {at: T.yeu, text: 'Yếu tay', icon: <IcoYeuTay />},
  {at: T.noi, text: 'Nói khó', icon: <IcoNoiKho />},
];
const CanhBao = ({t, frame}: {t: number; frame: number}) => {
  const from = S(14) - 0.05;
  const to = S(15) - 0.05;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  const spr = (at: number, d = 13, st = 190) => spring({frame: frame - Math.round(at * FPS), fps: FPS, config: {damping: d, stiffness: st}});
  const leg = spr(T.chan - 0.1);
  const kham = spr(T.kham - 0.05, 11, 200);
  const kem = P(t, T.kem - 0.1, 0.3);
  const call = spr(T.goi);
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,18,0.0) 0%, rgba(6,8,18,0.6) 20%, rgba(6,8,18,0.6) 80%, rgba(6,8,18,0) 100%)'}} />
      {/* một bên chân sưng đau → đi khám */}
      <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 410, display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(255,212,59,0.14)', border: '3px solid rgba(255,212,59,0.65)', borderRadius: 28, padding: '12px 18px', opacity: t >= T.chan - 0.1 ? 1 : 0, transform: `scale(${0.7 + 0.3 * leg})`}}>
        <IcoChanSung />
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: '#fff', flex: 1}}>Một bên chân sưng đau</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#14141A', background: VANG, borderRadius: 999, padding: '8px 24px', whiteSpace: 'nowrap', opacity: clamp01(kham * 2), transform: `scale(${0.6 + 0.4 * kham})`}}>ĐI KHÁM</div>
      </div>
      {/* kèm các dấu hiệu nặng → gọi 115 */}
      <div style={{position: 'absolute', left: 60, top: 560, fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: '#FF9F96', opacity: kem}}>KÈM THEO</div>
      <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 608, display: 'flex', flexWrap: 'wrap', gap: 12}}>
        {CARDS.map((c, i) => {
          const k = spr(c.at);
          return (
            <div key={i} style={{width: i === 4 ? '100%' : 'calc(50% - 6px)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(255,59,48,0.14)', border: '3px solid rgba(255,59,48,0.55)', borderRadius: 26, padding: '8px 16px', opacity: t >= c.at - 0.05 ? 1 : 0, transform: `scale(${0.7 + 0.3 * k})`}}>
              {c.icon}
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: '#fff'}}>{c.text}</div>
            </div>
          );
        })}
      </div>
      {t >= T.goi - 0.05 && (
        <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 1005, transform: `scale(${0.75 + 0.25 * call})`, transformOrigin: 'center top', opacity: clamp01(call * 2)}}>
          <div style={{background: DO, borderRadius: 36, padding: '16px 28px 18px', boxShadow: `0 0 ${30 + 40 * pulse}px rgba(255,59,48,${0.45 + 0.3 * pulse})`, display: 'flex', alignItems: 'center', gap: 22, border: '4px solid #fff'}}>
            <IcoDienThoai />
            <div>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 92, lineHeight: 1, color: '#fff', letterSpacing: 2}}>GỌI 115</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- dòng phụ ---------- */
/** Watermark trắng (nền tối), giữ suốt video vì không có màn kết */
const Dau = () => (
  <div style={{position: 'absolute', top: SAFE.watermarkTop, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff', opacity: 0.55, letterSpacing: 2, textShadow: '0 2px 6px rgba(0,0,0,0.5)'}}>HIỂU ĐÚNG Y KHOA</div>
);
const Minh = () => (
  <div style={{position: 'absolute', left: 40, top: SAFE.figureBottom - 90, fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.75)', textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>Hình minh hoạ</div>
);
const MienTru = ({t}: {t: number}) => {
  const a = P(t, S(13) + 0.4, 0.4) * (1 - P(t, E(13) + 0.1, 0.3));
  if (a <= 0 || t > E(13) + 0.5) return null;
  return (
    <div style={{position: 'absolute', left: 60, right: SAFE.rightMargin, top: 1100, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.85)', opacity: a, textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}>
      Thông tin tham khảo, không thay thế tư vấn của bác sĩ.
    </div>
  );
};

/* ---------- âm thanh: theo docs/video-nhac-sfx.md; một bài nhạc nền (late-night-radio, CC BY: ghi công ở caption), SFX nhẹ ---------- */
const GHEP = [T.bam, T.bam + 0.5, T.ket, T.ket + 0.45, T.nut - 0.15, T.nut + 0.2];
export const sfxList = (): Sfx[] => [
  {t: T.cuc1, src: 'pop-01', v: 0.2},
  {t: T.dotQuy, src: 'thump-soft-01', v: 0.35},
  {t: S(2) - 0.14, src: 'swoosh-core-01', v: 0.3},
  {t: T.chui, src: 'whoosh-02', v: 0.25},
  {t: S(3) - 0.1, src: 'light-sweep-01', v: 0.22},
  {t: T.mach3, src: 'pop-01', v: 0.2},
  {t: T.co, src: 'click-01', v: 0.22},
  {t: T.tieu, src: 'pop-03', v: 0.25},
  {t: T.doi, src: 'window-open-01', v: 0.2},
  ...GHEP.map((t, i): Sfx => ({t, src: i % 2 ? 'pop-01' : 'snap-fit-01', v: i % 2 ? 0.14 : 0.2})),
  {t: T.fibrin, src: 'pop-01', v: 0.2},
  {t: T.luoi, src: 'light-sweep-01', v: 0.2},
  {t: T.hong, src: 'pop-03', v: 0.2},
  {t: T.the, src: 'chime-soft-01', v: 0.3},
  {t: T.tan, src: 'glass-clink-01', v: 0.2},
  {t: T.trong7, src: 'stamp-impact-01', v: 0.3},
  {t: T.nut8, src: 'crack-soft-01', v: 0.3},
  {t: T.tieu8, src: 'whoosh-02', v: 0.2},
  {t: T.cuc8, src: 'pop-03', v: 0.25},
  {t: S(9) - 0.05, src: 'whoosh-02', v: 0.2},
  {t: T.mau9 - 0.08, src: 'swoosh-core-01', v: 0.28},
  {t: T.tinh, src: 'pop-01', v: 0.2},
  {t: T.cham, src: 'heartbeat-slow-01', v: 0.25},
  {t: T.dong9, src: 'thump-soft-01', v: 0.3},
  {t: S(10), src: 'heartbeat-soft-01', v: 0.3},
  {t: T.tim, src: 'pop-01', v: 0.2},
  {t: T.tao, src: 'pop-03', v: 0.25},
  {t: T.vo, src: 'crack-soft-01', v: 0.35},
  {t: T.vo + 0.1, src: 'splash-01', v: 0.14},
  {t: T.troi, src: 'whoosh-02', v: 0.25},
  {t: T.phoi - 0.52, src: 'swoosh-core-01', v: 0.25},
  {t: T.phoi, src: 'thump-soft-01', v: 0.3},
  {t: T.dong11, src: 'thump-soft-01', v: 0.3},
  {t: T.nao, src: 'thump-soft-01', v: 0.35},
  ...Array.from({length: 9}, (_, i): Sfx => ({t: T.gan + 0.02 + i * 0.105, src: 'tick-soft-01', v: 0.16})),
  {t: T.dung, src: 'whoosh-02', v: 0.15},
  {t: T.di, src: 'tick-core-01', v: 0.2},
  {t: T.co13, src: 'tick-core-01', v: 0.2},
  {t: T.huyet, src: 'pop-01', v: 0.22},
  {t: T.bo, src: 'pop-01', v: 0.22},
  {t: T.chan, src: 'pop-01', v: 0.22},
  {t: T.kham, src: 'chime-soft-01', v: 0.22},
  {t: T.kem, src: 'tick-core-01', v: 0.22},
  ...[T.kho, T.dau, T.meo, T.yeu, T.noi].map((t): Sfx => ({t, src: 'tick-soft-01', v: 0.28})),
  {t: T.goi, src: 'hard-pop-01', v: 0.32},
  {t: T.n115, src: 'ping-01', v: 0.18},
  {t: T.hung, src: 'sparkle-02', v: 0.24},
  {t: T.follow, src: 'light-sweep-01', v: 0.18},
];

export const CucMauDongOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <Chui t={t} />
    <Labels t={t} />
    <CanhBaoTamGiac t={t} frame={frame} />
    <ChuThichNao t={t} />
    <PhongNgua t={t} frame={frame} />
    <CanhBao t={t} frame={frame} />
    <TuKhoas t={t} frame={frame} />
    {(t < S(14) || t >= S(15)) && <Minh />}
    <MienTru t={t} />
    <PhuDeKaraoke t={t} tl={timeline} />
    <Dau />
    <Flash t={t} />
    <Mix tl={timeline} sfx={sfxList()} music="late-night-radio" />
  </AbsoluteFill>
);
void theGioiAt;
