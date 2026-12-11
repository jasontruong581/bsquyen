/* Chia phụ đề theo cụm từ: giữ nguyên câu nếu đủ ngắn; câu dài thì tách ở chỗ nghỉ tự nhiên (dấu phẩy, đầu mệnh đề), không để cụm kết thúc bằng từ nối
   ("một", "như", "với"...). Hàm thuần, có test. Dùng chiaCumPhuDe (ranh giới câu, chỗ nghỉ dài) làm bước đầu. */
import type {Word} from '../../timeline';
import {chiaCumPhuDe, type CumPhuDe} from '../phu-de-chia';

const bo = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/** từ không được đứng cuối cụm */
const KHONG_CUOI = new Set(['một', 'các', 'những', 'chiếc', 'của', 'là', 'và', 'với', 'cho', 'để', 'thì', 'mà', 'như', 'hoặc', 'rồi', 'trong', 'ở', 'bên', 'nhưng', 'khi', 'do', 'được', 'tốt', 'cơ', 'hãy', 'gọi', 'phải', 'chưa', 'không', 'còn', 'đã', 'sẽ', 'bị', 'có', 'ba']);
/** từ mở đầu một mệnh đề: tách trước chúng là tự nhiên */
const DAU_CUM = new Set(['như', 'và', 'rồi', 'hoặc', 'cho', 'để', 'thì', 'nhưng', 'khi', 'do', 'trong', 'với', 'mà', 'gọi']);
const CUOI_VE = /[,;:]$/;

const dai = (ws: Word[]) => ws.reduce((s, w) => s + w.text.length, 0) + Math.max(0, ws.length - 1);

const tach = (ws: Word[], maxChars: number): Word[][] => {
  if (dai(ws) <= maxChars || ws.length < 4) return [ws];
  let best = -1;
  let bestCost = Infinity;
  for (let i = 1; i < ws.length - 1; i++) {
    const l = ws.slice(0, i + 1);
    const r = ws.slice(i + 1);
    let cost = Math.max(dai(l), dai(r));
    if (CUOI_VE.test(ws[i].text)) cost -= 25;
    else if (KHONG_CUOI.has(bo(ws[i].text))) cost += 100;
    if (DAU_CUM.has(bo(ws[i + 1].text))) cost -= 12;
    if (cost < bestCost) {
      bestCost = cost;
      best = i;
    }
  }
  if (best < 0) return [ws];
  return [...tach(ws.slice(0, best + 1), maxChars), ...tach(ws.slice(best + 1), maxChars)];
};

export const chiaCumTheoCum = (words: Word[], opt: {maxChars?: number; nghiTach?: number; truoc?: number; sau?: number} = {}): CumPhuDe[] => {
  const {maxChars = 48, nghiTach = 0.45, truoc = 0.05, sau = 0.3} = opt;
  const cau = chiaCumPhuDe(words, {maxChars: 10_000, nghiTach, truoc: 0, sau: 0});
  const nhom = cau.flatMap((c) => tach(c.words, maxChars));
  const out: CumPhuDe[] = nhom.map((g) => ({words: g, from: g[0].t0 - truoc, to: g[g.length - 1].t1 + sau}));
  out.forEach((c, i) => {
    if (out[i + 1]) c.to = Math.min(c.to, out[i + 1].from);
  });
  return out;
};
