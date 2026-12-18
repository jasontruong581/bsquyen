/* Hình vẽ dùng chung của khe A (Chương 0, 1, 8) trên bàn giấy và trong Phố gan: nền bàn, tờ tranh HTML, dòng mực (dùng lại của V022) cùng đồ mới của V023:
   lá gan phác bằng chì, hình virus vẽ mực (hạt tròn có gai, KHÔNG mắt/miệng), lọ vắc-xin, ống máu trong giá, vỉ thuốc, lịch theo dõi, bút chì lăn ở tiền cảnh.
   Mọi đồ nhận (x, y) là tâm, s là tỉ lệ, `vien` là màu nét (mặc định mực nâu của bàn giấy; truyền navy khi đặt trong Phố gan). Chuyển động tính từ giây t, không giữ trạng thái giữa các khung. */
import {NetMuc, MAU_GIAY, ButChi, muot, tien} from '../../src/dai/giay';
import {ManhGhep} from './vat-gan';
import {AnhDen, BanGiayDefsTong, BanNenA, DongMuc, TienCanhBan, TranhHtml, nayRa} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-a-hinh';

export {AnhDen, BanGiayDefsTong, BanNenA, DongMuc, TienCanhBan, TranhHtml, nayRa, muot, tien};

const MUC = MAU_GIAY.muc;

/* ---------- lá gan phác bằng bút chì (c0-2) ---------- */
const THAN = (w: number) => {
  const h = 0.62 * w;
  const P = (a: number, b: number) => `${(a * w).toFixed(1)} ${(b * h).toFixed(1)}`;
  return {
    than: `M ${P(-0.5, 0.08)} C ${P(-0.38, -0.2)} ${P(-0.15, -0.42)} ${P(0.12, -0.46)} C ${P(0.34, -0.5)} ${P(0.52, -0.3)} ${P(0.5, -0.02)} C ${P(0.48, 0.22)} ${P(0.38, 0.44)} ${P(0.18, 0.46)} C ${P(0.08, 0.47)} ${P(0.03, 0.4)} ${P(0, 0.3)} C ${P(-0.08, 0.36)} ${P(-0.3, 0.3)} ${P(-0.5, 0.08)} Z`,
    khe: `M ${P(0, 0.3)} C ${P(0.01, 0.1)} ${P(0.03, -0.15)} ${P(0.1, -0.38)}`,
    h,
  };
};
/** Đường viền lá gan (cùng dáng LaGan của vat-gan) trong toạ độ quanh tâm, rộng w: dùng để vẽ nét mực bao con phố ở Chương 1 */
export const duongVienGan = (w: number) => THAN(w).than;

