/* Mốc thời gian của V075 theo giọng đọc (public/tieu-dem-tuyen-tien-liet/timeline.json, sinh bằng `npm run voice -- V075`, git bỏ qua).
   Mọi mốc là GIÂY TUYỆT ĐỐI, lấy theo cảnh (S/E) hoặc theo chữ (W): đổi giọng thì hình tự theo. */
import data from '../../public/tieu-dem-tuyen-tien-liet/timeline.json';
import {makeTimeline, type Timeline} from '../../src/timeline';

export const slug = 'tieu-dem-tuyen-tien-liet';
export const {timeline, S, E, W, WE} = makeTimeline(data);
export const tl: Timeline = timeline;

/** Mốc cắt hình giữa cảnh n-1 và n: giữa hai lời đọc. Cảnh 1 bắt đầu từ 0. */
export const C = (n: number) => (n <= 1 ? 0 : (E(n - 1) + S(n)) / 2);
/** Cuối hình của cảnh n */
export const CE = (n: number) => (n >= tl.scenes.length ? tl.total : C(n + 1));

/** Ảnh AI: đường dẫn tính từ video/public */
export const anh = (file: string) => `${slug}/anh/${file}`;
