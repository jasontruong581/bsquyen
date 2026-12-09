/* Nền V018: xanh đậm chuyển sắc, vòng sáng sau cột sống, hạt sáng trôi chậm (thị sai nhẹ). */
import {AbsoluteFill} from 'remotion';

const DOTS = Array.from({length: 26}, (_, i) => ({x: (i * 211) % 1080, y: (i * 397) % 1920, r: 3 + ((i * 29) % 9), sp: 6 + ((i * 13) % 14), ph: i * 1.3}));

export const Sky = ({t}: {t: number}) => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 36%, #1d5fae 0%, #0f3a78 42%, #061a3d 100%)'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <circle cx={600} cy={680} r={430 + 18 * Math.sin(t * 0.7)} fill="rgba(120,190,255,0.07)" />
      <circle cx={600} cy={680} r={560 + 24 * Math.sin(t * 0.7 + 1)} fill="none" stroke="rgba(150,210,255,0.10)" strokeWidth={4} />
      {DOTS.map((d, i) => (
        <circle key={i} cx={d.x + 24 * Math.sin(t * 0.4 + d.ph)} cy={(((d.y - t * d.sp) % 1920) + 1920) % 1920} r={d.r} fill="rgba(170,220,255,0.16)" />
      ))}
    </svg>
  </>
);
