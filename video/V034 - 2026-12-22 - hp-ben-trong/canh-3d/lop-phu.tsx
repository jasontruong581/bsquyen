/* Lớp phủ 2D của V034 theo khuôn ngắn: từ khoá lớn gạch đỏ, phụ đề karaoke, nhãn kẻ tới hình 3D, hiệu ứng tua lại,
   viên "Theo dõi", thẻ hiểu lầm (thẻ 1), thẻ "khi nào đi khám" (thẻ 2), dòng nguồn cho số liệu, "Hình minh hoạ", watermark, âm thanh.
   Không có màn kết riêng: khung cuối trùng khung đầu để video lặp tròn. */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS, P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {Mix, type Sfx} from '../../src/common/mix';
import {NhanKe, PhuDeKaraoke, TheHieuLam, TuKhoa, TuaLai, VienTheoDoi, DO} from '../../src/common/khuon-ngan';
import {cameraAt, project} from './may-quay';
import {S, E, T, TU_KHOA, clamp01, timeline} from './moc';
import {heroAt} from './nhan-vat';

/* ---------- nhãn kẻ: chữ lấy từ script.json (labels), điểm neo 3D đặt ở đây ---------- */
const ANCHOR: Record<string, {p: (t: number) => THREE.Vector3; box: {x: number; y: number}}> = {
  'Axit dạ dày': {p: (t) => heroAt(t).pos.clone().add(new THREE.Vector3(-2.5, 2.2, 1.5)), box: {x: 110, y: 470}},
  // điểm trên thành ống, phía trái màn hình, thấp hơn HP một đoạn
  'Thực quản': {p: (t) => new THREE.Vector3(0, heroAt(t).pos.y - 5, 0).addScaledVector(new THREE.Vector3(1, 0, 0).applyQuaternion(cameraAt(t).quat).setY(0).normalize(), -6.6), box: {x: 110, y: 470}},
  'Lớp nhầy': {p: () => new THREE.Vector3(-3.5, 5, 2.5), box: {x: 100, y: 1000}},
  'Tế bào lót': {p: () => new THREE.Vector3(2.4, 0.1, 2.2), box: {x: 900, y: 1010}},
};
const Labels = ({t}: {t: number}) => (
  <>
    {timeline.scenes.flatMap((s) =>
      s.labels.map((l, i) => {
        const a = ANCHOR[l.text];
        if (!a) throw new Error(`Nhãn "${l.text}" chưa có điểm neo trong lop-phu.tsx`);
        const to = Math.min(l.t + 2.4, s.start + s.dur + 0.2);
        if (t < l.t - 0.05 || t > to) return null;
        const raw = project(t, a.p(t));
        // điểm neo luôn nằm trong vùng hình (không để đường kẻ chạy ra ngoài khung)
        const at = {x: Math.max(90, Math.min(1080 - SAFE.rightMargin, raw.x)), y: Math.max(SAFE.figureTop + 120, Math.min(SAFE.figureBottom, raw.y))};
        return <NhanKe key={`${s.id}-${i}`} t={t} from={l.t} to={to} text={l.text} at={at} box={a.box} />;
      }),
    )}
  </>
);

/* ---------- dòng nguồn cho con số (s13) ---------- */
const Nguon = ({t}: {t: number}) => {
  const a = P(t, T.giam, 0.3) * (1 - P(t, E(13) + 0.1, 0.3));
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: SAFE.labelTop + 175, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: '#fff', background: 'rgba(10,10,16,0.66)', borderRadius: 999, padding: '8px 26px'}}>Cochrane 2020 · người lớn nhiễm HP được điều trị</div>
    </div>
  );
};

/* ---------- thẻ 2: khi nào đi khám, khi nào cấp cứu ---------- */
const KHAM = [
  {at: T.dau, text: 'Đau bụng trên quá 3 tuần'},
  {at: T.nuot, text: 'Nuốt nghẹn'},
  {at: T.sut, text: 'Sụt cân không rõ lý do'},
];
const CAP_CUU = [
  {at: T.non, text: 'Nôn ra máu'},
  {at: T.phan, text: 'Phân đen'},
];
const DiKham = ({t, frame}: {t: number; frame: number}) => {
  const from = S(14) - 0.1;
  const to = E(14) + 0.35;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.25) * (1 - P(t, to - 0.3, 0.3));
  const s = spring({frame: frame - Math.round(from * FPS), fps: FPS, config: {damping: 15, stiffness: 160}});
  const row = (x: {at: number; text: string}, color: string, i: number) => {
    const k = P(t, x.at - 0.05, 0.25);
    return (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: 0.25 + 0.75 * k, transform: `translateX(${(1 - k) * 18}px)`}}>
        <div style={{flex: 'none', width: 22, height: 22, borderRadius: 11, background: k > 0.5 ? color : 'rgba(255,255,255,0.35)'}} />
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: '#fff', lineHeight: 1.2}}>{x.text}</div>
      </div>
    );
  };
  const red = P(t, T.non - 0.1, 0.3);
  return (
    <div style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top: 300, opacity: a, transform: `scale(${0.88 + 0.12 * s})`, transformOrigin: 'center top'}}>
      <div style={{background: 'rgba(12,14,22,0.86)', border: '3px solid rgba(255,255,255,0.18)', borderRadius: 40, padding: '36px 44px 40px', display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 54, color: '#FFD43B'}}>ĐI KHÁM NẾU</div>
        {KHAM.map((x, i) => row(x, '#FFD43B', i))}
        <div style={{height: 2, background: 'rgba(255,255,255,0.18)', margin: '10px 0'}} />
        <div style={{display: 'inline-flex', alignSelf: 'flex-start', fontFamily: FONT, fontWeight: 900, fontSize: 50, color: '#fff', background: `rgba(255,59,48,${0.25 + 0.75 * red})`, borderRadius: 16, padding: '4px 20px'}}>ĐI CẤP CỨU NGAY</div>
        {CAP_CUU.map((x, i) => row(x, DO, i + 10))}
      </div>
    </div>
  );
};

