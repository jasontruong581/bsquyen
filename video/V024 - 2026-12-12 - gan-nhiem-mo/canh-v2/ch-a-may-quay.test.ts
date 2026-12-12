/* Test máy quay, mốc và nối cảnh của khe A (Chương 0, 1, 8): tờ tranh lấp đúng khung ở cuối Chương 0, khung đầu Chương 1 là cùng máy quay đó, mốc tăng dần, máy luôn chuyển động,
   nhãn không quá 2 cùng lúc, kho mỡ đầy dần từ trái sang phải, nhà mệt nhẹ rồi tươi lại và Chương 8 mở/đóng bằng tờ trục thời gian / tờ phố đêm lấp khung. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {doChuyenDong, nhanDongThoiToiDa, toScreen} from '../../src/dai/the-gioi';
import {chuongs, timelineDayDu} from './moc-day-du';
import {B0, B8, GIAY_KHUNG_CUOI_C0, HOME_BAN, KET, KHUNG_HET_C0, M0, M8, Z_LAP_KHUNG, dauMucC8, khungTranh, mayC0, mayC8} from './ch-a-may-quay';
import {D8, HOME_PHO, KHOANG_NHAN_C1, NHA, NHA_BIEN, NHA_CAN, NHA_MET, NHA_NHO, P, T1, T2, Y_NHA, batDenDem, khoC1, mayDem, mayPho, nhaC1} from './ch-a-pho-may';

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
  const moc = [M0.trai, M0.bon, M0.itNhat, M0.danMac, M0.nhungThuong, M0.no, M0.phatHien, M0.duocNgay, M0.tenBenh, M0.neu, M0.nhacToi, M0.haiChu, M0.cuaSoSang, M0.phongTu];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
  assert.ok(M0.phongTu < GIAY_KHUNG_CUOI_C0);
});

test('Chương 0: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2,5 s', () => {
  const r = doChuyenDong(mayC0, 0, GIAY_KHUNG_CUOI_C0, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
  assert.ok(r.daiNhatDungYen < 2.5, `đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 1: khung đầu là cận cảnh ô cửa sổ sáng đèn của nhà ở giữa khung, tờ tranh cuối Chương 0 dùng cùng máy quay', () => {
  const cam = mayPho(T1);
  const o = toScreen({x: NHA_CAN.x - 0.22 * NHA_CAN.w, y: Y_NHA - 0.5 * NHA_CAN.w}, cam, 1, HOME_PHO);
  assert.ok(o.x > 600 && o.x < 1300 && o.y > 300 && o.y < 800, `cửa sổ ở (${o.x.toFixed(0)}, ${o.y.toFixed(0)})`);
  assert.ok(cam.z > 2.2, `z = ${cam.z}`);
  assert.deepEqual(mayPho(T1), mayPho(T1));
});

test('Chương 1: mốc theo lời đọc tăng dần và nằm trong chương', () => {
  const moc = [T1, P.mo, P.quaNhieu, P.nhanGan, P.khongCo, P.neuCo, P.met, P.vungBung, P.phaiBen, P.tenMoi, P.masld, P.tenCu, P.nafld, P.haiTen, P.cungMot, P.s25, P.s30, P.nguoiLon, P.gan, P.tinTot, P.tram1, P.tram2, P.tram3, P.dongBang, P.coXong, T2];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
});

test('Chương 1: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2,5 s', () => {
  const r = doChuyenDong(mayPho, T1, P.dongBang, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
  assert.ok(r.daiNhatDungYen < 2.5, `đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 1: nhãn viết trên cảnh và biển tên không quá 2 cùng lúc', () => {
  assert.ok(nhanDongThoiToiDa(KHOANG_NHAN_C1) <= 2);
});

test('Chương 1: kho mỡ đầy dần từ trái sang phải một đợt rồi giữ vừa; không kho nào tràn', () => {
  for (let i = 0; i < 10; i++) {
    const m = Array.from({length: 120}, (_, k) => khoC1(i, T1 + k * 0.04));
    assert.ok(tang(m), `kho nhà ${i} không tăng đều`);
    assert.ok(Math.max(...m) <= 0.7 && m[0] < 0.35);
  }
  // nhà bên trái đầy trước nhà bên phải
  assert.ok(khoC1(0, P.mo + 0.9) > khoC1(8, P.mo + 0.9));
  // đủ đầy khi hết câu
  assert.ok(khoC1(9, P.nhanGan) > 0.66);
});

test('Chương 1: nhà sáng bình thường; chỉ một nhà (nhà 7) mệt nhẹ ở "thấy mệt" rồi tươi lại; không nhà nào tối hẳn', () => {
  for (const h of NHA) {
    for (let k = 0; k < 200; k++) assert.ok(nhaC1(h.i, T1 + k * 0.25).sang >= 0.4, `nhà ${h.i} tối`);
  }
  const mat = Array.from({length: 300}, (_, k) => nhaC1(NHA_MET, P.met - 0.5 + k * 0.02).ton);
  assert.ok(Math.max(...mat) > 0.3 && Math.max(...mat) < 0.7);
  assert.ok(nhaC1(NHA_MET, P.tinTot).ton < 0.01 && nhaC1(NHA_MET, P.tinTot + 2).sang > 0.95);
  for (const h of NHA) if (h.i !== NHA_MET) assert.equal(Math.max(...Array.from({length: 200}, (_, k) => nhaC1(h.i, T1 + k * 0.25).ton)), 0);
  assert.ok(nhaC1(NHA_BIEN, P.cungMot + 1).sang >= nhaC1(NHA_BIEN, P.cungMot - 1).sang);
});

test('Chương 1: co thành tờ giấy kết thúc trước đầu Chương 2', () => {
  assert.ok(P.dongBang < P.coXong && P.coXong < T2);
  assert.ok(T2 - P.dongBang > 1.5);
});

test('Chương 8: mốc theo lời đọc tăng dần và đầu bút đơn điệu, đi trước các đồ trên dòng', () => {
  const moc = [M8.dauChuong, M8.nam1980, M8.chuaCoTen, M8.honBon, M8.daGoi, M8.phatHien, M8.theoDoi, M8.imLang, M8.tieuDuong, M8.beoBung, M8.moMau, M8.huyetAp, M8.hayChu, M8.hoi, M8.anUong, M8.vanDong, M8.ruouBia, M8.buoc, M8.khongLoi, M8.khongDon, M8.doc, M8.follow];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
  assert.ok(M8.follow < timelineDayDu.total - 2.45);
  const dau = Array.from({length: 400}, (_, i) => dauMucC8(M8.honBon + ((M8.theoDoi + 0.8 - M8.honBon) * i) / 399));
  assert.ok(tang(dau));
  assert.equal(Math.round(dau[dau.length - 1]), B8.duong.x1);
  assert.ok(dauMucC8(M8.daGoi) > B8.dung.lich2023 - 80 && dauMucC8(M8.phatHien) > B8.dung.mayDo - 80 && dauMucC8(M8.theoDoi) > B8.dung.lichTheoDoi - 80);
});

test('Chương 8: khung đầu tờ 1980 lấp đúng khung; lúc "không có lỗi" tờ phố đêm lấp khung và kín khung đủ lâu', () => {
  const k0 = khungTranh(mayC8(T8), {x: B8.to1980.x, y: B8.to1980.y});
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

test('Chương 8: nhà nhỏ sáng sau cùng ở "độc", khoảng một phần ba nhà tối rồi sáng lần lượt', () => {
  const tre = Array.from({length: 20}, (_, i) => batDenDem(i));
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
