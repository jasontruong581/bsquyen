/* Chụp nhiều khung tĩnh của một composition trong MỘT lần đóng gói và MỘT trình duyệt (nhanh hơn chạy `remotion still` từng khung).
   Dùng (trong video/): node scripts/chup-khung.mjs <entry.tsx> <composition> <thư mục ra> <khung1,khung2,...|tu-den/buoc> [--props='{"hienPhuDe":false}'] [--scale=1]
   Ví dụ: node scripts/chup-khung.mjs "V022 .../canh-v2/entry-day-du.tsx" V022-v2-fb C:/tmp/k 100,500,1244,1245   hoặc   0-2294/60
   Ghi <thư mục ra>/f<khung 5 chữ số>.png. Chạy tuần tự dưới khoá D:\Project\bsquyen-wt-dai\.render.lock (một tiến trình nặng mỗi lúc). */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const VIDEO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(VIDEO_ROOT, 'package.json'));
const {bundle} = require('@remotion/bundler');
const {renderStill, selectComposition, openBrowser} = require('@remotion/renderer');

const args = process.argv.slice(2);
const opt = (name, d) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? d;
const pos = args.filter((a) => !a.startsWith('--'));
if (pos.length < 4) throw new Error('Cách dùng: node scripts/chup-khung.mjs <entry.tsx> <composition> <thư mục ra> <danh sách khung> [--props=JSON] [--scale=1]');
const [entry, compId, outDir, spec] = pos;
const inputProps = JSON.parse(opt('props', '{}'));
const scale = Number(opt('scale', '1'));

const khung = [];
for (const part of spec.split(',')) {
  const m = part.match(/^(\d+)-(\d+)(?:\/(\d+))?$/);
  if (m) for (let f = Number(m[1]); f <= Number(m[2]); f += Number(m[3] ?? 1)) khung.push(f);
  else khung.push(Number(part));
}

const khoa = path.resolve(VIDEO_ROOT, '..', '.render.lock');
if (fs.existsSync(khoa)) throw new Error(`Đang có khoá render: ${fs.readFileSync(khoa, 'utf8')}`);
fs.writeFileSync(khoa, `chup-khung pid ${process.pid} ${new Date().toISOString()}`);
let browser;
try {
  fs.mkdirSync(outDir, {recursive: true});
  const t0 = Date.now();
  const serveUrl = await bundle({entryPoint: path.resolve(VIDEO_ROOT, entry), rootDir: VIDEO_ROOT});
  browser = await openBrowser('chrome', {chromiumOptions: {gl: 'angle'}});
  const comp = await selectComposition({serveUrl, id: compId, inputProps, puppeteerInstance: browser});
  for (const f of khung) {
    await renderStill({composition: comp, serveUrl, output: path.join(outDir, `f${String(f).padStart(5, '0')}.png`), frame: f, inputProps, scale, puppeteerInstance: browser, chromiumOptions: {gl: 'angle'}});
  }
  console.log(`Đã chụp ${khung.length} khung vào ${outDir} trong ${((Date.now() - t0) / 1000).toFixed(1)} s`);
} finally {
  if (browser) await browser.close({silent: true});
  fs.rmSync(khoa, {force: true});
}
