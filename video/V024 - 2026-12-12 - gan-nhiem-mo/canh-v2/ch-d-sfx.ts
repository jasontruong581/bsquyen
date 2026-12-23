/* SFX riêng của khe D (Chương 5, 6), giây TUYỆT ĐỐI trong video; id âm ở public/sfx (src/common/mix.tsx).
   Thời điểm giữ đúng bản tiếng đã duyệt (12/12/2026): khi làm lại hình, mốc SFX được chốt thành số, hình mới hiện vật đúng các mốc này (ghi chú: cảnh và giây kể từ đầu lời cảnh).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im và SFX vui trong cảnh mềm (c5-7, c6-6). SFX vui (chime) chỉ ở c6-10.
   Bảng chung đã có: window-open ở ranh 4→5. */
import type {Sfx} from '../../src/common/mix';

export const SFX_D: Sfx[] = [
  {t: 250.436, src: 'tick-soft-01', v: 0.5}, // c5-1 +3.25 s
  {t: 251.308, src: 'snap-fit-01', v: 0.5}, // c5-1 +4.12 s
  {t: 254.136, src: 'tick-soft-01', v: 0.5}, // c5-2 +1.63 s
  {t: 256.408, src: 'tick-soft-01', v: 0.5}, // c5-2 +3.90 s
  {t: 259.7, src: 'tick-soft-01', v: 0.5}, // c5-3 +1.56 s
  {t: 263.002, src: 'tick-soft-01', v: 0.5}, // c5-3 +4.86 s
  {t: 269.642, src: 'snap-fit-01', v: 0.5}, // c5-4 +4.88 s
  {t: 272.07, src: 'snap-fit-01', v: 0.55}, // c5-4 +7.31 s
  {t: 274.3, src: 'tick-soft-01', v: 0.5}, // c5-5 +0.63 s
  {t: 275.614, src: 'snap-fit-01', v: 0.5}, // c5-5 +1.94 s
  {t: 276.039, src: 'tick-soft-01', v: 0.5}, // c5-5 +2.37 s
  {t: 284.412, src: 'tick-soft-01', v: 0.5}, // c5-6 +4.15 s
  {t: 285.752, src: 'tick-soft-01', v: 0.5}, // c5-6 +5.49 s
  {t: 288.3, src: 'tick-soft-01', v: 0.5}, // c5-7 +0.10 s
  {t: 300.971, src: 'snap-fit-01', v: 0.55}, // c5-8 +4.73 s
  {t: 307.767, src: 'tick-soft-01', v: 0.5}, // c6-1 +2.50 s
  {t: 308.4, src: 'tick-soft-01', v: 0.5}, // c6-1 +3.13 s
  {t: 309, src: 'tick-soft-01', v: 0.5}, // c6-1 +3.73 s
  {t: 312.29, src: 'snap-fit-01', v: 0.5}, // c6-2 +2.56 s
  {t: 313.143, src: 'tick-soft-01', v: 0.5}, // c6-2 +3.41 s
  {t: 314.85, src: 'thump-soft-01', v: 0.5}, // c6-2 +5.12 s
  {t: 315.94, src: 'snap-fit-01', v: 0.5}, // c6-2 +6.21 s
  {t: 317.933, src: 'thump-soft-01', v: 0.5}, // c6-2 +8.20 s
  {t: 319.82, src: 'tick-soft-01', v: 0.5}, // c6-3 +0.83 s
  {t: 320.82, src: 'tick-soft-01', v: 0.5}, // c6-3 +1.83 s
  {t: 321.82, src: 'tick-soft-01', v: 0.5}, // c6-3 +2.83 s
  {t: 327.05, src: 'snap-fit-01', v: 0.5}, // c6-4 +2.50 s
  {t: 327.65, src: 'tick-soft-01', v: 0.5}, // c6-4 +3.10 s
  {t: 328.17, src: 'thump-soft-01', v: 0.5}, // c6-4 +3.62 s
  {t: 329.762, src: 'thump-soft-01', v: 0.5}, // c6-4 +5.21 s
  {t: 331.38, src: 'thump-soft-01', v: 0.5}, // c6-5 +0.30 s
  {t: 332.887, src: 'tick-soft-01', v: 0.5}, // c6-5 +1.81 s
  {t: 337.209, src: 'tick-soft-01', v: 0.5}, // c6-5 +6.13 s
  {t: 341.948, src: 'tick-soft-01', v: 0.5}, // c6-6 +2.68 s
  {t: 347.33, src: 'snap-fit-01', v: 0.5}, // c6-7 +0.30 s
  {t: 352.455, src: 'tick-soft-01', v: 0.5}, // c6-7 +5.43 s
  {t: 357.365, src: 'tick-soft-01', v: 0.5}, // c6-8 +0.73 s
  {t: 358.09, src: 'tick-soft-01', v: 0.5}, // c6-8 +1.45 s
  {t: 358.636, src: 'tick-soft-01', v: 0.5}, // c6-8 +2.00 s
  {t: 360.274, src: 'snap-fit-01', v: 0.5}, // c6-8 +3.63 s
  {t: 361.783, src: 'tick-soft-01', v: 0.5}, // c6-8 +5.14 s
  {t: 363.99, src: 'snap-fit-01', v: 0.5}, // c6-9 +1.51 s
  {t: 368.82, src: 'snap-fit-01', v: 0.5}, // c6-9 +6.34 s
  {t: 373.13, src: 'tick-soft-01', v: 0.5}, // c6-9 +10.65 s
  {t: 373.787, src: 'tick-soft-01', v: 0.5}, // c6-9 +11.31 s
  {t: 374.662, src: 'tick-soft-01', v: 0.5}, // c6-9 +12.18 s
  {t: 376.48, src: 'tick-soft-01', v: 0.5}, // c6-10 +1.05 s
  {t: 381.546, src: 'snap-fit-01', v: 0.5}, // c6-10 +6.12 s
  {t: 382.096, src: 'tick-soft-01', v: 0.5}, // c6-10 +6.67 s
  {t: 382.596, src: 'chime-soft-01', v: 0.55}, // c6-10 +7.17 s
];
