/* Đo độ "sơ sài" của video đã dựng: mỗi 2 giây lấy một khung, chia vùng nội dung thành ô 40x40, ô nào độ lệch chuẩn độ sáng
   và năng lượng cạnh đều thấp thì coi là nền trống. Báo tỉ lệ ô trống từng khung, khung đen, và đoạn đứng yên từ 3 giây.
   Ý tưởng lấy từ bước kiểm khung trống của explainer-video (MIT, Crazy Mei), viết lại để chạy trên MP4 của mình.
   Dùng: npm run check:trong -- <đường dẫn .mp4 | id | slug> [--ngan 8] [--cao 40] [--bang] [--nghiem]
   Thoát mã 1 khi có khung đen hoặc đoạn đứng yên (--nghiem: cả khi có khung vượt ngưỡng tỉ lệ trống). */
import fs from 'node:fs';
import path from 'node:path';
import {spawn, spawnSync} from 'node:child_process';
import {parseArgs} from 'node:util';
import {pathToFileURL} from 'node:url';

export const BLOCK = 40;
/* Khung được thu nhỏ CHIA lần (trung bình hộp CHIA x CHIA) trước khi đo, để hạt phim và nhiễu nén không làm một vùng nền
   phẳng trông như có chi tiết. Ô vẫn là 40x40 điểm ảnh của khung gốc (10x10 sau khi thu nhỏ).
   Ô trống: độ lệch chuẩn độ sáng (thang 0-255) và độ chênh trung bình giữa hai điểm ảnh kề nhau (tính trên ảnh đã thu nhỏ)
   đều dưới ngưỡng. Ngưỡng chọn theo số đo V029–V040 (plans/reports/giai-phau-3d-thu-261224.md). */
export const CHIA = 4;
export const NGUONG = {std: 4.5, canh: 4, den: 14, khungTrong: 40, dongBang: 3};

/** Thu nhỏ khung xám w*h đi k lần bằng trung bình hộp (w, h chia hết cho k) */
export const thuNho = (gray, w, h, k = CHIA) => {
  const nw = Math.floor(w / k);
  const nh = Math.floor(h / k);
  const out = new Float32Array(nw * nh);
  for (let y = 0; y < nh; y++) {
    for (let x = 0; x < nw; x++) {
      let s = 0;
      for (let dy = 0; dy < k; dy++) {
        const row = (y * k + dy) * w + x * k;
        for (let dx = 0; dx < k; dx++) s += gray[row + dx];
      }
      out[y * nw + x] = s / (k * k);
    }
  }
  return {pixels: out, w: nw, h: nh};
};
const STEP_SEC = 2;

/** Vùng nội dung (x0, y0, x1, y1) trên khung đã chuẩn hoá: dọc 1080x1920 lấy y 250–1150, ngang bỏ lề 8% mỗi phía */
export const vungNoiDung = (w, h) => {
  if (h > w) {
    const k = h / 1920;
    return {x0: 0, y0: Math.round(250 * k), x1: w, y1: Math.round(1150 * k)};
  }
  const mx = Math.round(w * 0.08);
  const my = Math.round(h * 0.08);
  return {x0: mx, y0: my, x1: w - mx, y1: h - my};
};

/** Đo một khung xám (Uint8Array w*h): tỉ lệ ô trống (0..1) trong vùng, độ sáng trung bình cả khung */
export const doKhung = (grayGoc, wGoc, hGoc, zone = vungNoiDung(wGoc, hGoc), nguong = NGUONG) => {
  const {pixels: gray, w} = thuNho(grayGoc, wGoc, hGoc);
  const B = BLOCK / CHIA;
  let blocks = 0;
  let empty = 0;
  const [y0, y1, x0, x1] = [zone.y0, zone.y1, zone.x0, zone.x1].map((v) => Math.round(v / CHIA));
  for (let by = y0; by + B <= y1; by += B) {
    for (let bx = x0; bx + B <= x1; bx += B) {
      let sum = 0;
      let sum2 = 0;
      let grad = 0;
      let gradN = 0;
      for (let y = by; y < by + B; y++) {
        const row = y * w;
        for (let x = bx; x < bx + B; x++) {
          const v = gray[row + x];
          sum += v;
          sum2 += v * v;
          if (x + 1 < bx + B) { grad += Math.abs(gray[row + x + 1] - v); gradN++; }
          if (y + 1 < by + B) { grad += Math.abs(gray[row + w + x] - v); gradN++; }
        }
      }
      const n = B * B;
      const mean = sum / n;
      const std = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
      blocks++;
      if (std < nguong.std && grad / gradN < nguong.canh) empty++;
    }
  }
  let all = 0;
  for (let i = 0; i < grayGoc.length; i++) all += grayGoc[i];
  return {trong: blocks ? empty / blocks : 0, sang: all / grayGoc.length, blocks};
};

export const phanVi = (values, p) => {
  if (!values.length) return NaN;
  const s = [...values].sort((a, b) => a - b);
  const pos = (s.length - 1) * p;
  const lo = Math.floor(pos);
  return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (pos - lo);
};

