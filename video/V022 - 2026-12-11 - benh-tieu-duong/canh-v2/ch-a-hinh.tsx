/* Hình vẽ dùng chung của khe A (Chương 0 và Chương 8) trên thế giới "bàn giấy": nền bàn có đồ trang trí phủ rộng, giấy cói Ai Cập vẽ mực, dòng mực kèm bút nhúng mực,
   ống tiêm (vẽ phẳng, đầu có nắp, không kim lộ) và bóng đổ thành chiếc chìa khoá xanh, tờ tranh dựng bằng HTML co giãn theo máy quay (tờ giấy lớn dần tới lấp khung).
   Mọi thứ tính từ giây t (không giữ trạng thái giữa các khung). Chữ hiển thị lấy từ chu-a.ts hoặc canh/chu-tren-hinh.ts. */
import type {ReactNode} from 'react';
import {ChiaKhoa, Layer, THI_SAI, inView, smooth, type Cam} from '../../src/dai/the-gioi';
import {MAU_GIAY, NetMuc, ngauNhien, muot, tien} from '../../src/dai/giay';
import {popScale} from '../../src/dai/flat-math';
import {BanGiayDefsTong, DoDe, MAU_BAN, taoDo, TienCanhBan} from './the-gioi-ban-giay';
import {HOME_BAN} from './ch-a-may-quay';

const MUC = MAU_GIAY.muc;

/* ---------- nền bàn ---------- */
/** đồ trang trí lớp xa (0,4) và giữa (0,7), toạ độ LỚP; phủ x từ -400 tới 8700, y từ -500 tới 1800 để máy quay đi đâu trên bàn cũng có đồ lướt qua */
export const DO_XA_A = taoDo(51, -400, 520, 18, -500, 1800, 4);
export const DO_GIUA_A = taoDo(63, -400, 560, 16, -500, 1800, 4);

/** Quầng sáng đèn bàn (lớp trời 0,15): ba vòng sáng trải rộng để ở đâu cũng thấy ánh đèn */
const TroiDen = () => (
  <>
    <circle cx={1200} cy={260} r={900} fill="url(#bg-den-ban)" opacity={0.6} />
    <circle cx={1700} cy={820} r={800} fill="url(#bg-den-ban)" opacity={0.45} />
    <circle cx={2200} cy={300} r={700} fill="url(#bg-den-ban)" opacity={0.4} />
  </>
);

/** Nền bàn: mặt bàn phẳng rồi ba lớp nền theo máy quay. Lớp chủ thể và tiền cảnh do cảnh tự vẽ. Đặt trong <svg> có <BanGiayDefsTong />. */
export const BanNenA = ({cam}: {cam: Cam}) => (
  <>
    <rect width={1920} height={1080} fill={MAU_BAN} />
    <Layer cam={cam} f={THI_SAI.troi} home={HOME_BAN}>
      <TroiDen />
    </Layer>
    <Layer cam={cam} f={THI_SAI.xa} home={HOME_BAN}>
      {DO_XA_A.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.xa, HOME_BAN, 100)).map((d, i) => (
        <DoDe key={i} d={d} muc={false} />
      ))}
    </Layer>
    <Layer cam={cam} f={THI_SAI.giua} home={HOME_BAN}>
      {DO_GIUA_A.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.giua, HOME_BAN, 100)).map((d, i) => (
        <DoDe key={i} d={d} muc />
      ))}
    </Layer>
  </>
);
export {BanGiayDefsTong, TienCanhBan};

/** Ánh đèn bàn phủ lên cả màn hình: sáng ấm ở góc trên trái, tối nhẹ ra mép. Đặt DƯỚI tờ tranh HTML (tờ tranh lấp khung thì thấy đúng hình gốc). */
export const AnhDen = ({manh = 1}: {manh?: number}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      opacity: manh,
      background: 'radial-gradient(ellipse 1100px 800px at 30% 24%, rgba(255,238,176,0.42), rgba(255,238,176,0) 70%), radial-gradient(ellipse 1500px 950px at 50% 52%, rgba(0,0,0,0) 52%, rgba(120,72,40,0.30) 100%)',
    }}
  />
);

