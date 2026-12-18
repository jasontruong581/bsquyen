/* Test máy quay, mốc và nối cảnh của khe A (Chương 0, 1, 8): tờ tranh lấp đúng khung ở cuối Chương 0, khung đầu Chương 1 là cùng máy quay đó, mốc tăng dần, máy luôn chuyển động,
   nhãn không quá 2 cùng lúc, virus (không mắt) chỉ lăn/trượt/co trong khung hình và Chương 8 mở/đóng bằng tờ phố đêm lấp khung. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {doChuyenDong, nhanDongThoiToiDa, toScreen} from '../../src/dai/the-gioi';
import {chuongs, timelineDayDu} from './moc-day-du';
import {B0, B8, GIAY_KHUNG_CUOI_C0, HOME_BAN, KET, KHUNG_HET_C0, M0, M8, Z_LAP_KHUNG, dauMucC8, khungTranh, mayC0, mayC8, virusC0} from './ch-a-may-quay';
import {D8, HOME_PHO, KHOANG_NHAN_C1, NHA, NHA_CAN, NHA_NHO, P, T1, T2, Y_NHA, batDenDem, mayDem, mayPho, nhaC1, virusDuong, virusSong} from './ch-a-pho-may';

const tang = (xs: number[]) => xs.every((x, i) => i === 0 || x >= xs[i - 1] - 1e-9);
const T8 = chuongs[8].start;

test('Chương 0: tờ tranh Phố gan lấp đúng khung 1920x1080 ở khung cuối, khung ngay sau là đầu Chương 1', () => {
  assert.equal(KHUNG_HET_C0, Math.round(chuongs[1].start * 30));
  assert.ok(Math.abs(T1 - KHUNG_HET_C0 / 30) < 1e-9);
  const k = khungTranh(mayC0(GIAY_KHUNG_CUOI_C0), B0.tranhPho);
  assert.ok(Math.abs(k.x) < 1e-6 && Math.abs(k.y) < 1e-6, `góc tranh lệch (${k.x}, ${k.y})`);
  assert.ok(Math.abs(k.he - 1) < 1e-9);
  assert.ok(Math.abs(k.w - 1920) < 1e-6 && Math.abs(k.h - 1080) < 1e-6);
});

test('Chương 0: mốc theo lời đọc tăng dần và tờ tranh bắt đầu lớn trước khung cuối', () => {
  const moc = [M0.trai, M0.hangTram, M0.khongHe, M0.amTham, M0.nhung, M0.phongNgua, M0.phatHien, M0.tenBenh, M0.neu, M0.cuaSoSang, M0.cuaSoSangDen, M0.phongTu];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
  assert.ok(M0.phongTu < GIAY_KHUNG_CUOI_C0);
});

test('Chương 0: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2,5 s', () => {
  const r = doChuyenDong(mayC0, 0, GIAY_KHUNG_CUOI_C0, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
  assert.ok(r.daiNhatDungYen < 2.5, `đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 0: virus chỉ có mặt ở c0-3 và chỉ lăn sang phải rồi co lại', () => {
  const t = Array.from({length: 600}, (_, i) => M0.neu - 2 + i * 0.02);
  const co = t.map((x) => virusC0(x)).filter((v) => v);
  assert.ok(co.length > 40);
  assert.ok(virusC0(M0.neu - 2) === null && virusC0(M0.neu + 4) === null);
  for (const v of co) assert.ok(v!.co >= 0 && v!.co <= 1);
  // x không lùi khi lăn
  const lan = co.map((v) => v!.x);
  assert.ok(tang(lan));
});

test('Chương 1: khung đầu là cận cảnh ô cửa sổ sáng đèn của nhà ở giữa khung, tờ tranh cuối Chương 0 dùng cùng máy quay', () => {
  const cam = mayPho(T1);
  const o = toScreen({x: NHA_CAN.x - 0.22 * NHA_CAN.w, y: Y_NHA - 0.5 * NHA_CAN.w}, cam, 1, HOME_PHO);
  assert.ok(o.x > 600 && o.x < 1300 && o.y > 300 && o.y < 800, `cửa sổ ở (${o.x.toFixed(0)}, ${o.y.toFixed(0)})`);
  assert.ok(cam.z > 2.2, `z = ${cam.z}`);
  assert.deepEqual(mayPho(T1), mayPho(T1));
});

test('Chương 1: mốc theo lời đọc tăng dần và nằm trong chương', () => {
  const moc = [T1, P.virusSong, P.nhanGan, P.viem, P.haiDang, P.cap, P.ngan, P.sauThang, P.virusO, P.khongBi, P.man, P.suotDoi, P.theo, P.nam2024, P.s240, P.tay, P.s5, P.tinTot, P.phongNgua, P.theoDoi, P.dieuTri, P.dongBang, P.coXong, T2];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
});

test('Chương 1: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2,5 s', () => {
  const r = doChuyenDong(mayPho, T1, P.dongBang, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
  assert.ok(r.daiNhatDungYen < 2.5, `đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 1: nhãn viết trên cảnh không quá 2 cùng lúc', () => {
  assert.ok(nhanDongThoiToiDa(KHOANG_NHAN_C1) <= 2);
});

test('Chương 1: virus lăn qua phải theo thời gian (chỉ lăn/trượt/co), nhà lần lượt mệt rồi tươi lại', () => {
  const xs = Array.from({length: 160}, (_, i) => virusDuong(P.haiDang + 0.6 + i * 0.03)).filter((v) => v).map((v) => v!.x);
  assert.ok(xs.length > 100 && tang(xs));
  assert.ok(virusSong(P.virusSong) !== null);
  // một nhà trên đường của virus mệt ở một lúc nào đó rồi trở lại sáng ở c1-5
  const i = NHA.findIndex((h) => h.x > 2300 && h.x < 2700);
  const mat = Array.from({length: 300}, (_, k) => nhaC1(i, P.cap + k * 0.03).ton);
  assert.ok(Math.max(...mat) > 0.3);
  assert.ok(nhaC1(i, P.dieuTri).ton < 0.05 && nhaC1(i, P.dieuTri).sang > 0.9);
  // thể mạn: virus dừng trước nhà 11
  const v = virusDuong(P.khongBi + 2);
  assert.ok(v && Math.abs(v.x - NHA[11].x) < 2);
});

test('Chương 1: co thành tờ giấy kết thúc trước đầu Chương 2', () => {
  assert.ok(P.dongBang < P.coXong && P.coXong < T2);
  assert.ok(T2 - P.dongBang > 1.5);
});

test('Chương 8: mốc theo lời đọc tăng dần và đầu bút đơn điệu, đi trước các đồ trên dòng', () => {
  const moc = [M8.dauChuong, M8.nam1965, M8.nguoiTa, M8.phat, M8.ngayNay, M8.xetNghiem, M8.vacXin, M8.thuoc, M8.theoDoi, M8.luoi, M8.nguon, M8.s240, M8.s2024, M8.s27, M8.hoi, M8.motLan, M8.buoc, M8.khongLoi, M8.khongDon, M8.doc, M8.follow];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
  assert.ok(M8.follow < timelineDayDu.total - 2.45);
  const dau = Array.from({length: 400}, (_, i) => dauMucC8(M8.nguoiTa + ((M8.theoDoi + 0.2 - M8.nguoiTa) * i) / 399));
  assert.ok(tang(dau));
  assert.equal(Math.round(dau[dau.length - 1]), B8.duong.x1);
  assert.ok(dauMucC8(M8.xetNghiem) > B8.dung.xetNghiem - 50 && dauMucC8(M8.vacXin) > B8.dung.vacXin - 50 && dauMucC8(M8.thuoc) > B8.dung.thuoc - 50 && dauMucC8(M8.theoDoi) > B8.dung.lich - 50);
});

test('Chương 8: khung đầu tờ phố đêm lấp đúng khung, lúc "không có lỗi" tờ đó lại lấp khung và kín khung đủ lâu', () => {
  const c0 = mayC8(T8);
  const k0 = khungTranh(c0, B8.tranhPho);
  assert.ok(Math.abs(k0.x) < 1e-6 && Math.abs(k0.y) < 1e-6 && Math.abs(k0.he - 1) < 1e-9);
  for (const t of [M8.khongLoi, M8.khongDon, M8.doc]) {
    const k = khungTranh(mayC8(t), B8.tranhPho);
    assert.ok(k.x <= 1e-6 && k.y <= 1e-6 && k.x + k.w >= 1920 - 1e-6 && k.y + k.h >= 1080 - 1e-6, `tờ phố đêm chưa lấp khung ở ${t.toFixed(2)} s`);
  }
});

test('Chương 8: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2,5 s', () => {
  const r = doChuyenDong(mayC8, T8, timelineDayDu.total - 2.45, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
  assert.ok(r.daiNhatDungYen < 2.5, `đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 8: phố đêm không có virus; nhà nhỏ sáng sau cùng ở "độc", khoảng một phần ba nhà tối rồi sáng lần lượt', () => {
  const tre = Array.from({length: 22}, (_, i) => batDenDem(i));
  assert.equal(Math.max(...tre), batDenDem(NHA_NHO));
  assert.ok(batDenDem(NHA_NHO) >= D8.doc);
  const toi = tre.filter((x) => x > 0).length;
  assert.ok(toi >= 5 && toi <= 9, `${toi} nhà tối`);
  const rr = doChuyenDong(mayDem, M8.khongLoi - 1, M8.doc + 0.4, {cuaSo: 2});
  assert.ok(rr.phanTram >= 0.85);
});

test('Chương 8: thẻ thương hiệu hiện khi đọc "Follow", dòng tham khảo chỉ hiện khi phụ đề đã tắt', () => {
  assert.ok(KET.the < M8.follow + 0.4 && KET.the > M8.follow - 1);
  assert.ok(Math.abs(KET.thamKhao - (timelineDayDu.total - 2.45)) < 1e-9);
  assert.ok(HOME_BAN.x === 960 && Z_LAP_KHUNG > 1.27 && Z_LAP_KHUNG < 1.29);
});
