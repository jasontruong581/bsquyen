/* "Phố tế bào" (thế giới A của hướng hình v2): dòng sông mạch máu chạy ngang, xưởng tuỵ trên đồi bên trái, ngôi nhà tế bào ở cuối sông.
   Toạ độ thế giới (px ở độ phóng 1): lòng mạch y 720-1040 (tâm 880), cửa nhà ở x = 2500, xưởng tuỵ tâm (1200, 300), máng trượt hở chìa từ hộc dưới bụng xưởng (1590, 418) xuống lỗ ở thành mạch (khoảng 1806, 700).
   Năm lớp thị sai: trời 0,15 · xa 0,4 · giữa 0,7 · chủ thể 1,0 · tiền cảnh lá 1,3. Mọi thứ tính từ giây t (không giữ trạng thái giữa các khung). */
import {CHU} from '../canh/chu-tren-hinh';
import {popScale} from '../../src/dai/flat-math';
import {
  bezierAngle,
  bezierAt,
  ChiaKhoa,
  clamp01,
  HatBuiSang,
  HatGlucose,
  inView,
  Layer,
  MAU_TG,
  NhaTeBao,
  NhanTheGioi,
  OKhoa,
  smooth,
  TamCua,
  TheGioiDefs,
  tron,
  THI_SAI,
  TienCanh,
  XuongTuy,
  type Bez,
  type Cam,
  viewRect,
  type Pt,
} from '../../src/dai/the-gioi';
import {T} from '../canh/moc';
import {HOME} from './may-quay';
import {BanAn, BepNen, CuaMach, HoiNong} from './bua-an';
import {BienChiDuong, BIEN_BASE, BIEN_DANG, BienGo, DAY_NHA, NhaNho} from './bien-va-nha';
import {HANG, HAT_U, SO_HAT_BUA, moHoPhach, viTriHat, viTriHatU, xHang, yLan, DOOR_X} from './hat-pho';

/* ---------- hình học ---------- */
const LUMEN_Y = 880;
const KEY_Y = 840; // làn của chìa, nằm trên hai làn glucose
/** đường tâm của máng: sàn phẳng dưới hộc, dốc đứng ở giữa, cuối vẩy lên rồi mở ra lỗ ở thành mạch */
const BEZ: Bez = [
  {x: 1590, y: 418},
  {x: 1685, y: 430},
  {x: 1722, y: 675},
  {x: 1792, y: 642},
];
const LO_MACH = {x: 1806, y: 700}; // lỗ mở trên thành mạch, chìa rơi qua đây
const XUONG = {x: 1200, y: 300};
const OU = {x: 2433, y: KEY_Y}; // ổ khoá (tâm)
const MUI_CHIA = 77; // tâm chìa → đầu răng
const TAM_NHA = {x: DOOR_X, y: LUMEN_Y};
const CUA_SO = [
  {x: DOOR_X + 200, y: LUMEN_Y - 300},
  {x: DOOR_X + 430, y: LUMEN_Y - 300},
];
const nhinToi = (from: Pt, to: Pt): Pt => ({x: Math.max(-1, Math.min(1, (to.x - from.x) / 500)), y: Math.max(-1, Math.min(1, (to.y - from.y) / 350))});

/* ---------- mốc cảnh (theo lời đọc) ---------- */
const MO = {
  heroPop: 15.45,
  heroTruot: T.made - 0.05, // "tạo ra": chìa rời xưởng
  chamOng: 1.55, // thời gian trượt hết ống dẫn
  chamRoi: 0.35, // rơi vào lòng mạch
  troiDai: 1.15, // trôi tới ổ khoá
  cam: T.open - 0.32, // đầu răng chạm ổ khoá, bắt đầu vặn
  mo: T.open,
};
/** k = 0 chìa chính (đầu răng chạm ổ khoá: tâm cách ổ 90 px), k = 1, 2 chìa phụ chờ ở khoảng giữa mạch; dich = trễ so với chìa chính; xCuoi = tâm chìa khi dừng */
type ChiaDef = {k: number; dich: number; xCuoi: number; pop: number; vai: 'chinh' | 'cho' | 'thu' | 'tre'; ts?: number; dur?: number};
const CHIA: ChiaDef[] = [
  {k: 0, dich: 0, xCuoi: OU.x - 90, pop: MO.heroPop, vai: 'chinh'},
  {k: 1, dich: 0.62, xCuoi: 2150, pop: MO.heroTruot + 0.62 - 0.5, vai: 'cho'},
  {k: 2, dich: 1.22, xCuoi: 1985, pop: MO.heroTruot + 1.22 - 0.5, vai: 'cho'},
  // s4: băng chuyền chậm lại rồi trống. Chìa 'thu' tới ổ đã rỉ, rung mà không mở; chìa 'tre' xuống máng rất chậm rồi chìm vào đống đường.
  {k: 3, dich: 0, xCuoi: OU.x - 90, pop: 21.9, vai: 'thu', ts: 22.4, dur: 1.9},
  {k: 4, dich: 0, xCuoi: 2150, pop: 23.4, vai: 'tre', ts: 23.9, dur: 3.4},
];
/** giây chìa 'thu' chạm ổ khoá và bắt đầu thử */
const T_THU = 25.9;

