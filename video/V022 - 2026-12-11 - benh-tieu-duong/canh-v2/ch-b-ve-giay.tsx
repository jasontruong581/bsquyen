/* Hình vẽ mực trên bàn giấy của KHE B (Chương 2): chú chó ngồi (bóng nhỏ hiền), phiếu "xưởng" (tuỵ vẽ như xưởng phẳng), chiếc đĩa gần trống, quyển sổ tài liệu, dải ô ngày, huy chương, đồng xu, tờ chứng nhận.
   Mọi thứ vẽ trong toạ độ thế giới/cục bộ của tờ giấy (px ở độ phóng 1), tính từ giây tuyệt đối t; nét mực màu MAU_GIAY.muc, không máu, không cảnh mổ xẻ, không người bệnh. Đặt bên trong lớp chủ thể của bàn giấy. */
import {HatGlucose} from '../../src/dai/the-gioi';
import {bezierAt, type Bez, type Pt} from '../../src/dai/the-gioi/the-gioi-math';
import {ChuVietTay, DauTich, HinhMuc, MAU_GIAY, NetMuc, muot, thoiGianViet, tien} from './the-gioi-ban-giay';
import {nay} from './ch-b-can';
import {CHU_B} from './chu-b';

const MUC = MAU_GIAY.muc;
const FONT_IN = "'Be Vietnam Pro', sans-serif";

/** Toạ độ thế giới của điểm cục bộ (góc trái-trên của tờ = (0,0)) trên tờ giấy `to` (tâm, kích thước, nghiêng) */
export const toaDoTo = (to: {x: number; y: number; w: number; h: number; goc: number}, p: Pt): Pt => {
  const r = (to.goc * Math.PI) / 180;
  const dx = p.x - to.w / 2;
  const dy = p.y - to.h / 2;
  return {x: to.x + dx * Math.cos(r) - dy * Math.sin(r), y: to.y + dx * Math.sin(r) + dy * Math.cos(r)};
};

/* ================= chú chó ngồi (bóng nhỏ hiền, nhìn sang phải) ================= */
const CHO_THAN =
  'M -96 0 C -104 -40 -100 -85 -70 -112 C -45 -135 -15 -150 20 -160 C 36 -164 44 -178 44 -196 C 46 -214 62 -224 82 -222 C 98 -221 108 -214 122 -208 C 134 -204 142 -196 136 -188 C 130 -182 118 -184 106 -182 C 96 -180 90 -172 90 -160 C 92 -140 96 -110 92 -70 C 90 -44 92 -20 94 0 L 52 0 C 56 -20 56 -46 50 -66 C 30 -52 10 -30 6 0 Z';
const CHO_TAI = 'M 62 -216 C 40 -214 34 -184 48 -166 C 62 -176 70 -196 62 -216 Z';
const CHO_DUOI = 'M -98 -66 C -128 -76 -138 -108 -122 -134';
/** Gốc toạ độ ở giữa đáy bàn chân; s = tỉ lệ; p = tiến độ vẽ mực 0..1 (viền vẽ dần, tô hiện dần); t để vẫy đuôi nhẹ */
export const ChoNgoi = ({x, y, s = 1, p, t}: {x: number; y: number; s?: number; p: number; t: number}) => {
  if (p <= 0) return null;
  const xong = muot(p, 0.8, 0.2);
  const vay = 4 * Math.sin(t * 2.4) * xong;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={10} cy={6} rx={118} ry={12} fill={MUC} opacity={0.14 * xong} />
      <g transform={`rotate(${vay} -98 -66)`}>
        <NetMuc d={CHO_DUOI} p={Math.min(1, p / 0.7)} w={12} />
      </g>
      <HinhMuc d={CHO_THAN} p={p} fill="#d7c4a0" w={5} />
      <g opacity={xong}>
        <path d={CHO_TAI} fill="#b9a27a" stroke={MUC} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={104} cy={-199} r={5} fill={MUC} />
        <circle cx={133} cy={-190} r={5.5} fill={MUC} />
        <path d="M 96 -190 Q 108 -184 120 -186" fill="none" stroke={MUC} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>
    </g>
  );
};

