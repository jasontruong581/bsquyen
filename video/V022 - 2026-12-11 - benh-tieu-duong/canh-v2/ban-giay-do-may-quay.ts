/* Đo máy quay bàn giấy (giây 41,5 → 74,1): tỉ lệ thời gian chuyển động (zoom đổi ≥ 4% hoặc trượt ≥ 3% bề ngang khung trong cửa sổ) và đoạn đứng yên dài nhất;
   kiểm số nhãn viết tay cùng lúc. Thoát mã 1 nếu dưới ngưỡng. Chạy trong video/: npx tsx "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ban-giay-do-may-quay.ts" */
import {doChuyenDong} from '../../src/dai/the-gioi/the-gioi-math';
import {nhanChongToiDa} from '../../src/dai/giay/giay-math';
import {NHAN} from './ban-giay-hang';
import {DOAN_DO, mayBanGiay} from './ban-giay-may-quay';

let loi = false;
for (const cuaSo of [1, 2]) {
  const r = doChuyenDong(mayBanGiay, DOAN_DO.tu, DOAN_DO.den, {cuaSo});
  console.log(`cửa sổ ${cuaSo} s: chuyển động ${(r.phanTram * 100).toFixed(1)}% thời lượng (${r.mau} mẫu), đoạn đứng yên dài nhất ${r.daiNhatDungYen.toFixed(2)} s`);
  if (cuaSo === 2 && r.phanTram < 0.85) loi = true;
}
const nhan = nhanChongToiDa(Object.values(NHAN));
console.log(`số nhãn viết tay nhiều nhất cùng lúc: ${nhan}`);
if (nhan > 2) loi = true;
if (loi) process.exit(1);
