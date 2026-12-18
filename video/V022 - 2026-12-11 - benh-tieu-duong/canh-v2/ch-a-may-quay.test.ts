/* Test máy quay và mốc của khe A (Chương 0 và Chương 8): nối khung cuối Chương 0 với khung đầu Chương 1, mốc tăng dần, đầu bút đơn điệu, máy quay luôn chuyển động. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {laTimelineUocLuong} from '../../scripts/uoc-luong.mjs';
import {doChuyenDong, toScreen} from '../../src/dai/the-gioi';
import {chuongs, timelineDayDu} from './moc-day-du';
import {
  B0,
  B8,
  GIAY_KHUNG_CUOI_C0,
  HOME_BAN,
  KHUNG_HET_C0,
  M0,
  M8,
  Z_LAP_KHUNG,
  dauMucC0,
  dauMucC8,
  khungTranh,
  mayC0,
  mayC8,
  mayPhoDem,
} from './ch-a-may-quay';

const tang = (xs: number[]) => xs.every((x, i) => i === 0 || x >= xs[i - 1] - 1e-9);

test('Chương 0: khung cuối là khung ngay trước đầu Chương 1 và tờ tranh bếp lấp đúng khung 1920x1080', () => {
  assert.equal(KHUNG_HET_C0, Math.round(chuongs[1].start * 30));
  const k = khungTranh(mayC0(GIAY_KHUNG_CUOI_C0), B0.tranhBep);
  assert.ok(Math.abs(k.x) < 1e-6 && Math.abs(k.y) < 1e-6, `góc tranh lệch (${k.x}, ${k.y})`);
  assert.ok(Math.abs(k.he - 1) < 1e-9, `hệ số co ${k.he}`);
  assert.ok(Math.abs(k.w - 1920) < 1e-6 && Math.abs(k.h - 1080) < 1e-6);
});

test('Chương 0: mốc theo lời đọc tăng dần, đầu bút đơn điệu từ mép giấy cói tới tờ lịch', () => {
  const moc = [M0.traiTu, M0.nhanGiayCoi, M0.mucTu, M0.lichHien, M0.mucDen, M0.khoanhLich, M0.toronto, M0.be, M0.mui, M0.moiThu, M0.doiXong, M0.tenBenh, M0.daiThao, M0.haiChu, M0.cuaSoSang, M0.cuaSoSangDen, M0.phongTu];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
  const dau = Array.from({length: 400}, (_, i) => dauMucC0(M0.mucTu + ((M0.mucDen - M0.mucTu) * i) / 399));
  assert.ok(tang(dau));
  assert.equal(Math.round(dau[0]), B0.duong.x0);
  assert.equal(Math.round(dau[dau.length - 1]), B0.duong.x1);
  assert.ok(M0.phongTu < GIAY_KHUNG_CUOI_C0);
});

test('Chương 0: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2 s', () => {
  const r = doChuyenDong(mayC0, 0, GIAY_KHUNG_CUOI_C0, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
  assert.ok(r.daiNhatDungYen < 2.5, `đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 8: mốc tăng dần, đầu bút đơn điệu và nằm trong chương', {skip: laTimelineUocLuong('benh-tieu-duong-day-du') && 'timeline ước lượng, cần giọng thật'}, () => {
  const T8 = chuongs[8].start;
  const moc = [M8.dauChuong, M8.nhanAiCap, M8.mucTu, M8.mocChia, M8.nhanNgayNay, M8.mucDen, M8.hangNguoi, M8.dauHoi, M8.nguon, M8.hon4, M8.yeuTo, M8.khat, M8.tieu, M8.sut, M8.hoi, M8.xetNghiem, M8.khongLoi, M8.khongDon];
  assert.ok(tang(moc), `mốc không tăng: ${moc.join(', ')}`);
  assert.ok(M8.khongDon < timelineDayDu.total - 2.45 && M8.khongDon > T8);
  const dau = Array.from({length: 400}, (_, i) => dauMucC8(M8.mucTu + ((M8.mucDen + 0.1 - M8.mucTu) * i) / 399));
  assert.ok(tang(dau));
  assert.equal(Math.round(dau[dau.length - 1]), B8.duong.x1);
});

test('Chương 8: khung đầu tờ con phố ban đêm lấp kín khung (z = 1,28 tại tâm tờ), khung giữa chương trở về tờ đó', () => {
  const T8 = chuongs[8].start;
  const c0 = mayC8(T8);
  assert.ok(Math.abs(c0.z - Z_LAP_KHUNG) < 0.01 * Z_LAP_KHUNG);
  const tam = toScreen(B8.tranhPho, mayC8(T8 + 36), 1, HOME_BAN);
  assert.ok(Math.abs(tam.x - 960) < 20 && Math.abs(tam.y - 540) < 20, `tâm tờ ở (${tam.x.toFixed(0)}, ${tam.y.toFixed(0)}) lúc nghe "không có lỗi"`);
});

test('Chương 8: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2 s', () => {
  const T8 = chuongs[8].start;
  const r = doChuyenDong(mayC8, T8, timelineDayDu.total - 2.45, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
  assert.ok(r.daiNhatDungYen < 2.5, `đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 8: lúc tờ con phố ban đêm lấp khung (nghe "không có lỗi"), máy quay trong tranh tiến vào dần', () => {
  const T8 = chuongs[8].start;
  const r = doChuyenDong(mayPhoDem, T8 + 33.4, T8 + 37.8, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}%`);
});
