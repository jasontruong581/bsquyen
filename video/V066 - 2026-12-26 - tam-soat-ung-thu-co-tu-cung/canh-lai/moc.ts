/* Mốc thời gian của V066 theo giọng đọc (public/tam-soat-ung-thu-co-tu-cung/timeline.json, sinh bằng `npm run voice -- V066`, git bỏ qua).
   Mọi mốc là GIÂY TUYỆT ĐỐI, lấy theo cảnh (S/E) hoặc theo chữ (W), không đặt số cứng: đổi giọng thì hình tự theo. */
import data from '../../public/tam-soat-ung-thu-co-tu-cung/timeline.json';
import {makeTimeline, type Timeline} from '../../src/timeline';

export const slug = 'tam-soat-ung-thu-co-tu-cung';
export const {timeline, S, E, W, WE} = makeTimeline(data);
export const tl: Timeline = timeline;

/** Mốc cắt hình giữa cảnh n-1 và n: giữa hai lời đọc, để hình đổi trong khoảng nghỉ. Cảnh 1 bắt đầu từ 0. */
export const C = (n: number) => (n <= 1 ? 0 : (E(n - 1) + S(n)) / 2);
/** Cuối hình của cảnh n (= mốc cắt của cảnh kế; cảnh cuối chạy tới hết video) */
export const CE = (n: number) => (n >= tl.scenes.length ? tl.total : C(n + 1));

/** Ảnh AI: đường dẫn tính từ video/public */
export const anh = (file: string) => `${slug}/anh/${file}`;
