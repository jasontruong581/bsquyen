import test from 'node:test';
import assert from 'node:assert/strict';
import {envelope, imagePlacement, kenBurnsAt, progressAt, slideOffset} from './photo-card-math';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test('envelope: 0 ngoài [from, to], mờ vào/ra, 1 ở giữa', () => {
  assert.equal(envelope(0.9, 1, 5), 0);
  assert.equal(envelope(5.1, 1, 5), 0);
  near(envelope(1.25, 1, 5, 0.5, 0.5), 0.5);
  near(envelope(4.75, 1, 5, 0.5, 0.5), 0.5);
  assert.equal(envelope(3, 1, 5, 0.5, 0.5), 1);
  assert.equal(envelope(1.0001, 1, 5, 0, 0), 1);
});

test('progressAt: kẹp 0..1', () => {
  assert.equal(progressAt(0, 1, 2), 0);
  assert.equal(progressAt(2, 1, 2), 0.5);
  assert.equal(progressAt(9, 1, 2), 1);
});

test('kenBurnsAt: đầu và cuối đúng điểm nhìn, giữa nằm giữa', () => {
  const kb = {from: {zoom: 1, fx: 0.5, fy: 0.5}, to: {zoom: 1.3, fx: 0.6, fy: 0.4}};
  assert.deepEqual(kenBurnsAt(kb, 0), kb.from);
  assert.deepEqual(kenBurnsAt(kb, 1), kb.to);
  const m = kenBurnsAt(kb, 0.5);
  near(m.zoom, 1.15);
  near(m.fx, 0.55);
});

test('imagePlacement: phủ kín khung và mép ảnh không lộ ra', () => {
  const frame = {w: 800, h: 600};
  for (const img of [{w: 1000, h: 1000}, {w: 4000, h: 1000}, {w: 500, h: 900}]) {
    for (const view of [{zoom: 1, fx: 0.5, fy: 0.5}, {zoom: 1.5, fx: 0, fy: 0}, {zoom: 2, fx: 1, fy: 1}, {zoom: 1.2, fx: 0.3, fy: 0.8}]) {
      const p = imagePlacement(img, frame, view);
      assert.ok(p.width >= frame.w - 1e-9 && p.height >= frame.h - 1e-9);
      assert.ok(p.left <= 1e-9 && p.left + p.width >= frame.w - 1e-9, 'ngang');
      assert.ok(p.top <= 1e-9 && p.top + p.height >= frame.h - 1e-9, 'dọc');
    }
  }
  const p = imagePlacement({w: 1000, h: 1000}, frame, {zoom: 1, fx: 0.5, fy: 0.5});
  near(p.scale, 0.8);
  near(p.width, 800);
});

test('slideOffset: từ -distance về 0', () => {
  assert.equal(slideOffset(0, 160), -160);
  assert.equal(slideOffset(1, 160), 0);
  assert.ok(slideOffset(0.5, 160) > -160 && slideOffset(0.5, 160) < 0);
});
