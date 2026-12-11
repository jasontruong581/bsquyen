/* Đo máy quay của CẢ bản thử 76,5 giây (trừ màn kết): phần phố 0 → 41,5 s (máy quay hiệu dụng, kể cả lúc cả cảnh co thành tờ giấy) và phần bàn giấy 41,5 → 74,1 s.
   Chuyển động = zoom đổi ≥ 4% hoặc trượt ≥ 3% bề ngang khung trong cửa sổ. In tỉ lệ chung theo thời lượng và đoạn đứng yên dài nhất.
   Chạy trong video/: npx tsx "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/do-may-quay-day-du.ts" */
import {doChuyenDong} from '../../src/dai/the-gioi/the-gioi-math';
import {DOAN_DO, mayBanGiay} from './ban-giay-may-quay';
import {mayPhoHieuDung, T_HET_PHO} from './may-quay';

for (const cuaSo of [1, 2]) {
  const a = doChuyenDong(mayPhoHieuDung, 0, T_HET_PHO, {cuaSo});
  const b = doChuyenDong(mayBanGiay, DOAN_DO.tu, DOAN_DO.den, {cuaSo});
  const dA = T_HET_PHO;
  const dB = DOAN_DO.den - DOAN_DO.tu;
  const chung = (a.phanTram * dA + b.phanTram * dB) / (dA + dB);
  console.log(
    `cửa sổ ${cuaSo} s: phố ${(a.phanTram * 100).toFixed(1)}% (đứng yên dài nhất ${a.daiNhatDungYen.toFixed(2)} s) · bàn giấy ${(b.phanTram * 100).toFixed(1)}% (${b.daiNhatDungYen.toFixed(2)} s) · chung 0-${DOAN_DO.den} s: ${(chung * 100).toFixed(1)}%`,
  );
}
