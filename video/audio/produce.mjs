// Sinh audio + timing.json cho một clip (hoặc tất cả).
//
//   node audio/produce.mjs                       # tất cả kịch bản
//   node audio/produce.mjs tam-soat-ung-thu-gan-01
//
// Ghi ra `public/audio/<clip-id>/` chứ không phải `out/`: <Audio> của Remotion nạp
// file qua staticFile(), mà staticFile() chỉ phân giải từ public/. `out/` chỉ giữ
// MP4 thành phẩm. Cả hai đều đã nằm trong .gitignore.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { sinhAudio as edgeTts } from "./producers/edge-tts.mjs";
import { sinhAudio as fpt } from "./producers/fpt.mjs";
import { sinhAudio as zalo } from "./producers/zalo.mjs";
import { chuanHoaMoc, kiemTiming } from "./timing-schema.mjs";

const VIDEO_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPTS = join(VIDEO_DIR, "scripts");
const AUDIO_OUT = join(VIDEO_DIR, "public", "audio");

// Thêm nguồn giọng = thêm một dòng ở đây. Renderer không đổi dòng nào.
// Đã chứng minh: thêm "zalo" (2026-08-04) không cần sửa gì trong video/src/.
const PRODUCERS = {
  fpt: fpt, // đang dùng — 1 request/clip, free tier 100k ký tự/tháng
  zalo: zalo, // giọng tốt nhưng free tier cạn sau ~20 request
  "edge-tts": edgeTts, // giữ lại để đối chiếu
  // "bac-si": giongBacSi,   ← khi thu giọng thật của bác sĩ, dùng lại tach-cau.mjs
};

async function motClip(clipId) {
  const script = JSON.parse(readFileSync(join(SCRIPTS, `${clipId}.json`), "utf8"));
  const producer = PRODUCERS[script.voice.provider];
  if (!producer) {
    throw new Error(
      `Chưa có producer cho voice.provider "${script.voice.provider}". ` +
        `Đã đăng ký: ${Object.keys(PRODUCERS).join(", ")}`
    );
  }

  const thuMuc = join(AUDIO_OUT, clipId);
  mkdirSync(thuMuc, { recursive: true });

  const kq = await producer({ script, thuMuc, tenFileAudio: "voice.mp3" });
  const timing = { clipId, ...kq };
  delete timing.soLanThu;

  // Chuẩn hoá trước khi kiểm: mọi producer đều có thể trả mốc chồng nhẹ.
  chuanHoaMoc(timing.sentences);

  const loi = kiemTiming(timing);
  if (loi.length) {
    throw new Error(`timing.json không hợp lệ:\n  ${loi.join("\n  ")}`);
  }

  writeFileSync(join(thuMuc, "timing.json"), JSON.stringify(timing, null, 2) + "\n", "utf8");

  const giay = (timing.durationMs / 1000).toFixed(2);
  const canhBao = timing.durationMs > 32000 ? "  ⚠ dài hơn 32s" : "";
  const thu = kq.soLanThu > 1 ? `  (retry ${kq.soLanThu} lần)` : "";
  console.log(`✓ ${clipId}  ${giay}s  ${timing.sentences.length} câu${thu}${canhBao}`);
  return timing;
}

const dsClip = process.argv[2]
  ? [process.argv[2]]
  : readdirSync(SCRIPTS)
      .filter((f) => f.endsWith(".json"))
      .map((f) => basename(f, ".json"))
      .sort();

let hong = 0;
for (const id of dsClip) {
  try {
    await motClip(id);
  } catch (err) {
    hong++;
    console.error(`✗ ${id}\n    ${err.message.replace(/\n/g, "\n    ")}`);
  }
}
process.exit(hong ? 1 : 0);
