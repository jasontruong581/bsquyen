/* Rà mốc hiện của mọi thẻ, dòng, nhãn: chữ được neo phải nằm trong vế câu có nội dung của thẻ, và mốc trong một danh sách phải tăng dần.
   Chạy từ video/: node --import tsx "<thư mục video>/canh-lai/ra-moc.mts"
   "?" = vế câu không có chữ nào chung với thẻ; "~" = khoá khớp phần đầu một chữ khác; "!" = sai thứ tự danh sách. Cần người đọc lại các dòng có dấu. */
import {readFileSync} from 'node:fs';
import {timeline, W, S} from './moc';

const chuan = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}%,]/gu, '').replace(/,$/, '');
const BO = new Set('của là và có thì khi một các những cho bị do ở để với từ người bệnh hay'.split(' '));
const src = readFileSync(new URL('./canh.tsx', import.meta.url), 'utf8');
const ve = (id: string, t: number) => {
  const w = timeline.scenes.find((s) => s.id === id)!.words;
  let i = w.findIndex((x) => Math.abs(x.t0 - t) < 0.002);
  let a = i, b = i;
  const het = (x: string) => /[,;:.!?]$/.test(x);
  while (a > 0 && !het(w[a - 1].text)) a--;
  while (b < w.length - 1 && !het(w[b].text)) b++;
  return {chu: w[i].text, ve: w.slice(a, b + 1).map((x) => x.text).join(' ')};
};
const RE = /(?:\bm\((mw|S|W)\('(c\d-\d+)'(?:, '([^']*)')?(?:, (\d+))?(?:, [\d.]+)?\)(?: \+ [\d.]+)?, '([^']*)'|Nhan\('([^']*)', \[[^\]]*\], \[[^\]]*\], (W|S)\('(c\d-\d+)'(?:, '([^']*)')?(?:, (\d+))?\))/g;
let tong = 0, co = 0;
src.split('\n').forEach((dong, n) => {
  let truoc: Record<string, number> = {};
  for (const x of dong.matchAll(RE)) {
    const nhan = x[6] !== undefined;
    const [ham, id, key, nth, text] = nhan ? [x[7], x[8], x[9], x[10], x[6]] : [x[1], x[2], x[3], x[4], x[5]];
    tong++;
    if (ham === 'S') { truoc[id] = S(id); continue; }
    const t = W(id, key!, Number(nth ?? 0));
    const v = ve(id, t);
    const tu = chuan(v.ve.replace(/ /g, '\u0001')) && v.ve.split(/\s+/).map(chuan);
    const chung = text.split(/\s+/).map(chuan).filter((y) => y && !BO.has(y) && (tu as string[]).includes(y));
    const dau = [
      chung.length ? '' : '?',
      chuan(v.chu) !== chuan(key!.split(/\s+/)[0]) ? '~' : '',
      !nhan && truoc[id] !== undefined && t <= truoc[id] ? '!' : '',
    ].join('');
    if (!nhan) truoc[id] = t;
    if (dau) co++;
    console.log(`${dau.padEnd(3)} ${String(n + 1).padStart(3)} ${id} [${key}→${v.chu}] "${text}"  ⇐  ${v.ve}`);
  }
});
console.log(`tổng ${tong} mốc, ${co} dòng cần đọc lại`);
