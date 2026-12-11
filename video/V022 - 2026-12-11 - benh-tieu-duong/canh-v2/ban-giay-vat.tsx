/* Đồ vật của "Bàn giấy lịch sử" (V022 v2): tờ giấy con phố, ảnh in Banting và Best, biển Macleod, bộ bình lọc, lọ chiết xuất, lịch xé, hình giường bệnh, khay, tờ biểu đồ.
   Mọi thứ vẽ trong toạ độ thế giới (lớp chủ thể), tính từ giây t tuyệt đối của video. Chữ lấy từ ../canh/chu-tren-hinh.ts; hình người bệnh không có mặt, không kim, không máu. */
import {CHU} from '../canh/chu-tren-hinh';
import {T, kf} from '../canh/moc';
import {LichXe, MAU_GIAY, NetMuc, ToGiay, muot, tien} from '../../src/dai/giay';
import {tron, type Pt} from '../../src/dai/the-gioi';
import {ANH_IN, BIEN_MACLEOD, BIEU_DO, BO_LOC, GIUONG, KHAY, LICH, LO_TRONG_O_KHAY, MO, TO_PHO} from './ban-giay-hang';
import {duongHuyet} from '../../src/dai/giay/giay-math';

const MUC = MAU_GIAY.muc;
const FONT_IN = "'Be Vietnam Pro', sans-serif";
const FONT_TAY = "'Ink Free','Segoe Print','Be Vietnam Pro',sans-serif";

/** Hình vẽ mực: viền vẽ dần theo p (tới 0,8), phần tô hiện dần trong 0,55..1 */
export const HinhMuc = ({d, p, fill, w = 4, mau = MUC, op = 1}: {d: string; p: number; fill?: string; w?: number; mau?: string; op?: number}) => {
  if (p <= 0) return null;
  return (
    <g opacity={op}>
      {fill && <path d={d} fill={fill} opacity={muot(p, 0.55, 0.45)} />}
      <NetMuc d={d} p={Math.min(1, p / 0.8)} mau={mau} w={w} />
    </g>
  );
};

