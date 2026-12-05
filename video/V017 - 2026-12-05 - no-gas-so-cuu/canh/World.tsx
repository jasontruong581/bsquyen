/* Nền của V017: gradient lạnh dịu (giọng nghiêm, trấn an), vòng sáng lớn và ô vuông mờ trôi chậm theo thị sai, hạt sáng bay lên.
   Cả nền lẫn vật chính trôi theo máy quay nên không khung nào đứng yên. */
import type {Cam} from './Motion';

const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const wrap = (v: number, m: number) => ((v % m) + m) % m;

const PARTS = Array.from({length: 30}, (_, i) => ({x: hash(i + 100) * 1080, y: hash(i + 200) * 1700, r: 5 + hash(i + 300) * hash(i + 400) * 24, vx: (hash(i + 500) - 0.5) * 8, vy: -4 - hash(i + 600) * 9, a: 0.18 + hash(i + 700) * 0.32, ph: hash(i + 800) * 6.28}));
const BLOBS = Array.from({length: 7}, (_, i) => ({x: hash(i + 11) * 2600, y: 250 + hash(i + 21) * 1100, r: 160 + hash(i + 31) * 220, k: 0.12 + hash(i + 41) * 0.18}));
const TILES = Array.from({length: 26}, (_, i) => ({x: hash(i + 51) * 3200, y: 150 + hash(i + 61) * 1500, s: 36 + hash(i + 71) * 60, rot: (hash(i + 81) - 0.5) * 40}));

export const Defs = () => (
  <defs>
    <linearGradient id="g17-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#6FA8D0" />
      <stop offset="0.5" stopColor="#93C5DC" />
      <stop offset="1" stopColor="#D2E8E4" />
    </linearGradient>
    <linearGradient id="g17-cyl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#F2764F" />
      <stop offset="0.55" stopColor="#E4573D" />
      <stop offset="1" stopColor="#B83A22" />
    </linearGradient>
    <linearGradient id="g17-sky-in" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#8FCBF0" />
      <stop offset="1" stopColor="#E8F6FF" />
    </linearGradient>
    <radialGradient id="g17-halo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.38" />
      <stop offset="0.6" stopColor="#CFEAFB" stopOpacity="0.14" />
      <stop offset="1" stopColor="#CFEAFB" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="g17-bokeh" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
      <stop offset="0.7" stopColor="#fff" stopOpacity="0.35" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

export const Backdrop = ({t, cam}: {t: number; cam: Cam}) => (
  <g>
    <rect x={-10} y={-10} width={1100} height={1940} fill="url(#g17-bg)" />
    {BLOBS.map((b, i) => {
      const x = wrap(b.x - cam.x * b.k + t * 4, 2800) - 360;
      return <circle key={i} cx={x} cy={b.y + 14 * Math.sin(t * 0.4 + i)} r={b.r} fill="#fff" opacity={0.07} />;
    })}
    {TILES.map((q, i) => {
      const x = wrap(q.x - cam.x * 0.3 + t * 6, 3200) - 400;
      return <rect key={i} x={x - q.s / 2} y={q.y - q.s / 2 - t * 3 * ((i % 3) + 1) * 0.4} width={q.s} height={q.s} rx={q.s * 0.22} fill="#fff" opacity={0.06} transform={`rotate(${q.rot + 4 * Math.sin(t * 0.5 + i)} ${x} ${q.y})`} />;
    })}
    {PARTS.map((p, i) => {
      const x = wrap(p.x + p.vx * t - cam.x * 0.15, 1160) - 40;
      const y = wrap(p.y + p.vy * t, 1760) - 40;
      return <circle key={i} cx={x} cy={y} r={p.r} fill="url(#g17-bokeh)" opacity={p.a * (0.7 + 0.3 * Math.sin(t * 0.9 + p.ph))} />;
    })}
  </g>
);
