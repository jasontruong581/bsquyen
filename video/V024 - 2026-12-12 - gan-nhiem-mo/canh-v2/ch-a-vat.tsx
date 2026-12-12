/* VẬT RIÊNG của khe A (Chương 0, 1, 8) cho V024 "Gan nhiễm mỡ": trên bàn giấy (hạt đậu, lá gan phác chì, tờ siêu âm trống tên, ống máu, máy đo, tờ lịch, lịch theo dõi, bút chì lăn) và trong Phố gan (biển gỗ có áo gile, biển tên, biển số liệu, trạm ven đường).
   Cũng re-export nền bàn, tờ tranh HTML, dòng mực của V022 để các tệp khe A chỉ nhập từ đây. Không có virus (V024 không có virus), không đỏ báo động, không vật nào có mắt hay nét mặt.
   Mọi đồ nhận (x, y) là tâm (hoặc đáy nếu ghi), s là tỉ lệ, `vien` là màu nét (mặc định mực nâu của bàn giấy; truyền navy khi đặt trong Phố gan). Chuyển động tính từ giây t, không giữ trạng thái giữa các khung. */
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {MAU_TG, smooth} from '../../src/dai/the-gioi';
import {ButChi, MAU_GIAY, NetMuc, VongMuc, muot, tien} from '../../src/dai/giay';
import {AnhDen, BanGiayDefsTong, BanNenA, DongMuc, TienCanhBan, TranhHtml, nayRa} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-a-hinh';
import {AoGile, DoiGiay, DongHoKim, RauCa} from './bieu-tuong-gan-mo';
import {CHU_A} from './chu-a';

export {AnhDen, BanGiayDefsTong, BanNenA, DongMuc, TienCanhBan, TranhHtml, nayRa, muot, tien};

