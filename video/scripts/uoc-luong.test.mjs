import test from 'node:test';
import assert from 'node:assert/strict';
import {DUOI_CANH, GIAY_AM_TIET, NGHI_CAU, NGHI_PHAY, uocLuongCanh, wavCam} from './uoc-luong.mjs';

test('uocLuongCanh: mỗi chữ hiển thị một mục, nghỉ theo dấu câu, chữ phiên âm dài theo số âm tiết', () => {
  const {dur, words} = uocLuongCanh('Tên nó là HP, rất nhỏ. Hết', {HP: 'hát pê'});
  assert.deepEqual(words.map((w) => w.text), ['Tên', 'nó', 'là', 'HP,', 'rất', 'nhỏ.', 'Hết']);
  const hp = words[3];
  assert.equal(+(hp.t1 - hp.t0).toFixed(3), +(2 * GIAY_AM_TIET).toFixed(3), 'HP đọc hai âm tiết');
  assert.equal(+(words[4].t0 - hp.t1).toFixed(3), NGHI_PHAY, 'nghỉ sau dấu phẩy');
  assert.equal(+(words[6].t0 - words[5].t1).toFixed(3), NGHI_CAU, 'nghỉ sau dấu chấm');
  assert.equal(dur, +(words[6].t1 + DUOI_CANH).toFixed(3));
  for (let i = 1; i < words.length; i++) assert.ok(words[i].t0 >= words[i - 1].t1, 'mốc tăng dần');
});

test('uocLuongCanh: không nghỉ thêm sau chữ cuối', () => {
  const {dur, words} = uocLuongCanh('Xong.');
  assert.equal(words.length, 1);
  assert.equal(dur, +(GIAY_AM_TIET + DUOI_CANH).toFixed(3));
});

test('wavCam: đầu RIFF/WAVE hợp lệ, độ dài đúng', () => {
  const b = wavCam(1.5, 8000);
  assert.equal(b.toString('latin1', 0, 4), 'RIFF');
  assert.equal(b.toString('latin1', 8, 12), 'WAVE');
  assert.equal(b.readUInt32LE(24), 8000);
  assert.equal(b.readUInt32LE(40), 12000 * 2);
  assert.equal(b.length, 44 + 24000);
});