/** Lá gan phác bằng bút chì: viền chì xám, vài nét tô chéo; thở nhẹ 1,5%. Phẳng, không mặt. */
export const LaGanChi = ({x, y, w = 560, t = 0, p = 1}: {x: number; y: number; w?: number; t?: number; p?: number}) => {
  const {than, khe} = THAN(w);
  const th = 1 + 0.015 * Math.sin(t * 1.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${th})`}>
      <defs>
        <clipPath id="lg-chi">
          <path d={than} />
        </clipPath>
      </defs>
      <path d={than} fill="#efe3c9" opacity={0.6 * p} />
      <g clipPath="url(#lg-chi)" opacity={0.5 * p}>
        {Array.from({length: 26}, (_, i) => (
          <path key={i} d={`M ${-w * 0.55 + i * 0.045 * w} ${w * 0.4} L ${-w * 0.55 + i * 0.045 * w + w * 0.3} ${-w * 0.4}`} stroke="#8d8b94" strokeWidth={2.2} strokeLinecap="round" />
        ))}
      </g>
      <NetMuc d={than} p={p} mau="#5d5b66" w={5} />
      <NetMuc d={khe} p={Math.max(0, p * 1.4 - 0.4)} mau="#5d5b66" w={4} />
    </g>
  );
};

/* ---------- hình virus vẽ mực (hạt tròn, gai đầu tròn; không mắt, không miệng) ---------- */
export const HinhViRusMuc = ({x, y, r = 70, p, mau = MUC, to = '#d6ccee'}: {x: number; y: number; r?: number; p: number; mau?: string; to?: string}) => {
  const phanThan = Math.min(1, p / 0.45);
  const phanGai = Math.max(0, (p - 0.35) / 0.65);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={to} opacity={0.75 * phanThan} />
      <NetMuc d={`M ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0`} p={phanThan} mau={mau} w={5} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const k = Math.max(0, Math.min(1, phanGai * 12 - i));
        if (k <= 0) return null;
        const r0 = r * 1.0;
        const r1 = r * (1.0 + 0.3 * k);
        return (
          <g key={i}>
            <path d={`M ${(r0 * Math.cos(a)).toFixed(1)} ${(r0 * Math.sin(a)).toFixed(1)} L ${(r1 * Math.cos(a)).toFixed(1)} ${(r1 * Math.sin(a)).toFixed(1)}`} stroke={mau} strokeWidth={5} strokeLinecap="round" />
            <circle cx={r1 * Math.cos(a)} cy={r1 * Math.sin(a)} r={r * 0.1 * k} fill={to} stroke={mau} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- đồ nhỏ: lọ vắc-xin, ống máu, vỉ thuốc, lịch theo dõi ---------- */
type Do = {x: number; y: number; s?: number; vien?: string; op?: number};

/** Lọ vắc-xin: nắp, cổ, thân thuỷ tinh với nước xanh ngọc và nhãn có một mảnh ghép. Tâm lọ ở (x, y). */
export const LoVacXin = ({x, y, s = 1, vien = MUC, op = 1}: Do) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={4} cy={62} rx={52} ry={9} fill={vien} opacity={0.14} />
    <rect x={-24} y={-82} width={48} height={20} rx={6} fill="#9aa6ad" stroke={vien} strokeWidth={4.5} />
    <rect x={-18} y={-64} width={36} height={14} fill="#d6dde0" stroke={vien} strokeWidth={4} />
    <rect x={-40} y={-52} width={80} height={112} rx={20} fill="#e9f3f4" stroke={vien} strokeWidth={5} />
    <path d="M -34 -6 H 34 V 44 Q 34 54 24 54 H -24 Q -34 54 -34 44 Z" fill="#8ed0c6" />
    <rect x={-30} y={-34} width={60} height={42} rx={6} fill="#fff9ea" stroke={vien} strokeWidth={3.5} />
    <ManhGhep x={0} y={-13} s={0.32} />
    <path d="M -30 -42 Q -34 -20 -30 0" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
  </g>
);

/** Ống máu trong giá gỗ (ống mẫu hồng đào nhạt, nghiêng nhẹ, nắp xanh đậm, nhãn trắng); giá có hai lỗ, ống thứ hai thấp hơn. Tâm giá ở (x, y). */
export const OngMau = ({x, y, s = 1, vien = MUC, op = 1}: Do) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={6} cy={78} rx={96} ry={10} fill={vien} opacity={0.14} />
    {[{dx: 22, th: -5, dai: 132, mau: '#f4bfa8'}, {dx: -28, th: 4, dai: 96, mau: '#f6cbb6'}].map((o, i) => (
      <g key={i} transform={`translate(${o.dx} 36) rotate(${o.th})`}>
        <path d={`M -19 ${-o.dai} V -6 A 19 19 0 0 0 19 -6 V ${-o.dai} Z`} fill="#f2f7f7" stroke={vien} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={`M -15 ${-o.dai * 0.5} H 15 V -6 A 15 15 0 0 1 -15 -6 Z`} fill={o.mau} />
        <rect x={-23} y={-o.dai - 20} width={46} height={22} rx={6} fill="#1f4d6b" stroke={vien} strokeWidth={4} />
        <rect x={-14} y={-o.dai * 0.5 - 24} width={28} height={22} rx={3} fill="#fffaf0" stroke={vien} strokeWidth={2.5} />
        <path d={`M -11 ${-o.dai + 6} V ${-o.dai * 0.7}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      </g>
    ))}
    <rect x={-84} y={36} width={168} height={42} rx={9} fill="#d9b27a" stroke={vien} strokeWidth={5} />
    <path d="M -70 46 H 70" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} />
  </g>
);

