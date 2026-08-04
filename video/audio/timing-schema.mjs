// Hợp đồng `timing.json` — dùng chung cho nhịp A (giọng máy) và nhịp B (giọng bác sĩ).
//
// Đây là ranh giới duy nhất giữa "cái gì sinh ra audio" và "cái gì vẽ hình".
// Renderer đọc file này và KHÔNG BIẾT audio đến từ đâu. Giữ được ranh giới này thì
// thay giọng máy bằng giọng bác sĩ chỉ là thêm một producer.
//
//   {
//     clipId: string,
//     producer: "edge-tts" | "whisper",
//     audioFile: string,          // tương đối với thư mục chứa timing.json
//     durationMs: number,
//     sentences: [{
//       id: string,               // khớp sentences[].id trong script.json
//       text: string,
//       startMs: number,
//       endMs: number,
//       words?: [{ text, startMs, endMs }]   // TUỲ CHỌN
//     }]
//   }
//
// `words` tuỳ chọn có lý do đo được: edge-tts 7.2.8 chỉ phát SentenceBoundary, không
// phát WordBoundary (đúng với cả tiếng Việt lẫn tiếng Anh). Nhịp B lấy mốc từ whisper
// nên sẽ có `words`. Phụ đề phải tự xuống cấp, không được đòi `words`.

export const PRODUCERS = ["fpt", "zalo", "edge-tts", "whisper"];

/** Ngưỡng chồng lấn coi là "quirk của nhà cung cấp" chứ không phải dữ liệu sai. */
const CHONG_LAN_CHO_PHEP_MS = 250;

/**
 * Ép mốc thời gian thành dãy tuần tự chặt: câu sau không bắt đầu trước khi câu
 * trước kết thúc.
 *
 * Cần thiết vì edge-tts tính khoảng lặng cuối câu vào `duration`, làm câu trước
 * "kết thúc" trễ hơn câu sau bắt đầu ~50ms. Để nguyên thì có 50ms hai khối phụ đề
 * cùng hiện trên màn hình.
 *
 * Đặt ở đây (cạnh hợp đồng) chứ không đặt trong producer edge-tts, vì whisper ở
 * nhịp B cũng có thể trả mốc chồng nhẹ — chuẩn hoá một chỗ thì cả hai nhịp cùng sạch.
 *
 * Chồng lấn lớn hơn ngưỡng thì NÉM LỖI, không cắt: đó là dấu hiệu audio và văn bản
 * không cùng nội dung, im lặng sửa sẽ tạo phụ đề lệch mà không ai biết.
 */
export function chuanHoaMoc(sentences) {
  for (let i = 0; i < sentences.length - 1; i++) {
    const chongLan = sentences[i].endMs - sentences[i + 1].startMs;
    if (chongLan <= 0) continue;
    if (chongLan > CHONG_LAN_CHO_PHEP_MS) {
      throw new Error(
        `Câu "${sentences[i].id}" chồng câu "${sentences[i + 1].id}" ${chongLan}ms ` +
          `(ngưỡng ${CHONG_LAN_CHO_PHEP_MS}ms). Audio và văn bản có thể không cùng nội dung.`
      );
    }
    sentences[i].endMs = sentences[i + 1].startMs;
  }
  return sentences;
}

export function kiemTiming(t) {
  const loi = [];
  const so = (v) => typeof v === "number" && Number.isFinite(v);

  if (!t || typeof t !== "object") return ["timing.json không phải object"];
  for (const f of ["clipId", "producer", "audioFile", "durationMs", "sentences"]) {
    if (t[f] === undefined) loi.push(`thiếu "${f}"`);
  }
  if (loi.length) return loi;

  if (!PRODUCERS.includes(t.producer)) {
    loi.push(`producer "${t.producer}" không nằm trong ${PRODUCERS.join(", ")}`);
  }
  if (!so(t.durationMs) || t.durationMs <= 0) loi.push(`durationMs không hợp lệ: ${t.durationMs}`);
  if (!Array.isArray(t.sentences) || t.sentences.length === 0) {
    loi.push("sentences rỗng");
    return loi;
  }

  let truoc = -1;
  t.sentences.forEach((s, i) => {
    if (!s.id) loi.push(`sentences[${i}] thiếu id`);
    if (!so(s.startMs) || !so(s.endMs)) return loi.push(`${s.id}: mốc không phải số`);
    if (s.endMs <= s.startMs) loi.push(`${s.id}: endMs (${s.endMs}) không lớn hơn startMs (${s.startMs})`);
    if (s.startMs < truoc) loi.push(`${s.id}: bắt đầu (${s.startMs}) trước khi câu trước kết thúc (${truoc})`);
    truoc = s.endMs;

    if (s.words !== undefined) {
      if (!Array.isArray(s.words)) return loi.push(`${s.id}: words phải là array`);
      let w = -1;
      s.words.forEach((x, j) => {
        if (!so(x.startMs) || !so(x.endMs)) loi.push(`${s.id}.words[${j}]: mốc không phải số`);
        else if (x.startMs < w) loi.push(`${s.id}.words[${j}]: mốc không tăng dần`);
        else w = x.endMs;
      });
    }
  });

  const cuoi = t.sentences[t.sentences.length - 1];
  if (so(cuoi?.endMs) && cuoi.endMs > t.durationMs + 1) {
    loi.push(`câu cuối kết thúc ở ${cuoi.endMs}ms, vượt durationMs ${t.durationMs}`);
  }

  return loi;
}
