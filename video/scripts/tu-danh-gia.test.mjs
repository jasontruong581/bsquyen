import test from 'node:test';
import assert from 'node:assert/strict';
import {canhTu, chonMocKhung, chuanHoa, chuanHoaWhisper, docSo, ganCoCheGiong, gomLech, gopDiem, loiDoc, tiLeGiongNen, timGai, tinhWer, tomTatChuyenDong} from './tu-danh-gia.mjs';

test('chuẩn hoá: chữ thường, bỏ dấu câu, giữ dấu tiếng Việt', () => {
  assert.deepEqual(chuanHoa('Ôi, BỆNH phổi — tắc nghẽn!'), ['ôi', 'bệnh', 'phổi', 'tắc', 'nghẽn']);
});

test('chuẩn hoá: số và % thành chữ, cách đọc đồng nghĩa gộp một dạng', () => {
  assert.equal(docSo(2024), 'hai nghìn không trăm hai mươi bốn');
  assert.equal(docSo(115), 'một trăm mười lăm');
  assert.deepEqual(chuanHoa('14,1%'), chuanHoa('mười bốn phẩy một phần trăm'));
  assert.deepEqual(chuanHoa('hai mươi tư'), chuanHoa('hai mươi bốn'));
  assert.deepEqual(chuanHoa('1.000'), ['một', 'nghìn']);
});

test('lời đọc áp khối phat_am rồi chuẩn hoá', () => {
  const script = {phat_am: {HP: 'hát pê', 'Follow': 'phô lô'}, scenes: [{text: 'Vi khuẩn HP, nhớ Follow nhé.'}, {text: 'Hết!'}]};
  assert.deepEqual(loiDoc(script), ['vi', 'khuẩn', 'hát', 'pê', 'nhớ', 'phô', 'lô', 'nhé', 'hết']);
});

test('căn từ và WER', () => {
  const ref = ['một', 'hai', 'ba', 'bốn', 'năm'];
  const hyp = ['một', 'hay', 'bốn', 'năm', 'sáu'];
  const ops = canhTu(ref, hyp);
  assert.deepEqual(ops.map((o) => o.op).sort(), ['del', 'ins', 'ok', 'ok', 'ok', 'sub']);
  const w = tinhWer(ops, ref.length);
  assert.equal(w.thay, 1);
  assert.equal(w.thieu, 1);
  assert.equal(w.thua, 1);
  assert.equal(w.wer, 3 / 5);
  assert.equal(tinhWer(canhTu(ref, ref), 5).wer, 0);
});

test('gom lệch: kịch bản → nghe được, mốc giây, ngữ cảnh; cờ che giọng', () => {
  const ref = 'a b c d e f g h i j k l'.split(' ');
  const hyp = 'a b c x e f g h i j k l'.split(' ');
  const hypT = hyp.map((_, i) => ({t0: i, t1: i + 0.5}));
  const mix = canhTu(ref, hyp);
  const cum = gomLech(mix, ref, hyp, hypT);
  assert.equal(cum.length, 1);
  assert.equal(cum[0].kichBan, 'd');
  assert.equal(cum[0].ngheDuoc, 'x');
  assert.equal(cum[0].t, 3);
  assert.equal(cum[0].truoc, 'a b c');
  assert.equal(cum[0].sau, 'e f g h i');
  assert.equal(cum[0].tTu, 2.5);
  assert.equal(cum[0].tDen, 4);
  assert.equal(cum[0].cuoiBai, false);
  // giọng tách đúng cả câu → bản mix sai là do nhạc/SFX che
  assert.equal(ganCoCheGiong(cum, canhTu(ref, ref))[0].mixSaiGiongDung, true);
  // giọng tách cũng sai đúng chữ đó → không phải do che
  assert.equal(ganCoCheGiong(cum, mix)[0].mixSaiGiongDung, false);
});

test('gom lệch: chữ bị bỏ vẫn có mốc giây từ chữ kế bên', () => {
  const ref = ['a', 'b', 'c'];
  const hyp = ['a', 'c'];
  const hypT = [{t0: 1, t1: 1.4}, {t0: 2, t1: 2.4}];
  const cum = gomLech(canhTu(ref, hyp), ref, hyp, hypT);
  assert.equal(cum[0].kichBan, 'b');
  assert.equal(cum[0].ngheDuoc, '');
  assert.equal(cum[0].t, 2);
});

