/* Xuất phụ đề .srt (YouTube, chia theo cụm từ: 1 dòng, ≤ 42 ký tự) từ public/<slug>/timeline.json ra <thư mục video>/out/<slug>.srt.
   Dùng: npm run srt -- <slug hoặc id>
   Mốc chữ lấy từ giọng VieNeu, trễ khoảng 0,07 s so với Whisper (xem voice_timing_check.py): nếu phụ đề bật trễ thì đo lại ở bản thử. */
import fs from 'node:fs';
import path from 'node:path';
import {findVideo, VIDEO_ROOT} from './tim-video.mjs';
import {toSrtTheoCum, wordsOf} from '../src/dai/srt';
import type {Timeline} from '../src/timeline';

const video = findVideo(process.argv[2]);
const slug = process.env.THU_MUC_RA || video.slug; // cùng biến với tao-giong.ts
const file = path.join(VIDEO_ROOT, 'public', slug, 'timeline.json');
if (!fs.existsSync(file)) throw new Error(`Chưa có ${file}: chạy "npm run voice -- ${video.slug}" trước.`);
const tl = JSON.parse(fs.readFileSync(file, 'utf8')) as Timeline;
const outDir = path.join(video.dir, 'out');
fs.mkdirSync(outDir, {recursive: true});
const out = path.join(outDir, `${slug}.srt`);
fs.writeFileSync(out, toSrtTheoCum(wordsOf(tl), tl.total), 'utf8');
console.log(`Đã ghi ${out}`);
