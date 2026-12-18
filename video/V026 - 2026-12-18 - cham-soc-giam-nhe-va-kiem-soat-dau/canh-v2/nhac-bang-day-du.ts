/* Bảng nhạc theo chương, vùng NGHIÊM (im SFX, nhạc hạ) và bảng SFX của V026. Thuần (không React) để có test; nhac-sfx-day-du.tsx dùng lại để phát.
   Nhạc: chỉ bài CC BY 4.0 (Kevin MacLeod) và CC0 có file trong repo (docs/video-nhac-sfx.md). Bài chính mở đầu là "Late Night Radio",
   khác bài mở đầu của V025 (đăng liền trước: "Clear Air"). Caption trong post.json ghi công đủ các bài CC BY đang dùng.
   Mức dB chỉnh thêm theo cách V023, V024 bù các bài nhỏ; nghe lại ở máy nhà sau khi có giọng thật (npm run check:video đo LUFS cả bài). */
import type {Sfx} from '../../src/common/mix';
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {SFX_A} from './ch-a-sfx';
import {SFX_B} from './ch-b-sfx';
import {SFX_C} from './ch-c-sfx';
import {SFX_D} from './ch-d-sfx';
import {canh, chuongs, timelineDayDu} from './moc-day-du';

export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'late-night-radio'}, // lặng, chậm: mở đầu với nỗi lo "hết cách rồi"
  {chuong: 1, bai: 'late-night-radio'}, // cùng bài, chạy liền: chăm sóc giảm nhẹ là gì
  {chuong: 2, bai: 'soaring', dB: 1}, // pad huyền ảo cho câu chuyện Cicely Saunders
  {chuong: 3, bai: 'sincerely'}, // nhẹ: bắt đầu khi nào
  {chuong: 4, bai: 'scp-x6x-hopes', dB: 1.5}, // piano và cello suy ngẫm: kiểm soát đau
  {chuong: 5, bai: 'scp-x6x-hopes', dB: 1.5}, // cùng bài, chạy liền: morphin
  {chuong: 6, bai: 'clear-air'}, // ấm: chăm sóc tại nhà
  {chuong: 7, bai: 'handel-la-paix', dB: -2.5}, // chương gọi bác sĩ ngay: trầm, hạ cả chương
  {chuong: 8, bai: 'reawakening'},
];

/** Bài mới vào trước đầu chương chừng này giây */
export const VAO_SOM = 1.2;

/* ---------- vùng NGHIÊM: quanh chữ "ung thư", "hết cách", "đe doạ tính mạng" và cả Chương 7 ---------- */
export const DEM_NGHIEM = 2;
/** Nhóm cảnh NGHIÊM liền nhau (mọi cảnh có chữ "ung thư", kể cả tên "Viện Ung thư", "Hiệp hội Ung thư"; thêm c0-1 "hết cách" và c1-1 "đe doạ tính mạng"): im SFX. Chương 7 tính riêng (cả chương nghiêm). */
export const NHOM_CANH_NGHIEM: string[][] = [['c0-1'], ['c0-3'], ['c1-1'], ['c1-4', 'c1-5'], ['c2-5', 'c2-6'], ['c3-2', 'c3-3'], ['c4-1', 'c4-2'], ['c5-2'], ['c6-1'], ['c6-6'], ['c8-3']];
/** Nhóm cảnh hạ nhạc: video này không có câu về số người tử vong, nên không hạ nhạc theo cảnh (Chương 7 đã hạ bằng bảng nhạc). */
export const NHOM_HA_NHAC: string[][] = [];
/** Nhạc hạ thêm trong NHOM_HA_NHAC (Chương 7 đã hạ bằng bảng nhạc, không hạ chồng) */
export const DB_NHAC_NGHIEM = -2.5;
const MO_NHAC = 0.5;

const canhTheoId = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c;
};
const vungNhom = (ids: string[]): [number, number] => [canhTheoId(ids[0]).batDau - DEM_NGHIEM, canhTheoId(ids[ids.length - 1]).hetCanh + DEM_NGHIEM];

export const VUNG_HA_NHAC: [number, number][] = NHOM_HA_NHAC.map(vungNhom);
const VUNG_NGHIEM: [number, number][] = NHOM_CANH_NGHIEM.map(vungNhom);
export const VUNG_CHUONG_7: [number, number] = [chuongs[7].start - DEM_NGHIEM, chuongs[8].start + DEM_NGHIEM];
/** Vùng IM SFX (giây, [từ, đến)): SFX rơi vào đây bị loại khi dựng */
export const VUNG_IM_SFX: [number, number][] = [...VUNG_NGHIEM, VUNG_CHUONG_7];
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
