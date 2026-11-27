/* Camera một mạch của V015: nhìn nghiêng não (bán cầu phải quay về phía người xem) → nhìn từ trên xuống lúc nói hai bán cầu → quay lại nhìn nghiêng
   khi lắp bốn thùy, tiểu não (sang trái), thân não (hạ thấp) → áp sát hồi hải mã → toàn cảnh màng não → xoay nhìn mạch máu → đêm → lùi xa, đẩy mô hình
   lên phần trên khung để dành chỗ cho biểu đồ chu kỳ giấc ngủ → lao vào mạng tế bào thần kinh → về lại mô hình (kích hoạt lại ký ức, hệ glymphatic)
   → lùi xa dành chỗ cho số giờ ngủ và thói quen → toàn cảnh lúc chúc mừng.
   Mỗi mốc: [t, phương vị (độ), góc nâng (độ), khoảng cách, x, y, z của điểm nhìn]. Mốc lặp liền nhau để camera đứng yên. */
import {makeCamera, type CamKey} from '../../src/common/camera-hermite';

const COMPACT = [4, 8, 36, 0, -2.65, 0] as const;
const STAGE = [0, 4, 25, 0, -0.1, 0] as const;
const k = (t: number, v: readonly number[]): CamKey => [t, v[0], v[1], v[2], v[3], v[4], v[5]];

const KEYS: CamKey[] = [
  [0, -8, 6, 28, 0, -0.9, 0],
  [3.4, -6, 6, 28, 0, -0.9, 0],
  [6.2, 4, 7, 28, 0, -0.9, 0],
  [10.5, 8, 8, 28, 0, -0.9, 0],
  [12.0, 3, 14, 27.5, 0, -0.9, 0],
  [13.3, 0, 52, 27.5, 0, -0.4, 0],
  [15.2, 8, 12, 27, 0, -0.9, 0],
  [18, 14, 10, 27, 0, -0.9, 0],
  [22, 6, 10, 27, 0, -0.9, 0],
  [25.5, -8, 9, 27, -0.8, -1.0, 0],
  [28, 4, 6, 26.5, 0, -1.35, 0],
  [31, 6, 8, 27, 0, -0.9, 0],
  [33.5, 14, 10, 26, 0, -0.5, 0],
  [38.2, 8, 10, 26.5, 0, -0.7, 0],
  [41, 0, 9, 27.5, 0, -0.9, 0],
  [43.5, -10, 10, 27, 0, -0.9, 0],
  [47.5, 22, 12, 27, 0, -0.9, 0],
  [50, 10, 9, 27, 0, -0.9, 0],
  [54.5, 6, 8, 27, 0, -0.9, 0],
  k(56.6, [...COMPACT]),
  k(57.4, [...COMPACT]),
  k(59.8, [...COMPACT]),
  k(60.3, [...COMPACT]),
  k(61.3, STAGE),
  k(62.0, STAGE),
  k(68.4, STAGE),
  k(68.9, STAGE),
  [70.5, 10, 10, 26.5, 0, -0.9, 0],
  [76, 18, 12, 26.5, 0, -0.7, 0],
  [82, 24, 12, 27, 0, -0.9, 0],
  [85.6, 12, 10, 27, 0, -0.9, 0],
  k(87.4, [...COMPACT]),
  k(88.2, [...COMPACT]),
  k(108.6, [...COMPACT]),
  k(109.2, [...COMPACT]),
  [110.8, 0, 8, 32, 0, -0.2, 0],
  [118, 0, 8, 32, 0, -0.2, 0],
];

export const {cameraAt, project} = makeCamera(KEYS, 32, 0.26);