export const BanGiayDefs = () => (
  <defs>
    <linearGradient id="bg-loc" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#b98a45" />
      <stop offset="0.45" stopColor="#d9bf86" />
      <stop offset="1" stopColor="#d4e9f1" />
    </linearGradient>
    <radialGradient id="bg-den" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffe58a" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffd37a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="bg-den-ban" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff2c8" stopOpacity="0.75" />
      <stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ================= tờ giấy con phố (điểm nối với "Phố tế bào") ================= */
/** `src` là ảnh tĩnh 1920x1080 của toàn cảnh con phố (khung cuối của phần phố); chưa có thì vẽ khối giữ chỗ */
export const ToPho = ({src}: {src: string | null}) => (
  <ToGiay x={TO_PHO.x} y={TO_PHO.y} w={TO_PHO.w} h={TO_PHO.h} goc={0} van={false}>
    {src ? (
      <g>
        <image href={src} x={0} y={0} width={TO_PHO.w} height={TO_PHO.h} preserveAspectRatio="none" />
        {/* viền mực vẽ lại phía trên ảnh để khớp viền 4 px của phần phố (nét tâm nằm đúng mép tờ) */}
        <rect width={TO_PHO.w} height={TO_PHO.h} fill="none" stroke={MUC} strokeWidth={4} />
      </g>
    ) : (
      <g>
        <rect width={TO_PHO.w} height={TO_PHO.h} fill="#fbf1e1" />
        <rect width={TO_PHO.w} height={460} fill="#f6dcc2" />
        <rect y={460} width={TO_PHO.w} height={384} fill="#e8c993" />
        <rect x={0} y={560} width={TO_PHO.w} height={200} fill="#f7c9c0" />
      </g>
    )}
  </ToGiay>
);

/* ================= ảnh in Banting và Best ================= */
export const AnhInBanting = ({src}: {src: string}) => {
  const {w, h, le, leTren, aw, ah} = ANH_IN;
  return (
    <ToGiay x={ANH_IN.x} y={ANH_IN.y} w={w} h={h} goc={ANH_IN.goc} mau={MAU_GIAY.kem}>
      <image href={src} x={le} y={leTren} width={aw} height={ah} preserveAspectRatio="xMidYMid slice" />
      <rect x={le} y={leTren} width={aw} height={ah} fill="none" stroke={MUC} strokeWidth={2.5} />
      <text x={w / 2} y={leTren + ah + 40} textAnchor="middle" fontFamily={FONT_TAY} fontWeight={700} fontSize={34} fill={MUC}>
        {CHU.anhBanting.ten}
      </text>
      <text x={w / 2} y={leTren + ah + 76} textAnchor="middle" fontFamily={FONT_TAY} fontWeight={700} fontSize={29} fill="#5a4636">
        {CHU.anhBanting.phu}
      </text>
    </ToGiay>
  );
};

/* ================= biển cửa phòng thí nghiệm Macleod (không có trong ảnh) ================= */
export const BienMacleod = ({t}: {t: number}) => {
  const p = tien(t, MO.macleod - 0.25, 1.1);
  if (p <= 0) return null;
  const {x, y, w, h, goc} = BIEN_MACLEOD;
  const d = `M ${-w / 2} ${-h / 2 + 14} Q ${-w / 2} ${-h / 2} ${-w / 2 + 14} ${-h / 2} L ${w / 2 - 14} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 14} L ${w / 2} ${h / 2 - 14} Q ${w / 2} ${h / 2} ${w / 2 - 14} ${h / 2} L ${-w / 2 + 14} ${h / 2} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 14} Z`;
  const chu = muot(p, 0.6, 0.4);
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc})`}>
      <rect x={-w / 2} y={-h / 2 + 12} width={w} height={h} rx={14} fill={MUC} opacity={0.17 * muot(p, 0.4, 0.4)} />
      <HinhMuc d={d} p={p} fill="#dcbd6e" w={4.5} />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={8} fill="none" stroke="#8a6d2f" strokeWidth={3} opacity={chu} />
      {[
        [-w / 2 + 30, -h / 2 + 30],
        [w / 2 - 30, -h / 2 + 30],
        [-w / 2 + 30, h / 2 - 30],
        [w / 2 - 30, h / 2 - 30],
      ].map(([cx, cy], i) => (
        <g key={i} opacity={chu}>
          <circle cx={cx} cy={cy} r={7} fill="#b89a52" stroke="#8a6d2f" strokeWidth={2} />
          <line x1={cx - 4} y1={cy + 3} x2={cx + 4} y2={cy - 3} stroke="#8a6d2f" strokeWidth={2} />
        </g>
      ))}
      <text x={0} y={-6} textAnchor="middle" fontFamily={FONT_IN} fontWeight={800} fontSize={64} fill={MUC} opacity={chu}>
        {CHU.macleod.ten}
      </text>
      <line x1={-w / 2 + 70} y1={20} x2={w / 2 - 70} y2={20} stroke="#8a6d2f" strokeWidth={3} opacity={chu} />
      <text x={0} y={66} textAnchor="middle" fontFamily={FONT_IN} fontWeight={600} fontSize={28} fill="#4b3a22" opacity={chu}>
        {CHU.macleod.vai}
      </text>
    </g>
  );
};

/* ================= lọ nhỏ (gốc toạ độ ở giữa đáy lọ) ================= */
/** Lọ nhỏ trong suốt (gốc toạ độ ở giữa đáy lọ): muc 0..1 mực nước, nuoc màu nước, nhan có nhãn giấy, nap có nắp */
export const Lo = ({id, x, y, goc = 0, muc, nuoc, nhan = true, nap = false, op = 1}: {id: string; x: number; y: number; goc?: number; muc: number; nuoc: string; nhan?: boolean; nap?: boolean; op?: number}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${goc.toFixed(2)})`} opacity={op}>
    <ellipse cx={4} cy={4} rx={44} ry={9} fill={MUC} opacity={0.18} />
    <clipPath id={id}>
      <rect x={-34} y={-106} width={68} height={106} rx={12} />
    </clipPath>
    <rect x={-34} y={-106} width={68} height={106} rx={12} fill="#f1f7f8" fillOpacity={0.9} />
    <g clipPath={`url(#${id})`}>
      <rect x={-34} y={-4 - muc * 88} width={68} height={muc * 88 + 6} fill={nuoc} />
      {muc > 0.02 && <rect x={-34} y={-4 - muc * 88} width={68} height={4} fill="#fff" opacity={0.35} />}
    </g>
    {nhan && <rect x={-34} y={-70} width={68} height={30} fill="#fbf3e0" stroke={MUC} strokeWidth={2.6} opacity={0.92} />}
    <rect x={-34} y={-106} width={68} height={106} rx={12} fill="none" stroke={MUC} strokeWidth={4.5} />
    <path d="M -16 -106 V -130 H 16 V -106" fill="#f1f7f8" fillOpacity={0.9} stroke={MUC} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x={-24} y={-142} width={48} height={14} rx={3} fill={nap ? '#9aa6ad' : 'none'} stroke={nap ? MUC : 'none'} strokeWidth={4} />
  </g>
);
const NUOC_DUC = '#c49a52';
const NUOC_TRONG = '#cfe6ef';

