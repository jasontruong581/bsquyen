/* Bảng màu V016 theo nhóm màu của dòng "lắp ráp cơ thể": đỏ = cơ tim và máu giàu oxy, xanh dương nhạt = tâm nhĩ (khung/cấu trúc), xanh dương đậm = máu nghèo oxy,
   cam = vách, vàng = van và tín hiệu điện, xanh lá = mạch vành (nuôi tim), hồng = phổi. Mã sRGB; raw() đảo phép đổi màu của three để màu hiện đúng mã đã ghi
   (cùng cách với V012 và V015). */
import {raw} from '../../V012 - 2026-11-27 - lap-tieu-hoa/canh-3d/mau';

export {raw};

export const P0 = {
  vent: '#E8404F',
  ventRim: '#8E1F2C',
  ventDeep: '#C42A3E',
  ventDeepRim: '#7A1424',
  ventPale: '#FF8C96',
  ventPaleRim: '#B8505C',
  cut: '#FFD6CC',
  atria: '#8CC6FF',
  atriaRim: '#2F6FB0',
  septum: '#FF9A3C',
  septumRim: '#B35A10',
  red: '#FF3B4A',
  redRim: '#A8152A',
  blue: '#2F7BFF',
  blueRim: '#1A3FA0',
  mixed: '#B565E8',
  mixedRim: '#6A2FA8',
  valve: '#FFD23C',
  valveRim: '#B58A00',
  aorta: '#F25A5A',
  aortaRim: '#8E1F2C',
  artery: '#5B8CFF',
  arteryRim: '#2A4FB0',
  vein: '#4B7DE8',
  veinRim: '#1F3F95',
  pvein: '#F77A7A',
  coronary: '#2FC46B',
  coronaryRim: '#1B7A3E',
  node: '#FFE14D',
  nodeRim: '#B58A00',
  spark: '#FFF6B0',
  lung: '#FFB6C8',
  lungRim: '#C8627F',
  cellRed: '#FF4455',
  cellBlue: '#5B7BFF',
  cellRim: '#8E1F2C',
  white: '#FFFFFF',
  dark: '#2B0B0E',
  pupil: '#101820',
  cheek: '#FF9B8A',
  check: '#2FC46B',
};
export const C = Object.fromEntries(Object.entries(P0).map(([k, v]) => [k, raw(v)])) as typeof P0;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Pha hai mã màu (sRGB): k = 0 ra a, k = 1 ra b */
export const mixHex = (a: string, b: string, k: number) => {
  const x = hex(a);
  const y = hex(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
