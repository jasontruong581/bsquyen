import {spawnSync} from 'node:child_process';

/** Chạy ffmpeg/ffprobe, trả về stdout và stderr; lỗi thì ném kèm đoạn cuối của stderr. Chép từ videogeneralknowledge/scripts/lib/ffmpeg.ts. */
export const run = (bin: 'ffmpeg' | 'ffprobe', args: string[]) => {
  const r = spawnSync(bin, args, {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});
  if (r.status !== 0) throw new Error(`${bin} thất bại (mã ${r.status}):\n${(r.stderr ?? '').split('\n').slice(-12).join('\n')}`);
  return {stdout: r.stdout, stderr: r.stderr};
};

export type Loudness = {lufs: number; truePeak: number; lra: number};

/** Đo độ to theo EBU R128: LUFS tích hợp, đỉnh thật (dBTP) và dải động (LU) của một file âm thanh hoặc video. */
export const measureLoudness = (file: string): Loudness => {
  const {stderr} = run('ffmpeg', ['-nostats', '-hide_banner', '-i', file, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']);
  const summary = stderr.slice(stderr.lastIndexOf('Summary:'));
  const num = (re: RegExp) => {
    const m = summary.match(re);
    if (!m) throw new Error(`Không đọc được kết quả đo độ to của ${file}.`);
    return Number(m[1]);
  };
  return {lufs: num(/I:\s+(-?[\d.]+|-inf) LUFS/), truePeak: num(/Peak:\s+(-?[\d.]+|-inf) dBFS/), lra: num(/LRA:\s+(-?[\d.]+) LU/)};
};

/** Thời lượng (giây) của file media theo ffprobe. */
export const durationOf = (file: string) =>
  Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file]).stdout.trim());
