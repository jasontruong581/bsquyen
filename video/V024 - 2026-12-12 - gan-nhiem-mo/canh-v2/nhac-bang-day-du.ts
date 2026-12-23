/* Bảng nhạc theo chương, vùng NGHIÊM (im SFX, nhạc hạ) và bảng SFX của V024. Hàm/bảng thuần (không React) để có test; nhac-sfx-day-du.tsx dùng lại để phát âm thanh.
   Thiết kế: plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md mục 4.2 (vùng NGHIÊM) và mục 5 (nhạc, SFX); id lấy đúng trong public/music/danh-muc-nhac.json.
   Chỉ nhạc CC0 hoặc CC BY (không Mixkit, không hope-piano). CC BY cần dán attributionText trong danh-muc-nhac.json vào caption (post.json). */
import type {Sfx} from '../../src/common/mix';
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {SFX_A} from './ch-a-sfx';
import {SFX_B} from './ch-b-sfx';
import {SFX_C} from './ch-c-sfx';
import {SFX_D} from './ch-d-sfx';
import {canh, chuongs, timelineDayDu} from './moc-day-du';

/** Bảng nhạc: chương → bài (id trong danh-muc-nhac.json) và độ lớn chỉnh thêm (dB, âm = nhỏ hơn). Chương liền nhau cùng bài và cùng dB thì chạy liền một bài.
 *
 *  Khác V023 ở MỌI chương (V023: Ch0 Soaring, Ch1-2 Mystery Bazaar, Ch3 Sincerely, Ch4 Clear Air, Ch5 SCP-x6x, Ch6 Sincerely, Ch7 Handel, Ch8 Reawakening); chỉ dùng bài CC BY có tệp trong public/music
 *  (Late Night Radio là bài V023 chưa dùng). DB bù mức từng bài như V023. Đổi nhạc chỉ cần sửa MẢNG NÀY (id có trong danh-muc-nhac.json, test kiểm); mọi thứ khác (đoạn, đổi bài ở ranh, hạ nhạc) tự theo. */
export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'mystery-bazaar', dB: 3.5}, // mở đầu tò mò, bí ẩn nhẹ 75 BPM; nâng 3,5 dB bù bài đã hạ sẵn
  {chuong: 1, bai: 'clear-air'}, // giới thiệu ấm: guitar và piano, không trống
  {chuong: 2, bai: 'clear-air'}, // cùng bài và cùng dB với Chương 1: chạy liền (102 s, bài dài 183 s)
  {chuong: 3, bai: 'soaring', dB: 2}, // cơ chế bình tĩnh: pad gần như không tiếng gõ, không tranh với giọng, hợp cả c3-5 nghiêm; nâng 2 dB như V023
  {chuong: 4, bai: 'scp-x6x-hopes', dB: 1.5}, // nguy cơ: piano và cello tối nhẹ; nâng 1,5 dB bù
  {chuong: 5, bai: 'sincerely'}, // chẩn đoán tập trung: mức đều, gần như không chỗ lõm
  {chuong: 6, bai: 'reawakening'}, // giải pháp ấm, hy vọng: piano và cello
  {chuong: 7, bai: 'late-night-radio', dB: -2.5}, // chương cấp cứu: bài đêm lắng, hạ nhạc 2,5 dB cho cả chương
  {chuong: 8, bai: 'clear-air'}, // kết ấm áp, khép lại bằng bài giới thiệu (không liền kề bài Chương 7)
];

/** Ranh chương → bài mới vào trước đầu chương chừng này giây (như V022 và V023: 1,2 s) */
export const VAO_SOM = 1.2;

