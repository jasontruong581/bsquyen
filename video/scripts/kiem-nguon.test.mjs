/* Kiểm nguồn số liệu (YMYL) cho video dài: mọi chuỗi số trong script.json và canh/chu-tren-hinh.ts phải có trong bảng của NGUON.md.
   Áp dụng cho mọi thư mục video có tệp canh/chu-tren-hinh.ts, hoặc có NGUON.md khai "khung: ngang" (hoặc post.json có "khung": "ngang").
   Reels cũ (không có hai dấu hiệu này) không bị kiểm. Chữ trên hình phải nằm trong chu-tren-hinh.ts (xuất `CHU` hoặc các hằng khác, chuỗi hay số, lồng nhau cũng được). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {listVideos} from './tim-video.mjs';

const SO = /\d+(?:[.,]\d+)?/g;

/** Mọi chuỗi số trong một đoạn chữ: "6,5%" -> ["6,5"], "11/01/1922" -> ["11", "01", "1922"] */
export const laySo = (s) => [...String(s).matchAll(SO)].map((m) => m[0]);

/** Gom mọi chuỗi và số trong một giá trị lồng nhau (đối tượng, mảng) thành danh sách chuỗi */
export const gomChuoi = (v, out = []) => {
  if (typeof v === 'string' || typeof v === 'number') out.push(String(v));
  else if (Array.isArray(v)) v.forEach((x) => gomChuoi(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => gomChuoi(x, out));
  return out;
};

/** Tập chuỗi số xuất hiện trong các dòng bảng (dòng bắt đầu bằng "|") của NGUON.md */
export const soTrongBang = (nguon) => new Set(nguon.split(/\r?\n/).filter((l) => l.trim().startsWith('|')).flatMap(laySo));

/** Các chuỗi số của `vanBan` ([{nguon: 'nơi lấy', chu: '...'}]) không có trong bảng nguồn: [{so, nguon}] */
export const soThieu = (vanBan, bang) => {
  const thieu = [];
  for (const {nguon, chu} of vanBan) for (const so of laySo(chu)) if (!bang.has(so) && !thieu.some((x) => x.so === so)) thieu.push({so, nguon});
  return thieu;
};

/* ---------- kiểm hàm ---------- */
test('laySo: tách chuỗi số, giữ dấu thập phân kiểu Việt và Anh', () => {
  assert.deepEqual(laySo('HbA1c từ 6,5% trở lên'), ['1', '6,5']);
  assert.deepEqual(laySo('11/01/1922'), ['11', '01', '1922']);
  assert.deepEqual(laySo('không có số'), []);
});

test('gomChuoi: lấy chuỗi và số trong đối tượng lồng nhau', () => {
  assert.deepEqual(gomChuoi({a: 'x 1', b: {c: 90, d: ['y 2']}, e: true}), ['x 1', '90', 'y 2']);
});

test('soThieu: số không có trong bảng nguồn thì bị báo, số đã có thì không', () => {
  const bang = soTrongBang('# tiêu đề 99\n| a | b |\n|---|---|\n| số 90 và 6,5 | nguồn 2024 |\n');
  assert.ok(!bang.has('99'), 'số ngoài bảng không được tính');
  assert.deepEqual(soThieu([{nguon: 't1', chu: 'Hơn 90% và 6,5 năm 2024'}], bang), []);
  assert.deepEqual(soThieu([{nguon: 't2', chu: 'có 77 và 90, lại 77'}], bang), [{so: '77', nguon: 't2'}]);
});

/* ---------- kiểm từng video dài ---------- */
const laVideoDai = (v) => {
  const chu = path.join(v.dir, 'canh', 'chu-tren-hinh.ts');
  const nguon = path.join(v.dir, 'NGUON.md');
  if (fs.existsSync(chu)) return true;
  if (!fs.existsSync(nguon)) return false;
  const post = JSON.parse(fs.readFileSync(path.join(v.dir, 'post.json'), 'utf8'));
  return post.khung === 'ngang' || /^khung:\s*ngang\s*$/m.test(fs.readFileSync(nguon, 'utf8'));
};

for (const v of listVideos().filter(laVideoDai)) {
  test(`${v.id || v.slug}: mọi con số trong lời đọc và trên hình có trong bảng NGUON.md`, async () => {
    const nguonFile = path.join(v.dir, 'NGUON.md');
    assert.ok(fs.existsSync(nguonFile), `${v.id}: thiếu NGUON.md`);
    const bang = soTrongBang(fs.readFileSync(nguonFile, 'utf8'));
    const vanBan = [];
    const script = JSON.parse(fs.readFileSync(path.join(v.dir, 'script.json'), 'utf8'));
    for (const s of script.scenes) {
      vanBan.push({nguon: `script.json ${s.id}`, chu: s.text});
      if (s.chuong) vanBan.push({nguon: `script.json ${s.id} (chuong)`, chu: s.chuong});
    }
    const chuFile = path.join(v.dir, 'canh', 'chu-tren-hinh.ts');
    if (fs.existsSync(chuFile)) {
      const mod = await import(pathToFileURL(chuFile).href);
      for (const [ten, giaTri] of Object.entries(mod)) for (const chu of gomChuoi(giaTri)) vanBan.push({nguon: `canh/chu-tren-hinh.ts ${ten}`, chu});
    }
    /* chữ trên hình của bản dựng v2: mỗi khe một tệp canh-v2/chu-*.ts (xuất chuỗi/số, lồng nhau cũng được) */
    const v2Dir = path.join(v.dir, 'canh-v2');
    if (fs.existsSync(v2Dir)) {
      for (const ten of fs.readdirSync(v2Dir).filter((f) => /^chu-.+\.ts$/.test(f))) {
        const mod = await import(pathToFileURL(path.join(v2Dir, ten)).href);
        for (const [k, giaTri] of Object.entries(mod)) for (const chu of gomChuoi(giaTri)) vanBan.push({nguon: `canh-v2/${ten} ${k}`, chu});
      }
    }
    const thieu = soThieu(vanBan, bang);
    assert.deepEqual(thieu, [], `${v.id}: số chưa có trong bảng NGUON.md: ${thieu.map((x) => `${x.so} (${x.nguon})`).join(', ')}`);
  });
}
