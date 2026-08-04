// Producer: Zalo TTS (https://ai.zalo.solutions/docs/api/text-to-audio-converter)
//
// Thay edge-tts vì hai lý do đo được:
//   - Giọng miền Nam tự nhiên, đúng vùng phòng khám (TP.HCM)
//   - speaker_id 1 ở speed 1.0 đọc 3.84 token/giây → clip ra 24.2s, nhanh hơn edge-tts
//     1.20× mà không cần ép speed. Trùng nhịp reel tham chiếu (24.4s).
//
// Khác edge-tts ở một điểm quyết định kiến trúc: Zalo KHÔNG trả mốc thời gian. Nên ta
// sinh từng câu một rồi tự đo bằng ffprobe. Đổi lại được hai thứ: mốc chính xác tuyệt
// đối, và điều khiển được khoảng lặng từng câu (xem noi-audio.mjs).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { NGHI_MAC_DINH_MS, noiAudio } from "../noi-audio.mjs";

const URL_API = "https://api.zalo.ai/v1/tts/synthesize";

const SO_LAN_THU = 4;
const CHO_MS = [0, 1500, 4000, 9000];

/**
 * Nghỉ giữa hai request.
 *
 * Free tier chặn theo cửa sổ ngắn: gửi 7 câu liên tiếp thì tới câu thứ 7 trả
 * error_code=429. Đo thực tế 2026-08-04. Giãn ra thì không vướng, và tổng thêm
 * ~18 giây cho một clip — chấp nhận được cho việc chạy vài lần mỗi tháng.
 */
const CHO_GIUA_CAU_MS = 2800;

/** 429 là rate limit, không phải lỗi tạm — phải chờ hẳn, backoff ngắn vô dụng. */
const CHO_KHI_429_MS = [0, 15000, 30000, 60000];

const nghi = (ms) => new Promise((r) => setTimeout(r, ms));

/** WAV, không MP3 — ffprobe đo MP3 chỉ là ước lượng theo bitrate. */
const ENCODE_WAV = "0";

function layKey() {
  const k = process.env.ZALO_TTS_KEY;
  if (!k) {
    throw new Error(
      "Thiếu ZALO_TTS_KEY. Đặt trong video/.env.local (đã gitignore) rồi chạy lại.\n" +
        "Xem video/.env.example. Đừng bao giờ commit khoá."
    );
  }
  return k;
}

async function motCau({ key, text, voice, speed, fileRa }) {
  const body = new URLSearchParams({
    input: text,
    speaker_id: String(voice.speakerId ?? 1),
    speed: String(speed),
    encode_type: ENCODE_WAV,
  });

  const res = await fetch(URL_API, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const j = await res.json();
  if (j.error_code !== 0) {
    // 401 = sai khoá, 155 = quá 2000 ký tự, 150 = tham số sai
    throw new Error(`Zalo error_code=${j.error_code}: ${j.error_message}`);
  }

  // API trả URL streaming, file có thể chưa sẵn sàng ngay lập tức.
  for (let lan = 0; lan < 6; lan++) {
    await nghi(lan === 0 ? 700 : 1400);
    const a = await fetch(j.data.url);
    if (!a.ok) continue;
    const buf = Buffer.from(await a.arrayBuffer());
    if (buf.length > 5000) {
      writeFileSync(fileRa, buf);
      return;
    }
  }
  throw new Error(`Tải audio từ ${j.data.url} thất bại sau 6 lần thử`);
}

/**
 * Đã sinh câu này với đúng văn bản này chưa?
 *
 * Có cache là vì rate limit: khi chạy lại sau khi bị 429 giữa chừng, không có lý gì
 * đốt quota để sinh lại những câu đã xong. Khoá cache là VĂN BẢN, không phải id câu —
 * sửa chữ trong kịch bản thì phải sinh lại, nếu không phụ đề sẽ lệch giọng âm thầm.
 */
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
  const speed = script.voice.speed ?? 1.0;
  let soLanThu = 1;

  const cau = [];
  let daGoiApi = false;

  for (const s of script.sentences) {
    const fileRa = join(thuMuc, `cau-${s.id}.wav`);
    const fileText = join(thuMuc, `cau-${s.id}.txt`);

    if (daCo(fileRa, fileText, s.text)) {
      process.stdout.write(`  ${s.id} dùng lại bản đã sinh\n`);
    } else {
      // Giãn nhịp giữa các request để không chạm rate limit của free tier.
      if (daGoiApi) await nghi(CHO_GIUA_CAU_MS);
      daGoiApi = true;

      let loiCuoi = null;
      let xong = false;

      for (let lan = 0; lan < SO_LAN_THU && !xong; lan++) {
        const la429 = String(loiCuoi?.message ?? "").includes("error_code=429");
        const cho = la429 ? CHO_KHI_429_MS[lan] : CHO_MS[lan];
        if (cho) await nghi(cho);

        try {
          await motCau({ key, text: s.text, voice: script.voice, speed, fileRa });
          writeFileSync(fileText, s.text, "utf8");
          xong = true;
          soLanThu = Math.max(soLanThu, lan + 1);
        } catch (err) {
          loiCuoi = err;
          // 401 là sai khoá — retry vô nghĩa.
          if (String(err.message).includes("error_code=401")) throw err;
          if (String(err.message).includes("error_code=429")) {
            process.stdout.write(`  ${s.id} bị rate limit, chờ rồi thử lại\n`);
          }
        }
      }
      if (!xong) {
        throw new Error(
          `Câu ${s.id} thất bại sau ${SO_LAN_THU} lần: ${loiCuoi?.message}\n` +
            `Các câu đã xong được giữ lại — chạy lại lệnh này sẽ tiếp tục từ chỗ dừng.`
        );
      }
    }

    cau.push({
      id: s.id,
      text: s.text,
      file: fileRa,
      pauseAfterMs: s.pauseAfterMs ?? NGHI_MAC_DINH_MS,
    });
  }

  const { durationMs, sentences } = noiAudio(cau, join(thuMuc, tenFileAudio));

  return {
    producer: "zalo",
    audioFile: tenFileAudio,
    durationMs,
    soLanThu,
    // Không có `words`: Zalo không cấp mốc cấp từ. Phụ đề tự xuống cấp về theo câu.
    sentences,
  };
}
