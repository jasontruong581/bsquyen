/* Vật mới của Chương 3 "Cơ chế" (khe C): lính gác tròn, lò đúc chìa (tế bào beta), kính xưởng (gian đúc chìa), hộp chìa ngoài, tờ lịch treo, phao triệu chứng.
   Quy ước hình (huong-hinh-v2.md mục 2.2): vật có hai chấm mắt, không miệng; đoạn nặng mắt trung tính hoặc lo; không bạo lực, không máu, không kim tiêm, không cơ thể người bệnh.
   Mọi chuyển động tính từ giây t (không giữ trạng thái giữa các khung). */
import {popScale} from '../../src/dai/flat-math';
import {chop, clamp01, MAU_TG, Mat, smooth, tho, tron, type Pt} from '../../src/dai/the-gioi';

const N = MAU_TG.navy;

/* ---------- lò đúc chìa: một tế bào beta ---------- */
/** Gốc toạ độ ở chân giữa lò. hoat 0..1 (lò làm việc: cửa lò sáng, khói); niemT = số giây từ lúc dán niêm phong (< 0: chưa dán). */
export const LoDuc = ({t, seed, hoat, niemT}: {t: number; seed: number; hoat: number; niemT: number}) => {
  const th = tho(t, seed, 0.012);
  const pop = niemT >= 0 ? Math.min(1.08, popScale(niemT)) : 0;
  const nham = 0.15 + 0.45 * (1 - hoat);
  return (
    <g transform={`scale(${th})`}>
      {/* ống khói + khói */}
      <rect x={-16} y={-104} width={32} height={34} rx={7} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      {hoat > 0.08 &&
        [0, 1, 2].map((i) => {
          const age = (t * 0.5 + i / 3 + seed * 0.21) % 1;
          return <circle key={i} cx={4 * Math.sin(age * 6 + i) + age * 10} cy={-112 - age * 70} r={9 + age * 15} fill="#fff9ec" stroke="#f0dcc0" strokeWidth={2} opacity={Math.sin(Math.PI * age) * 0.7 * hoat} />;
        })}
      {/* thân lò */}
      <rect x={-42} y={-74} width={84} height={112} rx={22} fill="#e9c98f" stroke={N} strokeWidth={5} />
      <path d="M -26 -62 Q -8 -70 10 -63" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" />
      {/* cửa lò hình vòm ở chân: sáng khi làm việc */}
      <path d="M -17 38 V 10 a 17 17 0 0 1 34 0 V 38 Z" fill={tron('#6d5636', '#ffb347', hoat)} stroke={N} strokeWidth={4} />
      {hoat > 0.3 && <ellipse cx={0} cy={22} rx={30} ry={24} fill="url(#tg-gold)" opacity={0.75 * hoat} />}
      {/* hai chấm mắt trên thân lò (đoạn nặng: nhắm hờ, lo) */}
      <Mat x={0} y={-36} gap={34} r={9} t={t} seed={seed} nham={nham} nhin={{x: 0.2, y: 0.5}} />
      {/* niêm phong: hai dải giấy chéo và con dấu tròn, dán nhẹ, không dập */}
      {pop > 0.02 && (
        <g transform={`translate(0 6) scale(${pop})`}>
          <g transform="rotate(-24)">
            <rect x={-54} y={-8} width={108} height={16} rx={3} fill="#f6ead0" stroke={N} strokeWidth={3.5} />
          </g>
          <g transform="rotate(24)">
            <rect x={-54} y={-8} width={108} height={16} rx={3} fill="#f6ead0" stroke={N} strokeWidth={3.5} />
          </g>
          <circle r={17} fill={MAU_TG.camDat} stroke={N} strokeWidth={3.5} />
          <circle r={8} fill="none" stroke="#fff4dc" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

/* ---------- lính gác tròn: nhầm lẫn, không ác ý ---------- */
/** Gốc toạ độ ở chân giữa. di: đang bước (chân luân phiên); nhin: hướng nhìn; nham: 0..1 nhắm hờ; nghieng: độ nghiêng đầu (độ) khi bối rối */
export const LinhGac = ({t, seed, di, nhin, nham = 0, nghieng = 0}: {t: number; seed: number; di: boolean; nhin: Pt; nham?: number; nghieng?: number}) => {
  const sw = di ? Math.sin(t * 11 + seed) : 0;
  const bob = di ? -4 * Math.abs(Math.sin(t * 11 + seed)) : -1.5 * Math.sin(t * 2.1 + seed);
  return (
    <g transform={`translate(0 ${bob.toFixed(2)})`}>
      {/* chân */}
      <ellipse cx={-17 + 8 * sw} cy={-6} rx={16} ry={9} fill="#3b5f8a" stroke={N} strokeWidth={4} />
      <ellipse cx={17 - 8 * sw} cy={-6} rx={16} ry={9} fill="#3b5f8a" stroke={N} strokeWidth={4} />
      <g transform={`rotate(${nghieng} 0 -54)`}>
        {/* thân tròn */}
        <circle cx={0} cy={-54} r={48} fill="#d6e3f1" stroke={N} strokeWidth={5} />
        {/* thắt lưng thấp, không có chi tiết ở giữa thân (tránh trông như miệng) */}
        <path d="M -41 -17 Q 0 -8 41 -17" fill="none" stroke="#2f5a8a" strokeWidth={7} strokeLinecap="round" />
        {/* mũ lính gác */}
        <path d="M -40 -84 C -40 -114 40 -114 40 -84 Z" fill="#3d6fa6" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        <rect x={-48} y={-88} width={96} height={9} rx={4} fill="#2f5a8a" stroke={N} strokeWidth={4} />
        <path d="M 0 -108 L 4 -99 L 13 -98 L 6 -92 L 8 -83 L 0 -88 L -8 -83 L -6 -92 L -13 -98 L -4 -99 Z" fill="#ffd54a" stroke={N} strokeWidth={2.5} strokeLinejoin="round" transform="scale(0.55) translate(0 -70) translate(0 -3)" />
        {/* lông mày chùng xuống ở đuôi: ngơ ngác, lo lắng */}
        <path d={`M -34 -70 L -13 -77`} stroke={N} strokeWidth={4.5} strokeLinecap="round" />
        <path d={`M 34 -70 L 13 -77`} stroke={N} strokeWidth={4.5} strokeLinecap="round" />
        <Mat x={0} y={-54} gap={34} r={11} t={t} seed={seed + 3} nhin={nhin} nham={nham} />
      </g>
    </g>
  );
};

/* ---------- kính xưởng: gian đúc chìa nhìn xuyên qua cửa sổ tuỵ ---------- */
export const R_KINH = 300;
const R_TRONG = 282;
export type TrangThaiGian = {
  /** bốn lò: độ hoạt động 0..1 và số giây từ lúc niêm phong (< 0: chưa) */
  lo: {hoat: number; niemT: number}[];
  /** lính gác: vị trí x (toạ độ cục bộ), đang bước, nhìn, nghiêng, hiện */
  linh: {x: number; di: boolean; nhin: Pt; nham: number; nghieng: number; hien: number}[];
  /** chìa trên băng chuyền: x cục bộ, độ hiện */
  chia: {x: number; op: number}[];
  /** pha băng chuyền (px đã chạy) */
  bang: number;
  /** có đang chạy không (để vẽ chevron) */
  bangChay: boolean;
};
export const LO_X = [-150, -50, 50, 150];
export const Y_SAN = 205; // chân lính
export const Y_BANG = 62;
const ChiaNho = ({x, y, t, seed, op}: {x: number; y: number; t: number; seed: number; op: number}) => (
  <g transform={`translate(${x.toFixed(1)} ${y}) scale(0.3)`} opacity={op}>
    <rect x={-48} y={-11} width={125} height={22} rx={6} fill={MAU_TG.insulin} stroke={N} strokeWidth={9} />
    <rect x={38} y={8} width={14} height={24} rx={3} fill={MAU_TG.insulin} stroke={N} strokeWidth={9} />
    <rect x={58} y={8} width={14} height={17} rx={3} fill={MAU_TG.insulin} stroke={N} strokeWidth={9} />
    <g transform="translate(-75 0)">
      <circle r={40} fill={MAU_TG.insulin} stroke={N} strokeWidth={10} />
      <circle r={30} fill={MAU_TG.insulinSang} opacity={0.55} />
      <Mat gap={24} r={9} y={-1} t={t} seed={seed} nhin={{x: 1, y: 0.1}} />
    </g>
  </g>
);

export const KinhXuong = ({t, st}: {t: number; st: TrangThaiGian}) => (
  <g>
    {/* khung đồng */}
    <circle r={R_KINH} fill="#c98f2b" stroke={N} strokeWidth={7} />
    <circle r={R_TRONG + 6} fill="none" stroke="#e8c36a" strokeWidth={5} />
    <clipPath id="c3-kinh">
      <circle r={R_TRONG} />
    </clipPath>
    <g clipPath="url(#c3-kinh)">
      {/* tường và sàn */}
      <rect x={-300} y={-300} width={600} height={360} fill="#fff1d6" />
      <rect x={-300} y={58} width={600} height={260} fill="#f1d9a8" />
      <path d="M -300 58 H 300" stroke={N} strokeWidth={4} opacity={0.5} />
      {[-240, -140, -40, 60, 160, 260].map((x) => (
        <path key={x} d={`M ${x} -300 V 58`} stroke="#f1dfb6" strokeWidth={4} />
      ))}
      {/* lò đúc */}
      {LO_X.map((x, i) => (
        <g key={i} transform={`translate(${x} 40)`}>
          <LoDuc t={t} seed={i + 1} hoat={st.lo[i].hoat} niemT={st.lo[i].niemT} />
        </g>
      ))}
      {/* băng chuyền */}
      <rect x={-300} y={Y_BANG} width={600} height={30} fill="#9db1c4" stroke={N} strokeWidth={4.5} />
      <g>
        {Array.from({length: 14}, (_, i) => {
          const x = -330 + ((((i * 48 + st.bang) % 672) + 672) % 672);
          return <path key={i} d={`M ${x} ${Y_BANG + 8} l 10 7 l -10 7`} fill="none" stroke="#fff" strokeOpacity={st.bangChay ? 0.7 : 0.35} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />;
        })}
      </g>
      {/* chìa trên băng */}
      {st.chia.map((c, i) => (
        <ChiaNho key={i} x={c.x} y={Y_BANG - 6} t={t} seed={i + 4} op={c.op} />
      ))}
      {/* lính gác */}
      {st.linh.map((l, i) =>
        l.hien > 0.01 ? (
          <g key={i} transform={`translate(${l.x.toFixed(1)} ${Y_SAN}) scale(0.92)`} opacity={l.hien}>
            <LinhGac t={t} seed={i + 1} di={l.di} nhin={l.nhin} nham={l.nham} nghieng={l.nghieng} />
          </g>
        ) : null,
      )}
      {/* ánh kính */}
      <path d="M -230 -150 A 270 270 0 0 1 -80 -258" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={14} strokeLinecap="round" />
      <path d="M -255 -90 A 270 270 0 0 1 -240 -118" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={9} strokeLinecap="round" />
    </g>
    <circle r={R_TRONG} fill="none" stroke={N} strokeWidth={4.5} />
  </g>
);

/* ---------- hộp chìa ngoài: "mỗi ngày" một chiếc chìa từ bên ngoài rơi vào dòng máu ---------- */
/** Gốc ở chân giữa hộp. quay: góc kim đồng hồ ngày (độ) */
export const HopChia = ({t, quay}: {t: number; quay: number}) => (
  <g>
    <rect x={-78} y={-150} width={156} height={150} rx={18} fill="#cfe0ee" stroke={N} strokeWidth={5} />
    <rect x={-90} y={-172} width={180} height={28} rx={10} fill="#9db1c4" stroke={N} strokeWidth={5} />
    {/* mặt đồng hồ ngày */}
    <circle cx={0} cy={-76} r={42} fill="#fff6e6" stroke={N} strokeWidth={4.5} />
    {Array.from({length: 8}, (_, i) => {
      const a = (i * Math.PI) / 4;
      return <path key={i} d={`M ${Math.sin(a) * 33} ${-Math.cos(a) * 33 - 76} L ${Math.sin(a) * 39} ${-Math.cos(a) * 39 - 76}`} stroke={N} strokeWidth={3} strokeLinecap="round" />;
    })}
    <g transform={`translate(0 -76) rotate(${quay})`}>
      <path d="M 0 6 V -28" stroke={MAU_TG.camDat} strokeWidth={5} strokeLinecap="round" />
      <circle r={5} fill={N} />
    </g>
    {/* khe ra chìa ở mặt phải */}
    <rect x={64} y={-46} width={30} height={24} rx={6} fill="#7a5320" stroke={N} strokeWidth={4.5} />
    <path d={`M ${-60 + 0} -18 h 120`} stroke="#fff" strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" />
    <text x={0} y={-8} textAnchor="middle" fontSize={1} fill="none">
      {' '}
    </text>
    {/* khoan chân hộp */}
    <rect x={-60} y={-4} width={120} height={8} rx={4} fill="#9db1c4" stroke={N} strokeWidth={3.5} />
    <circle cx={-58} cy={chop(t, 3) > 0.4 ? -110 : -110} r={0} fill="none" />
  </g>
);

/* ---------- tờ lịch treo: trang lật dần, không có số (trôi của thời gian) ---------- */
/** Gốc ở chân cột. nhip: số trang lật mỗi giây; t0: giây bắt đầu lật; hien 0..1: độ hiện (cuộn nhỏ lại) */
export const LichTreo = ({t, t0, nhip, hien = 1}: {t: number; t0: number; nhip: number; hien?: number}) => {
  const k = Math.max(0, (t - t0) * nhip);
  const n = Math.floor(k);
  const f = k - n;
  const mau = (i: number) => ['#fff6e6', '#fdecc8', '#f8e3c0', '#fff1d6'][((i % 4) + 4) % 4];
  if (hien <= 0.01) return null;
  return (
    <g transform={`scale(${hien})`} opacity={hien}>
      <rect x={-8} y={-420} width={16} height={420} rx={5} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={-34} y={-12} width={68} height={12} rx={5} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <g transform="translate(0 -430)">
        <rect x={-130} y={-120} width={260} height={230} rx={14} fill="#fbe9c4" stroke={N} strokeWidth={5.5} />
        <rect x={-130} y={-120} width={260} height={42} rx={12} fill={MAU_TG.camDat} stroke={N} strokeWidth={5} />
        {[-70, 0, 70].map((x) => (
          <circle key={x} cx={x} cy={-120} r={8} fill="#fff4dc" stroke={N} strokeWidth={3.5} />
        ))}
        {/* trang dưới (trang kế) */}
        <rect x={-116} y={-70} width={232} height={168} rx={8} fill={mau(n + 1)} stroke={N} strokeWidth={3.5} />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-92 + c * 54} y={-48 + r * 44} width={34} height={26} rx={5} fill="#fff" opacity={0.7} stroke="#d9b27a" strokeWidth={2.5} />))}
        {/* trang đang lật: co dần theo chiều dọc, bản lề ở mép trên */}
        {t >= t0 && (
          <g transform={`translate(0 -70) scale(1 ${Math.max(0.02, 1 - smooth(f)).toFixed(3)}) translate(0 70)`}>
            <rect x={-116} y={-70} width={232} height={168} rx={8} fill={mau(n)} stroke={N} strokeWidth={3.5} />
            {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-92 + c * 54} y={-48 + r * 44} width={34} height={26} rx={5} fill="#fff" opacity={0.7} stroke="#d9b27a" strokeWidth={2.5} />))}
          </g>
        )}
      </g>
    </g>
  );
};

