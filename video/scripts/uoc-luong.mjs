/* Timeline ƯỚC LƯỢNG (không có giọng thật) cho máy không chạy được VieNeu, vd phiên dựng code trên cloud.
   Mốc từng chữ tính theo số âm tiết TTS (sau phiên âm) và dấu câu, nhịp lấy gần với giọng "Ngọc Linh" ở chế độ nghỉ "natural".
   Dùng để kiểm kiểu, chạy test và xuất khung hình xem trước; KHÔNG dùng để render bản cuối.
   Trên máy nhà, `npm run voice -- <id>` ghi đè timeline này bằng mốc của giọng thật; code cảnh tra mốc theo chữ nên tự khớp lại.
   Hàm thuần, không đụng file. */
import {readFileSync} from 'node:fs';
import {buildPhatAm} from './phat-am.mjs';

/** Giây cho một âm tiết TTS */
export const GIAY_AM_TIET = 0.23;
/** Nghỉ sau dấu kết câu (. ? ! …) giữa câu, giây */
export const NGHI_CAU = 0.4;
/** Nghỉ sau dấu phẩy, chấm phẩy, hai chấm, giây */
export const NGHI_PHAY = 0.15;
/** Đuôi lặng sau chữ cuối của cảnh, giây */
export const DUOI_CANH = 0.1;

const lam = (x) => +x.toFixed(3);

/**
 * Giọng ước lượng của một cảnh: {dur, words: [{text, t0, t1}]} (mốc tương đối trong cảnh, đúng một chữ hiển thị mỗi mục,
 * giống kết quả mergePhatAm của giọng thật).
 */
export function uocLuongCanh(text, phatAm = {}) {
  const {tokens} = buildPhatAm(text, phatAm);
  const words = [];
  let t = 0;
  tokens.forEach((tok, i) => {
    const t0 = t;
    const t1 = t0 + tok.n * GIAY_AM_TIET;
    words.push({text: tok.text, t0: lam(t0), t1: lam(t1)});
    t = t1;
    if (i === tokens.length - 1) return;
    if (/[.?!…]["”')]*$/.test(tok.text)) t += NGHI_CAU;
    else if (/[,;:]["”')]*$/.test(tok.text)) t += NGHI_PHAY;
  });
  const dur = words.length ? words[words.length - 1].t1 + DUOI_CANH : DUOI_CANH;
  return {dur: lam(dur), words};
}

/** Tệp WAV câm (PCM16 mono) dài `giay` giây, tần số mẫu `hz` (mặc định 8000 để tệp nhỏ). */
export function wavCam(giay, hz = 8000) {
  const n = Math.max(1, Math.round(giay * hz));
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0, 'latin1');
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write('WAVEfmt ', 8, 'latin1');
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(hz, 24);
  buf.writeUInt32LE(hz * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36, 'latin1');
  buf.writeUInt32LE(n * 2, 40);
  return buf;
}

/** true khi public/<thuMuc>/timeline.json có mà là bản ước lượng: test cần mốc giọng thật dùng để bỏ qua (như khi thiếu timeline). */
export function laTimelineUocLuong(thuMuc) {
  const tep = new URL(`../public/${thuMuc}/timeline.json`, import.meta.url);
  try {
    return Boolean(JSON.parse(readFileSync(tep, 'utf8')).uocLuong);
  } catch {
    return false;
  }
}
