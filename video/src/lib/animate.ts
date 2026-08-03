import { interpolate, useCurrentFrame } from "remotion";

// Hiện dần + nhích lên nhẹ.
//
// Chuyển động giữ ở mức tiết chế có chủ đích: nội dung ung bướu mà chữ nảy hoặc
// trượt xa thì lệch tông ngay. 24px và 12 frame là đủ để mắt thấy có chuyển động.
export const useHienDan = (delayFrames = 0, duration = 12) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame - delayFrames, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    opacity: t,
    transform: `translateY(${(1 - t) * 24}px)`,
  };
};
