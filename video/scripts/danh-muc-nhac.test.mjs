// Kiểm danh mục nhạc/SFX: file tồn tại, giấy phép có bằng chứng, ghi công khớp giấy phép, không file nào ngoài catalog.
// Chạy: npm test (trong video/). File ở audio-local/ bị gitignore nên bỏ qua nếu máy chưa có (chỉ cảnh báo).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const PUBLIC = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const read = (rel) => JSON.parse(fs.readFileSync(path.join(PUBLIC, rel), 'utf8'));
const music = read('music/danh-muc-nhac.json').tracks;
const sfx = read('sfx/danh-muc-sfx.json').sfx;

// Giấy phép hợp lệ; chỉ CC-BY bắt buộc ghi công.
const LICENSES = new Set(['CC0-1.0', 'CC-BY-4.0', 'mixkit-music-free', 'mixkit-sfx-free', 'own', 'own-synth', 'own-elevenlabs']);

const checkEntries = (kind, entries, committedDir) => {
  test(`${kind}: id không trùng`, () => {
    const ids = entries.map((e) => e.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  for (const e of entries) {
    test(`${kind}/${e.id}: giấy phép, ghi công và vị trí file`, () => {
      assert.ok(e.file && e.nhom, 'thiếu file hoặc nhom');
      if (e.legacy) {
        // Bản có sẵn từ trước: được phép chưa rõ nguồn, nhưng phải khai rõ là chưa xác minh.
        assert.equal(e.licenseVerified, false);
      } else {
        assert.equal(e.licenseVerified, true);
        assert.ok(LICENSES.has(e.license), `giấy phép lạ: ${e.license}`);
        assert.ok(e.licenseEvidence && e.licenseEvidence.length > 20, 'thiếu bằng chứng giấy phép');
      }
      // CC-BY bắt buộc ghi công kèm nội dung; giấy phép khác thì không cờ ghi công.
      assert.equal(e.attributionRequired, e.license === 'CC-BY-4.0');
      if (e.attributionRequired) assert.ok(e.attributionText && e.attributionText.includes(e.title ?? ''), 'thiếu attributionText');
      // File chưa rõ cho đăng lại phải nằm ở audio-local (gitignore); file đã rõ nằm ở thư mục được commit.
      if (e.redistributable === false) {
        assert.equal(e.local, true);
        assert.ok(e.file.startsWith('audio-local/'), 'file không đăng lại được phải ở audio-local/');
      } else {
        assert.equal(e.local, false);
        assert.ok(e.file.startsWith(`${committedDir}/`), `file phải ở ${committedDir}/`);
      }
    });

    test(`${kind}/${e.id}: file tồn tại`, (t) => {
      const full = path.join(PUBLIC, e.file);
      if (e.local && !fs.existsSync(full)) {
        t.skip(`chưa có bản cục bộ ${e.file} trên máy này (copy từ máy dựng, xem docs/video-nhac-sfx.md)`);
        return;
      }
      assert.ok(fs.existsSync(full), `thiếu file ${e.file}`);
    });
  }

  test(`${kind}: mọi file được commit đều có trong danh mục`, () => {
    const dir = path.join(PUBLIC, committedDir);
    const inCatalog = new Set(entries.map((e) => path.basename(e.file)));
    const stray = fs.readdirSync(dir).filter((f) => !f.endsWith('.json') && !f.endsWith('.txt') && !inCatalog.has(f));
    assert.deepEqual(stray, []);
  });
};

checkEntries('nhạc', music, 'music');
checkEntries('sfx', sfx, 'sfx');

test('nhạc: mỗi bài trong repo nặng tối đa 4,2 MB', () => {
  for (const e of music.filter((x) => !x.local)) {
    const size = fs.statSync(path.join(PUBLIC, e.file)).size;
    assert.ok(size <= 4.2 * 1024 * 1024, `${e.id} nặng ${(size / 1048576).toFixed(2)} MB`);
  }
});

test('sfx: tối đa 2 giây (trừ các file cũ) và có mức gợi ý v', () => {
  for (const e of sfx) {
    assert.ok(e.v > 0 && e.v <= 1, `${e.id}: v không hợp lệ`);
    if (!e.legacy) assert.ok(e.durationSec <= 2, `${e.id}: dài ${e.durationSec} giây`);
  }
});

test('nhóm không-ghi-công có ít nhất một bài cho mỗi vai trò kết và mở đầu (kể cả bài cục bộ)', () => {
  const free = music.filter((x) => x.nhom === 'khong-ghi-cong');
  for (const role of ['mo-dau', 'ket-sang', 'ket-lang', 'vi-sao', 'suy-ngam']) {
    assert.ok(free.some((x) => x.vaiTro.includes(role)), `thiếu bài không ghi công cho vai trò ${role}`);
  }
});
