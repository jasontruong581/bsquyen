/* Ghi public/<slug>/timeline.json ƯỚC LƯỢNG kèm giọng câm, cho máy không có VieNeu (phiên dựng code trên cloud).
   Dùng:  npm run voice:uoc -- V024          một video
          THU_MUC_RA=<thư mục> npm run voice:uoc -- V022   ghi vào public/<thư mục> như tao-giong.ts (vd bản đầy đủ V022)
          npm run voice:uoc -- --tat-ca      mọi video có script.json mà chưa có timeline (để chạy test, typecheck)
          thêm --ghi-de để ghi đè một timeline ước lượng cũ; --chi-canh <regex> chỉ lấy các cảnh có mã khớp
          (vd bản thử V022: THU_MUC_RA=benh-tieu-duong npm run voice:uoc -- V022 --chi-canh '^s').
   Không bao giờ ghi đè timeline của giọng thật (timeline thiếu cờ "uocLuong"): báo lỗi và dừng.
   Timeline có "uocLuong": true; giọng câm nằm ở public/<slug>/audio/<id>-uoc-luong.wav. Cả public/ bị gitignore.
   Máy nhà: `npm run voice -- <id>` ghi đè bằng mốc giọng thật. Nhịp ước lượng ở scripts/uoc-luong.mjs. */
import fs from 'node:fs';
import path from 'node:path';
import {findVideo, listVideos, VIDEO_ROOT} from './tim-video.mjs';
import {dungTimeline} from './dung-timeline.mjs';
import {uocLuongCanh, wavCam} from './uoc-luong.mjs';

type Spec = {
  gap: number;
  phat_am?: Record<string, string>;
  scenes: {id: string; text: string; labels: {at: string; text: string}[]; chuong?: string; nghiSau?: number}[];
};

const args = process.argv.slice(2);
const ghiDe = args.includes('--ghi-de');
const tatCa = args.includes('--tat-ca');
const iChiCanh = args.indexOf('--chi-canh');
const chiCanh = iChiCanh >= 0 ? new RegExp(args[iChiCanh + 1]) : null;
const khoa = args.find((a, i) => !a.startsWith('--') && (iChiCanh < 0 || i !== iChiCanh + 1));

function ghi(video: {dir: string; slug: string; id: string}, boQuaNeuCo: boolean, thuMuc = video.slug) {
  const specFile = path.join(video.dir, 'script.json');
  if (!fs.existsSync(specFile)) return;
  const pubDir = path.join(VIDEO_ROOT, 'public', thuMuc);
  const tlFile = path.join(pubDir, 'timeline.json');
  if (fs.existsSync(tlFile)) {
    const cu = JSON.parse(fs.readFileSync(tlFile, 'utf8'));
    if (!cu.uocLuong) {
      if (boQuaNeuCo) return;
      throw new Error(`${tlFile} là timeline của giọng thật: không ghi đè. Xoá tay nếu thật sự muốn thay bằng bản ước lượng.`);
    }
    if (!ghiDe) {
      if (boQuaNeuCo) return;
      throw new Error(`${tlFile} đã có (ước lượng). Thêm --ghi-de để ghi lại.`);
    }
  }
  const spec: Spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
  fs.mkdirSync(path.join(pubDir, 'audio'), {recursive: true});
  const voices = spec.scenes.filter((s) => !chiCanh || chiCanh.test(s.id)).map((s) => {
    const v = uocLuongCanh(s.text, spec.phat_am);
    const ten = `${s.id}-uoc-luong.wav`;
    fs.writeFileSync(path.join(pubDir, 'audio', ten), wavCam(v.dur));
    return {id: s.id, audio: `${thuMuc}/audio/${ten}`, dur: v.dur, words: v.words, labels: s.labels, nghiSau: s.nghiSau, chuong: s.chuong};
  });
  const timeline = {uocLuong: true, ...dungTimeline({scenes: voices, gap: spec.gap})};
  fs.writeFileSync(tlFile, JSON.stringify(timeline, null, 1));
  console.log(`${video.id || video.slug}: timeline ƯỚC LƯỢNG ${timeline.total.toFixed(1)} s, ${voices.length} cảnh -> ${path.relative(VIDEO_ROOT, tlFile)}`);
}

if (tatCa) for (const v of listVideos()) ghi(v, true);
else if (khoa) ghi(findVideo(khoa), false, process.env.THU_MUC_RA || undefined);
else {
  console.error('Dùng: npm run voice:uoc -- <id|slug> [--ghi-de]   hoặc   npm run voice:uoc -- --tat-ca');
  process.exit(1);
}
