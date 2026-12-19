/* Nền V033: xanh lục đậm chuyển sắc, vòng sáng sau chủ thể, hạt sáng trôi chậm (thị sai nhẹ). */
import {AbsoluteFill} from 'remotion';

const DOTS = Array.from({length: 26}, (_, i) => ({x: (i * 211) % 1080, y: (i * 397) % 1920, r: 3 + ((i * 29) % 9), sp: 6 + ((i * 13) % 14), ph: i * 1.3}));

export const Sky = ({t}: {t: number}) => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 45% 44%, #1d6f86 0%, #0f4258 42%, #061d2e 100%)'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <circle cx={470} cy={860} r={430 + 18 * Math.sin(t * 0.7)} fill="rgba(120,220,230,0.07)" />
      <circle cx={470} cy={860} r={560 + 24 * Math.sin(t * 0.7 + 1)} fill="none" stroke="rgba(150,230,240,0.10)" strokeWidth={4} />
      {DOTS.map((d, i) => (
        <circle key={i} cx={d.x + 24 * Math.sin(t * 0.4 + d.ph)} cy={(((d.y - t * d.sp) % 1920) + 1920) % 1920} r={d.r} fill="rgba(170,235,240,0.16)" />
      ))}
    </svg>
  </>
);

