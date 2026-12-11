/**
 * Ghép khung hình của một video thành các tờ lưới để người duyệt (kể cả agent không xem được video) nhìn nhanh.
 * Chép từ videogeneralknowledge/scripts/contact-sheet.ts.
 *
 *   npm run sheet -- <đường dẫn mp4> [--every 6] [--cols 6] [--rows 4]
 *
 * Ghi <thư mục mp4>/sheets/sheet-01.png, ... mỗi tờ cols×rows khung, lấy mỗi `every` giây; và sheets/index.txt cho biết mỗi tờ phủ đoạn nào.
 */
import {spawnSync} from 'node:child_process';
import {mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--') && !/^\d+(\.\d+)?$/.test(a));
if (!file) throw new Error('Cách dùng: npm run sheet -- <đường dẫn mp4> [--every 6] [--cols 6] [--rows 4]');
const opt = (name: string, d: number) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : d;
};
const every = opt('every', 6);
const cols = opt('cols', 6);
const rows = opt('rows', 4);

const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {encoding: 'utf8'});
const duration = Number(probe.stdout.trim());
const size = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file], {encoding: 'utf8'}).stdout.trim().split(',').map(Number);
const tileW = size[0] > size[1] ? 400 : 216;

const dir = resolve(dirname(file), 'sheets');
rmSync(dir, {recursive: true, force: true});
mkdirSync(dir, {recursive: true});
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', `fps=1/${every},scale=${tileW}:-2,tile=${cols}x${rows}`, resolve(dir, 'sheet-%02d.png')], {stdio: 'inherit'});
if (r.status !== 0) throw new Error('ffmpeg tạo tờ lưới thất bại.');

const perSheet = cols * rows * every;
const sheets = Math.ceil(duration / perSheet);
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const index = Array.from({length: sheets}, (_, i) => `sheet-${String(i + 1).padStart(2, '0')}.png  ${mmss(i * perSheet)}–${mmss(Math.min(duration, (i + 1) * perSheet))}  (mỗi ô ${every} s, đọc từ trái sang phải, từ trên xuống)`).join('\n');
writeFileSync(resolve(dir, 'index.txt'), index + '\n');
console.log(`Đã tạo ${sheets} tờ trong ${dir}\n${index}`);
