/* Phần còn lại của bản thử V022: ba dạng tiểu đường kèm thẻ 90%, đoạn chuyển sang "Lịch sử", ảnh Banting và Best,
   rồi cậu bé Leonard Thompson (hình minh họa vẽ bằng mã, không phải ảnh thật) với mốc ngày 11/01/1922 → 23/01/1922. */
import {FONT} from '../../src/common/overlays';
import {AnhLichSu, HangTheSoLieu, MAU, MocThoiGian, TheTen, W} from '../../src/dai';
import anhBantingBest from '../anh/banting-best-1921.jpg';
import {CHU} from './chu-tren-hinh';
import {kf, pop, sm, smooth, T, win} from './moc';

/* ---------- ba dạng tiểu đường và thẻ "hơn 90%" ---------- */
const TheDang = ({t, at, x, top, text, noiBat, mo}: {t: number; at: number; x: number; top: number; text: string; noiBat: number; mo: number}) => {
  const p = pop(t, at);
  if (p <= 0) return null;
  const s = (0.92 + 0.08 * Math.min(1.1, p)) * (1 + 0.04 * noiBat);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top,
        width: 540,
        height: 230,
        boxSizing: 'border-box',
        borderRadius: 32,
        background: MAU.trang,
        border: `${6 + 4 * noiBat}px solid ${noiBat > 0.5 ? MAU.cam : MAU.vien}`,
        boxShadow: '0 14px 44px rgba(18,59,99,0.14)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 88,
        color: MAU.navy,
        opacity: Math.min(1, p) * (1 - (1 - 0.35) * mo),
        transform: `scale(${s})`,
      }}
    >
      {text}
    </div>
  );
};

export const BaDangVaSo = ({t}: {t: number}) => {
  const ra = 1 - sm(t, T.end1 - 0.1, 0.4);
  if (t < T.three || ra <= 0) return null;
  const nb = sm(t, T.more, 0.5);
  const top = kf([[T.more - 0.3, 270], [T.more + 0.5, 140]], t);
  const the90 = CHU.the90;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, opacity: ra}}>
      <TheDang t={t} at={T.type1 - 0.25} x={110} top={top} text={CHU.type1} noiBat={0} mo={nb} />
      <TheDang t={t} at={T.type2 - 0.25} x={690} top={top} text={CHU.type2} noiBat={nb} mo={0} />
      <TheDang t={t} at={T.gest - 0.3} x={1270} top={top} text={CHU.thaiKy} noiBat={0} mo={nb} />
      <HangTheSoLieu t={t} at={T.more} den={T.end1 + 0.1} top={400} cacThe={[{nhan: the90.nhan, tienTo: the90.tienTo, giaTri: the90.giaTri, donVi: the90.donVi, nguon: the90.nguon, w: 800, mau: MAU.cam}]} />
    </div>
  );
};

/* ---------- đoạn chuyển chương: trục năm 1921 cho đỡ trống ---------- */
export const ChuyenSangLichSu = ({t}: {t: number}) => (
  <MocThoiGian t={t} at={T.end1 + 0.5} den={T.year21 + 0.5} y={600} doan={[{tu: 1920, den: 1923, rong: 1}]} moc={[{nam: 1921, nhan: CHU.torontoNhan}]} />
);

