/* Mốc thời gian của V067 theo giọng đọc (public/sot-xuat-huyet/timeline.json, sinh bằng `npm run voice -- V067`, git bỏ qua).
   Cảnh tra theo mã ("c5-2"), mọi mốc là GIÂY TUYỆT ĐỐI lấy theo cảnh (S/E) hoặc theo chữ (W/WE), không đặt số cứng. */
import data from '../../public/sot-xuat-huyet/timeline.json';
import {makeTimeline, type Timeline} from '../../src/timeline';

export const slug = 'sot-xuat-huyet';

/** Cảnh đầu của mỗi chương từ chương 1 trở đi: trước các cảnh này có một quãng lặng để người xem kịp đọc tên chương */
export const DAU_CHUONG = ['c1-1', 'c2-1', 'c3-1', 'c4-1', 'c5-1', 'c6-1', 'c7-1'];
/** Giây lặng chèn thêm trước mỗi chương (cộng với khoảng nghỉ 0,3 s sẵn có giữa hai lời đọc). Giọng không đọc lại: chỉ dời mốc, tiếng của từng cảnh giữ nguyên. */
export const GAP_CHUONG = 1.8;
/** Hình đổi sang chương mới sau khi lời chương cũ dứt bấy nhiêu giây (chương cũ còn giữ hình đến lúc đó) */
const TRE_CAT_CHUONG = 0.4;
/** Quãng lặng thêm trước một cảnh để thẻ chữ cuối cảnh trước (không có trong lời đọc) đủ thời gian đọc */
const NGHI_DOC: Record<string, number> = {};

/** Dời mọi mốc (đầu cảnh, từng chữ, nhãn, tổng) theo số quãng lặng đã đi qua, nên phụ đề, SFX, nhạc và thẻ chữ tự đi theo giọng. */
const chenQuangLang = (raw: Timeline): Timeline => {
  let k = 0;
  let them = 0;
  const r3 = (x: number) => Math.round(x * 1000) / 1000;
  const scenes = raw.scenes.map((s) => {
    if (DAU_CHUONG.includes(s.id)) k++;
    them += NGHI_DOC[s.id] ?? 0;
    const d = k * GAP_CHUONG + them;
    return {
      ...s,
      start: r3(s.start + d),
      words: s.words.map((w) => ({...w, t0: r3(w.t0 + d), t1: r3(w.t1 + d)})),
      labels: s.labels.map((l) => ({...l, t: r3(l.t + d)})),
    };
  });
  return {total: r3(raw.total + k * GAP_CHUONG + them), scenes};
};

export const {timeline, S, E, W, WE} = makeTimeline(chenQuangLang(data as unknown as Timeline));
export const tl: Timeline = timeline;
const ids = tl.scenes.map((s) => s.id);

/** Mốc cắt hình vào cảnh `id`: giữa hai lời đọc, để hình đổi trong khoảng nghỉ. Cảnh đầu bắt đầu từ 0.
 *  Đầu chương mới: hình đổi ngay sau khi chương cũ dứt lời, để tên chương hiện suốt quãng lặng. */
export const C = (id: string) => {
  const i = ids.indexOf(id);
  if (i < 0) throw new Error(`Không có cảnh ${id}`);
  if (i === 0) return 0;
  if (DAU_CHUONG.includes(id)) return E(ids[i - 1]) + TRE_CAT_CHUONG;
  if (id in NGHI_DOC) return S(id) - TRE_CAT_CHUONG;
  return (E(ids[i - 1]) + S(id)) / 2;
};
/** Cuối hình của cảnh `id` (= mốc cắt của cảnh kế; cảnh cuối chạy tới hết video) */
export const CE = (id: string) => {
  const i = ids.indexOf(id);
  return i === ids.length - 1 ? tl.total : C(ids[i + 1]);
};
/** Ảnh AI: đường dẫn tính từ video/public */
export const anh = (file: string) => `${slug}/anh/${file}`;
/** Giây hoà tan khi sang chương */
export const HOA_TAN = 0.7;
export const idSau = (id: string) => ids[ids.indexOf(id) + 1] ?? '';
