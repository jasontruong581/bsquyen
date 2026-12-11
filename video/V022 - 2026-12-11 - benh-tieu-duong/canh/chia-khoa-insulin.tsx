/* Hoạt hình "chìa khoá insulin" của Chương 1 (2D, SVG, mọi chuyển động tính từ giây t, mốc theo lời đọc trong moc.ts):
   bữa ăn tan thành hạt glucose đi vào mạch máu; tế bào là ngôi nhà có ổ khoá ở cửa; tuỵ nhả insulin như chìa khoá mở cửa cho glucose vào;
   khi thiếu chìa hoặc ổ khoá "rỉ" thì glucose ứ lại trong mạch. Hình minh họa, không đo đạc gì. */
import {FONT} from '../../src/common/overlays';
import {MAU} from '../../src/dai/layout-ngang';
import {CHU} from './chu-tren-hinh';
import {clamp01, pop, sm, T, win} from './moc';

/* ---------- hình học ---------- */
const VY = 470; // trục mạch máu
const VX0 = 360;
const DOORX = 1400; // cửa nhà (tế bào) ở thành trái
const SPEED = 340; // px/s dọc mạch
const X0 = 250; // chỗ hạt rời đĩa ăn
const LANES = [VY - 30, VY, VY + 30];
const AMBER = '#ff9f1c';
const KEY = '#1f6fb8';

/* ---------- các hạt glucose: công thức đóng, không giữ trạng thái giữa các khung ---------- */
type Hat = {b: number; rank: number; lane: number; slot: number; rel: number; rx: number; ry: number};

/** hạt thứ rank xếp hàng sát cửa: 3 hạt mỗi cột, lùi dần ra sau */
const slotOf = (rank: number) => DOORX - 24 - Math.floor(rank / 3) * 30;

/** nhóm 1: bữa ăn đầu tiên, đứng chờ ở cửa tới khi chìa mở khoá rồi vào nhà */
const NHOM1: Hat[] = Array.from({length: 14}, (_, i) => ({
  b: T.break + 0.2 + i * 0.3,
  rank: i,
  lane: LANES[i % 3],
  slot: slotOf(i),
  rel: T.open + 0.3 + i * 0.1,
  rx: 1470 + ((i * 53) % 270),
  ry: 395 + ((i * 71) % 210),
}));
/** nhóm 2: khi thiếu chìa hoặc ổ khoá rỉ, cửa đóng, hạt dồn lại trong mạch */
const NHOM2: Hat[] = Array.from({length: 36}, (_, i) => ({
  b: T.lack - 0.5 + i * 0.15,
  rank: i,
  lane: LANES[i % 3],
  slot: slotOf(i),
  rel: Infinity,
  rx: 1e9,
  ry: 0,
}));

const viTriHat = (h: Hat, t: number) => {
  if (t < h.b) return null;
  const free = X0 + SPEED * (t - h.b);
  const cap = h.slot + SPEED * Math.max(0, t - h.rel);
  const x = Math.min(free, cap, h.rx);
  const u = clamp01((x - X0) / 150);
  let y = 505 + (h.lane - 505) * (u * u * (3 - 2 * u)) - 46 * Math.sin(Math.PI * u);
  if (x > DOORX + 10 && h.rx < 1e8) {
    const v = clamp01((x - (DOORX + 10)) / (h.rx - (DOORX + 10)));
    y = h.lane + (h.ry - h.lane) * (v * v * (3 - 2 * v));
  }
  const chan = x >= h.slot - 0.5 && x < DOORX;
  if (chan) y += 1.8 * Math.sin(2 * Math.PI * (1.1 * t + h.rank * 0.31));
  return {x, y, trong: x > DOORX + 40};
};

