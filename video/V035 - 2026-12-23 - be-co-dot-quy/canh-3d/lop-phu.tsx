/* Lớp phủ 2D của V035 theo khuôn ngắn: từ khoá lớn gạch đỏ, phụ đề karaoke, nhãn kẻ tới hình 3D, thẻ "người trẻ" (s11),
   lưới dấu hiệu cảnh báo và thẻ GỌI 115 (s12), lời khuyên (s13), "Hình minh hoạ", watermark, âm thanh.
   Không có màn kết riêng: khung cuối trùng khung đầu để video lặp tròn (mọi lớp phủ tạm thời đã tắt trước đó). */
import * as THREE from 'three';
import {AbsoluteFill, spring} from 'remotion';
import {FPS, P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';
import {SAFE} from '../../src/common/layout';
import {Mix, type Sfx} from '../../src/common/mix';
import {NhanKe, PhuDeKaraoke, TuKhoa, DO, VANG} from '../../src/common/khuon-ngan';
import {project} from './may-quay';
import {S, E, T, TU_KHOA, clamp01, timeline} from './moc';
import {CUC, DS_PHAI, DS_TRAI, S_MAC, TEAR, atLen, poseAt, warp} from './giai-phau';
import {JOINT} from './may-quay';

/* ---------- nhãn kẻ: chữ lấy từ script.json (labels), điểm neo 3D đặt ở đây (toạ độ gốc, được uốn theo dáng cổ) ---------- */
const OPEN_DIR = new THREE.Vector3(Math.sin((40 * Math.PI) / 180), 0, Math.cos((40 * Math.PI) / 180));
const atY = (line: THREE.Vector3[], y: number) => {
  let best = line[0];
  for (const p of line) if (Math.abs(p.y - y) < Math.abs(best.y - y)) best = p;
  return best.clone();
};
/** Điểm trên động mạch ở độ cao y: lấy bên nào đang nằm gần giữa khung hình hơn */
const onArtery = (y: number, t: number) => {
  const pose = poseAt(t);
  const a = atY(DS_PHAI, y);
  const b = atY(DS_TRAI, y);
  return Math.abs(project(t, warp(a, pose)).x - 540) <= Math.abs(project(t, warp(b, pose)).x - 540) ? a : b;
};
const LODGE = atLen(CUC, S_MAC, new THREE.Vector3());
const ANCHOR: Record<string, {p: (t: number) => THREE.Vector3; box: {x: number; y: number}}> = {
  'Dịch khớp': {p: () => JOINT.clone(), box: {x: 90, y: 560}},
  'Động mạch đốt sống': {p: (t) => onArtery(30.6, t), box: {x: 90, y: 520}},
  'Lỗ trên đốt sống cổ': {p: (t) => onArtery(28.6, t), box: {x: 90, y: 1000}},
  'Phía sau não': {p: () => new THREE.Vector3(0, 40.6, -5.6), box: {x: 900, y: 540}},
  'Lớp trong cùng': {p: () => TEAR.clone().addScaledVector(OPEN_DIR, -0.17), box: {x: 90, y: 560}},
  'Máu trong thành mạch': {p: () => TEAR.clone().addScaledVector(OPEN_DIR, -0.16).add(new THREE.Vector3(0, 0.04, 0)), box: {x: 90, y: 560}},
  'Lòng mạch hẹp': {p: () => TEAR.clone().add(new THREE.Vector3(0, -0.1, 0)).addScaledVector(OPEN_DIR, -0.07), box: {x: 90, y: 1000}},
  'Mạch máu não bị chặn': {p: () => LODGE.clone(), box: {x: 90, y: 1010}},
};
const Labels = ({t}: {t: number}) => {
  const pose = poseAt(t);
  return (
    <>
      {timeline.scenes.flatMap((s) =>
        s.labels.map((l, i) => {
          const a = ANCHOR[l.text];
          if (!a) throw new Error(`Nhãn "${l.text}" chưa có điểm neo trong lop-phu.tsx`);
          const to = Math.min(l.t + 2.6, s.start + s.dur + 0.2);
          if (t < l.t - 0.05 || t > to) return null;
          const raw = project(t, warp(a.p(t), pose));
          // điểm neo luôn nằm trong vùng hình (không để đường kẻ chạy ra ngoài khung)
          const at = {x: Math.max(90, Math.min(1080 - SAFE.rightMargin, raw.x)), y: Math.max(SAFE.figureTop + 120, Math.min(SAFE.figureBottom, raw.y))};
          return <NhanKe key={`${s.id}-${i}`} t={t} from={l.t} to={to} text={l.text} at={at} box={a.box} />;
        }),
      )}
    </>
  );
};

/* ---------- biểu tượng đơn giản (SVG) ---------- */
const Ico = ({children, bg = 'rgba(255,255,255,0.12)'}: {children: React.ReactNode; bg?: string}) => (
  <svg width={92} height={92} viewBox="0 0 100 100" style={{flex: 'none', background: bg, borderRadius: 24}}>
    {children}
  </svg>
);
const line = {stroke: '#fff', strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
const IcoGay = () => (
  <Ico>
    <circle cx={46} cy={34} r={18} {...line} />
    <path d="M46 52 L46 70 M30 78 Q46 62 62 78" {...line} />
    <circle cx={64} cy={58} r={9} fill={DO} />
    <path d="M70 46 L78 40 M72 62 L82 64" stroke={DO} strokeWidth={5} strokeLinecap="round" />
  </Ico>
);
const IcoChong = () => (
  <Ico>
    <circle cx={50} cy={50} r={8} {...line} />
    <path d="M50 50 m0 -8 a16 16 0 1 1 -16 16 a24 24 0 1 1 24 -24" {...line} />
  </Ico>
);
const IcoNhinDoi = () => (
  <Ico>
    <ellipse cx={38} cy={50} rx={22} ry={14} {...line} />
    <ellipse cx={62} cy={50} rx={22} ry={14} {...line} opacity={0.65} />
    <circle cx={38} cy={50} r={6} fill="#fff" />
    <circle cx={62} cy={50} r={6} fill="#fff" opacity={0.65} />
  </Ico>
);
const IcoLoang = () => (
  <Ico>
    <circle cx={50} cy={22} r={9} {...line} />
    <path d="M50 32 L44 58 M44 40 L28 50 M46 40 L66 46 M44 58 L30 82 M44 58 L60 82" {...line} />
    <path d="M20 90 Q32 84 44 90 T70 90 T90 90" stroke={VANG} strokeWidth={4} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoNoiNgong = () => (
  <Ico>
    <path d="M18 24 H82 Q90 24 90 32 V56 Q90 64 82 64 H54 L36 80 V64 H18 Q10 64 10 56 V32 Q10 24 18 24 Z" {...line} />
    <path d="M24 44 q6 -8 12 0 t12 0 t12 0 t12 0" stroke={VANG} strokeWidth={5} fill="none" strokeLinecap="round" />
  </Ico>
);
const IcoNguoi = ({c = '#fff'}: {c?: string}) => (
  <svg width={150} height={170} viewBox="0 0 100 114">
    <circle cx={50} cy={30} r={20} fill={c} />
    <path d="M12 108 Q12 60 50 60 Q88 60 88 108 Z" fill={c} />
  </svg>
);
const IcoDienThoai = () => (
  <svg width={86} height={86} viewBox="0 0 100 100">
    <path d="M26 14 L40 12 L48 34 L38 42 Q46 60 62 68 L70 58 L90 66 L88 80 Q86 90 74 90 Q22 84 10 28 Q10 16 26 14 Z" fill="#fff" />
  </svg>
);

/* ---------- thẻ "người trẻ" (s11) ---------- */
const TheNguoiTre = ({t, frame}: {t: number; frame: number}) => {
  const from = T.tre - 3.0;
  const to = E(11) + 0.3;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.3, 0.3));
  const s = spring({frame: frame - Math.round(from * FPS), fps: FPS, config: {damping: 15, stiffness: 150}});
  const k1 = P(t, T.tre - 0.2, 0.35);
  const k2 = P(t, T.tre + 0.35, 0.35);
  return (
    <div style={{position: 'absolute', left: 90, right: SAFE.rightMargin - 10, top: 520, opacity: a, transform: `scale(${0.88 + 0.12 * s})`, transformOrigin: 'center top'}}>
      <div style={{background: 'rgba(12,14,22,0.82)', border: '3px solid rgba(255,255,255,0.18)', borderRadius: 40, padding: '30px 34px 34px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: '#9CC9FF'}}>NGUYÊN NHÂN THƯỜNG GẶP</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 54, lineHeight: 1.15, color: '#fff', marginTop: 8}}>của đột quỵ ở…</div>
        <div style={{display: 'flex', gap: 54, justifyContent: 'center', marginTop: 20}}>
          <div style={{textAlign: 'center', opacity: 0.25 + 0.75 * k1, transform: `translateY(${(1 - k1) * 18}px)`}}>
            <IcoNguoi c="#FFD43B" />
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: '#fff'}}>Người trẻ</div>
          </div>
          <div style={{textAlign: 'center', opacity: 0.25 + 0.75 * k2, transform: `translateY(${(1 - k2) * 18}px)`}}>
            <IcoNguoi c="#9CC9FF" />
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: '#fff'}}>Trung niên</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- s12: dấu hiệu cảnh báo và thẻ GỌI 115 ---------- */
const DAU_HIEU = [
  {at: T.dau, text: 'Đau dữ dội sau gáy', icon: <IcoGay />},
  {at: T.chong, text: 'Chóng mặt', icon: <IcoChong />},
  {at: T.nhin, text: 'Nhìn đôi', icon: <IcoNhinDoi />},
  {at: T.di, text: 'Đi loạng choạng', icon: <IcoLoang />},
  {at: T.noi, text: 'Nói ngọng', icon: <IcoNoiNgong />},
];
const CanhBao = ({t, frame}: {t: number; frame: number}) => {
  const from = S(12) - 0.05;
  const to = E(12) + 0.35;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.35, 0.3));
  const call = spring({frame: frame - Math.round(T.goi * FPS), fps: FPS, config: {damping: 11, stiffness: 190}});
  const late = P(t, T.muon - 0.1, 0.4);
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,18,0.0) 0%, rgba(6,8,18,0.62) 22%, rgba(6,8,18,0.62) 78%, rgba(6,8,18,0) 100%)'}} />
      <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 420, display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {DAU_HIEU.map((d, i) => {
          const k = spring({frame: frame - Math.round(d.at * FPS), fps: FPS, config: {damping: 13, stiffness: 190}});
          return (
            <div key={i} style={{width: i === 4 ? '100%' : 'calc(50% - 7px)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(255,255,255,0.1)', border: '3px solid rgba(255,255,255,0.22)', borderRadius: 28, padding: '12px 18px', opacity: t >= d.at - 0.05 ? 1 : 0.0, transform: `scale(${0.7 + 0.3 * k})`}}>
              {d.icon}
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 42, lineHeight: 1.1, color: '#fff'}}>{d.text}</div>
            </div>
          );
        })}
      </div>
      {t >= T.goi - 0.05 && (
        <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 880, transform: `scale(${0.75 + 0.25 * call})`, transformOrigin: 'center top', opacity: clamp01(call * 2)}}>
          <div style={{background: DO, borderRadius: 36, padding: '22px 30px 24px', boxShadow: `0 0 ${30 + 40 * pulse}px rgba(255,59,48,${0.45 + 0.3 * pulse})`, display: 'flex', alignItems: 'center', gap: 22, border: '4px solid #fff'}}>
            <IcoDienThoai />
            <div>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 92, lineHeight: 1, color: '#fff', letterSpacing: 2}}>GỌI 115</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, lineHeight: 1.2, color: '#fff', marginTop: 6, opacity: late, transform: `translateY(${(1 - late) * 10}px)`}}>Dấu hiệu có thể đến muộn, cả tuần sau</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- s13: lời khuyên ngắn ---------- */
