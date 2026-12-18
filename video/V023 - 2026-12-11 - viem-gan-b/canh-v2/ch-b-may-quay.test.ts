/* Test máy quay và nhãn của khe B (Chương 2 bàn giấy, Chương 4 ngã tư và bếp nhà). Cần timeline giọng (public/viem-gan-b, không đưa vào git): thiếu thì bỏ qua. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {doChuyenDong, nhanDongThoiToiDa, toScreen} from '../../src/dai/the-gioi';

const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'viem-gan-b', 'timeline.json')) && 'thiếu timeline giọng V023';

test('máy quay Chương 2: khoá tăng ngặt, khung đầu đúng HOME độ phóng 1, luôn chuyển động ≥ 85%', {skip}, async () => {
  const {KHOA_LICH_SU, mayLichSu, DOAN_DO_B2} = await import('./ch-b-may-quay');
  const {HOME_BAN} = await import('./ch-b-hang');
  for (let i = 1; i < KHOA_LICH_SU.length; i++) assert.ok(KHOA_LICH_SU[i][0] > KHOA_LICH_SU[i - 1][0], `khoá ${i} không tăng`);
  const c0 = mayLichSu(DOAN_DO_B2.tu);
  assert.ok(Math.abs(c0.x - HOME_BAN.x) < 1 && Math.abs(c0.y - HOME_BAN.y) < 1 && Math.abs(c0.z - 1) < 1e-6);
  const r = doChuyenDong(mayLichSu, DOAN_DO_B2.tu, DOAN_DO_B2.den, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% thời gian có chuyển động`);
});

test('máy quay Chương 4: khoá tăng ngặt, cuối chương dừng ở ô cửa với độ phóng 6,5', {skip}, async () => {
  const {KHOA_NGA_TU, mayNgaTu, DOAN_DO_B4, T_XUYEN} = await import('./ch-b-may-quay');
  const {O_CUA} = await import('./ch-b-hang');
  for (let i = 1; i < KHOA_NGA_TU.length; i++) assert.ok(KHOA_NGA_TU[i][0] > KHOA_NGA_TU[i - 1][0], `khoá ${i} không tăng`);
  const cuoi = mayNgaTu(DOAN_DO_B4.den - 1 / 30);
  assert.ok(Math.abs(cuoi.x - O_CUA.x) < 1 && Math.abs(cuoi.y - O_CUA.y) < 1 && Math.abs(cuoi.z - 6.5) < 0.05);
  const r = doChuyenDong(mayNgaTu, DOAN_DO_B4.tu, T_XUYEN.den, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `chỉ ${(r.phanTram * 100).toFixed(1)}% thời gian có chuyển động`);
});

test('nhãn chữ: không quá hai nhãn cùng lúc ở cả hai chương', {skip}, async () => {
  const {DANH_SACH_NHAN_B2, DANH_SACH_NHAN_B4} = await import('./ch-b-hang');
  assert.ok(nhanDongThoiToiDa(DANH_SACH_NHAN_B2) <= 2);
  assert.ok(nhanDongThoiToiDa(DANH_SACH_NHAN_B4) <= 2);
});

test('biểu tượng và nhãn Chương 4 nằm trong khung lúc hiện', {skip}, async () => {
  const {mayNgaTu} = await import('./ch-b-may-quay');
  const h = await import('./ch-b-hang');
  const HOME = h.HOME_NT;
  const trong = (t: number, x: number, y: number, ten: string) => {
    const p = toScreen({x, y}, mayNgaTu(t), 1, HOME);
    assert.ok(p.x > 60 && p.x < 1860 && p.y > 60 && p.y < 1020, `${ten}: (${p.x.toFixed(0)}, ${p.y.toFixed(0)}) ngoài khung`);
  };
  trong(h.T42.mot + 0.5, h.BIEN_X[0], h.MAT_DAT - 380, 'biển một');
  trong(h.T42.hai + 0.5, h.BIEN_X[1], h.MAT_DAT - 380, 'biển hai');
  trong(h.T43.kim + 0.5, h.BIEN_X[2], h.MAT_DAT - 380, 'biển ba');
  trong(h.T43.dao + 0.5, h.BIEN_X[3], h.MAT_DAT - 380, 'biển bốn');
  h.T_ICON.forEach((tt, i) => trong(tt + 0.4, h.ICON_X[i], h.DUONG_XANH.y - 300, `biển không lây ${i + 1}`));
  trong(h.T47.khongPhai + 0.5, h.O_CUA.x, h.O_CUA.y, 'ô cửa sổ');
});

test('khoảng nhãn Chương 2 và 4 hợp lệ (tu < den) và nhãn năm bám đúng chữ khoá', {skip}, async () => {
  const h = await import('./ch-b-hang');
  for (const k of [...h.DANH_SACH_NHAN_B2, ...h.DANH_SACH_NHAN_B4]) assert.ok(k.den > k.tu);
  assert.ok(h.T21.nam < h.T21.blumberg && h.T24.n1976 < h.T24.nobel && h.T26.n1981 < h.T26.n1986);
});
