/* Mốc theo lời đọc của V022 BẢN ĐẦY ĐỦ (Chương 0 đến 8, giọng ở public/benh-tieu-duong-day-du/, sinh bằng
   THU_MUC_RA=benh-tieu-duong-day-du npm run voice -- V022). Mọi mốc là giây TUYỆT ĐỐI trong video, tra theo mã cảnh
   ("c5-2", "s7"), không theo số thứ tự. Không đụng canh/moc.ts của bản thử.

   Dùng:
     canh            danh sách {id, chuong?, batDau, ketThuc, nghiSau, hetCanh}
     tu('s7')        danh sách chữ {chiSo, chu, t0, t1} của cảnh
     tuKhoa('s7', 'Leonard')   giây bắt đầu chữ/cụm ('tiểu đường', 'từ 126' đều được), hoặc chỉ mục chữ: tuKhoa('s7', 4)
     sangKhung(giay)           giây -> số khung 30 fps
   Logic thuần ở src/dai/moc-theo-loi.ts (có test). */
import data from '../../public/benh-tieu-duong-day-du/timeline.json';
import type {Timeline} from '../../src/timeline';
import {dungMocTheoLoi} from '../../src/dai/moc-theo-loi';

export {sangKhung} from '../../src/dai/moc-theo-loi';
export type {CanhMoc, TuMoc} from '../../src/dai/moc-theo-loi';

export const timelineDayDu = data as Timeline;
export const {canh, tu, tuKhoa, canhTai, tong, chuongs} = dungMocTheoLoi(timelineDayDu);

/** Số khung của cả video (làm tròn lên) */
export const TONG_KHUNG = Math.ceil(tong * 30);
