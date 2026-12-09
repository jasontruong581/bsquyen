/* Bảng màu V018 theo nhóm màu của dòng "lắp ráp cơ thể": xanh dương = khung xương (đốt sống, xương cùng, xương cụt), xanh lá = đĩa đệm (bảo vệ), cam = dây chằng và nhấn,
   vàng = thần kinh (tủy sống, rễ thần kinh), hồng = cơ lưng và cơ bụng, tím nhẹ = tư thế "vấn đề". Mã sRGB; raw() đảo phép đổi màu của three để màu hiện đúng mã đã ghi
   (cùng cách với V012 và V016). */
import {raw} from '../../V012 - 2026-11-27 - lap-tieu-hoa/canh-3d/mau';

export {raw};

export const P0 = {
  boneC: '#8EC2FF',
  boneCRim: '#2F6FB0',
  boneT: '#5E9EFF',
  boneTRim: '#2457B0',
  boneL: '#3F83F0',
  boneLRim: '#1B3F96',
  sacrum: '#2F67C7',
  sacrumRim: '#162F73',
  disc: '#43CC7A',
  discRim: '#157A3E',
  discCore: '#C4F5D2',
  discCoreRim: '#3FA566',
  lig: '#FF9A3C',
  ligRim: '#B35A10',
  nerve: '#FFD23C',
  nerveRim: '#B58A00',
  cord: '#FFE36B',
  muscle: '#FF8FB1',
  muscleRim: '#C0476F',
  problem: '#9C72E8',
  problemRim: '#5A35A8',
  spark: '#FFF6B0',
  white: '#FFFFFF',
  dark: '#2B0B0E',
  pupil: '#101820',
  cheek: '#FF9B8A',
};
export const C = Object.fromEntries(Object.entries(P0).map(([k, v]) => [k, raw(v)])) as typeof P0;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Pha hai mã màu (sRGB): k = 0 ra a, k = 1 ra b */
export const mixHex = (a: string, b: string, k: number) => {
  const x = hex(a);
  const y = hex(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
