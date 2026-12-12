/* Vật dùng chung của khe D V024 (Chương 5 trạm xét nghiệm, Chương 6 phố ban ngày). Thuần SVG, nhận toạ độ thế giới; chuyển động tính từ giây `t`.
   Chữ nổi, hạt đậu không mặt, đèn tròn, gian hàng mái sọc, phông trời/đường, ống mẫu, biển gỗ: dùng lại từ ch-d-vat.tsx của V023 (tệp thuần, không có mốc giây).
   Thêm ở đây: dấu hỏi, dấu tích xanh, bàn tay nét mực không mặt, kính lúp, bồn cây. Không đỏ báo động, không virus, không mắt cho vật ngoài NhaGan. */
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {clamp01, smooth} from '../../src/dai/the-gioi';

export {
  BienGoD,
  Chu,
  Dau,
  DenTron,
  DongNguon,
  DuongPho,
  GianHang,
  GiaOng,
  KEM,
  MAU_D,
  N,
  NhanMinhHoa,
  NhanNoi,
  OngMau,
  PhongNen,
  TheNhan,
  VietNheoPhong,
  Y_SAN,
  mauDau,
  ngatDong,
} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/ch-d-vat';
import {MAU_D, N} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/ch-d-vat';

/** hệ số nảy lên tại `tu` (0 trước đó, tối đa 1,05) */
export const pop = (t: number, tu: number) => Math.min(1.05, popScale(t - tu));

/** nội suy từng đoạn theo thời gian: điểm [giây, giá trị], mượt giữa hai điểm, giữ giá trị đầu/cuối ngoài đoạn */
export const noiSuyThoiGian = (t: number, diem: [number, number][]) => {
  if (t <= diem[0][0]) return diem[0][1];
  for (let i = 1; i < diem.length; i++) {
    if (t <= diem[i][0]) {
      const [t0, v0] = diem[i - 1];
      const [t1, v1] = diem[i];
      return v0 + (v1 - v0) * smooth((t - t0) / (t1 - t0));
    }
  }
  return diem[diem.length - 1][1];
};

/** Dấu hỏi nhỏ trong bong bóng tròn kem (men gan bình thường chưa chắc là ổn; vùng viêm, xơ hoá chưa rõ); (x, y) tâm */
export const DauHoi = ({x, y, r = 34, k = 1, op = 1, t = 0}: {x: number; y: number; r?: number; k?: number; op?: number; t?: number}) => {
  if (k <= 0.01 || op <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 2.4) * 2.5}) scale(${k})`} opacity={op}>
      <circle r={r} fill="#fff6dc" stroke={N} strokeWidth={4.5} />
      <text x={0} y={r * 0.38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 1.15} fill={N}>
        ?
      </text>
    </g>
  );
};

/** Dấu tích xanh trong vòng tròn; u 0..1 vẽ dần; (x, y) tâm */
export const DauTich = ({x, y, r = 38, u = 1, op = 1}: {x: number; y: number; r?: number; u?: number; op?: number}) => {
  const k = clamp01(u);
  if (k <= 0.01) return null;
  const pop1 = 1 + 0.16 * Math.sin(Math.PI * Math.min(1, k * 1.4)) * (k < 1 ? 1 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${pop1})`} opacity={op * Math.min(1, k * 3)}>
      <circle r={r} fill={MAU_D.xanhLa} stroke={N} strokeWidth={4.5} />
      <path d={`M ${-r * 0.42} ${r * 0.02} L ${-r * 0.1} ${r * 0.34} L ${r * 0.46} ${-r * 0.3}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${Math.min(1, k * 1.3)} 2`} />
    </g>
  );
};

/** Bàn tay nét mực không mặt, ngón hướng sang phải ở góc 0; `lat` = -1 lật ngang; (x, y) gốc cổ tay */
export const BanTayMuc = ({x, y, s = 1, goc = 0, lat = 1, op = 1}: {x: number; y: number; s?: number; goc?: number; lat?: number; op?: number}) => {
  const da = '#F5DCC0';
  const ngon: [number, number, number, number][] = [
    [64, -30, 78, -6],
    [70, -12, 92, -3],
    [70, 8, 90, -2],
    [62, 26, 74, -4],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s * lat} ${s})`} opacity={op}>
      <rect x={-130} y={-26} width={96} height={52} rx={20} fill="#C7D6E4" stroke={N} strokeWidth={4.5} />
      <path d="M -40 -34 C -6 -46 40 -44 66 -34 C 84 -26 84 30 62 36 C 38 42 -8 46 -40 34 Z" fill={da} stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
      {ngon.map(([nx, ny, dai, ang], i) => (
        <rect key={i} x={nx - 8} y={ny - 11} width={dai} height={22} rx={11} fill={da} stroke={N} strokeWidth={4} transform={`rotate(${ang - 2 * i} ${nx} ${ny})`} />
      ))}
      <rect x={-8} y={-52} width={62} height={22} rx={11} fill={da} stroke={N} strokeWidth={4} transform="rotate(-34 -8 -40)" />
      <path d="M -26 -8 C -6 -16 22 -16 44 -8" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

/** Kính lúp: vòng kính, cán; (x, y) tâm kính */
export const KinhLup = ({x, y, r = 78, op = 1, goc = 40}: {x: number; y: number; r?: number; op?: number; goc?: number}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <g transform={`rotate(${goc})`}>
      <rect x={-9} y={r - 4} width={18} height={r * 0.95} rx={9} fill="#d9b27a" stroke={N} strokeWidth={5} />
    </g>
    <circle r={r} fill="#EAF6F8" fillOpacity={0.45} stroke={N} strokeWidth={7} />
    <circle r={r - 5} fill="none" stroke="#8ED0C6" strokeWidth={4} />
    <path d={`M ${-r * 0.6} ${-r * 0.1} A ${r * 0.62} ${r * 0.62} 0 0 1 ${-r * 0.1} ${-r * 0.6}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Cây bóng mát phẳng (phố bình tĩnh); (x, y) gốc thân */
export const CayXanh = ({x, y, s = 1}: {x: number; y: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-140} width={20} height={140} rx={6} fill="#b98f62" stroke={N} strokeWidth={4.5} />
    <circle cx={0} cy={-210} r={92} fill="#a9cf94" stroke={N} strokeWidth={5} />
    <circle cx={-34} cy={-238} r={24} fill="#fff" opacity={0.3} />
    <circle cx={52} cy={-176} r={42} fill="#bcd6a0" stroke={N} strokeWidth={4} />
  </g>
);

/** Đầu dò siêu âm: khối tay cầm bo tròn, không ống, không dây; (x, y) giữa đáy, đầu dò hướng lên ở góc 0 */
export const DauDoSA = ({x, y, s = 1, goc = 0, op = 1}: {x: number; y: number; s?: number; goc?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`} opacity={op}>
    <path d="M -46 0 C -52 -90 -44 -150 -26 -176 C -10 -192 10 -192 26 -176 C 44 -150 52 -90 46 0 Z" fill="#e7eef0" stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
    <path d="M -46 0 H 46 V -34 Q 0 -22 -46 -34 Z" fill="#9fc7c1" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-22} y={-132} width={12} height={74} rx={6} fill="#fff" opacity={0.7} />
    <path d="M 12 -120 V -70" stroke={N} strokeWidth={6} strokeLinecap="round" opacity={0.35} />
  </g>
);
