// Gọi ffmpeg/ffprobe qua bản bundled của Remotion.
//
// Máy này KHÔNG cài ffmpeg hệ thống. Remotion bundle sẵn n7.1 với các filter cần dùng
// (`concat`, `apad`, `aresample`, `aformat`, `loudnorm`, `atempo`) — kiểm bằng
// `npx remotion ffprobe`. Không cần bắt user cài thêm gì.
//
// Lưu ý: bản bundled KHÔNG có `afftdn` (khử ồn). Khi tới bước thu giọng thật của bác sĩ
// mà cần khử ồn thì phải cài ffmpeg đầy đủ.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const VIDEO_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");

function chay(lenh, args, layStderr = false) {
  // shell: true bắt buộc trên Windows — npx là file .cmd, CreateProcess không chạy
  // trực tiếp được và sẽ thất bại IM LẶNG (không output, không error, chỉ exit != 0).
  const r = spawnSync("npx", ["remotion", lenh, ...args], {
    cwd: VIDEO_DIR,
    encoding: "utf8",
    shell: true,
    maxBuffer: 32 * 1024 * 1024,
  });
  if (r.error) throw new Error(`Không chạy được npx remotion ${lenh}: ${r.error.message}`);
  if (r.status !== 0) {
    throw new Error(`remotion ${lenh} thoát mã ${r.status}\n${(r.stderr || "").slice(-1500)}`);
  }
  return layStderr ? r.stderr || "" : r.stdout;
}

export const ffmpeg = (args) => chay("ffmpeg", args);

/** ffmpeg in log phân tích (silencedetect, loudnorm…) ra STDERR, không phải stdout. */
export const ffmpegLog = (args) => chay("ffmpeg", args, true);

/**
 * Thời lượng file audio, tính bằng mili-giây.
 *
 * Dùng WAV chứ đừng dùng MP3: với MP3, ffprobe báo "Estimating duration from bitrate,
 * this may be inaccurate" và con số lệch vài chục ms. Timing của phụ đề dựa trên số này
 * nên phải chính xác.
 */
export function doThoiLuongMs(file) {
  const out = chay("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "csv=p=0",
    file,
  ]).trim();

  const giay = Number.parseFloat(out);
  if (!Number.isFinite(giay) || giay <= 0) {
    throw new Error(`ffprobe trả thời lượng không hợp lệ cho ${file}: "${out}"`);
  }
  return Math.round(giay * 1000);
}
