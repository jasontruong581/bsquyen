/**
 * Kiểm tự động video đã xuất. Chép từ videogeneralknowledge/scripts/check-video.ts (bỏ 2K/4K).
 *
 *   npm run check:video -- <đường dẫn mp4> [--seconds 59.2] [--wide] [--partial]
 *
 * Kiểm: định dạng (H.264 yuv420p bt709 + AAC, 30 fps), kích thước (mặc định 1080×1920; `--wide` 1920×1080 và không giới hạn 90 giây),
 * độ dài khớp độ dài dự kiến (`--seconds`), tiếng dài bằng hình, độ to -14 LUFS (±1) và đỉnh thật ≤ -1 dBTP, không có khung đen ở cuối.
 * `--partial`: bản xuất một đoạn (--frames), chỉ kiểm định dạng, kích thước, tốc độ khung và tiếng.
 * Thoát với mã 1 nếu có mục nào hỏng.
 */
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {measureLoudness, run} from './lib/ffmpeg';

export type Check = {name: string; ok: boolean; detail: string};

export const MAX_SECONDS = 90;
export const LUFS_TARGET = -14;
export const LUFS_TOLERANCE = 1;
export const MAX_TRUE_PEAK = -1;

type Stream = {codec_type: string; codec_name: string; width?: number; height?: number; r_frame_rate?: string; duration?: string; pix_fmt?: string; color_range?: string; color_space?: string};

export type CheckOptions = {
  /** Video dài 16:9 1920×1080, không giới hạn 90 giây. */
  wide?: boolean;
  /** Bản xuất một đoạn (--frames): bỏ các mục chỉ đúng cho cả video (độ dài dự kiến, độ to, khung đen). */
  partial?: boolean;
};

/** Kích thước mong đợi của từng kiểu video. */
export const expectedSize = (opts: CheckOptions) => (opts.wide ? {width: 1920, height: 1080} : {width: 1080, height: 1920});

export const checkVideo = (file: string, expectedSeconds?: number, opts: CheckOptions = {}): Check[] => {
  const wide = opts.wide ?? false;
  const partial = opts.partial ?? false;
  const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]).stdout) as {streams: Stream[]; format: {duration: string}};
  const v = probe.streams.find((s) => s.codec_type === 'video');
  const a = probe.streams.find((s) => s.codec_type === 'audio');
  const duration = Number(probe.format.duration);
  const checks: Check[] = [];
  const add = (name: string, ok: boolean, detail: string) => checks.push({name, ok, detail});

  add('Hình', !!v && v.codec_name === 'h264' && v.pix_fmt === 'yuv420p' && v.color_space === 'bt709', v ? `${v.codec_name} ${v.pix_fmt} ${v.color_range}/${v.color_space}` : 'không có luồng hình');
  const size = expectedSize({wide});
  add('Kích thước', v?.width === size.width && v?.height === size.height, `${v?.width}×${v?.height}${v?.width === size.width && v?.height === size.height ? '' : ` (cần ${size.width}×${size.height})`}`);
  const [num, den] = (v?.r_frame_rate ?? '0/1').split('/').map(Number);
  add('Tốc độ khung', Math.abs(num / den - 30) < 0.01, `${(num / den).toFixed(2)} fps`);
  add('Tiếng', !!a && a.codec_name === 'aac', a ? a.codec_name : 'không có luồng tiếng');
  if (!wide && !partial) add('Độ dài ≤ 90 giây', duration <= MAX_SECONDS, `${duration.toFixed(2)} s`);
  if (expectedSeconds !== undefined && !partial) add('Độ dài khớp dự kiến', Math.abs(duration - expectedSeconds) <= 0.15, `${duration.toFixed(2)} s so với ${expectedSeconds.toFixed(2)} s`);
  if (a?.duration) add('Tiếng dài bằng hình', Math.abs(Number(a.duration) - duration) <= 0.2, `tiếng ${Number(a.duration).toFixed(2)} s, file ${duration.toFixed(2)} s`);

  if (partial) return checks;
  const loud = measureLoudness(file);
  add(`Độ to ${LUFS_TARGET} LUFS ±${LUFS_TOLERANCE}`, Math.abs(loud.lufs - LUFS_TARGET) <= LUFS_TOLERANCE, `${loud.lufs.toFixed(1)} LUFS`);
  add(`Đỉnh thật ≤ ${MAX_TRUE_PEAK} dBTP`, loud.truePeak <= MAX_TRUE_PEAK, `${loud.truePeak.toFixed(1)} dBTP`);

  // khung đen ở cuối: xem 1,5 giây cuối, đoạn đen nào dài từ 0,2 giây trở lên là hỏng
  const tail = run('ffmpeg', ['-nostats', '-hide_banner', '-sseof', '-1.5', '-i', file, '-an', '-vf', 'blackdetect=d=0.2:pix_th=0.1', '-f', 'null', '-']).stderr;
  const black = [...tail.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)];
  add('Không có khung đen ở cuối', black.length === 0, black.length ? `đen ${black[0][1]}–${black[0][2]} s trong 1,5 s cuối` : 'ổn');
  return checks;
};

export const printChecks = (checks: Check[]) => {
  for (const c of checks) console.log(`${c.ok ? 'OK  ' : 'LỖI'} ${c.name.padEnd(28)} ${c.detail}`);
  return checks.every((c) => c.ok);
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const file = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--seconds');
  if (!file) throw new Error('Cách dùng: npm run check:video -- <đường dẫn mp4> [--seconds 59.2] [--wide] [--partial]');
  const i = args.indexOf('--seconds');
  const ok = printChecks(checkVideo(file, i >= 0 ? Number(args[i + 1]) : undefined, {wide: args.includes('--wide'), partial: args.includes('--partial')}));
  process.exit(ok ? 0 : 1);
}
