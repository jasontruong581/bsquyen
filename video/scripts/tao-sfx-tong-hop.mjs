// Tạo các SFX tổng hợp (sin + nhiễu) bằng ffmpeg: không dùng mẫu âm của ai nên không vướng giấy phép.
// Chạy: node scripts/tao-sfx-tong-hop.mjs [tên ...]   (cần ffmpeg trong PATH). Kết quả ghi vào public/sfx/. Có tên thì chỉ tạo các file đó (các file cũ đã chỉnh gain, không ghi đè).
// Script cho ra bản thô; các file đã commit được chỉnh thêm gain (vài dB) để trung bình về khoảng -22 dB như mọi SFX khác,
// số đo và mức gợi ý `v` nằm ở public/sfx/danh-muc-sfx.json. Chạy lại script thì phải chỉnh gain lại.
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'sfx');
const SR = 44100;

// Mỗi SFX: tên file, thời lượng (s), biểu thức aevalsrc (đã bọc nháy đơn nên dấu phẩy trong hàm là hợp lệ).
const SFX = {
  // Tick đánh dấu hoàn thành: hai sóng sin ngắn, tắt nhanh.
  'tick-soft-01': {d: 0.16, expr: '0.45*sin(2*PI*1500*t)*exp(-t*55)+0.2*sin(2*PI*3000*t)*exp(-t*80)'},
  // Tiếng nhấn nhẹ cho con số: sub trầm tắt vừa, không có đầu nhọn.
  'thump-soft-01': {d: 0.7, expr: '0.75*sin(2*PI*72*t)*exp(-t*8)*(1-exp(-t*600))+0.25*sin(2*PI*144*t)*exp(-t*14)*(1-exp(-t*600))'},
  // Khớp vào nhau: một nhịp trầm ngắn kèm tiếng "tách" nhỏ ở trên.
  'snap-fit-01': {d: 0.28, expr: '0.7*sin(2*PI*170*t)*exp(-t*28)*(1-exp(-t*900))+0.35*sin(2*PI*2300*t)*exp(-t*130)'},
  // Chime hoàn tất: ba hoạ âm trên nền quãng năm, tắt mềm.
  'chime-soft-01': {d: 1.9, expr: '(0.34*sin(2*PI*784*t)+0.18*sin(2*PI*1176*t)+0.1*sin(2*PI*1568*t))*exp(-t*2.6)*(1-exp(-t*700))'},
  // Riser nhẹ: hai sin tăng tần số chậm, to dần rồi tắt trước khi hết 2 giây.
  'riser-soft-01': {d: 1.95, expr: '0.4*(t/1.95)*(t/1.95)*(sin(2*PI*(220*t+110*t*t))+0.5*sin(2*PI*(330*t+165*t*t)))*(1-exp(-(1.95-t)*40))'},
  // Nhịp tim lub-dub ấm, không giật mình.
  // Tiếng rắc khớp rất nhẹ: một xung nhiễu ngắn đã lọc, thêm cú nhấn trầm và tiếng 	ách cao, tắt nhanh; dùng thật nhỏ.
  'crack-soft-01': {d: 0.34, expr: '0.5*(random(0)*2-1)*exp(-t*75)*(1-exp(-t*2500))+0.55*sin(2*PI*125*t)*exp(-t*34)*(1-exp(-t*900))+0.2*sin(2*PI*2100*t)*exp(-t*140)+0.18*(random(1)*2-1)*exp(-(t-0.09)*90)*gte(t,0.09)'},
  'heartbeat-soft-01': {d: 1.5, expr: '0.8*sin(2*PI*58*t)*exp(-t*16)*(1-exp(-t*500))+0.6*sin(2*PI*52*(t-0.3))*exp(-(t-0.3)*18)*(1-exp(-(t-0.3)*500))*gte(t,0.3)'},
};

const ONLY = process.argv.slice(2);
for (const [name, {d, expr}] of Object.entries(SFX)) {
  if (ONLY.length && !ONLY.includes(name)) continue;
  const out = path.join(OUT, `${name}.wav`);
  execFileSync(
    'ffmpeg',
    ['-y', '-v', 'error', '-f', 'lavfi', '-i', `aevalsrc='${expr}':d=${d}:s=${SR}`, '-af', `afade=t=out:st=${(d - 0.03).toFixed(3)}:d=0.03`, '-ar', String(SR), '-ac', '1', '-c:a', 'pcm_s16le', out],
    {stdio: 'inherit'},
  );
  console.log('ghi', out);
}