/* ---------- ảnh Banting và Best, các vai ---------- */
export const AnhVaVai = ({t}: {t: number}) => {
  const den = T.end6 + 0.4;
  const dau = T.year21 + 0.45;
  const a = win(t, T.year21 + 0.7, den, 0.4);
  const vai = [
    {at: T.giao, y: 270, v: CHU.macleod},
    {at: T.frederick, y: 400, v: CHU.banting},
    {at: T.charles, y: 530, v: CHU.best},
    {at: T.james, y: 660, v: CHU.collip},
  ];
  return (
    <>
      <AnhLichSu
        t={t}
        at={dau}
        den={den}
        src={anhBantingBest}
        kichThuocAnh={{w: 1000, h: 1392}}
        ghiCong={CHU.anhBanting.ghiCong}
        khung={{x: 256, y: 112, w: 540, h: 650}}
        kenBurns={{from: {zoom: 1, fx: 0.5, fy: 0.42}, to: {zoom: 1.1, fx: 0.5, fy: 0.42}}}
      />
      <TheTen t={t} at={T.year21 + 1.5} den={den} ten={CHU.anhBanting.ten} phu={CHU.anhBanting.phu} x={276} y={625} />
      <div style={{position: 'absolute', left: 880, top: 140, opacity: a, fontFamily: FONT, fontWeight: 900, fontSize: 70, lineHeight: 1.1, color: MAU.navy}}>
        {CHU.toronto1921}
        <div style={{width: 120, height: 8, borderRadius: 4, background: MAU.cam, marginTop: 10}} />
      </div>
      {vai.map((r, i) => (
        <TheTen key={i} t={t} at={r.at} den={den} ten={r.v.ten} phu={r.v.vai} x={880} y={r.y} />
      ))}
    </>
  );
};

/* ---------- cậu bé Leonard Thompson (hình minh họa), mũi tiêm, biểu đồ đường huyết minh họa ---------- */
const CauBe = ({t}: {t: number}) => {
  const a = win(t, T.end6 + 0.3, T.end8 + 0.6, 0.5);
  if (a <= 0) return null;
  const p = pop(t, T.end6 + 0.3);
  const tiem = sm(t, T.shot - 0.2, 0.4);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}} opacity={a}>
      <g transform="translate(0 15)">
        <g transform={`translate(300 632) scale(${0.92 + 0.08 * Math.min(1.1, p)}) translate(-300 -632)`}>
          <ellipse cx={300} cy={632} rx={110} ry={14} fill="#c7dcee" opacity={0.7} />
          <g stroke="#7ea6cc" strokeLinecap="round" fill="none">
            <line x1={288} y1={556} x2={284} y2={626} strokeWidth={18} />
            <line x1={312} y1={556} x2={316} y2={626} strokeWidth={18} />
            <line x1={276} y1={484} x2={254} y2={552} strokeWidth={16} />
            <line x1={324} y1={484} x2={350} y2={548} strokeWidth={16} />
          </g>
          <rect x={272} y={470} width={56} height={92} rx={24} fill="#8fb4d6" />
          <circle cx={300} cy={440} r={34} fill="#8fb4d6" />
        </g>
        <g transform={`translate(${392 - 40 * (1 - tiem)} 520) rotate(-38)`} opacity={tiem}>
          <rect x={0} y={-11} width={92} height={22} rx={5} fill="#ffffff" stroke="#6f8fae" strokeWidth={4} />
          <rect x={-34} y={-4} width={34} height={8} fill="#6f8fae" />
          <rect x={-42} y={-14} width={8} height={28} rx={3} fill="#6f8fae" />
          <rect x={92} y={-3} width={42} height={6} fill="#a7c4de" />
          <rect x={10} y={-7} width={46} height={14} rx={3} fill="#bfe0f7" />
        </g>
        <rect x={110} y={370} width={252} height={46} rx={23} fill="rgba(18,59,99,0.82)" />
        <text x={236} y={404} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#fff">{CHU.hinhMinhHoa}</text>
      </g>
    </svg>
  );
};

