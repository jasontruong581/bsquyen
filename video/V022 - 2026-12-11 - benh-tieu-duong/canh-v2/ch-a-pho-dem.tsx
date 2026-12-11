/* Con phố tế bào VỀ ĐÊM (tranh trên tờ giấy ở Chương 8): lắp từ the-gioi-pho.tsx, nền hoàng hôn tím ấm nhưng vẫn sáng rõ (không đen), hầu hết cửa sổ sáng đèn,
   vài ô cửa xa còn tối rồi bật sáng theo câu "bạn không đơn độc". Toạ độ phố tế bào; chạy theo giây tuyệt đối t và máy quay `cam` của tranh (toạ độ phố, HOME của phố).
   Đặt trong một khung 1920x1080 (tờ tranh HTML co theo máy quay bàn giấy). */
import {HatBuiSang, Layer, THI_SAI, TheGioiDefs, inView, smooth, viewRect, type Cam} from '../../src/dai/the-gioi';
import {MAU_TG} from '../../src/dai/the-gioi';
import {ngauNhien} from '../../src/dai/giay';
import {BoDoi, CuaVaOKhoa, DOOR_X, HOME, HatGlucose, MachMau, MangTruot, NenGiua, NenXa, NhaPho, NhaXa, TroiXa, XuongPho} from './the-gioi-pho';
import {tienMuot} from './ch-a-may-quay';

/* ---------- ô cửa sổ của các ngôi nhà xa ---------- */
type CuaSoXa = {id: string; x: number; y: number; w: number; h: number; /** giây bật đèn; 0 = sáng từ đầu */ bat: number};
const cuaSoCuaNha = (ten: string, h: {x: number; y: number; k: number}, bat: (w: number) => number): CuaSoXa[] => {
  const chinh = [-25, 25].map((dx, w) => ({id: `${ten}-${w}`, x: h.x + dx * h.k, y: h.y - 45 * h.k, w: 22 * h.k, h: 26 * h.k, bat: bat(w)}));
  // thêm cửa sổ nhỏ sáng đèn: hàng dưới hai bên cửa chính và một ô tròn trên mái, để cả con phố thấy nhiều nhà có người (ý "không đơn độc")
  const them = [
    {dx: -42, dy: -18, s: 0.62},
    {dx: 42, dy: -18, s: 0.62},
    {dx: 0, dy: -104, s: 0.5},
  ].map((o, w) => ({id: `${ten}-x${w}`, x: h.x + o.dx * h.k, y: h.y + o.dy * h.k, w: 22 * h.k * o.s, h: 26 * h.k * o.s, bat: 0}));
  return [...chinh, ...them];
};
/** hai lớp nhà xa, đúng vị trí trong NenXa / NenGiua của the-gioi-pho.tsx */
const NHA_XA = [300, 1000, 1850, 2650, 3350].map((x, i) => ({x, y: 730 + (i % 2) * 14, k: 1.5}));
const NHA_GIUA = [{x: 2850, y: 780, k: 1.9}];

export type LichBat = {xa: number[]; giua: number[]};
/** Cửa sổ nào tối rồi bật sáng, giây tuyệt đối (khác 0 = đang tối tới lúc đó). Hầu hết bằng 0 (sáng từ đầu). */
const cuaXa = (bat: number[]) => NHA_XA.flatMap((h, i) => cuaSoCuaNha(`xa${i}`, h, (w) => (i === 1 && w === 1 ? bat[0] : i === 3 && w === 0 ? bat[1] : 0)));
const cuaGiua = (bat: number[]) => NHA_GIUA.flatMap((h, i) => cuaSoCuaNha(`gi${i}`, h, (w) => (w === 1 ? bat[2] : 0)));

const Sao = (() => {
  const r = ngauNhien(404);
  return Array.from({length: 26}, () => ({x: 60 + r() * 1800, y: 30 + r() * 330, r: 2 + r() * 3.6, ph: r() * 6.28}));
})();

const OCua = ({c, t}: {c: CuaSoXa; t: number}) => {
  const s = c.bat === 0 ? 1 : tienMuot(t, c.bat, c.bat + 0.5);
  return (
    <g>
      {s > 0.02 && <circle cx={c.x} cy={c.y} r={c.w * 4.6} fill="url(#tg-warm)" opacity={s * 0.95} />}
      <rect x={c.x - c.w * 0.62} y={c.y - c.h * 0.62} width={c.w * 1.24} height={c.h * 1.24} rx={6} fill={s > 0.5 ? '#ffe27a' : '#9aa3c0'} stroke="#5b3d68" strokeWidth={3} strokeOpacity={0.7} />
    </g>
  );
};

