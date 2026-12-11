/* Tạo giọng đọc VieNeu cho từng cảnh trong script.json của một video và ghi public/<slug>/timeline.json
   gồm mốc thời gian từng chữ để làm phụ đề và hẹn giờ nhãn.
   Dùng: npm run voice -- <slug hoặc id>   (vd hp-va-da-day hoặc V001)
   Cảnh nào đã có giọng cùng lời đọc + giọng thì dùng lại, không tạo lại.
   Khối "phat_am" trong script.json: chữ hiển thị -> phiên âm gửi cho TTS; mốc các âm tiết được gộp về một chữ hiển thị.
   Tùy chọn cho video dài (không khai thì y hệt Reels cũ):
   - tts.pauses: "natural" -> nghỉ giữa các câu theo dấu câu thay vì 0,30 s đều
   - scenes[].chuong: tên chương (cảnh đầu chương) -> timeline có thêm "chuongs"
   - scenes[].nghiSau: giây nghỉ thêm sau cảnh (cuối chương)
   - biến môi trường THU_MUC_RA: tên thư mục con của public/ để ghi (mặc định là slug); kiem-giong.py và xuat-srt.ts đọc cùng biến */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {runVieneu} from './vieneu-job';
import {findVideo, VIDEO_ROOT} from './tim-video.mjs';
import {buildPhatAm, mergePhatAm} from './phat-am.mjs';
import {canhBaoThoiLuong, dungTimeline} from './dung-timeline.mjs';

type Word = {text: string; t0: number; t1: number};
type Voice = {dur: number; words: Word[]};
type Spec = {
  tts: {engine: 'vieneu'; voice: string; pauses?: 'fixed' | 'natural'};
  gap: number;
  phat_am?: Record<string, string>;
  scenes: {id: string; text: string; labels: {at: string; text: string}[]; chuong?: string; nghiSau?: number}[];
};

const video = findVideo(process.argv[2]);
const specFile = path.join(video.dir, 'script.json');
const spec: Spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const post = JSON.parse(fs.readFileSync(path.join(video.dir, 'post.json'), 'utf8'));
// THU_MUC_RA: ghi giọng + timeline vào public/<thư mục khác> (vd bản đầy đủ song song với bản thử), mặc định = slug
const slug = process.env.THU_MUC_RA || video.slug;
const pubDir = path.join(VIDEO_ROOT, 'public', slug);
const audioDir = path.join(pubDir, 'audio');
fs.mkdirSync(audioDir, {recursive: true});

const pauses = spec.tts.pauses ?? 'fixed';
if (pauses !== 'fixed' && pauses !== 'natural') throw new Error(`tts.pauses chỉ nhận "fixed" hoặc "natural", không phải "${pauses}"`);

// Mỗi cảnh: tên file theo hash của giọng + câu gửi TTS (đã phiên âm), nên đổi giọng, sửa lời hay sửa phát âm thì tự tạo lại đúng cảnh đó.
// Nghỉ "natural" làm đổi âm thanh nên có trong hash; "fixed" giữ nguyên hash cũ để giọng đã tạo của Reels cũ vẫn dùng lại được.
const jobs = spec.scenes.map((s) => {
  const {ttsText, tokens} = buildPhatAm(s.text, spec.phat_am);
  const key = crypto.createHash('sha1').update(`${spec.tts.voice}|${ttsText}${pauses === 'natural' ? '|natural' : ''}`).digest('hex').slice(0, 8);
  const base = path.join(audioDir, `${s.id}-${key}`);
  return {id: s.id, narration: ttsText, tokens, out_wav: `${base}.wav`, out_json: `${base}.json`};
});
const missing = jobs.filter((j) => !fs.existsSync(j.out_wav) || !fs.existsSync(j.out_json));
console.log(`${video.id || slug} - giọng "${spec.tts.voice}": ${jobs.length - missing.length} cảnh có sẵn, ${missing.length} cảnh cần tạo`);
runVieneu(spec.tts.voice, missing, pauses);

const voices = spec.scenes.map((s, i) => {
  const j = jobs[i];
  const v: Voice = JSON.parse(fs.readFileSync(j.out_json, 'utf8'));
  return {id: s.id, audio: `${slug}/audio/${path.basename(j.out_wav)}`, dur: v.dur, words: mergePhatAm(v.words, j.tokens), labels: s.labels, nghiSau: s.nghiSau, chuong: s.chuong};
});
const timeline = dungTimeline({scenes: voices, gap: spec.gap});
for (const s of timeline.scenes) console.log(`${s.id}: ${s.dur.toFixed(1)}s, ${s.words.length} chữ${s.chuong ? `  [chương: ${s.chuong}]` : ''}${s.nghiSau ? `  (nghỉ sau ${s.nghiSau}s)` : ''}`);
fs.writeFileSync(path.join(pubDir, 'timeline.json'), JSON.stringify(timeline, null, 1));
console.log(`Tổng: ${timeline.total.toFixed(1)}s`);
const canhBao = canhBaoThoiLuong(timeline.total, post.khung);
if (canhBao) (canhBao.loai === 'warn' ? console.warn : console.log)(canhBao.text);
