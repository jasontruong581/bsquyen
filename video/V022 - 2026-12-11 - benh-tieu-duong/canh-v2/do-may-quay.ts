/* In ra tỉ lệ thời gian máy quay chuyển động (zoom đổi ≥ 4% hoặc trượt ≥ 3% bề ngang khung trong một cửa sổ) và đoạn đứng yên dài nhất, cho cảnh mẫu s3 và cho cả phần phố 0 → 41,5 giây.
   Chạy trong video/: npx tsx "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/do-may-quay.ts" */
import {doChuyenDong} from '../../src/dai/the-gioi/the-gioi-math';
import {DOAN_MAU, may, mayPhoHieuDung, T_HET_PHO} from './may-quay';

for (const cuaSo of [1, 2]) {
  const r = doChuyenDong(may, DOAN_MAU.tu, DOAN_MAU.den, {cuaSo});
  console.log(`cảnh mẫu, cửa sổ ${cuaSo} s: chuyển động ${(r.phanTram * 100).toFixed(1)}% thời lượng (${r.mau} mẫu), đoạn đứng yên dài nhất ${r.daiNhatDungYen.toFixed(2)} s`);
}
for (const cuaSo of [1, 2]) {
  const r = doChuyenDong(mayPhoHieuDung, 0, T_HET_PHO, {cuaSo});
  console.log(`phố 0-${T_HET_PHO} s, cửa sổ ${cuaSo} s: chuyển động ${(r.phanTram * 100).toFixed(1)}% thời lượng (${r.mau} mẫu), đoạn đứng yên dài nhất ${r.daiNhatDungYen.toFixed(2)} s`);
}
