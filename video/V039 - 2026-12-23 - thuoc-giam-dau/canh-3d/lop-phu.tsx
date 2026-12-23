/* Lớp phủ 2D của V039 theo khuôn ngắn: từ khoá lớn gạch đỏ, phụ đề karaoke, nhãn kẻ tới hình 3D, dấu hỏi (paracetamol chưa rõ cơ chế),
   thẻ cảnh báo nhẹ (uống nhiều hơn hướng dẫn), hai hộp thuốc cùng có paracetamol, hộp thuốc "liều ghi trên hộp" (không thương hiệu, không con số),
   "Hình minh hoạ", watermark, âm thanh. Không có màn kết riêng: khung cuối trùng khung đầu để video lặp tròn. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS, P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {Mix, type Sfx} from '../../src/common/mix';
import {NhanKe, PhuDeKaraoke, TuKhoa, DO, VANG} from '../../src/common/khuon-ngan';
import {project} from './may-quay';
import {S, E, T, TU_KHOA, clamp01, timeline} from './moc';
import {HERO, tissueToWorld, V} from './giai-phau';

const XANH = '#2FC46B';

/* ---------- nhãn kẻ: chữ lấy từ script.json (labels), điểm neo 3D và vị trí ô chữ đặt ở đây ---------- */
const ANCHOR: Record<string, {p: () => THREE.Vector3; box: {x: number; y: number}}> = {
  'Dạ dày': {p: () => V(8.6, 37, 3.6), box: {x: 90, y: 520}},
  'Diện tích hấp thu lớn nhất': {p: () => V(1.2, 23.8, 0.9), box: {x: 90, y: 520}},
  'Tĩnh mạch cửa': {p: () => V(-3.5, 33.5, -1.2), box: {x: 90, y: 560}},
  Gan: {p: () => V(-10, 42.5, 3.4), box: {x: 90, y: 560}},
  'Dòng máu': {p: () => V(-2.5, 51, -3.2), box: {x: 900, y: 540}},
  'Chất làm tăng viêm và đau': {p: () => tissueToWorld(V(HERO.p.x + 0.4, HERO.p.y + 0.5, 0.9)), box: {x: 90, y: 560}},
  'Thuốc kháng viêm': {p: () => tissueToWorld(V(HERO.p.x - 0.3, HERO.p.y + 0.15, 0.62)), box: {x: 90, y: 560}},
  'Gan xử lý': {p: () => V(-9.5, 41.8, 3.2), box: {x: 90, y: 560}},
  'Thận thải ra': {p: () => V(7.2, 34, -4.0), box: {x: 900, y: 560}},
  Thận: {p: () => V(7.2, 33, -3.8), box: {x: 900, y: 560}},
};
const Labels = ({t}: {t: number}) => (
  <>
    {timeline.scenes.flatMap((s) =>
      s.labels.map((l, i) => {
        const a = ANCHOR[l.text];
        if (!a) throw new Error(`Nhãn "${l.text}" chưa có điểm neo trong lop-phu.tsx`);
        const next = s.labels[i + 1];
        const to = Math.min(l.t + 2.6, s.start + s.dur + 0.2, next ? next.t - 0.15 : Infinity);
        if (t < l.t - 0.05 || t > to) return null;
        const raw = project(t, a.p());
        // điểm neo luôn nằm trong vùng hình (không để đường kẻ chạy ra ngoài khung)
        const at = {x: Math.max(90, Math.min(1080 - SAFE.rightMargin, raw.x)), y: Math.max(SAFE.figureTop + 120, Math.min(SAFE.figureBottom, raw.y))};
        return <NhanKe key={`${s.id}-${i}`} t={t} from={l.t} to={to} text={l.text} at={at} box={a.box} />;
      }),
    )}
  </>
);

/* ---------- s9: dấu hỏi nổi quanh mô, vì khoa học chưa thống nhất cơ chế ---------- */
const QUESTION_AT = [V(-0.8, -0.3, 0.7), V(1.1, -0.8, 0.7), V(0.1, -1.9, 0.6)];
const DauHoi = ({t}: {t: number}) => {
  const from = T.chua9 - 0.15;
  const to = T.nhung + 0.1;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.35, 0.35));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a}}>
      {QUESTION_AT.map((q, i) => {
        const w = project(t, tissueToWorld(q));
        const bob = Math.sin(t * 3 + i * 2) * 10;
        const pop = clamp01((t - from - i * 0.18) / 0.3);
        const x = Math.max(110, Math.min(1080 - SAFE.rightMargin - 70, w.x));
        const y = Math.max(SAFE.figureTop + 320, Math.min(SAFE.figureBottom - 60, w.y));
        return (
          <div key={i} style={{position: 'absolute', left: x - 50, top: y - 70 + bob, width: 100, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 110 - i * 14, color: VANG, WebkitTextStroke: '8px #0B0B0F', paintOrder: 'stroke fill', transform: `scale(${0.4 + 0.6 * pop}) rotate(${(i - 1) * 12}deg)`, opacity: pop}}>
            ?
          </div>
        );
      })}
    </div>
  );
};

