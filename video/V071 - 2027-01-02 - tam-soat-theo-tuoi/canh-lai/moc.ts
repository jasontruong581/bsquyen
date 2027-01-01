/* Mốc thời gian của V071 theo giọng đọc (public/tam-soat-theo-tuoi/timeline.json, sinh bằng `npm run voice -- V071`, git bỏ qua).
   Cảnh tra theo mã ("c5-2"), mọi mốc là GIÂY TUYỆT ĐỐI lấy theo cảnh (S/E) hoặc theo chữ (W), không đặt số cứng. */
import data from '../../public/tam-soat-theo-tuoi/timeline.json';
import {makeTimeline, type Timeline} from '../../src/timeline';

export const slug = 'tam-soat-theo-tuoi';

/** Cảnh đầu của mỗi chương từ chương 1: trước các cảnh này có quãng lặng để kịp đọc tên chương */
export const DAU_CHUONG = ['c1-1', 'c2-1', 'c3-1', 'c4-1', 'c5-1', 'c6-1', 'c6b-1', 'c7-1', 'c8-1'];
/** Giây lặng chèn thêm trước mỗi chương (cộng khoảng nghỉ 0,3 s sẵn có). Giọng không đọc lại: chỉ dời mốc. */
export const GAP_CHUONG = 1.8;
const TRE_CAT_CHUONG = 0.4;

const chenQuangLang = (raw: Timeline): Timeline => {
  let k = 0;
  const r3 = (x: number) => Math.round(x * 1000) / 1000;
  const scenes = raw.scenes.map((s) => {
    if (DAU_CHUONG.includes(s.id)) k++;
    const d = k * GAP_CHUONG;
    return {...s, start: r3(s.start + d), words: s.words.map((w) => ({...w, t0: r3(w.t0 + d), t1: r3(w.t1 + d)})), labels: s.labels.map((l) => ({...l, t: r3(l.t + d)}))};
  });
  return {total: r3(raw.total + k * GAP_CHUONG), scenes};
};

export const {timeline, S, E, W} = makeTimeline(chenQuangLang(data as unknown as Timeline));
export const tl: Timeline = timeline;
const ids = tl.scenes.map((s) => s.id);

/** Mốc cắt hình vào cảnh `id`: giữa hai lời đọc. Đầu chương mới: hình đổi 0,4 s sau khi chương cũ dứt lời. */
export const C = (id: string) => {
  const i = ids.indexOf(id);
  if (i < 0) throw new Error(`Không có cảnh ${id}`);
  if (i === 0) return 0;
  if (DAU_CHUONG.includes(id)) return E(ids[i - 1]) + TRE_CAT_CHUONG;
  return (E(ids[i - 1]) + S(id)) / 2;
};
/** Cuối hình của cảnh `id` */
export const CE = (id: string) => {
  const i = ids.indexOf(id);
  return i === ids.length - 1 ? tl.total : C(ids[i + 1]);
};
export const anh = (file: string) => `${slug}/anh/${file}`;
