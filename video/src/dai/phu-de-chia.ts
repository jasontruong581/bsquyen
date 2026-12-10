/* Chia lời đọc thành các cụm phụ đề dài tối đa 2 dòng. Hàm thuần, không React. */
import type {Word} from '../timeline';

export type CumPhuDe = {words: Word[]; from: number; to: number};
export type TuyChonChia = {
  /** Số ký tự tối đa một cụm (2 dòng ~48 px trong bề rộng 1600 px chứa được khoảng 100 ký tự; để dư lề) */
  maxChars?: number;
  /** Chỗ nghỉ giữa hai chữ dài hơn mức này (giây) thì tách cụm */
  nghiTach?: number;
  /** Cụm hiện sớm hơn chữ đầu và ở lại muộn hơn chữ cuối (giây) */
  truoc?: number;
  sau?: number;
};

const CUOI_CAU = /[.!?…]["”’)]*$/;
const CUOI_VE = /[,;:]["”’)]*$/;

/**
 * Chia các chữ (đã có mốc t0/t1) thành cụm: tách ở cuối câu; câu dài quá `maxChars` thì tách ở dấu phẩy gần giữa nhất, không có dấu phẩy thì tách đúng giới hạn.
 * Mỗi cụm hiện từ trước chữ đầu 0,05 s tới sau chữ cuối 0,35 s nhưng không chồng sang cụm kế.
 */
export const chiaCumPhuDe = (words: Word[], opt: TuyChonChia = {}): CumPhuDe[] => {
  const {maxChars = 84, nghiTach = 0.7, truoc = 0.05, sau = 0.35} = opt;
  const len = (ws: Word[]) => ws.reduce((s, w) => s + w.text.length, 0) + Math.max(0, ws.length - 1);
  const groups: Word[][] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) groups.push(cur);
    cur = [];
  };
  const splitAtComma = () => {
    // câu đã dài quá giới hạn nếu thêm chữ mới: tách ở dấu phẩy gần giữa nhất, phần còn lại sang cụm kế
    let best = -1;
    let bestDist = Infinity;
    cur.forEach((w, i) => {
      if (i < cur.length - 1 && CUOI_VE.test(w.text)) {
        const d = Math.abs(len(cur.slice(0, i + 1)) - len(cur) / 2);
        if (d < bestDist) {
          best = i;
          bestDist = d;
        }
      }
    });
    if (best >= 0) {
      const rest = cur.slice(best + 1);
      cur = cur.slice(0, best + 1);
      flush();
      cur = rest;
    } else flush();
  };
  words.forEach((w, i) => {
    const prev = words[i - 1];
    if (cur.length && prev && w.t0 - prev.t1 > nghiTach) flush();
    if (cur.length && len([...cur, w]) > maxChars) splitAtComma();
    while (cur.length && len([...cur, w]) > maxChars) flush();
    cur.push(w);
    if (CUOI_CAU.test(w.text)) flush();
  });
  flush();
  const out: CumPhuDe[] = groups.map((g) => ({words: g, from: g[0].t0 - truoc, to: g[g.length - 1].t1 + sau}));
  out.forEach((c, i) => {
    if (out[i + 1]) c.to = Math.min(c.to, out[i + 1].from);
  });
  return out;
};
