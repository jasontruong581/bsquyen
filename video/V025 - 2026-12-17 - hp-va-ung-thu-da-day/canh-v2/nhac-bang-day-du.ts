/* Bảng nhạc theo chương, vùng NGHIÊM (im SFX, nhạc hạ) và bảng SFX của V025. Thuần (không React) để có test; nhac-sfx-day-du.tsx dùng lại để phát.
   Nhạc: chỉ bài CC BY 4.0 (Kevin MacLeod) và CC0 có file trong repo (docs/video-nhac-sfx.md). Bài chính mở đầu là "Late Night Radio",
   khác bài mở đầu của V023 (đăng liền trước: "Soaring"). Caption trong post.json ghi công đủ các bài CC BY đang dùng.
   Mức dB chỉnh thêm theo cách V023 bù các bài nhỏ; nghe lại ở máy nhà sau khi có giọng thật (npm run check:video đo LUFS cả bài). */
import type {Sfx} from '../../src/common/mix';
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {SFX_A} from './ch-a-sfx';
import {SFX_B} from './ch-b-sfx';
import {SFX_C} from './ch-c-sfx';
import {SFX_D} from './ch-d-sfx';
import {canh, chuongs, timelineDayDu} from './moc-day-du';

export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'late-night-radio', dB: 2}, // đêm nhẹ, 72 BPM: mở đầu và giới thiệu HP
  {chuong: 1, bai: 'late-night-radio', dB: 2}, // cùng bài, chạy liền
  {chuong: 2, bai: 'mystery-bazaar', dB: 3.5}, // bí ẩn nhẹ cho câu chuyện khám phá
  {chuong: 3, bai: 'scp-x6x-hopes', dB: 1.5}, // piano và cello tối nhẹ: cơ chế gây hại, tiền ung thư
  {chuong: 4, bai: 'clear-air'}, // ấm, nhẹ nhàng: lây truyền và thói quen
  {chuong: 5, bai: 'clear-air'}, // cùng bài, chạy liền: xét nghiệm
  {chuong: 6, bai: 'sincerely'},
  {chuong: 7, bai: 'handel-la-paix', dB: -2.5}, // chương cấp cứu: trầm, hạ cả chương
  {chuong: 8, bai: 'reawakening'},
];

/** Bài mới vào trước đầu chương chừng này giây */
export const VAO_SOM = 1.2;

/* ---------- vùng NGHIÊM: quanh chữ "ung thư", "tử vong" và cả Chương 7 ---------- */
export const DEM_NGHIEM = 2;
/** Nhóm cảnh NGHIÊM liền nhau. Chương 7 tính riêng (cả chương nghiêm). */
export const NHOM_CANH_NGHIEM: string[][] = [['c0-4'], ['c1-5'], ['c2-6'], ['c3-4', 'c3-5', 'c3-6', 'c3-7'], ['c5-7'], ['c6-6', 'c6-7'], ['c8-2']];
/** Nhạc hạ thêm trong các nhóm trên (Chương 7 đã hạ bằng bảng nhạc, không hạ chồng) */
export const DB_NHAC_NGHIEM = -2.5;
const MO_NHAC = 0.5;

const canhTheoId = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c;
};
const vungNhom = (ids: string[]): [number, number] => [canhTheoId(ids[0]).batDau - DEM_NGHIEM, canhTheoId(ids[ids.length - 1]).hetCanh + DEM_NGHIEM];

export const VUNG_HA_NHAC: [number, number][] = NHOM_CANH_NGHIEM.map(vungNhom);
export const VUNG_CHUONG_7: [number, number] = [chuongs[7].start - DEM_NGHIEM, chuongs[8].start + DEM_NGHIEM];
/** Vùng IM SFX (giây, [từ, đến)): SFX rơi vào đây bị loại khi dựng */
export const VUNG_IM_SFX: [number, number][] = [...VUNG_HA_NHAC, VUNG_CHUONG_7];
export const trongVungIm = (t: number) => VUNG_IM_SFX.some(([a, b]) => t >= a && t < b);

export const heSoNhacNghiem = (t: number) => {
  let u = 0;
  for (const [a, b] of VUNG_HA_NHAC) u = Math.max(u, Math.min(smooth((t - a) / MO_NHAC), smooth((b - t) / MO_NHAC)));
  return Math.pow(10, (DB_NHAC_NGHIEM * u) / 20);
};

/* ---------- SFX ---------- */
const SFX_CHUNG: Sfx[] = [{t: timelineDayDu.total - 1.87, src: 'chime-soft-01'}]; // chuông nhẹ ở màn kết
export const SFX_DAY_DU: Sfx[] = [...SFX_CHUNG, ...SFX_A, ...SFX_B, ...SFX_C, ...SFX_D].filter((x) => !trongVungIm(x.t));

export const doanNhac = () => {
  const ds: {bai: string; dB: number; tuChuong: number}[] = [];
  for (const n of NHAC_THEO_CHUONG) {
    const cuoi = ds[ds.length - 1];
    if (cuoi && cuoi.bai === n.bai && cuoi.dB === (n.dB ?? 0)) continue;
    ds.push({bai: n.bai, dB: n.dB ?? 0, tuChuong: n.chuong});
  }
  return ds;
};
