/* Kích thước composition: mọi video hiện có phải giữ khổ dọc 1080x1920; khổ ngang chỉ khi khai rõ. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {KHUNG, KHUNG_HOP_LE, kichThuoc} from '../src/khung-hinh.mjs';
import {listVideos, VIDEO_ROOT} from './tim-video.mjs';

const rootSrc = fs.readFileSync(path.join(VIDEO_ROOT, 'src', 'Root.tsx'), 'utf8');

test('kichThuoc: mục không khai width/height là 1080x1920; khai thì dùng giá trị khai', () => {
  assert.deepEqual(kichThuoc(), {width: 1080, height: 1920});
  assert.deepEqual(kichThuoc({}), {width: 1080, height: 1920});
  assert.deepEqual(kichThuoc({id: 'x'}), {width: 1080, height: 1920});
  assert.deepEqual(kichThuoc(KHUNG.ngang), {width: 1920, height: 1080});
  assert.deepEqual(kichThuoc({width: 1280, height: 720}), {width: 1280, height: 720});
});

test('Root.tsx: Composition lấy kích thước từ kichThuoc(), không ghim số', () => {
  const comp = rootSrc.match(/<Composition[^>]*\/>/s)?.[0] ?? '';
  assert.match(comp, /\{\.\.\.kichThuoc\(v\)\}/);
  assert.doesNotMatch(comp, /width=\{?\d|height=\{?\d/);
});

test('Root.tsx: mọi mục video hiện có không khai width/height nên giữ 1080x1920', () => {
  const m = rootSrc.match(/const videos[^=]*=\s*\[(.*?)\n\];/s);
  assert.ok(m, 'không tìm thấy mảng videos trong Root.tsx');
  const ngang = [];
  let dem = 0;
  for (const dong of m[1].split('\n')) {
    const t = dong.trim();
    if (!t.startsWith('{id:')) continue;
    dem += 1;
    if (/\bwidth\b|\bheight\b|KHUNG/.test(t)) ngang.push(t);
  }
  assert.ok(dem >= 16, `chỉ đọc được ${dem} mục video`);
  // Chỉ video khổ ngang mới được khai kích thước; khi có video như vậy thì post.json của nó phải ghi "khung": "ngang"
  // Video khổ ngang chưa có thư mục canh/ (mới có kịch bản, giọng, nguồn) chưa được đưa vào Root.tsx nên chưa tính.
  const postNgang = listVideos()
    .filter((v) => fs.existsSync(path.join(v.dir, 'canh')))
    .map((v) => JSON.parse(fs.readFileSync(path.join(v.dir, 'post.json'), 'utf8')))
    .filter((p) => p.khung === 'ngang');
  assert.equal(ngang.length, postNgang.length, `số mục khai kích thước (${ngang.length}) phải bằng số post.json có khung "ngang" (${postNgang.length})`);
});

test('post.json: khung chỉ có thể là doc hoặc ngang, bỏ trống = dọc', () => {
  for (const v of listVideos()) {
    const p = JSON.parse(fs.readFileSync(path.join(v.dir, 'post.json'), 'utf8'));
    if (p.khung !== undefined) assert.ok(KHUNG_HOP_LE.includes(p.khung), `${v.id}: khung "${p.khung}" sai`);
  }
});
