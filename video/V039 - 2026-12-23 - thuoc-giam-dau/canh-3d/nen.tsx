/* Nền 2D sau canvas 3D: xanh đêm sâu ở phần "bên ngoài" (s1-s2, s15), hồng tím ấm khi vào trong cơ thể, đỏ rượu ở mô sưng đau (s7, s9),
   dịu xanh lúc đã đỡ (s8) và ở lời khuyên (s14). */
import {AbsoluteFill} from 'remotion';
import {S, E, T, keyed} from './moc';

const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;
const BLUE = [[26, 48, 92], [14, 26, 58], [6, 11, 28]];
const PLUM = [[84, 34, 74], [48, 18, 48], [20, 8, 28]];
const WINE = [[116, 28, 44], [66, 14, 30], [28, 6, 16]];
const CALM = [[40, 78, 104], [24, 46, 76], [10, 20, 40]];

export const Nen = ({t}: {t: number}) => {
  // 0 = xanh đêm, 1 = hồng tím trong cơ thể
  const inside = keyed(t, [[0, 0], [T.thu, 0], [T.thu + 1.2, 1], [T.lan - 0.2, 1], [T.follow - 0.5, 0]]);
  // mô sưng đau: đỏ rượu; đã dịu: xanh lơ nhạt
  const wine = keyed(t, [[0, 0], [T.sung - 0.6, 0], [T.sung + 0.6, 1], [T.it, 1], [T.diu + 0.6, 0], [T.para, 0], [T.para + 0.8, 1], [T.ha, 1], [T.ha + 1.6, 0]]);
  const calm = keyed(t, [[0, 0], [T.diu, 0], [T.diu + 0.8, 0.8], [T.para - 0.1, 0.8], [T.para + 0.6, 0], [T.ha + 1.0, 0], [T.ha + 2.0, 0.6], [T.don + 0.6, 0], [S(14), 0], [S(14) + 0.8, 0.7], [T.lan - 0.2, 0.7], [T.lan + 0.8, 0]]);
  const c = BLUE.map((b, i) => mix(mix(mix(b, PLUM[i], inside), WINE[i], wine * 0.85), CALM[i], calm));
  return <AbsoluteFill style={{background: `radial-gradient(110% 70% at 50% 38%, ${rgb(c[0])} 0%, ${rgb(c[1])} 55%, ${rgb(c[2])} 100%)`}} />;
};
void E;