const LOI_KHUYEN = [
  {at: T.dung, mark: '✕', color: DO, text: 'Đừng bẻ cổ thường xuyên, đừng bẻ mạnh'},
  {at: T.moi, mark: '✓', color: '#2FC46B', text: 'Mỏi cổ: giãn cơ nhẹ nhàng'},
  {at: T.cu, mark: '!', color: '#FFD43B', text: 'Bẻ hoài hoặc đau: đi khám'},
  {at: T.ke, mark: '✓', color: '#2FC46B', text: 'Vừa nắn cổ: kể cho bác sĩ'},
];
const LoiKhuyen = ({t, frame}: {t: number; frame: number}) => {
  const from = S(13) - 0.05;
  const to = E(13) + 0.3;
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.35, 0.3));
  return (
    <div style={{position: 'absolute', left: 55, right: SAFE.rightMargin - 35, top: 690, opacity: a}}>
      <div style={{background: 'rgba(12,14,22,0.78)', border: '3px solid rgba(255,255,255,0.16)', borderRadius: 34, padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 10}}>
        {LOI_KHUYEN.map((x, i) => {
          const k = spring({frame: frame - Math.round(x.at * FPS), fps: FPS, config: {damping: 14, stiffness: 180}});
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: t >= x.at - 0.05 ? 1 : 0.0, transform: `translateX(${(1 - k) * 40}px)`}}>
              <div style={{flex: 'none', width: 54, height: 54, borderRadius: 27, background: x.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 36, color: x.color === '#FFD43B' ? '#14141A' : '#fff'}}>{x.mark}</div>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 35, lineHeight: 1.2, color: '#fff'}}>{x.text}</div>
            </div>
          );
        })}
      </div>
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
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 60, right: SAFE.rightMargin, top: 1100, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.85)', opacity: a, textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}>
      Thông tin tham khảo, không thay thế tư vấn của bác sĩ.
    </div>
  );
};

