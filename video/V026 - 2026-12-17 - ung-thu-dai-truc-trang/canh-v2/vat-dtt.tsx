/* Vật vẽ riêng của V026 "Ung thư đại trực tràng": ruột già nhìn toàn cảnh (đường giữa có toạ độ để đặt polyp và cho ống soi chạy theo),
   lát cắt thành ruột có polyp lớn dần, vòng dây cắt polyp, thước tuổi, vài biểu tượng (giọt máu, cân, pin, xe, nhà, ADN, máy chụp cắt lớp).
   Biểu tượng chung (điện thoại 115, chú ý, bác sĩ, lọ mẫu, tờ lịch, ống soi, thuốc lá, ly...) lấy lại từ vat-hp.tsx của V025. Toạ độ trên khung 1920x1080. */
import {FONT} from '../../src/common/overlays';
import {CAM, DO, KEM, NAVY, XANH_LA} from './ve-chung';

export {BacSi, ChuY, DienThoai, DiaCau, DongHoCat, KinhLup, LoMau, Ly, OngNoiSoi, ThuocLa, ToLich, XucXich} from '../../V025 - 2026-12-17 - hp-va-ung-thu-da-day/canh-v2/vat-hp';

const NET = {stroke: NAVY, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const HONG_RUOT = '#f2aaa0';
export const VIEN_RUOT = '#cf7d72';
export const MAU_POLYP = '#e98a6e';

/* ---------- ruột già toàn cảnh ---------- */
type P = [number, number];
/** Đường giữa ruột già (manh tràng dưới trái → đại tràng lên → ngang → xuống → sigma → trực tràng), các đoạn Bézier bậc ba, khung gốc 1100x760 quanh (0,0) */
const DOAN: [P, P, P, P][] = [
  [[-380, 300], [-400, 160], [-400, 0], [-380, -150]], // đại tràng lên
  [[-380, -150], [-370, -300], [-250, -300], [-120, -250]], // góc gan
  [[-120, -250], [0, -200], [120, -210], [260, -270]], // đại tràng ngang (võng nhẹ)
  [[260, -270], [400, -320], [420, -180], [400, -60]], // góc lách
  [[400, -60], [385, 80], [400, 160], [370, 230]], // đại tràng xuống
  [[370, 230], [330, 320], [180, 260], [130, 320]], // sigma
  [[130, 320], [90, 370], [80, 400], [80, 460]], // trực tràng
];
const bez = ([a, b, c, d]: [P, P, P, P], u: number): P => {
  const v = 1 - u;
  return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]];
};
/** Điểm mẫu dày dọc đường giữa và độ dài tích luỹ (tính một lần) */
const MAU_DIEM: P[] = DOAN.flatMap((d, i) => Array.from({length: 40}, (_, j) => bez(d, j / 40)).concat(i === DOAN.length - 1 ? [d[3]] : []));
const DAI: number[] = MAU_DIEM.reduce<number[]>((acc, p, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + Math.hypot(p[0] - MAU_DIEM[i - 1][0], p[1] - MAU_DIEM[i - 1][1]));
  return acc;
}, []);
const TONG_DAI = DAI[DAI.length - 1];
export const DUONG_RUOT = DOAN.map((d, i) => `${i === 0 ? `M ${d[0][0]} ${d[0][1]} ` : ''}C ${d[1][0]} ${d[1][1]}, ${d[2][0]} ${d[2][1]}, ${d[3][0]} ${d[3][1]}`).join(' ');

/** Điểm và góc (độ) trên đường giữa ở phân số độ dài u (0 = manh tràng, 1 = hậu môn) */
export const diemRuot = (u: number): {x: number; y: number; goc: number} => {
  const L = Math.max(0, Math.min(1, u)) * TONG_DAI;
  let i = DAI.findIndex((d) => d >= L);
  if (i <= 0) i = 1;
  const a = MAU_DIEM[i - 1];
  const b = MAU_DIEM[i];
  const f = (L - DAI[i - 1]) / Math.max(1e-6, DAI[i] - DAI[i - 1]);
  return {x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, goc: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI};
};
/** Đường gấp khúc theo đường giữa từ u0 tới u1 */
const doanRuot = (u0: number, u1: number, n = 60) =>
  Array.from({length: n + 1}, (_, i) => diemRuot(u0 + ((u1 - u0) * i) / n))
    .map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