/* đường đường huyết minh họa: cao, hạ nhẹ sau mũi đầu tiên, về vùng bình thường sau lần thứ hai (không có số trên trục) */
const CX0 = 700;
const X1 = 870; // mốc 11/01
const X2 = 1050; // mốc 23/01
const duongY = (x: number) => {
  if (x < X1) return 520;
  if (x < X1 + 60) return 520 + 40 * ((x - X1) / 60);
  if (x < X2) return 560 + 10 * ((x - X1 - 60) / (X2 - X1 - 60));
  if (x < X2 + 100) return 570 + 106 * smooth((x - X2) / 100);
  return 676;
};
const BieuDo = ({t}: {t: number}) => {
  const a = win(t, T.end6 + 0.9, T.end8 + 0.6, 0.5);
  if (a <= 0) return null;
  const toi = kf(
    [
      [T.end6 + 0.9, CX0],
      [T.shot, X1],
      [T.lowered + 0.5, X1 + 80],
      [T.d23, X2],
      [T.better, X2 + 10],
      [T.normal + 0.9, X2 + 150],
    ],
    t,
  );
  const pts: string[] = [];
  for (let x = CX0; x <= toi; x += 8) pts.push(`${x},${duongY(x)}`);
  pts.push(`${toi},${duongY(toi)}`);
  const m1 = sm(t, T.d11, 0.3);
  const m2 = sm(t, T.d23, 0.3);
  const chip = (at: number, y: number, text: string) => (
    <div style={{position: 'absolute', left: 1280, top: y, width: 540, boxSizing: 'border-box', padding: '16px 28px', borderRadius: 24, background: MAU.trang, borderLeft: `10px solid ${MAU.cam}`, boxShadow: '0 10px 30px rgba(18,59,99,0.16)', fontFamily: FONT, fontWeight: 800, fontSize: 40, lineHeight: 1.2, color: MAU.navy, opacity: Math.min(1, pop(t, at)), transform: `scale(${0.94 + 0.06 * Math.min(1.1, pop(t, at))})`}}>
      {text}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1080, opacity: a}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={640} y={418} width={600} height={352} rx={28} fill="#fff" stroke={MAU.vien} strokeWidth={4} />
        <text x={672} y={468} fontFamily={FONT} fontWeight={800} fontSize={36} fill={MAU.chuPhu}>{CHU.bieuDo.tieuDe}</text>
        <rect x={680} y={632} width={520} height={88} rx={16} fill="#c9ecd8" opacity={0.85} />
        <text x={1188} y={708} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#2a7a52">{CHU.bieuDo.binhThuong}</text>
        <line x1={X1} y1={498} x2={X1} y2={724} stroke={MAU.vien} strokeWidth={4} strokeDasharray="10 10" opacity={m1} />
        <line x1={X2} y1={498} x2={X2} y2={724} stroke={MAU.vien} strokeWidth={4} strokeDasharray="10 10" opacity={m2} />
        <polyline points={pts.join(' ')} fill="none" stroke={MAU.cam} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={toi} cy={duongY(toi)} r={13} fill={MAU.cam} stroke="#fff" strokeWidth={4} />
        <text x={672} y={754} fontFamily={FONT} fontWeight={600} fontSize={28} fill={MAU.chuPhu}>{CHU.bieuDo.ghiChu}</text>
      </svg>
      {chip(T.normal, 470, CHU.bieuDo.chip1)}
      {chip(T.ketone, 626, CHU.bieuDo.chip2)}
    </div>
  );
};
export const NgayThompson = ({t}: {t: number}) => {
  const den = T.end8 + 0.6;
  return (
    <>
      <CauBe t={t} />
      <TheTen t={t} at={T.leonard} den={den - 0.2} ten={CHU.thompson.ten} phu={CHU.thompson.phu} x={110} y={668} />
      <MocThoiGian
        t={t}
        at={T.end6 + 0.2}
        den={den}
        y={360}
        doan={[{tu: 9, den: 25, rong: 1}]}
        dinhDangConTro={() => ''}
        conTro={[
          {t: T.day, nam: 9.4},
          {t: T.d11 + 0.6, nam: 11.5},
          {t: T.day2 - 0.1, nam: 11.5},
          {t: T.d23 + 0.6, nam: 23.5},
        ]}
        moc={[
          {nam: 11, nhanLon: CHU.ngay1.lon, nhan: CHU.ngay1.nhan, tren: true},
          {nam: 23, nhanLon: CHU.ngay2.lon, nhan: CHU.ngay2.nhan, tren: true},
        ]}
      />
      <BieuDo t={t} />
    </>
  );
};