const MUC = MAU_GIAY.muc;
const N = MAU_TG.navy;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ---------- hạt đậu nét chì (c0-1): không mắt, không mặt ---------- */
const DAU = 'M -62 -8 C -64 -46 -18 -60 16 -50 C 54 -42 68 -6 54 24 C 40 52 -8 54 -36 42 C -54 34 -60 14 -62 -8 Z';
/** Hạt đậu mờ nét chì. p 0..1 = nét chì vẽ dần; warm 0..1 = ấm lên bằng vầng sáng kem vàng (minh hoạ, không phải màu bệnh). (x, y) là tâm. */
export const HatDau = ({x, y, s = 1, goc = 0, p = 1, warm = 0, op = 1}: {x: number; y: number; s?: number; goc?: number; p?: number; warm?: number; op?: number}) => {
  const w = clamp01(warm);
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`} opacity={op}>
      <defs>
        <radialGradient id="ga-vang" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#FFE9A8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
        <clipPath id="ga-dau">
          <path d={DAU} />
        </clipPath>
      </defs>
      {w > 0.01 && <circle r={150} fill="url(#ga-vang)" opacity={w} />}
      <path d={DAU} fill={w > 0.5 ? '#F8E7B0' : '#EFE5CE'} opacity={0.65 * clamp01(p * 2)} />
      <g clipPath="url(#ga-dau)" opacity={0.45 * p}>
        {Array.from({length: 12}, (_, i) => (
          <path key={i} d={`M ${-70 + i * 12} 70 L ${-40 + i * 12} -70`} stroke="#8d8b94" strokeWidth={2} strokeLinecap="round" />
        ))}
      </g>
      <NetMuc d={DAU} p={p} mau="#6f6d78" w={4} />
      <path d="M -30 -26 Q -10 -36 14 -32" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5 * p} />
    </g>
  );
};

/* ---------- lá gan phác bằng bút chì (c0-2) ---------- */
const THAN = (w: number) => {
  const h = 0.62 * w;
  /* soi gương theo trục x: thuỳ phải lớn nằm bên TRÁI màn hình (gan nằm ở bên phải cơ thể người đối diện), thuỳ trái thon dần sang phải */
  const P = (a: number, b: number) => `${(-a * w).toFixed(1)} ${(b * h).toFixed(1)}`;
  return {
    than: `M ${P(-0.5, 0.08)} C ${P(-0.38, -0.2)} ${P(-0.15, -0.42)} ${P(0.12, -0.46)} C ${P(0.34, -0.5)} ${P(0.52, -0.3)} ${P(0.5, -0.02)} C ${P(0.48, 0.22)} ${P(0.38, 0.44)} ${P(0.18, 0.46)} C ${P(0.08, 0.47)} ${P(0.03, 0.4)} ${P(0, 0.3)} C ${P(-0.08, 0.36)} ${P(-0.3, 0.3)} ${P(-0.5, 0.08)} Z`,
    khe: `M ${P(0, 0.3)} C ${P(0.01, 0.1)} ${P(0.03, -0.15)} ${P(0.1, -0.38)}`,
    h,
  };
};
/** Đường viền lá gan (cùng dáng LaGan của vat-gan) trong toạ độ quanh tâm, rộng w: dùng để vẽ nét mực bao con phố ở c1-1 */
export const duongVienGan = (w: number) => THAN(w).than;

/** Lá gan phác bằng bút chì: viền chì xám, vài nét tô chéo; thở nhẹ 1,5%. Phẳng, không mặt. */
export const LaGanChi = ({x, y, w = 560, t = 0, p = 1}: {x: number; y: number; w?: number; t?: number; p?: number}) => {
  const {than, khe} = THAN(w);
  const th = 1 + 0.015 * Math.sin(t * 1.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${th})`}>
      <defs>
        <clipPath id="lg-chi-a">
          <path d={than} />
        </clipPath>
      </defs>
      <path d={than} fill="#efe3c9" opacity={0.6 * p} />
      <g clipPath="url(#lg-chi-a)" opacity={0.5 * p}>
        {Array.from({length: 26}, (_, i) => (
          <path key={i} d={`M ${-w * 0.55 + i * 0.045 * w} ${w * 0.4} L ${-w * 0.55 + i * 0.045 * w + w * 0.3} ${-w * 0.4}`} stroke="#8d8b94" strokeWidth={2.2} strokeLinecap="round" />
        ))}
      </g>
      <NetMuc d={than} p={p} mau="#5d5b66" w={5} />
      <NetMuc d={khe} p={Math.max(0, p * 1.4 - 0.4)} mau="#5d5b66" w={4} />
    </g>
  );
};

/* ---------- tờ kết quả siêu âm trống tên người (c0-3) ---------- */
/** Nội dung tờ kết quả siêu âm (vẽ trong ToGiay cỡ w x h): thanh tiêu đề xám, các dòng xám, một dòng in "Gan nhiễm mỡ" được khoanh tròn bằng mực khi `khoanh` chạy 0..1. Không tên người, không chữ ký, không số. */
export const NoiDungSieuAm = ({w, h, khoanh = 0}: {w: number; h: number; khoanh?: number}) => {
  const yDong = [0.225, 0.275, 0.69, 0.74];
  return (
    <g>
      <rect x={60} y={50} width={w * 0.42} height={34} rx={8} fill="#9aa3ad" opacity={0.45} />
      <rect x={w - 60 - 150} y={50} width={150} height={34} rx={8} fill="#9aa3ad" opacity={0.3} />
      <path d={`M 60 ${h * 0.17} H ${w - 60}`} stroke="#9aa3ad" strokeWidth={3} opacity={0.5} />
      {yDong.map((r, i) => (
        <rect key={i} x={60} y={h * r} width={w * (i === 3 ? 0.4 : 0.7 - i * 0.06)} height={20} rx={6} fill="#9aa3ad" opacity={0.3} />
      ))}
      <text x={70} y={h * 0.82 + 14} fontFamily={FONT} fontWeight={700} fontSize={50} fill="#5d6773" opacity={0.7}>
        {CHU_A.a_tieuDe}
      </text>
      <VongMuc cx={70 + 178} cy={h * 0.82} rx={222} ry={50} seed={4} p={khoanh} mau="#5a4636" w={6} />
    </g>
  );
};