/* ---------- s11: thẻ cảnh báo nhẹ, không đáng sợ ---------- */
const TheLieu = ({t, frame}: {t: number; frame: number}) => {
  const items = [
    {from: T.ton - 0.5, to: T.van - 0.1, mark: '!', color: '#FFB020', text: 'Uống nhiều hơn hướng dẫn'},
    {from: T.van - 0.1, to: E(11) + 0.35, mark: '✕', color: DO, text: 'Còn đau cũng không uống thêm'},
  ];
  return (
    <>
      {items.map((x, i) => {
        if (t < x.from || t > x.to) return null;
        const a = P(t, x.from, 0.3) * (1 - P(t, x.to - 0.3, 0.3));
        const k = spring({frame: frame - Math.round(x.from * FPS), fps: FPS, config: {damping: 14, stiffness: 180}});
        return (
          <div key={i} style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 450, opacity: a, transform: `scale(${0.85 + 0.15 * k})`, transformOrigin: 'center top'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(12,14,22,0.82)', border: '3px solid rgba(255,255,255,0.2)', borderRadius: 36, padding: '16px 28px', boxShadow: '0 16px 44px rgba(0,0,0,0.45)'}}>
              <div style={{flex: 'none', width: 70, height: 70, borderRadius: 35, background: x.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 48, color: x.color === '#FFB020' ? '#14141A' : '#fff'}}>{x.mark}</div>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 46, lineHeight: 1.15, color: '#fff'}}>{x.text}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

/* ---------- hộp thuốc (không thương hiệu): thân trắng, dải màu, khung "thành phần" ---------- */
const HopThuoc = ({tieuDe, mau, thanhPhan, pop, hl}: {tieuDe: string; mau: string; thanhPhan: string; pop: number; hl: number}) => (
  <div style={{width: 420, transform: `translateY(${(1 - pop) * 60}px) scale(${0.85 + 0.15 * pop})`, opacity: clamp01(pop * 2), transformOrigin: 'center top'}}>
    <div style={{background: '#F7F8FB', borderRadius: 26, overflow: 'hidden', border: '4px solid #fff', boxShadow: '0 14px 40px rgba(0,0,0,0.45)'}}>
      <div style={{background: mau, padding: '12px 18px', fontFamily: FONT, fontWeight: 900, fontSize: 34, color: '#fff', letterSpacing: 1}}>{tieuDe}</div>
      <div style={{padding: '12px 18px 16px'}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 24, color: '#5B6472'}}>Thành phần</div>
        <div style={{display: 'inline-block', marginTop: 6, padding: '4px 14px', borderRadius: 14, fontFamily: FONT, fontWeight: 900, fontSize: 38, color: '#14141A', background: `rgba(255,212,59,${0.25 + 0.75 * hl})`, outline: hl > 0.5 ? '4px solid #FFB020' : 'none'}}>{thanhPhan}</div>
      </div>
    </div>
  </div>
);
const HaiHop = ({t, frame}: {t: number; frame: number}) => {
  const from = T.an - 0.35;
  const to = E(12) + 0.3;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.35, 0.3));
  const sp = (at: number) => spring({frame: frame - Math.round(at * FPS), fps: FPS, config: {damping: 14, stiffness: 150}});
  const dau = P(t, T.trung - 0.1, 0.35);
  return (
    <div style={{position: 'absolute', left: 50, right: SAFE.rightMargin - 30, top: 470, opacity: a}}>
      <div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 22}}>
        <HopThuoc tieuDe="THUỐC CẢM CÚM" mau="#2F7CF6" thanhPhan="paracetamol" pop={sp(T.an - 0.2)} hl={P(t, T.an, 0.3)} />
        <div style={{alignSelf: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#fff', WebkitTextStroke: '8px #0B0B0F', paintOrder: 'stroke fill', opacity: P(t, T.hai - 0.2, 0.3)}}>+</div>
        <HopThuoc tieuDe="THUỐC GIẢM ĐAU" mau="#14A58A" thanhPhan="paracetamol" pop={sp(T.hai - 0.15)} hl={P(t, T.hai + 0.4, 0.3)} />
      </div>
      <div style={{marginTop: 18, display: 'flex', justifyContent: 'center', opacity: dau, transform: `translateY(${(1 - dau) * 16}px)`}}>
        <div style={{background: '#FF8A1F', borderRadius: 999, padding: '10px 34px', fontFamily: FONT, fontWeight: 900, fontSize: 48, color: '#fff', border: '4px solid #fff', boxShadow: '0 8px 26px rgba(0,0,0,0.4)'}}>Uống trùng paracetamol</div>
      </div>
    </div>
  );
};

/* ---------- s14: hộp thuốc minh hoạ, khung "liều ghi trên hộp" được đóng dấu ✓; bác sĩ, dược sĩ; đọc kỹ nhãn ---------- */
const IcoBacSi = () => (
  <svg width={84} height={84} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={46} fill="rgba(255,255,255,0.14)" stroke="#fff" strokeWidth={4} />
    <circle cx={50} cy={34} r={13} fill="none" stroke="#fff" strokeWidth={6} />
    <path d="M24 80 Q24 56 50 56 Q76 56 76 80" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    <path d="M44 68 H56 M50 62 V74" stroke={XANH} strokeWidth={6} strokeLinecap="round" />
  </svg>
);
const IcoNhan = () => (
  <svg width={84} height={84} viewBox="0 0 100 100">
    <circle cx={42} cy={42} r={24} fill="rgba(255,255,255,0.14)" stroke="#fff" strokeWidth={7} />
    <path d="M60 60 L84 84" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    <path d="M30 36 H54 M30 46 H48" stroke={VANG} strokeWidth={5} strokeLinecap="round" />
  </svg>
);
const HopLieu = ({t, frame}: {t: number; frame: number}) => {
  const from = T.dung - 0.35;
  const to = E(14) + 0.3;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.35, 0.3));
  const k = spring({frame: frame - Math.round(from * FPS), fps: FPS, config: {damping: 15, stiffness: 150}});
  const stamp = spring({frame: frame - Math.round((T.hop - 0.15) * FPS), fps: FPS, config: {damping: 9, stiffness: 260}});
  const bs = P(t, T.bs, 0.35);
  const doc = P(t, T.doc - 0.1, 0.35);
  return (
    <div style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 470, opacity: a}}>
      <div style={{position: 'relative', width: 760, margin: '0 auto', transform: `scale(${0.85 + 0.15 * k})`, transformOrigin: 'center top'}}>
        <div style={{background: '#F7F8FB', borderRadius: 30, overflow: 'hidden', border: '4px solid #fff', boxShadow: '0 18px 50px rgba(0,0,0,0.5)'}}>
          <div style={{background: '#14A58A', padding: '14px 26px', fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#fff', letterSpacing: 2}}>THUỐC GIẢM ĐAU</div>
          <div style={{padding: '18px 26px 24px', display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{height: 14, width: '70%', background: '#D9DEE7', borderRadius: 7}} />
            <div style={{height: 14, width: '52%', background: '#D9DEE7', borderRadius: 7}} />
            <div style={{marginTop: 6, border: `6px solid ${XANH}`, borderRadius: 22, padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(47,196,107,0.1)'}}>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: '#14141A'}}>Liều dùng: theo nhãn</div>
            </div>
          </div>
        </div>
        <div style={{position: 'absolute', right: -26, top: 150, width: 130, height: 130, borderRadius: 65, background: XANH, border: '6px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 92, color: '#fff', transform: `scale(${t >= T.hop - 0.15 ? 1.7 - 0.7 * stamp : 0}) rotate(-8deg)`, opacity: clamp01(stamp * 2), boxShadow: '0 8px 24px rgba(0,0,0,0.4)'}}>✓</div>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 36, marginTop: 24}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: bs, transform: `translateY(${(1 - bs) * 18}px)`, background: 'rgba(12,14,22,0.78)', borderRadius: 999, padding: '10px 28px 10px 14px'}}>
          <IcoBacSi />
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: '#fff'}}>Bác sĩ · Dược sĩ</div>
        </div>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 16, opacity: doc, transform: `translateY(${(1 - doc) * 18}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(12,14,22,0.78)', borderRadius: 999, padding: '10px 28px 10px 14px'}}>
          <IcoNhan />
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: '#fff'}}>Đọc kỹ nhãn</div>
        </div>
      </div>
    </div>
  );
};

/* ---------- dòng phụ ---------- */
const Dau = () => (
  <div style={{position: 'absolute', top: SAFE.watermarkTop, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff', opacity: 0.55, letterSpacing: 2, textShadow: '0 2px 6px rgba(0,0,0,0.5)'}}>HIỂU ĐÚNG Y KHOA</div>
);
const Minh = () => (
  <div style={{position: 'absolute', left: 40, top: SAFE.figureBottom - 90, fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.75)', textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>Hình minh hoạ</div>
);
const MienTru = ({t}: {t: number}) => {
  const a = P(t, S(14) + 0.4, 0.4) * (1 - P(t, E(14) + 0.1, 0.3));
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 60, right: SAFE.rightMargin, top: 1290, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.85)', opacity: a, textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}>
      Thông tin tham khảo, không thay thế tư vấn của bác sĩ.
    </div>
  );
};

/* ---------- âm thanh: theo docs/video-nhac-sfx.md; một bài nền, SFX nhẹ, đoạn "tổn thương gan" chỉ có tiếng trầm ---------- */
export const sfxList = (): Sfx[] => [
  {t: T.nuot, src: 'riser-soft-01', v: 0.16},
  {t: T.uc, src: 'splash-01', v: 0.22},
  {t: T.uc + 0.12, src: 'thump-soft-01', v: 0.3},
  {t: T.thu, src: 'whoosh-02', v: 0.25},
  {t: T.daday, src: 'pop-01', v: 0.2},
  {t: T.tan + 0.2, src: 'sparkle-01', v: 0.2},
  {t: T.hoa, src: 'glitter-02', v: 0.18},
  {t: T.ruot, src: 'swoosh-core-01', v: 0.22},
  {t: T.dien, src: 'pop-03', v: 0.2},
  {t: T.tham, src: 'light-sweep-01', v: 0.2},
  {t: T.tinh, src: 'click-01', v: 0.2},
  {t: T.ghe, src: 'whoosh-02', v: 0.22},
  {t: T.gan6, src: 'thump-soft-01', v: 0.3},
  {t: T.xu, src: 'snap-fit-01', v: 0.22},
  {t: T.dong, src: 'heartbeat-soft-01', v: 0.25},
  {t: T.khap, src: 'whoosh-02', v: 0.25},
  {t: T.sung, src: 'pop-01', v: 0.2},
  {t: T.pg, src: 'pop-03', v: 0.2},
  {t: T.ibu, src: 'window-open-01', v: 0.22},
  {t: T.ibu + 0.8, src: 'tick-soft-01', v: 0.16},
  {t: T.ibu + 1.4, src: 'tick-soft-01', v: 0.16},
  {t: T.it, src: 'tick-soft-01', v: 0.16},
  {t: T.it + 0.7, src: 'tick-soft-01', v: 0.16},
  {t: T.diu, src: 'chime-soft-01', v: 0.25},
  {t: T.para, src: 'ping-01', v: 0.2},
  {t: T.chua9, src: 'click-01', v: 0.2},
  {t: T.ha, src: 'chime-02', v: 0.2},
  {t: T.don, src: 'light-sweep-01', v: 0.2},
  {t: T.gan10, src: 'snap-fit-01', v: 0.22},
  {t: T.than10, src: 'tick-core-01', v: 0.22},
  {t: T.than10 + 2.5, src: 'pop-01', v: 0.14},
  {t: T.tang, src: 'drum-subtle-01', v: 0.18},
  {t: T.ton, src: 'thump-soft-01', v: 0.28},
  {t: T.an, src: 'hard-pop-01', v: 0.25},
  {t: T.hai, src: 'pop-03', v: 0.22},
  {t: T.trung, src: 'stamp-impact-01', v: 0.3},
  {t: T.loet, src: 'thump-soft-01', v: 0.22},
  {t: T.than13, src: 'tick-core-01', v: 0.22},
  {t: T.dung, src: 'chime-soft-01', v: 0.26},
  {t: T.hop, src: 'stamp-impact-01', v: 0.24},
  {t: T.bs, src: 'pop-01', v: 0.2},
  {t: T.doc, src: 'tick-core-01', v: 0.24},
  {t: T.lan, src: 'light-sweep-01', v: 0.2},
  {t: T.follow, src: 'sparkle-02', v: 0.2},
];

export const ThuocGiamDauOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <Labels t={t} />
    <TuKhoa t={t} frame={frame} items={TU_KHOA} hold={2.2} />
    <DauHoi t={t} />
    <TheLieu t={t} frame={frame} />
    <HaiHop t={t} frame={frame} />
    <HopLieu t={t} frame={frame} />
    <Minh />
    <MienTru t={t} />
    <PhuDeKaraoke t={t} tl={timeline} />
    <Dau />
    <Mix tl={timeline} sfx={sfxList()} music="sci-fi-game" />
  </AbsoluteFill>
);