type Pose = {x: number; y: number; goc: number; s: number; op: number};
/** tâm chìa theo giây: pop ở miệng xưởng → trượt ống dẫn → rơi vào mạch → trôi tới ổ (chìa chính vặn ổ rồi tan, chìa phụ chờ rồi tan) */
const chiaPose = (c: ChiaDef, t: number): Pose | null => {
  if (t < c.pop) return null;
  const ts = c.ts ?? MO.heroTruot + c.dich;
  const dur = c.dur ?? MO.chamOng;
  const s = Math.min(1, popScale(t - c.pop));
  const A = BEZ[0];
  if (t < ts) return {x: A.x, y: A.y + 4 * Math.sin(t * 3 + c.k), goc: bezierAngle(BEZ, 0), s, op: 1};
  const te = ts + dur;
  if (t < te) {
    const u = Math.pow((t - ts) / dur, 1.7);
    const p = bezierAt(BEZ, u);
    return {...p, goc: bezierAngle(BEZ, u), s: 1, op: 1};
  }
  const tf = te + MO.chamRoi;
  const B = BEZ[3];
  const xv0 = B.x + 40;
  if (t < tf) {
    // rời mép máng theo hướng vẩy, dựng đứng khi chui qua lỗ thành mạch, rồi nằm ngang trong lòng mạch
    const e = smooth((t - te) / MO.chamRoi);
    const g1 = bezierAngle(BEZ, 1);
    return {x: B.x + 40 * e, y: B.y + (KEY_Y - B.y) * e, goc: g1 * (1 - e) + 90 * Math.sin(Math.PI * e), s: 1, op: 1};
  }
  const p = clamp01((t - tf) / MO.troiDai);
  const x = xv0 + (c.xCuoi - xv0) * (1 - Math.pow(1 - p, 1.7));
  const y = KEY_Y + 6 * Math.sin(2 * Math.PI * 0.9 * t + c.k) * (1 - p) + 3 * Math.sin(t * 2.2 + c.k) * p;
  if (c.vai === 'cho') {
    const op = 1 - smooth((t - 22.4) / 0.9);
    return op <= 0 ? null : {x, y, goc: 0, s: 1, op};
  }
  if (c.vai === 'tre') {
    const op = 1 - smooth((t - (tf + 0.2)) / 0.7);
    return op <= 0 ? null : {x, y, goc: 0, s: 1, op};
  }
  if (c.vai === 'thu') {
    // thử ổ rỉ: đầu răng đẩy vào, chìa rung lắc, không vặn được, rồi lùi ra và chìm
    const a = t - T_THU;
    if (a < 0) return {x, y, goc: 0, s: 1, op: 1};
    const rung = Math.exp(-a * 0.9);
    const lui = smooth((a - 1.5) / 0.7);
    const op = 1 - smooth((a - 1.9) / 0.6);
    return op <= 0 ? null : {x: x - 8 * Math.abs(Math.sin(a * 7)) * rung - 90 * lui, y, goc: 14 * Math.sin(a * 11) * rung, s: 1, op};
  }
  // chìa chính: đầu răng vào ổ rồi vặn quanh đầu răng (đầu chìa nhấc lên), sau đó tan
  const tw = smooth((t - MO.cam) / (MO.mo - MO.cam));
  const goc = 50 * tw;
  const tip = {x: x + MUI_CHIA, y};
  const a = (goc * Math.PI) / 180;
  const cx = tip.x - MUI_CHIA * Math.cos(a);
  const cy = tip.y - MUI_CHIA * Math.sin(a);
  const op = 1 - smooth((t - 21.4) / 0.4);
  return op <= 0 ? null : {x: cx, y: cy, goc, s: 1, op};
};