/** Gom các khung đo thành bản tóm tắt: trung vị, p90, số khung vượt ngưỡng tỉ lệ trống, số khung đen */
export const tomTat = (rows, nguong = NGUONG) => {
  const share = rows.map((r) => r.trong * 100);
  return {
    khung: rows.length,
    trungVi: phanVi(share, 0.5),
    p90: phanVi(share, 0.9),
    vuot: rows.filter((r) => r.trong * 100 > nguong.khungTrong).length,
    den: rows.filter((r) => r.sang < nguong.den).length,
  };
};

/* Đọc mp4: kích thước, rồi lấy mỗi STEP_SEC giây một khung xám (bắt đầu giây thứ 1, để khỏi trúng khung mờ đầu video) */
const probe = (file) => {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file], {encoding: 'utf8'});
  if (r.status !== 0) throw new Error(`ffprobe lỗi: ${r.stderr}`);
  const j = JSON.parse(r.stdout);
  return {w: j.streams[0].width, h: j.streams[0].height, duration: Number(j.format.duration)};
};

const docKhung = async (file, w, h, onFrame) => {
  const args = ['-v', 'error', '-ss', '1', '-i', file, '-vf', `fps=1/${STEP_SEC},scale=${w}:${h}:flags=area,format=gray`, '-f', 'rawvideo', '-'];
  const child = spawn('ffmpeg', args, {stdio: ['ignore', 'pipe', 'inherit']});
  const size = w * h;
  let buf = Buffer.alloc(0);
  let k = 0;
  for await (const chunk of child.stdout) {
    buf = buf.length ? Buffer.concat([buf, chunk]) : chunk;
    while (buf.length >= size) {
      onFrame(new Uint8Array(buf.buffer, buf.byteOffset, size), k++);
      buf = buf.subarray(size);
    }
  }
  await new Promise((resolve) => child.on('close', resolve));
  return k;
};

/** Đoạn đứng yên: freezedetect trên bản thu nhỏ. Trả [{start, dur}] */
const doanDungYen = (file) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-an', '-vf', `scale=240:-2,freezedetect=n=0.003:d=${NGUONG.dongBang}`, '-f', 'null', '-'], {encoding: 'utf8', maxBuffer: 1 << 26});
  const out = [];
  for (const m of r.stderr.matchAll(/freeze_start: ([\d.]+)[\s\S]*?freeze_duration: ([\d.]+)/g)) out.push({start: Number(m[1]), dur: Number(m[2])});
  return out;
};

export const timTep = async (arg) => {
  if (/\.mp4$/i.test(arg) || fs.existsSync(arg)) return path.resolve(arg);
  const {findVideo} = await import('./tim-video.mjs');
  const v = findVideo(arg);
  return path.join(v.dir, 'out', `${v.slug}.mp4`);
};

const fmt = (n) => (Number.isFinite(n) ? n.toFixed(1) : '-');

export const kiemTra = async (file, {cao = NGUONG.khungTrong, bang = false} = {}) => {
  const {w: vw, h: vh, duration} = probe(file);
  const [w, h] = vh > vw ? [1080, 1920] : [1920, 1080];
  const zone = vungNoiDung(w, h);
  const rows = [];
  await docKhung(file, w, h, (gray, k) => rows.push({t: 1 + k * STEP_SEC, ...doKhung(gray, w, h, zone)}));
  const freeze = doanDungYen(file);
  const sum = tomTat(rows, {...NGUONG, khungTrong: cao});
  if (bang) {
    console.log('  t(s)  trống%  sáng');
    for (const r of rows) console.log(`${r.t.toFixed(0).padStart(6)}  ${fmt(r.trong * 100).padStart(6)}  ${fmt(r.sang).padStart(4)}${r.trong * 100 > cao ? '  <-- trống' : ''}${r.sang < NGUONG.den ? '  <-- đen' : ''}`);
  }
  console.log(`${path.basename(file)} (${vw}x${vh}, ${duration.toFixed(1)} s): ${sum.khung} khung | trống trung vị ${fmt(sum.trungVi)}% | p90 ${fmt(sum.p90)}% | khung > ${cao}%: ${sum.vuot} | khung đen: ${sum.den} | đoạn đứng yên ≥ ${NGUONG.dongBang} s: ${freeze.length}${freeze.length ? ' (' + freeze.map((f) => `${f.start.toFixed(1)} s +${f.dur.toFixed(1)}`).join(', ') + ')' : ''}`);
  return {...sum, freeze, rows};
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const {values: opt, positionals} = parseArgs({allowPositionals: true, options: {cao: {type: 'string'}, bang: {type: 'boolean'}, nghiem: {type: 'boolean'}}});
  if (!positionals.length) {
    console.error('Dùng: npm run check:trong -- <đường dẫn .mp4 | id | slug> [--cao 40] [--bang] [--nghiem]');
    process.exit(2);
  }
  let loi = false;
  for (const arg of positionals) {
    const res = await kiemTra(await timTep(arg), {cao: Number(opt.cao ?? NGUONG.khungTrong), bang: opt.bang});
    if (res.den || res.freeze.length || (opt.nghiem && res.vuot)) loi = true;
  }
  process.exitCode = loi ? 1 : 0;
}