/* ================= bộ bình lọc (Collip tinh chế) ================= */
const A = BO_LOC.x;
const DAY = BO_LOC.yDay;
export const TAM_PHEU = {x: A + 30, y: 540};
/** Lọ trong: ở dưới phễu, rồi trượt sang phải (máy quay đi theo) và ra khỏi khung; sau đó trượt vào khay từ phía dưới. null = không vẽ */
export const loTrongPose = (t: number): {x: number; y: number; goc: number; muc: number} | null => {
  const [a, b] = MO.loTruot;
  const muc = kf([[53.7, 0], [55.0, 0.78]], t);
  if (t < a) return {x: A + 30, y: DAY - 2, goc: 0, muc};
  if (t < b) {
    const e = muot(t, a, b - a);
    return {x: A + 30 + e * (6150 - A - 30), y: DAY - 2 - e * 70, goc: 3 * Math.sin(Math.PI * e), muc: 0.78};
  }
  if (t < b + 0.95) {
    const u = (t - b) / 0.95;
    return {x: 6150 + 1650 * u * u, y: DAY - 72, goc: 0, muc: 0.78};
  }
  const [c, d] = MO.loVaoKhay;
  if (t < c) return null;
  const u = muot(t, c, d - c);
  return {x: LO_TRONG_O_KHAY.x, y: 1740 + (LO_TRONG_O_KHAY.y - 1740) * u, goc: 0, muc: 0.78};
};

export const BoLoc = ({t}: {t: number}) => {
  const p1 = tien(t, MO.boLoc, 0.9);
  if (p1 <= 0) return null;
  const p2 = tien(t, MO.boLoc + 0.3, 0.9);
  const p3 = tien(t, MO.boLoc + 0.55, 0.9);
  const dong = muot(t, T.james + 0.65, 0.4) * (1 - muot(t, 55.0, 0.4));
  const px = A + 30; // tâm phễu
  const phey = `M ${px - 100} 470 L ${px - 16} 590 L ${px - 16} 650 L ${px + 16} 650 L ${px + 16} 590 L ${px + 100} 470 Z`;
  const coc = {x: A - 130, y: 320, goc: 38};
  // đỉnh miệng cốc sau khi nghiêng: (60,-75) quay 38 độ quanh tâm cốc
  const r = (coc.goc * Math.PI) / 180;
  const mieng = {x: coc.x + 60 * Math.cos(r) + 75 * Math.sin(r), y: coc.y + 60 * Math.sin(r) - 75 * Math.cos(r)};
  const dongNuoc = `M ${mieng.x.toFixed(1)} ${mieng.y.toFixed(1)} Q ${(mieng.x + 34).toFixed(1)} ${(mieng.y + 90).toFixed(1)} ${px - 6} 480`;
  const loPose = loTrongPose(t);
  return (
    <g>
      {/* đế, thanh đứng, tay kẹp */}
      <HinhMuc d={`M ${A - 60} ${DAY} h 340 v 26 h -340 Z`} p={p1} fill="#cdb58a" />
      <HinhMuc d={`M ${A + 150} ${DAY} V 400 h 18 V ${DAY} Z`} p={p1} fill="#cdb58a" />
      <HinhMuc d={`M ${A + 150} 566 H ${px + 70} v 16 H ${A + 150} Z`} p={p1} fill="#cdb58a" />
      <HinhMuc d={`M ${px - 76} 566 q 76 26 152 0`} p={p1} w={5} />
      {/* phễu lọc */}
      <HinhMuc d={phey} p={p2} fill="url(#bg-loc)" w={4.5} />
      {p2 > 0.8 && <path d={`M ${px - 74} 478 L ${px - 10} 584`} stroke="#fbf3e0" strokeWidth={3} opacity={0.6} fill="none" />}
      <HinhMuc d={`M ${px - 100} 470 H ${px + 100}`} p={p2} w={5} />
      {/* cốc rót chất đục */}
      <g transform={`translate(${coc.x} ${coc.y}) rotate(${coc.goc})`} opacity={p3 > 0 ? 1 : 0}>
        <clipPath id="bg-coc">
          <path d="M -60 -75 H 60 V 75 H -60 Z" />
        </clipPath>
        <rect x={-60} y={-75} width={120} height={150} fill="#f1f7f8" opacity={0.85 * muot(p3, 0.5, 0.5)} />
        <g clipPath="url(#bg-coc)" opacity={muot(p3, 0.5, 0.5)}>
          <g transform={`rotate(${-coc.goc})`}>
            <rect x={-120} y={-8} width={240} height={160} fill={NUOC_DUC} />
          </g>
        </g>
        <NetMuc d="M -60 -75 V 75 H 60 V -75" p={Math.min(1, p3 / 0.8)} w={4.5} />
        <NetMuc d="M 60 -75 l 16 -10" p={Math.min(1, p3 / 0.8)} w={4.5} />
      </g>
      {/* dòng chảy từ cốc vào phễu, giọt trong rơi xuống lọ */}
      {dong > 0 && <path d={dongNuoc} fill="none" stroke={NUOC_DUC} strokeWidth={9} strokeLinecap="round" strokeDasharray="14 10" strokeDashoffset={-t * 90} opacity={dong} />}
      {dong > 0 &&
        [0, 1, 2].map((i) => {
          const k = (t * 1.8 + i / 3) % 1;
          return <ellipse key={i} cx={px} cy={656 + k * 104} rx={5} ry={8} fill={NUOC_TRONG} stroke="#7fa7b8" strokeWidth={2} opacity={dong * (k < 0.9 ? 1 : 0)} />;
        })}
      {/* lọ nhỏ hứng (khi chưa trượt đi) */}
      {loPose && t < MO.loTruot[1] + 1 && <Lo id="bg-lo-a" x={loPose.x} y={loPose.y} goc={loPose.goc} muc={loPose.muc} nuoc={NUOC_TRONG} nap={t > 55.0} op={muot(p1, 0.3, 0.5)} />}
    </g>
  );
};

