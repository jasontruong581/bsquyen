import test from 'node:test';
import assert from 'node:assert/strict';
import {canhBaoThoiLuong, dungTimeline, DUOI_KET} from './dung-timeline.mjs';

/* Bản gốc của vòng dựng timeline trong tao-giong.ts trước khi thêm nghiSau/chuong (chép nguyên văn logic),
   dùng làm mốc so byte: đầu vào không có nghiSau/chuong thì dungTimeline phải ra đúng như vậy. */
const normCu = (s) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}/]/gu, '');
function timelineCu(spec, voices) {
  let t = 0;
  const scenes = [];
  for (const [i, s] of spec.scenes.entries()) {
    const v = voices[i];
    const words = v.words.map((w) => ({text: w.text, t0: +(t + w.t0).toFixed(3), t1: +(t + w.t1).toFixed(3)}));
    const labels = s.labels.map((l) => {
      const w = words.find((x) => normCu(x.text).startsWith(normCu(l.at)));
      if (!w) throw new Error(`Cảnh ${s.id}: không tìm thấy chữ "${l.at}" để gắn nhãn "${l.text}"`);
      return {text: l.text, t: w.t0};
    });
    scenes.push({id: s.id, start: +t.toFixed(3), dur: +v.dur.toFixed(3), audio: v.audio, words, labels});
    t += v.dur + spec.gap;
  }
  const total = +(t - spec.gap + 2.4).toFixed(3);
  return JSON.stringify({total, scenes}, null, 1);
}

const giaLap = (n, seed = 7) => {
  let x = seed;
  const rnd = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
  const voices = [];
  const spec = {gap: 0.3, scenes: []};
  for (let i = 0; i < n; i++) {
    const nw = 4 + Math.floor(rnd() * 12);
    const words = [];
    let t = 0.08;
    for (let k = 0; k < nw; k++) {
      const d = 0.15 + rnd() * 0.4;
      words.push({text: k === 2 ? 'Dạ-dày,' : `chữ${k}`, t0: +t.toFixed(3), t1: +(t + d).toFixed(3)});
      t += d + rnd() * 0.05;
    }
    voices.push({dur: +(t + 0.1).toFixed(3), words, audio: `x/audio/s${i + 1}-abcd1234.wav`});
    spec.scenes.push({id: `s${i + 1}`, labels: i % 2 ? [{at: 'dạ-dày', text: 'Dạ dày'}] : [], text: ''});
  }
  return {spec, voices};
};

test('không khai nghiSau/chuong: timeline giống từng byte bản dựng cũ', () => {
  for (const seed of [1, 7, 42]) {
    const {spec, voices} = giaLap(9, seed);
    const moi = dungTimeline({
      gap: spec.gap,
      scenes: spec.scenes.map((s, i) => ({id: s.id, audio: voices[i].audio, dur: voices[i].dur, words: voices[i].words, labels: s.labels})),
    });
    assert.equal(JSON.stringify(moi, null, 1), timelineCu(spec, voices));
  }
});

const hai = () => {
  const mk = (id, extra = {}) => ({id, audio: `a/${id}.wav`, dur: 2, words: [{text: 'Một', t0: 0.1, t1: 0.5}, {text: 'hai', t0: 0.6, t1: 1.9}], labels: [], ...extra});
  return mk;
};

test('nghiSau: cảnh sau bắt đầu muộn hơn đúng nghiSau, dur giữ độ dài lời đọc, tổng cộng thêm', () => {
  const mk = hai();
  const co = dungTimeline({gap: 0.3, scenes: [mk('s1', {nghiSau: 2}), mk('s2')]});
  const khong = dungTimeline({gap: 0.3, scenes: [mk('s1'), mk('s2')]});
  assert.equal(co.scenes[0].dur, 2);
  assert.equal(co.scenes[0].nghiSau, 2);
  assert.equal(co.scenes[1].start, 4.3); // 2 + gap 0,3 + nghỉ 2
  assert.equal(khong.scenes[1].start, 2.3);
  assert.equal(co.scenes[1].words[0].t0, 4.4);
  assert.equal(+(co.total - khong.total).toFixed(3), 2);
  assert.equal('nghiSau' in khong.scenes[0], false);
});

test('nghiSau ở cảnh cuối kéo dài màn kết', () => {
  const mk = hai();
  const a = dungTimeline({gap: 0.3, scenes: [mk('s1'), mk('s2', {nghiSau: 1.5})]});
  const b = dungTimeline({gap: 0.3, scenes: [mk('s1'), mk('s2')]});
  assert.equal(+(a.total - b.total).toFixed(3), 1.5);
  assert.equal(b.total, +(2 + 0.3 + 2 + DUOI_KET).toFixed(3));
});

test('chuong: có mục chuongs với mốc bắt đầu của cảnh đầu chương; không có thì không có khóa chuongs', () => {
  const mk = hai();
  const t = dungTimeline({gap: 0.3, scenes: [mk('s1', {chuong: 'Chìa khóa insulin'}), mk('s2', {nghiSau: 2}), mk('s3', {chuong: 'Cơ chế'})]});
  assert.deepEqual(t.chuongs, [{ten: 'Chìa khóa insulin', start: 0}, {ten: 'Cơ chế', start: 6.6}]); // 2,3 + (2 + 0,3 + nghỉ 2)
  assert.equal(t.scenes[2].chuong, 'Cơ chế');
  assert.equal('chuongs' in dungTimeline({gap: 0.3, scenes: [mk('s1')]}), false);
});

test('đầu vào sai thì báo lỗi rõ', () => {
  const mk = hai();
  assert.throws(() => dungTimeline({gap: 0.3, scenes: [mk('s1', {nghiSau: -1})]}), /nghiSau/);
  assert.throws(() => dungTimeline({gap: 0.3, scenes: [mk('s1', {nghiSau: '2'})]}), /nghiSau/);
  assert.throws(() => dungTimeline({gap: 0.3, scenes: [mk('s1', {chuong: ' '})]}), /chuong/);
  assert.throws(() => dungTimeline({gap: 0.3, scenes: [mk('s1', {labels: [{at: 'không-có', text: 'X'}]})]}), /không tìm thấy chữ/);
});

test('canhBaoThoiLuong: Reels dọc giữ cảnh báo 40-55 s; khổ ngang bỏ cảnh báo đó', () => {
  assert.equal(canhBaoThoiLuong(48, undefined), null);
  assert.equal(canhBaoThoiLuong(48, 'doc'), null);
  assert.equal(canhBaoThoiLuong(35, undefined).loai, 'warn');
  assert.equal(canhBaoThoiLuong(60, undefined).loai, 'warn');
  assert.equal(canhBaoThoiLuong(35, 'ngang'), null);
  assert.equal(canhBaoThoiLuong(60, 'ngang'), null);
  assert.equal(canhBaoThoiLuong(113, undefined).loai, 'info');
  assert.equal(canhBaoThoiLuong(650, 'ngang').loai, 'info');
});
