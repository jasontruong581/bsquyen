/* Nền 2D sau canvas 3D, đổi màu theo thế giới đang hiện: xanh đêm ở "bên ngoài" (tay, người, sơ đồ cơ thể, não), đỏ rượu sẫm khi vào mạch máu và tim,
   tím xanh ở cẳng chân, đỏ sẫm ở cảnh báo. Chuyển thế giới là cắt cảnh nên màu đổi ngay (lớp lóe che chỗ nối). */
import {AbsoluteFill} from 'remotion';
import {theGioiAt, machAt, type TheGioi} from './moc';

const BLUE = [[26, 48, 92], [14, 26, 58], [6, 11, 28]];
const WINE = [[96, 24, 46], [58, 14, 32], [24, 6, 16]];
const SLATE = [[40, 56, 92], [24, 34, 66], [10, 14, 34]];
const PLUM = [[70, 36, 96], [42, 22, 66], [16, 8, 34]];
const BRAIN = [[34, 40, 96], [18, 22, 60], [6, 8, 30]];
const ALERT = [[110, 22, 36], [62, 12, 26], [24, 5, 14]];
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;
const PALETTE: Record<TheGioi, number[][]> = {
  tay: BLUE,
  'nao-loe': BRAIN,
  mach: WINE,
  'nguoi-may-bay': SLATE,
  chan: PLUM,
  tim: WINE,
  than: BLUE,
  'luoi-nao': BRAIN,
  'di-bo': SLATE,
  'canh-bao': ALERT,
};

export const Nen = ({t}: {t: number}) => {
  const w = theGioiAt(t);
  const c = w === 'mach' && machAt(t) === 'tu-do' ? ALERT : PALETTE[w];
  return <AbsoluteFill style={{background: `radial-gradient(110% 70% at 50% 38%, ${rgb(c[0])} 0%, ${rgb(c[1])} 55%, ${rgb(c[2])} 100%)`}} />;
};
