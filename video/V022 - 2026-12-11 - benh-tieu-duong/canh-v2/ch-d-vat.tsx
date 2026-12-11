/* Vật của Chương 6 "Một ngày trên con phố" (khe D): bàn ăn có kế hoạch, công viên và người đi bộ (dáng hạt đậu không mặt), trạm thuốc với bút tiêm đặt trong tủ,
   trạm theo dõi, tủ lạnh dán lịch khám, phòng khám với bóng bác sĩ. Toạ độ thế giới của Phố tế bào (mặt đất y = 680). Mọi chuyển động tính từ giây t tuyệt đối. Chữ lấy từ chu-d.ts. */
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {clamp01, Mat, MAU_TG, smooth, tho} from '../../src/dai/the-gioi';
import {CHU_D as C} from './chu-d';
import {CAM_DAT, DauCam, DauTich, IconBanChan, IconCamHut, IconHuyetAp, IconKhien, IconMat, IconMay, IconMoMau, IconNoi, IconXetNghiem, XANH_LA} from './ch-d-ve';
import {GIAY_DAU_CH6, NHAN6, T6} from './ch-d-moc';

const N = MAU_TG.navy;
export const MAT_DAT_6 = 680;
const pop = (t: number, tu: number) => Math.min(1.06, popScale(t - tu));
const hien = (t: number, tu: number, d = 0.45) => smooth((t - tu) / d);