/** Cột đèn đường trên bờ: quầng sáng ấm lớn, đầu đèn vàng */
const DenDuong = ({x, y, t}: {x: number; y: number; t: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={64} cy={-186} r={190 + 6 * Math.sin(t * 1.3 + x)} fill="url(#tg-warm)" opacity={0.95} />
    <rect x={-6} y={-214} width={12} height={214} rx={4} fill="#a07a4c" stroke={MAU_TG.navy} strokeWidth={4.5} />
    <path d="M -4 -212 Q 40 -226 64 -204" fill="none" stroke={MAU_TG.navy} strokeWidth={6} strokeLinecap="round" />
    <path d="M 36 -198 H 92 L 84 -170 H 44 Z" fill="#ffe08a" stroke={MAU_TG.navy} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x={38} y={-210} width={52} height={14} rx={5} fill="#c98f2b" stroke={MAU_TG.navy} strokeWidth={4} />
  </g>
);

const NHIP = Array.from({length: 7}, (_, i) => ({i, d: (i * 1000) / 7, y: 880 + 95 * Math.sin(i * 1.7)}));

export const PhoDem = ({t, cam, bat}: {t: number; cam: Cam; /** giây bật đèn của ba ô cửa tối (xa 1-1, xa 3-0, giữa 0-1) */ bat: [number, number, number]}) => {
  const vr = viewRect(cam, 1, HOME);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);
  const xa = cuaXa(bat);
  const giua = cuaGiua(bat);
  const nhin = {x: 0.3 * Math.sin(t * 0.5), y: 0.25};
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <TheGioiDefs />
      <defs>
        <linearGradient id="dem-troi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c4a7a" />
          <stop offset="0.5" stopColor="#b0728a" />
          <stop offset="1" stopColor="#f7c185" />
        </linearGradient>
      </defs>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        <TroiXa />
      </Layer>
      <rect width={1920} height={1080} fill="url(#dem-troi)" opacity={0.9} />
      {Sao.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r * (0.7 + 0.3 * Math.sin(t * 1.6 + s.ph))} fill="#fff7dc" opacity={0.55 + 0.35 * Math.sin(t * 1.2 + s.ph) * 0.5} />
      ))}
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <NenXa />
      </Layer>
      <rect width={1920} height={1080} fill="#4a4a78" opacity={0.2} />
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <NenGiua />
      </Layer>
      <rect width={1920} height={1080} fill="#464470" opacity={0.12} />
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        {xa.map((c) => (
          <OCua key={c.id} c={c} t={t} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        {giua.map((c) => (
          <OCua key={c.id} c={c} t={t} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
        <BoDoi />
        <MachMau t={t} x0={vr.x0} x1={vr.x1} ho={0} />
        {ok(800, 80, 1700, 480) && <XuongPho t={t} nhip={0.55} />}
        <MangTruot />
      </Layer>
      <rect width={1920} height={1080} fill="#3e3a62" opacity={0.08} />
      <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
        {ok(1700, 300, 2000, 700) && <DenDuong x={1811} y={542} t={t} />}
        {ok(1950, 400, 2250, 760) && <DenDuong x={2090} y={680} t={t} />}
        {NHIP.map((n) => {
          const x = 1500 + ((n.d + 70 * t) % 1000);
          const op = Math.min(1, (x - 1500) / 80, (2480 - x) / 120);
          if (op <= 0.02 || !ok(x - 50, n.y - 50, x + 50, n.y + 50)) return null;
          return <HatGlucose key={n.i} x={x} y={n.y + 12 * Math.sin(t * 1.1 + n.i)} t={t} seed={n.i + 30} nhin={{x: 1, y: 0}} op={op} />;
        })}
        {ok(2400, 150, 3300, 1260) && (
          <>
            <NhaPho t={t} sang1={1} sang2={1} gianSang={1} nhin={nhin} />
            <CuaVaOKhoa cuaMo={1} oMo={1} />
          </>
        )}
      </Layer>
      <HatBuiSang t={t} cam={cam} home={HOME} />
    </svg>
  );
};

export {smooth, DOOR_X, NhaXa};
