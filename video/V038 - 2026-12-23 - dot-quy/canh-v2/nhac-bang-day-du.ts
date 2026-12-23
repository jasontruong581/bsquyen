/* Bảng nhạc theo chương, vùng NGHIÊM (im SFX, nhạc hạ) và bảng SFX của V038. Thuần (không React) để có test; nhac-sfx-day-du.tsx dùng lại để phát.
   Nhạc: Mixkit Music Free (audio-local, không ghi công) và CC BY 4.0 (Kevin MacLeod) có file trong repo (docs/video-nhac-sfx.md).
   Bài chính mở đầu là "Vastness", khác V037 (đăng liền trước), V039 (sci-fi-game), V036 và V040. Các bài đã nhận trong nhac-v035-v040.txt.
   Caption trong post.json ghi công đủ các bài CC BY đang dùng (SCP-x6x (Hopes), Clear Air).
   Mức dB chỉnh thêm theo cách V023–V028; nghe lại ở máy nhà sau khi có giọng thật (npm run check:video đo LUFS cả bài). */
import type {Sfx} from '../../src/common/mix';
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {SFX_A} from './ch-a-sfx';
import {SFX_B} from './ch-b-sfx';
import {SFX_C} from './ch-c-sfx';
import {SFX_D} from './ch-d-sfx';
import {canh, timelineDayDu} from './moc-day-du';

export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'vastness'}, // tĩnh, mở: bữa cơm rồi câu hỏi
  {chuong: 1, bai: 'vastness'}, // cùng bài, chạy liền: chuyện gì xảy ra trong não
  {chuong: 2, bai: 'pop-06', dB: 0.5}, // ấm, tò mò, đều: học sáu dấu hiệu BE-FAST
  {chuong: 3, bai: 'digital-clouds'}, // nhẹ, điện tử, ổn định: thời gian là não (hạ thêm ở đoạn số liệu)
  {chuong: 4, bai: 'pop-06', dB: 0.5}, // quay lại nhịp đều, rõ việc cần làm: gọi 115
  {chuong: 5, bai: 'scp-x6x-hopes', dB: 1.5}, // piano và cello suy ngẫm: những điều đừng làm
  {chuong: 6, bai: 'clear-air'}, // ấm: nguy cơ và phòng ngừa
  {chuong: 7, bai: 'mountains', dB: 0.5}, // hy vọng, sáng: hồi phục và lời kết
];

/** Bài mới vào trước đầu chương chừng này giây */
export const VAO_SOM = 1.2;

/* ---------- vùng NGHIÊM: quanh tình huống mở đầu, số tế bào mất mỗi phút và khuyết tật lâu dài ---------- */
export const DEM_NGHIEM = 2;
/** Nhóm cảnh NGHIÊM liền nhau: im SFX (chỉ để im lặng hoặc một tiếng trầm; không SFX vui quanh nội dung này). */
export const NHOM_CANH_NGHIEM: string[][] = [['c0-1', 'c0-2'], ['c3-2', 'c3-3'], ['c7-3']];
/** Nhóm cảnh hạ nhạc: hai cảnh nói về số tế bào thần kinh mất mỗi phút và số năm lão hoá. */
export const NHOM_HA_NHAC: string[][] = [['c3-2', 'c3-3']];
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
const VUNG_NGHIEM: [number, number][] = NHOM_CANH_NGHIEM.map(vungNhom);
/** Vùng IM SFX (giây, [từ, đến)): SFX rơi vào đây bị loại khi dựng */
export const VUNG_IM_SFX: [number, number][] = [...VUNG_NGHIEM];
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
