/* Mốc thời gian của V045 theo giọng đọc (public/benh-phoi-tac-nghen-man-tinh/timeline.json, sinh bằng `npm run voice -- V045`, git bỏ qua).
   Cảnh tra theo mã ("c5-2"), mọi mốc là GIÂY TUYỆT ĐỐI lấy theo cảnh (S/E) hoặc theo chữ (W/WE), không đặt số cứng. */
import data from '../../public/benh-phoi-tac-nghen-man-tinh/timeline.json';
import {makeTimeline, type Timeline} from '../../src/timeline';

export const slug = 'benh-phoi-tac-nghen-man-tinh';
export const {timeline, S, E, W, WE} = makeTimeline(data);
export const tl: Timeline = timeline;
const ids = tl.scenes.map((s) => s.id);

/** Mốc cắt hình vào cảnh `id`: giữa hai lời đọc, để hình đổi trong khoảng nghỉ. Cảnh đầu bắt đầu từ 0. */
export const C = (id: string) => {
  const i = ids.indexOf(id);
  if (i < 0) throw new Error(`Không có cảnh ${id}`);
  return i === 0 ? 0 : (E(ids[i - 1]) + S(id)) / 2;
};
/** Cuối hình của cảnh `id` (= mốc cắt của cảnh kế; cảnh cuối chạy tới hết video) */
export const CE = (id: string) => {
  const i = ids.indexOf(id);
  return i === ids.length - 1 ? tl.total : C(ids[i + 1]);
};
/** Ảnh AI: đường dẫn tính từ video/public */
export const anh = (file: string) => `${slug}/anh/${file}`;
