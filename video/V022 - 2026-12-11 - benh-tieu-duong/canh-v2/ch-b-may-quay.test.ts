/* Test máy quay và mốc của khe B: nối Chương 1 → c2-1…c2-3 → s6 (khung 2948) và s8 → c2-4, mốc tăng dần, máy quay luôn chuyển động, nhãn phòng khám ≤ 2 cùng lúc. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {doChuyenDong} from '../../src/dai/the-gioi';
import {HOME} from './ban-giay-hang';
import {mayBanGiay} from './ban-giay-may-quay';
import {chuongs} from './moc-day-du';
import {nhanToiDa} from './ch-b-can';
import {
  DANH_SACH_NHAN_PK, DO_TRE_CAN, FPS, KHUNG_C24, KHUNG_C25, KHUNG_C26, KHUNG_CH2, KHUNG_CH4, KHUNG_HET_CH2, KHUNG_HET_CH4, KHUNG_S6, T21, T22, T23, T24, T25, T26, T41, T42, T43, T44, T45, giayThu,
} from './ch-b-hang';
import {DOAN_DO_PK, DOAN_DO_SAU, DOAN_DO_TRUOC, mayLichSuSau, mayLichSuTruoc, mayPhongKham} from './ch-b-may-quay';

const tang = (xs: number[]) => xs.every((x, i) => i === 0 || x >= xs[i - 1] - 1e-9);
const gan = (a: number, b: number, e = 1e-6) => Math.abs(a - b) <= e;

test('khung đầu/cuối của các đoạn trùng với ranh giới chương và s6', () => {
  assert.equal(KHUNG_CH2, Math.round(chuongs[2].start * FPS));
  assert.equal(KHUNG_CH4, Math.round(chuongs[4].start * FPS));
  assert.equal(KHUNG_S6, 2948);
  assert.ok(KHUNG_CH2 < KHUNG_S6 && KHUNG_S6 < KHUNG_C24 && KHUNG_C24 < KHUNG_C25 && KHUNG_C25 < KHUNG_C26 && KHUNG_C26 < KHUNG_HET_CH2);
  assert.equal(KHUNG_HET_CH4, Math.round(chuongs[5].start * FPS));
});

test('c2-1…c2-3: đầu và cuối đúng HOME, độ phóng 1 (khớp khung cuối Chương 1 và khung đầu s6)', () => {
  const a = mayLichSuTruoc(KHUNG_CH2 / FPS);
  assert.ok(gan(a.x, HOME.x) && gan(a.y, HOME.y) && gan(a.z, 1), `đầu (${a.x}, ${a.y}, ${a.z})`);
  const b = mayLichSuTruoc(KHUNG_S6 / FPS);
  assert.ok(gan(b.x, HOME.x) && gan(b.y, HOME.y) && gan(b.z, 1), `cuối (${b.x}, ${b.y}, ${b.z})`);
  // khung 2947 sát khung 2948: dịch dưới 1 px
  const c = mayLichSuTruoc((KHUNG_S6 - 1) / FPS);
  assert.ok(Math.hypot(c.x - HOME.x, c.y - HOME.y) < 2.5 && Math.abs(c.z - 1) < 0.01, `khung 2947 lệch (${c.x - HOME.x}, ${c.y - HOME.y}, ${c.z - 1})`);
});

test('c2-4: máy quay nối liền máy quay s8 (cùng vị trí, độ phóng) tại khung đầu', () => {
  const sau = mayLichSuSau(KHUNG_C24 / FPS);
  const truoc = mayBanGiay(giayThu(KHUNG_C24));
  assert.ok(Math.hypot(sau.x - truoc.x, sau.y - truoc.y) < 0.5, `lệch (${sau.x - truoc.x}, ${sau.y - truoc.y})`);
  assert.ok(Math.abs(sau.z / truoc.z - 1) < 0.001);
  // khung ngay trước (s8) và khung đầu của c2-4 cách nhau rất ít
  const t0 = mayBanGiay(giayThu(KHUNG_C24 - 1));
  assert.ok(Math.hypot(sau.x - t0.x, sau.y - t0.y) < 3 && Math.abs(sau.z / t0.z - 1) < 0.01);
});

test('mốc theo lời đọc tăng dần trong từng cảnh', () => {
  assert.ok(tang([T21.nam, T21.oskar, T21.joseph, T21.cat, T21.chuBi, T21.manhMoi, T21.tuyLienQuan, T21.benh]));
  assert.ok(tang([T22.truoc, T22.dieuTri, T22.kieng, T22.khatKhe]));
  assert.ok(tang([T23.taiLieu, T23.mucTieu, T23.khongPhai, T23.chua, T23.khoi, T23.giam, T23.keoDai, T23.nay]));
  assert.ok(tang([T24.insulin, T24.khongChua, T24.bien, T24.banAn, T24.thanh, T24.song, T24.het]));
  assert.ok(tang([T25.nam, T25.nobel, T25.banting, T25.macleod, T25.chia, T25.best, T25.collip]));
  assert.ok(tang([T26.va, T26.sangChe, T26.nhuong, T26.toronto, T26.gia, T26.mot, T26.la]));
  assert.ok(tang([T41.taiSao, T41.mat, T41.voi1, T41.tuMien, T41.chuaAi, T41.phongNgua]));
  assert.ok(tang([T42.voi2, T42.yeuTo, T42.nguyCo]));
  assert.ok(tang(T43.map((x) => x.chu)));
  assert.ok(tang(Object.values(T44)));
  assert.ok(tang(Object.values(T45)));
  assert.ok(DO_TRE_CAN > 0 && DO_TRE_CAN < 1);
});

test('c2-1…c2-3 / c2-4…c2-6 / c4: máy quay chuyển động hầu hết thời gian, không đứng yên liền 2 s', () => {
  for (const [ten, may, d] of [
    ['c2-1…c2-3', mayLichSuTruoc, DOAN_DO_TRUOC],
    ['c2-4…c2-6', mayLichSuSau, DOAN_DO_SAU],
    ['c4', mayPhongKham, DOAN_DO_PK],
  ] as const) {
    const r = doChuyenDong(may, d.tu, d.den, {cuaSo: 2});
    assert.ok(r.phanTram >= 0.85, `${ten}: chỉ ${(r.phanTram * 100).toFixed(1)}% khung chuyển động`);
    assert.ok(r.daiNhatDungYen < 2.5, `${ten}: đứng yên tới ${r.daiNhatDungYen.toFixed(2)} s`);
  }
});

test('phòng khám: không quá 2 nhãn chữ cùng lúc, mọi nhãn nằm trong Chương 4', () => {
  assert.ok(nhanToiDa(DANH_SACH_NHAN_PK) <= 2, `tới ${nhanToiDa(DANH_SACH_NHAN_PK)} nhãn`);
  for (const k of DANH_SACH_NHAN_PK) {
    assert.ok(k.tu >= KHUNG_CH4 / FPS - 1e-9 && k.den <= KHUNG_HET_CH4 / FPS + 1e-9 && k.den > k.tu, `nhãn [${k.tu}, ${k.den}]`);
  }
});