/* ---------- giấy cói ---------- */
const GLYPH: {k: number; hang: number; cot: number}[] = (() => {
  const r = ngauNhien(917);
  const out: {k: number; hang: number; cot: number}[] = [];
  for (let hang = 0; hang < 3; hang++) for (let cot = 0; cot < 15; cot++) if (r() > 0.18) out.push({k: Math.floor(r() * 5), hang, cot});
  return out;
})();
/** biểu tượng nét mực nhỏ (không phải chữ thật): bình, sóng, vầng, cành lau, bậc thang */
const NetGlyph = ({k}: {k: number}) => {
  const p = {fill: 'none', stroke: '#5a3f26', strokeWidth: 3.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (k === 0) return <path d="M -9 -24 H 9 L 11 -12 C 24 -4 24 22 0 24 C -24 22 -24 -4 -11 -12 Z" {...p} />;
  if (k === 1) return <path d="M -26 0 q 13 -20 26 0 t 26 0 M -26 14 q 13 -20 26 0 t 26 0" {...p} />;
  if (k === 2) return (
    <g>
      <circle r={16} {...p} />
      <circle r={3.5} fill="#5a3f26" />
    </g>
  );
  if (k === 3) return <path d="M 0 24 V -24 M 0 -4 L 14 -16 M 0 8 L -14 -4 M 0 -18 L 8 -27" {...p} />;
  return <path d="M -22 18 H 22 M -22 6 H 14 M -22 -6 H 6 M -22 -18 H -2" {...p} />;
};

/** Cuộn giấy cói trải ra từ trái sang phải: mo 0..1 là phần đã trải; hình mực hiện dần khi mép giấy đi qua. Tâm (x, y), dài w, cao h. */
export const GiayCoi = ({x, y, w, h, mo}: {x: number; y: number; w: number; h: number; mo: number}) => {
  const xl = x - w / 2;
  const mui = Math.min(1, Math.max(0, mo));
  const xf = xl + 60 + (w - 120) * mui; // mép trước của phần đã trải
  const rf = 20 + 46 * (1 - mui); // nửa rộng cuộn còn lại ở phía trước
  const hang = [y - h / 2 + h * 0.3, y - h / 2 + h * 0.52, y - h / 2 + h * 0.74];
  const cuon = (cx: number, r: number) => (
    <g>
      <rect x={cx - r} y={y - h / 2 - 14} width={2 * r} height={h + 28} rx={Math.min(r, 34)} fill="#d9bf84" stroke={MUC} strokeWidth={4.5} />
      {[-0.45, 0, 0.45].map((f) => (
        <path key={f} d={`M ${cx + r * f} ${y - h / 2 - 6} V ${y + h / 2 + 6}`} stroke="#a88a52" strokeWidth={3} opacity={0.7} />
      ))}
      <rect x={cx - r} y={y - h / 2 - 14} width={2 * r} height={20} rx={Math.min(r, 14)} fill="#fff" opacity={0.18} />
    </g>
  );
  return (
    <g>
      <rect x={xl + 20} y={y - h / 2 + 12} width={xf - xl} height={h} fill={MUC} opacity={0.16} />
      <rect x={xl + 30} y={y - h / 2} width={Math.max(0, xf - xl - 30)} height={h} fill="#efdcab" stroke={MUC} strokeWidth={4.5} />
      <rect x={xl + 30} y={y - h / 2} width={Math.max(0, xf - xl - 30)} height={h} fill="url(#giay-van)" />
      {Array.from({length: 10}, (_, i) => (
        <path key={i} d={`M ${xl + 34} ${y - h / 2 + 20 + i * ((h - 40) / 9)} H ${xf}`} stroke="#c9a96a" strokeWidth={2.4} opacity={0.5} />
      ))}
      {/* dòng son đầu giấy */}
      <path d={`M ${xl + 120} ${y - h / 2 + 44} H ${Math.max(xl + 120, xf - 90)}`} stroke="#b9453a" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      {GLYPH.map((g, i) => {
        const gx = xl + 150 + g.cot * 94;
        const a = smooth((xf - 40 - gx) / 50);
        if (a <= 0) return null;
        return (
          <g key={i} transform={`translate(${gx} ${hang[g.hang]})`} opacity={a}>
            <NetGlyph k={g.k} />
          </g>
        );
      })}
      {cuon(xl + 34, 48)}
      {cuon(xf, rf)}
    </g>
  );
};

/* ---------- dòng mực ---------- */
export const yDongMuc = (x: number, y0: number) => y0 + 9 * Math.sin(x * 0.0046) + 5 * Math.sin(x * 0.013 + 1);
/** Dòng mực kéo từ x0 tới `dau` (x của đầu bút) quanh đường ngang y; mỗi `buoc` px có một vạch mốc; bút nhúng mực đi ở đầu dòng khi `but` > 0. */
export const DongMuc = ({x0, y, dau, but = 1, buoc = 210, w = 7}: {x0: number; y: number; dau: number; but?: number; buoc?: number; w?: number}) => {
  if (dau <= x0 + 1) return null;
  const pts: string[] = [];
  for (let x = x0; x < dau; x += 20) pts.push(`${x.toFixed(0)} ${yDongMuc(x, y).toFixed(1)}`);
  pts.push(`${dau.toFixed(1)} ${yDongMuc(dau, y).toFixed(1)}`);
  const d = `M ${pts.join(' L ')}`;
  const moc: number[] = [];
  for (let x = x0 + buoc; x < dau - 8; x += buoc) moc.push(x);
  const yd = yDongMuc(dau, y);
  return (
    <g>
      <path d={d} fill="none" stroke={MUC} strokeWidth={w * 2.2} strokeLinecap="round" strokeLinejoin="round" opacity={0.12} />
      <path d={d} fill="none" stroke={MUC} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      {moc.map((x, i) => {
        const lon = i % 5 === 4;
        const yy = yDongMuc(x, y);
        return <path key={x} d={`M ${x} ${yy - (lon ? 30 : 16)} V ${yy + (lon ? 30 : 16)}`} stroke={MUC} strokeWidth={lon ? 6 : 4} strokeLinecap="round" />;
      })}
      {but > 0.01 && (
        <g transform={`translate(${dau.toFixed(1)} ${yd.toFixed(1)}) rotate(-52)`} opacity={but}>
          <ellipse cx={90} cy={40} rx={130} ry={10} fill={MUC} opacity={0.14} />
          <path d="M 0 0 L 22 -8 H 176 V 8 H 22 Z" fill="#2d3f54" stroke={MUC} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 0 0 L 26 -5 V 5 Z" fill="#c9b27a" stroke={MUC} strokeWidth={3} strokeLinejoin="round" />
          <rect x={176} y={-8} width={20} height={16} fill="#c9b27a" stroke={MUC} strokeWidth={3.5} />
          <rect x={196} y={-8} width={14} height={16} rx={3} fill="#b9453a" stroke={MUC} strokeWidth={3.5} />
        </g>
      )}
    </g>
  );
};

/* ---------- ống tiêm đặt trên bàn ---------- */
const SANG_SAO = [
  {dx: -230, dy: -150, ph: 0},
  {dx: 90, dy: -190, ph: 1.7},
  {dx: 210, dy: 40, ph: 3.1},
  {dx: -90, dy: 150, ph: 4.4},
  {dx: -330, dy: 20, ph: 5.2},
];
/** Ống tiêm vẽ phẳng, đầu có nắp tròn (không kim lộ), nằm nghiêng `goc` độ. sang 0..1: vầng sáng và tia lấp lánh quanh ống. Gốc toạ độ ở giữa thân. */
export const OngTiem = ({x, y, goc, s, sang, t}: {x: number; y: number; goc: number; s: number; sang: number; t: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`}>
    {sang > 0.02 && <circle cx={-60} cy={0} r={330} fill="url(#tg-warm)" opacity={sang * 0.95} />}
    <ellipse cx={-40} cy={32} rx={250} ry={10} fill={MUC} opacity={0.14} />
    {/* cán và đĩa bấm */}
    <rect x={-250} y={-9} width={116} height={18} rx={4} fill="#d4d9dc" stroke={MUC} strokeWidth={4} />
    <rect x={-266} y={-42} width={16} height={84} rx={8} fill="#c8ccce" stroke={MUC} strokeWidth={4.5} />
    {/* thân ống, thuốc xanh, vạch chia */}
    <rect x={-132} y={-27} width={204} height={54} rx={7} fill="#f6f6f2" stroke={MUC} strokeWidth={4.5} />
    <rect x={-120} y={-17} width={150} height={34} rx={4} fill="#7db7e8" />
    <rect x={-120} y={-17} width={150} height={9} rx={3} fill="#fff" opacity={0.45} />
    {Array.from({length: 10}, (_, i) => (
      <path key={i} d={`M ${-100 + i * 17} -27 v ${i % 3 === 0 ? 13 : 8}`} stroke={MUC} strokeWidth={3} strokeLinecap="round" />
    ))}
    {/* gờ cầm hai bên */}
    <rect x={-140} y={-52} width={16} height={104} rx={6} fill="#c8ccce" stroke={MUC} strokeWidth={4.5} />
    {/* cổ và nắp bảo vệ đầu ống */}
    <path d="M 72 -15 L 100 -9 V 9 L 72 15 Z" fill="#c8ccce" stroke={MUC} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 100 -12 H 140 L 152 -5 V 5 L 140 12 H 100 Z" fill="#9aa6ad" stroke={MUC} strokeWidth={4.5} strokeLinejoin="round" />
    {/* tia lấp lánh khi sáng lên */}
    {sang > 0.05 &&
      SANG_SAO.map((q, i) => {
        const a = Math.max(0, Math.sin(t * 3 + q.ph)) * sang;
        return <path key={i} d="M 0 -17 L 5 -5 L 17 0 L 5 5 L 0 17 L -5 5 L -17 0 L -5 -5 Z" transform={`translate(${q.dx} ${q.dy}) rotate(${t * 40 + q.ph * 20}) scale(${0.6 + 0.7 * a})`} fill="#ffd54a" stroke="#c97a00" strokeWidth={3} opacity={a} />;
      })}
  </g>
);

/** Bóng của ống tiêm (tối, hình ống) hoà dần thành chiếc chìa khoá xanh có mắt; k 0..1. (x, y, goc, s) là toạ độ chìa/bóng. */
export const BongThanhChia = ({x, y, goc, s, k, t, sang = 0.5}: {x: number; y: number; goc: number; s: number; k: number; t: number; sang?: number}) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`} opacity={0.17 * (1 - k)}>
      <rect x={-130} y={-20} width={230} height={40} rx={8} fill={MUC} />
      <rect x={-170} y={-34} width={42} height={68} rx={10} fill={MUC} />
      <rect x={100} y={-9} width={46} height={18} rx={9} fill={MUC} />
    </g>
    {k > 0.01 && <ChiaKhoa x={x} y={y} goc={goc} s={s} t={t} op={k} sang={sang * k} nhin={{x: 0.6, y: 0.15}} />}
  </g>
);

/* ---------- tờ tranh dựng bằng HTML ---------- */
const lam = (v: number, n: number) => Math.round(v * 10 ** n) / 10 ** n;
/** Tờ tranh 1920x1080 (nội dung `children`) co về đúng ô (x, y, he) trên màn hình: he = bề rộng ô / 1920. he = 1 và x = y = 0 thì lấp kín khung, viền mực nằm ngoài khung. Đặt trên nền svg của bàn. */
export const TranhHtml = ({x, y, he, children}: {x: number; y: number; he: number; children: ReactNode}) => {
  const h = lam(he, 5);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', background: '#F2E6CC', transformOrigin: '0 0', transform: `translate(${lam(x, 3)}px, ${lam(y, 3)}px) scale(${h})`, boxShadow: `0 0 0 ${3 / Math.max(h, 0.05)}px ${MUC}`}}>
      {children}
    </div>
  );
};

/** Hiệu ứng nảy vào của vật: hệ số cỡ theo giây từ lúc hiện `tu` (dùng chung popScale) */
export const nayRa = (t: number, tu: number) => Math.min(1.06, popScale(t - tu));

export {muot, tien};
