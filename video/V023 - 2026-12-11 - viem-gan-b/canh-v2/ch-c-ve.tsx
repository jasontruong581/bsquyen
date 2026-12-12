/* Biểu tượng phẳng cho Chương 7 (bảng thông tin) của khe C. Mỗi biểu tượng vẽ quanh gốc (0, 0) trong hộp khoảng 100 x 100, nét navy, tô phẳng; bọc trong <g transform="scale(k)"> để đổi cỡ.
   Không hình cơ thể, không mặt người, không máu đỏ, không X đỏ, không kim chạm da: chỉ đồ vật và ký hiệu. Cảnh báo dùng cam đất nhạt (#C0561B và nhạt hơn), không đỏ báo động.
   Dùng thêm từ V022: IconPhongCC (cơ sở y tế), IconLuLan, IconChat, IconXetNghiem, DauTich (ch-d-ve.tsx) và từ vat-gan.tsx: GiotTim, ManhGhep. */
import {MAU_TG} from '../../src/dai/the-gioi';
import {GiotTim, ManhGhep} from './vat-gan';

const N = MAU_TG.navy;
const NET = {stroke: N, strokeWidth: 4.5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const NET_MANH = {stroke: N, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const CAM_NHAT = '#D9753A';
export const CAM_SANG = '#EDB087';

/** giọt tím nhạt: máu hoặc dịch cơ thể (không đỏ) */
export const IconGiotTim = () => (
  <g>
    <GiotTim x={-10} y={6} r={26} />
    <GiotTim x={28} y={22} r={13} />
  </g>
);

/** ống tiêm nghiêng đặt trên khay: có vạch chia, đầu kim ngắn quay ra xa, KHÔNG chạm da */
export const IconOngTiem = () => (
  <g>
    <rect x={-46} y={14} width={92} height={22} rx={8} fill="#cfe0ee" {...NET} />
    <g transform="translate(0 -4) rotate(-22)">
      <rect x={-34} y={-11} width={58} height={22} rx={4} fill="#fffaf0" {...NET} />
      {[-24, -14, -4, 6, 16].map((x) => (
        <path key={x} d={`M ${x} -11 V ${x % 20 === 6 ? -2 : -5}`} {...NET_MANH} />
      ))}
      <rect x={-40} y={-17} width={7} height={34} rx={3} fill="#9fb3c8" {...NET_MANH} />
      <path d="M -40 0 H -52" {...NET} />
      <rect x={-56} y={-9} width={5} height={18} rx={2} fill="#9fb3c8" {...NET_MANH} />
      <path d="M 24 0 H 36" stroke={N} strokeWidth={3} strokeLinecap="round" />
      <path d="M 24 -5 H 28 V 5 H 24 Z" fill="#9fb3c8" {...NET_MANH} />
      <rect x={-30} y={-6} width={22} height={12} rx={2} fill="#EBD9F2" stroke="none" />
    </g>
  </g>
);

/** hai trái tim đứng cách nhau, tam giác cảnh báo vàng ở giữa (không hình cơ thể, không hai khối sát nhau) */
export const IconHaiTim = () => {
  const tim = 'M 0 20 C -30 0 -30 -24 -12 -24 C -4 -24 0 -18 0 -13 C 0 -18 4 -24 12 -24 C 30 -24 30 0 0 20 Z';
  return (
    <g>
      <g transform="translate(-34 8) scale(0.78)">
        <path d={tim} fill="#E9B8D6" {...NET} />
      </g>
      <g transform="translate(34 8) scale(0.78)">
        <path d={tim} fill="#E9B8D6" {...NET} />
      </g>
      <g transform="translate(0 -22)">
        <path d="M 0 -18 L 18 14 H -18 Z" fill="#F6C453" {...NET} />
        <path d="M 0 -6 V 4" stroke={N} strokeWidth={4.5} strokeLinecap="round" />
        <circle cy={9} r={2.4} fill={N} />
      </g>
    </g>
  );
};

/** lọ nhỏ: `net` true = viền đứt (chưa có), `mau` = màu dung dịch */
export const IconLo = ({net = false, mau = '#9fd0f5', manh = false}: {net?: boolean; mau?: string; manh?: boolean}) => (
  <g>
    <rect x={-12} y={-44} width={24} height={14} rx={4} fill={net ? 'none' : '#fffaf0'} {...NET} strokeDasharray={net ? '7 6' : undefined} />
    <path d="M -22 -30 H 22 V 36 C 22 42 18 46 12 46 H -12 C -18 46 -22 42 -22 36 Z" fill={net ? 'none' : '#eaf6ff'} {...NET} strokeDasharray={net ? '9 7' : undefined} />
    {!net && <path d="M -22 2 H 22 V 36 C 22 42 18 46 12 46 H -12 C -18 46 -22 42 -22 36 Z" fill={mau} {...NET_MANH} />}
    {!net && <path d="M -14 -22 V -6" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" opacity={0.8} />}
    {manh && <ManhGhep x={0} y={22} s={0.34} />}
    {net && <path d="M -6 8 H 6 M 0 2 V 14" stroke={N} strokeWidth={3} strokeLinecap="round" opacity={0.45} />}
  </g>
);

/** đèn vàng (vàng da, vàng mắt) vẽ bằng bóng đèn, không da người */
export const IconDenVang = () => (
  <g>
    <circle cy={-8} r={26} fill="#F6C453" {...NET} />
    <rect x={-13} y={16} width={26} height={16} rx={4} fill="#fffaf0" {...NET} />
    <path d="M -12 -18 Q -4 -26 6 -22" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    <path d="M -42 -8 H -34 M 34 -8 H 42 M -32 -36 L -26 -30 M 32 -36 L 26 -30" fill="none" stroke="#F6C453" strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** bụng chướng: quả bóng căng tròn với ba mũi tên nở ra (không hình cơ thể) */
export const IconBongChuong = () => (
  <g>
    <path d="M 0 36 C -40 36 -46 -6 -28 -26 C -12 -42 12 -42 28 -26 C 46 -6 40 36 0 36 Z" fill="#fff6e6" {...NET} />
    <path d="M -8 40 L 0 48 L 8 40 Z" fill="#fff6e6" {...NET_MANH} /><path d="M 0 48 C 8 56 -8 62 2 70" fill="none" {...NET_MANH} />
    <path d="M -18 -22 Q -10 -32 2 -32" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <path d="M 52 -4 H 66 M 60 -12 L 68 -4 L 60 4 M -52 -4 H -66 M -60 -12 L -68 -4 L -60 4" fill="none" stroke={CAM_NHAT} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** giọt cam đất nhỏ (ra máu, chỉ bằng chữ và một giọt nhỏ; không đỏ) */
export const IconGiotCam = () => (
  <g>
    <path d="M 0 -34 C 14 -12 24 -2 24 10 C 24 24 14 32 0 32 C -14 32 -24 24 -24 10 C -24 -2 -14 -12 0 -34 Z" fill={CAM_NHAT} {...NET} />
    <path d="M -11 6 C -11 -2 -6 -10 -3 -15" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" opacity={0.55} />
  </g>
);

/** lịch nhỏ (hẹn tái khám) */
export const IconLich = () => (
  <g>
    <rect x={-36} y={-34} width={72} height={70} rx={9} fill="#fffaf0" {...NET} />
    <rect x={-36} y={-34} width={72} height={20} rx={9} fill={CAM_SANG} {...NET} />
    {[-16, 16].map((x) => (
      <path key={x} d={`M ${x} -42 V -28`} {...NET} />
    ))}
    {[0, 1].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-26 + c * 19} y={-6 + r * 19} width={13} height={11} rx={2.5} fill="#fff" stroke="#d9b27a" strokeWidth={2.5} />))}
  </g>
);

/** xe cấp cứu phẳng: thân trắng, sọc và chữ thập cam đất nhạt, đèn hổ phách (không đỏ) */
export const IconXeCC = ({sang = 0.5}: {sang?: number}) => (
  <g>
    <path d="M -50 14 V -16 C -50 -22 -46 -26 -40 -26 H 12 V 14 Z" fill="#fffaf0" {...NET} />
    <path d="M 12 -26 H 30 L 48 -6 V 14 H 12 Z" fill="#eaf6ff" {...NET} />
    <path d="M 20 -18 H 28 L 40 -6 H 20 Z" fill="#cfe0ee" {...NET_MANH} />
    <path d="M -50 0 H 12" stroke={CAM_NHAT} strokeWidth={7} />
    <path d="M -28 -20 H -20 V -14 H -14 V -8 H -20 V -2 H -28 V -8 H -34 V -14 H -28 Z" fill={CAM_NHAT} />
    <circle cx={-26} cy={18} r={9} fill={N} />
    <circle cx={30} cy={18} r={9} fill={N} />
    <circle cx={-26} cy={18} r={3.5} fill="#fffaf0" />
    <circle cx={30} cy={18} r={3.5} fill="#fffaf0" />
    <rect x={-8} y={-34} width={16} height={8} rx={4} fill="#F6C453" stroke={N} strokeWidth={3} />
    <circle cx={0} cy={-38} r={14 + 6 * sang} fill="#F6C453" opacity={0.18 + 0.22 * sang} />
  </g>
);

/** đèn cảnh báo (cam đất nhạt, không đỏ). on 0..1: tắt → sáng; pha 0..1 nhịp nhấp nháy mềm */
export const DenCanhBao = ({on = 1, pha = 0}: {on?: number; pha?: number}) => {
  const sang = on * (0.55 + 0.45 * pha);
  const mau = on < 0.05 ? '#e8d5bd' : `rgb(${Math.round(237 - 24 * (1 - sang))}, ${Math.round(176 - 52 * sang)}, ${Math.round(135 - 77 * sang)})`;
  return (
    <g>
      <circle cy={-14} r={52 + 18 * sang} fill="#EDB087" opacity={0.28 * sang} />
      <path d="M -36 18 V -14 C -36 -40 -20 -50 0 -50 C 20 -50 36 -40 36 -14 V 18 Z" fill={mau} {...NET} />
      <path d="M -22 -12 Q -20 -30 -6 -36" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <rect x={-46} y={18} width={92} height={22} rx={7} fill="#9fb3c8" {...NET} />
      {on > 0.05 && (
        <g stroke={CAM_NHAT} strokeWidth={5} strokeLinecap="round" opacity={sang}>
          <path d="M -52 -30 L -62 -38 M 52 -30 L 62 -38 M 0 -64 V -76 M -58 -4 H -70 M 58 -4 H 70" />
        </g>
      )}
    </g>
  );
};