/* ---------- âm thanh: theo docs/video-nhac-sfx.md; nhạc nền khác hai video trước, nhạc kết trấn an ---------- */
export const sfxList = (): Sfx[] => [
  {t: T.rac, src: 'crack-soft-01', v: 0.3},
  {t: T.dotQuy, src: 'thump-soft-01', v: 0.3},
  {t: T.chui, src: 'whoosh-02', v: 0.3},
  {t: T.ap, src: 'light-sweep-01', v: 0.2},
  {t: T.ap + 0.5, src: 'pop-01', v: 0.12},
  {t: T.khi + 0.7, src: 'pop-01', v: 0.1},
  {t: T.hai, src: 'pop-03', v: 0.25},
  {t: T.dongMach, src: 'light-sweep-01', v: 0.2},
  {t: T.lo, src: 'click-01', v: 0.2},
  {t: T.phia, src: 'whoosh-02', v: 0.2},
  {t: S(6) + 0.55, src: 'window-open-01', v: 0.25},
  {t: T.lopTrong, src: 'pop-01', v: 0.2},
  {t: T.xoay, src: 'whoosh-02', v: 0.3},
  {t: T.hiem, src: 'stamp-impact-01', v: 0.3},
  {t: T.rach, src: 'crack-soft-01', v: 0.3},
  {t: T.lach, src: 'heartbeat-soft-01', v: 0.25},
  {t: T.boc, src: 'hard-pop-01', v: 0.28},
  {t: S(9) + 0.8, src: 'snap-fit-01', v: 0.2},
  {t: T.cuc, src: 'pop-03', v: 0.22},
  {t: T.troi, src: 'whoosh-02', v: 0.25},
  {t: T.chan, src: 'thump-soft-01', v: 0.4},
  {t: T.chan + 0.3, src: 'heartbeat-slow-01', v: 0.28},
  {t: T.khong, src: 'stamp-impact-01', v: 0.3},
  {t: T.lanh, src: 'chime-soft-01', v: 0.28},
  {t: T.tre, src: 'pop-01', v: 0.22},
  {t: T.dau, src: 'tick-soft-01', v: 0.28},
  {t: T.chong, src: 'tick-soft-01', v: 0.28},
  {t: T.nhin, src: 'tick-soft-01', v: 0.28},
  {t: T.di, src: 'tick-soft-01', v: 0.28},
  {t: T.noi, src: 'tick-soft-01', v: 0.28},
  {t: T.goi, src: 'hard-pop-01', v: 0.32},
  {t: T.muon, src: 'ping-01', v: 0.18},
  {t: T.dung, src: 'tick-core-01', v: 0.28},
  {t: T.moi, src: 'tick-core-01', v: 0.28},
  {t: T.cu, src: 'tick-core-01', v: 0.28},
  {t: T.ke, src: 'tick-core-01', v: 0.28},
  {t: T.lan, src: 'light-sweep-01', v: 0.2},
];

