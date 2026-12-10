/* Trục thời gian gãy: nhiều đoạn năm, mỗi đoạn một độ rộng riêng, nén phần cổ đại bằng một chỗ gãy.
   Ví dụ 1550 TCN → 2026: đoạn cổ đại (-1550..200) rộng 12%, đoạn 1600..2026 rộng 70%. Năm TCN là số âm. Hàm thuần, không React. */
import {clamp01} from './util';

export type DoanTruc = {tu: number; den: number; /** phần chiều rộng (tương đối, cộng lại không cần bằng 1) */ rong: number};

/**
 * Dựng hàm năm → hoành độ (px) cho trục gãy trải từ `x0`, rộng `w`. Các đoạn nối liền nhau theo thứ tự thời gian; giữa hai đoạn
 * có một khe gãy rộng `khe` px (năm nằm trong khoảng hở giữa hai đoạn rơi vào khe). `gay` trả về tâm các khe để vẽ dấu gãy.
 */
export const makeTrucGay = (doan: DoanTruc[], x0: number, w: number, khe = 56) => {
  if (!doan.length) throw new Error('Trục cần ít nhất một đoạn');
  for (let i = 0; i < doan.length; i++) {
    if (doan[i].den <= doan[i].tu) throw new Error(`Đoạn ${i}: den phải lớn hơn tu`);
    if (i && doan[i].tu < doan[i - 1].den) throw new Error(`Đoạn ${i} chồng lên đoạn trước`);
  }
  const tongRong = doan.reduce((s, d) => s + d.rong, 0) || 1;
  const duRong = w - khe * (doan.length - 1);
  const pos = doan.map((d, i) => {
    const truoc = doan.slice(0, i).reduce((s, e) => s + e.rong, 0);
    return {from: x0 + (duRong * truoc) / tongRong + khe * i, width: (duRong * d.rong) / tongRong};
  });
  const xOf = (nam: number): number => {
    for (let i = 0; i < doan.length; i++) {
      const d = doan[i];
      if (nam <= d.den) {
        if (nam >= d.tu) return pos[i].from + pos[i].width * clamp01((nam - d.tu) / (d.den - d.tu));
        // nằm trong khoảng hở giữa đoạn trước và đoạn này: dồn vào khe
        return i ? pos[i - 1].from + pos[i - 1].width + (khe * clamp01((nam - doan[i - 1].den) / (d.tu - doan[i - 1].den))) : pos[0].from;
      }
    }
    const last = pos.length - 1;
    return pos[last].from + pos[last].width;
  };
  const gay = pos.slice(1).map((p) => p.from - khe / 2);
  return {xOf, gay, doan: pos};
};

/** Năm của con trỏ tại giây t theo các mốc {t, nam} (tăng dần theo t): nội suy tuyến tính, trước mốc đầu giữ năm đầu, sau mốc cuối giữ năm cuối. */
export const namTaiThoiDiem = (t: number, keys: {t: number; nam: number}[]): number => {
  if (!keys.length) throw new Error('Cần ít nhất một mốc');
  if (t <= keys[0].t) return keys[0].nam;
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i].t) {
      const a = keys[i - 1];
      const b = keys[i];
      return a.nam + (b.nam - a.nam) * clamp01((t - a.t) / Math.max(1e-9, b.t - a.t));
    }
  }
  return keys[keys.length - 1].nam;
};

/** Ghi năm cho người đọc: số âm là TCN ("1550 TCN"), còn lại giữ nguyên ("1922") */
export const nhanNam = (nam: number): string => (nam < 0 ? `${-nam} TCN` : String(Math.round(nam)));
