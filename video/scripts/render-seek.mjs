/* Render nhanh bằng seek2mp4 (Electron + NVENC, chỉ Windows có GPU), chạy song song với render.mjs chứ không thay nó.
   Hình: seek2mp4 dựng từ bundle Remotion. Tiếng: Remotion xuất WAV riêng, ffmpeg loudnorm -14 LUFS rồi ghép AAC.
   Video dọc:  npm run render:seek -- <slug hoặc id> [--ban 3d|2d]
   Video dài:  npm run render:seek -- V028 --entry "<thư mục>/canh-v2/entry-full.tsx" --comp V028-full-fb --name v028-day-du-facebook-1080p
   Tuỳ chọn:   --scale 1.3333333333333333 (bản 1440p)  --qp 23  --seconds 60 (thử đoạn đầu)  --out-dir <dir>
               --bundle <dir> (dùng bundle có sẵn, kèm --comp)
   Lần đầu trên máy: npx -y seek2mp4@0.2.9 setup. Dùng bản cài sẵn: đặt SEEK2MP4_DIR=<thư mục đã npm install seek2mp4@0.2.9>.
   Giữ khoá GPU <repo>/.worktrees/.gpu.lock (đổi bằng GPU_LOCK). Chi tiết: docs/video-dai-render.md */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
import {spawn, spawnSync} from 'node:child_process';
import {parseArgs} from 'node:util';
import {findVideo, VIDEO_ROOT} from './tim-video.mjs';

const SEEK2MP4 = 'seek2mp4@0.2.9';
const USAGE = 'Dùng: npm run render:seek -- <slug hoặc id> [--ban 3d|2d] [--entry <tệp> --comp <id> --name <tên>] [--scale n] [--qp n] [--seconds n] [--load-timeout ms]';

const fail = (msg) => { throw new Error(msg); };
const {values: opt, positionals} = parseArgs({
  allowPositionals: true,
  options: Object.fromEntries(['ban', 'entry', 'comp', 'name', 'scale', 'qp', 'seconds', 'out-dir', 'bundle', 'load-timeout'].map((k) => [k, {type: 'string'}])),
});
// Bundle có sẵn có thể thuộc video chưa có trên nhánh này: khi đó chỉ cần --comp và --out-dir
const {slug, dir} = !positionals[0] && opt.bundle && opt.comp && opt['out-dir']
  ? {slug: opt.comp, dir: ''}
  : findVideo(positionals[0] ?? fail(USAGE));
const compId = opt.comp ?? (opt.ban ? `${slug.split('-')[0]}-${opt.ban}` : slug);
const suffix = opt.ban ? `-${opt.ban}` : '';
const name = opt.name ?? compId;
const scale = Number(opt.scale ?? 1);
const qp = opt.qp ?? '23';
const outDir = path.resolve(opt['out-dir'] ?? path.join(dir, 'out'));
fs.mkdirSync(outDir, {recursive: true});
const final = path.join(outDir, `${name}.mp4`);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'render-seek-'));

const run = (cmd, args, {capture = false, cwd = VIDEO_ROOT} = {}) => {
  const r = spawnSync(cmd, args, {cwd, stdio: capture ? ['ignore', 'inherit', 'pipe'] : 'inherit', encoding: 'utf8'});
  if (r.status !== 0) fail(`${path.basename(cmd)} lỗi (mã ${r.status})\n${r.stderr ?? ''}`);
  return r.stderr;
};
const require = createRequire(import.meta.url);
const remotionCli = path.join(path.dirname(require.resolve('@remotion/cli/package.json')), 'remotion-cli.js');
const remotion = (...args) => run(process.execPath, [remotionCli, ...args]);
// npx dùng bản cài trong SEEK2MP4_DIR nếu có, không thì tải vào cache của npm. Mọi đường dẫn truyền vào là tuyệt đối.
const seek2mp4 = (args) => {
  const installed = process.env.SEEK2MP4_DIR;
  const npx = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js');
  run(process.execPath, [npx, '-y', installed ? 'seek2mp4' : SEEK2MP4, ...args], {cwd: installed || VIDEO_ROOT});
};

let t = Date.now();
const lap = (label) => {
  console.log(`${label}: ${((Date.now() - t) / 1000).toFixed(1)} s`);
  t = Date.now();
};

// Khoá GPU dùng chung giữa các worktree: <repo chính>/.worktrees/.gpu.lock
const lockPath = () => {
  if (process.env.GPU_LOCK) return process.env.GPU_LOCK;
  const git = spawnSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], {cwd: VIDEO_ROOT, encoding: 'utf8'});
  if (git.status !== 0) fail('Không tìm được thư mục git; đặt biến GPU_LOCK.');
  return path.join(path.dirname(git.stdout.trim()), '.worktrees', '.gpu.lock');
};
const takeLock = async (file) => {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  for (;;) {
    try {
      fs.writeFileSync(file, 'seek2mp4', {flag: 'wx'});
      return;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      console.log(`GPU đang bận (${file}), chờ 60 giây...`);
      await new Promise((resolve) => setTimeout(resolve, 60_000));
    }
  }
};