/* ---------- dòng phụ ---------- */
/** Watermark trắng (nền tối), giữ suốt video vì không có màn kết */
const Dau = () => (
  <div style={{position: 'absolute', top: SAFE.watermarkTop, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#fff', opacity: 0.55, letterSpacing: 2, textShadow: '0 2px 6px rgba(0,0,0,0.5)'}}>HIỂU ĐÚNG Y KHOA</div>
);
const Minh = ({t}: {t: number}) => {
  const a = 1 - P(t, S(10) - 0.2, 0.2) + P(t, S(15), 0.3);
  return <div style={{position: 'absolute', left: 40, top: SAFE.figureBottom - 30, fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.75)', opacity: clamp01(a), textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>Hình minh hoạ</div>;
};
const MienTru = ({t}: {t: number}) => {
  const a = P(t, S(14), 0.4);
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 60, right: SAFE.rightMargin, top: 1330, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 30, color: 'rgba(255,255,255,0.85)', opacity: a, textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}>
      Thông tin tham khảo, không thay thế tư vấn của bác sĩ.
    </div>
  );
};

/* ---------- âm thanh: theo docs/video-nhac-sfx.md; quanh chữ "ung thư" (±2 s) không có tiếng vui ---------- */
export const sfxList = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: T.hp, src: 'pop-03', v: 0.25},
  {t: T.axit, src: 'splash-01', v: 0.2},
  {t: T.tua - 0.05, src: 'riser-soft-01', v: 0.3},
  {t: T.tua + 0.1, src: 'whoosh-02', v: 0.35},
  {t: T.mam, src: 'glass-clink-01', v: 0.25},
  {t: T.dua, src: 'click-01', v: 0.25},
  {t: T.nuocBot, src: 'swoosh-core-01'},
  {t: S(6) + 0.2, src: 'whoosh-02', v: 0.22},
  {t: T.biKip, src: 'pop-01', v: 0.25},
  {t: T.trungHoa, src: 'light-sweep-01', v: 0.25},
  {t: T.khoan, src: 'charge-hum-01', v: 0.25},
  {t: T.bam, src: 'snap-fit-01', v: 0.3},
  {t: T.viem, src: 'heartbeat-soft-01', v: 0.3},
  {t: T.khong, src: 'stamp-impact-01', v: 0.3},
  {t: T.tinVui, src: 'chime-soft-01', v: 0.3},
  {t: T.dieuTri, src: 'whoosh-02', v: 0.2},
  {t: T.giam, src: 'thump-soft-01', v: 0.35},
  {t: S(14), src: 'tick-soft-01'},
  {t: T.theGioi, src: 'riser-soft-01', v: 0.22},
  {t: T.coThe + 0.2, src: 'swoosh-core-01'},
];

export const HpBenTrongOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <Labels t={t} />
    <TuaLai t={t} from={T.tua - 0.05} to={S(4) + 0.1} tu={T.tua} />
    <TuKhoa t={t} frame={frame} items={TU_KHOA} />
    <Nguon t={t} />
    <VienTheoDoi t={t} frame={frame} from={10.2} to={12.6} ten="Hiểu Đúng Y Khoa" />
    <TheHieuLam t={t} frame={frame} from={S(10) - 0.1} to={E(10) + 0.3} cau="Nhiễm HP là sắp ung thư?" dau={T.khong} dung="Đa số người nhiễm không bị ung thư dạ dày" dungAt={T.daSo} />
    <DiKham t={t} frame={frame} />
    <Minh t={t} />
    <MienTru t={t} />
    <PhuDeKaraoke t={t} tl={timeline} />
    <Dau />
    <Mix tl={timeline} sfx={sfxList()} music="sci-fi-game" musicEnd="digital-clouds" musicEndAt={T.tinVui - 0.5} />
  </AbsoluteFill>
);
