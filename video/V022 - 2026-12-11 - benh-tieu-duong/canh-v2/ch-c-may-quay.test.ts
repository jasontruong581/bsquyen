/* Test mốc và máy quay của khe C: Chương 3 (c3-1…c3-8) và Chương 5 (c5-1…c5-7).
   Máy quay chuyển động ≥ 85% thời lượng, không đứng yên liền 2 s; nhãn nổi ≤ 2 cùng lúc; mốc tăng dần; máy quay liền mạch; số của Chương 5 khớp NGUON. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {doChuyenDong, nhanDongThoiToiDa} from '../../src/dai/the-gioi';
import {canh, chuongs} from './moc-day-du';
import {CHU_C} from './chu-c';
import {
  T3, KINH, T_NIEM, T_VAO_LINH, T_HOP, T_CHIA_MANG, T_LICH_C32, T_LICH_C35, camPho3, camBanDo, camHieuDung3, dangBanDo, hienHop, hienLich, sangNha, rietO,
} from './ch-c-trang-thai';
import {T5, T_NGUON, NHAN5, camPho5, kimDoi, kimHba, kimSau2, kimLon, quetGio8, quetGio2, X5, CAM5_HOME} from './ch-c-lab-may';

const tang = (xs: number[]) => xs.every((x, i) => i === 0 || x >= xs[i - 1] - 1e-9);
const gan = (a: number, b: number, e = 1e-6) => Math.abs(a - b) <= e;
const giay = (id: string) => canh.find((c) => c.id === id)!;

test('khe C: ranh giới Chương 3 và Chương 5 trùng với cảnh c3-1 / c3-8 và c5-1 / c5-7', () => {
  assert.equal(T3.dau, giay('c3-1').batDau);
  assert.equal(T3.het, giay('c3-8').hetCanh);
  assert.equal(T5.dau, giay('c5-1').batDau);
  assert.equal(T5.het, giay('c5-7').hetCanh);
  assert.ok(chuongs[3].start <= T3.dau + 1e-6 && chuongs[5].start <= T5.dau + 1e-6);
});

test('Chương 3: mốc theo lời tăng dần theo từng đoạn', () => {
  assert.ok(tang([T3.dau, T3.mienDich, T3.phaHuy, T3.beta, T3.c32, T3.khongCon, T3.c33, T3.khang, T3.c34, T3.tuyLamNhieu, T3.khongKip, T3.duongTang, T3.c35, T3.nhieuNam, T3.c36]));
  assert.ok(tang([T3.c36, T3.tieuNhieu, T3.khat, T3.met, T3.mo, T3.sut, T3.thuong, T3.c37, T3.banDo, T3.machNho, T3.mat, T3.than, T3.chan, T3.c38, T3.thaiKy, T3.nguyCo, T3.type2, T3.vaSau]));
  assert.ok(tang(T_NIEM), 'dán niêm phong lần lượt');
  assert.ok(tang(T_VAO_LINH), 'lính vào lần lượt');
  assert.ok(tang(T_CHIA_MANG.slice(0, 5)) && tang([T_HOP[0], T_HOP[1]]));
  assert.ok(T_LICH_C32[0] < T_LICH_C32[1] && T_LICH_C35[0] < T_LICH_C35[1]);
  assert.ok(KINH.x > 0);
});

test('Chương 3: các hàm trạng thái nằm trong 0..1', () => {
  for (let t = T3.dau; t <= T3.het; t += 0.1) {
    for (const v of [hienHop(t), hienLich(t), sangNha(t), rietO(t)]) assert.ok(v >= -1e-9 && v <= 1 + 1e-9, `t=${t} v=${v}`);
  }
});

test('Chương 3: bản đồ nối liền phố (khung đầu bản đồ phủ đúng cả khung: z = 1, tâm mảnh phố)', () => {
  const b = camBanDo(T3.banDo);
  assert.ok(gan(b.z, 1), `độ phóng bản đồ ${b.z}`);
  const truoc = camHieuDung3(T3.banDo - 1 / 30);
  const sau = camHieuDung3(T3.banDo);
  assert.ok(Math.abs(truoc.z / sau.z - 1) < 0.02, `độ phóng nhảy ${truoc.z} → ${sau.z}`);
  assert.ok(dangBanDo(T3.banDo) && !dangBanDo(T3.banDo - 0.01));
});

test('Chương 3: máy quay chuyển động ≥ 85% thời lượng, không đứng yên liền 2 s', () => {
  const r = doChuyenDong(camHieuDung3, T3.dau, T3.het);
  assert.ok(r.phanTram >= 0.85, `tỉ lệ chuyển động ${r.phanTram.toFixed(3)}`);
  assert.ok(r.daiNhatDungYen < 2, `đứng yên dài nhất ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 3: nhãn nổi tối đa 2 cùng lúc', () => {
  const khoang = [
    {tu: T3.mienDich, den: T3.phaHuy + 0.1},
    {tu: T3.beta - 0.1, den: T3.beta + 2.6},
    {tu: T3.khang - 0.1, den: T3.c34 - 0.1},
    {tu: T3.machNho - 0.2, den: T3.machNho + 2.8},
  ];
  assert.ok(nhanDongThoiToiDa(khoang) <= 2);
});

test('Chương 3: máy quay phố liền mạch (không nhảy giữa hai khung liên tiếp)', () => {
  let tr = camPho3(T3.dau);
  for (let t = T3.dau + 1 / 30; t < T3.banDo; t += 1 / 30) {
    const c = camPho3(t);
    assert.ok(Math.hypot(c.x - tr.x, c.y - tr.y) < 90 && Math.abs(c.z / tr.z - 1) < 0.05, `nhảy tại ${t.toFixed(2)}`);
    tr = c;
  }
});

test('Chương 5: mốc theo lời tăng dần', () => {
  assert.ok(tang([T5.dau, T5.ada, T5.ba, T5.c52, T5.doi, T5.gio8, T5.so126, T5.c53, T5.hba1c, T5.so65, T5.c54, T5.sau2, T5.g75, T5.so200, T5.c55, T5.hai, T5.batThuong, T5.c56]));
  assert.ok(tang([T5.c56, T5.vungGiua, T5.hba1c2, T5.so57, T5.so64, T5.tien, T5.day, T5.thay, T5.cham, T5.c57, T5.tuoi35, T5.moi3, T5.thuaCan, T5.goc, T5.bmi, T5.som, T5.het]));
  assert.ok(T_NGUON.den > T5.so200 && T_NGUON.tu < T5.ada + 0.2);
});

test('Chương 5: kim đồng hồ ở đúng vùng khi số được đọc (đỏ cho ngưỡng, vàng cho tiền tiểu đường)', () => {
  assert.ok(kimDoi(T5.so126 + 1.2) >= 0.7 && kimDoi(T5.so126 - 0.5) < 0.4, 'đói');
  assert.ok(kimHba(T5.so65 + 1.4) >= 0.7 && kimHba(T5.so65 - 0.5) < 0.4, 'HbA1c');
  assert.ok(kimSau2(T5.so200 + 1.2) >= 0.7 && kimSau2(T5.so200 - 0.5) < 0.4, 'sau 2 giờ');
  assert.ok(kimLon(T5.tien) >= 0.4 && kimLon(T5.tien) < 0.7, `kim lớn ${kimLon(T5.tien)} phải ở vùng vàng`);
  assert.ok(kimLon(T5.day + 1) >= 0.4 && kimLon(T5.day + 1) < 0.7 && kimLon(T5.c57) >= 0.4 && kimLon(T5.c57) < 0.7);
  assert.ok(kimLon(T5.hba1c2 - 0.5) < 0.4, 'trước khi nói "5,7" kim còn ở vùng xanh');
  assert.ok(gan(quetGio8(T5.gio8 + 3), 1) && gan(quetGio2(T5.sau2 + 2), 1) && quetGio8(T5.gio8 - 1) === 0);
});

test('Chương 5: máy quay chuyển động ≥ 85% thời lượng, không đứng yên liền 2 s', () => {
  const r = doChuyenDong(camPho5, T5.dau, T5.het);
  assert.ok(r.phanTram >= 0.85, `tỉ lệ chuyển động ${r.phanTram.toFixed(3)}`);
  assert.ok(r.daiNhatDungYen < 2, `đứng yên dài nhất ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 5: nhãn nổi tối đa 2 cùng lúc; vật chính nằm trong khung ở mốc quan trọng', () => {
  assert.ok(nhanDongThoiToiDa(NHAN5) <= 2);
  const trong = (t: number, x: number, rong = 760) => Math.abs(camPho5(t).x - x) <= rong / camPho5(t).z;
  assert.ok(trong(T5.so126, X5.tram1 + 170, 500), 'đồng hồ trạm 1');
  assert.ok(trong(T5.so65, X5.tram2 + 170, 500), 'đồng hồ trạm 2');
  assert.ok(trong(T5.so200, X5.tram3 + 170, 500), 'đồng hồ trạm 3');
  assert.ok(trong(T5.hai, X5.bang, 500), 'giá ống mẫu');
  assert.ok(trong(T5.tien, X5.dongHo, 720), 'đồng hồ lớn (nằm lệch trái để chừa chỗ cho nhãn bên phải)');
  assert.ok(trong(T5.thay, X5.nga + 300, 600), 'ngã rẽ');
  assert.ok(trong(T5.tuoi35, X5.bien35, 400) && trong(T5.moi3, X5.lich, 500) && trong(T5.thuaCan, X5.can, 500) && trong(T5.goc, X5.goc, 500));
  assert.ok(CAM5_HOME.x === 960);
});

test('Chương 5: số và chữ trên hình nằm trong NGUON.md (chữ số)', () => {
  const nguon = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'NGUON.md'), 'utf8');
  const chuoiSo = Object.values(CHU_C).flatMap((s) => s.match(/\d+(?:,\d+)?/g) ?? []);
  assert.ok(chuoiSo.length >= 8);
  for (const so of chuoiSo) assert.ok(nguon.includes(so), `NGUON.md không có số "${so}"`);
  assert.ok(CHU_C.nguonAda.includes('ADA'));
});