/** Polyp nhỏ trên thành ruột: cuống + đầu tròn. `p` 0..1 là độ lớn. `kieu`: 'thuong' hồng, 'tuyen' cam đậm, 'ac' đỏ sần. */
export const Polyp = ({x = 0, y = 0, goc = 0, s = 1, p = 1, kieu = 'thuong'}: {x?: number; y?: number; goc?: number; s?: number; p?: number; kieu?: 'thuong' | 'tuyen' | 'ac'}) => {
  if (p <= 0) return null;
  const mau = kieu === 'ac' ? '#b8322a' : kieu === 'tuyen' ? '#d9673f' : MAU_POLYP;
  const r = 26 * p;
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`}>
      <path d={`M ${-9 * p} 0 C ${-8 * p} ${-14 * p}, ${8 * p} ${-14 * p}, ${9 * p} 0`} fill={mau} stroke="#8c3b2b" strokeWidth={4} />
      {kieu === 'ac' ? (
        <path d={`M ${-r} ${-r} q ${r * 0.3} ${-r * 0.9} ${r * 0.8} ${-r * 0.7} q ${r * 0.5} ${-r * 0.6} ${r * 0.9} ${-r * 0.1} q ${r * 0.6} ${r * 0.3} ${r * 0.3} ${r * 0.9} q ${-r} ${r * 0.4} ${-r * 2} ${-r * 0.1} Z`} fill={mau} stroke="#7a2019" strokeWidth={4} />
      ) : (
        <circle cx={0} cy={-r - 8 * p} r={r} fill={mau} stroke="#8c3b2b" strokeWidth={4} />
      )}
      {kieu !== 'ac' && <circle cx={-r * 0.35} cy={-r * 1.35 - 8 * p} r={r * 0.25} fill="#fff" opacity={0.45} />}
    </g>
  );
};

/** Ruột già toàn cảnh, tâm ở (0,0), khung khoảng 900x800. `veP` 0..1 vẽ dần. `polyp`: danh sách {u, p, kieu, ben} đặt trên thành ruột. `soi` 0..1: ống soi đã luồn từ hậu môn tới (1 - soi). */
export const RuotGia = ({t = 0, veP = 1, polyp = [], soi = 0, sang = 1, nhan}: {t?: number; veP?: number; polyp?: {u: number; p: number; kieu?: 'thuong' | 'tuyen' | 'ac'; ben?: 1 | -1}[]; soi?: number; sang?: number; nhan?: {u: number; text: string; dx?: number; dy?: number; op: number}[]}) => {
  const L = 2400;
  const dash = {strokeDasharray: `${L} ${L}`, strokeDashoffset: L * (1 - veP)};
  const nep = Array.from({length: 34}, (_, i) => (i + 0.5) / 34).filter((u) => u < veP && u < 0.93);
  const uDau = 1 - soi;
  const dau = diemRuot(uDau);
  return (
    <g>
      <path d={DUONG_RUOT} fill="none" stroke={VIEN_RUOT} strokeWidth={104} strokeLinecap="round" {...dash} />
      <path d={DUONG_RUOT} fill="none" stroke={HONG_RUOT} strokeWidth={88} strokeLinecap="round" {...dash} />
      <path d={DUONG_RUOT} fill="none" stroke="#f8c6bd" strokeWidth={34} strokeLinecap="round" opacity={0.7} {...dash} />
      {nep.map((u) => {
        const d = diemRuot(u);
        return <path key={u} d="M 0 -40 Q 6 0 0 40" transform={`translate(${d.x} ${d.y}) rotate(${d.goc})`} fill="none" stroke={VIEN_RUOT} strokeWidth={5} opacity={0.55} />;
      })}
      {polyp.map((q, i) => {
        const d = diemRuot(q.u);
        const ben = q.ben ?? 1;
        const rad = ((d.goc + 90 * ben) * Math.PI) / 180;
        return <Polyp key={i} x={d.x + 40 * Math.cos(rad)} y={d.y + 40 * Math.sin(rad)} goc={d.goc - 90 + 90 * ben + (ben > 0 ? 180 : 0)} p={q.p} kieu={q.kieu} s={0.9} />;
      })}
      {soi > 0 && (
        <g>
          <path d={doanRuot(uDau, 1)} fill="none" stroke="#2f3d4f" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M 80 460 L 80 560`} stroke="#2f3d4f" strokeWidth={16} strokeLinecap="round" />
          <circle cx={dau.x} cy={dau.y} r={12} fill="#fff6b0" opacity={sang} />
          <circle cx={dau.x} cy={dau.y} r={30 + 4 * Math.sin(t * 5)} fill="#fff6b0" opacity={0.35 * sang} />
        </g>
      )}
      {(nhan ?? []).map((n, i) => {
        if (n.op <= 0) return null;
        const d = diemRuot(n.u);
        return (
          <g key={i} opacity={n.op} transform={`translate(${d.x + (n.dx ?? 0)} ${d.y + (n.dy ?? 0)})`}>
            <rect x={-n.text.length * 11 - 22} y={-30} width={n.text.length * 22 + 44} height={60} rx={30} fill={NAVY} />
            <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={KEM}>
              {n.text}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ---------- lát cắt thành ruột ---------- */
/** Lát cắt thành ruột nằm ngang ở y0 (mặt trong phía trên): lớp niêm mạc hồng gợn sóng, lớp cơ bên dưới.
 *  `polyp`: danh sách {x, p (0..1 độ lớn), kieu}. Polyp mọc lên từ mặt niêm mạc. */
export const ThanhRuot = ({t = 0, y0 = 640, polyp = []}: {t?: number; y0?: number; polyp?: {x: number; p: number; kieu?: 'thuong' | 'tuyen' | 'ac'; s?: number}[]}) => {
  const song = Array.from({length: 49}, (_, i) => {
    const x = i * 40;
    return `${i ? 'L' : 'M'} ${x} ${y0 + 8 * Math.sin(i * 0.9 + t * 0.6)}`;
  }).join(' ');
  return (
    <g>
      <rect x={0} y={y0 + 120} width={1920} height={400} fill="#d98d7f" />
      {Array.from({length: 24}, (_, i) => (
        <path key={i} d={`M ${i * 80} ${y0 + 140} q 40 18 80 0`} fill="none" stroke="#c4776a" strokeWidth={5} />
      ))}
      <path d={`${song} L 1920 ${y0 + 130} L 0 ${y0 + 130} Z`} fill={HONG_RUOT} />
      <path d={song} fill="none" stroke={VIEN_RUOT} strokeWidth={6} />
      {Array.from({length: 30}, (_, i) => (
        <path key={i} d={`M ${30 + i * 64} ${y0 + 30} v 70`} stroke="#e6968a" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      ))}
      {polyp.map((q, i) => (
        <Polyp key={i} x={q.x} y={y0 + 6} p={q.p} kieu={q.kieu} s={(q.s ?? 1) * 3.2} />
      ))}
    </g>
  );
};

/* ---------- vòng dây cắt polyp ---------- */
/** Đầu ống soi đi vào từ trái, vòng dây kim loại thắt quanh polyp. `that` 0..1: 0 vòng mở rộng, 1 thắt lại. `dien` 0..1: tia điện. */
export const VongDay = ({t = 0, that = 0, dien = 0}: {t?: number; that?: number; dien?: number}) => {
  const rx = 120 - 70 * that;
  const ry = 70 - 40 * that;
  return (
    <g>
      <path d="M -700 -40 L -230 -40" stroke="#2f3d4f" strokeWidth={70} strokeLinecap="round" />
      <circle cx={-200} cy={-40} r={16} fill="#fff6b0" />
      <path d={`M -200 -30 L ${-rx * 0.2} 0`} stroke="#8a97a6" strokeWidth={8} />
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke="#a9b6c4" strokeWidth={9} />
      {dien > 0 &&
        [0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + t * 6;
          return <path key={i} d={`M ${rx * Math.cos(a)} ${ry * Math.sin(a)} l ${14 * Math.cos(a + 1)} ${14 * Math.sin(a + 1)} l ${-8} ${10}`} stroke="#ffd44d" strokeWidth={5} fill="none" opacity={dien} />;
        })}
    </g>
  );
};

/* ---------- thước tuổi ---------- */
/** Thước tuổi ngang từ `x0` tới `x1` ở y, tuổi 0..`max`. `dai`: dải tô {tu, den, mau, op}. `vach`: mốc {tuoi, text, op}. */
export const ThuocTuoi = ({x0 = 260, x1 = 1660, y = 520, max = 90, dai = [], vach = [], op = 1}: {x0?: number; x1?: number; y?: number; max?: number; dai?: {tu: number; den: number; mau: string; op: number}[]; vach?: {tuoi: number; text: string; op: number}[]; op?: number}) => {
  const X = (a: number) => x0 + ((x1 - x0) * a) / max;
  return (
    <g opacity={op}>
      <rect x={x0} y={y - 22} width={x1 - x0} height={44} rx={22} fill="#efe3cf" stroke="#d8c49e" strokeWidth={4} />
      {dai.map((d, i) => (
        <rect key={i} x={X(d.tu)} y={y - 22} width={(X(d.den) - X(d.tu)) * d.op} height={44} rx={10} fill={d.mau} />
      ))}
      {vach.map((v, i) =>
        v.op > 0 ? (
          <g key={i} opacity={v.op}>
            <path d={`M ${X(v.tuoi)} ${y - 46} V ${y + 46}`} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
            <text x={X(v.tuoi)} y={y + 100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={NAVY}>
              {v.text}
            </text>
          </g>
        ) : null,
      )}
    </g>
  );
};

/* ---------- biểu tượng ---------- */
/** Giọt máu */
export const GiotMau = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -90 C 30 -40, 70 0, 70 40 A 70 70 0 0 1 -70 40 C -70 0, -30 -40, 0 -90 Z" fill={DO} stroke="#7a2019" strokeWidth={7} />
    <path d="M -30 30 A 34 34 0 0 0 -4 64" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
  </g>
);

/** Bụng đau: thân người, vùng bụng có tia đau */
export const BungDau = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -90 -110 C -110 -20, -110 70, -70 120 H 70 C 110 70, 110 -20, 90 -110 Z" fill="#f2c9a0" {...NET} />
    <circle cx={0} cy={20} r={44} fill={DO} opacity={0.25 + 0.1 * Math.sin(t * 4)} />
    {[0, 1, 2, 3, 4].map((i) => {
      const a = (i / 5) * Math.PI * 2;
      return <path key={i} d={`M ${58 * Math.cos(a)} ${20 + 58 * Math.sin(a)} L ${80 * Math.cos(a)} ${20 + 80 * Math.sin(a)}`} stroke={DO} strokeWidth={7} strokeLinecap="round" />;
    })}
  </g>
);

/** Cân sức khoẻ với kim lệch trái (sụt cân) */
export const CanSucKhoe = ({s = 1, kim = -1}: {s?: number; kim?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-110} y={-90} width={220} height={190} rx={34} fill="#fff" {...NET} />
    <path d="M -60 -30 A 60 60 0 0 1 60 -30" fill="none" stroke="#c7d3df" strokeWidth={14} />
    <path d={`M 0 10 L ${60 * Math.sin((kim * Math.PI) / 4)} ${10 - 60 * Math.cos((kim * Math.PI) / 4)}`} stroke={DO} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={10} r={9} fill={NAVY} />
  </g>
);

/** Pin gần cạn (mệt) */
export const PinYeu = ({s = 1, muc = 0.2}: {s?: number; muc?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-110} y={-56} width={200} height={112} rx={20} fill="#fff" {...NET} />
    <rect x={92} y={-22} width={22} height={44} rx={6} fill={NAVY} />
    <rect x={-96} y={-42} width={172 * muc} height={84} rx={10} fill={DO} />
  </g>
);

/** Ghế sofa (ít vận động) */
export const GheSofa = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-150} y={-60} width={300} height={90} rx={30} fill="#8fb3d9" {...NET} />
    <rect x={-170} y={0} width={340} height={80} rx={26} fill="#a9c6e6" {...NET} />
    <rect x={-190} y={-20} width={60} height={110} rx={24} fill="#8fb3d9" {...NET} />
    <rect x={130} y={-20} width={60} height={110} rx={24} fill="#8fb3d9" {...NET} />
    <path d="M -150 90 v 26 M 150 90 v 26" stroke={NAVY} strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Ly bia (rượu bia) */
export const LyBia = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -60 -80 H 60 V 100 A 16 16 0 0 1 44 116 H -44 A 16 16 0 0 1 -60 100 Z" fill="#f4c44e" {...NET} />
    <path d="M 60 -40 H 90 A 20 20 0 0 1 110 -20 V 50 A 20 20 0 0 1 90 70 H 60" fill="none" {...NET} />
    <path d="M -70 -80 C -70 -130, -20 -120, 0 -110 C 20 -130, 70 -130, 70 -80 Z" fill="#fff" {...NET} />
  </g>
);

