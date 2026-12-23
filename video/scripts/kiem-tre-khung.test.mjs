import assert from 'node:assert/strict';
import {test} from 'node:test';
import {timKhungTre} from './kiem-tre-khung.mjs';

test('đếm khung khớp khung Remotion liền trước hơn khung cùng số', () => {
  assert.deepEqual(timKhungTre([0.99, 0.7, 0.99], [undefined, 0.99, 0.8]), [1]);
});

test('cảnh đứng yên chênh trong mức nhiễu nén thì không tính', () => {
  assert.deepEqual(timKhungTre([0.99, 0.98], [undefined, 0.982]), []);
});
