/* THẾ GIỚI "PHỐ GAN" của khe A: dựng lại từ bộ Phố tế bào của V022 (trời, đồi xa, đồi giữa, bờ đồi, cây) nhưng đổi cảnh: con sông mạch máu chạy rất dài, bờ bắc có nhà máy lọc trên đồi,
   bờ nam là hàng nhà gan (nhà = tế bào gan, vat-gan.tsx) trước một con đường. Vẽ ngày hoặc đêm (`dem` 0..1). Mọi thứ là hàm của giây t và máy quay `cam` (không giữ trạng thái giữa các khung).
   Một hàm duy nhất PhoGanTheGioi dựng cả khung <svg> 1920x1080 cho cả Chương 1 (ban ngày) và tờ tranh phố đêm ở Chương 8; cảnh thêm vật riêng qua `children` (vẽ sau hàng nhà, trong lớp chủ thể). */
import type {ReactNode} from 'react';
import {DoDocSang, HatBuiSang, Layer, MAU_TG, THI_SAI, TheGioiDefs, TienCanh, inView, smooth, viewRect, type Cam} from '../../src/dai/the-gioi';
import {BUI_CAY, BoDoi, Cay, NenGiua, NenXa, TroiXa} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-pho';
import {NhaGan, MAU_GAN} from './vat-gan';
import {HOME_PHO, NHA, NHA_NHO, W_NHA_NHO, XUONG_MAY, Y_DUONG, Y_NHA} from './ch-a-pho-may';

const N = MAU_TG.navy;
const L = -1500;
const R = 7700;

const Lap = ({dx, children}: {dx: number; children: ReactNode}) => (
  <>
    {[0, 1].map((k) => (
      <g key={k} transform={`translate(${k * dx} 0)`}>
        {children}
      </g>
    ))}
  </>
);

