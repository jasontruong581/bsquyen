/* Kiểm kiểu TypeScript cho video/ (npm run typecheck).
   Chạy `tsc --noEmit` rồi bỏ qua đúng một loại lỗi: TS2307 vì thiếu `public/<slug>/timeline.json`.
   File đó do `npm run voice -- <id>` sinh ra và bị git bỏ qua, nên trên máy chưa đọc giọng video cũ
   thì tsc luôn báo lỗi dù code không sai. Mọi lỗi khác vẫn báo và làm lệnh thất bại. */
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const DONG_LOI = /^(.+?)\((\d+),(\d+)\): error (TS\d+): (.*)$/;
const THIEU_TIMELINE = /^Cannot find module '((?:\.\.?\/)+public\/[^/']+\/timeline\.json)'/;

/** Tách đầu ra của tsc thành từng lỗi (dòng lỗi + các dòng thụt lề đi kèm). */
export const tachLoi = (text) => {
  const loi = [];
  for (const dong of text.split(/\r?\n/)) {
    const m = DONG_LOI.exec(dong);
    if (m) loi.push({file: m[1], ma: m[4], thongBao: m[5], dong: [dong]});
    else if (dong.trim() && loi.length) loi[loi.length - 1].dong.push(dong);
  }
  return loi;
};

/** Lỗi chỉ vì chưa sinh timeline.json: TS2307, đường dẫn tới public/<slug>/timeline.json, và file thật sự không có. */
export const laThieuTimeline = (loi, goc, coFile = existsSync) => {
  if (loi.ma !== 'TS2307') return false;
  const m = THIEU_TIMELINE.exec(loi.thongBao);
  if (!m) return false;
  return !coFile(path.resolve(goc, path.dirname(loi.file), m[1]));
};

/** Chia lỗi thành phần phải báo và phần bỏ qua. */
export const locLoi = (text, goc, coFile = existsSync) => {
  const tatCa = tachLoi(text);
  const boQua = tatCa.filter((l) => laThieuTimeline(l, goc, coFile));
  return {bao: tatCa.filter((l) => !boQua.includes(l)), boQua};
};

const chayChinh = () => {
  const goc = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  let tsc;
  try {
    tsc = createRequire(import.meta.url).resolve('typescript/bin/tsc');
  } catch {
    console.log('Chưa cài typescript: chạy `npm ci` trong video/ trước.');
    process.exit(1);
  }
  const kq = spawnSync(process.execPath, [tsc, '--noEmit', '--pretty', 'false'], {cwd: goc, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});
  const out = `${kq.stdout ?? ''}${kq.stderr ?? ''}`;
  const {bao, boQua} = locLoi(out, goc);

  if (boQua.length) {
    const slug = [...new Set(boQua.map((l) => THIEU_TIMELINE.exec(l.thongBao)[1].split('/').at(-2)))];
    console.log(`Bỏ qua ${boQua.length} lỗi thiếu timeline.json (chưa đọc giọng trên máy này): ${slug.join(', ')}`);
  }
  if (bao.length) {
    for (const l of bao) console.log(l.dong.join('\n'));
    console.log(`\n${bao.length} lỗi kiểu.`);
    process.exit(1);
  }
  if (kq.status !== 0 && !boQua.length) {
    // tsc thất bại mà không ra dòng lỗi nào đọc được (ví dụ hỏng cấu hình): in nguyên văn.
    console.log(out);
    process.exit(kq.status ?? 1);
  }
  console.log('Kiểm kiểu: không có lỗi.');
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) chayChinh();