/* ---------- vùng NGHIÊM ---------- */
/** Đệm trước và sau mỗi vùng NGHIÊM (giây) */
export const DEM_NGHIEM = 2;
/** Cảnh NGHIÊM của Chương 3 (c3-5: mức bốn, xơ gan). Nhạc hạ thêm DB_NHAC_NGHIEM và im SFX, cộng đệm 2 s. Chương 7 tính riêng vì cả chương nghiêm. */
export const NHOM_CANH_NGHIEM: string[][] = [['c3-5']];
/** Các cảnh NGHIÊM của Chương 7 (xơ gan và ung thư gan; dấu hiệu cấp cứu): nằm trọn trong VUNG_CHUONG_7, ghi ra để test kiểm */
export const CANH_NGHIEM_CHUONG_7 = ['c7-2', 'c7-3'];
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
/** Vùng IM SFX (giây tuyệt đối, [từ, đến)): mọi SFX rơi vào đây bị loại khi dựng, nên thêm SFX mới cũng không lọt vào. SFX vui chỉ từ c3-7 (sau đệm) và từ c6-10 trở đi. */
export const VUNG_IM_SFX: [number, number][] = [...VUNG_HA_NHAC, VUNG_CHUONG_7];
export const trongVungIm = (t: number) => VUNG_IM_SFX.some(([a, b]) => t >= a && t < b);

/** Vùng mềm: cảnh có mẫu mô hay viêm trên hình (c2-4, c5-7) hoặc có chữ "xơ gan" trong lời (c6-6): không SFX vui (chime, ding, levelup); pop, tick nhẹ vẫn được. Không đệm, nhạc không hạ. */
export const CANH_KHONG_SFX_VUI = ['c2-4', 'c5-7', 'c6-6'];
export const SFX_VUI = ['chime-soft-01', 'ding-01', 'levelup-01'];
export const trongCanhKhongSfxVui = (t: number) => CANH_KHONG_SFX_VUI.some((id) => t >= canhTheoId(id).batDau && t < canhTheoId(id).hetCanh);
/** SFX có bị loại khi dựng không: trong vùng im, hoặc là SFX vui trong cảnh vùng mềm */
export const biLoaiSfx = (x: Sfx) => trongVungIm(x.t) || (SFX_VUI.includes(x.src) && trongCanhKhongSfxVui(x.t));

/** Hệ số nhân độ lớn nhạc (≤ 1) ở giây t: hạ DB_NHAC_NGHIEM dB trong vùng NGHIÊM, mờ vào/ra 0,5 s ở hai mép */
export const heSoNhacNghiem = (t: number) => {
  let u = 0;
  for (const [a, b] of VUNG_HA_NHAC) u = Math.max(u, Math.min(smooth((t - a) / MO_NHAC), smooth((b - t) / MO_NHAC)));
  return Math.pow(10, (DB_NHAC_NGHIEM * u) / 20);
};

/* ---------- SFX ---------- */
/** Bảng SFX chung (giây tuyệt đối). SFX của từng cảnh do các khe thêm ở ch-a-sfx.ts … ch-d-sfx.ts (mốc theo lời của cảnh, không đặt tay). */
const SFX_CHUNG: Sfx[] = [
  {t: chuongs[1].start - 1.2, src: 'swoosh-core-01', v: 0.2}, // 0→1: cuối Mở đầu, gan 3D chuyển sang Chương 1
  {t: chuongs[2].start - 2.4, src: 'swoosh-core-01', v: 0.2}, // 1→2: cuối Chương 1, chuyển sang Chương 2 (lịch sử tên gọi)
  {t: canhTheoId('c4-8').ketThuc + 0.1, src: 'window-open-01', v: 0.5}, // 4→5: sau câu cuối c4-8, người trong phòng mở cửa sổ đón sáng (khe B không thêm lại)
  {t: timelineDayDu.total - 1.87, src: 'chime-soft-01'}, // chuông nhẹ ở màn kết
];
/** Ranh 7→8 (tờ giấy co rồi mở) nằm trong vùng im của Chương 7 nên không có SFX ở đó. */
export const SFX_DAY_DU: Sfx[] = [...SFX_CHUNG, ...SFX_A, ...SFX_B, ...SFX_C, ...SFX_D].filter((x) => !biLoaiSfx(x));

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