/* ---------- glucose ---------- */
const tRoi = (g: {col: number; lane: number}) => 21.3 + 0.13 * g.col + 0.05 * g.lane;
const xCuoiNha = (g: {col: number}) => 2590 + 74 * (6 - g.col);
const VAN_TOC_VAO = 560;
const glucosePos = (g: (typeof HANG)[number], t: number) => {
  const tr = tRoi(g);
  const x0 = xHang(g.col);
  const knock = g.col === 0 ? 7 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * (t * 0.7 + g.lane * 0.31))), 6) : 0;
  const x = t < tr ? x0 + knock : Math.min(xCuoiNha(g), x0 + VAN_TOC_VAO * (t - tr));
  const trong = x > DOOR_X + 60;
  const bob = trong ? 3 * Math.sin(t * 2.4 + g.i) : 2.5 * Math.sin((2 * Math.PI * t) / 2.6 + g.i);
  return {x, y: yLan(g.lane) + bob, trong, tVao: tr + (DOOR_X + 60 - x0) / VAN_TOC_VAO};
};

/** số hạt đã vào nhà tại giây t */
const soVao = (t: number) => HANG.reduce((n, g) => n + (t >= glucosePos(g, t).tVao ? 1 : 0), 0);

const AMBIENT = Array.from({length: 9}, (_, i) => ({i, y: [932, 1000, 966][i % 3] + ((i * 7) % 12), x0: (i * 2300) / 9, v: 120 + (i % 3) * 25}));
const BC = Array.from({length: 9}, (_, i) => ({i, y: 750 + ((i * 53) % 270), x0: (i * 3000) / 9, v: 85 + (i % 4) * 12, r: 26 + (i % 3) * 4}));

/* ---------- phong cảnh tĩnh ---------- */
const NhaXa = ({x, y, k = 1, sang = 0.7}: {x: number; y: number; k?: number; sang?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-60} y={-80} width={120} height={80} fill="#f4deba" />
    <polygon points="-74,-80 0,-136 74,-80" fill="#edb58a" />
    <rect x={-36} y={-58} width={22} height={26} rx={5} fill="#ffe29a" opacity={sang} />
    <rect x={14} y={-58} width={22} height={26} rx={5} fill="#ffe29a" opacity={sang} />
  </g>
);
const Cay = ({x, y, k = 1, mau = '#bccf93'}: {x: number; y: number; k?: number; mau?: string}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-9} y={-96} width={18} height={96} rx={6} fill="#c99a63" />
    <circle cx={0} cy={-128} r={66} fill={mau} />
    <circle cx={-20} cy={-148} r={28} fill="#fff" opacity={0.16} />
  </g>
);
/** Bụi lá: các phiến lá nhọn xoè từ một gốc, dài ngắn và nghiêng khác nhau (không dùng cặp hai hình tròn) */
const LA_BUI = [
  {goc: -58, dai: 0.95, rong: 0.34, mau: '#a6c27f'},
  {goc: -27, dai: 1.7, rong: 0.4, mau: '#b6cd8e'},
  {goc: 4, dai: 2.3, rong: 0.44, mau: '#a6c27f'},
  {goc: 31, dai: 1.35, rong: 0.38, mau: '#b6cd8e'},
  {goc: 64, dai: 0.8, rong: 0.3, mau: '#a6c27f'},
];
const BUI_CAY = (x: number, y: number, r: number, key: string) => (
  <g key={key} transform={`translate(${x} ${y + r * 0.8})`}>
    {LA_BUI.map((l, i) => {
      const h = l.dai * r;
      const w = l.rong * r;
      return <path key={i} d={`M 0 0 C ${-w} ${-h * 0.3} ${-w * 0.5} ${-h * 0.8} 0 ${-h} C ${w * 0.5} ${-h * 0.8} ${w} ${-h * 0.3} 0 0 Z`} transform={`rotate(${l.goc})`} fill={l.mau} stroke={MAU_TG.navy} strokeWidth={4.5} strokeLinejoin="round" />;
    })}
  </g>
);

