/* Kiểm tham số kích thước của check:video (mặc định giữ 1080x1920 / --wide 1920x1080; --size=2560x1440 cho bản YouTube 1440p). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {checkVideo, expectedSize, isWide, parseCliArgs, parseSize} from './check-video.ts';

test('parseSize: đọc RỘNGxCAO, chấp nhận chữ x hoa và dấu ×, sai dạng thì báo lỗi', () => {
  assert.deepEqual(parseSize('2560x1440'), {width: 2560, height: 1440});
  assert.deepEqual(parseSize('1920X1080'), {width: 1920, height: 1080});
  assert.deepEqual(parseSize('3840×2160'), {width: 3840, height: 2160});
  for (const sai of ['', '2560', '2560x', 'x1440', '2560*1440', 'abc', '1x1']) assert.throws(() => parseSize(sai), /Kích thước/);
});

test('expectedSize: mặc định giữ 1080x1920, --wide giữ 1920x1080, size khai thì dùng size', () => {
  assert.deepEqual(expectedSize({}), {width: 1080, height: 1920});
  assert.deepEqual(expectedSize({wide: true}), {width: 1920, height: 1080});
  assert.deepEqual(expectedSize({wide: true, size: {width: 2560, height: 1440}}), {width: 2560, height: 1440});
  assert.deepEqual(expectedSize({size: {width: 2560, height: 1440}}), {width: 2560, height: 1440});
});

test('isWide: --wide hoặc --size khổ ngang; --size khổ dọc thì không', () => {
  assert.equal(isWide({}), false);
  assert.equal(isWide({wide: true}), true);
  assert.equal(isWide({size: {width: 2560, height: 1440}}), true);
  assert.equal(isWide({size: {width: 1440, height: 2560}}), false);
});

test('parseCliArgs: file, --seconds, --wide, --partial, --size (dạng = và dạng cách)', () => {
  assert.deepEqual(parseCliArgs(['a.mp4']), {file: 'a.mp4', seconds: undefined, options: {wide: false, partial: false}});
  assert.deepEqual(parseCliArgs(['a.mp4', '--wide', '--seconds', '481.5']), {file: 'a.mp4', seconds: 481.5, options: {wide: true, partial: false}});
  assert.deepEqual(parseCliArgs(['--size=2560x1440', 'b.mp4', '--partial']), {file: 'b.mp4', seconds: undefined, options: {wide: false, partial: true, size: {width: 2560, height: 1440}}});
  assert.deepEqual(parseCliArgs(['--wide', '--size', '2560x1440', '--seconds=12', 'c.mp4']), {file: 'c.mp4', seconds: 12, options: {wide: true, partial: false, size: {width: 2560, height: 1440}}});
  assert.throws(() => parseCliArgs(['a.mp4', '--size=xyz']), /Kích thước/);
});

/* kiểm thật trên một đoạn mp4 nhỏ dựng bằng ffmpeg (bỏ qua nếu máy không có ffmpeg) */
const coFfmpeg = spawnSync('ffmpeg', ['-version']).status === 0;
test('checkVideo --partial: mp4 2560x1440 đạt mục Kích thước với --size=2560x1440, trượt với --wide mặc định', {skip: !coFfmpeg && 'không có ffmpeg'}, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-video-'));
  const f = path.join(dir, 'm.mp4');
  try {
    const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'color=c=black:s=2560x1440:r=30:d=1', '-f', 'lavfi', '-i', 'sine=frequency=440:d=1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-shortest', f]);
    assert.equal(r.status, 0, String(r.stderr));
    const kichThuoc = (checks) => checks.find((c) => c.name === 'Kích thước');
    assert.equal(kichThuoc(checkVideo(f, undefined, {partial: true, size: {width: 2560, height: 1440}})).ok, true);
    assert.equal(kichThuoc(checkVideo(f, undefined, {partial: true, wide: true})).ok, false);
    assert.match(kichThuoc(checkVideo(f, undefined, {partial: true, wide: true})).detail, /cần 1920×1080/);
    assert.equal(kichThuoc(checkVideo(f, undefined, {partial: true})).ok, false);
  } finally {
    fs.rmSync(dir, {recursive: true, force: true});
  }
});