/* ================= lịch xé, khoanh ngày ================= */
export const LichTuong = ({t}: {t: number}) => {
  const [x0, x1] = MO.xeLich;
  const truocXe = t < x0;
  const sauXe = t >= x1 - 0.2;
  const ngay = truocXe ? CHU.lich.ngay1 : sauXe ? CHU.lich.ngay2 : '';
  return <LichXe x={LICH.x} y={LICH.y} w={LICH.w} h={LICH.h} thang={CHU.lich.thang} ngay={ngay} soTo={truocXe ? 7 : 4} hienTo />;
};

/* ================= hình vẽ giường bệnh (cậu bé hạt đậu không mặt) ================= */
export const GiuongBenh = ({t}: {t: number}) => {
  const k = (i: number) => tien(t, MO.boBe + i * 0.3, 0.9);
  const sang = muot(t, MO.anCua, 1.0);
  const kinh = tron('#9fb4c9', '#ffe29a', sang);
  const {w, h} = GIUONG;
  return (
    <ToGiay x={GIUONG.x} y={GIUONG.y} w={w} h={h}>
      <rect x={4} y={4} width={w - 8} height={500} fill="#eadfc3" opacity={0.9} />
      <rect x={4} y={504} width={w - 8} height={h - 508} fill="#dcc599" opacity={0.9} />
      <line x1={4} y1={504} x2={w - 4} y2={504} stroke={MUC} strokeWidth={3} opacity={0.5} />
      {/* cửa sổ (motif: sáng đèn khi đường huyết về mức bình thường) */}
      <g>
        <ellipse cx={200} cy={200} rx={330 * sang} ry={260 * sang} fill="url(#bg-den)" opacity={sang * 0.9} />
        <HinhMuc d="M 80 70 H 320 V 330 H 80 Z" p={k(0)} fill={kinh} w={5} />
        <HinhMuc d="M 200 70 V 330 M 80 200 H 320" p={k(0)} w={4} />
        <HinhMuc d="M 64 330 H 336" p={k(0)} w={6} />
        <HinhMuc d="M 50 60 Q 90 70 100 330 L 52 330 Z" p={k(0.5)} fill="#c9a9a6" w={3.5} />
        <HinhMuc d="M 350 60 Q 310 70 300 330 L 348 330 Z" p={k(0.5)} fill="#c9a9a6" w={3.5} />
      </g>
      {/* giường */}
      <ellipse cx={730} cy={606} rx={370} ry={26} fill={MUC} opacity={0.12} />
      <HinhMuc d="M 440 470 h 16 v 124 h -16 Z M 1000 470 h 16 v 124 h -16 Z" p={k(1)} fill="#c9a66b" w={4} />
      <HinhMuc d="M 1022 244 h 26 v 246 h -26 Z" p={k(1)} fill="#b88f5a" w={4} />
      <HinhMuc d="M 420 366 h 26 v 124 h -26 Z" p={k(1)} fill="#b88f5a" w={4} />
      <HinhMuc d="M 430 400 h 610 v 74 h -610 Z" p={k(1.3)} fill="#f4ebd8" w={4.5} />
      <HinhMuc d="M 905 346 h 114 v 62 h -114 Z" p={k(1.6)} fill="#fffbf0" w={4} />
      {/* cậu bé: dáng hạt đậu, không mặt, ngồi dựa gối */}
      <HinhMuc d="M 884 410 C 878 346 892 306 927 300 C 962 306 976 346 970 410 Z" p={k(2)} fill="#b9ccdd" w={4.5} />
      <HinhMuc d="M 893 264 a 34 38 0 1 0 68 0 a 34 38 0 1 0 -68 0 Z" p={k(2.3)} fill="#b9ccdd" w={4.5} />
      {k(2.3) > 0.9 && <path d="M 897 300 Q 927 312 957 300 L 960 312 Q 927 322 894 312 Z" fill="#b9ccdd" />}
      {/* chăn */}
      <HinhMuc d="M 432 402 L 872 388 Q 972 392 974 434 L 974 476 L 432 476 Z" p={k(2.6)} fill="#9db7a0" w={4.5} />
      <HinhMuc d="M 520 410 q -10 30 0 64 M 680 404 q -10 34 0 70" p={k(2.9)} w={3} mau="#5e7a62" />
      {/* nhãn bắt buộc */}
      <g opacity={muot(t, MO.boBe + 0.4, 0.6)}>
        <rect x={30} y={640} width={310} height={54} rx={27} fill="#fbf3e0" stroke={MUC} strokeWidth={3.5} />
        <text x={185} y={678} textAnchor="middle" fontFamily={FONT_IN} fontWeight={700} fontSize={30} fill="#123b63">
          {CHU.hinhMinhHoa}
        </text>
      </g>
    </ToGiay>
  );
};