/* ---------- phao triệu chứng: biểu tượng phẳng nhỏ trên cột phao nổi trong lòng mạch ---------- */
export type BieuTuong = 'tieu' | 'khat' | 'met' | 'mo' | 'sut' | 'thuong';
const Giot = ({x, y, s}: {x: number; y: number; s: number}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -34 C 18 -8 26 6 26 16 a 26 26 0 0 1 -52 0 C -26 6 -18 -8 0 -34 Z" fill="#7db7e8" stroke={N} strokeWidth={5.5 / s} strokeLinejoin="round" />
);
const Icon = ({loai}: {loai: BieuTuong}) => {
  switch (loai) {
    case 'tieu':
      return (
        <g>
          <Giot x={0} y={-22} s={0.8} />
          <Giot x={-28} y={14} s={0.62} />
          <Giot x={28} y={14} s={0.62} />
        </g>
      );
    case 'khat':
      return (
        <g>
          <path d="M -44 -22 L -32 30 H 0 L 12 -22 Z" fill="#cfe9fa" stroke={N} strokeWidth={4} strokeLinejoin="round" />
          <path d="M -41 -8 H 9" stroke="#7db7e8" strokeWidth={9} />
          <path d="M 22 -2 H 56 C 56 24 22 24 22 -2 Z" fill="#f3d9a4" stroke={N} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 39 -8 V -34" stroke={N} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'met':
      return (
        <g>
          <rect x={-42} y={-20} width={76} height={40} rx={8} fill="#fff6e6" stroke={N} strokeWidth={4.5} />
          <rect x={34} y={-9} width={9} height={18} rx={3} fill={N} />
          <rect x={-36} y={-14} width={16} height={28} rx={3} fill={MAU_TG.camDat} />
        </g>
      );
    case 'mo':
      return (
        <g>
          <rect x={-40} y={-38} width={80} height={76} rx={10} fill="#fff6e6" stroke={N} strokeWidth={4} />
          {[
            {y: -22, w: 38, o: 1},
            {y: -4, w: 24, o: 0.6},
            {y: 14, w: 14, o: 0.3},
          ].map((r) => (
            <g key={r.y} opacity={r.o}>
              <rect x={-r.w / 2} y={r.y - 6} width={r.w} height={12} fill={N} />
            </g>
          ))}
        </g>
      );
    case 'sut':
      return (
        <g>
          <rect x={-42} y={-6} width={72} height={38} rx={10} fill="#fff6e6" stroke={N} strokeWidth={4.5} />
          <path d="M -24 -6 A 24 24 0 0 1 12 -6" fill="#f3d9a4" stroke={N} strokeWidth={3.5} />
          <path d="M -6 -6 L -6 -22" stroke={MAU_TG.camDat} strokeWidth={4} strokeLinecap="round" />
          <path d="M 46 -22 V 14 M 36 4 L 46 18 L 56 4" fill="none" stroke={MAU_TG.camDat} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'thuong':
      return (
        <g>
          <g transform="rotate(-22)">
            <rect x={-44} y={-15} width={88} height={30} rx={5} fill="#f3d3a4" stroke={N} strokeWidth={4.5} />
            <rect x={-15} y={-15} width={30} height={30} fill="#fff6e6" stroke={N} strokeWidth={3} />
          </g>
          <circle cx={28} cy={26} r={20} fill="#fff6e6" stroke={N} strokeWidth={4} />
          <path d="M 28 14 V 26 L 37 31" fill="none" stroke={N} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );
  }
};

/** Cột phao nổi trong lòng mạch. (x, y) = chân cột tại mặt nước; tu = giây hiện; ra = giây bắt đầu chìm (hạ độ hiện) */
export const Phao = ({x, y, t, tu, ra, loai, seed}: {x: number; y: number; t: number; tu: number; ra: number; loai: BieuTuong; seed: number}) => {
  const s = Math.min(1.06, popScale(t - tu));
  const op = 1 - smooth((t - ra) / 0.7);
  if (s <= 0.01 || op <= 0.01) return null;
  const bob = 5 * Math.sin(t * 1.5 + seed * 1.7);
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s}) `} opacity={op}>
      <ellipse cx={0} cy={4} rx={34} ry={11} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={-5} y={-150} width={10} height={150} rx={4} fill="#c99a63" stroke={N} strokeWidth={4} />
      <circle cx={0} cy={-232} r={84} fill="#fff6e6" stroke={N} strokeWidth={5.5} />
      <circle cx={0} cy={-232} r={72} fill="none" stroke="#f0dcc0" strokeWidth={4} />
      <g transform="translate(0 -232)">
        <Icon loai={loai} />
      </g>
    </g>
  );
};

/** nhắm mắt mềm cho cảnh nặng (dùng ở nơi cần): tiện ích nhỏ */
export const doTranh = (a: number, b: number, p: number) => a + (b - a) * clamp01(p);
