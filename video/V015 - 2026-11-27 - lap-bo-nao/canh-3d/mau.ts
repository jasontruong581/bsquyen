/* Bảng màu V015 theo nhóm màu của dòng "lắp ráp cơ thể": hồng/xanh dương/xanh ngọc/tím = bốn thùy đại não, cam = tiểu não, xanh lá = thân não,
   vàng = tín hiệu thần kinh và hồi hải mã, đỏ = mạch máu, xanh nhạt = hộp sọ, màng não và dịch não tủy (bảo vệ). Mã sRGB; raw() đảo phép đổi màu
   của three để màu hiện đúng mã đã ghi (cùng cách với V012 và V014). */
import {raw} from '../../V012 - 2026-11-27 - lap-tieu-hoa/canh-3d/mau';

export {raw};

export const P0 = {
  pale: '#F7DCE5',
  paleRim: '#B9889A',
  frontal: '#FF8FB1',
  frontalRim: '#B8466A',
  parietal: '#6FB7F2',
  parietalRim: '#2F6FB0',
  temporal: '#3CCFB8',
  temporalRim: '#1B8A7A',
  occipital: '#9D86F2',
  occipitalRim: '#5B46B8',
  cerebellum: '#FF9A3C',
  cerebellumRim: '#B35A10',
  stem: '#59C96D',
  stemRim: '#2E8A42',
  hippo: '#FFD23C',
  hippoRim: '#B58A00',
  skull: '#D4E6FF',
  skullRim: '#4F7FC0',
  ghost: '#EAF2FF',
  dura: '#8EC5FF',
  arachnoid: '#FFFFFF',
  pia: '#FFB6CB',
  csf: '#A6EAF4',
  csfRim: '#3FA9C0',
  vessel: '#E63B4F',
  vesselLight: '#FF9AA4',
  glym: '#7BE3EE',
  glymRim: '#2B9FB4',
  neuron: '#FFD23C',
  neuronRim: '#B58A00',
  axon: '#FF9A3C',
  pulse: '#FFF6B0',
  cap: '#5B7BFF',
  capRim: '#2A3FA8',
  white: '#FFFFFF',
  dark: '#2B0B0E',
  pupil: '#101820',
  cheek: '#FF9B8A',
  spark: '#FFE14D',
  check: '#2FC46B',
  zed: '#CFE0FF',
  cloud: '#FFFFFF',
};
export const C = Object.fromEntries(Object.entries(P0).map(([k, v]) => [k, raw(v)])) as typeof P0;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Pha hai mã màu (sRGB): k = 0 ra a, k = 1 ra b */
export const mixHex = (a: string, b: string, k: number) => {
  const x = hex(a);
  const y = hex(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