/* ================= khay: lọ đục (mũi đầu tiên), ống tiêm đặt nằm, lọ trong tới sau ================= */
export const Khay = ({t}: {t: number}) => {
  const {x, y, w, h} = KHAY;
  const lo = loTrongPose(t);
  const loTrongTrongKhay = lo && t >= MO.loVaoKhay[0];
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2 + 14} width={w} height={h} rx={34} fill={MUC} opacity={0.17} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={34} fill="#d3d8da" stroke={MUC} strokeWidth={4.5} />
      <rect x={x - w / 2 + 22} y={y - h / 2 + 22} width={w - 44} height={h - 44} rx={20} fill="#e6ebed" stroke="#9aa6ad" strokeWidth={3} />
      <Lo id="bg-lo-b" x={x - 140} y={y + 70} muc={0.78} nuoc={NUOC_DUC} nap />
      {/* ống tiêm nằm nghiêng trên khay, mũi kim có nắp, chĩa ra xa giường */}
      <g transform={`translate(${x + 60} ${y + 38}) rotate(-14)`}>
        <ellipse cx={20} cy={20} rx={110} ry={8} fill={MUC} opacity={0.16} />
        <rect x={-92} y={-13} width={130} height={26} fill="#f6f6f2" stroke={MUC} strokeWidth={3.5} />
        <rect x={-62} y={-8} width={88} height={16} fill="#cfe6ef" stroke={MUC} strokeWidth={2.2} />
        <rect x={-98} y={-6} width={8} height={12} fill="#c8ccce" stroke={MUC} strokeWidth={3} />
        <rect x={-108} y={-22} width={10} height={44} fill="#c8ccce" stroke={MUC} strokeWidth={3} />
        <rect x={38} y={-15} width={8} height={30} fill="#c8ccce" stroke={MUC} strokeWidth={3} />
        <rect x={46} y={-6} width={62} height={12} fill="#9aa6ad" stroke={MUC} strokeWidth={3} />
      </g>
      {lo && loTrongTrongKhay && <Lo id="bg-lo-c" x={lo.x} y={lo.y} muc={lo.muc} nuoc={NUOC_TRONG} nap />}
    </g>
  );
};