const TroiXa = () => (
  <>
    <rect x={-1500} y={-300} width={6000} height={1900} fill="url(#tg-troi)" />
    <circle cx={900} cy={140} r={520} fill="url(#tg-bokeh)" opacity={0.6} />
    <circle cx={2300} cy={60} r={420} fill="url(#tg-bokeh)" opacity={0.5} />
    {[
      [300, 420, 130],
      [1400, 300, 190],
      [2000, 520, 110],
      [2900, 360, 170],
      [3600, 480, 120],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.22} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} />
    ))}
  </>
);
const NenXa = () => (
  <>
    <path d="M -1200 790 C -700 600 -300 640 100 700 S 800 560 1300 640 S 2200 540 2800 650 S 3800 560 4600 720 V 1500 H -1200 Z" fill="#f1d8b4" />
    {[300, 1000, 1850, 2650, 3350].map((x, i) => (
      <NhaXa key={x} x={x} y={730 + (i % 2) * 14} k={1.5} />
    ))}
    <path d="M -1200 880 C -600 760 -100 800 400 840 S 1400 720 2000 800 S 3000 720 3800 820 S 4400 800 4600 840 V 1500 H -1200 Z" fill="#ebcba0" />
  </>
);
const NenGiua = () => (
  <>
    <path d="M -1200 920 C -500 780 100 760 600 820 S 1500 700 2200 780 S 3100 720 3800 800 S 4300 820 4600 800 V 1600 H -1200 Z" fill="#e6bf86" />
    {[
      [250, 800, 1.1],
      [540, 820, 0.9],
      [1750, 760, 1.2],
      [2080, 790, 0.95],
      [2480, 770, 1.05],
      [3100, 760, 1.2],
      [3420, 790, 0.9],
    ].map(([x, y, k], i) => (
      <Cay key={i} x={x} y={y} k={k} mau={i % 3 === 1 ? '#d6cb8d' : '#bccf93'} />
    ))}
    <NhaXa x={2850} y={780} k={1.9} sang={0.55} />
  </>
);

/* ---------- cảnh chính ---------- */
const MachMau = ({t, x0, x1}: {t: number; x0: number; x1: number}) => {
  const ho = moHoPhach(t);
  const L = -2700;
  return (
    <g>
      <defs>
        <linearGradient id="pho-lumen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tron('#ffeee8', '#fdd9a0', ho)} />
          <stop offset="1" stopColor={tron('#f7c9c0', '#eeae52', ho)} />
        </linearGradient>
      </defs>
      {/* đất dưới sông */}
      <rect x={L} y={1060} width={7000} height={700} fill="url(#tg-dat)" />
      {[
        [200, 1180, 34],
        [820, 1260, 26],
        [1500, 1190, 38],
        [2150, 1280, 28],
        [2900, 1200, 36],
        [-300, 1230, 30],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r * 1.5} ry={r} fill="#e1c196" stroke="#cda878" strokeWidth={4} />
      ))}
      {/* thành mạch */}
      <rect x={L} y={680} width={2512 - L} height={400} fill={MAU_TG.thanhMach} stroke={MAU_TG.navy} strokeWidth={5} />
      {Array.from({length: 56}, (_, i) => {
        const x = -2600 + i * 92;
        return x > x0 - 100 && x < x1 + 100 ? (
          <g key={i}>
            <ellipse cx={x} cy={700} rx={30} ry={7} fill="#d98c84" />
            <ellipse cx={x + 40} cy={1060} rx={30} ry={7} fill="#d98c84" />
          </g>
        ) : null;
      })}
      <rect x={L} y={720} width={2500 - L} height={320} fill="url(#pho-lumen)" stroke={MAU_TG.navy} strokeWidth={4} />
      <rect x={L} y={720} width={2500 - L} height={34} fill="#b8514b" opacity={0.18} />
      {ho > 0.01 && <rect x={L} y={724} width={2500 - L} height={312} fill="#e8902a" opacity={0.2 * ho} />}
      {/* vệt dòng chảy */}
      {[760, 880, 985].map((y, i) => (
        <path key={y} d={`M ${L} ${y} H 2490`} stroke="#fff" strokeOpacity={0.55 * (1 - 0.5 * ho)} strokeWidth={5} strokeLinecap="round" strokeDasharray="70 180" strokeDashoffset={-(t * (150 + i * 30) * (1 - 0.8 * ho))} />
      ))}
    </g>
  );
};