let lock = null;
let audioDone = null;
try {
  let bundle = opt.bundle && path.resolve(opt.bundle);
  if (!bundle) {
    bundle = path.join(tmp, 'bundle');
    remotion('bundle', opt.entry ?? 'src/index.ts', `--out-dir=${bundle}`, '--log=error');
    lap('Bundle');
  }
  lock = lockPath();
  await takeLock(lock).catch((e) => { lock = null; throw e; });
  // Bấm Ctrl+C giữa chừng cũng phải nhả khoá, không thì phiên khác chờ mãi
  process.once('SIGINT', () => {
    if (lock) fs.rmSync(lock, {force: true});
    process.exit(130);
  });

  const {getCompositions} = require('@remotion/renderer');
  const comps = await getCompositions(bundle, {chromiumOptions: {gl: 'angle'}, logLevel: 'error'});
  const comp = comps.find((c) => c.id === compId) ?? fail(`Không có composition "${compId}". Có: ${comps.map((c) => c.id).join(', ')}`);
  const [width, height] = [comp.width, comp.height].map((n) => Math.round(n * scale));
  const full = comp.durationInFrames / comp.fps;
  const seconds = Math.min(Number(opt.seconds ?? full), full);
  const frames = Math.round(seconds * comp.fps);

  const shim = fs.readFileSync(path.join(import.meta.dirname, 'render-seek-shim.js'), 'utf8').replace('(__SCALE__)', `(${scale})`);
  const entryHtml = path.join(bundle, 'index-seek.html');
  fs.writeFileSync(entryHtml, fs.readFileSync(path.join(bundle, 'index.html'), 'utf8').replace('<head>', () => `<head>\n<script>\n${shim}</script>`));

  // Tiếng chạy song song với hình vì seek2mp4 không xuất được tiếng của Remotion. Remotion vẫn phải đi qua
  // từng khung để gom tiếng nhưng không chụp ảnh; thu nhỏ 0.25 cho nhẹ GPU.
  const wav = path.join(tmp, 'audio.wav');
  const audioStart = Date.now();
  audioDone = new Promise((resolve) => {
    spawn(process.execPath, [remotionCli, 'render', bundle, compId, wav, '--gl=angle', '--scale=0.25', `--frames=0-${frames - 1}`, '--log=error'], {cwd: VIDEO_ROOT, stdio: 'inherit'})
      .on('error', () => resolve(-1))
      .on('exit', (code) => {
        console.log(`Xuất tiếng: ${((Date.now() - audioStart) / 1000).toFixed(1)} s (song song với dựng hình)`);
        resolve(code);
      });
  });

  const video = path.join(tmp, 'video.mp4');
  seek2mp4([
    'render', entryHtml, '-o', video, '--seek', 'remotion', '--composition', compId,
    '--width', String(width), '--height', String(height), '--fps', String(comp.fps), '--duration', String(seconds),
    '--workers', '1', '--qp', qp, '--stats',
    // Chromium ghép lớp transform thì chữ bị phóng từ ảnh nhỏ, nên tắt khi phóng khung
    ...(scale !== 1 ? ['--no-composite-transforms'] : []),
    // Máy đang bận thì trang nạp quá 30 giây mặc định của seek2mp4
    ...(opt['load-timeout'] ? ['--load-timeout', opt['load-timeout']] : []),
  ]);
  lap('Dựng hình');

  const code = await audioDone;
  if (code !== 0) fail(`Remotion xuất tiếng lỗi (mã ${code})`);
  lap('Chờ xuất tiếng xong');
  fs.rmSync(lock);
  lock = null;

  // Video ngang (dài) theo docs/video-dai-render.md: loudnorm hai lượt, AAC 192k. Video dọc: như render.mjs
  const long = width > height;
  const target = 'loudnorm=I=-14:TP=-1.5:LRA=11';
  let filter = target;
  if (long) {
    const log = run('ffmpeg', ['-hide_banner', '-nostats', '-i', wav, '-af', `${target}:print_format=json`, '-f', 'null', '-'], {capture: true});
    const m = JSON.parse(log.slice(log.lastIndexOf('{'), log.lastIndexOf('}') + 1));
    filter = `${target}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  }
  // Qua WAV trước khi nén: nén thẳng từ loudnorm làm mốc thời gian tiếng nhảy khoảng 0,1 giây ở đoạn cuối
  const leveled = path.join(tmp, 'leveled.wav');
  // Chặn đỉnh ở -2 dB vì nén AAC đội đỉnh thêm: chỉ dùng TP=-1.5 từng ra -1,3 dBTP (giới hạn -1,4)
  run('ffmpeg', ['-v', 'error', '-y', '-i', wav, '-af', `${filter},aresample=48000,alimiter=limit=0.794:level=false:attack=2:release=50`, leveled]);
  run('ffmpeg', ['-v', 'error', '-y', '-i', video, '-i', leveled, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-c:a', 'aac', '-b:a', long ? '192k' : '160k', '-movflags', '+faststart', final]);
  const rows = Math.ceil(seconds / 3 / 6);
  run('ffmpeg', ['-v', 'error', '-y', '-i', final, '-vf', `fps=1/3,scale=240:-1,tile=6x${rows}`, '-frames:v', '1', '-q:v', '3', path.join(outDir, `khung-hinh${suffix}.jpg`)]);
  run('ffmpeg', ['-v', 'error', '-y', '-ss', '1', '-i', final, '-frames:v', '1', '-vf', 'scale=720:-1', '-q:v', '3', path.join(outDir, `poster${suffix}.jpg`)]);
  lap('Ghép tiếng và ảnh duyệt');
  console.log(`Xong: ${final}`);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  // Dựng hình lỗi giữa chừng thì vẫn đợi tiến trình tiếng kết thúc rồi mới nhả khoá và xoá thư mục tạm
  await audioDone;
  if (lock) fs.rmSync(lock, {force: true});
  fs.rmSync(tmp, {recursive: true, force: true});
}