/** Vòng bụng (thừa cân): thân người tròn với thước dây */
export const VongBung = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={10} rx={110} ry={120} fill="#f2c9a0" {...NET} />
    <path d="M -110 20 C -60 50, 60 50, 110 20" fill="none" stroke={CAM} strokeWidth={14} strokeLinecap="round" />
    {[-70, -35, 0, 35, 70].map((x) => (
      <path key={x} d={`M ${x} ${36 + Math.abs(x) * -0.2} v -12`} stroke="#fff" strokeWidth={4} />
    ))}
  </g>
);

/** Đĩa rau xanh (chất xơ) */
export const DiaRau = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={20} rx={130} ry={44} fill="#fff" {...NET} />
    {[-60, -20, 20, 60].map((x, i) => (
      <path key={x} d={`M ${x} 20 C ${x - 30} -30, ${x + 10} -60, ${x + 20} -70 C ${x + 30} -40, ${x + 30} 0, ${x} 20 Z`} fill={i % 2 ? '#6aa84f' : '#8cc66a'} stroke="#3d6b2b" strokeWidth={5} />
    ))}
  </g>
);

/** Ngôi nhà (làm tại nhà) */
export const NgoiNha = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -110 -10 L 0 -110 L 110 -10" fill="none" stroke={DO} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -80 -20 V 100 H 80 V -20" fill="#fff6ea" {...NET} />
    <rect x={-24} y={30} width={48} height={70} rx={8} fill="#c98b5a" {...NET} />
  </g>
);