const BoDoi = () => (
  <g>
    <path d="M -700 700 C -300 640 100 560 600 500 C 900 455 1000 448 1200 448 L 1500 448 C 1760 470 1900 600 2010 680 L 2512 680 V 720 L -700 720 Z" fill="url(#tg-doi)" stroke={MAU_TG.navy} strokeWidth={5} strokeLinejoin="round" />
    {BUI_CAY(760, 520, 46, 'b1')}
    {BUI_CAY(1820, 570, 50, 'b2')}
    {BUI_CAY(300, 560, 40, 'b3')}
    {BUI_CAY(2330, 640, 38, 'b4')}
    {/* hàng rào trên bờ gần nhà */}
    {Array.from({length: 8}, (_, i) => (
      <g key={i}>
        <rect x={2130 + i * 44} y={612} width={16} height={68} rx={4} fill="#fdf0d4" stroke={MAU_TG.navy} strokeWidth={4} />
      </g>
    ))}
    <rect x={2120} y={634} width={352} height={12} rx={4} fill="#fdf0d4" stroke={MAU_TG.navy} strokeWidth={4} />
    {/* bệ xưởng */}
    <rect x={840} y={424} width={580} height={34} rx={10} fill="#d9b27a" stroke={MAU_TG.navy} strokeWidth={4.5} />
  </g>
);