/* ---------- sông mạch máu rất dài ---------- */
const SongGan = ({t, x0, x1}: {t: number; x0: number; x1: number}) => (
  <g>
    <defs>
      <linearGradient id="pg-lumen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffeee8" />
        <stop offset="1" stopColor="#f7c9c0" />
      </linearGradient>
    </defs>
    <rect x={L} y={1060} width={R - L} height={700} fill="url(#tg-dat)" />
    {[200, 820, 1500, 2150, 2900, 3600, 4300, 5000, 5800, 6500].map((x, i) =>
      x > x0 - 200 && x < x1 + 200 ? <ellipse key={x} cx={x} cy={1500 + (i % 3) * 60} rx={42 + (i % 4) * 8} ry={26} fill="#e1c196" stroke="#cda878" strokeWidth={4} /> : null,
    )}
    <rect x={L} y={680} width={R - L} height={400} fill={MAU_TG.thanhMach} stroke={N} strokeWidth={5} />
    {Array.from({length: 100}, (_, i) => {
      const x = L + 60 + i * 92;
      return x > x0 - 100 && x < x1 + 100 ? (
        <g key={i}>
          <ellipse cx={x} cy={700} rx={30} ry={7} fill="#d98c84" />
          <ellipse cx={x + 40} cy={1060} rx={30} ry={7} fill="#d98c84" />
        </g>
      ) : null;
    })}
    <rect x={L} y={720} width={R - L} height={320} fill="url(#pg-lumen)" stroke={N} strokeWidth={4} />
    <rect x={L} y={720} width={R - L} height={34} fill="#b8514b" opacity={0.16} />
    {[760, 880, 985].map((y, i) => (
      <path key={y} d={`M ${x0 - 200} ${y} H ${x1 + 200}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" strokeDasharray="70 180" strokeDashoffset={-(t * (110 + i * 25))} />
    ))}
  </g>
);

/** Bờ bắc kéo dài phía phải bờ đồi cũ (BoDoi chỉ tới x = 2512) kèm bụi cây và vài cây lớn */
const BoBacPhai = ({x0, x1}: {x0: number; x1: number}) => (
  <g>
    <path d={`M 2500 680 H ${R} V 722 H 2500 Z`} fill="url(#tg-doi)" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    {[2800, 3500, 4150, 4700, 6300, 6900].map((x, i) => (x > x0 - 150 && x < x1 + 150 ? BUI_CAY(x, 630, 40 + (i % 3) * 6, `bb${x}`) : null))}
    {[3150, 3850, 6100, 7050].map((x, i) => (x > x0 - 200 && x < x1 + 200 ? <Cay key={x} x={x} y={684} k={1.05 + 0.1 * (i % 2)} mau={i % 2 ? '#d6cb8d' : '#bccf93'} /> : null))}
  </g>
);

/* ---------- nhà máy lọc trên đồi (hơi bốc) ---------- */
const NhaMayLoc = ({t, nhip = 1}: {t: number; nhip?: number}) => (
  <g transform={`translate(${XUONG_MAY.x} ${XUONG_MAY.y})`}>
    {/* ống khói và hơi */}
    {[-130, -40].map((x, k) => (
      <g key={x}>
        <rect x={x - 22} y={-330} width={44} height={170} fill="#e3b783" stroke={N} strokeWidth={5} />
        <rect x={x - 28} y={-342} width={56} height={22} rx={5} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
        {Array.from({length: 5}, (_, j) => {
          const u = ((t * 0.16 * nhip + j / 5 + k * 0.37) % 1 + 1) % 1;
          const r = 22 + 52 * u;
          return <circle key={j} cx={x + 30 * u + 12 * Math.sin(t * 0.8 + j + k)} cy={-350 - 230 * u} r={r} fill="#fff" opacity={0.7 * (1 - u) * nhip} stroke="#fff" strokeOpacity={0.5} strokeWidth={4} />;
        })}
      </g>
    ))}
    {/* thân nhà máy */}
    <rect x={-230} y={-190} width={440} height={190} rx={8} fill={MAU_GAN.tuong} stroke={N} strokeWidth={5} />
    <polygon points="-250,-190 -130,-260 -10,-190" fill={MAU_GAN.maiNha} stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <polygon points="-10,-190 110,-260 230,-190" fill={MAU_GAN.maiNha} stroke={N} strokeWidth={5} strokeLinejoin="round" />
    {[-170, -80, 10, 100].map((x) => (
      <rect key={x} x={x - 22} y={-140} width={44} height={50} rx={9} fill="#ffe58a" stroke={N} strokeWidth={4} />
    ))}
    <rect x={-40} y={-80} width={84} height={80} rx={9} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
    {/* phễu lọc bên phải */}
    <path d="M 240 -250 H 380 L 330 -150 H 290 Z" fill="#b9d6ee" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <rect x={296} y={-150} width={28} height={110} fill="#b9d6ee" stroke={N} strokeWidth={4.5} />
    <path d="M 310 -40 C 310 10 360 40 410 60" fill="none" stroke={N} strokeWidth={10} strokeLinecap="round" />
    <path d="M 310 -40 C 310 10 360 40 410 60" fill="none" stroke="#b9d6ee" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/* ---------- đường phố, đèn đường ---------- */
const DuongPho = ({x0, x1}: {x0: number; x1: number}) => (
  <g>
    <rect x={x0 - 300} y={Y_DUONG - 70} width={x1 - x0 + 600} height={140} fill="#f1dcb4" stroke={N} strokeWidth={5} />
    <rect x={x0 - 300} y={Y_DUONG - 70} width={x1 - x0 + 600} height={18} fill="#fff6e0" stroke={N} strokeWidth={3} />
    <path d={`M ${x0 - 300} ${Y_DUONG + 6} H ${x1 + 300}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeDasharray="76 64" opacity={0.85} />
  </g>
);
const DenDuong = ({x, y, t, op}: {x: number; y: number; t: number; op: number}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <circle cx={64} cy={-186} r={190 + 6 * Math.sin(t * 1.3 + x)} fill="url(#tg-warm)" opacity={0.95} />
    <rect x={-6} y={-214} width={12} height={214} rx={4} fill="#a07a4c" stroke={N} strokeWidth={4.5} />
    <path d="M -4 -212 Q 40 -226 64 -204" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
    <path d="M 36 -198 H 92 L 84 -170 H 44 Z" fill="#ffe08a" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);

const SAO = Array.from({length: 26}, (_, i) => ({x: 60 + ((i * 137) % 1800), y: 30 + ((i * 89) % 330), r: 2 + (i % 4), ph: i * 1.7}));

export type CauHinhPho = {
  t: number;
  cam: Cam;
  /** 0 ban ngày .. 1 đêm */
  dem?: number;
  /** độ sáng cửa sổ (0..1) và vẻ mệt (0..1) của nhà i */
  nha: (i: number) => {sang: number; ton: number};
  /** vầng cam nhạt "viêm" quanh nhà i (0..1) */
  viem?: (i: number) => number;
  /** chỉ số nhà thu nhỏ (nhà nhỏ của phố đêm) */
  nhaNho?: number | null;
  nhipMay?: number;
  /** vẽ lá tiền cảnh (mặc định có khi máy quay đủ xa) */
  tienCanh?: boolean;
  /** vẽ TRƯỚC hàng nhà (sau sông và đường): vầng lá gan, bóng */
  truoc?: ReactNode;
  children?: ReactNode;
};

/** Cả cảnh Phố gan trong một <svg> 1920x1080 cộng độ dốc sáng (HTML). `children` nằm trong lớp chủ thể, vẽ sau hàng nhà. */
export const PhoGanTheGioi = ({t, cam, dem = 0, nha, viem, nhaNho = null, nhipMay = 1, tienCanh = true, truoc, children}: CauHinhPho) => {
  const vr = viewRect(cam, 1, HOME_PHO);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME_PHO, m);
  const nhin = {x: 0.3 * Math.sin(t * 0.5), y: 0.25};
  return (
    <>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <defs>
          <linearGradient id="pg-dem" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3c4a7a" />
            <stop offset="0.5" stopColor="#b0728a" />
            <stop offset="1" stopColor="#f7c185" />
          </linearGradient>
        </defs>
        <Layer cam={cam} f={THI_SAI.troi} home={HOME_PHO}>
          <Lap dx={6000}>
            <TroiXa />
          </Lap>
        </Layer>
        {dem > 0.01 && (
          <>
            <rect width={1920} height={1080} fill="url(#pg-dem)" opacity={0.9 * dem} />
            {SAO.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r * (0.7 + 0.3 * Math.sin(t * 1.6 + s.ph))} fill="#fff7dc" opacity={dem * (0.55 + 0.2 * Math.sin(t * 1.2 + s.ph))} />
            ))}
          </>
        )}
        <Layer cam={cam} f={THI_SAI.xa} home={HOME_PHO}>
          <Lap dx={5800}>
            <NenXa />
          </Lap>
        </Layer>
        {dem > 0.01 && <rect width={1920} height={1080} fill="#4a4a78" opacity={0.2 * dem} />}
        <Layer cam={cam} f={THI_SAI.giua} home={HOME_PHO}>
          <Lap dx={5800}>
            <NenGiua />
          </Lap>
        </Layer>
        {dem > 0.01 && <rect width={1920} height={1080} fill="#464470" opacity={0.12 * dem} />}
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_PHO}>
          <BoDoi />
          <BoBacPhai x0={vr.x0} x1={vr.x1} />
          <SongGan t={t} x0={vr.x0} x1={vr.x1} />
          {ok(700, -200, 1600, 520) && <NhaMayLoc t={t} nhip={nhipMay} />}
          <DuongPho x0={vr.x0} x1={vr.x1} />
        </Layer>
        {dem > 0.01 && <rect width={1920} height={1080} fill="#232859" opacity={0.5 * dem} />}
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_PHO}>
          {truoc}
          {dem > 0.01 && [900, 1700, 2500, 3300].map((x) => (ok(x - 100, Y_DUONG - 300, x + 200, Y_DUONG + 80) ? <DenDuong key={x} x={x} y={Y_DUONG + 55} t={t} op={dem} /> : null))}
          {NHA.map((h) => {
            const nho = nhaNho === h.i;
            const w = nho ? W_NHA_NHO : h.w;
            if (!ok(h.x - w, Y_NHA - w * 1.4, h.x + w, Y_NHA + 20)) return null;
            const s = nha(h.i);
            const v = viem ? viem(h.i) : 0;
            return (
              <g key={h.i}>
                {v > 0.01 && <ellipse cx={h.x} cy={Y_NHA - 0.55 * w} rx={0.9 * w} ry={0.75 * w} fill="url(#pg-viem)" opacity={0.85 * v} />}
                <NhaGan x={h.x} y={Y_NHA} w={w} t={t} sang1={s.sang} sang2={Math.max(0.05, s.sang - 0.06)} ton={s.ton} nhin={nhin} />
              </g>
            );
          })}
          {children}
        </Layer>
        {dem > 0.01 && <rect width={1920} height={1080} fill="#232859" opacity={0.3 * dem} />}
        {dem > 0.01 && (
          <Layer cam={cam} f={THI_SAI.chinh} home={HOME_PHO}>
            {NHA.map((h) => {
              const w = nhaNho === h.i ? W_NHA_NHO : h.w;
              if (!ok(h.x - w, Y_NHA - w * 1.4, h.x + w, Y_NHA + 20)) return null;
              const sg = nha(h.i).sang;
              return sg > 0.3 ? <circle key={h.i} cx={h.x} cy={Y_NHA - 0.5 * w} r={1.1 * w} fill="url(#tg-warm)" opacity={0.9 * dem * sg} /> : null;
            })}
          </Layer>
        )}
        <defs>
          <radialGradient id="pg-viem" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#e8a877" stopOpacity="0.65" />
            <stop offset="0.6" stopColor="#e8a877" stopOpacity="0.28" />
            <stop offset="1" stopColor="#e8a877" stopOpacity="0" />
          </radialGradient>
        </defs>
        {tienCanh && cam.z < 1.3 && <TienCanh t={t} cam={cam} home={HOME_PHO} />}
        <HatBuiSang t={t} cam={cam} home={HOME_PHO} />
      </svg>
      <DoDocSang t={t} />
    </>
  );
};

export {smooth};