/** Chuỗi xoắn kép ADN */
export const ChuoiADN = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: 9}, (_, i) => {
      const y = -120 + i * 30;
      const a = i * 0.7 + t * 1.5;
      const x = 50 * Math.sin(a);
      return (
        <g key={i}>
          <path d={`M ${-x} ${y} L ${x} ${y}`} stroke="#c7d3df" strokeWidth={6} />
          <circle cx={-x} cy={y} r={11} fill="#5a8db5" />
          <circle cx={x} cy={y} r={11} fill={CAM} />
        </g>
      );
    })}
  </g>
);

/** Máy chụp cắt lớp: vòng lớn và bàn nằm */
export const MayCatLop = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <circle r={110} fill="#e6eef6" {...NET} />
    <circle r={58} fill={KEM} {...NET} />
    <rect x={-190} y={70} width={380} height={30} rx={12} fill="#9fb4c9" {...NET} />
    <rect x={-80} y={100} width={160} height={40} fill="#c7d3df" {...NET} />
  </g>
);

/** Ô tô nhỏ (đừng tự lái xe) */
export const XeHoi = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -170 40 V -10 C -170 -30, -150 -40, -130 -40 L -90 -100 H 80 L 130 -40 C 160 -40, 170 -20, 170 0 V 40 Z" fill="#8fb3d9" {...NET} />
    <path d="M -70 -86 H 0 V -40 H -110 Z M 20 -86 H 70 L 104 -40 H 20 Z" fill="#e6f1fb" stroke={NAVY} strokeWidth={5} />
    <circle cx={-100} cy={44} r={36} fill="#2f3d4f" />
    <circle cx={100} cy={44} r={36} fill="#2f3d4f" />
    <circle cx={-100} cy={44} r={14} fill="#c7d3df" />
    <circle cx={100} cy={44} r={14} fill="#c7d3df" />
  </g>
);

