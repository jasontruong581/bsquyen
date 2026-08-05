import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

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

/**
 * Dao động tuần hoàn 0 → 1 → 0, dùng cho chuyển động lặp không bao giờ dừng.
 *
 * Có hàm này vì lỗi thật của bản đầu không phải nét vẽ mà là **mỗi shot đứng im 5–8
 * giây** sau khi fade vào. Người lướt feed đọc "không có gì đang xảy ra" trong nửa giây
 * rồi vuốt tiếp.
 *
 * @param chuKyGiay  độ dài một vòng
 * @param lechPha    0…1, để nhiều phần tử lệch nhau thành gợn sóng
 */
export const useLap = (chuKyGiay: number, lechPha = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = ((frame / fps / chuKyGiay + lechPha) % 1 + 1) % 1;
  // sin cho chuyển động mượt hai đầu, không giật như tam giác
  return (1 - Math.cos(t * Math.PI * 2)) / 2;
};

/** Tăng đều 0 → 1 rồi lặp lại, dùng cho thứ lan ra một chiều (sóng siêu âm). */
export const useLapMotChieu = (chuKyGiay: number, lechPha = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return ((frame / fps / chuKyGiay + lechPha) % 1 + 1) % 1;
};

/**
 * Bao hình mờ-vào / mờ-ra cho cả một shot, để chuyển cảnh không còn là cắt cứng.
 *
 * `boQuaVao` dành cho shot đầu clip: ở đó frame 0 phải hiện đủ ngay (nền tảng hay lấy
 * frame 0 làm ảnh bìa), không được mờ.
 */
export const useVaoRa = (soFrame: number, boQuaVao = false, dai = 6) => {
  const frame = useCurrentFrame();
  const vao = boQuaVao
    ? 1
    : interpolate(frame, [0, dai], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ra = interpolate(frame, [soFrame - dai, soFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(vao, ra);
};