/* ================= phiếu "xưởng": tuỵ vẽ như một xưởng phẳng (không phải cơ quan thật) ================= */
export const PHIEU = {w: 300, h: 230};
/** Gốc toạ độ ở tâm phiếu; khói và bánh răng chạy từ t */
export const PhieuXuong = ({t, nang = 0}: {t: number; /** 0..1: phiếu đã nhấc lên khỏi tờ giấy (bóng đổ xa hơn) */ nang?: number}) => {
  const {w, h} = PHIEU;
  const gocBanh = t * 26;
  return (
    <g>
      <rect x={-w / 2 + 6} y={-h / 2 + 10 + 16 * nang} width={w} height={h} fill={MUC} opacity={0.2 - 0.06 * nang} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fbf3e0" stroke={MUC} strokeWidth={4} />
      <g transform={`translate(${-w / 2} ${-h / 2})`}>
        {/* băng dính giữ phiếu */}
        <rect x={w / 2 - 44} y={-12} width={88} height={26} fill="#e9d8a8" stroke={MUC} strokeWidth={2.5} opacity={0.9} transform={`rotate(-3 ${w / 2} 0)`} />
        {/* mặt đất */}
        <path d="M 26 196 H 274" stroke={MUC} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
        {/* ống khói và khói thở */}
        <rect x={196} y={52} width={34} height={58} fill="#dcab4d" stroke={MUC} strokeWidth={4} />
        {[0, 1, 2].map((i) => {
          const a = (t * 0.45 + i / 3) % 1;
          return <circle key={i} cx={214 + 10 * Math.sin(a * 5 + i)} cy={44 - a * 54} r={9 + a * 12} fill="#fff9ec" stroke={MUC} strokeWidth={2.5} opacity={Math.sin(Math.PI * a) * 0.85} />;
        })}
        {/* thân xưởng và mái */}
        <path d="M 46 196 V 112 H 250 V 196 Z" fill="#f2c063" stroke={MUC} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M 32 114 L 148 62 L 264 114 Z" fill="#e8a25e" stroke={MUC} strokeWidth={4.5} strokeLinejoin="round" />
        {/* bánh răng quay */}
        <g transform={`translate(98 154) rotate(${gocBanh})`}>
          {Array.from({length: 8}, (_, i) => (
            <rect key={i} x={-5} y={-31} width={10} height={12} rx={2} fill="#c98f2b" stroke={MUC} strokeWidth={2.5} transform={`rotate(${i * 45})`} />
          ))}
          <circle r={22} fill="#dcab4d" stroke={MUC} strokeWidth={4} />
          <circle r={7} fill="#fff4dc" stroke={MUC} strokeWidth={3} />
        </g>
        {/* cửa sổ tròn sáng đèn */}
        <circle cx={186} cy={154} r={24} fill="#ffe9b0" stroke={MUC} strokeWidth={4} />
        <path d="M 172 154 H 200 M 186 140 V 168" stroke={MUC} strokeWidth={2.5} opacity={0.6} />
      </g>
    </g>
  );
};

