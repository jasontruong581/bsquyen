/* Mốc theo lời đọc của V027 "Chăm sóc giảm nhẹ và kiểm soát đau" (Chương 0 đến 8, giọng ở public/cham-soc-giam-nhe-va-kiem-soat-dau/, sinh bằng `npm run voice -- V027`).
   Mọi mốc là giây TUYỆT ĐỐI trong video, tra theo mã cảnh ("c5-2"), không theo số thứ tự.

   Dùng:
     canh            danh sách {id, chuong?, batDau, ketThuc, nghiSau, hetCanh}
     tu('c5-2')      danh sách chữ {chiSo, chu, t0, t1} của cảnh
     tuKhoa('c5-2', 'hơi thở')   giây bắt đầu chữ/cụm (hoặc chỉ mục chữ: tuKhoa('c5-2', 4))
     sangKhung(giay)           giây -> số khung 30 fps
   Logic thuần ở src/dai/moc-theo-loi.ts (có test). */
import data from '../../public/cham-soc-giam-nhe-va-kiem-soat-dau/timeline.json';
import type {Timeline} from '../../src/timeline';
import {dungMocTheoLoi} from '../../src/dai/moc-theo-loi';

export {sangKhung} from '../../src/dai/moc-theo-loi';
export type {CanhMoc, TuMoc} from '../../src/dai/moc-theo-loi';

export const timelineDayDu = data as Timeline;
export const {canh, tu, tuKhoa, canhTai, tong, chuongs} = dungMocTheoLoi(timelineDayDu);

/** Số khung của cả video (làm tròn lên) */
export const TONG_KHUNG = Math.ceil(tong * 30);
