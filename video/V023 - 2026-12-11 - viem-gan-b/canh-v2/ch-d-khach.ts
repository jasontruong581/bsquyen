/* Trạng thái thuần (không React) của cổng ba đèn ở c5-5: bốn khách đi qua lần lượt, đèn của cổng sáng theo bảng CDC của khách đang đứng giữa cổng.
   Khách k đứng giữa cổng khi tiến độ P(t) = k. P tăng đúng một đơn vị trong 0,5 s trước giây lời nhắc tới khách đó (KHACH_CONG[k].tu), nên đèn đổi cùng chữ. */
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {KHACH_CONG, T5, X5} from './ch-d-moc';

export const KHOANG_KHACH = 210; // khoảng cách giữa hai khách trong hàng
export const DEN_CONG_TEN = ['HBsAg', 'anti-HBs', 'anti-HBc'] as const;

/** Tiến độ hàng khách: -1 trước khách đầu; bằng k khi khách k đứng giữa cổng */
export const tienDo = (t: number) => KHACH_CONG.reduce((p, k) => p + smooth((t - (k.tu - 0.05 - 0.5)) / 0.5), -1);

/** Lượng khách đã đi vào hàng: khách đi từ ngoài khung vào hàng giữa xemCung - 1,2 s và xemCung + 0,2 s */
const NHAP = {tu: T5.xemCung - 1.2, den: T5.xemCung + 0.2, xa: 1300};
export const lechVaoHang = (t: number) => NHAP.xa * (1 - smooth((t - NHAP.tu) / (NHAP.den - NHAP.tu)));

/** Vị trí ngang của khách k: trong hàng bên trái cổng, giữa cổng khi P = k, đi tiếp sang phải sau khi qua */
export const xKhach = (k: number, t: number) => {
  const d = k - tienDo(t); // 0: giữa cổng; > 0: còn chờ; < 0: đã qua
  return X5.cong + (d >= 0 ? -d * KHOANG_KHACH - lechVaoHang(t) : -d * KHOANG_KHACH * 1.25);
};
/** Khách k đang bước (không phải đứng yên ở hàng) */
export const khachDangDi = (k: number, t: number) => {
  const p = tienDo(t);
  const d = k - p;
  return lechVaoHang(t) > 4 || (Math.abs(d - Math.round(d)) > 0.02 && p < KHACH_CONG.length - 1 + 0.01 && t < KHACH_CONG[KHACH_CONG.length - 1].tu + 0.5);
};

/** Trọng số của khách k tại giữa cổng (0..1): để pha đèn mượt khi khách kế bước vào */
export const trongSoKhach = (k: number, t: number) => Math.max(0, Math.min(1, 1 - Math.abs(k - tienDo(t)) * 1.7));

/** Độ sáng 0..1 của ba đèn [HBsAg, anti-HBs, anti-HBc] tại giây t */
export const denCong = (t: number): [number, number, number] => {
  const kq: [number, number, number] = [0, 0, 0];
  KHACH_CONG.forEach((kh, k) => {
    const w = smooth(trongSoKhach(k, t));
    kh.den.forEach((on, i) => {
      if (on) kq[i] = Math.max(kq[i], w);
    });
  });
  return kq;
};

/** Khách k có nhãn kết quả nào đang gắn trên đầu (khoảng sống) */
export const khoangNhanKhach = (k: number) => {
  const tu = KHACH_CONG[k].tu - 0.05;
  const den = k + 2 < KHACH_CONG.length ? KHACH_CONG[k + 2].tu - 0.1 : T5.c56 + 0.45;
  return {tu, den};
};