/* Từ khoá "NGƯỜI TRẺ" thuộc s11: tắt ở ranh giới s12, không để tràn sang cảnh sau */
const TRE = TU_KHOA.filter((k) => k.text === 'NGƯỜI TRẺ');
const KHAC = TU_KHOA.filter((k) => k.text !== 'NGƯỜI TRẺ');

export const BeCoDotQuyOverlay = ({t, frame}: {t: number; frame: number}) => (
  <AbsoluteFill>
    <Labels t={t} />
    <TuKhoa t={t} frame={frame} items={KHAC} hold={3.4} />
    {TRE.map((k) => (
      <TuKhoa key={k.t} t={t} frame={frame} items={[k]} hold={E(11) + 0.1 - k.t} />
    ))}
    <TheNguoiTre t={t} frame={frame} />
    <CanhBao t={t} frame={frame} />
    <LoiKhuyen t={t} frame={frame} />
    <Minh />
    <MienTru t={t} />
    <div className="phu-de-dac">
      <style>{'.phu-de-dac > div {opacity: 1 !important}'}</style>
      <PhuDeKaraoke t={t} tl={timeline} />
    </div>
    <Dau />
    <Mix tl={timeline} sfx={sfxList()} music="hazy-after-hours" musicEnd="down-the-river" musicEndAt={S(12) - 0.4} />
  </AbsoluteFill>
);
