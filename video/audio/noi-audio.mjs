// Nối audio từng câu thành một file, chèn khoảng lặng giữa các câu.
//
// Vì sao tồn tại: các nhà cung cấp TTS nội địa (Zalo, FPT) chỉ trả file audio, KHÔNG
// trả mốc thời gian. Nên ta sinh từng câu rồi tự đo — cách này còn cho timing chính xác
// hơn đường edge-tts cũ (đo trực tiếp thay vì đối chiếu SentenceBoundary).
//
// Khoảng lặng không phải chi tiết phụ: nó là đòn bẩy chính chống lại giọng đọc đều.
// Dừng sau câu hook, dừng trước câu chốt — đó là nhịp.
import { doThoiLuongMs, ffmpeg } from "./ffmpeg.mjs";

/** Nghỉ mặc định giữa hai câu, nếu câu đó không tự khai `pauseAfterMs`. */
export const NGHI_MAC_DINH_MS = 200;

/**
 * @param {{id, text, file, pauseAfterMs?}[]} cau  theo đúng thứ tự đọc
 * @param {string} fileRa  đường dẫn file audio gộp (nên là .wav)
 * @returns {{ durationMs, sentences }}
 */
export function noiAudio(cau, fileRa) {
  if (cau.length === 0) throw new Error("Không có câu nào để nối");

  // Đo TỪNG file trước khi nối. Đây là nguồn duy nhất của timing — không suy diễn từ
  // số ký tự, không ước lượng theo tốc độ đọc.
  const doDai = cau.map((c) => doThoiLuongMs(c.file));

  // Câu cuối không cần nghỉ sau — nó là hết clip.
  const nghi = cau.map((c, i) =>
    i === cau.length - 1 ? 0 : Math.max(0, c.pauseAfterMs ?? NGHI_MAC_DINH_MS)
  );

  // apad chèn khoảng lặng vào cuối mỗi câu; concat gộp lại.
  // aformat trước concat là bắt buộc: concat đòi mọi input cùng sample rate và layout.
  const chuoi = cau
    .map((_, i) => {
      const pad = nghi[i] > 0 ? `,apad=pad_dur=${(nghi[i] / 1000).toFixed(3)}` : "";
      return `[${i}:a]aformat=sample_fmts=s16:sample_rates=24000:channel_layouts=mono${pad}[a${i}]`;
    })
    .join(";");

  const nhan = cau.map((_, i) => `[a${i}]`).join("");
  const filter = `${chuoi};${nhan}concat=n=${cau.length}:v=0:a=1[out]`;

  ffmpeg([
    "-y",
    ...cau.flatMap((c) => ["-i", c.file]),
    "-filter_complex", `"${filter}"`,
    "-map", '"[out]"',
    fileRa,
  ]);

  // Mốc suy từ độ dài đo được + khoảng nghỉ, cộng dồn.
  let moc = 0;
  const sentences = cau.map((c, i) => {
    const startMs = moc;
    const endMs = moc + doDai[i];
    moc = endMs + nghi[i];
    return { id: c.id, text: c.text, startMs, endMs };
  });

  // Đối chiếu với file thật: nếu lệch nhiều thì apad/concat đã làm gì khác dự tính.
  const thucTe = doThoiLuongMs(fileRa);
  const tinhToan = moc;
  if (Math.abs(thucTe - tinhToan) > 400) {
    throw new Error(
      `Thời lượng file nối (${thucTe}ms) lệch tính toán (${tinhToan}ms) quá 400ms. ` +
        `Kiểm lại filter apad/concat trước khi tin timing này.`
    );
  }

  return { durationMs: thucTe, sentences };
}
