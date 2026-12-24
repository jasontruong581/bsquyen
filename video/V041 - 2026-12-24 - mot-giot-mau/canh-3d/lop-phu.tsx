/* Lớp phủ 2D của V041 theo khuôn ngắn: từ khoá lớn gạch đỏ, phụ đề karaoke, nhãn kẻ tới hình 3D, lớp lóe che chỗ cắt cảnh, thanh "~120 NGÀY" (s4),
   hàng chấm "1 : 600-700" (s5), vòng đếm "~1 TUẦN" quanh tiểu cầu (s7), tên từng thành phần huyết tương (s8), ba lớp 55 · 44 · 1 (s9),
   tờ phiếu công thức máu rồi các dấu hiệu nên đi khám (s10), màn kết thương hiệu và Follow (2,4 giây cuối), "Hình minh hoạ", watermark, âm thanh. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS, P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {Mix, type Sfx} from '../../src/common/mix';
import {NhanKe, PhuDeKaraoke, TuKhoa, VienTheoDoi, VANG} from '../../src/common/khuon-ngan';
import {project} from './may-quay';
import {S, E, T, T_TUY, TU_KHOA, CUTS, clamp01, timeline, TOTAL} from './moc';
import {hero, wbcPos} from './gioi-mach';
import {MAU_NHOM, moundCenter, ongAnchor, rachHero, soSanhTieuCau, tuyAnchor} from './gioi-khac';

/* ---------- nhãn kẻ: chữ lấy từ script.json (labels), điểm neo 3D đặt ở đây ---------- */
type Anchor = {p: (t: number) => THREE.Vector3; box: {x: number; y: number}};
const heroLocal = (t: number, x: number, y: number, z: number) => {
  const h = hero(t);
  return new THREE.Vector3(x * 1.55, y * 1.55, z * 1.55).applyQuaternion(h.q).add(h.p);
};
const ANCHOR: Record<string, Anchor> = {
  'Hồng cầu': {p: (t) => heroLocal(t, 0.98, 0, 0.05), box: {x: 90, y: 1030}},
  Hemoglobin: {p: (t) => heroLocal(t, 0.25, 0.05, 0.3), box: {x: 90, y: 940}},
  Oxy: {p: (t) => heroLocal(t, -0.45, 0.3, 0.4), box: {x: 90, y: 1030}},
  'Tủy xương': {p: () => tuyAnchor().add(new THREE.Vector3(0, 2, 2)), box: {x: 90, y: 1030}},
  'Bạch cầu': {p: (t) => wbcPos(t), box: {x: 90, y: 1030}},
  'Tiểu cầu': {p: (t) => rachHero(t), box: {x: 90, y: 1030}},
  'Nút cầm máu': {p: () => moundCenter().add(new THREE.Vector3(0, 1.6, 0)), box: {x: 90, y: 1030}},
  'Huyết tương': {p: () => new THREE.Vector3(1.5, 1, 0), box: {x: 90, y: 1030}},
};
const Labels = ({t}: {t: number}) => (
  <>
    {timeline.scenes.flatMap((s) =>
      s.labels.map((l, i) => {
        const a = ANCHOR[l.text];
        if (!a) throw new Error(`Nhãn "${l.text}" chưa có điểm neo trong lop-phu.tsx`);
        const to = Math.min(l.t + 2.6, s.start + s.dur + 0.2);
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

/* ---------- khối nhỏ dùng chung ---------- */
const Pill = ({children, bg = 'rgba(12,14,22,0.82)', color = '#fff', border = 'rgba(255,255,255,0.22)', size = 44}: {children: React.ReactNode; bg?: string; color?: string; border?: string; size?: number}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, background: bg, border: `3px solid ${border}`, borderRadius: 999, padding: '8px 28px', fontFamily: FONT, fontWeight: 900, fontSize: size, color, whiteSpace: 'nowrap', boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>{children}</div>
);

/* ---------- s4: thanh "~120 ngày" ---------- */
const ThanhNgay = ({t}: {t: number}) => {
  const from = T.moi4 - 0.2;
  const to = Math.min(T_TUY + 0.3, E(4));
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  const k = P(t, T.moi4, T.tram + 1.2 - T.moi4);
  return (
    <div style={{position: 'absolute', left: 70, width: 1080 - 70 - SAFE.rightMargin, top: 455, opacity: a}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,0.7)', marginBottom: 8}}>
        <span>Mới sinh</span>
        <span>Ngày {Math.max(1, Math.round(120 * k))}</span>
      </div>
      <div style={{height: 26, borderRadius: 13, background: 'rgba(255,255,255,0.22)', overflow: 'hidden', border: '3px solid rgba(255,255,255,0.5)'}}>
        <div style={{width: `${k * 100}%`, height: '100%', background: 'linear-gradient(90deg, #E0303F, #7A5A58)'}} />
      </div>
    </div>
  );
};

/* ---------- s5: 1 bạch cầu trong 600-700 hồng cầu ---------- */
const HangCham = ({t, frame}: {t: number; frame: number}) => {
  const from = T.sau - 0.1;
  const to = E(5) - 0.1;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  const n = 20;
  const sp = spring({frame: frame - Math.round(T.sau * FPS), fps: FPS, config: {damping: 14, stiffness: 160}});
  return (
    <div style={{position: 'absolute', left: 70, width: 1080 - 70 - SAFE.rightMargin, top: 470, opacity: a, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', transform: `scale(${0.8 + 0.2 * sp})`}}>
      {Array.from({length: n}, (_, i) => (
        <div key={i} style={{width: i === n - 1 ? 46 : 36, height: i === n - 1 ? 46 : 36, borderRadius: 30, background: i === n - 1 ? '#CDB8F0' : '#D8283C', border: i === n - 1 ? '5px solid #fff' : '3px solid rgba(255,255,255,0.35)', opacity: t >= T.sau + 0.03 * i ? 1 : 0.15, boxShadow: i === n - 1 ? '0 0 20px #CDB8F0' : 'none'}} />
      ))}
    </div>
  );
};

/* ---------- s7: vòng đếm "~1 tuần" quanh tiểu cầu ---------- */
const VongTuan = ({t}: {t: number}) => {
  const from = T.tuan - 0.15;
  const to = E(7) + 0.1;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.25) * (1 - P(t, to - 0.25, 0.25));
  const raw = project(t, soSanhTieuCau());
  const k = P(t, T.tuan, 1.5);
  const R = 118;
  const C = 2 * Math.PI * R;
  return (
    <div style={{position: 'absolute', left: raw.x - 150, top: raw.y - 150, width: 300, height: 300, opacity: a}}>
      <svg width={300} height={300} viewBox="0 0 300 300">
        <circle cx={150} cy={150} r={R} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={14} />
        <circle cx={150} cy={150} r={R} fill="none" stroke={VANG} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${C * k} ${C}`} transform="rotate(-90 150 150)" />
        {Array.from({length: 7}, (_, i) => {
          const an = (i / 7) * 2 * Math.PI - Math.PI / 2;
          return <circle key={i} cx={150 + (R + 26) * Math.cos(an)} cy={150 + (R + 26) * Math.sin(an)} r={7} fill={k * 7 > i + 0.5 ? VANG : 'rgba(255,255,255,0.5)'} />;
        })}
      </svg>
    </div>
  );
};

/* ---------- s8: tên từng thành phần huyết tương ---------- */
const THANH_PHAN = [
  {t: T.nuoc, k: 'nuoc', text: 'Nước'},
  {t: T.muoi, k: 'muoi', text: 'Muối'},
  {t: T.duong, k: 'duong', text: 'Đường'},
  {t: T.mo, k: 'mo', text: 'Mỡ'},
  {t: T.protein, k: 'protein', text: 'Protein'},
  {t: T.kt, k: 'kt', text: 'Kháng thể'},
  {t: T.thai, k: 'thai', text: 'Chất thải'},
];
const ThanhPhan = ({t, frame}: {t: number; frame: number}) => {
  const i = THANH_PHAN.reduce((acc, x, j) => (t >= x.t - 0.05 ? j : acc), -1);
  if (i < 0 || t > E(8) + 0.1) return null;
  const x = THANH_PHAN[i];
  const s = spring({frame: frame - Math.round(x.t * FPS), fps: FPS, config: {damping: 12, stiffness: 200}});
  const out = P(t, E(8) - 0.15, 0.25);
  return (
    <div style={{position: 'absolute', left: 60, width: 1080 - 60 - SAFE.rightMargin, top: 440, display: 'flex', justifyContent: 'center', opacity: 1 - out, transform: `scale(${0.7 + 0.3 * s})`}}>
      <Pill>
        <span style={{width: 34, height: 34, borderRadius: 17, background: MAU_NHOM[x.k], boxShadow: `0 0 16px ${MAU_NHOM[x.k]}`}} />
        {x.text}
      </Pill>
    </div>
  );
};

/* ---------- s9: ba lớp 55 · 44 · 1 ---------- */
const LopTyLe = ({t}: {t: number}) => {
  const lop = [
    {from: T.p55 - 0.05, to: T.p44 - 0.1, text: 'Huyết tương · 55%', at: ongAnchor.huyetTuong(), box: {x: 70, y: 540}},
    {from: T.p44 - 0.05, to: T.p1 - 0.1, text: 'Hồng cầu · 44%', at: ongAnchor.hong(), box: {x: 70, y: 980}},
    {from: T.p1 - 0.05, to: E(9) + 0.2, text: 'Bạch cầu + tiểu cầu · 1%', at: ongAnchor.tray(), box: {x: 70, y: 760}},
  ];
  return (
    <>
      {lop.map((l, i) => {
        if (t < l.from || t > l.to) return null;
        const raw = project(t, l.at);
        const at = {x: Math.max(90, Math.min(1080 - SAFE.rightMargin, raw.x)), y: Math.max(SAFE.figureTop + 100, Math.min(SAFE.figureBottom, raw.y))};
        return <NhanKe key={i} t={t} from={l.from} to={l.to} text={l.text} at={at} box={l.box} />;
      })}
    </>
  );
};

/* ---------- biểu tượng đơn giản (SVG) ---------- */
const line = {stroke: '#fff', strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
const Ico = ({children, bg = 'rgba(255,255,255,0.12)', size = 92}: {children: React.ReactNode; bg?: string; size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flex: 'none', background: bg, borderRadius: 24}}>
    {children}
  </svg>
);
const IcoMet = () => (
  <Ico bg="rgba(255,212,59,0.22)">
    <rect x={14} y={34} width={64} height={32} rx={7} {...line} />
    <path d="M78 44 H88 V56 H78" {...line} />
    <rect x={20} y={40} width={12} height={20} rx={3} fill={VANG} />
  </Ico>
);
const IcoDa = () => (
  <Ico bg="rgba(255,212,59,0.22)">
    <path d="M50 12 C50 12 22 46 22 62 A28 28 0 0 0 78 62 C78 46 50 12 50 12 Z" {...line} />
    <path d="M38 64 q4 10 14 10" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoChong = () => (
  <Ico bg="rgba(255,212,59,0.22)">
    <path d="M50 50 m0 -6 a6 6 0 1 1 -6 6 a14 14 0 1 1 14 14 a24 24 0 1 1 -24 -24" {...line} />
  </Ico>
);

/* ---------- s10: tờ phiếu công thức máu rồi các dấu hiệu nên đi khám ---------- */
const HANG = [
  {text: 'Hồng cầu', at: T.bacsi + 1.0, mau: '#D8283C'},
  {text: 'Bạch cầu', at: T.bacsi + 1.8, mau: '#CDB8F0'},
  {text: 'Tiểu cầu', at: T.bacsi + 2.6, mau: '#F0D9F4'},
];
const Tick = ({k, color = '#1FA85A'}: {k: number; color?: string}) => (
  <svg width={64} height={64} viewBox="0 0 64 64" style={{flex: 'none'}}>
    <circle cx={32} cy={32} r={27} fill={color} opacity={clamp01(k * 2)} transform={`scale(${0.6 + 0.4 * k})`} style={{transformOrigin: '32px 32px'}} />
    <path d="M18 33 L28 43 L46 22" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - clamp01((k - 0.3) / 0.7))} />
  </svg>
);
const PhieuXetNghiem = ({t, frame}: {t: number; frame: number}) => {
  const from = S(10) + 0.2;
  const to = T.con - 0.15;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.4) * (1 - P(t, to - 0.3, 0.3));
  const slide = 1 - P(t, from, 0.5);
  const spr = (at: number) => spring({frame: frame - Math.round(at * FPS), fps: FPS, config: {damping: 13, stiffness: 190}});
  const lech = spr(T.ket + 0.9);
  const hoiK = spr(T.hoi - 0.05);
  const W = 1080 - 110 - SAFE.rightMargin;
  return (
    <div style={{position: 'absolute', left: 55, top: 440, width: W, opacity: a, transform: `translateY(${slide * 70}px) perspective(1400px) rotateX(5deg) rotateY(-6deg) rotateZ(-1.2deg)`, transformOrigin: 'center'}}>
      <div style={{background: 'rgba(250,251,255,0.96)', borderRadius: 26, padding: '18px 26px 20px', boxShadow: '0 22px 50px rgba(0,0,0,0.45)', border: '4px solid #fff'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#14141A', borderBottom: '4px solid #14141A22', paddingBottom: 8, marginBottom: 6}}>CÔNG THỨC MÁU</div>
        {HANG.map((h, i) => {
          const k = spr(h.at);
          const isLech = i === 1;
          const amber = isLech && t >= T.ket + 0.9;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '8px 0', borderBottom: i < 2 ? '3px solid #14141A14' : 'none', background: amber ? `rgba(255,190,40,${0.22 * clamp01(lech * 1.5)})` : 'transparent', borderRadius: 12}}>
              <div style={{width: 34, height: 34, borderRadius: 17, background: h.mau, border: '3px solid #14141A33', flex: 'none'}} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#14141A', flex: 1}}>{h.text}</div>
              {t >= h.at - 0.05 && !amber && <Tick k={k} />}
              {amber && (
                <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: '#14141A', background: VANG, borderRadius: 999, width: 64, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * lech})`}}>?</div>
              )}
            </div>
          );
        })}
      </div>
      {t >= T.hoi - 0.05 && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: -86, display: 'flex', justifyContent: 'center', opacity: clamp01(hoiK * 2), transform: `scale(${0.7 + 0.3 * hoiK})`}}>
          <Pill bg="#fff" color="#14141A" border={VANG}>Lệch chưa chắc là bệnh · hỏi bác sĩ</Pill>
        </div>
      )}
    </div>
  );
};
const DauHieu = ({t, frame}: {t: number; frame: number}) => {
  const from = T.con - 0.1;
  const to = S(11) - 0.05;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  const spr = (at: number, d = 13, st = 190) => spring({frame: frame - Math.round(at * FPS), fps: FPS, config: {damping: d, stiffness: st}});
  const cards = [
    {at: T.met, text: 'Mệt kéo dài', icon: <IcoMet />},
    {at: T.da, text: 'Da xanh xao', icon: <IcoDa />},
    {at: T.chong, text: 'Chóng mặt', icon: <IcoChong />},
  ];
  const kham = spr(T.di - 0.05, 11, 200);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a}}>
      <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 430, display: 'flex', flexDirection: 'column', gap: 14}}>
        {cards.map((c, i) => {
          const k = spr(c.at);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(12,14,22,0.82)', border: '3px solid rgba(255,212,59,0.6)', borderRadius: 28, padding: '10px 20px 10px 12px', opacity: t >= c.at - 0.05 ? 1 : 0, transform: `scale(${0.7 + 0.3 * k})`}}>
              {c.icon}
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 46, color: '#fff'}}>{c.text}</div>
            </div>
          );
        })}
      </div>
      {t >= T.di - 0.05 && (
        <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 840, display: 'flex', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * kham})`, opacity: clamp01(kham * 2)}}>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#14141A', background: VANG, borderRadius: 999, padding: '12px 48px', border: '4px solid #fff', boxShadow: '0 0 40px rgba(255,212,59,0.5)'}}>NÊN ĐI KHÁM</div>
        </div>
      )}
    </div>
  );
};

/* ---------- màn kết: thương hiệu và Follow ---------- */
const ManKet = ({t, frame}: {t: number; frame: number}) => {
  const from = E(11) + 0.05;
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

/* ---------- dòng phụ ---------- */
const Dau = () => (
  <div style={{position: 'absolute', top: SAFE.watermarkTop, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff', opacity: 0.55, letterSpacing: 2, textShadow: '0 2px 6px rgba(0,0,0,0.5)'}}>HIỂU ĐÚNG Y KHOA</div>
);
const Minh = ({t}: {t: number}) => {
  if (t >= E(11) + 0.05) return null;
  return (
    <div style={{position: 'absolute', left: 40, top: SAFE.figureBottom - 90, fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.75)', textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>Hình minh hoạ</div>
  );
};

/* ---------- âm thanh: theo docs/video-nhac-sfx.md; nhạc nền hazy-after-hours rồi just-keep-walking, SFX nhẹ ---------- */
export const sfxList = (): Sfx[] => [
  {t: 0.55, src: 'whoosh-02', v: 0.22},
  {t: 1.42, src: 'thump-soft-01', v: 0.3},
  {t: T.gSau + 0.4, src: 'swoosh-core-01', v: 0.28},
  {t: T.bon, src: 'pop-03', v: 0.22},
  {t: S(2) - 0.14, src: 'swoosh-core-01', v: 0.3},
  {t: T.chui, src: 'whoosh-02', v: 0.25},
  {t: S(3) - 0.1, src: 'light-sweep-01', v: 0.22},
  {t: T.dia, src: 'pop-01', v: 0.2},
  {t: T.hemo, src: 'chime-soft-01', v: 0.2},
  {t: T.oxy, src: 'pop-03', v: 0.22},
  {t: T.nuoi, src: 'pop-01', v: 0.2},
  {t: S(4), src: 'swoosh-core-01', v: 0.22},
  {t: T.tram, src: 'tick-core-01', v: 0.22},
  {t: T_TUY + 0.1, src: 'whoosh-02', v: 0.22},
  {t: T.mm, src: 'pop-01', v: 0.2},
  {t: S(5), src: 'light-sweep-01', v: 0.22},
  {t: T.bach, src: 'pop-03', v: 0.2},
  {t: T.sau, src: 'tick-core-01', v: 0.2},
  {t: T.bach2 - 1.0, src: 'click-01', v: 0.22},
  {t: T.loai5 - 0.2, src: 'snap-fit-01', v: 0.24},
  {t: S(6) - 0.14, src: 'swoosh-core-01', v: 0.28},
  {t: T.tieu, src: 'pop-03', v: 0.22},
  {t: T.khi, src: 'click-01', v: 0.2},
  {t: T.bam, src: 'snap-fit-01', v: 0.22},
  {t: T.nut, src: 'stamp-impact-01', v: 0.3},
  {t: S(7) - 0.14, src: 'whoosh-02', v: 0.22},
  ...Array.from({length: 20}, (_, i): Sfx => ({t: T.hai - 0.05 + 0.075 * i, src: 'tick-soft-01', v: 0.12})),
  {t: T.tieu7, src: 'pop-03', v: 0.25},
  {t: T.tuan, src: 'chime-soft-01', v: 0.22},
  {t: S(8) - 0.14, src: 'swoosh-core-01', v: 0.26},
  ...THANH_PHAN.map((x): Sfx => ({t: x.t, src: 'pop-01', v: 0.16})),
  {t: S(9) - 0.14, src: 'whoosh-02', v: 0.22},
  {t: S(9) + 0.5, src: 'light-sweep-01', v: 0.16},
  {t: T.p55, src: 'pop-03', v: 0.25},
  {t: T.p44, src: 'pop-03', v: 0.25},
  {t: T.p1, src: 'pop-03', v: 0.28},
  {t: S(10) - 0.12, src: 'window-open-01', v: 0.22},
  ...HANG.map((h): Sfx => ({t: h.at, src: 'tick-core-01', v: 0.24})),
  {t: T.ket + 0.9, src: 'ping-01', v: 0.18},
  {t: T.met, src: 'tick-soft-01', v: 0.24},
  {t: T.da, src: 'tick-soft-01', v: 0.24},
  {t: T.chong, src: 'tick-soft-01', v: 0.24},
  {t: T.di, src: 'hard-pop-01', v: 0.3},
  {t: S(11) - 0.12, src: 'light-sweep-01', v: 0.24},
  {t: S(11) + 0.6, src: 'pop-01', v: 0.16},
  {t: S(11) + 1.5, src: 'pop-03', v: 0.16},
  {t: S(11) + 2.5, src: 'chime-soft-01', v: 0.24},
  {t: T.follow, src: 'sparkle-02', v: 0.24},
];

export const MotGiotMauOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <Labels t={t} />
    <ThanhNgay t={t} />
    <HangCham t={t} frame={frame} />
    <VongTuan t={t} />
    <ThanhPhan t={t} frame={frame} />
    <LopTyLe t={t} />
    <PhieuXetNghiem t={t} frame={frame} />
    <DauHieu t={t} frame={frame} />
    <TuKhoas t={t} frame={frame} />
    <Minh t={t} />
    <ManKet t={t} frame={frame} />
    <PhuDeKaraoke t={t} tl={timeline} />
    <Dau />
    <Flash t={t} />
    <Mix tl={timeline} sfx={sfxList()} music="hazy-after-hours" musicEnd="just-keep-walking" musicEndAt={S(10)} />
  </AbsoluteFill>
);