/** Vỉ thuốc: hai hàng ba viên tròn trong vỉ bạc. Tâm vỉ ở (x, y). */
export const ThuocVi = ({x, y, s = 1, vien = MUC, op = 1}: Do) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={4} cy={58} rx={78} ry={9} fill={vien} opacity={0.14} />
    <rect x={-72} y={-48} width={144} height={100} rx={14} fill="#dfe6ea" stroke={vien} strokeWidth={5} />
    {[0, 1].flatMap((r) => [0, 1, 2].map((c) => ({r, c}))).map(({r, c}) => (
      <g key={`${r}${c}`} transform={`translate(${-44 + c * 44} ${-18 + r * 44})`}>
        <circle r={17} fill="#f6efe0" stroke={vien} strokeWidth={3.5} />
        <path d="M -17 0 H 17" stroke={vien} strokeWidth={2.4} opacity={0.5} />
      </g>
    ))}
    <path d="M -60 -38 H 40" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
  </g>
);

/** Lịch theo dõi: tờ lịch xanh ngọc có lưới ô và dấu tích xanh; hai khuyên trên. Tâm ở (x, y). tich 0..1 vẽ dấu tích dần. */
export const LichTheoDoi = ({x, y, s = 1, vien = MUC, op = 1, tich = 1}: Do & {tich?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={4} cy={70} rx={66} ry={9} fill={vien} opacity={0.14} />
    <rect x={-56} y={-62} width={112} height={128} rx={10} fill="#fff9ea" stroke={vien} strokeWidth={5} />
    <rect x={-56} y={-62} width={112} height={32} rx={10} fill="#5fb5aa" stroke={vien} strokeWidth={5} />
    {[-30, 30].map((dx) => (
      <rect key={dx} x={dx - 5} y={-76} width={10} height={26} rx={5} fill="#d6dde0" stroke={vien} strokeWidth={3.5} />
    ))}
    {[0, 1].flatMap((r) => [0, 1, 2].map((c) => ({r, c}))).map(({r, c}) => (
      <rect key={`${r}${c}`} x={-42 + c * 31} y={-20 + r * 28} width={22} height={18} rx={3} fill="none" stroke={vien} strokeWidth={2.6} opacity={0.5} />
    ))}
    <NetMuc d="M -22 42 L -6 56 L 28 14" p={tich} mau="#2e7d5b" w={8} />
  </g>
);

/* ---------- bút chì lăn ngang tiền cảnh (toạ độ màn hình) ---------- */
/** Bút chì lăn từ phải sang trái ở mép trên màn hình trong [tu, den]: trượt kèm xoay nhẹ như đang lăn */
export const ButChiLan = ({t, tu, den, y = 150}: {t: number; tu: number; den: number; y?: number}) => {
  if (t < tu || t > den) return null;
  const k = (t - tu) / (den - tu);
  const x = 2050 - 2050 * k;
  const op = Math.min(muot(t, tu, 0.3), 1 - muot(t, den - 0.3, 0.3));
  return <ButChi x={x} y={y + 12 * Math.sin(k * 6.3)} goc={-12 + 22 * Math.sin(k * 9)} s={1.1} op={op} />;
};

/** Vật trượt vào từ phía phải (cách chỗ đáp `tuXa` px) rồi đáp xuống kèm một nhịp nảy nhẹ: trả x, độ nảy dọc (px) và độ hiện */
export const truotVao = (t: number, tu: number, dur: number, xDen: number, tuXa: number) => {
  const k = tien(t, tu, dur);
  const e = 1 - Math.pow(1 - k, 3);
  const nay = k > 0.85 ? Math.sin(((k - 0.85) / 0.15) * Math.PI) * 5 : 0;
  return {x: xDen + (1 - e) * tuXa, nay, op: Math.min(1, k * 6)};
};
