/* Hiệu ứng nền của thế giới 2D: hạt bụi sáng trôi (thị sai theo máy quay), độ dốc sáng/vignette ấm, tiền cảnh lá lướt qua.
   Tất cả tính theo màn hình 1920x1080 từ máy quay, không bộ lọc blur (gradient dựng sẵn) để render nhanh. */
import {layerCam, type Cam, type Pt, W, H} from './the-gioi-math';

const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const wrap = (v: number, m: number) => ((v % m) + m) % m;

type Bui = {x: number; y: number; r: number; vx: number; vy: number; d: number; a: number; ph: number};
const BUI: Bui[] = (() => {
  const rnd = mulberry(2211);
  return Array.from({length: 38}, () => ({x: rnd() * W, y: rnd() * H, r: 3 + rnd() * rnd() * 16, vx: (rnd() - 0.4) * 16, vy: -3 - rnd() * 10, d: 0.3 + rnd() * 1.2, a: 0.35 + rnd() * 0.5, ph: rnd() * 6.28}));
})();

/** Hạt bụi sáng: xa hơn thì trôi theo máy quay chậm hơn (d nhỏ), gần thì nhanh (d > 1). Đặt trong <svg> phủ khung. */
export const HatBuiSang = ({t, cam, home}: {t: number; cam: Cam; home: Pt}) => (
  <g>
    {BUI.map((p, i) => {
      const dx = (cam.x - home.x) * p.d * cam.z * 0.55;
      const dy = (cam.y - home.y) * p.d * cam.z * 0.55;
      const x = wrap(p.x + p.vx * t - dx, W + 120) - 60;
      const y = wrap(p.y + p.vy * t - dy, H + 120) - 60;
      const lap = 0.6 + 0.4 * Math.sin(t * 1.3 + p.ph);
      const r = p.r * (0.7 + 0.3 * p.d);
      return <circle key={i} cx={x} cy={y} r={r * 2.4} fill="url(#tg-bokeh)" opacity={p.a * lap * (p.r > 12 ? 0.55 : 0.9)} />;
    })}
  </g>
);

/** Độ dốc sáng ấm từ góc trên trái và vignette quanh khung (HTML, rẻ). Đặt trên cảnh, dưới chữ. */
export const DoDocSang = ({t}: {t: number}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 1100px 760px at ${300 + 40 * Math.sin(t * 0.25)}px ${60 + 20 * Math.cos(t * 0.3)}px, rgba(255,246,214,0.55), rgba(255,246,214,0) 70%)`}} />
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 1500px 900px at 50% 52%, rgba(255,226,190,0) 55%, rgba(236,170,128,0.30) 100%)'}} />
  </>
);

/* ---------- tiền cảnh: cụm lá lướt qua ở mép khung (lớp thị sai 1,3), vẽ sẵn mềm, không viền ---------- */
const la = (len: number, wid: number) => `M 0 0 C ${len * 0.25} ${-wid} ${len * 0.75} ${-wid * 0.9} ${len} 0 C ${len * 0.75} ${wid * 0.55} ${len * 0.25} ${wid * 0.6} 0 0 Z`;
type Cum = {bx: number; day: boolean; dy: number; goc: number; len: number; la: number[]; tone: number};
const CUM: Cum[] = (() => {
  const rnd = mulberry(77);
  return Array.from({length: 7}, (_, i) => ({bx: i * 520 + rnd() * 160, day: i % 3 !== 1, dy: rnd() * 70, goc: (rnd() - 0.5) * 24, len: 140 + rnd() * 110, la: [0, 1, 2].map(() => (rnd() - 0.5) * 70), tone: rnd()}));
})();
const CHU_KY = CUM.length * 520;

export const TienCanh = ({t, cam, home, f = 1.3}: {t: number; cam: Cam; home: Pt; f?: number}) => {
  const c = layerCam(cam, f, home);
  return (
    <g>
      {CUM.map((m, i) => {
        // vị trí ngang trượt ngược chiều máy quay theo hệ số f; dọc nhích nhẹ
        const x = wrap(m.bx - c.x * c.z * 0.9, CHU_KY) - 360;
        const sway = 0; // lá chỉ lướt theo máy quay (thị sai), không thêm chu kỳ riêng
        const y = (m.day ? H + 30 : -30) + m.dy * (m.day ? -1 : 1) - (cam.y - home.y) * (c.z - 0.2) * 0.35;
        const dir = m.day ? 1 : -1;
        const mau = m.tone > 0.5 ? '#b9c79a' : '#d9b27f';
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(m.goc + sway).toFixed(2)}) scale(${(c.z * 0.9).toFixed(3)} ${(dir * c.z * 0.9).toFixed(3)})`} opacity={0.82}>
            {m.la.map((g, k) => (
              <g key={k} transform={`rotate(${-70 + k * 52 + g})`}>
                <path d={la(m.len * (1 - k * 0.12), 52)} fill={mau} />
                <path d={`M 0 0 L ${m.len * (1 - k * 0.12) * 0.86} 0`} stroke="#fff" strokeOpacity={0.35} strokeWidth={5} strokeLinecap="round" />
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
};
