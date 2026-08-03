// Ba nhóm nguy cơ, thẻ xếp DỌC.
//
// Đây là bản 9:16 của "layout B — thẻ 3 cột" trong minh-hoa.md. Ba cột ngang nhồi
// vào khung dọc thì mỗi thẻ chỉ còn ~280px, chữ không đọc nổi trên điện thoại —
// nên xếp dọc, giữ nguyên palette và cách phân cấp chữ.
import { AnhMinhHoaTag } from "../components/AnhMinhHoaTag";
import { Icon, type TenIcon } from "../components/Icon";
import { useHienDan } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

type Nhom = { text: string; icon: TenIcon };
type Data = { nhom: Nhom[] };

const CAO = 215;
const KHE = 40;

// Component con vì hook không được gọi trong .map()
const The: React.FC<{ nhom: Nhom; top: number; delay: number }> = ({ nhom, top, delay }) => {
  const anim = useHienDan(delay);
  return (
    <div
      style={{
        ...anim,
        position: "absolute",
        left: SHOT_ZONE.left,
        top,
        width: SHOT_ZONE_WIDTH,
        height: CAO,
        borderRadius: 30,
        backgroundColor: COLORS.white,
        border: `3px solid ${COLORS.cardBorder}`,
        display: "flex",
        alignItems: "center",
        gap: 40,
        paddingLeft: 44,
        boxSizing: "border-box",
      }}
    >
      <Icon ten={nhom.icon} size={124} />
      <span style={{ fontSize: 58, fontWeight: 700, color: COLORS.navy }}>{nhom.text}</span>
    </div>
  );
};

export const NhomNguyCo: ShotComponent<Data> = ({ data }) => {
  const tong = data.nhom.length * CAO + (data.nhom.length - 1) * KHE;
  const dau = SHOT_ZONE.top + (SHOT_ZONE.bottom - SHOT_ZONE.top - tong) / 2;

  return (
    <>
      {data.nhom.map((n, i) => (
        <The key={n.text} nhom={n} top={dau + i * (CAO + KHE)} delay={i * 8} />
      ))}
      {/* Có hình lá gan cách điệu trong icon — dán nhãn cho chắc, giống figcaption của bài */}
      <AnhMinhHoaTag />
    </>
  );
};
