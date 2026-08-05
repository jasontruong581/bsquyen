// Ken Burns: zoom/pan chậm liên tục cho từng shot.
//
// Đây là cách rẻ nhất để xoá cảm giác "ảnh tĩnh" — thứ làm bản đầu bị nhận xét là hình
// sơ sài. Không đổi nét vẽ nào, chỉ làm khung hình không bao giờ đứng im.
//
// HAI QUYẾT ĐỊNH CÓ LÝ DO:
//
// 1. Scale luôn LỚN HƠN 1 (1.03 → 1.09), không bao giờ đi qua 1.0. Phóng to từ dưới 1
//    là upsample và làm chữ nhoè khi encode video. Giữ trên 1 nghĩa là luôn thu nhỏ
//    xuống, nét chữ vẫn sắc.
//
// 2. Hướng di chuyển suy từ CHỈ SỐ shot, không random. Vừa để render tất định (Remotion
//    cấm Math.random), vừa để hai shot liền nhau không trôi cùng hướng — nếu cùng hướng
//    thì mắt đọc thành một cú pan dài, mất ranh giới giữa hai ý.
import { interpolate, useCurrentFrame } from "remotion";

const SCALE_DAU = 1.03;
const SCALE_CUOI = 1.09;

/** Biên độ dịch, tính theo % khung. Nhỏ có chủ đích — nội dung y tế không nên trôi nhiều. */
const DICH_PHAN_TRAM = 1.6;

const HUONG = [
  { x: 1, y: 1 },
  { x: -1, y: 1 },
  { x: 1, y: -1 },
  { x: -1, y: -1 },
  { x: 0, y: 1 },
  { x: 1, y: 0 },
];

export function useKenBurns(soFrame: number, chiSoShot: number) {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, Math.max(1, soFrame)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const h = HUONG[chiSoShot % HUONG.length];
  // Shot chẵn phóng vào, shot lẻ thu ra — thêm một lớp khác biệt giữa các shot liền nhau.
  const vao = chiSoShot % 2 === 0;
  const scale = vao
    ? interpolate(t, [0, 1], [SCALE_DAU, SCALE_CUOI])
    : interpolate(t, [0, 1], [SCALE_CUOI, SCALE_DAU]);

  const dx = h.x * DICH_PHAN_TRAM * (t - 0.5);
  const dy = h.y * DICH_PHAN_TRAM * (t - 0.5);

  return {
    transform: `scale(${scale.toFixed(4)}) translate(${dx.toFixed(3)}%, ${dy.toFixed(3)}%)`,
  };
}
