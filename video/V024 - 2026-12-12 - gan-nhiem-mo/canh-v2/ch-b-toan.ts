/* Toán thuần của khe B (không React): dùng lại các hàm thuần của khe B V023 (lò xo nảy, nội suy, độ hiện theo khoảng, số nhãn cùng lúc), không chép.
   Chỉ thêm hàm riêng của V024: bậc thang mượt theo mốc giây (thang trượt, độ đậm sợi chỉ). */
import {smooth} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/ch-b-toan';

export {clamp01, smooth, lerp, tien, muot, nay, hienAn, dung, nhanToiDa} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/ch-b-toan';

/** Bậc thang mượt giữa các mức: `moc` là danh sách [giây, giá trị]; trước mốc đầu giữ giá trị đầu, sau mốc cuối giữ giá trị cuối, giữa hai mốc nội suy mượt */
export const bacThang = (t: number, moc: [number, number][]) => {
  if (t <= moc[0][0]) return moc[0][1];
  for (let i = 0; i + 1 < moc.length; i++) {
    const [a, va] = moc[i];
    const [b, vb] = moc[i + 1];
    if (t <= b) return va + (vb - va) * smooth((t - a) / Math.max(1e-9, b - a));
  }
  return moc[moc.length - 1][1];
};
