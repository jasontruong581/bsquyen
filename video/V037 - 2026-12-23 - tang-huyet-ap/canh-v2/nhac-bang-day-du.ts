/* Bảng nhạc theo chương, vùng NGHIÊM (im SFX, nhạc hạ) và bảng SFX của V037. Thuần (không React) để có test; nhac-sfx-day-du.tsx dùng lại để phát.
   Nhạc: chỉ bài CC BY 4.0 (Kevin MacLeod) và bài Mixkit Music Free có file cục bộ (docs/video-nhac-sfx.md). Bài chính mở đầu là "Soaring"; hàng xóm V036 mở bằng "Late Night Radio",
   V038 mở bằng "Vastness". Đã ghi vào .worktrees/nhac-v035-v040.txt. Caption trong post.json ghi công đủ các bài CC BY đang dùng.
   Mức dB chỉnh thêm theo cách V023–V028 bù các bài nhỏ; nghe lại ở máy nhà sau khi có giọng thật (npm run check:video đo LUFS cả bài). */
import type {Sfx} from '../../src/common/mix';
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {SFX_A} from './ch-a-sfx';
import {SFX_B} from './ch-b-sfx';
import {SFX_C} from './ch-c-sfx';
import {SFX_D} from './ch-d-sfx';
import {canh, timelineDayDu} from './moc-day-du';

export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'soaring', dB: 1}, // pad huyền ảo, hơi bí ẩn: "kẻ thầm lặng"
  {chuong: 1, bai: 'soaring', dB: 1}, // cùng bài, chạy liền: hai con số
  {chuong: 2, bai: 'just-keep-walking'}, // nhẹ, tinh nghịch: máy bơm và đường ống
  {chuong: 3, bai: 'sincerely'}, // trầm, hoài niệm: cơ thể phải trả giá (hạ thêm ở vùng nghiêm)
  {chuong: 4, bai: 'sincerely'}, // cùng bài, chạy liền: vì sao huyết áp tăng
  {chuong: 5, bai: 'just-keep-walking'}, // thực hành nhẹ nhàng: các bước đo tại nhà
  {chuong: 6, bai: 'reawakening'}, // ấm, hy vọng: lối sống và thuốc
  {chuong: 7, bai: 'reawakening'}, // cùng bài, chạy liền tới màn kết
];

/** Bài mới vào trước đầu chương chừng này giây */
export const VAO_SOM = 1.2;

/* ---------- vùng NGHIÊM: câu "tử vong sớm", cả chuyến đi qua các cơ quan, và tình huống cấp cứu ---------- */
export const DEM_NGHIEM = 2;
/** Nhóm cảnh NGHIÊM liền nhau: im SFX */
export const NHOM_CANH_NGHIEM: string[][] = [['c3-1', 'c3-2', 'c3-3', 'c3-4', 'c3-5'], ['c7-3', 'c7-4']];
/** Nhóm cảnh hạ nhạc (nhạc nền nhỏ đi cho lời nặng) */
export const NHOM_HA_NHAC: string[][] = [['c3-1', 'c3-2', 'c3-3', 'c3-4', 'c3-5'], ['c7-3', 'c7-4']];
/** Nhạc hạ thêm trong NHOM_HA_NHAC */
export const DB_NHAC_NGHIEM = -2.5;
const MO_NHAC = 0.5;

const canhTheoId = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c;
};
const vungNhom = (ids: string[]): [number, number] => [canhTheoId(ids[0]).batDau - DEM_NGHIEM, canhTheoId(ids[ids.length - 1]).hetCanh + DEM_NGHIEM];

export const VUNG_HA_NHAC: [number, number][] = NHOM_HA_NHAC.map(vungNhom);
/** Vùng IM SFX (giây, [từ, đến)): SFX rơi vào đây bị loại khi dựng */
export const VUNG_IM_SFX: [number, number][] = NHOM_CANH_NGHIEM.map(vungNhom);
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
