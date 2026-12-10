/* Dựng timeline.json từ giọng đã tạo của từng cảnh. Phần thuần (không đọc/ghi file) của scripts/tao-giong.ts để kiểm thử.

   Mỗi cảnh: {id, audio, dur, words (mốc tương đối trong cảnh, đã gộp phiên âm), labels: [{at, text}], nghiSau?, chuong?}
   - `gap` giây nghỉ giữa hai cảnh (như cũ).
   - `nghiSau` (tùy chọn, giây): nghỉ thêm SAU cảnh này, dùng ở cuối chương. `dur` của cảnh vẫn là độ dài lời đọc,
     nên E(n) vẫn là lúc lời hết; cảnh kế tiếp bắt đầu muộn hơn `nghiSau`.
   - `chuong` (tùy chọn): tên chương, đặt ở cảnh đầu mỗi chương. Có thì timeline có thêm `chuongs: [{ten, start}]`
     (mốc chương cho thẻ chương và mô tả YouTube). Không cảnh nào có `chuong` thì timeline y hệt bản cũ.
   Không khai nghiSau/chuong thì kết quả giống hệt hành vi trước đây. */

export const norm = (s) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}/]/gu, '');

/** Đuôi sau lời đọc cuối (màn kết), giây */
export const DUOI_KET = 2.4;

const lam = (x) => +x.toFixed(3);

export function dungTimeline({scenes, gap, duoi = DUOI_KET}) {
  let t = 0; // giọng bắt đầu ngay giây 0, không chừa khoảng lặng đầu
  const out = [];
  const chuongs = [];
  for (const s of scenes) {
    if (s.nghiSau !== undefined && !(typeof s.nghiSau === 'number' && s.nghiSau >= 0)) {
      throw new Error(`Cảnh ${s.id}: nghiSau phải là số giây >= 0, không phải ${JSON.stringify(s.nghiSau)}`);
    }
    if (s.chuong !== undefined && (typeof s.chuong !== 'string' || !s.chuong.trim())) {
      throw new Error(`Cảnh ${s.id}: chuong phải là chữ không rỗng`);
    }
    const words = s.words.map((w) => ({text: w.text, t0: lam(t + w.t0), t1: lam(t + w.t1)}));
    const labels = (s.labels ?? []).map((l) => {
      const w = words.find((x) => norm(x.text).startsWith(norm(l.at)));
      if (!w) throw new Error(`Cảnh ${s.id}: không tìm thấy chữ "${l.at}" để gắn nhãn "${l.text}"`);
      return {text: l.text, t: w.t0};
    });
    const scene = {id: s.id, start: lam(t), dur: lam(s.dur), audio: s.audio, words, labels};
    if (s.chuong !== undefined) {
      scene.chuong = s.chuong;
      chuongs.push({ten: s.chuong, start: scene.start});
    }
    if (s.nghiSau) scene.nghiSau = s.nghiSau;
    out.push(scene);
    t += s.dur + gap + (s.nghiSau ?? 0);
  }
  const total = lam(t - gap + duoi);
  return chuongs.length ? {total, chuongs, scenes: out} : {total, scenes: out};
}

/** Cảnh báo độ dài. Reels dọc: 40-55 s theo đặc tả; video dài khổ ngang không có giới hạn này. */
export function canhBaoThoiLuong(total, khung) {
  if (total > 90) return {loai: 'info', text: 'Lưu ý: dài hơn 90 giây, job đăng sẽ đăng qua /videos thay cho API Reels'};
  if (khung === 'ngang') return null;
  if (total < 40 || total > 55) return {loai: 'warn', text: 'LƯU Ý: tổng thời lượng ngoài khoảng 40-55 giây theo đặc tả'};
  return null;
}