test('cụm lệch ở cuối bài được gắn cờ (whisper hay bịa lời kết)', () => {
  const ref = ['a', 'b', 'c', 'd'];
  const hyp = ['a', 'b', 'x', 'y', 'z'];
  const hypT = hyp.map((_, i) => ({t0: i, t1: i + 0.5}));
  const cum = gomLech(canhTu(ref, hyp), ref, hyp, hypT);
  assert.equal(cum.length, 1);
  assert.equal(cum[0].cuoiBai, true);
  assert.equal(cum[0].tDen, null);
});

test('chữ whisper nhiều âm tiết được tách và chia đều mốc', () => {
  const {hyp, hypT} = chuanHoaWhisper([{w: 'Xin chào,', t0: 0, t1: 1}]);
  assert.deepEqual(hyp, ['xin', 'chào']);
  assert.deepEqual(hypT.map((x) => x.t0), [0, 0.5]);
});

test('giọng/nền: chỉ giây có giọng, trung vị, % dưới 10 dB, cửa sổ tệ nhất cách nhau ≥ 3 s', () => {
  const giong = [-20, -20, -20, -20, -60, -20, -20, -20];
  const nen = [-40, -35, -12, -13, -30, -40, -30, -40];
  const r = tiLeGiongNen(giong, nen);
  assert.equal(r.giayCoGiong, 7);
  assert.equal(r.chenhTrungVi, 15);
  assert.equal(Math.round(r.phanTramDuoi10dB * 100) / 100, 28.57);
  assert.equal(r.tNhat[0].t, 2);
  assert.ok(r.tNhat.every((x, i) => r.tNhat.slice(0, i).every((y) => Math.abs(y.t - x.t) >= 3)));
});

test('gai SFX: gom khung liền nhau, tính so với mức giọng trung vị', () => {
  const frames = [];
  for (let i = 0; i < 100; i++) frames.push({t: i / 10, M: -20});
  frames[50].M = -14;
  frames[51].M = -13;
  frames[80].M = -17; // chỉ vượt 3 dB: không tính
  const r = timGai(frames, new Array(10).fill(-20));
  assert.equal(r.mucGiongTrungVi, -20);
  assert.equal(r.gai.length, 1);
  assert.equal(r.gai[0].vuotDb, 7);
  assert.equal(r.gai[0].t, 5.1);
});

test('chuyển động: % giây đứng yên và đoạn đứng yên dài nhất', () => {
  const r = tomTatChuyenDong([2, 0.01, 0.02, 0.01, 3, 0.01, 2]);
  assert.equal(r.doanDungYenDaiNhat.giay, 3);
  assert.equal(r.doanDungYenDaiNhat.tu, 1);
  assert.equal(Math.round(r.phanTramDungYen), 57);
});

test('chọn mốc khung: giữa mỗi cảnh, thử ngưỡng nhẹ, lấy mẫu khi quá nhiều, lấy đều khi quá ít cảnh', () => {
  const cuts = Array.from({length: 20}, (_, i) => (i + 1) * 4);
  const r = chonMocKhung(cuts, cuts, 84, 40);
  assert.equal(r.cheDo, 'canh');
  assert.equal(r.mocs.length, 21);
  assert.equal(r.mocs[0], 2);
  assert.equal(chonMocKhung(cuts, cuts, 84, 10).mocs.length, 10);
  // không có cảnh mạnh nhưng có đổi hình nhẹ (mỗi lần vài khung liên tiếp) → dùng điểm nhẹ đã gộp
  const nhe = cuts.flatMap((t) => [t, t + 0.1, t + 0.2]);
  const n = chonMocKhung([], nhe, 84, 40);
  assert.equal(n.cheDo, 'canh-nhe');
  assert.equal(n.mocs.length, 21);
  // quá ít cảnh: lấy đều, ~6 s một khung nhưng tối thiểu 16
  assert.equal(chonMocKhung([30], [30], 60, 40).cheDo, 'deu');
  assert.equal(chonMocKhung([], [], 60, 40).mocs.length, 16);
  assert.equal(chonMocKhung([], [], 450, 80).mocs.length, 75);
  assert.deepEqual(gopDiem([5, 5.2, 5.9, 7, 7.5]), [5, 7]);
});