/* ---------- đồ nhỏ trên bàn: ống máu, máy đo, tờ lịch, lịch theo dõi ---------- */
type Do = {x: number; y: number; s?: number; vien?: string; op?: number};

/** Ống máu trong giá gỗ (ống mẫu hồng đào nhạt, nghiêng nhẹ, nắp xanh đậm, nhãn trắng); giá có hai lỗ, ống thứ hai thấp hơn. Tâm giá ở (x, y). */
export const OngMau = ({x, y, s = 1, vien = MUC, op = 1}: Do) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={6} cy={78} rx={96} ry={10} fill={vien} opacity={0.14} />
    {[
      {dx: 22, th: -5, dai: 132, mau: '#f4bfa8'},
      {dx: -28, th: 4, dai: 96, mau: '#f6cbb6'},
    ].map((o, i) => (
      <g key={i} transform={`translate(${o.dx} 36) rotate(${o.th})`}>
        <path d={`M -19 ${-o.dai} V -6 A 19 19 0 0 0 19 -6 V ${-o.dai} Z`} fill="#f2f7f7" stroke={vien} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={`M -15 ${-o.dai * 0.5} H 15 V -6 A 15 15 0 0 1 -15 -6 Z`} fill={o.mau} />
        <rect x={-23} y={-o.dai - 20} width={46} height={22} rx={6} fill="#1f4d6b" stroke={vien} strokeWidth={4} />
        <rect x={-14} y={-o.dai * 0.5 - 24} width={28} height={22} rx={3} fill="#fffaf0" stroke={vien} strokeWidth={2.5} />
        <path d={`M -11 ${-o.dai + 6} V ${-o.dai * 0.7}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      </g>
    ))}
    <rect x={-84} y={36} width={168} height={42} rx={9} fill="#d9b27a" stroke={vien} strokeWidth={5} />
    <path d="M -70 46 H 70" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} />
  </g>
);

/** Máy đo độ xơ cứng gan: khối tay cầm bo tròn, màn hình trống (một đường sóng, KHÔNG số), đầu đo tròn; không thương hiệu, không dây dài, không kim. Tâm ở giữa thân. */
export const MayDoXoCung = ({x, y, s = 1, vien = MUC, op = 1, song = 0}: Do & {song?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={4} cy={112} rx={78} ry={9} fill={vien} opacity={0.14} />
    <rect x={-56} y={-98} width={112} height={196} rx={32} fill="#cfe0ec" stroke={vien} strokeWidth={5} />
    <rect x={-38} y={-78} width={76} height={58} rx={11} fill="#fff8e8" stroke={vien} strokeWidth={4} />
    <path d="M -28 -48 q 10 -18 20 0 t 20 0 t 16 0" fill="none" stroke="#5fb5aa" strokeWidth={4.5} strokeLinecap="round" />
    <circle cx={0} cy={14} r={12} fill="#f3dc97" stroke={vien} strokeWidth={3.5} />
    <path d="M -34 48 H 34 M -34 66 H 34" stroke={vien} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
    <rect x={-42} y={96} width={84} height={26} rx={13} fill="#9fb3c8" stroke={vien} strokeWidth={4.5} />
    {song > 0.02 &&
      [0, 1].map((i) => (
        <path key={i} d={`M ${-30 - i * 12} ${138 + i * 14} q 30 14 60 0`} fill="none" stroke="#5fb5aa" strokeWidth={4} strokeLinecap="round" opacity={song * (1 - i * 0.4)} />
      ))}
    <path d="M -44 -84 Q -50 -40 -46 0" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Tờ lịch xé có chữ năm lớn (2023). Tâm ở (x, y). */
export const LichNam = ({x, y, s = 1, vien = MUC, op = 1, chu}: Do & {chu: string}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={4} cy={92} rx={80} ry={9} fill={vien} opacity={0.14} />
    <rect x={-74} y={-84} width={148} height={170} rx={10} fill="#fff9ea" stroke={vien} strokeWidth={5} />
    <rect x={-74} y={-84} width={148} height={40} rx={10} fill="#e8a877" stroke={vien} strokeWidth={5} />
    {[-34, 34].map((dx) => (
      <rect key={dx} x={dx - 5} y={-98} width={10} height={28} rx={5} fill="#d6dde0" stroke={vien} strokeWidth={3.5} />
    ))}
    <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={vien}>
      {chu}
    </text>
    <path d="M -44 56 H 44" stroke={vien} strokeWidth={3} strokeLinecap="round" opacity={0.3} />
  </g>
);

/** Lịch theo dõi: tờ lịch xanh ngọc có lưới ô và dấu tích xanh; hai khuyên trên. Tâm ở (x, y). tich 0..1 vẽ dấu tích dần. */
export const LichTheoDoi = ({x, y, s = 1, vien = MUC, op = 1, tich = 1}: Do & {tich?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={4} cy={70} rx={66} ry={9} fill={vien} opacity={0.14} />
    <rect x={-56} y={-62} width={112} height={128} rx={10} fill="#fff9ea" stroke={vien} strokeWidth={5} />
    <rect x={-56} y={-62} width={112} height={32} rx={10} fill="#5fb5aa" stroke={vien} strokeWidth={5} />
    {[-30, 30].map((dx) => (
      <rect key={dx} x={dx - 5} y={-76} width={10} height={26} rx={5} fill="#d6dde0" stroke={vien} strokeWidth={3.5} />
    ))}
    {[0, 1].flatMap((r) => [0, 1, 2].map((c) => ({r, c}))).map(({r, c}) => (
      <rect key={`${r}${c}`} x={-42 + c * 31} y={-20 + r * 28} width={22} height={18} rx={3} fill="none" stroke={vien} strokeWidth={2.6} opacity={0.5} />
    ))}
    <NetMuc d="M -22 42 L -6 56 L 28 14" p={tich} mau="#2e7d5b" w={8} />
  </g>
);

/* ---------- bút chì lăn ngang tiền cảnh (toạ độ màn hình) ---------- */
/** Bút chì lăn từ phải sang trái ở mép trên màn hình trong [tu, den]: trượt kèm xoay nhẹ như đang lăn */
export const ButChiLan = ({t, tu, den, y = 150}: {t: number; tu: number; den: number; y?: number}) => {
  if (t < tu || t > den) return null;
  const k = (t - tu) / (den - tu);
  const x = 2050 - 2050 * k;
  const op = Math.min(muot(t, tu, 0.3), 1 - muot(t, den - 0.3, 0.3));
  return <ButChi x={x} y={y + 12 * Math.sin(k * 6.3)} goc={-12 + 22 * Math.sin(k * 9)} s={1.1} op={op} />;
};

/** Vật trượt vào từ phía phải (cách chỗ đáp `tuXa` px) rồi đáp xuống kèm một nhịp nảy nhẹ: trả x, độ nảy dọc (px) và độ hiện */
export const truotVao = (t: number, tu: number, dur: number, xDen: number, tuXa: number) => {
  const k = tien(t, tu, dur);
  const e = 1 - Math.pow(1 - k, 3);
  const nay = k > 0.85 ? Math.sin(((k - 0.85) / 0.15) * Math.PI) * 5 : 0;
  return {x: xDen + (1 - e) * tuXa, nay, op: Math.min(1, k * 6)};
};

/* =========================== Vật trong Phố gan =========================== */

/** Biển gỗ đứng ven đường có áo gile nét mực (c1-2). (x, y) = giữa đáy hai chân; hien 0..1 nảy lên; diem 0..1 điểm sáng nhẹ ở phía GAN NẰM:
 *  gan nằm bên phải cơ thể = bên TRÁI màn hình khi nhìn thẳng vào áo gile (AoGile đã đặt điểm sáng đúng phía đó). */
export const BienGile = ({x, y, w, h, chan, hien = 1, diem = 0, t = 0}: {x: number; y: number; w: number; h: number; chan: number; hien?: number; diem?: number; t?: number}) => {
  if (hien <= 0.01) return null;
  const pop = Math.min(1.06, popScale(hien * 0.6)) ;
  const yb = -chan - h; // mép trên bảng
  return (
    <g transform={`translate(${x} ${y}) scale(${hien >= 1 ? 1 : pop})`} opacity={clamp01(hien * 3)}>
      <ellipse cx={4} cy={6} rx={w * 0.55} ry={10} fill={N} opacity={0.15} />
      {[-0.32, 0.32].map((u) => (
        <rect key={u} x={u * w - 14} y={-chan - 10} width={28} height={chan + 10} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      ))}
      <rect x={-w / 2 + 8} y={yb + 12} width={w} height={h} rx={20} fill={N} opacity={0.15} />
      <rect x={-w / 2} y={yb} width={w} height={h} rx={20} fill="#e8c58e" stroke={N} strokeWidth={6} />
      <rect x={-w / 2 + 14} y={yb + 14} width={w - 28} height={h - 28} rx={12} fill="#fbf1e1" stroke="#b98a4e" strokeWidth={4} />
      <AoGile x={0} y={-chan - 34 + Math.sin(t * 1.2) * 1.5} s={1.5} diem={diem} />
    </g>
  );
};

/** Biển chỉ đường hình mũi tên (c1-3). (x, y) = tâm biển; huong 'phai' | 'trai'; mau nền, chuMau chữ; sang 0..1 độ sáng; op độ mờ. */
export const BienTen = ({x, y, w = 430, h = 124, chu, huong, mau, chuMau = N, op = 1, goc = 0, co = 1}: {x: number; y: number; w?: number; h?: number; chu: string; huong: 'phai' | 'trai'; mau: string; chuMau?: string; op?: number; goc?: number; co?: number}) => {
  const d = huong === 'phai' ? `M ${-w / 2} ${-h / 2} H ${w / 2 - 36} L ${w / 2} 0 L ${w / 2 - 36} ${h / 2} H ${-w / 2} Z` : `M ${w / 2} ${-h / 2} H ${-w / 2 + 36} L ${-w / 2} 0 L ${-w / 2 + 36} ${h / 2} H ${w / 2} Z`;
  const dx = huong === 'phai' ? -10 : 10;
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${co})`} opacity={op}>
      <path d={d} transform="translate(8 10)" fill={N} opacity={0.15} />
      <path d={d} fill={mau} stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
      <text x={dx} y={h * 0.18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={Math.round(h * 0.6)} fill={chuMau}>
        {chu}
      </text>
    </g>
  );
};

/** Cột chỉ đường (cọc gỗ cao `cao`, đáy ở (x, y)). */
export const CotChiDuong = ({x, y, cao}: {x: number; y: number; cao: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={6} cy={4} rx={56} ry={10} fill={N} opacity={0.15} />
    <rect x={-17} y={-cao} width={34} height={cao} rx={8} fill="#c99a63" stroke={N} strokeWidth={5} />
    <circle cx={0} cy={-cao - 8} r={13} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
  </g>
);

/** Biển số liệu lớn trên đồi (c1-4): bàn gỗ, một số lớn, một dòng phụ và hai dòng nguồn (cỡ chữ nguồn theo máy quay để luôn khoảng 30 px trên màn hình). */
export const BienSoLieu = ({x, y, w, h, t, tu, z}: {x: number; y: number; w: number; h: number; t: number; tu: number; z: number}) => {
  const f = 30 / Math.max(0.5, z);
  const dap = Math.min(1.06, popScale(t - tu));
  const phu = clamp01((t - (tu + 1.4)) / 0.5);
  const nguon = smooth(clamp01((t - tu) / 0.6));
  // máy quay xuống đường (c1-5): biển mờ đi khi rời
  return (
    <g>
      <rect x={x - w / 2 + 70} y={y + h / 2 - 6} width={34} height={700 - (y + h / 2) + 6} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={x + w / 2 - 104} y={y + h / 2 - 6} width={34} height={700 - (y + h / 2) + 6} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={x - w / 2 + 12} y={y - h / 2 + 16} width={w} height={h} rx={22} fill={N} opacity={0.15} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={22} fill="#e8c58e" stroke={N} strokeWidth={7} />
      <rect x={x - w / 2 + 16} y={y - h / 2 + 16} width={w - 32} height={h - 32} rx={14} fill="none" stroke="#b98a4e" strokeWidth={4} />
      <rect x={x - w / 2 + 50} y={y - h / 2 + 46} width={w - 100} height={230} rx={16} fill="#f3d9a4" stroke={N} strokeWidth={5} />
      <g transform={`translate(${x} ${y - h / 2 + 200}) scale(${dap})`} opacity={dap > 0.01 ? 1 : 0}>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={150} fill={N}>
          {CHU_A.a_so25}
        </text>
      </g>
      <g opacity={phu}>
        <text x={x} y={y - h / 2 + 330} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={82} fill="#4a2f10">
          {CHU_A.a_nguoiLon}
        </text>
      </g>
      <g opacity={nguon}>
        <text x={x} y={y + h / 2 - 78} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={f * 1.05} fill="#4a2f10">
          {CHU_A.a_nguon1}
        </text>
        <text x={x} y={y + h / 2 - 78 + f * 1.45} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={f * 1.05} fill="#4a2f10">
          {CHU_A.a_nguon2}
        </text>
      </g>
    </g>
  );
};

/** Trạm nhỏ ven đường: quầy kem, mái hiên, đồ minh hoạ trên mái; sáng đèn và nảy ra ở giây t0. kieu: 'an' (rau và cá) · 'giay' (đôi giày) · 'can' (đồng hồ kim: cân nặng, không có số kg). (x, y) = giữa đáy. */
export const Tram = ({x, y, kieu, t, t0}: {x: number; y: number; kieu: 'an' | 'giay' | 'can'; t: number; t0: number}) => {
  const sang = smooth((t - t0) / 0.5);
  const pop = t < t0 ? 0 : Math.min(1.08, popScale(t - t0));
  if (pop <= 0.01) return null;
  const mauMai = kieu === 'an' ? '#8fcb9b' : kieu === 'giay' ? '#9fd2c8' : '#e8c58e';
  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <ellipse cx={6} cy={4} rx={112} ry={11} fill={N} opacity={0.15} />
      {sang > 0.01 && <circle cx={0} cy={-150} r={210} fill="url(#tg-warm)" opacity={0.85 * sang} />}
      <rect x={-84} y={-128} width={168} height={128} rx={8} fill="#fff4dc" stroke={N} strokeWidth={5} />
      <rect x={-60} y={-100} width={120} height={50} rx={7} fill={sang > 0.5 ? '#ffe58a' : '#9fb3c8'} stroke={N} strokeWidth={4} />
      <rect x={-92} y={-62} width={184} height={16} rx={5} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <path d="M -108 -128 L -84 -176 H 84 L 108 -128 Z" fill={mauMai} stroke={N} strokeWidth={5} strokeLinejoin="round" />
      {[-56, 0, 56].map((dx) => (
        <path key={dx} d={`M ${dx} -176 V -128`} stroke="#fff" strokeWidth={5} opacity={0.5} />
      ))}
      <g transform="translate(0 -250)">
        {kieu === 'an' && <RauCa x={0} y={50} s={1.15} />}
        {kieu === 'giay' && <DoiGiay x={0} y={50} s={0.95} />}
        {kieu === 'can' && <DongHoKim x={0} y={0} r={70} kim={0.35 + 0.3 * smooth((t - t0) / 1.2)} />}
      </g>
    </g>
  );
};
