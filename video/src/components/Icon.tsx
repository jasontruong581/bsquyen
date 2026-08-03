// Bộ icon dùng trong các thẻ. Chép lại vốn hình đã có ở
// .claude/skills/bai-kien-thuc/references/minh-hoa.md và từ SVG của bài gan —
// không thiết kế lại, để video và ảnh trong bài nhận ra là cùng một bộ.
//
// Mỗi icon vẽ trong khung 100×100 để thẻ nào cũng dùng được một cỡ.
import { COLORS } from "../theme";

export type TenIcon = "virus" | "gan" | "xet-nghiem" | "chuan-bi" | "tran-an" | "chuong";

const Khung: React.FC<{ children: React.ReactNode; size: number }> = ({ children, size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {children}
  </svg>
);

// Virus viêm gan: thân tròn + gai quanh viền
const Virus = (
  <>
    <circle cx="50" cy="50" r="26" fill={COLORS.brand} stroke={COLORS.brandDark} strokeWidth="4" />
    <circle cx="42" cy="43" r="6" fill={COLORS.highlight} />
    <g stroke={COLORS.brandDark} strokeWidth="6" strokeLinecap="round">
      <path d="M50 24 v-12" />
      <path d="M50 76 v12" />
      <path d="M24 50 h-12" />
      <path d="M76 50 h12" />
      <path d="M32 32 l-8 -8" />
      <path d="M68 32 l8 -8" />
      <path d="M32 68 l-8 8" />
      <path d="M68 68 l8 8" />
    </g>
  </>
);

// Gan xơ.
//
// Bản đầu dùng dáng gan + ba vệt xơ hóa dọc — render ra đọc thành BÁNH MÌ, vì ba
// vệt đó trông y như vết rạch trên vỏ bánh. Bản này bỏ vệt dọc, thêm khe liên thùy
// (thứ làm hình đọc ra là gan) và vài nốt tròn gợi gan xơ dạng nốt.
const GanXo = (
  <>
    <path
      d="M10 46 Q11 28 32 26 Q62 21 84 31 Q94 36 90 49 Q85 63 64 71 Q40 80 24 68 Q11 58 10 50 Z"
      fill={COLORS.organ}
      stroke={COLORS.organStroke}
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* khe liên thùy — chi tiết khiến hình đọc ra là gan chứ không phải khối bầu dục */}
    <path
      d="M64 25 Q58 46 65 69"
      fill="none"
      stroke={COLORS.organStroke}
      strokeWidth="5"
      strokeLinecap="round"
      opacity="0.8"
    />
    {/* nốt xơ */}
    <g fill={COLORS.brandDark} opacity="0.55">
      <circle cx="30" cy="44" r="6" />
      <circle cx="45" cy="58" r="5" />
      <circle cx="44" cy="36" r="4" />
    </g>
  </>
);

// Ống nghiệm — nguyên mẫu trong minh-hoa.md
const OngNghiem = (
  <>
    <rect x="34" y="18" width="32" height="70" rx="16" fill={COLORS.decorCool} stroke={COLORS.navy} strokeWidth="5" />
    <path d="M36 58 h28 v14 a14 14 0 0 1 -28 0 Z" fill={COLORS.brand} />
    <rect x="30" y="12" width="40" height="12" rx="6" fill={COLORS.navy} />
  </>
);

// Đồng hồ — "nhịn ăn vài giờ"
const DongHo = (
  <>
    <circle cx="50" cy="52" r="32" fill={COLORS.white} stroke={COLORS.navy} strokeWidth="6" />
    <g stroke={COLORS.brandDark} strokeWidth="6" strokeLinecap="round">
      <path d="M50 52 v-18" />
      <path d="M50 52 l14 8" />
    </g>
    <path d="M38 14 h24" stroke={COLORS.navy} strokeWidth="6" strokeLinecap="round" />
  </>
);

// Huy hiệu dấu tích — nguyên mẫu trong SVG bài gan, mang nghĩa "yên tâm"
const TranAn = (
  <>
    <circle cx="50" cy="50" r="34" fill={COLORS.brand} />
    <path
      d="M34 51 l12 13 l22 -27"
      fill="none"
      stroke={COLORS.white}
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
);

// Chuông cảnh báo — nguyên mẫu trong minh-hoa.md
const Chuong = (
  <>
    <path
      d="M50 16 a26 26 0 0 1 26 26 v20 l9 13 h-70 l9 -13 v-20 a26 26 0 0 1 26 -26 Z"
      fill={COLORS.brand}
      stroke={COLORS.brandDark}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <circle cx="50" cy="80" r="8" fill={COLORS.brandDark} />
  </>
);

const BANG: Record<TenIcon, React.ReactNode> = {
  virus: Virus,
  gan: GanXo,
  "xet-nghiem": OngNghiem,
  "chuan-bi": DongHo,
  "tran-an": TranAn,
  chuong: Chuong,
};

export const Icon: React.FC<{ ten: TenIcon; size?: number }> = ({ ten, size = 100 }) => (
  <Khung size={size}>{BANG[ten]}</Khung>
);