/* ---------- bếp: bàn ăn có kế hoạch ---------- */
/** Đĩa chia ngăn nhìn chếch: rau, cơm, đạm. (x, y) = tâm đĩa. */
export const DiaChiaNgan = ({x, y, k = 1}: {x: number; y: number; k?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse rx={92} ry={28} fill="#fffaf0" stroke={N} strokeWidth={5} />
    <ellipse rx={68} ry={20} fill="#f1e6cf" />
    <path d="M -58 4 C -64 -20 -34 -34 -18 -20 C -10 -10 -18 6 -34 10 C -48 12 -56 8 -58 4 Z" fill="#8fc46a" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M -46 -2 L -34 -14 M -34 4 L -22 -8" stroke="#5f9a42" strokeWidth={3} strokeLinecap="round" />
    <path d="M -6 -4 C -8 -34 36 -40 42 -10 C 44 4 30 10 14 10 C 0 10 -4 6 -6 -4 Z" fill="#fffdf6" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M 6 -14 l 4 6 M 18 -20 l 4 6 M 28 -12 l 4 6" stroke="#d9cfb8" strokeWidth={3} strokeLinecap="round" />
    <ellipse cx={34} cy={12} rx={26} ry={12} fill="#d9a766" stroke={N} strokeWidth={3.5} />
    <path d="M 18 10 H 48" stroke="#b9844a" strokeWidth={3} strokeLinecap="round" />
  </g>
);
/** Đĩa riêng: xám nhạt, đồ ăn nhạt màu (hình "đồ riêng"), có dấu cấm cam đất phủ lên. */
const DiaRieng = ({x, y, co, cam}: {x: number; y: number; co: number; cam: number}) => (
  <g transform={`translate(${x} ${y}) scale(${co})`}>
    <ellipse rx={64} ry={19} fill="#d4dde6" stroke={N} strokeWidth={4.5} />
    <ellipse rx={44} ry={12} fill="#e8eef3" />
    <path d="M -26 2 C -26 -16 12 -18 22 -4 C 24 6 6 8 -10 8 C -22 8 -26 6 -26 2 Z" fill="#cdd5c3" stroke={N} strokeWidth={3} strokeLinejoin="round" />
    <g transform={`translate(0 -34) scale(${cam * 0.9})`} opacity={cam}>
      <DauCam r={40} />
    </g>
  </g>
);
export const BanhNho = ({x, y, k = 1}: {x: number; y: number; k?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse rx={46} ry={13} fill="#fffaf0" stroke={N} strokeWidth={4} />
    <path d="M -26 -2 L -20 -30 H 20 L 26 -2 Z" fill="#f08a4b" stroke={N} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -10 -4 V -28 M 4 -4 V -28 M 16 -4 V -28" stroke="#fff4dc" strokeWidth={3} opacity={0.7} />
    <path d="M -28 -30 C -34 -46 -14 -58 0 -50 C 12 -62 34 -50 28 -30 Z" fill="#f9c6c0" stroke={N} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={2} cy={-60} r={8} fill="#d9605a" stroke={N} strokeWidth={3} />
  </g>
);

const BAN_Y = 515;
/** Bàn ăn dài trong bếp (tâm x0), kèm các đĩa: người bệnh, người nhà (cùng một mâm), đĩa riêng bị gạch bỏ, bánh ngọt phần nhỏ. */
export const BanBep = ({t, x0}: {t: number; x0: number}) => {
  const nguoiNha = pop(t, T6.nguoiBenh);
  const rieng = pop(t, T6.doRieng);
  const dep = 1 - smooth((t - T6.doNgot) / 0.7);
  const banh = pop(t, T6.ngot);
  const nhay = 1 + 0.09 * Math.sin(Math.PI * clamp01((t - T6.phanNho) / 0.9)) * (t > T6.phanNho ? 1 : 0);
  return (
    <g>
      {/* chân bàn */}
      {[-330, 330].map((dx) => (
        <rect key={dx} x={x0 + dx - 15} y={BAN_Y + 100} width={30} height={MAT_DAT_6 - BAN_Y - 100} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      ))}
      <rect x={x0 - 345} y={BAN_Y + 82} width={690} height={22} rx={6} fill="#e3b783" stroke={N} strokeWidth={5} />
      {/* mặt bàn nhìn chếch và mép trước */}
      <rect x={x0 - 372} y={BAN_Y} width={744} height={88} rx={16} fill="#efd3a2" stroke={N} strokeWidth={5.5} />
      <rect x={x0 - 372} y={BAN_Y + 70} width={744} height={34} rx={10} fill="#d9a766" stroke={N} strokeWidth={5.5} />
      <path d={`M ${x0 - 340} ${BAN_Y + 14} H ${x0 + 120}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={5} strokeLinecap="round" />
      {/* đĩa người bệnh (có sẵn), người nhà (hiện theo lời), đĩa riêng, bánh */}
      <DiaChiaNgan x={x0 - 150} y={BAN_Y + 42} />
      <g transform={`translate(${x0 + 60} ${BAN_Y + 42}) scale(${nguoiNha})`}>
        <DiaChiaNgan x={0} y={0} />
      </g>
      {rieng > 0.01 && dep > 0.01 && <DiaRieng x={x0 - 290} y={BAN_Y + 46} co={rieng * dep} cam={smooth((t - T6.doRieng - 0.35) / 0.4)} />}
      {banh > 0.01 && <BanhNho x={x0 + 240} y={BAN_Y + 54} k={banh * nhay * 0.82} />}
    </g>
  );
};

/** Tờ kế hoạch ăn uống treo trên tường bếp: ba dòng (rau, cơm, bánh nhỏ) được tích dần. */
export const SoKeHoach = ({t, x, y}: {t: number; x: number; y: number}) => {
  const vao = pop(t, GIAY_DAU_CH6 + 0.25);
  const hang = [
    {tich: T6.keHoach + 0.5},
    {tich: T6.nguoiBenh + 1.2},
    {tich: T6.keHoach2 + 0.2},
  ];
  if (vao <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(-1.5) scale(${vao})`}>
      <rect x={-172} y={-110} width={344} height={226} rx={16} fill="#3b2a1e" opacity={0.14} transform="translate(8 10)" />
      <rect x={-172} y={-110} width={344} height={226} rx={16} fill="#fffdf6" stroke={N} strokeWidth={5.5} />
      <rect x={-172} y={-110} width={344} height={44} rx={16} fill="#f08a4b" stroke={N} strokeWidth={5.5} />
      <circle cx={0} cy={-112} r={11} fill="#d9605a" stroke={N} strokeWidth={4} />
      {hang.map((h, i) => {
        const yy = -34 + i * 58;
        const k = pop(t, h.tich);
        return (
          <g key={i} transform={`translate(0 ${yy})`}>
            <rect x={-146} y={-20} width={38} height={38} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
            {k > 0.01 && (
              <path d="M -138 -2 L -130 8 L -114 -14" fill="none" stroke="#2e9e6b" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" transform={`scale(${k})`} />
            )}
            <g transform="translate(-48 0) scale(0.62)">
              {i === 0 && (
                <g>
                  <path d="M -30 8 C -36 -16 -8 -30 8 -16 C 14 -6 6 10 -10 14 C -24 16 -28 12 -30 8 Z" fill="#8fc46a" stroke={N} strokeWidth={5} strokeLinejoin="round" />
                  <path d="M 20 10 C 12 -6 30 -24 46 -12 C 54 -2 46 14 32 14 Z" fill="#9bcf6a" stroke={N} strokeWidth={5} strokeLinejoin="round" />
                </g>
              )}
              {i === 1 && (
                <g>
                  <path d="M -36 -6 H 36 C 36 18 18 30 0 30 C -18 30 -36 18 -36 -6 Z" fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
                  <path d="M -30 -6 C -30 -32 30 -32 30 -6 Z" fill="#fffdf6" stroke={N} strokeWidth={5} strokeLinejoin="round" />
                </g>
              )}
              {i === 2 && <BanhNho x={0} y={26} k={0.78} />}
            </g>
            <path d="M 4 0 H 140" stroke="#d9cfb8" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- công viên ---------- */
const Cay = ({x, k = 1, mau = '#a6c27f'}: {x: number; k?: number; mau?: string}) => (
  <g transform={`translate(${x} ${MAT_DAT_6}) scale(${k})`}>
    <rect x={-12} y={-150} width={24} height={150} rx={8} fill="#c99a63" stroke={N} strokeWidth={5} />
    <circle cy={-200} r={92} fill={mau} stroke={N} strokeWidth={5} />
    <circle cx={-30} cy={-226} r={34} fill="#fff" opacity={0.2} />
    <path d="M -50 -170 C -30 -150 -10 -158 0 -140" fill="none" stroke="#7f9c5a" strokeWidth={4} strokeLinecap="round" />
  </g>
);
const Ghe = ({x}: {x: number}) => (
  <g transform={`translate(${x} ${MAT_DAT_6})`}>
    <rect x={-84} y={-104} width={168} height={14} rx={6} fill="#c99a63" stroke={N} strokeWidth={4.5} />
    <rect x={-84} y={-60} width={168} height={16} rx={6} fill="#d9a766" stroke={N} strokeWidth={4.5} />
    <rect x={-70} y={-46} width={12} height={46} rx={4} fill="#c99a63" stroke={N} strokeWidth={4.5} />
    <rect x={58} y={-46} width={12} height={46} rx={4} fill="#c99a63" stroke={N} strokeWidth={4.5} />
    <path d="M -76 -90 V -60 M 76 -90 V -60" stroke={N} strokeWidth={4.5} />
  </g>
);
const DenDuong = ({x, sang}: {x: number; sang: number}) => (
  <g transform={`translate(${x} ${MAT_DAT_6})`}>
    <rect x={-6} y={-250} width={12} height={250} rx={4} fill="#8aa0b6" stroke={N} strokeWidth={4.5} />
    <circle cy={-260} r={sang > 0.3 ? 80 : 0} fill="url(#tg-warm)" opacity={0.6} />
    <circle cy={-262} r={22} fill="#fff0a0" stroke={N} strokeWidth={4.5} />
    <path d="M -26 -276 H 26" stroke={N} strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** Công viên trên bờ phố: đường đi bộ, cỏ, cây, ghế, đèn. Phủ từ x = -1160 tới 760. */
export const CongVien = () => (
  <g>
    <path d="M -1180 682 C -1100 640 -980 636 -880 664 C -800 684 -760 684 -700 682 Z" fill="#cfe0a2" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M 120 682 C 200 628 340 624 440 656 C 520 676 640 680 700 682 Z" fill="#cfe0a2" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x={-1180} y={662} width={1940} height={20} rx={8} fill="#f6e8c6" stroke={N} strokeWidth={4.5} />
    <path d="M -1160 672 H 740" stroke="#e0cd9f" strokeWidth={5} strokeDasharray="50 70" strokeLinecap="round" />
    <Cay x={-880} k={1} />
    <Cay x={-80} k={1.15} mau="#b6cd8e" />
    <Cay x={640} k={0.95} />
    <Ghe x={-500} />
    <DenDuong x={160} sang={0.4} />
    {[-960, -640, -300, 20, 380].map((x, i) => (
      <g key={x} transform={`translate(${x} ${MAT_DAT_6 - 10})`}>
        <path d="M 0 0 V -26" stroke="#7f9c5a" strokeWidth={4} strokeLinecap="round" />
        <circle cy={-32} r={9} fill={['#f08a4b', '#f9c6c0', '#ffd54a'][i % 3]} stroke={N} strokeWidth={3.5} />
      </g>
    ))}
  </g>
);

/** Người đi bộ: dáng hạt đậu không mặt, chân tay đung đưa. (x, mặt đất) = bàn chân. */
export const NguoiDiBo = ({t, x, s = 2.6, mau = '#8fc9bd'}: {t: number; x: number; s?: number; mau?: string}) => {
  const ph = 2 * Math.PI * 1.7 * t;
  const doan = (goc: number, tx: number, ty: number, dai: number) => {
    const r = (goc * Math.PI) / 180;
    return `M ${tx} ${ty} L ${(tx + Math.sin(r) * dai).toFixed(1)} ${(ty + Math.cos(r) * dai).toFixed(1)}`;
  };
  const chan = (pha: number) => doan(30 * Math.sin(ph + pha), pha ? 8 : -8, -34, 34);
  const tay = (pha: number) => doan(36 * Math.sin(ph + pha + Math.PI), pha ? 22 : -22, -80, 32);
  const nhun = -3.5 * Math.abs(Math.sin(ph));
  const dau = (d: string, w: number, mn: number) => (
    <g>
      <path d={d} stroke={N} strokeWidth={w} strokeLinecap="round" fill="none" />
      <path d={d} stroke={mau} strokeWidth={mn} strokeLinecap="round" fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${MAT_DAT_6}) scale(${s})`}>
      <g transform={`translate(0 ${nhun}) rotate(3 0 -34)`}>
        {dau(chan(Math.PI), 13, 5)}
        {dau(tay(Math.PI), 11, 4)}
        <path d="M -25 -34 C -32 -64 -20 -100 0 -100 C 20 -100 32 -64 25 -34 C 12 -24 -12 -24 -25 -34 Z" fill={mau} stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M -14 -84 C -8 -92 6 -92 12 -86" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" />
        <circle cy={-122} r={19} fill={mau} stroke={N} strokeWidth={4.5} />
        {dau(chan(0), 13, 5)}
        {dau(tay(0), 11, 4)}
      </g>
    </g>
  );
};

/* ---------- gian hàng (mái che sọc) dùng chung ---------- */
const MaiChe = ({x0, x1, y}: {x0: number; x1: number; y: number}) => {
  const so = Math.round((x1 - x0) / 60);
  const w = (x1 - x0) / so;
  return (
    <g>
      {Array.from({length: so}, (_, i) => (
        <path key={i} d={`M ${x0 + i * w} ${y} H ${x0 + (i + 1) * w} V ${y + 44} q ${-w / 2} 22 ${-w} 0 Z`} fill={i % 2 ? '#fff4dc' : '#f08a4b'} stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
      ))}
      <rect x={x0 - 14} y={y - 28} width={x1 - x0 + 28} height={32} rx={10} fill="#d9a766" stroke={N} strokeWidth={5} />
    </g>
  );
};
const TuongGian = ({x0, x1, y0}: {x0: number; x1: number; y0: number}) => (
  <g>
    <rect x={x0} y={y0} width={x1 - x0} height={MAT_DAT_6 - y0} fill="#f7e4c4" stroke={N} strokeWidth={5} />
    {Array.from({length: Math.floor((x1 - x0) / 70)}, (_, i) => (
      <path key={i} d={`M ${x0 + 35 + i * 70} ${y0 + 10} V ${MAT_DAT_6 - 6}`} stroke="#ecd3a6" strokeWidth={4} />
    ))}
  </g>
);

/* ---------- trạm thuốc (trụ cột 3) ---------- */
const HOP_MAU = ['#9fd0f5', '#f6c453', '#b5d99c'];
/** Bút tiêm insulin đặt NẰM trên khay trong tủ: thân chữ nhật bo, nắp và núm vặn phẳng, hai chấm mắt trung tính; không đầu kim, không hướng vào ai. */
export const ButTiem = ({t, x, y, sang}: {t: number; x: number; y: number; sang: number}) => (
  <g transform={`translate(${x} ${y})`}>
    {sang > 0.02 && <ellipse cx={0} cy={-6} rx={150} ry={74} fill="url(#tg-keyglow)" opacity={sang} />}
    <rect x={-108} y={14} width={216} height={12} rx={5} fill="#c99a63" stroke={N} strokeWidth={4} />
    <rect x={-96} y={-30} width={192} height={44} rx={12} fill={MAU_TG.insulin} stroke={N} strokeWidth={4.5} />
    <rect x={-96} y={-30} width={64} height={44} rx={12} fill={MAU_TG.insulinSang} stroke={N} strokeWidth={4.5} />
    <rect x={-90} y={-38} width={58} height={9} rx={4} fill="#fff" stroke={N} strokeWidth={3} />
    <rect x={78} y={-26} width={22} height={36} rx={7} fill="#fff4dc" stroke={N} strokeWidth={4} />
    <rect x={-6} y={-24} width={54} height={14} rx={4} fill="#eaf6ff" stroke={N} strokeWidth={3} />
    <path d="M 6 -17 H 36" stroke={N} strokeWidth={2.5} strokeDasharray="4 5" />
    <Mat x={34} y={0} gap={28} r={7} t={t} seed={4} nhin={{x: 0, y: 0.1}} />
  </g>
);
const Hop = ({x, y, mau, sang}: {x: number; y: number; mau: string; sang: number}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + 0.1 * sang})`}>
    {sang > 0.02 && <circle cy={-34} r={64} fill="url(#tg-warm)" opacity={sang} />}
    <rect x={-27} y={-70} width={54} height={70} rx={8} fill={mau} stroke={N} strokeWidth={4.5} />
    <rect x={-17} y={-56} width={34} height={22} rx={4} fill="#fff" opacity={0.9} />
    <path d="M -11 -45 H 11 M -11 -39 H 5" stroke="#9aa9b8" strokeWidth={3} strokeLinecap="round" />
  </g>
);
const Lo = ({x, y, mau}: {x: number; y: number; mau: string}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-17} y={-64} width={34} height={64} rx={9} fill={mau} stroke={N} strokeWidth={4.5} />
    <rect x={-11} y={-78} width={22} height={16} rx={4} fill="#fff4dc" stroke={N} strokeWidth={4} />
    <rect x={-12} y={-46} width={24} height={20} rx={3} fill="#fff" opacity={0.85} />
  </g>
);
export const DongHoTuong = ({x, y, goc}: {x: number; y: number; goc: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={50} fill="#fffaf0" stroke={N} strokeWidth={5} />
    {Array.from({length: 12}, (_, i) => (
      <path key={i} d="M 0 -42 V -35" transform={`rotate(${i * 30})`} stroke={N} strokeWidth={i % 3 ? 2.5 : 4} strokeLinecap="round" />
    ))}
    <path d="M 0 0 V -28" stroke={N} strokeWidth={5} strokeLinecap="round" transform={`rotate(${goc / 12})`} />
    <path d="M 0 0 V -38" stroke={CAM_DAT} strokeWidth={4} strokeLinecap="round" transform={`rotate(${goc})`} />
    <circle r={5} fill={N} />
  </g>
);

/** Trạm thuốc: mái sọc, đèn treo, tủ hai cánh mở ra thấy các hộp thuốc và bút tiêm trên khay. moCua 0..1; den 0..1; penSang 0..1; hop = 3 giá trị 0..1 sáng từng hộp. */
export const TramThuoc = ({t, x0, moCua, den, penSang, hop, gocDongHo}: {t: number; x0: number; moCua: number; den: number; penSang: number; hop: number[]; gocDongHo: number}) => {
  const k = smooth(moCua);
  const L = x0 - 220;
  const R = x0 + 260;
  const tx = x0 - 150; // tủ rộng 300 từ tx tới tx + 300
  return (
    <g>
      <TuongGian x0={L} x1={R} y0={188} />
      <MaiChe x0={L - 12} x1={R + 12} y={150} />
      {/* đèn treo dưới mái */}
      <g transform={`translate(${x0 + 150} 196)`}>
        <path d="M 0 0 V 46" stroke={N} strokeWidth={4} />
        {den > 0.02 && <circle cy={86} r={200} fill="url(#tg-warm)" opacity={0.75 * den} />}
        <path d="M -26 100 C -26 70 -12 52 0 52 C 12 52 26 70 26 100 Z" fill="#f08a4b" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        <ellipse cy={102} rx={19} ry={9} fill={den > 0.5 ? '#fff0a0' : '#d9cfb8'} stroke={N} strokeWidth={4} />
      </g>
      {/* tủ */}
      <rect x={tx} y={250} width={300} height={430} rx={10} fill="#e3b783" stroke={N} strokeWidth={5.5} />
      <rect x={tx + 14} y={266} width={272} height={398} rx={6} fill={k > 0.05 ? '#fdf0d4' : '#c7a878'} stroke={N} strokeWidth={4} />
      {k > 0.05 && <rect x={tx + 14} y={266} width={272} height={398} rx={6} fill="url(#tg-warm)" opacity={0.18 + 0.5 * den} />}
      {[386, 516].map((y) => (
        <rect key={y} x={tx + 14} y={y} width={272} height={12} fill="#c99a63" stroke={N} strokeWidth={4} />
      ))}
      {k > 0.05 && (
        <g>
          {[0, 1, 2].map((i) => (
            <Hop key={i} x={tx + 66 + i * 84} y={386} mau={HOP_MAU[i]} sang={hop[i] ?? 0} />
          ))}
          <ButTiem t={t} x={tx + 150} y={498} sang={penSang} />
          <Lo x={tx + 60} y={664} mau="#b9d6ee" />
          <Lo x={tx + 110} y={664} mau="#f4c27a" />
          <Hop x={tx + 200} y={664} mau="#f9c6c0" sang={0} />
        </g>
      )}
      {/* hai cánh cửa quay về hai mép */}
      <g transform={`translate(${tx + 14} 0) scale(${1 - 0.9 * k} 1) translate(${-(tx + 14)} 0)`}>
        <rect x={tx + 14} y={266} width={136} height={398} rx={6} fill="#efc98f" stroke={N} strokeWidth={5} />
        <rect x={tx + 30} y={286} width={104} height={170} rx={6} fill="none" stroke="#c99a63" strokeWidth={4} />
        <circle cx={tx + 134} cy={470} r={7} fill={N} />
      </g>
      <g transform={`translate(${tx + 286} 0) scale(${1 - 0.9 * k} 1) translate(${-(tx + 286)} 0)`}>
        <rect x={tx + 150} y={266} width={136} height={398} rx={6} fill="#efc98f" stroke={N} strokeWidth={5} />
        <rect x={tx + 166} y={286} width={104} height={170} rx={6} fill="none" stroke="#c99a63" strokeWidth={4} />
        <circle cx={tx + 166} cy={470} r={7} fill={N} />
      </g>
      <DongHoTuong x={x0 + 215} y={346} goc={gocDongHo} />
      {/* vệt sáng ấm tràn xuống đất trước tủ khi đèn bật */}
      {den > 0.02 && <ellipse cx={x0 + 40} cy={690} rx={300} ry={26} fill="#fff0a0" opacity={0.45 * den} />}
    </g>
  );
};

/* ---------- trạm theo dõi (trụ cột 4) ---------- */
const BAR = [
  {mau: '#7db7e8', tu: 0.22, den: 0.58},
  {mau: '#f4a261', tu: 0.08, den: 0.42},
  {mau: '#9ccfc0', tu: 0.4, den: 0.78},
];
/** Bảng mục tiêu: hai dòng chữ (HbA1c, dưới 7%) và ba thanh mục tiêu mỗi người một khác (cá thể hoá). */
const BangMucTieu = ({t, cx, cy}: {t: number; cx: number; cy: number}) => {
  const vao = pop(t, T6.duoi7 - 0.2);
  const thanh = hien(t, T6.caThe, 0.5);
  const chon = hien(t, T6.hoi - 0.2, 0.4);
  if (vao <= 0.01) return null;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${vao * 0.92})`}>
      <rect x={-210} y={-136} width={420} height={272} rx={18} fill="#3b2a1e" opacity={0.14} transform="translate(8 10)" />
      <rect x={-210} y={-136} width={420} height={272} rx={18} fill="#e8c58e" stroke={N} strokeWidth={6} />
      <rect x={-194} y={-120} width={388} height={240} rx={12} fill="none" stroke="#b98a4e" strokeWidth={4} />
      <text x={-180} y={-66} fontFamily={FONT} fontWeight={800} fontSize={52} fill={CAM_DAT}>
        {C.bienMucTieu.dong1}
      </text>
      <text x={-180} y={-14} fontFamily={FONT} fontWeight={800} fontSize={44} fill={N}>
        {C.bienMucTieu.dong2}
      </text>
      {BAR.map((b, i) => {
        const y = 36 + i * 30;
        const a = thanh;
        const noi = i === 1 ? chon : 0;
        return (
          <g key={i} opacity={i === 0 ? 1 : a}>
            <circle cx={-170} cy={y} r={9} fill={b.mau} stroke={N} strokeWidth={3} />
            <rect x={-146} y={y - 8} width={330} height={16} rx={8} fill="#fffaf0" stroke={N} strokeWidth={3} />
            <rect x={-146 + 330 * b.tu} y={y - 8} width={330 * (b.den - b.tu)} height={16} rx={8} fill={noi > 0.5 ? '#6fcf97' : '#bfe3cf'} stroke={N} strokeWidth={noi > 0.5 ? 4 : 3} />
          </g>
        );
      })}
      <path d="M -150 120 V 136 M 150 120 V 136" stroke={N} strokeWidth={5} />
    </g>
  );
};
const Cuon = ({x, y}: {x: number; y: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -64 0 L 0 -12 L 64 0 V 14 L 0 2 L -64 14 Z" fill="#fff" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M 0 -12 V 2" stroke={N} strokeWidth={3.5} />
    <path d="M -50 4 L -34 -2 L -22 6 L -6 -6" fill="none" stroke="#2e9e6b" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 10 -4 L 26 2 L 36 -4 L 52 2" fill="none" stroke="#f08a4b" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** Trạm theo dõi: mái sọc, bàn có máy đo và sổ ghi, bảng mục tiêu HbA1c trên tường. */
export const TramDo = ({t, x0}: {t: number; x0: number}) => {
  const L = x0 - 250;
  const R = x0 + 250;
  const may = pop(t, T6.bonLa);
  return (
    <g>
      <TuongGian x0={L} x1={R} y0={188} />
      <MaiChe x0={L - 12} x1={R + 12} y={150} />
      <BangMucTieu t={t} cx={x0} cy={356} />
      {/* bàn */}
      {[-210, 210].map((dx) => (
        <rect key={dx} x={x0 + dx - 14} y={604} width={28} height={76} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      ))}
      <rect x={x0 - 250} y={576} width={500} height={34} rx={10} fill="#e3b783" stroke={N} strokeWidth={5.5} />
      <g transform={`translate(${x0 - 150} 576) scale(${may * 0.9})`}>
        <g transform="translate(0 -52)">
          <IconMay sang={1} />
        </g>
      </g>
      <g transform={`translate(${x0 + 60} 576) scale(${may})`}>
        <Cuon x={0} y={-12} />
      </g>
      <g transform={`translate(${x0 + 180} 576) scale(${may})`}>
        <rect x={-30} y={-34} width={60} height={34} rx={8} fill="#fff4dc" stroke={N} strokeWidth={4.5} />
        <path d="M -16 -20 H 16" stroke="#d9cfb8" strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ---------- tủ lạnh dán lịch khám ---------- */
const CAL = {cx: 2160, cy: 250, w: 400, h: 380};
export const O_LICH = [
  {id: 'mat', x: -125, y: -32, tu: () => T6.mat},
  {id: 'than', x: 0, y: -32, tu: () => T6.than},
  {id: 'banChan', x: 125, y: -32, tu: () => T6.banChan},
  {id: 'huyetAp', x: -62, y: 112, tu: () => T6.huyetAp},
  {id: 'moMau', x: 62, y: 112, tu: () => T6.moMau},
] as const;
/** vị trí (thế giới) của một ô lịch, để gắn nhãn */
export const viTriOLich = (id: string) => {
  const o = O_LICH.find((x) => x.id === id)!;
  return {x: CAL.cx + o.x, y: CAL.cy + o.y};
};
const ICON_LICH = [<IconMat key="m" />, <IconXetNghiem key="t" />, <IconBanChan key="b" />, <IconHuyetAp key="h" />, <IconMoMau key="mm" />];
/** Tủ lạnh có tờ lịch dán lên cửa, năm ô khám tích dần theo lời. */
export const TuLanh = ({t}: {t: number}) => {
  const lichVao = pop(t, T6.khamDinhKy - 1.1);
  return (
    <g>
      <rect x={1930} y={20} width={460} height={662} rx={30} fill="#dfeaf2" stroke={N} strokeWidth={6} />
      <rect x={1948} y={36} width={424} height={450} rx={20} fill="#eef5fa" stroke={N} strokeWidth={4.5} />
      <rect x={1948} y={498} width={424} height={170} rx={20} fill="#eef5fa" stroke={N} strokeWidth={4.5} />
      <rect x={2346} y={96} width={14} height={92} rx={6} fill="#9db1c4" stroke={N} strokeWidth={4} />
      <rect x={2346} y={540} width={14} height={80} rx={6} fill="#9db1c4" stroke={N} strokeWidth={4} />
      <path d="M 1968 52 C 2060 44 2200 44 2350 52" stroke="#fff" strokeOpacity={0.6} strokeWidth={6} strokeLinecap="round" fill="none" />
      {/* nam châm */}
      {[
        [1976, 64, '#f08a4b'],
        [2344, 64, '#2e9e6b'],
      ].map(([x, y, m]) => (
        <circle key={x as number} cx={x as number} cy={y as number} r={11} fill={m as string} stroke={N} strokeWidth={4} />
      ))}
      {lichVao > 0.01 && (
        <g transform={`translate(${CAL.cx} ${CAL.cy}) rotate(-1.2) scale(${lichVao})`}>
          <rect x={-CAL.w / 2} y={-CAL.h / 2} width={CAL.w} height={CAL.h} rx={14} fill="#3b2a1e" opacity={0.15} transform="translate(8 10)" />
          <rect x={-CAL.w / 2} y={-CAL.h / 2} width={CAL.w} height={CAL.h} rx={14} fill="#fffdf6" stroke={N} strokeWidth={5.5} />
          <path d={`M ${-CAL.w / 2} ${-CAL.h / 2 + 18} Q ${-CAL.w / 2} ${-CAL.h / 2} ${-CAL.w / 2 + 18} ${-CAL.h / 2} H ${CAL.w / 2 - 18} Q ${CAL.w / 2} ${-CAL.h / 2} ${CAL.w / 2} ${-CAL.h / 2 + 18} V ${-CAL.h / 2 + 70} H ${-CAL.w / 2} Z`} fill="#f08a4b" stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
          <text x={0} y={-CAL.h / 2 + 52} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#fffdf6">
            {C.lichKham}
          </text>
          {[-90, 90].map((x) => (
            <circle key={x} cx={x} cy={-CAL.h / 2 + 4} r={9} fill="#fff" stroke={N} strokeWidth={4} />
          ))}
          {O_LICH.map((o, i) => {
            const tu = o.tu();
            const dangNoi = t >= tu - 0.05 && t < tu + 1.4;
            const tich = pop(t, tu + 0.7);
            return (
              <g key={o.id} transform={`translate(${o.x} ${o.y})`}>
                <rect x={-54} y={-62} width={108} height={124} rx={14} fill={dangNoi ? '#fff0c4' : '#fffaf0'} stroke={N} strokeWidth={dangNoi ? 5.5 : 4} />
                <g transform={`translate(0 -14) scale(${0.72 * (dangNoi ? 1.08 : 1)})`}>{ICON_LICH[i]}</g>
                {(() => {
                  const n = NHAN6.find((x) => x.id === o.id)!;
                  const a = Math.min(1, pop(t, n.tu)) * (1 - smooth((t - (n.den - 0.3)) / 0.3));
                  return a > 0.02 ? (
                    <text x={0} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={21} fill={N} stroke="#fffdf6" strokeWidth={4} paintOrder="stroke" opacity={a}>
                      {n.text}
                    </text>
                  ) : (
                    <rect x={-30} y={38} width={60} height={9} rx={4.5} fill="#d9cfb8" />
                  );
                })()}
                {tich > 0.01 && (
                  <g transform={`translate(30 -48) scale(${tich * 0.5})`}>
                    <DauTich />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

/* ---------- biển cảnh báo nhẹ (thuyên giảm không phải khỏi hẳn) ---------- */
export const BienCanhBao = ({t, cx}: {t: number; cx: number}) => {
  const s = pop(t, T6.nhung + 0.2) * (1 - smooth((t - (T6.tiemChung - 0.5)) / 0.3));
  if (s <= 0.01) return null;
  const nhip = 1 + 0.03 * Math.sin(t * 3.2);
  return (
    <g transform={`translate(${cx} ${MAT_DAT_6}) scale(${s}) translate(${-cx} ${-MAT_DAT_6})`}>
      <rect x={cx - 7} y={MAT_DAT_6 - 150} width={14} height={150} rx={4} fill="#c99a63" stroke={N} strokeWidth={4.5} />
      <g transform={`translate(${cx} ${MAT_DAT_6 - 210}) scale(${nhip})`}>
        <rect x={-160} y={-72} width={320} height={144} rx={20} fill="#f6c453" stroke={N} strokeWidth={5.5} />
        <circle cx={-110} cy={-4} r={28} fill="#fffaf0" stroke={N} strokeWidth={4.5} />
        <path d="M -110 -22 V -2 M -110 8 V 10" stroke={N} strokeWidth={6} strokeLinecap="round" />
        <text x={-64} y={-8} fontFamily={FONT} fontWeight={800} fontSize={36} fill={N}>
          {C.bienCanhBao.dong1}
        </text>
        <text x={-64} y={34} fontFamily={FONT} fontWeight={800} fontSize={38} fill={N}>
          {C.bienCanhBao.dong2}
        </text>
      </g>
    </g>
  );
};

/* ---------- phòng khám: cửa sáng đèn, bóng bác sĩ (không chân dung), bảng lời khuyên ---------- */
const X_PK = 3760;
export const PhongKham = ({t}: {t: number}) => {
  const bac = pop(t, T6.bacSi9);
  const sang = hien(t, T6.bacSi9 - 0.3, 0.8);
  const th = tho(t, 3, 0.012);
  return (
    <g>
      {/* toà nhà */}
      <rect x={X_PK - 290} y={290} width={580} height={392} fill="#fdf0d4" stroke={N} strokeWidth={5.5} />
      {Array.from({length: 8}, (_, i) => (
        <path key={i} d={`M ${X_PK - 250 + i * 72} 300 V 672`} stroke="#f1dfb6" strokeWidth={4} />
      ))}
      <rect x={X_PK - 310} y={262} width={620} height={36} rx={10} fill="#f08a4b" stroke={N} strokeWidth={5.5} />
      <circle cx={X_PK} cy={196} r={56} fill="#fff" stroke={N} strokeWidth={5.5} />
      <path d={`M ${X_PK - 8} 156 H ${X_PK + 8} V 182 H ${X_PK + 32} V 198 H ${X_PK + 8} V 224 H ${X_PK - 8} V 198 H ${X_PK - 32} V 182 H ${X_PK - 8} Z`} fill={CAM_DAT} stroke={N} strokeWidth={3} strokeLinejoin="round" />
      {/* cửa vòm sáng đèn */}
      <path d={`M ${X_PK - 90} 682 V 500 C ${X_PK - 90} 420 ${X_PK + 90} 420 ${X_PK + 90} 500 V 682 Z`} fill="#c7a878" stroke={N} strokeWidth={6} />
      <path d={`M ${X_PK - 76} 682 V 504 C ${X_PK - 76} 440 ${X_PK + 76} 440 ${X_PK + 76} 504 V 682 Z`} fill="#ffe9a6" />
      <ellipse cx={X_PK} cy={560} rx={150} ry={170} fill="url(#tg-warm)" opacity={0.55 * sang} />
      {bac > 0.01 && (
        <g transform={`translate(${X_PK} 682) scale(${bac * th})`} opacity={0.92}>
          <path d="M -44 0 C -48 -50 -40 -96 0 -98 C 40 -96 48 -50 44 0 Z" fill={N} />
          <circle cy={-126} r={30} fill={N} />
          <path d="M -12 -96 L 0 -62 L 12 -96" fill="#fff" opacity={0.85} />
        </g>
      )}
      {[-210, 210].map((dx) => (
        <g key={dx}>
          <rect x={X_PK + dx - 52} y={380} width={104} height={110} rx={12} fill={tronNen(sang)} stroke={N} strokeWidth={5} />
          <path d={`M ${X_PK + dx - 52} 435 H ${X_PK + dx + 52} M ${X_PK + dx} 380 V 490`} stroke={N} strokeWidth={3.5} />
        </g>
      ))}
      {/* bảng lời khuyên đứng trước cửa */}
      <BangLoiKhuyen t={t} x={X_PK - 490} />
    </g>
  );
};
const tronNen = (k: number) => (k > 0.5 ? '#fff0c4' : '#cfe2f1');
/** Bảng ba biểu tượng: tiêm chủng (khiên), thai kỳ (nôi), thuốc lá (biển cấm). */
const BangLoiKhuyen = ({t, x}: {t: number; x: number}) => {
  const muc = [
    {tu: T6.tiemChung, icon: <IconKhien />},
    {tu: T6.thaiKy, icon: <IconNoi />},
    {tu: T6.thuocLa, icon: <IconCamHut />},
  ];
  const vao = pop(t, T6.tiemChung - 0.3);
  if (vao <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${MAT_DAT_6}) scale(${vao}) translate(${-x} ${-MAT_DAT_6})`}>
      <rect x={x - 150} y={540} width={12} height={140} rx={4} fill="#c99a63" stroke={N} strokeWidth={4.5} />
      <rect x={x + 138} y={540} width={12} height={140} rx={4} fill="#c99a63" stroke={N} strokeWidth={4.5} />
      <rect x={x - 190} y={380} width={380} height={170} rx={18} fill="#fffdf6" stroke={N} strokeWidth={5.5} />
      {muc.map((m, i) => {
        const k = pop(t, m.tu);
        const dangNoi = t >= m.tu - 0.05 && t < m.tu + 1.5;
        return (
          <g key={i} transform={`translate(${x - 118 + i * 118} 465) scale(${k * (dangNoi ? 1.12 : 1) * 0.92})`}>
            <circle r={56} fill={dangNoi ? '#fff0c4' : '#f3e7d0'} stroke={N} strokeWidth={4.5} />
            <g transform="scale(0.82)">{m.icon}</g>
          </g>
        );
      })}
    </g>
  );
};

/** mặt đất bên phải ngôi nhà tế bào (vỉa hè + đất), vẽ trước nhà */
export const NenDatPhai = () => (
  <g>
    <rect x={2400} y={680} width={3600} height={900} fill="url(#tg-dat)" />
    <rect x={2400} y={662} width={3600} height={22} rx={8} fill="#f6e8c6" stroke={N} strokeWidth={4.5} />
    <path d="M 2480 673 H 5900" stroke="#e0cd9f" strokeWidth={5} strokeDasharray="50 70" strokeLinecap="round" />
  </g>
);

export {XANH_LA};