/* ================= chiếc đĩa gần trống (nhìn nghiêng từ trên xuống) ================= */
/** Cục bộ của tờ giấy 900x640: đĩa tâm (450, 360). `la` 0..1: mẩu lá còn lại (hết dần khi nói "ăn kiêng cực kỳ khắt khe") */
export const DiaTrong = ({t, la, p}: {t: number; la: number; /** tiến độ vẽ đĩa 0..1 */ p: number}) => {
  const cx = 450;
  const cy = 360;
  const bay = 3 * Math.sin(t * 1.3);
  return (
    <g>
      <ellipse cx={cx + 8} cy={cy + 26} rx={312} ry={196} fill={MUC} opacity={0.12 * muot(p, 0.4, 0.4)} />
      <HinhMuc d={`M ${cx - 300} ${cy} a 300 190 0 1 0 600 0 a 300 190 0 1 0 -600 0 Z`} p={p} fill="#fbf3e0" w={5} />
      <ellipse cx={cx} cy={cy} rx={218} ry={132} fill="#f3e7cc" stroke={MUC} strokeWidth={2.6} opacity={0.75 * muot(p, 0.6, 0.4)} />
      <path d={`M ${cx - 250} ${cy - 90} q 90 -70 190 -92`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55 * muot(p, 0.7, 0.3)} />
      {/* mẩu lá và vụn bánh */}
      {la > 0.02 && (
        <g transform={`translate(${cx - 18} ${cy + 6 + bay}) rotate(-18) scale(${la})`} opacity={la}>
          <path d="M -58 0 C -30 -30 30 -30 58 0 C 30 28 -30 28 -58 0 Z" fill="#b6cd8e" stroke={MUC} strokeWidth={3.6} strokeLinejoin="round" />
          <path d="M -50 0 H 54" stroke={MUC} strokeWidth={2.4} opacity={0.6} />
        </g>
      )}
      {la > 0.02 &&
        [
          [cx + 92, cy + 28],
          [cx - 110, cy + 58],
          [cx + 30, cy - 52],
        ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5.5} fill="#e3b783" opacity={la} />)}
      {/* cái nĩa đặt bên trái đĩa */}
      <g transform={`translate(${cx - 372} ${cy - 8}) rotate(-4)`} opacity={muot(p, 0.5, 0.5)}>
        {[-17, -6, 5, 16].map((x) => (
          <path key={x} d={`M ${x} -110 V -62`} stroke={MUC} strokeWidth={5.5} strokeLinecap="round" />
        ))}
        <path d="M -24 -62 H 24 C 24 -38 8 -34 6 -22 L 6 128 C 6 140 -6 140 -6 128 L -6 -22 C -8 -34 -24 -38 -24 -62 Z" fill="#d3d8da" stroke={MUC} strokeWidth={4} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/* ================= quyển sổ tài liệu y học (hai trang) ================= */
export const SO_RONG = 460;
/** Gốc toạ độ ở tâm quyển sổ. Trang phải: viết "chữa khỏi" rồi gạch, viết "giảm triệu chứng" rồi dấu tích. Các mốc truyền từ ngoài (giây tuyệt đối). */
export const SoTaiLieu = ({t, tViet1, tGach, tViet2, tTich}: {t: number; tViet1: number; tGach: number; tViet2: number; tTich: number}) => {
  const W = SO_RONG;
  const dong = (x0: number, y0: number, n: number, rong: number, op: number) =>
    Array.from({length: n}, (_, i) => <path key={i} d={`M ${x0} ${y0 + i * 42} h ${rong * (0.62 + 0.38 * ((i * 37) % 7) / 6)}`} stroke={MUC} strokeWidth={4.5} strokeLinecap="round" opacity={op} />);
  return (
    <g>
      <ellipse cx={0} cy={262} rx={W + 30} ry={24} fill={MUC} opacity={0.14} />
      <rect x={-W - 24} y={-258} width={2 * W + 48} height={516} rx={20} fill="#8d6e4a" stroke={MUC} strokeWidth={5} />
      {/* các tờ rời nằm dưới quyển sổ */}
      <rect x={-W + 8} y={-240} width={W - 8} height={486} fill="#efe2c4" stroke={MUC} strokeWidth={3} transform="rotate(-1.2 0 0)" />
      <path d={`M ${-W} -236 L -8 -228 L -8 232 L ${-W} 240 Z`} fill="#f6ecd3" stroke={MUC} strokeWidth={3.6} strokeLinejoin="round" />
      <path d={`M 8 -228 L ${W} -236 L ${W} 240 L 8 232 Z`} fill="#f6ecd3" stroke={MUC} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M 0 -232 V 236" stroke={MUC} strokeWidth={4} />
      {/* chữ giả trên trang trái và phần dưới trang phải */}
      <g>{dong(-W + 44, -170, 9, W - 100, 0.3)}</g>
      <g>{dong(48, 120, 3, W - 100, 0.3)}</g>
      <path d={`M ${-W + 44} -206 h ${W - 190}`} stroke={MUC} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      {/* trang phải: dòng "chữa khỏi" bị gạch */}
      <ChuVietTay x={46} y={-96} text={CHU_B.chuaKhoi} p={tien(t, tViet1, thoiGianViet(CHU_B.chuaKhoi.length))} size={64} seed={3} vien={null} />
      <NetMuc d="M 30 -112 C 120 -126 260 -92 380 -108" p={tien(t, tGach, 0.35)} mau={MAU_GIAY.son} w={9} />
      {/* "giảm triệu chứng" rồi dấu tích */}
      <ChuVietTay x={34} y={36} text={CHU_B.giamTrieuChung} p={tien(t, tViet2, thoiGianViet(CHU_B.giamTrieuChung.length, 0.055, 0.5, 1.1))} size={42} seed={9} vien={null} />
      <DauTich x={W - 38} y={20} s={0.9} p={tien(t, tTich, 0.3)} />
    </g>
  );
};

/** Dải ô ngày dưới quyển sổ: mỗi ô là một ngày; ô cuối nét đứt (còn thêm được chừng nào hay chừng nấy). Hiện lần lượt từ giây t0 tới t1. Gốc ở giữa dải. */
export const DaiNgay = ({t, t0, t1, n = 10}: {t: number; t0: number; t1: number; n?: number}) => {
  const bw = 62;
  const gap = 14;
  const tong = n * bw + (n - 1) * gap;
  return (
    <g transform={`translate(${-tong / 2} 0)`}>
      <path d={`M -20 ${bw + 22} H ${tong + 20}`} stroke={MUC} strokeWidth={4} strokeLinecap="round" opacity={0.35 * muot(t, t0, 0.4)} />
      {Array.from({length: n}, (_, i) => {
        const a = t0 + ((t1 - t0) * i) / n;
        const e = nay(t - a, 8, 12);
        const dut = i >= n - 3;
        return (
          <g key={i} transform={`translate(${i * (bw + gap)} ${(1 - Math.min(1, e)) * 26})`} opacity={muot(t, a, 0.25) * (dut ? 0.85 : 1)}>
            <rect width={bw} height={bw} rx={9} fill={dut ? 'none' : '#f6ecd3'} stroke={MUC} strokeWidth={4} strokeDasharray={dut ? '9 8' : undefined} />
            {!dut && <path d={`M 14 ${bw - 16} h ${bw - 28}`} stroke={MUC} strokeWidth={3} opacity={0.35} />}
          </g>
        );
      })}
    </g>
  );
};

/* ================= huy chương Nobel (vẽ tay, không chữ), đồng xu, con dấu ================= */
export const HuyChuong = ({t, p}: {t: number; p: number}) => {
  if (p <= 0) return null;
  const lac = 2.2 * Math.sin(t * 1.6);
  return (
    <g transform={`rotate(${lac} 0 -160)`}>
      {/* dải ruy băng hình chữ V */}
      <HinhMuc d="M -34 -150 L -128 -312 L -64 -330 L 14 -156 Z" p={p} fill="#2d5b8a" w={4.5} />
      <HinhMuc d="M 34 -150 L 128 -312 L 64 -330 L -14 -156 Z" p={p} fill="#3b74ad" w={4.5} />
      <ellipse cx={0} cy={168} rx={150} ry={14} fill={MUC} opacity={0.15 * p} />
      <HinhMuc d="M -150 0 a 150 150 0 1 0 300 0 a 150 150 0 1 0 -300 0 Z" p={p} fill="#e2b54a" w={6} />
      <g opacity={muot(p, 0.55, 0.45)}>
        <circle r={116} fill="#f0cb6a" stroke="#b98b2a" strokeWidth={5} />
        <circle r={86} fill="none" stroke="#b98b2a" strokeWidth={3} strokeDasharray="4 14" strokeLinecap="round" />
        {Array.from({length: 8}, (_, i) => (
          <path key={i} d="M 0 -26 L 10 -72 L 0 -84 L -10 -72 Z" fill="#fbe9a8" stroke="#b98b2a" strokeWidth={3} strokeLinejoin="round" transform={`rotate(${i * 45})`} />
        ))}
        <circle r={22} fill="#e2b54a" stroke="#b98b2a" strokeWidth={4} />
        <path d="M -104 -40 A 112 112 0 0 1 -40 -104" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
};

/** Đồng xu vẽ đơn giản: đĩa tròn, vòng trong, huy hiệu trơn không số (chữ "1 đô la" đã có ở dòng viết tay; không sao chép tiền thật); gốc ở tâm */
export const DongXu = ({r = 72, op = 1}: {r?: number; op?: number}) => (
  <g opacity={op}>
    <ellipse cx={r * 0.08} cy={r * 0.12} rx={r} ry={r * 0.96} fill={MUC} opacity={0.16} />
    <circle r={r} fill="#e8c35a" stroke={MUC} strokeWidth={5.5} />
    <circle r={r * 0.76} fill="none" stroke="#b98b2a" strokeWidth={3.4} strokeDasharray="3 11" strokeLinecap="round" />
    <circle r={r * 0.3} fill="none" stroke="#8a6a1f" strokeWidth={5} opacity={0.75} />
    <circle r={r * 0.08} fill="#8a6a1f" opacity={0.75} />
    <path d={`M ${-r * 0.7} ${-r * 0.5} A ${r * 0.85} ${r * 0.85} 0 0 1 ${-r * 0.3} ${-r * 0.78}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
  </g>
);

/** Con dấu son tròn (hai vòng và một ngôi sao nhỏ), đóng xuống từ giây t0: lớn rồi thu về 1 */
export const ConDau = ({t, t0, r = 76}: {t: number; t0: number; r?: number}) => {
  const u = tien(t, t0, 0.3);
  if (u <= 0) return null;
  const co = 1 + 0.5 * (1 - u) * (1 - u);
  return (
    <g transform={`scale(${co})`} opacity={Math.min(1, u * 2) * 0.92}>
      <circle r={r} fill="none" stroke={MAU_GIAY.son} strokeWidth={9} />
      <circle r={r * 0.74} fill="none" stroke={MAU_GIAY.son} strokeWidth={3.6} />
      {Array.from({length: 5}, (_, i) => {
        const a = (i * 72 - 90) * (Math.PI / 180);
        const b = ((i * 72 + 36 - 90) * Math.PI) / 180;
        return <path key={i} d={`M ${(r * 0.46 * Math.cos(a)).toFixed(1)} ${(r * 0.46 * Math.sin(a)).toFixed(1)} L ${(r * 0.2 * Math.cos(b)).toFixed(1)} ${(r * 0.2 * Math.sin(b)).toFixed(1)}`} stroke={MAU_GIAY.son} strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Hàng hạt glucose dồn thành đống nhỏ ở chân tờ giấy: n hạt rơi lần lượt từ giây t0, mỗi hạt cách 0,13 s. Toạ độ cục bộ của tờ giấy (đáy đống ở y). */
const DONG: Pt[] = [
  [0, 0],
  [40, 0],
  [80, 0],
  [120, 0],
  [160, 0],
  [20, -34],
  [60, -34],
  [100, -34],
  [140, -34],
  [80, -68],
].map(([x, y]) => ({x, y}));
export const DongHat = ({t, t0, x, y, nhin = {x: 0.6, y: 0.25}}: {t: number; t0: number; x: number; y: number; nhin?: Pt}) => (
  <g>
    {DONG.map((p, i) => {
      const a = t0 + i * 0.13;
      if (t < a) return null;
      const u = Math.min(1, (t - a) / 0.5);
      const ro = -(1 - u * u) * 360;
      return <HatGlucose key={i} x={x + p.x} y={y + p.y + ro} t={t} seed={i + 3} R={19} nhin={nhin} />;
    })}
  </g>
);

/** Vị trí của một điểm trên đường Bézier bậc ba (cho đồng xu chạy theo mũi tên) */
export const diemTrenDuong = (b: Bez, u: number) => bezierAt(b, Math.max(0, Math.min(1, u)));

/** Mũi tên mực: đường cong Bézier vẽ dần theo p, đầu mũi tên hiện khi p gần 1 */
export const MuiTen = ({b, p, mau = MUC, w = 7}: {b: Bez; p: number; mau?: string; w?: number}) => {
  const d = `M ${b[0].x} ${b[0].y} C ${b[1].x} ${b[1].y} ${b[2].x} ${b[2].y} ${b[3].x} ${b[3].y}`;
  const a = diemTrenDuong(b, 0.94);
  const e = b[3];
  const goc = Math.atan2(e.y - a.y, e.x - a.x);
  const dau = (s: number) => `${(e.x - 34 * Math.cos(goc + s)).toFixed(1)} ${(e.y - 34 * Math.sin(goc + s)).toFixed(1)}`;
  return (
    <g>
      <NetMuc d={d} p={Math.min(1, p / 0.88)} mau={mau} w={w} />
      {p > 0.88 && <path d={`M ${dau(0.45)} L ${e.x} ${e.y} L ${dau(-0.45)}`} fill="none" stroke={mau} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={muot(p, 0.88, 0.12)} />}
    </g>
  );
};