/** Lọ trong khi đang trượt trên bàn (6b): vẽ ngoài khay, trên mọi vật khác */
export const LoTruot = ({t}: {t: number}) => {
  const lo = loTrongPose(t);
  if (!lo || t < MO.loTruot[0] || t >= MO.loVaoKhay[0]) return null;
  return <Lo id="bg-lo-d" x={lo.x} y={lo.y} goc={lo.goc} muc={lo.muc} nuoc={NUOC_TRONG} nap />;
};

/* ================= tờ biểu đồ vẽ tay (hình minh hoạ, không có số đo) ================= */
const BD = {x0: 80, x1: 640, y0: 120, y1: 390}; // miền vẽ đường (toạ độ cục bộ của tờ)
const MOC_BD = {nhe: 0.4, roi: 0.64};
export const dauBieuDo = (t: number) =>
  kf(
    [
      [63.4, 0.02],
      [65.0, 0.4],
      [65.6, 0.41],
      [66.4, 0.54],
      [70.9, 0.56],
      [71.3, 0.62],
      [72.7, 0.83],
      [73.5, 0.97],
    ],
    t,
  );
export const toaDoBieuDo = (u: number): Pt => ({x: BIEU_DO.x - BIEU_DO.w / 2 + BD.x0 + u * (BD.x1 - BD.x0), y: BIEU_DO.y - BIEU_DO.h / 2 + BD.y0 + duongHuyet(u, MOC_BD.nhe, MOC_BD.roi) * (BD.y1 - BD.y0)});

export const BieuDo = ({t}: {t: number}) => {
  const {w, h} = BIEU_DO;
  const u = dauBieuDo(t);
  const pts: string[] = [];
  const n = Math.max(2, Math.round(u * 90));
  for (let i = 0; i <= n; i++) {
    const uu = (u * i) / n;
    pts.push(`${(BD.x0 + uu * (BD.x1 - BD.x0)).toFixed(1)},${(BD.y0 + duongHuyet(uu, MOC_BD.nhe, MOC_BD.roi) * (BD.y1 - BD.y0)).toFixed(1)}`);
  }
  const xm = (uu: number) => BD.x0 + uu * (BD.x1 - BD.x0);
  const dau = {x: xm(u), y: BD.y0 + duongHuyet(u, MOC_BD.nhe, MOC_BD.roi) * (BD.y1 - BD.y0)};
  const m1 = muot(t, 65.0, 0.4);
  const m2 = muot(t, T.d23, 0.4);
  return (
    <ToGiay x={BIEU_DO.x} y={BIEU_DO.y} w={w} h={h} goc={0.8}>
      <text x={40} y={74} fontFamily={FONT_TAY} fontWeight={700} fontSize={46} fill={MUC}>
        {CHU.bieuDo.tieuDe}
      </text>
      <rect x={BD.x0 - 18} y={336} width={BD.x1 - BD.x0 + 40} height={74} fill={MAU_GIAY.xanhBt} />
      <text x={BD.x1 + 12} y={394} textAnchor="end" fontFamily={FONT_IN} fontWeight={700} fontSize={30} fill={MAU_GIAY.chuXanh}>
        {CHU.bieuDo.binhThuong}
      </text>
      <path d={`M ${BD.x0 - 18} 100 V 410 H ${BD.x1 + 22}`} fill="none" stroke={MUC} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${xm(MOC_BD.nhe)} 104 V 410`} stroke={MUC} strokeWidth={3} strokeDasharray="8 9" opacity={0.7 * m1} />
      <path d={`M ${xm(MOC_BD.roi)} 104 V 410`} stroke={MUC} strokeWidth={3} strokeDasharray="8 9" opacity={0.7 * m2} />
      <text x={xm(MOC_BD.nhe)} y={452} textAnchor="middle" fontFamily={FONT_TAY} fontWeight={700} fontSize={32} fill={MUC} opacity={m1}>
        {CHU.mocBieuDo.ngay1}
      </text>
      <text x={xm(MOC_BD.roi)} y={452} textAnchor="middle" fontFamily={FONT_TAY} fontWeight={700} fontSize={32} fill={MUC} opacity={m2}>
        {CHU.mocBieuDo.ngay2}
      </text>
      <polyline points={pts.join(' ')} fill="none" stroke={MAU_GIAY.son} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={dau.x} cy={dau.y} r={12} fill={MAU_GIAY.son} stroke={MAU_GIAY.kem} strokeWidth={4} />
      <text x={40} y={496} fontFamily={FONT_IN} fontWeight={600} fontSize={29} fill="#4d6275">
        {CHU.bieuDo.ghiChu}
      </text>
    </ToGiay>
  );
};