/** Chai thuốc làm sạch ruột */
export const ChaiThuoc = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-60} y={-80} width={120} height={190} rx={24} fill="#e6f1fb" {...NET} />
    <rect x={-34} y={-120} width={68} height={44} rx={10} fill={XANH_LA} {...NET} />
    <path d="M -60 10 H 60 V 86 A 24 24 0 0 1 36 110 H -36 A 24 24 0 0 1 -60 86 Z" fill="#bfe0f4" />
    <rect x={-60} y={-80} width={120} height={190} rx={24} fill="none" {...NET} />
    <rect x={-40} y={-50} width={80} height={44} rx={6} fill="#fff" stroke="#9fb4c9" strokeWidth={4} />
  </g>
);

/** Người nằm ngủ (an thần), có chữ z bay lên */
export const NguoiNgu = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-220} y={30} width={440} height={50} rx={16} fill="#c7d3df" {...NET} />
    <path d="M -110 30 C -110 -30, 170 -30, 180 30 Z" fill="#8fb3d9" {...NET} />
    <circle cx={-160} cy={0} r={40} fill="#f2c9a0" {...NET} />
    <path d="M -175 0 q 10 8 20 0" fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
    {[0, 1, 2].map((i) => {
      const u = (t * 0.5 + i / 3) % 1;
      return (
        <text key={i} x={-130 + 40 * u + i * 6} y={-50 - 110 * u} fontFamily={FONT} fontWeight={900} fontSize={34 + 14 * i} fill={NAVY} opacity={1 - u}>
          z
        </text>
      );
    })}
  </g>
);

/** Ghim vị trí (thành phố trên bản đồ, không vẽ bản đồ thật) */
export const GhimViTri = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 80 C -20 40, -60 10, -60 -30 A 60 60 0 0 1 60 -30 C 60 10, 20 40, 0 80 Z" fill={DO} stroke="#7a2019" strokeWidth={6} />
    <circle cx={0} cy={-30} r={22} fill="#fff" />
  </g>
);
