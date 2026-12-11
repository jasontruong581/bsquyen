import test from 'node:test';
import assert from 'node:assert/strict';
import {toSrt, toSrtTheoCum, wordsOf} from './srt';
import type {Timeline} from '../timeline';

const w = (text: string, t0: number, t1: number) => ({text, t0, t1});

test('toSrt: ngắt ở cuối câu, giờ đúng định dạng HH:MM:SS,mmm, tiếng Việt đủ dấu', () => {
  const words = [w('Hiểu', 0.1, 0.4), w('đúng', 0.45, 0.8), w('y', 0.85, 1), w('khoa.', 1.05, 1.5), w('Bệnh', 2.0, 2.3), w('tiểu', 2.35, 2.6), w('đường?', 2.65, 3.2)];
  const srt = toSrt(words, 10);
  assert.equal(srt, ['1', '00:00:00,100 --> 00:00:01,900', 'Hiểu đúng y khoa.', '', '2', '00:00:02,000 --> 00:00:03,600', 'Bệnh tiểu đường?', ''].join('\n'));
});

test('toSrt: dòng tối đa 42 ký tự và 4 giây, không chồng giờ, không vượt tổng', () => {
  const words = Array.from({length: 40}, (_, i) => w(`chữ${i}`, i * 0.5, i * 0.5 + 0.4));
  const total = 20.2;
  const srt = toSrt(words, total);
  const cues = srt.trim().split('\n\n');
  assert.ok(cues.length > 4);
  let prevEnd = -1;
  for (const c of cues) {
    const [, time, ...text] = c.split('\n');
    assert.ok(text.join(' ').length <= 42, text.join(' '));
    const [a, b] = time.split(' --> ').map((x) => {
      const [h, m, rest] = x.split(':');
      const [s, ms] = rest.split(',');
      return +h * 3600 + +m * 60 + +s + +ms / 1000;
    });
    assert.ok(b >= a && a >= prevEnd - 1e-9, 'giờ chồng nhau');
    assert.ok(b <= total + 1e-9);
    prevEnd = b;
  }
});

test('wordsOf: gộp chữ mọi cảnh theo thứ tự', () => {
  const tl: Timeline = {
    total: 5,
    scenes: [
      {id: 's1', start: 0, dur: 1, audio: 'a', words: [w('một', 0, 1)], labels: []},
      {id: 's2', start: 1.3, dur: 1, audio: 'b', words: [w('hai', 1.3, 2.3)], labels: []},
    ],
  };
  assert.deepEqual(wordsOf(tl).map((x) => x.text), ['một', 'hai']);
});

test('toSrt: không có chữ thì rỗng', () => {
  assert.equal(toSrt([], 5), '');
});

test('toSrtTheoCum: một dòng ≤ 42 ký tự, không chồng giờ, không vượt tổng, không cue kết bằng từ nối', () => {
  const chu = ['Người', 'bệnh', 'cần', 'theo', 'dõi', 'đường', 'huyết,', 'và', 'hỏi', 'bác', 'sĩ', 'về', 'mục', 'tiêu', 'riêng', 'của', 'mình', 'mỗi', 'lần', 'khám.'];
  const words = chu.map((c, i) => w(c, i * 0.4, i * 0.4 + 0.35));
  const total = 8.3;
  const srt = toSrtTheoCum(words, total);
  const cues = srt.trim().split('\n\n');
  assert.ok(cues.length >= 2);
  let prevEnd = -1;
  for (const c of cues) {
    const [, time, ...text] = c.split('\n');
    assert.equal(text.length, 1, 'mỗi cue một dòng');
    assert.ok(text[0].length <= 42, text[0]);
    assert.ok(!/ (và|của|với|để|như)$/.test(text[0]), text[0]);
    const [a, b] = time.split(' --> ').map((x) => {
      const [h, m, rest] = x.split(':');
      const [s, ms] = rest.split(',');
      return +h * 3600 + +m * 60 + +s + +ms / 1000;
    });
    assert.ok(b > a && a >= prevEnd - 1e-9 && b <= total + 1e-9);
    prevEnd = b;
  }
});