/* ---------- nét vẽ nhỏ ---------- */
const Nhan = ({x, y, t, at, den, text, size = 40, fill = MAU.navy, anchor = 'middle'}: {x: number; y: number; t: number; at: number; den?: number; text: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'}) => {
  const a = den === undefined ? sm(t, at, 0.35) : win(t, at, den, 0.35);
  if (a <= 0) return null;
  return (
    <text x={x} y={y + (1 - a) * 14} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={size} fill={fill} stroke="#f6fafd" strokeWidth={9} paintOrder="stroke" strokeLinejoin="round" opacity={a}>
      {text}
    </text>
  );
};

const Chia = ({x, y, rot = 0, s = 1.25, op = 1}: {x: number; y: number; rot?: number; s?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op} style={{filter: 'drop-shadow(0 0 5px #ffffff)'}}>
    <circle cx={-34} cy={0} r={15} fill="#e8f3fc" stroke={KEY} strokeWidth={8} />
    <rect x={-20} y={-4} width={64} height={8} rx={3} fill={KEY} />
    <rect x={30} y={4} width={7} height={14} rx={1} fill={KEY} />
    <rect x={43} y={4} width={7} height={10} rx={1} fill={KEY} />
  </g>
);

const OKhoa = ({x, y, mo, ri, rung}: {x: number; y: number; mo: number; ri: number; rung: number}) => {
  const than = ri > 0.5 ? '#b5651d' : mo > 0.5 ? '#2e9e6b' : '#7b8da0';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rung})`}>
      <g transform={`translate(0 ${-11 * mo}) rotate(${-32 * mo} 12 -4)`}>
        <path d="M -12 -4 V -18 a12 12 0 0 1 24 0 V -4" fill="none" stroke={ri > 0.5 ? '#8c5a2b' : '#4d6275'} strokeWidth={7} strokeLinecap="round" />
      </g>
      <rect x={-21} y={-4} width={42} height={34} rx={7} fill={than} stroke="#3a4a5a" strokeWidth={3} />
      <circle cx={0} cy={11} r={4} fill="#26323d" />
      {/* vết rỉ: chấm nâu rải trên thân và quanh ổ */}
      {ri > 0.05 && (
        <g opacity={ri} fill="#8c4a14">
          <circle cx={-12} cy={22} r={4.5} />
          <circle cx={10} cy={4} r={3.5} />
          <circle cx={13} cy={23} r={5} />
          <circle cx={-5} cy={-1} r={3} />
        </g>
      )}
    </g>
  );
};

const HatGlucose = ({x, y, trong, t}: {x: number; y: number; trong: boolean; t: number}) => (
  <g>
    {trong && <circle cx={x} cy={y} r={24 + 2 * Math.sin(t * 5 + x)} fill="#ffe27a" opacity={0.45} />}
    <circle cx={x} cy={y} r={13} fill={trong ? '#ffc933' : AMBER} stroke={trong ? '#e0a100' : '#d17a00'} strokeWidth={2.5} />
    <circle cx={x - 4} cy={y - 4} r={4} fill="#fff" opacity={0.7} />
  </g>
);

export const ChiaKhoaInsulin = ({t}: {t: number}) => {
  const goc = sm(t, 0, 0.6) * (1 - sm(t, T.three - 0.1, 0.6));
  if (goc <= 0) return null;

  // cửa, ổ khoá, năng lượng trong nhà
  const tDong = T.lack - 0.3;
  const moKhoa = sm(t, T.open - 0.05, 0.3) * (1 - sm(t, tDong, 0.3));
  const cuaMo = sm(t, T.open + 0.1, 0.5) * (1 - sm(t, tDong, 0.4));
  const ri = sm(t, T.respond, 1.0);
  const tChiaMo = T.lack + 0.2 + 0.6 + 394 / 153; // chìa mờ chạm cửa
  const rung = t > tChiaMo && t < tChiaMo + 1.3 ? 9 * Math.sin(2 * Math.PI * 6 * (t - tChiaMo)) * Math.exp(-(t - tChiaMo) * 3.5) : 0;

  const hat1 = NHOM1.map((h) => viTriHat(h, t));
  const hat2 = NHOM2.map((h) => viTriHat(h, t));
  const trongNha = hat1.filter((p) => p?.trong).length;
  const nangLuong = clamp01(trongNha / 9);
  const duong = sm(t, T.pile, 1.4); // đường cao: mạch ngả cam

  // chìa insulin: 3 chiếc ở cảnh 3, bay từ tuỵ xuống mạch rồi trôi tới cửa; một chiếc mờ ở cảnh 4 bị chặn lại
  const tha0 = T.made;
  const vChia = 394 / (T.open - 0.15 - (tha0 + 0.6));
  const chia = (spawn: number, mo: number) => {
    if (t < spawn) return null;
    const tn = clamp01((t - spawn) / 0.6);
    const doc = t < spawn + 0.6;
    const x0 = 930 + Math.min(394, Math.max(0, vChia * (t - spawn - 0.6)));
    const y = doc ? 290 + (VY - 290) * tn * tn : VY;
    const rot = 90 * (1 - sm(t, spawn + 0.35, 0.3));
    const den = spawn + 0.6 + 394 / vChia;
    const vao = 12 * sm(t, den, 0.25);
    const roi = sm(t, den + 0.5, 0.4);
    return {x: x0 + vao, y, rot, op: mo * (1 - roi), den};
  };
  const cacChia = [0, 1, 2].map((i) => chia(tha0 + i * 0.9, 1));
  const chiaMo = (() => {
    const spawn = T.lack + 0.2;
    if (t < spawn) return null;
    const c = chia(spawn, 0.5);
    if (!c) return null;
    // bị chặn: bật ngược ra sau lúc tới cửa rồi mờ hẳn
    const lui = sm(t, tChiaMo, 0.7);
    return {...c, x: c.x - 220 * lui, op: 0.5 * (1 - sm(t, tChiaMo + 0.4, 0.7))};
  })();

  // phần tử trang trí: hồng cầu trôi chậm trong mạch
  const hongCau = Array.from({length: 7}, (_, i) => {
    const x = 420 + ((t * 70 + i * 135) % 900);
    return {x, y: VY + ((i * 37) % 70) - 35, o: Math.min(1, (x - 420) / 40, (1320 - x) / 40)};
  });

  const thuc = (kd: number) => 1 - 0.45 * kd; // vật mờ lại khi thiếu insulin
  const popTuy = pop(t, T.hormone);
  const tuyMo = sm(t, T.lack, 0.6);
  const popNha = pop(t, T.toBlood);
  const popDia = pop(t, 0.15);
  const thucAn = 1 - 0.55 * sm(t, T.break, 3.5);

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}} opacity={goc}>
      <defs>
        <linearGradient id="mach" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9e6" />
          <stop offset="1" stopColor="#ffd2cd" />
        </linearGradient>
      </defs>

      {/* mạch máu */}
      <g opacity={sm(t, 0.1, 0.6)}>
        <rect x={VX0} y={VY - 60} width={1060} height={120} rx={60} fill="url(#mach)" stroke="#e9a29c" strokeWidth={6} />
        <rect x={VX0} y={VY - 60} width={1060} height={120} rx={60} fill={AMBER} opacity={0.3 * duong} />
        {hongCau.map((r, i) => (
          <ellipse key={i} cx={r.x} cy={r.y} rx={22} ry={12} fill="#c9534b" opacity={0.5 * r.o} />
        ))}
      </g>

      {/* đĩa ăn */}
      <g transform={`translate(210 560) scale(${popDia}) translate(-210 -560)`}>
        <ellipse cx={210} cy={566} rx={140} ry={34} fill="#ffffff" stroke="#c7dcee" strokeWidth={6} />
        <g transform={`translate(210 560) scale(${thucAn}) translate(-210 -560)`}>
          <path d="M150 560 Q210 440 270 560 Z" fill="#fdf6e3" stroke="#d9c9a3" strokeWidth={4} />
          <circle cx={135} cy={548} r={24} fill="#5fa85a" />
          <circle cx={160} cy={534} r={20} fill="#6bb865" />
          <rect x={262} y={530} width={56} height={30} rx={14} fill="#a8683b" />
        </g>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${180 + i * 30} 440 q 12 -22 0 -44 q -12 -22 0 -44`} fill="none" stroke="#9bb4c9" strokeWidth={5} strokeLinecap="round" opacity={0.5 * thucAn * (0.5 + 0.5 * Math.sin(t * 2 + i))} />
        ))}
      </g>
      <Nhan x={210} y={650} t={t} at={T.plate} text={CHU.buaAn} />

      {/* nhà = tế bào */}
      <g transform={`translate(1600 640) scale(${popNha}) translate(-1600 -640)`}>
        <polygon points="1370,345 1600,225 1830,345" fill="#f3935a" stroke="#c9692f" strokeWidth={6} strokeLinejoin="round" />
        <rect x={1400} y={345} width={400} height={295} fill={nangLuong > 0 ? '#fff1c7' : '#fff7ec'} stroke="#e3b783" strokeWidth={8} />
        <rect x={1400} y={345} width={400} height={295} fill="#ffd54a" opacity={0.5 * nangLuong} />
        <rect x={1478} y={402} width={86} height={86} rx={8} fill={nangLuong > 0.3 ? '#ffd54a' : '#dcebf7'} stroke="#e3b783" strokeWidth={5} />
        <rect x={1640} y={402} width={86} height={86} rx={8} fill={nangLuong > 0.3 ? '#ffd54a' : '#dcebf7'} stroke="#e3b783" strokeWidth={5} />
        {/* cửa: thành trái, mở xoay vào trong */}
        <rect x={1388} y={405} width={28 * (1 - 0.88 * cuaMo)} height={130} rx={5} fill="#a7c4de" stroke="#6f8fae" strokeWidth={4} />
        <g opacity={1 - 0.9 * cuaMo}>
          <OKhoa x={1402} y={VY - 8} mo={moKhoa} ri={ri} rung={rung} />
        </g>
      </g>
      <Nhan x={1600} y={700} t={t} at={T.cell} text={CHU.teBao} size={44} />

      {/* các hạt glucose */}
      {[...hat1, ...hat2].map((p, i) => (p ? <HatGlucose key={i} x={p.x} y={p.y} trong={p.trong} t={t} /> : null))}

      {/* tuỵ và insulin */}
      <g opacity={(1 - 0.55 * tuyMo) * Math.min(1, popTuy)} transform={`translate(930 250) scale(${popTuy}) translate(-930 -250)`}>
        <path d="M780 255 C790 205 880 190 940 215 C1010 240 1050 232 1072 250 C1092 270 1040 292 980 286 C920 282 880 302 820 294 C790 291 775 276 780 255 Z" fill="#f7c873" stroke="#e0a43f" strokeWidth={6} strokeLinejoin="round" />
        <Chia x={880} y={250} s={0.55} op={0.8} />
        <Chia x={975} y={262} s={0.55} op={0.8} />
      </g>
      <Nhan x={760} y={270} t={t} at={T.pancreas} den={T.lack + 6} text={CHU.tuy} size={44} anchor="end" />
      <Nhan x={1130} y={238} t={t} at={T.insulin} den={T.key - 0.3} text={CHU.insulin} size={42} anchor="start" fill={KEY} />
      <Nhan x={1130} y={238} t={t} at={T.key} den={T.lack} text={CHU.insulinChiaKhoa} size={42} anchor="start" fill={KEY} />
      {[...cacChia, chiaMo].map((c, i) => (c && c.op > 0.01 ? <Chia key={i} x={c.x} y={c.y} rot={c.rot} op={c.op} /> : null))}

      {/* nhãn trong cảnh 1-2 */}
      <Nhan x={760} y={600} t={t} at={T.glucose} den={T.lack - 0.3} text={CHU.glucose} size={40} />
      <Nhan x={640} y={390} t={t} at={T.blood} den={T.pancreas} text={CHU.machMau} size={36} fill={MAU.chuPhu} />
      <g opacity={win(t, T.energy, T.but + 0.2, 0.4)}>
        <path d="M 905 318 L 880 358 L 902 358 L 888 400 L 930 346 L 906 346 Z" fill="#ffc933" stroke="#e0a100" strokeWidth={4} strokeLinejoin="round" />
        <text x={952} y={372} fontFamily={FONT} fontWeight={800} fontSize={42} fill={MAU.navy} stroke="#f6fafd" strokeWidth={9} paintOrder="stroke">{CHU.nangLuong}</text>
      </g>

      {/* cảnh 4: đường ứ lại */}
      <Nhan x={1140} y={372} t={t} at={T.pile} den={T.three - 0.2} text={CHU.duongU} size={40} fill="#c0561b" />
      <g transform={`translate(890 668) scale(${pop(t, T.thatIs)}) translate(-890 -668)`} opacity={Math.min(1, pop(t, T.thatIs)) * (1 - sm(t, T.three - 0.3, 0.4))}>
        <rect x={400} y={622} width={980} height={92} rx={28} fill="#ffffff" stroke={MAU.cam} strokeWidth={6} />
        <text x={890} y={684} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={MAU.navy}>{CHU.tieuDuong}</text>
      </g>
    </svg>
  );
};
