/* Đếm khung trễ của bản render:seek so với bản Remotion của cùng composition: khung khớp khung Remotion liền trước
   hơn khung cùng số là lớp hình mang nội dung cũ. check:video, soi khung đen/trắng và SSIM trung bình không bắt được.
   Dùng: npm run check:tre -- <bản seek.mp4> <bản Remotion.mp4>   (thoát mã 1 khi có khung trễ) */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

// Chênh SSIM tối thiểu mới tính là khớp hơn, để nhiễu nén ở cảnh đứng yên không bị đếm
const MARGIN = 0.003;

/* same[i]: khung i so với khung i; prev[i]: khung i so với khung i-1 của bản Remotion */
export const timKhungTre = (same, prev) =>
  same.map((v, i) => (prev[i] > v + MARGIN ? i : -1)).filter((i) => i >= 0);

/* offset = 1: bỏ khung đầu của bản seek, để khung i ghép với khung i-1 của bản Remotion. Đánh lại mốc theo số khung
   để ffmpeg không làm tròn và ghép lệch. Trả mảng đánh số theo khung của bản seek. */
const ssim = (seek, goc, offset, dir) => {
  const log = `ssim-${offset}.log`;
  const at = 'settb=1/30,setpts=N';
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', seek, '-i', goc, '-lavfi',
    `[0:v]trim=start_frame=${offset},${at}[x];[1:v]${at}[y];[x][y]ssim=stats_file=${log}:shortest=1:repeatlast=0`,
    '-f', 'null', '-'], {cwd: dir, encoding: 'utf8'});
  if (r.status !== 0) throw new Error(`ffmpeg lỗi (mã ${r.status})\n${r.stderr ?? r.error}`);
  const values = [];
  for (const m of fs.readFileSync(path.join(dir, log), 'utf8').matchAll(/^n:(\d+) .*All:([\d.]+)/gm)) values[Number(m[1]) - 1 + offset] = Number(m[2]);
  return values;
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [seek, goc] = process.argv.slice(2).map((p) => path.resolve(p));
  if (!goc) {
    console.error('Dùng: npm run check:tre -- <bản seek.mp4> <bản Remotion.mp4>');
    process.exit(2);
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kiem-tre-'));
  try {
    const same = ssim(seek, goc, 0, dir);
    const prev = ssim(seek, goc, 1, dir).slice(0, same.length);
    const tre = timKhungTre(same, prev);
    const min = same.reduce((a, b) => Math.min(a, b), 1);
    const avg = same.reduce((a, b) => a + b, 0) / same.length;
    console.log(`Khung: ${same.length} | khung trễ: ${tre.length} | SSIM trung bình ${avg.toFixed(4)}, thấp nhất ${min.toFixed(4)}`);
    if (tre.length) console.log(`Khung trễ đầu tiên: ${tre.slice(0, 15).join(', ')}`);
    process.exitCode = tre.length ? 1 : 0;
  } finally {
    fs.rmSync(dir, {recursive: true, force: true});
  }
}
