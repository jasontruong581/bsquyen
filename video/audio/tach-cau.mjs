// Tìm mốc câu trong MỘT file audio, bằng cách dò khoảng lặng.
//
// VÌ SAO TỒN TẠI
//
// Cách đơn giản nhất để có mốc câu là sinh từng câu một rồi đo. Nhưng nó ngốn 7–9
// request mỗi clip, và free tier của Zalo cạn sau ~20 request (đo thực tế 2026-08-04).
// Module này đổi 7–9 request thành **một** request: đọc cả clip một lần, rồi tìm chỗ
// ngắt câu bằng filter `silencedetect` của ffmpeg.
//
// Nó cũng độc lập với nhà cung cấp — dùng được cho Zalo, FPT, hay **giọng thật của bác
// sĩ** khi bác sĩ đọc liền một take. Đó là lý do nó nằm ở đây chứ không nằm trong một
// producer cụ thể.
//
// NGUYÊN TẮC: ta BIẾT TRƯỚC số câu. Đây không phải bài toán nhận dạng mà là bài toán
// chọn N−1 chỗ ngắt hợp lý nhất trong danh sách khoảng lặng. Không đủ chỗ ngắt thì
// báo lỗi to, đừng đoán — phụ đề lệch âm thầm là lỗi tệ nhất.
import { doThoiLuongMs, ffmpegLog } from "./ffmpeg.mjs";

/** Ngưỡng coi là im lặng. −35dB đủ rộng để bắt khoảng nghỉ của TTS lẫn người thật. */
const NGUONG_DB = -35;

/** Khoảng lặng ngắn hơn mức này là nhịp trong câu (sau dấu phẩy), không phải ngắt câu. */
const TOI_THIEU_S = 0.14;

/**
 * Đọc các khoảng lặng từ log của ffmpeg.
 * @returns {{startMs, endMs, dobMs}[]}
 */
export function doKhoangLang(file) {
  const log = ffmpegLog([
    "-hide_banner",
    "-i", file,
    "-af", `silencedetect=noise=${NGUONG_DB}dB:d=${TOI_THIEU_S}`,
    "-f", "null",
    "-",
  ]);

  const khoang = [];
  let dangMo = null;

  for (const dong of log.split(/\r?\n/)) {
    const batDau = dong.match(/silence_start:\s*(-?[\d.]+)/);
    if (batDau) {
      dangMo = Math.max(0, Math.round(Number.parseFloat(batDau[1]) * 1000));
      continue;
    }
    const ketThuc = dong.match(/silence_end:\s*([\d.]+)/);
    if (ketThuc && dangMo !== null) {
      const endMs = Math.round(Number.parseFloat(ketThuc[1]) * 1000);
      khoang.push({ startMs: dangMo, endMs, dobMs: endMs - dangMo });
      dangMo = null;
    }
  }
  return khoang;
}

/**
 * Suy mốc từng câu từ một file audio liền mạch.
 *
 * @param {{id: string, text: string}[]} cauKichBan  câu theo đúng thứ tự đọc
 * @param {string} file  file audio chứa TOÀN BỘ clip
 * @returns {{ durationMs, sentences }}
 */
export function tachCau(cauKichBan, file) {
  const durationMs = doThoiLuongMs(file);
  const soCau = cauKichBan.length;

  if (soCau === 1) {
    return {
      durationMs,
      sentences: [{ id: cauKichBan[0].id, text: cauKichBan[0].text, startMs: 0, endMs: durationMs }],
    };
  }

  const tatCa = doKhoangLang(file);

  // Bỏ khoảng lặng ở hai đầu file — chúng không phải chỗ ngắt câu.
  const giua = tatCa.filter((k) => k.startMs > 150 && k.endMs < durationMs - 150);

  if (giua.length < soCau - 1) {
    throw new Error(
      `Cần ${soCau - 1} chỗ ngắt cho ${soCau} câu nhưng chỉ tìm được ${giua.length} ` +
        `khoảng lặng ở giữa (ngưỡng ${NGUONG_DB}dB, tối thiểu ${TOI_THIEU_S}s).\n` +
        `Thử hạ ngưỡng, hoặc quay lại cách sinh từng câu cho clip này.`
    );
  }

  // Chọn N−1 khoảng lặng DÀI NHẤT làm chỗ ngắt câu, rồi xếp lại theo thời gian.
  // Dài nhất là tiêu chí đúng vì TTS nghỉ ở cuối câu lâu hơn nghỉ sau dấu phẩy.
  const ngat = giua
    .slice()
    .sort((a, b) => b.dobMs - a.dobMs)
    .slice(0, soCau - 1)
    .sort((a, b) => a.startMs - b.startMs);

  // Ranh giới đặt ở ĐIỂM GIỮA khoảng lặng, không ở hai mép.
  //
  // Đo thực tế trên dữ liệu có mốc thật đã biết: dùng mép khoảng lặng thì mọi mốc bắt
  // đầu trễ ~210ms và mọi mốc kết thúc sớm ~210ms — lệch hệ thống, không ngẫu nhiên.
  // Nguyên nhân: silencedetect đánh dấu vùng dưới ngưỡng, còn ranh giới thật nằm bên
  // trong vùng đó vì đuôi tiếng tắt dần dưới −35dB.
  //
  // Điểm giữa bù được lệch đó, và còn bỏ được khoảng chết giữa hai câu — phụ đề hiện
  // liên tục, không có frame nào trống chữ.
  const bienMs = ngat.map((k) => Math.round((k.startMs + k.endMs) / 2));

  const sentences = cauKichBan.map((c, i) => ({
    id: c.id,
    text: c.text,
    startMs: i === 0 ? 0 : bienMs[i - 1],
    endMs: i === soCau - 1 ? durationMs : bienMs[i],
  }));

  // Kiểm tỉnh táo: độ dài câu phải tỉ lệ thô với số ký tự. Lệch quá xa nghĩa là đã
  // chọn sai chỗ ngắt — thà báo lỗi còn hơn ra phụ đề lệch.
  const tongKyTu = cauKichBan.reduce((n, c) => n + c.text.length, 0);
  const tongDoc = sentences.reduce((n, s) => n + (s.endMs - s.startMs), 0);
  for (let i = 0; i < soCau; i++) {
    const thucTe = sentences[i].endMs - sentences[i].startMs;
    const mongDoi = (cauKichBan[i].text.length / tongKyTu) * tongDoc;
    if (thucTe < mongDoi * 0.45 || thucTe > mongDoi * 2.2) {
      throw new Error(
        `Câu "${cauKichBan[i].id}" dài ${thucTe}ms nhưng theo số ký tự phải khoảng ` +
          `${Math.round(mongDoi)}ms. Chỗ ngắt câu có thể đã chọn sai.\n` +
          `Text: ${cauKichBan[i].text}`
      );
    }
  }

  return { durationMs, sentences };
}
