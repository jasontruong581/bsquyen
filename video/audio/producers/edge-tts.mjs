// Producer nhịp A: giọng máy edge-tts.
//
// Gọi edge_tts_run.py (Python API cho mốc câu thô), rồi khớp mốc đó với câu trong
// kịch bản. Vì ta biết trước chính xác văn bản, đây là bài toán khớp tuần tự có
// đối chiếu — không phải nhận dạng. Lệch thì dừng, không đoán.
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { chuanHoa } from "../word-to-sentence.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PY = join(HERE, "edge_tts_run.py");

function chayPython(cfg) {
  return new Promise((resolve, reject) => {
    // PYTHONIOENCODING bắt buộc: console Windows mặc định cp1252, in tiếng Việt là vỡ.
    const p = spawn("python", [PY], {
      env: { ...process.env, PYTHONIOENCODING: "utf-8" },
      stdio: ["pipe", "pipe", "inherit"],
    });
    let out = "";
    p.stdout.setEncoding("utf8");
    p.stdout.on("data", (d) => (out += d));
    p.on("error", reject);
    p.on("close", (code) => {
      if (code !== 0) return reject(new Error(`edge_tts_run.py thoát với mã ${code}`));
      try {
        resolve(JSON.parse(out));
      } catch (err) {
        reject(new Error(`Không parse được output của edge_tts_run.py: ${err.message}`));
      }
    });
    p.stdin.end(JSON.stringify(cfg), "utf8");
  });
}

export async function sinhAudio({ script, thuMuc, tenFileAudio }) {
  const cau = script.sentences;
  const kq = await chayPython({
    text: cau.map((s) => s.text).join(" "),
    voice: script.voice.name,
    rate: script.voice.rate ?? "+0%",
    mp3Path: join(thuMuc, tenFileAudio),
  });

  const moc = kq.sentenceBoundaries;

  // Cạm bẫy đã biết: edge-tts tự tách câu theo dấu chấm của NÓ. Câu có dấu chấm giữa
  // chừng (viết tắt, số thập phân) bị tách thành hai mốc và làm lệch toàn bộ phần sau.
  if (moc.length !== cau.length) {
    throw new Error(
      `Lệch số mốc: kịch bản có ${cau.length} câu nhưng edge-tts trả ${moc.length} mốc.\n` +
        `Mốc edge-tts nhận được:\n` +
        moc.map((m, i) => `  [${i}] ${m.text}`).join("\n") +
        `\nThường do một câu chứa dấu chấm giữa chừng. Tách hoặc viết lại câu đó.`
    );
  }

  // Đối chiếu text từng mốc — chặn trường hợp số mốc khớp nhưng nội dung lệch.
  moc.forEach((m, i) => {
    if (chuanHoa(m.text) !== chuanHoa(cau[i].text)) {
      throw new Error(
        `Text mốc ${i} không khớp câu ${cau[i].id}:\n` +
          `  kịch bản: ${cau[i].text}\n  edge-tts: ${m.text}`
      );
    }
  });

  return {
    producer: "edge-tts",
    audioFile: tenFileAudio,
    durationMs: kq.durationMs,
    soLanThu: kq.soLanThu,
    // Không có `words`: edge-tts 7.2.8 không phát WordBoundary. Nhịp B sẽ có.
    sentences: cau.map((s, i) => ({
      id: s.id,
      text: s.text,
      startMs: moc[i].startMs,
      endMs: moc[i].endMs,
    })),
  };
}
