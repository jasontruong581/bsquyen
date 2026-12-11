import test from 'node:test';
import assert from 'node:assert/strict';
import {chuanHoa, dungMocTheoLoi, sangKhung} from './moc-theo-loi';
import type {Timeline} from '../timeline';

const tl: Timeline = {
  total: 20,
  chuongs: [{ten: 'Mở đầu', start: 0}],
  scenes: [
    {
      id: 'c0-1', start: 0, dur: 4, audio: 'x/a.wav', labels: [], chuong: 'Mở đầu', nghiSau: 2.4,
      words: [
        {text: 'Tiểu', t0: 0.1, t1: 0.3},
        {text: 'đường', t0: 0.3, t1: 0.6},
        {text: 'là', t0: 0.6, t1: 0.7},
        {text: 'tiểu', t0: 1.0, t1: 1.2},
        {text: 'đường,', t0: 1.2, t1: 1.5},
      ],
    },
    {
      id: 's7', start: 6.7, dur: 5, audio: 'x/b.wav', labels: [],
      words: [
        {text: 'HbA1c', t0: 6.8, t1: 7.2},
        {text: 'từ', t0: 7.2, t1: 7.3},
        {text: '6,5%', t0: 7.3, t1: 8.0},
      ],
    },
  ],
};

test('chuanHoa: bỏ dấu câu, chữ thường, giữ dấu tiếng Việt', () => {
  assert.equal(chuanHoa('Đường,'), 'đường');
  assert.equal(chuanHoa('6,5%'), '65');
});

test('canh: mốc tuyệt đối, nghiSau, hetCanh là lúc cảnh kế bắt đầu hoặc hết video', () => {
  const m = dungMocTheoLoi(tl);
  assert.deepEqual(m.canh[0], {id: 'c0-1', chuong: 'Mở đầu', batDau: 0, ketThuc: 4, nghiSau: 2.4, hetCanh: 6.7});
  assert.deepEqual(m.canh[1], {id: 's7', batDau: 6.7, ketThuc: 11.7, nghiSau: 0, hetCanh: 20});
});

test('tu: danh sách chữ với chỉ mục và mốc tuyệt đối', () => {
  const m = dungMocTheoLoi(tl);
  assert.deepEqual(m.tu('s7')[2], {chiSo: 2, chu: '6,5%', t0: 7.3, t1: 8});
});

test('tuKhoa: theo chữ, cụm nhiều chữ, lần thứ n và chỉ mục', () => {
  const m = dungMocTheoLoi(tl);
  assert.equal(m.tuKhoa('c0-1', 'tiểu'), 0.1);
  assert.equal(m.tuKhoa('c0-1', 'tiểu', 1), 1);
  assert.equal(m.tuKhoa('c0-1', 'tiểu đường', 1), 1);
  assert.equal(m.tuKhoa('c0-1', 'Đường'), 0.3);
  assert.equal(m.tuKhoa('s7', 'hba'), 6.8);
  assert.equal(m.tuKhoa('s7', '6,5'), 7.3);
  assert.equal(m.tuKhoa('s7', 1), 7.2);
});

test('tuKhoa: báo lỗi rõ khi cảnh, cụm hoặc chỉ mục không có', () => {
  const m = dungMocTheoLoi(tl);
  assert.throws(() => m.tuKhoa('c9-9', 'a'), /Không có cảnh "c9-9"/);
  assert.throws(() => m.tuKhoa('s7', 'không có'), /không có cụm/);
  assert.throws(() => m.tuKhoa('c0-1', 'tiểu', 2), /lần thứ 3/);
  assert.throws(() => m.tuKhoa('s7', 3), /ngoài khoảng/);
});

test('canhTai: cảnh đang nói hoặc đang nghỉ; sangKhung làm tròn theo 30 khung/giây', () => {
  const m = dungMocTheoLoi(tl);
  assert.equal(m.canhTai(5).id, 'c0-1');
  assert.equal(m.canhTai(7).id, 's7');
  assert.equal(sangKhung(1), 30);
  assert.equal(sangKhung(7.3), 219);
  assert.equal(sangKhung(2, 24), 48);
});
