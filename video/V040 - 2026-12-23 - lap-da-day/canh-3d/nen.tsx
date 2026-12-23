/* Nền V040: xanh chàm đậm chuyển sắc, vòng sáng sau chủ thể, hạt sáng trôi chậm (thị sai nhẹ). */
import {AbsoluteFill} from 'remotion';

const DOTS = Array.from({length: 26}, (_, i) => ({x: (i * 211) % 1080, y: (i * 397) % 1920, r: 3 + ((i * 29) % 9), sp: 6 + ((i * 13) % 14), ph: i * 1.3}));

export const Sky = ({t}: {t: number}) => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 46%, #3a4fb0 0%, #222f7a 42%, #0d1440 100%)'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <circle cx={400} cy={880} r={420 + 18 * Math.sin(t * 0.7)} fill="rgba(150,170,255,0.07)" />
      <circle cx={400} cy={880} r={560 + 24 * Math.sin(t * 0.7 + 1)} fill="none" stroke="rgba(170,190,255,0.10)" strokeWidth={4} />
      {DOTS.map((d, i) => (
        <circle key={i} cx={d.x + 24 * Math.sin(t * 0.4 + d.ph)} cy={(((d.y - t * d.sp) % 1920) + 1920) % 1920} r={d.r} fill="rgba(190,205,255,0.16)" />
      ))}
    </svg>
  </>
);
