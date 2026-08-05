// Danh sách dấu hiệu, mục đang đọc thì đậm lên.
//
// Hiện ĐỦ cả bốn mục ngay từ frame đầu, không hiện dần. Bản đầu làm hiện dần theo
// câu đang đọc và render ra mới thấy hậu quả: hai giây đầu khung gần như trống, mà
// hai giây đầu là toàn bộ thời gian bạn có để giữ người đang lướt feed.
//
// Hiện đủ cũng nói luôn phạm vi ("có bốn dấu hiệu") — lý do để người xem ở lại.
// Đánh đổi: mắt chạy trước giọng một chút. Chấp nhận được, đổi lại là không mất
// người xem ở giây thứ hai.
import { Icon } from "../components/Icon";
import { useHienDan } from "../lib/animate";
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";
import type { ShotComponent } from "../types";

type Data = { muc: string[] };

const CAO = 132;
const KHE = 22;

const Dong: React.FC<{ text: string; top: number; dangDoc: boolean; delay: number }> = ({
  text,
  top,
  dangDoc,
  delay,
}) => {
  const vao = useHienDan(delay);
  return (
  <div
    style={{
      transform: vao.transform,
      position: "absolute",
      left: SHOT_ZONE.left,
      top,
      width: SHOT_ZONE_WIDTH,
      height: CAO,
      borderRadius: 24,
      backgroundColor: dangDoc ? COLORS.decorWarm : COLORS.white,
      border: `3px solid ${dangDoc ? COLORS.organ : COLORS.cardBorder}`,
      display: "flex",
      alignItems: "center",
      gap: 28,
      paddingLeft: 36,
      paddingRight: 36,
      boxSizing: "border-box",
      // Vào bằng animation, sau đó độ mờ do trạng thái đang-đọc quyết định
      opacity: vao.opacity * (dangDoc ? 1 : 0.58),
    }}
  >
    <div
      style={{
        flexShrink: 0,
        width: 20,
        height: 20,
        borderRadius: "50%",
        backgroundColor: dangDoc ? COLORS.brand : COLORS.organ,
      }}
    />
    <span
      style={{
        fontSize: 46,
        fontWeight: dangDoc ? 700 : 500,
        lineHeight: 1.22,
        color: COLORS.navy,
      }}
    >
      {text}
    </span>
  </div>
  );
};

export const DanhSachDauHieu: ShotComponent<Data> = ({ data, ctx }) => {
  const aIcon = useHienDan(0);
  const tong = data.muc.length * CAO + (data.muc.length - 1) * KHE;
  const dau = SHOT_ZONE.bottom - tong - 20;

  // Shot có thể phủ NHIỀU câu hơn số mục — ví dụ khi nó bị kéo lùi để phủ luôn câu hook
  // (lúc hookCard đè lên). Khi đó câu đầu của shot không ứng với mục nào, và nếu so
  // thẳng activeIndex với chỉ số mục thì mục cuối không bao giờ được đánh dấu.
  //
  // Suy độ lệch từ dữ liệu thay vì truyền tay: mục cuối luôn ứng với câu cuối của shot.
  const lech = Math.max(0, ctx.sentences.length - data.muc.length);
  const mucDangDoc = ctx.activeIndex - lech;

  return (
    <>
      <div
        style={{
          ...aIcon,
          position: "absolute",
          left: SHOT_ZONE.left,
          top: SHOT_ZONE.top + 20,
          width: SHOT_ZONE_WIDTH,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Icon ten="chuong" size={150} />
      </div>

      {data.muc.map((m, i) => (
        <Dong
          key={m}
          text={m}
          top={dau + i * (CAO + KHE)}
          dangDoc={mucDangDoc === i}
          delay={i * 4}
        />
      ))}
    </>
  );
};
