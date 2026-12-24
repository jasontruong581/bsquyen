import {test} from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {locLoi, tachLoi} from './kiem-kieu.mjs';

const GOC = path.resolve('/repo/video');
const THIEU = "V001 - 2026-11-25 - hp-va-da-day/canh/timeline.ts(1,18): error TS2307: Cannot find module '../../public/hp-va-da-day/timeline.json' or its corresponding type declarations.";
const LOI_THAT = "src/a.ts(3,5): error TS2322: Type 'string' is not assignable to type 'number'.";

test('tách lỗi kèm dòng thụt lề đi theo', () => {
  const loi = tachLoi(`${LOI_THAT}\n  chi tiết thêm\n${THIEU}\n`);
  assert.equal(loi.length, 2);
  assert.deepEqual(loi[0].dong, [LOI_THAT, '  chi tiết thêm']);
  assert.equal(loi[1].ma, 'TS2307');
});

test('bỏ qua lỗi thiếu timeline.json khi file thật sự không có', () => {
  const {bao, boQua} = locLoi(THIEU, GOC, () => false);
  assert.equal(boQua.length, 1);
  assert.equal(bao.length, 0);
});

test('vẫn báo nếu timeline.json có mà tsc vẫn không tìm thấy', () => {
  const {bao} = locLoi(THIEU, GOC, () => true);
  assert.equal(bao.length, 1);
});

test('lỗi khác (kể cả TS2307 với module khác) vẫn bị báo', () => {
  const khac = "src/b.ts(1,1): error TS2307: Cannot find module './khong-co' or its corresponding type declarations.";
  const {bao, boQua} = locLoi(`${LOI_THAT}\n${khac}\n${THIEU}`, GOC, () => false);
  assert.equal(boQua.length, 1);
  assert.deepEqual(bao.map((l) => l.ma), ['TS2322', 'TS2307']);
});
