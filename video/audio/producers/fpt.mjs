// Producer: FPT.AI TTS (https://docs.fpt.ai/docs/vi/speech/api/text-to-speech/)
//
// Chọn FPT thay Zalo vì hạn mức: free tier FPT là 100.000 ký tự/tháng, mà một clip chỉ
// ~411 ký tự — khoảng 240 clip/tháng. Free tier Zalo cạn sau ~20 request (đo thực tế
// 2026-08-04), không đủ cho nhịp làm việc thật.
//
// MỘT REQUEST CHO CẢ CLIP, không phải một request mỗi câu. Mốc câu suy ra bằng
// `tach-cau.mjs` (dò khoảng lặng). Xem module đó để biết vì sao cách này đủ chính xác.
//
// Khác Zalo ở một điểm: API này BẤT ĐỒNG BỘ — trả về một URL, file sẵn sàng sau
// 5 giây tới 2 phút. Phải poll.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { tachCau } from "../tach-cau.mjs";

const URL_API = "https://api.fpt.ai/hmi/tts/v5";

/** Doc ghi 5 giây tới 2 phút. Poll thưa dần, tổng ~2.5 phút. */
const POLL_MS = [4000, 4000, 6000, 8000, 10000, 15000, 20000, 30000, 30000, 30000];

const SO_LAN_THU = 3;
const nghi = (ms) => new Promise((r) => setTimeout(r, ms));

function layKey() {
  const k = process.env.FPT_TTS_KEY;
  if (!k) {
    throw new Error(
      "Thiếu FPT_TTS_KEY. Lấy khoá ở https://console.fpt.ai rồi đặt vào video/.env.local\n" +
        "Xem video/.env.example. Đừng bao giờ commit khoá."
    );
  }
  return k;
}

async function goiApi({ key, text, voice, speed }) {
  const res = await fetch(URL_API, {
    method: "POST",
    headers: {
      api_key: key,
      voice: voice.name ?? "linhsan",
      speed: String(speed),
      format: "wav", // WAV chứ không MP3: ffprobe đo MP3 chỉ là ước lượng theo bitrate
    },
    body: text,
  });

  const j = await res.json();
  if (j.error !== 0 && j.error !== undefined) {
    throw new Error(`FPT error=${j.error}: ${j.message ?? "không rõ"}`);
  }
  if (!j.async) throw new Error(`FPT không trả link async. Phản hồi: ${JSON.stringify(j).slice(0, 300)}`);
  return j.async;
}

async function taiVe(url, fileRa) {
  for (const cho of POLL_MS) {
    await nghi(cho);
    const r = await fetch(url);
    if (!r.ok) continue;
    const buf = Buffer.from(await r.arrayBuffer());
    // File chưa sinh xong thì server trả về nội dung rất ngắn hoặc trang lỗi.
    if (buf.length > 20000) {
      writeFileSync(fileRa, buf);
      return;
    }
  }
  throw new Error(`Tải audio từ ${url} thất bại sau ${POLL_MS.length} lần poll`);
}

/** Cache theo VĂN BẢN: sửa chữ trong kịch bản thì buộc sinh lại, không dùng audio cũ. */
function daCo(fileWav, fileText, text) {
  if (!existsSync(fileWav) || !existsSync(fileText)) return false;
  try {
    return readFileSync(fileText, "utf8") === text;
  } catch {
    return false;
  }
}

export async function sinhAudio({ script, thuMuc, tenFileAudio }) {
  const key = layKey();
  const speed = script.voice.speed ?? 0; // thang FPT: -3 (chậm) … +3 (nhanh)

  // Nối bằng khoảng trắng. Mỗi câu trong kịch bản đã kết thúc bằng dấu chấm, nên TTS
  // tự nghỉ ở đó — đó chính là khoảng lặng mà tach-cau.mjs sẽ dò.
  const text = script.sentences.map((s) => s.text).join(" ");

  const fileWav = join(thuMuc, "goc.wav");
  const fileText = join(thuMuc, "goc.txt");
  let soLanThu = 1;

  if (daCo(fileWav, fileText, text)) {
    process.stdout.write("  dùng lại audio đã sinh\n");
  } else {
    let loiCuoi = null;
    let xong = false;
    for (let lan = 0; lan < SO_LAN_THU && !xong; lan++) {
      if (lan > 0) await nghi(5000 * lan);
      try {
        const url = await goiApi({ key, text, voice: script.voice, speed });
        await taiVe(url, fileWav);
        writeFileSync(fileText, text, "utf8");
        xong = true;
        soLanThu = lan + 1;
      } catch (err) {
        loiCuoi = err;
      }
    }
    if (!xong) throw new Error(`FPT thất bại sau ${SO_LAN_THU} lần: ${loiCuoi?.message}`);
  }

  // Mốc câu suy từ khoảng lặng. Ném lỗi nếu không tìm đủ chỗ ngắt — đừng đoán.
  const { durationMs, sentences } = tachCau(
    script.sentences.map((s) => ({ id: s.id, text: s.text })),
    fileWav
  );

  // File nguồn chính là file phát — không cần nối gì.
  const { copyFileSync } = await import("node:fs");
  copyFileSync(fileWav, join(thuMuc, tenFileAudio));

  return {
    producer: "fpt",
    audioFile: tenFileAudio,
    durationMs,
    soLanThu,
    // Không có `words`: FPT không cấp mốc cấp từ. Phụ đề tự xuống cấp về theo câu.
    sentences,
  };
}
