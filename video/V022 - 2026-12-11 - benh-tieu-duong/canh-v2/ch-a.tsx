/* KHE A của khung ghép toàn video V022: Chương 0 "Mở đầu" (4 cảnh c0-1…c0-4, không ruy băng chương), Chương 1 "Tiểu đường là gì" (PhanPho đã đồng bộ, xem ch1-pho.tsx) và Chương 8 "Kết" (c8-1…c8-6 và màn kết).
   Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình. Phụ đề, dấu thương hiệu và âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Quy ước: quy-uoc-builder-day-du.md.
   Chương 0: ch-a-chuong0.tsx · Chương 8: ch-a-chuong8.tsx · hình dùng chung: ch-a-hinh.tsx · máy quay và mốc: ch-a-may-quay.ts · chữ: chu-a.ts. */
import {Chuong0} from './ch-a-chuong0';
import {Chuong8} from './ch-a-chuong8';
import {Chuong1Pho} from './ch1-pho';
import {chuongTaiKhung, type KheProps} from './day-du-chung';

export const PhanA = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 0) return <Chuong0 frame={frame} />;
  if (c === 1) return <Chuong1Pho frame={frame} />;
  if (c === 8) return <Chuong8 frame={frame} />;
  return null;
};
