/* Soát mốc chữ trước khi dựng: mọi W('cảnh','chữ',lần) / WE(...) trong <thư mục canh-lai>/*.tsx phải khớp một chữ trong timeline.json (cùng luật khớp với makeTimeline).
   Dùng: node scripts/kiem-moc-chu.mjs "<thư mục video>/canh-lai" public/<slug>/timeline.json   (thoát mã 1 khi có chữ không khớp) */
import fs from 'node:fs';
import path from 'node:path';
const [dir, tlPath] = process.argv.slice(2);
const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
const norm = (s) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
let bad = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.tsx'))) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const m of src.matchAll(/\bW(?:E)?\(\s*(?:'([^']+)'|(\d+))\s*,\s*'([^']+)'\s*(?:,\s*(\d+))?\s*\)/g)) {
    const id = m[1] ?? Number(m[2]);
    const sc = typeof id === 'number' ? tl.scenes[id - 1] : tl.scenes.find((s) => s.id === id);
    if (!sc) { console.log(f, 'khong co canh', id); bad++; continue; }
    const keys = m[3].split(/\s+/).map(norm);
    const w = sc.words;
    const hits = w.filter((_, i) => keys.every((k, j) => w[i + j] && (j === keys.length - 1 ? norm(w[i + j].text).startsWith(k) : norm(w[i + j].text) === k)));
    const nth = Number(m[4] ?? 0);
    if (!hits[nth]) { console.log(f, `${id} "${m[3]}" nth${nth}: ${hits.length} khop`); bad++; }
  }
}
console.log('loi:', bad);
process.exit(bad ? 1 : 0);
