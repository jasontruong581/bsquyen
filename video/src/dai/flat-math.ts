/* Chép từ videogeneralknowledge/src/flat/flat-math.ts, chỉ giữ popScale (chart-math cần). */
const POP_OMEGA = 14;
const POP_ZETA = 0.63;

/**
 * Nảy vào: cỡ 0 → vọt ≈ 1,08 → 1 (lò xo giảm chấn ζ = 0,63, ω = 14 rad/s: đỉnh ở ≈ 0,29 s, ổn định ≈ 0,45 s) cho tuổi `age` (giây kể từ lúc hiện).
 * Trước lúc hiện (age ≤ 0) là 0. Dùng cho vật mới vào khung (không dùng mờ dần cho vật chính).
 */
export const popScale = (age: number): number => {
  if (age <= 0) return 0;
  const wd = POP_OMEGA * Math.sqrt(1 - POP_ZETA * POP_ZETA);
  const e = Math.exp(-POP_ZETA * POP_OMEGA * age);
  return 1 - e * (Math.cos(wd * age) + ((POP_ZETA * POP_OMEGA) / wd) * Math.sin(wd * age));
};
