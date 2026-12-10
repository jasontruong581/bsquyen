import {applyEase, clamp01, lerp} from './util';

/** Tính toán thuần cho ảnh có chú thích (`AnhLichSu`): mờ vào/ra, Ken Burns, cắt phủ khung. Chép từ videogeneralknowledge/src/overlays/photo-card-math.ts
 * (bỏ độ nghiêng ảnh in). Mọi hàm chỉ phụ thuộc giây hoặc tiến độ nên render lặp lại được. */

/** Điểm nhìn trên ảnh: `zoom` ≥ 1 (1 = vừa phủ khung), `fx`, `fy` là tâm nhìn theo tỉ lệ (0..1) của ảnh. */
export type View = {zoom: number; fx: number; fy: number};
export type KenBurns = {from: View; to: View};

/** Độ trong suốt 0..1 của một lớp hiện từ `from` tới `to` giây, mờ vào `fadeIn` giây và mờ ra `fadeOut` giây (hai đầu cùng nằm trong [from, to]). */
export const envelope = (t: number, from: number, to: number, fadeIn = 0.5, fadeOut = 0.5): number => {
  if (t <= from || t >= to) return 0;
  const a = fadeIn > 0 ? clamp01((t - from) / fadeIn) : 1;
  const b = fadeOut > 0 ? clamp01((to - t) / fadeOut) : 1;
  return Math.min(a, b);
};

/** Tiến độ 0..1 của một đoạn chuyển động bắt đầu `from`, kéo dài `dur` giây (kẹp ở hai đầu). */
export const progressAt = (t: number, from: number, dur: number): number => clamp01((t - from) / Math.max(1e-9, dur));

/** Điểm nhìn Ken Burns ở tiến độ p: nội suy từ `from` tới `to` với easing vào/ra mượt. */
export const kenBurnsAt = (kb: KenBurns, p: number): View => {
  const e = applyEase('inOut', p);
  return {zoom: lerp(kb.from.zoom, kb.to.zoom, e), fx: lerp(kb.from.fx, kb.to.fx, e), fy: lerp(kb.from.fy, kb.to.fy, e)};
};

/**
 * Vị trí và cỡ hiển thị (px) của ảnh trong khung `frame`: ảnh phủ kín khung (cover) nhân với `zoom`, tâm nhìn (fx, fy) về giữa khung
 * nhưng bị kẹp để mép ảnh không bao giờ lộ ra khỏi khung.
 */
export const imagePlacement = (img: {w: number; h: number}, frame: {w: number; h: number}, view: View) => {
  const cover = Math.max(frame.w / img.w, frame.h / img.h);
  const s = cover * Math.max(1, view.zoom);
  const width = img.w * s;
  const height = img.h * s;
  const left = Math.min(0, Math.max(frame.w - width, frame.w / 2 - view.fx * width));
  const top = Math.min(0, Math.max(frame.h - height, frame.h / 2 - view.fy * height));
  return {width, height, left, top, scale: s};
};

/** Trượt vào từ bên trái cho nhãn: độ lệch ngang (px, ≤ 0) theo tiến độ vào 0..1. */
export const slideOffset = (p: number, distance = 160): number => -distance * (1 - applyEase('out', p)) + 0; // "+ 0" để ra 0 chứ không phải -0
