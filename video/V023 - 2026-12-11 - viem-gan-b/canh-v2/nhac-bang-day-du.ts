/* Bảng nhạc theo chương, vùng NGHIÊM (im SFX, nhạc hạ) và bảng SFX của V023. Hàm/bảng thuần (không React) để có test; nhac-sfx-day-du.tsx dùng lại để phát âm thanh.
   Bảng nhạc theo plans/261211-1700-video-viem-gan-b/huong-hinh-va-bang-canh-viem-gan-b.md mục 6; id lấy đúng trong public/music/danh-muc-nhac.json.
   Nguồn nhạc: soaring, mystery-bazaar, scp-x6x-hopes, sincerely, clear-air, reawakening đều là CC BY 4.0 (Kevin MacLeod; dòng ghi công trong post.json phải liệt kê đủ từng bài đang dùng);
   handel-la-paix là CC0. Không dùng bài Mixkit (chỉ cục bộ, chưa đăng được). Bài mới quiet hơn Mixkit cũ 3-4 dB nên Chương 0-2 và 5 được nâng dB để giữ nhạc thấp hơn giọng chừng 21-23 dB. */
import type {Sfx} from '../../src/common/mix';
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {SFX_A} from './ch-a-sfx';
import {SFX_B} from './ch-b-sfx';
import {SFX_C} from './ch-c-sfx';
import {SFX_D} from './ch-d-sfx';
import {canh, chuongs, timelineDayDu} from './moc-day-du';

/** Bảng nhạc: chương → bài (id trong danh-muc-nhac.json) và độ lớn chỉnh thêm (dB, âm = nhỏ hơn). Chương liền nhau cùng bài và cùng dB thì chạy liền một bài. */
export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'soaring', dB: 2}, // pad huyền ảo mở đầu, vào dần; nâng 2 dB bù bài nhỏ hơn bản Mixkit cũ
  {chuong: 1, bai: 'mystery-bazaar', dB: 3.5}, // bí ẩn nhẹ 75 BPM cho giới thiệu và lịch sử tìm ra kháng nguyên; nâng 3,5 dB bù
  {chuong: 2, bai: 'mystery-bazaar', dB: 3.5}, // cùng bài và cùng dB với Chương 1: chạy liền
  {chuong: 3, bai: 'sincerely'},
  {chuong: 4, bai: 'clear-air'},
  {chuong: 5, bai: 'scp-x6x-hopes', dB: 1.5}, // piano và cello tối nhẹ, ít dải 1-4 kHz: hợp chẩn đoán, tập trung; nâng 1,5 dB bù
  {chuong: 6, bai: 'sincerely'},
  {chuong: 7, bai: 'handel-la-paix', dB: -2.5}, // chương cấp cứu: bài trầm, hạ nhạc 2,5 dB cho cả chương
  {chuong: 8, bai: 'reawakening'},
];

/** Ranh chương → bài mới vào trước đầu chương chừng này giây (như V022: 1,2 s) */
export const VAO_SOM = 1.2;

/* ---------- vùng NGHIÊM ---------- */
/** Đệm trước và sau mỗi vùng NGHIÊM (giây) */
export const DEM_NGHIEM = 2;
/** Nhóm cảnh NGHIÊM liền nhau (xơ gan và ung thư; thuốc và theo dõi; nhóm nguy cơ). Chương 7 tính riêng vì cả chương nghiêm. */
export const NHOM_CANH_NGHIEM: string[][] = [['c3-6', 'c3-7'], ['c6-6'], ['c6-8', 'c6-9']];
/** Nhạc hạ thêm chừng này dB (2-3 dB) trong các nhóm cảnh trên. Chương 7 đã hạ 2,5 dB bằng NHAC_THEO_CHUONG nên không hạ chồng. */
export const DB_NHAC_NGHIEM = -2.5;
/** Mờ vào/ra của mức hạ nhạc (giây), nằm trong phần đệm */
const MO_NHAC = 0.5;

const canhTheoId = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c;
};
/** [giây từ, giây đến) của một nhóm cảnh, cộng đệm 2 s hai bên */
const vungNhom = (ids: string[]): [number, number] => [canhTheoId(ids[0]).batDau - DEM_NGHIEM, canhTheoId(ids[ids.length - 1]).hetCanh + DEM_NGHIEM];

/** Vùng hạ nhạc thêm (giây tuyệt đối): các nhóm cảnh NGHIÊM cộng đệm */
export const VUNG_HA_NHAC: [number, number][] = NHOM_CANH_NGHIEM.map(vungNhom);
/** Vùng chương 7 (cộng đệm 2 s trước và sau): im SFX; nhạc đã hạ theo bảng */
export const VUNG_CHUONG_7: [number, number] = [chuongs[7].start - DEM_NGHIEM, chuongs[8].start + DEM_NGHIEM];
/** Vùng IM SFX (giây tuyệt đối, [từ, đến)): mọi SFX rơi vào đây bị loại khi dựng, nên thêm SFX mới cũng không lọt vào. SFX vui chỉ từ c3-8 và c6-10 trở đi. */
export const VUNG_IM_SFX: [number, number][] = [...VUNG_HA_NHAC, VUNG_CHUONG_7];
export const trongVungIm = (t: number) => VUNG_IM_SFX.some(([a, b]) => t >= a && t < b);

/** Hệ số nhân độ lớn nhạc (≤ 1) ở giây t: hạ DB_NHAC_NGHIEM dB trong vùng NGHIÊM, mờ vào/ra 0,5 s ở hai mép */
export const heSoNhacNghiem = (t: number) => {
  let u = 0;
  for (const [a, b] of VUNG_HA_NHAC) u = Math.max(u, Math.min(smooth((t - a) / MO_NHAC), smooth((b - t) / MO_NHAC)));
  return Math.pow(10, (DB_NHAC_NGHIEM * u) / 20);
};

/* ---------- SFX ---------- */
/** Bảng SFX chung (giây tuyệt đối). SFX của từng cảnh do các khe thêm ở ch-a-sfx.ts … ch-d-sfx.ts (mốc theo lời của cảnh, không đặt tay). */
const SFX_CHUNG: Sfx[] = [
  {t: chuongs[1].start - 1.2, src: 'swoosh-core-01', v: 0.2}, // 0→1: tờ tranh Phố gan lớn dần lấp khung
  {t: chuongs[2].start - 2.4, src: 'swoosh-core-01', v: 0.2}, // 1→2: Phố gan co thành tờ giấy trên bàn
  {t: timelineDayDu.total - 1.87, src: 'chime-soft-01'}, // chuông nhẹ ở màn kết
];
/** Ranh 7→8 (tờ giấy co rồi mở) nằm trong vùng im của Chương 7 nên không có SFX ở đó. */
export const SFX_DAY_DU: Sfx[] = [...SFX_CHUNG, ...SFX_A, ...SFX_B, ...SFX_C, ...SFX_D].filter((x) => !trongVungIm(x.t));

/** Đoạn nhạc: các chương liền nhau cùng bài và cùng dB gộp thành một */
export const doanNhac = () => {
  const ds: {bai: string; dB: number; tuChuong: number}[] = [];
  for (const n of NHAC_THEO_CHUONG) {
    const cuoi = ds[ds.length - 1];
    if (cuoi && cuoi.bai === n.bai && cuoi.dB === (n.dB ?? 0)) continue;
    ds.push({bai: n.bai, dB: n.dB ?? 0, tuChuong: n.chuong});
  }
  return ds;
};
