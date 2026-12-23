/* Nền 2D sau canvas 3D: xanh đêm sâu ở phần "bên ngoài" (s1-s3, s13-s14), đỏ rượu sẫm khi vào mạch máu, dịu hơn ở s10. */
import {AbsoluteFill} from 'remotion';
import {keyed} from './giai-phau';
import {S, E} from './moc';

const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;
const BLUE = [[26, 48, 92], [14, 26, 58], [6, 11, 28]];
const WINE = [[96, 24, 46], [58, 14, 32], [24, 6, 16]];
const CALM = [[40, 62, 98], [24, 36, 70], [10, 14, 36]];

export const Nen = ({t}: {t: number}) => {
  // 0 = xanh đêm, 1 = đỏ rượu
  const wine = keyed(t, [[0, 0], [E(3), 0], [S(4) + 0.5, 1], [S(10) - 0.2, 1], [S(10) + 0.8, 0], [S(11) - 0.2, 0.3], [S(11) + 0.6, 1], [S(13) - 0.4, 1], [S(13) + 0.8, 0]]);
  const calm = keyed(t, [[0, 0], [S(10) - 0.2, 0], [S(10) + 0.8, 1], [S(11) - 0.2, 1], [S(11) + 0.6, 0]]);
  const c = BLUE.map((b, i) => mix(mix(b, WINE[i], wine), CALM[i], calm * 0.9));
  return <AbsoluteFill style={{background: `radial-gradient(110% 70% at 50% 38%, ${rgb(c[0])} 0%, ${rgb(c[1])} 55%, ${rgb(c[2])} 100%)`}} />;
};