/* Máng trượt hở: hai thanh ray mảnh + lòng máng nông + thanh ngang + chân chống, nhìn từ trên xuống dọc đường BEZ. Bề ngang tổng cộng dưới 40 px. */
const W_MANG = 13; // nửa khoảng cách giữa hai tâm ray
const mauMang = (() => {
  const N = 72;
  const diem = Array.from({length: N + 1}, (_, i) => {
    const u = i / N;
    const c = bezierAt(BEZ, u);
    const a = (bezierAngle(BEZ, u) * Math.PI) / 180;
    return {c, n: {x: -Math.sin(a), y: Math.cos(a)}};
  });
  const bien = (dau: number) => diem.map(({c, n}) => ({x: c.x + dau * W_MANG * n.x, y: c.y + dau * W_MANG * n.y}));
  const duong = (p: Pt[]) => p.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
  const xa = bien(-1); // ray phía xa (bên trên/phải)
  const gan = bien(1); // ray phía gần (bên dưới/trái)
  // thanh ngang cách đều theo độ dài cung
  const ngang: [Pt, Pt][] = [];
  let dai = 0;
  for (let i = 1; i <= N; i++) {
    dai += Math.hypot(diem[i].c.x - diem[i - 1].c.x, diem[i].c.y - diem[i - 1].c.y);
    if (dai >= 30) {
      ngang.push([xa[i], gan[i]]);
      dai = 0;
    }
  }
  return {xa: duong(xa), gan: duong(gan), san: `${duong(xa)} ${duong(gan.slice().reverse()).replace('M', 'L')} Z`, ngang};
})();
/** chân chống: u trên đường BEZ, y chạm đất (sườn đồi hoặc mép thành mạch) */
const CHAN_MANG = [
  {u: 0.1, dat: 462},
  {u: 0.5, dat: 680},
  {u: 0.86, dat: 680},
];
const MangTruot = () => (
  <g>
    {/* chân chống (phía sau máng) */}
    {CHAN_MANG.map(({u, dat}) => {
      const c = bezierAt(BEZ, u);
      return (
        <g key={u}>
          <rect x={c.x - 6} y={c.y} width={12} height={dat - c.y} rx={3} fill="#e3b783" stroke={MAU_TG.navy} strokeWidth={4.5} />
          <rect x={c.x - 20} y={dat - 9} width={40} height={9} rx={4} fill="#e3b783" stroke={MAU_TG.navy} strokeWidth={4.5} />
        </g>
      );
    })}
    {/* ray xa */}
    <path d={mauMang.xa} fill="none" stroke={MAU_TG.navy} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    <path d={mauMang.xa} fill="none" stroke="#f4d3ae" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    {/* lòng máng */}
    <path d={mauMang.san} fill="#b9d6ee" stroke="none" />
    {mauMang.ngang.map(([p, q], i) => (
      <path key={i} d={`M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${q.x.toFixed(1)} ${q.y.toFixed(1)}`} stroke={MAU_TG.navy} strokeWidth={4.5} strokeLinecap="round" opacity={0.55} />
    ))}
    {/* ray gần */}
    <path d={mauMang.gan} fill="none" stroke={MAU_TG.navy} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    <path d={mauMang.gan} fill="none" stroke="#f4d3ae" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    {/* lỗ mở trên thành mạch: chìa rơi qua đây */}
    <ellipse cx={LO_MACH.x} cy={LO_MACH.y} rx={52} ry={11} fill="#a8453f" stroke={MAU_TG.navy} strokeWidth={4.5} />
    {/* hộc ra chìa dưới bụng xưởng: chìa hiện ra ở miệng hộc rồi mới trượt */}
    <rect x={1470} y={340} width={148} height={100} rx={18} fill="#c98f2b" stroke={MAU_TG.navy} strokeWidth={5} />
    <rect x={1486} y={356} width={116} height={68} rx={12} fill="#7a5320" />
    <path d="M 1490 348 H 1590" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const PhoTeBao = ({t, cam}: {t: number; cam: Cam}) => {
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 120) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);
  const vr = viewRect(cam, 1, HOME);
  const chia = CHIA.map((c) => ({c, p: chiaPose(c, t)}));
  const hero = chia[0].p;
  const vao = soVao(t - 0.25);
  // lời "thiếu insulin" (đầu s4): đèn dịu xuống, mi sụp, cửa đóng lại, ổ khoá rỉ quay lại
  const dim = smooth((t - T.lack) / 1.8);
  const sang1 = smooth(clamp01((vao - 1) / 3)) * (1 - 0.45 * dim);
  const sang2 = smooth(clamp01((vao - 4) / 3)) * (1 - 0.45 * dim);
  const gianSang = Math.max(smooth(clamp01((t - 20.95) / 0.7)) * 0.55, smooth(clamp01(vao / 7)));
  const dongCua = smooth((t - 23.9) / 0.6);
  const cuaMo = smooth(clamp01((t - 20.95) / 0.5)) * (1 - dongCua);
  const oMo = t < 23 ? smooth(clamp01((t - MO.mo) / 0.28)) : 0;
  const oOp = t < 23 ? 1 - smooth(clamp01((t - 21.25) / 0.4)) : smooth((t - 23.9) / 0.5);
  const ri = smooth((t - 24.2) / 1.6);
  const rungThu = t > T_THU && t < T_THU + 2.2 ? 2.4 * Math.sin(70 * (t - T_THU)) * Math.exp(-(t - T_THU) * 1.4) : 0;
  const rungOKhoa = t > MO.cam - 0.05 && t < MO.cam + 0.5 ? 2.2 * Math.sin(80 * (t - MO.cam)) * Math.exp(-(t - MO.cam) * 5) : rungThu;
  const heroNhin = hero ? hero : {x: OU.x, y: OU.y};
  const nhinNha = nhinToi({x: DOOR_X + 300, y: LUMEN_Y - 300}, heroNhin);
  const nhinGlu = t < MO.mo ? {x: 1, y: -0.25} : {x: 0.3, y: -0.5};
  const ringP = clamp01((t - MO.mo) / 0.55);
  const aDen = smooth((t - 10.4) / 1.0) * (1 - smooth((t - 23.0) / 0.8)); // đường trôi sẵn trong máu
  const bcOp = 1 - smooth((t - 25.6) / 1.0);
  const nhipXuong = 1 - 0.75 * smooth((t - T.lack) / 2.0);

  return (
    <>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
          <TroiXa />
        </Layer>
        <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
          <NenXa />
        </Layer>
        <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
          <NenGiua />
        </Layer>
        <Layer cam={cam} f={THI_SAI.giua} home={HOME} hop={{x0: -2100, y0: -260, x1: 150, y1: 1140}}>
          <BepNen />
        </Layer>
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
          <BoDoi />
          <MachMau t={t} x0={vr.x0} x1={vr.x1} />
          {ok(-1850, 380, -1100, 700) && <BanAn t={t} />}
          {ok(-780, 600, -500, 760) && <CuaMach />}
          {/* dãy nhà tế bào nhỏ ngủ gật bên bờ dưới sông */}
          {/* trong lúc máy quay lùi (26 - 29 s) các nhà còn ở sát đáy khung, nơi có phụ đề: hiện dần khi đã được nâng lên khỏi vùng này */}
          <g opacity={t < 25 ? 1 : t < 28.4 ? 1 - smooth((t - 25) / 0.6) : smooth((t - 28.4) / 0.9)}>
            {DAY_NHA.map((x, i) => ok(x - 160, 1200, x + 160, 1480) && <NhaNho key={x} x={x} t={t} seed={i} />)}
          </g>
          {/* biển chỉ đường ba dạng bệnh (s5) */}
          {t >= BIEN_DANG[0].tu && BIEN_DANG.map((b) => ok(b.x - 200, 1150, b.x + 200, 1520) && <BienChiDuong key={b.text} x={b.x} base={BIEN_BASE} text={b.text} tu={b.tu} t={t} />)}
          {/* hồng cầu trôi (đĩa tròn, mờ) */}
          {bcOp > 0.01 &&
            BC.map((b) => {
              const x = ((b.x0 + b.v * t) % 3000) - 600;
              if (x > 2420 || !ok(x - 40, b.y - 30, x + 40, b.y + 30)) return null;
              const o = Math.min(1, (2420 - x) / 120) * 0.5 * bcOp;
              return (
                <g key={b.i} transform={`translate(${x.toFixed(1)} ${(b.y + 10 * Math.sin(t * 0.9 + b.i)).toFixed(1)}) rotate(${(t * 12 + b.i * 40) % 360})`} opacity={o}>
                  <ellipse rx={b.r} ry={b.r * 0.62} fill={MAU_TG.hongCau} />
                  <ellipse rx={b.r * 0.45} ry={b.r * 0.26} fill="#f2a29d" opacity={0.7} />
                </g>
              );
            })}
          {ok(800, 80, 1700, 480) && (
            <g transform={`translate(${XUONG.x} ${XUONG.y})`}>
              <XuongTuy t={t} nhip={nhipXuong} mieng={false} />
            </g>
          )}
          <MangTruot />
          {ok(2400, 180, 3300, 1260) && (
            <g transform={`translate(${TAM_NHA.x} ${TAM_NHA.y})`}>
              <NhaTeBao t={t} sang1={sang1} sang2={sang2} gianSang={gianSang * (1 - 0.25 * dim)} nhin={nhinNha} ton={dim * 0.8} />
            </g>
          )}
          {/* biển gỗ cắm bờ sông (s4) */}
          {t >= T.thatIs && <BienGo t={t} />}
          {/* glucose chạy trong mạch phía xa, chậm dần rồi nhoà vào hàng chờ */}
          {aDen > 0.01 &&
            AMBIENT.map((a) => {
              const x = ((a.x0 + a.v * t) % 2300) - 400;
              if (!ok(x - 40, a.y - 40, x + 40, a.y + 40)) return null;
              const o = Math.min(1, (x + 400) / 150, (1930 - x) / 200) * aDen;
              return o > 0.02 ? <HatGlucose key={a.i} x={x} y={a.y + 12 * Math.sin(t * 1.1 + a.i)} t={t} seed={a.i + 20} nhin={{x: 1, y: 0}} op={o} /> : null;
            })}
          {/* đường ứ kín sông (s4): dồn từ cửa nhà ngược về sau */}
          {t >= 23.4 &&
            HAT_U.map((h) => {
              const p = viTriHatU(h, t);
              if (!p || !ok(p.x - 50, p.y - 50, p.x + 50, p.y + 50)) return null;
              return <HatGlucose key={h.n} x={p.x} y={p.y} t={t} seed={h.n + 40} nhin={{x: 0.7, y: 0.1}} op={p.op} />;
            })}
          {/* hàng glucose: tách ra từ bữa ăn, vào cửa mạch, trôi tới cửa nhà xếp hàng, rồi ùa vào nhà */}
          {HANG.map((g) => {
            const pre = t < tRoi(g) ? viTriHat(g, t) : undefined;
            if (pre === null) return null;
            if (pre) {
              if (!ok(pre.x - 60, pre.y - 60, pre.x + 60, pre.y + 60)) return null;
              // hạt thượng nguồn hiện dần sau khi máy quay rời cận đĩa ăn, để đáy khung (chỗ phụ đề) không có hạt
              const opThuong = g.i < SO_HAT_BUA ? 1 : smooth((t - 4.7) / 0.5);
              if (opThuong < 0.02) return null;
              return <HatGlucose key={g.i} x={pre.x} y={pre.y} t={t} seed={g.i} nhin={pre.nhin} co={pre.s} op={opThuong} sang={g.i === 0 ? smooth((t - T.energy) / 0.25) * (1 - smooth((t - T.energy - 0.9) / 0.6)) * 0.9 : 0} />;
            }
            const p = glucosePos(g, t);
            if (!ok(p.x - 60, p.y - 60, p.x + 60, p.y + 60)) return null;
            const nhin = p.trong ? {x: 0.2, y: -0.7} : nhinGlu;
            return <HatGlucose key={g.i} x={p.x} y={p.y} t={t} seed={g.i} nhin={nhin} sang={p.trong ? smooth(clamp01((t - p.tVao) / 0.5)) * (1 - 0.5 * dim) : 0} />;
          })}
          {/* chìa phụ rồi chìa chính (vẽ trước ổ khoá để đầu răng "chui" vào ổ) */}
          {chia
            .slice()
            .reverse()
            .map(({c, p}) => (p ? <ChiaKhoa key={c.k} x={p.x} y={p.y} goc={p.goc} s={p.s} op={p.op} t={t} seed={c.k + 5} nhin={{x: 1, y: 0.1}} sang={c.vai === 'tre' || c.vai === 'thu' ? 0.2 : 0.4} /> : null))}
          <TamCua x={DOOR_X} y={LUMEN_Y} mo={cuaMo} />
          <g opacity={oOp}>
            <OKhoa x={OU.x} y={OU.y} mo={oMo} rung={rungOKhoa} ri={ri} />
          </g>
          {/* vòng sáng khi ổ khoá bật */}
          {ringP > 0 && ringP < 1 && t < 23 && <circle cx={OU.x} cy={OU.y} r={40 + 150 * smooth(ringP)} fill="none" stroke={MAU_TG.insulinSang} strokeWidth={10 * (1 - ringP)} opacity={0.9 * (1 - ringP)} />}
          {/* năng lượng: tia sáng bay từ hạt vừa vào nhà lên hai cửa sổ */}
          {HANG.map((g) => {
            const te = glucosePos(g, t).tVao + 0.15;
            const a = (t - te) / 0.9;
            if (a <= 0 || a >= 1) return null;
            const p = glucosePos(g, t);
            const w = CUA_SO[g.col < 3 ? 0 : 1];
            const e = smooth(a);
            const x = p.x + (w.x - p.x) * e;
            const y = p.y - 70 + (w.y - (p.y - 70)) * e;
            return <path key={g.i} d="M 0 -13 L 4 -4 L 13 0 L 4 4 L 0 13 L -4 4 L -13 0 L -4 -4 Z" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a * 120})`} fill="#ffd54a" stroke="#c97a00" strokeWidth={2.5} opacity={Math.sin(Math.PI * a)} />;
          })}
        </Layer>
        {t < 9 && (
          <Layer cam={cam} f={THI_SAI.tien} home={HOME}>
            <HoiNong t={t} goc={{x: HOI_GOC.x, y: HOI_GOC.y}} />
          </Layer>
        )}
        <TienCanh t={t} cam={cam} home={HOME} />
        <HatBuiSang t={t} cam={cam} home={HOME} />
      </svg>
    </>
  );
};

/** gốc hơi nóng trong toạ độ lớp tiền cảnh 1,3: đặt sao cho khớp bát cơm lúc đầu cảnh (máy quay ở HOME + (-1520 - 1500, ...)) */
const HOI_GOC = {x: -2471, y: 470};

/** Nhãn gắn toạ độ thế giới (tối đa 2 cùng lúc): đặt trong một <svg> phủ riêng, trên cảnh */
export const NHAN_S3 = [
  {text: CHU.teBao, tu: T.cell, den: 14.85},
  {text: CHU.insulin, tu: T.insulin, den: T.insulin + 2.8},
  {text: CHU.tuy, tu: T.pancreas, den: T.pancreas + 1.5},
  {text: CHU.insulinChiaKhoa, tu: T.key, den: T.key + 1.5},
];

export const NhanS3 = ({t, cam}: {t: number; cam: Cam}) => {
  const heroPos = (tt: number): Pt => {
    const p = chiaPose(CHIA[0], tt) ?? {x: OU.x - 90, y: KEY_Y};
    return {x: p.x - 30, y: p.y - 30};
  };
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: DOOR_X + 130, y: LUMEN_Y - 200}} lech={{x: -150, y: -215}} text={CHU.teBao} tu={NHAN_S3[0].tu} den={NHAN_S3[0].den} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={heroPos} lech={{x: 70, y: -120}} text={CHU.insulin} tu={NHAN_S3[1].tu} den={NHAN_S3[1].den} mau="#1b5fa0" />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: XUONG.x - 120, y: XUONG.y - 90}} lech={{x: -110, y: -150}} text={CHU.tuy} tu={NHAN_S3[2].tu} den={NHAN_S3[2].den} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={heroPos} lech={{x: -90, y: -85}} text={CHU.insulinChiaKhoa} tu={NHAN_S3[3].tu} den={NHAN_S3[3].den} mau="#1b5fa0" />
    </svg>
  );
};
