/* Test máy quay, mốc và nhãn của khe B V024 (Chương 2 bàn giấy, Chương 4 quảng trường Phố gan buổi sáng): khung đầu Chương 2 đúng HOME, khoá tăng ngặt, máy luôn chuyển động,
   nhãn chữ không quá 2 cùng lúc, mọi vật chính nằm trong khung lúc hiện, cầu nối 4→5 dừng tới hết lời rồi đẩy xuyên ô cửa. Cần timeline giọng (public/gan-nhiem-mo, không đưa vào git): thiếu thì bỏ qua. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {doChuyenDong, nhanDongThoiToiDa, toScreen} from '../../src/dai/the-gioi';

const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'gan-nhiem-mo', 'timeline.json')) && 'thiếu timeline giọng V024';
const tang = (xs: number[]) => xs.every((x, i) => i === 0 || x > xs[i - 1]);

test('máy quay Chương 2: khoá tăng ngặt, khung đầu đúng HOME độ phóng 1, chuyển động ≥ 85%', {skip}, async () => {
  const {KHOA_LICH_SU, mayLichSu, DOAN_DO_B2} = await import('./ch-b-may-quay');
  const {HOME_BAN} = await import('./ch-b-hang');
  assert.ok(tang(KHOA_LICH_SU.map((k) => k[0])), 'khoá Chương 2 không tăng');
  const c0 = mayLichSu(DOAN_DO_B2.tu);
  assert.ok(Math.abs(c0.x - HOME_BAN.x) < 1 && Math.abs(c0.y - HOME_BAN.y) < 1 && Math.abs(c0.z - 1) < 1e-6);
  const r = doChuyenDong(mayLichSu, DOAN_DO_B2.tu, DOAN_DO_B2.den, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% thời gian có chuyển động`);
});

test('máy quay Chương 4: khoá tăng ngặt, dừng tới hết lời c4-8, rồi đẩy xuyên ô cửa tới độ phóng 6,5', {skip}, async () => {
  const {KHOA_QUANG_TRUONG, mayQuangTruong, DOAN_DO_B4} = await import('./ch-b-may-quay');
  const {O_CUA, T_XUYEN, T_HET_LOI_C48} = await import('./ch-b-hang');
  assert.ok(tang(KHOA_QUANG_TRUONG.map((k) => k[0])), 'khoá Chương 4 không tăng');
  assert.ok(T_XUYEN.tu >= T_HET_LOI_C48, 'đẩy xuyên cửa phải bắt đầu sau câu cuối');
  const cuoi = mayQuangTruong(DOAN_DO_B4.den - 1 / 30);
  assert.ok(Math.abs(cuoi.x - O_CUA.x) < 1 && Math.abs(cuoi.y - O_CUA.y) < 1 && Math.abs(cuoi.z - 6.5) < 0.05, `cuối chương máy ở (${cuoi.x}, ${cuoi.y}, ${cuoi.z})`);
  const r = doChuyenDong(mayQuangTruong, DOAN_DO_B4.tu, T_XUYEN.den, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% thời gian có chuyển động`);
});

test('nhãn chữ: không quá hai nhãn cùng lúc ở cả hai chương, mỗi khoảng hợp lệ', {skip}, async () => {
  const {DANH_SACH_NHAN_B2, DANH_SACH_NHAN_B4} = await import('./ch-b-hang');
  for (const k of [...DANH_SACH_NHAN_B2, ...DANH_SACH_NHAN_B4]) assert.ok(k.den > k.tu, 'khoảng nhãn có den <= tu');
  assert.ok(nhanDongThoiToiDa(DANH_SACH_NHAN_B2) <= 2, 'Chương 2 quá hai nhãn cùng lúc');
  assert.ok(nhanDongThoiToiDa(DANH_SACH_NHAN_B4) <= 2, 'Chương 4 quá hai nhãn cùng lúc');
});

test('mốc Chương 2 và 4 tăng theo lời đọc', {skip}, async () => {
  const h = await import('./ch-b-hang');
  assert.ok(tang([h.T21.nam, h.T21.mayo, h.T21.ludwig, h.T21.haiMuoi, h.T21.gionghet, h.T21.kinh]));
  assert.ok(tang([h.T23.datTen, h.T23.viem, h.T23.nash]));
  assert.ok(tang([h.T26.thang, h.T26.hoaKy, h.T26.chauAu, h.T26.myLatinh]));
  assert.ok(tang([h.T42.thua, h.T42.kham, h.T42.mo, h.T42.huyetAp]));
  assert.ok(tang(h.T_DEN), 'năm ô đèn phải sáng theo thứ tự lời');
  assert.ok(tang([h.T47.ruou, h.T47.gan, h.T47.metald, h.T47.benhGan, h.T47.caHai]));
});

test('vật chính Chương 2 nằm trong khung lúc hiện', {skip}, async () => {
  const {mayLichSu} = await import('./ch-b-may-quay');
  const h = await import('./ch-b-hang');
  const trong = (t: number, x: number, y: number, ten: string) => {
    const p = toScreen({x, y}, mayLichSu(t), 1, h.HOME_BAN);
    assert.ok(p.x > 60 && p.x < 1860 && p.y > 60 && p.y < 1020, `${ten}: (${p.x.toFixed(0)}, ${p.y.toFixed(0)}) ngoài khung`);
  };
  trong(h.T21.nam + 0.5, h.LICH_1980.x, h.LICH_1980.y, 'lịch 1980');
  trong(h.T21.mayo + 0.5, h.TO_MAYO.x, h.TO_MAYO.y, 'tờ Mayo Clinic');
  trong(h.T21.haiMuoi + 0.5, h.LAM_KINH.x, h.LAM_KINH.y, 'hai hàng lam kính');
  trong(h.T21.kinh + 0.5, h.THI_TRUONG.x, h.THI_TRUONG.y, 'vòng thị trường');
  trong(h.T23.nash + 0.5, h.HOP_NASH.x, h.HOP_NASH.y - h.HOP_NASH.h * 0.46, 'nhãn NASH');
  trong(h.T24.nafld + 0.5, h.HOP_NAFLD.x, h.HOP_NAFLD.y - 0.4 * h.HOP_NAFLD.h, 'hộp lớn NAFLD');
  trong(h.T25.honMotNua + 0.5, h.PHIEU.x, h.PHIEU.y, 'phiếu khảo sát');
  trong(h.T26.hoaKy + 0.5, h.CON_DAU[0].x, h.CON_DAU[0].y, 'con dấu một');
  trong(h.T26.myLatinh + 0.5, h.CON_DAU[2].x, h.CON_DAU[2].y, 'con dấu ba');
  trong(h.T27.masld + 0.5, h.HOP_NAFLD2.x, h.HOP_NAFLD2.y - 0.4 * h.HOP_NAFLD2.h, 'nhãn MASLD');
  trong(h.T27.p98 + 0.5, h.DAU_98.x, h.DAU_98.y, 'con dấu 98%');
});

test('vật chính Chương 4 nằm trong khung lúc hiện', {skip}, async () => {
  const {mayQuangTruong} = await import('./ch-b-may-quay');
  const h = await import('./ch-b-hang');
  const trong = (t: number, x: number, y: number, ten: string) => {
    const p = toScreen({x, y}, mayQuangTruong(t), 1, h.HOME_QT);
    assert.ok(p.x > 60 && p.x < 1860 && p.y > 60 && p.y < 1020, `${ten}: (${p.x.toFixed(0)}, ${p.y.toFixed(0)}) ngoài khung`);
  };
  h.BIEN_X.forEach((bx, i) => trong([h.T42.thua, h.T42.kham, h.T42.mo, h.T42.huyetAp][i] + 0.6, bx, h.MAT_DAT - 330, `biển ${i + 1}`));
  trong(h.T43.hoiChung + 0.5, h.KHUNG_HC.x, h.KHUNG_HC.y, 'khung hội chứng');
  h.T_DEN.forEach((tt, i) => trong(tt + 0.5, h.O_DEN_X[i], h.O_DEN_Y, `ô đèn ${i + 1}`));
  trong(h.T45.soGen + 0.5, h.XOAN.x, h.XOAN.y, 'chuỗi xoắn');
  trong(h.T47.gan + 0.5, h.THANG.x, h.THANG.y, 'thang trượt');
  trong(h.T47.benhGan + 0.5, h.THANG.x + h.THANG.w / 3, h.THANG.y, 'nấc bệnh gan do rượu');
  trong(h.T48.khongPhai + 0.5, h.O_CUA.x, h.O_CUA.y, 'ô cửa nhà ở');
});

test('hàng hạt đậu c4-6: cả bảy hạt nằm trong khung khi cảnh bắt đầu và khi cảnh gần hết', {skip}, async () => {
  const {mayQuangTruong} = await import('./ch-b-may-quay');
  const h = await import('./ch-b-hang');
  const {canh} = await import('./moc-day-du');
  const c = canh.find((x) => x.id === 'c4-6');
  assert.ok(c);
  for (const t of [c.batDau + 0.3, c.ketThuc - 0.3]) {
    for (let i = 0; i < h.HANG_HAT.n; i++) {
      const x = h.HANG_HAT.x0 + i * h.HANG_HAT.khoang + h.HANG_HAT.v * (t - c.batDau);
      const p = toScreen({x, y: h.MAT_DAT - 150}, mayQuangTruong(t), 1, h.HOME_QT);
      assert.ok(p.x > 40 && p.x < 1880, `hạt ${i} ở màn hình x = ${p.x.toFixed(0)} lúc ${t.toFixed(1)} s`);
    }
  }
});
