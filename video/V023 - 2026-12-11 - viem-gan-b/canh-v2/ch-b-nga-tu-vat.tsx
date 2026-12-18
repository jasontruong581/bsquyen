/* Vật vẽ của KHE B cho Chương 4 "Nguyên nhân và lây truyền": thế giới NGÃ TƯ VÀ BẾP NHÀ (2D phẳng, nét navy, lớp thị sai trời 0,15 · xa 0,4 · giữa 0,7 · chủ thể 1,0 · tiền cảnh 1,3).
   Quy tắc hình (docs hướng hình, quyết định chủ kênh): người là hạt đậu không mặt; virus dùng vat-gan.tsx (không mắt, không biểu cảm); biểu tượng quan hệ tình dục = hai trái tim đứng cách nhau + tam giác cảnh báo vàng (không hình cơ thể);
   ống tiêm vẽ có vạch, nghiêng, đặt trên khay; bốn dụng cụ (dao cạo, bàn chải, dụng cụ xăm dạng bút, khuyên); không máu (chỉ giọt tím pastel), không X đỏ (dấu tích xanh), không icon hôn. Mọi chuyển động tính từ giây t. */
import type {ReactNode} from 'react';
import {FONT} from '../../src/common/overlays';
import {Layer, MAU_TG, THI_SAI, inView, type Cam} from '../../src/dai/the-gioi';
import {NguoiHatDau} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-b-phong-kham';
import {BAN_AN, BEP, BIEN_X, CAU, CUA_RA, DUONG_XANH, HOME_NT, MAT_DAT, NGA_TU, O_CUA} from './ch-b-hang';
import {muot, nay, smooth} from './ch-b-toan';
import {GiotTim, HatDauBe, MAU_GAN} from './vat-gan';

export const N = MAU_TG.navy;
export const XANH = '#2e9e6b';
const GO = '#c99a63';
const GO_SANG = '#e3b783';

/* ================= nền: trời, đồi xa, cây và đèn đường ================= */
const MAY: [number, number][] = Array.from({length: 9}, (_, i) => [1400 + i * 620 + ((i * 97) % 5) * 30, 130 + ((i * 53) % 4) * 45]);
const NHA_XA = Array.from({length: 16}, (_, i) => 700 + i * 430 + ((i * 61) % 3) * 40);
const CAY_GIUA = Array.from({length: 24}, (_, i) => 420 + i * 380 + ((i * 41) % 4) * 36);
const KHUON_CAY = (x: number, c: number) => (
  <g key={x}>
    <rect x={x - 12} y={MAT_DAT - 250} width={24} height={250} rx={6} fill="#c99a63" stroke={N} strokeWidth={4.5} />
    <circle cx={x} cy={MAT_DAT - 300} r={96 + (c % 3) * 16} fill={['#b9cf98', '#c4d3a0', '#a9c97f'][c % 3]} stroke={N} strokeWidth={5} />
    <circle cx={x - 40} cy={MAT_DAT - 330} r={30} fill="#fff" opacity={0.18} />
  </g>
);
export const NenNgaTu = ({cam}: {cam: Cam}) => (
  <>
    <rect width={1920} height={1080} fill="url(#tg-troi)" />
    <Layer cam={cam} f={THI_SAI.troi} home={HOME_NT}>
      {MAY.map(([x, y], i) => (
        <g key={i} opacity={0.75}>
          <ellipse cx={x} cy={y} rx={170} ry={44} fill="#fff" />
          <ellipse cx={x + 90} cy={y - 24} rx={110} ry={40} fill="#fff" />
          <ellipse cx={x - 100} cy={y - 12} rx={90} ry={32} fill="#fff" />
        </g>
      ))}
      <circle cx={2400} cy={220} r={440} fill="url(#tg-bokeh)" opacity={0.55} />
      <circle cx={4200} cy={140} r={380} fill="url(#tg-bokeh)" opacity={0.5} />
    </Layer>
    <Layer cam={cam} f={THI_SAI.xa} home={HOME_NT}>
      <path d="M -400 760 C 200 640 600 700 1100 640 C 1700 580 2100 700 2700 640 C 3300 590 3800 700 4400 650 C 5000 600 5600 700 6300 640 C 6900 590 7500 700 8100 650 V 1100 H -400 Z" fill="#f0dcc0" />
      {NHA_XA.map((x, i) => (
        <g key={x} opacity={0.8}>
          <rect x={x - 60} y={650 - (i % 3) * 14} width={120} height={110 + (i % 3) * 14} fill="#e9d3a8" />
          <polygon points={`${x - 76},${650 - (i % 3) * 14} ${x},${588 - (i % 3) * 14} ${x + 76},${650 - (i % 3) * 14}`} fill="#e3b79e" />
          <rect x={x - 16} y={690 - (i % 3) * 14} width={32} height={34} rx={6} fill="#fff3bd" opacity={0.85} />
        </g>
      ))}
    </Layer>
    <Layer cam={cam} f={THI_SAI.giua} home={HOME_NT}>
      <rect x={-600} y={MAT_DAT - 90} width={9800} height={300} fill="#cfdcb0" />
      {CAY_GIUA.map((x, i) => (i % 4 === 3 ? null : KHUON_CAY(x, i)))}
      {CAY_GIUA.filter((_, i) => i % 4 === 3).map((x) => (
        <g key={x}>
          <path d={`M ${x} ${MAT_DAT - 20} V ${MAT_DAT - 330}`} stroke={N} strokeWidth={6} strokeLinecap="round" />
          <path d={`M ${x - 46} ${MAT_DAT - 300} L ${x - 24} ${MAT_DAT - 352} H ${x + 24} L ${x + 46} ${MAT_DAT - 300} Z`} fill="#f5d99a" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
          <ellipse cx={x} cy={MAT_DAT - 292} rx={52} ry={9} fill="url(#tg-warm)" opacity={0.9} />
        </g>
      ))}
    </Layer>
  </>
);

/* ================= mặt đất: đường, vỉa cỏ, ngã tư, suối, con đường xanh, sàn bếp, sàn hiên ================= */
/** Đoạn mặt đất nằm trong khung (x0..x1 toạ độ thế giới). `xanh` 0..1: con đường xanh "không lây" đã vẽ tới đâu */
export const MatDat = ({x0, x1, xanh}: {x0: number; x1: number; xanh: number}) => {
  const a = x0 - 300;
  const w = x1 - x0 + 600;
  const xanhEnd = DUONG_XANH.x0 + (DUONG_XANH.x1 - DUONG_XANH.x0) * xanh;
  return (
    <g>
      <rect x={a} y={MAT_DAT - 150} width={w} height={150} fill="#d6e3b8" />
      <rect x={a} y={MAT_DAT} width={w} height={400} fill="#ecd3a8" />
      <path d={`M ${a} ${MAT_DAT} H ${a + w}`} stroke={N} strokeWidth={5} />
      <path d={`M ${a} ${MAT_DAT - 150} H ${a + w}`} stroke={N} strokeWidth={3} opacity={0.35} />
      {Array.from({length: Math.ceil(w / 220)}, (_, i) => {
        const xx = Math.floor(a / 220) * 220 + i * 220;
        return <path key={xx} d={`M ${xx} 1010 h 110`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />;
      })}
      {/* đường ngang: ngã tư */}
      <path d={`M ${NGA_TU.x - 150} ${MAT_DAT} L ${NGA_TU.x - 62} ${MAT_DAT - 160} H ${NGA_TU.x + 62} L ${NGA_TU.x + 150} ${MAT_DAT} Z`} fill="#ecd3a8" stroke={N} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${NGA_TU.x} ${MAT_DAT - 10} V ${MAT_DAT - 150}`} stroke="#fff" strokeWidth={8} strokeDasharray="22 18" opacity={0.7} />
      {[-110, -66, -22, 22, 66, 110].map((dx) => (
        <rect key={dx} x={NGA_TU.x + dx - 13} y={MAT_DAT + 14} width={26} height={50} fill="#fff" opacity={0.7} stroke={N} strokeWidth={2.5} />
      ))}
      {/* suối dưới cầu nhỏ */}
      <rect x={CAU.x0 + 20} y={CAU.yMat - 6} width={CAU.x1 - CAU.x0 - 40} height={420} fill="#bfe0ea" stroke={N} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${CAU.x0 + 70 + i * 100} ${CAU.yMat + 80 + (i % 2) * 70} q 20 -14 40 0 t 40 0`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} />
      ))}
      {/* con đường xanh dẫn tới bàn ăn: vẽ dần từ trái sang phải */}
      {xanh > 0.002 && (
        <g>
          <path d={`M ${DUONG_XANH.x0} ${DUONG_XANH.y - 62} H ${xanhEnd} V ${DUONG_XANH.y + 62} H ${DUONG_XANH.x0} Z`} fill="#bfe0a8" stroke={N} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M ${DUONG_XANH.x0 + 20} ${DUONG_XANH.y} H ${Math.max(DUONG_XANH.x0 + 20, xanhEnd - 20)}`} stroke="#fff" strokeWidth={8} strokeDasharray="28 22" strokeLinecap="round" opacity={0.85} />
        </g>
      )}
    </g>
  );
};

/** Cầu nhỏ cong qua suối; điểm trên cầu tại u 0..1 */
export const diemCau = (u: number) => {
  const p0 = {x: CAU.x0, y: CAU.yMat};
  const p1 = {x: (CAU.x0 + CAU.x1) / 2, y: CAU.yMat - 2 * CAU.cao};
  const p2 = {x: CAU.x1, y: CAU.yMat};
  const v = 1 - u;
  return {x: v * v * p0.x + 2 * v * u * p1.x + u * u * p2.x, y: v * v * p0.y + 2 * v * u * p1.y + u * u * p2.y};
};
export const CauNho = () => {
  const d = `M ${CAU.x0} ${CAU.yMat} Q ${(CAU.x0 + CAU.x1) / 2} ${CAU.yMat - 2 * CAU.cao} ${CAU.x1} ${CAU.yMat}`;
  return (
    <g>
      <path d={d} fill="none" stroke={N} strokeWidth={34} strokeLinecap="round" />
      <path d={d} fill="none" stroke={GO_SANG} strokeWidth={24} strokeLinecap="round" />
      {Array.from({length: 11}, (_, i) => {
        const p = diemCau((i + 0.5) / 11);
        return <path key={i} d={`M ${p.x} ${p.y - 10} v 20`} stroke={N} strokeWidth={2.5} opacity={0.4} />;
      })}
      {[CAU.x0 + 20, CAU.x1 - 20].map((x) => (
        <rect key={x} x={x - 14} y={CAU.yMat - 6} width={28} height={MAT_DAT - CAU.yMat + 10} rx={4} fill={GO} stroke={N} strokeWidth={4.5} />
      ))}
    </g>
  );
};

/* ================= bóng hạt đậu (hai đầu cầu), ngôi nhà nhỏ có ô cửa ================= */
/** Bóng hạt đậu: dáng hạt đậu không mặt, màu xám xanh nhạt, hai người y hệt nhau (không ai bị đánh dấu); (x, y) giữa bàn chân */
export const BongHatDau = ({x, y, kieu, op = 1, t = 0, huong = 1}: {x: number; y: number; kieu: 'manh' | 'tron'; op?: number; t?: number; huong?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${huong} 1)`} opacity={op}>
    <NguoiHatDau kieu={kieu} mau="#b9c8d8" tho={t} />
  </g>
);

/** Nhà nhỏ có ô cửa vòm; `mo` 0..1 cửa mở (ánh sáng ấm lọt ra). (x, y) giữa đáy. Cửa ở giữa đáy: cao 110, rộng 78 */
export const NhaNhoCua = ({x, y, w = 260, mo, t}: {x: number; y: number; w?: number; mo: number; t: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={4} cy={6} rx={w * 0.62} ry={12} fill={N} opacity={0.14} />
    <rect x={-w / 2} y={-170} width={w} height={170} fill={MAU_TG.tuong} stroke={N} strokeWidth={5} />
    <polygon points={`${-w * 0.6},-170 0,-262 ${w * 0.6},-170`} fill={MAU_GAN.maiNha} stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-w / 2 + 28} y={-130} width={56} height={56} rx={9} fill="#fff3bd" stroke={N} strokeWidth={4.5} />
    <path d={`M ${-w / 2 + 56} -130 V -74 M ${-w / 2 + 28} -102 H ${-w / 2 + 84}`} stroke={N} strokeWidth={3.5} />
    <path d="M -39 0 V -76 Q -39 -116 0 -116 Q 39 -116 39 -76 V 0 Z" fill={tronNau(mo)} stroke={N} strokeWidth={5} strokeLinejoin="round" />
    {mo > 0.05 && <path d="M -39 0 L -90 40 H 90 L 39 0 Z" fill="#fff3bd" opacity={0.3 * mo} />}
    <path d="M -34 -4 V -76 Q -34 -108 0 -108" fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
    {t < 0 && null}
  </g>
);
const tronNau = (mo: number) => (mo > 0.5 ? '#ffe9b0' : '#b98a5a');

/* ================= nhãn dạng viên thuốc (pill), dấu tích xanh, biển gỗ ================= */
/** Nhãn dạng thẻ: đặt theo toạ độ thế giới (lớp chủ thể), độ rộng theo số chữ. op 0..1. */
export const NhanThe = ({x, y, chu, op, co = 38}: {x: number; y: number; chu: string; op: number; co?: number}) => {
  if (op < 0.01) return null;
  const w = Array.from(chu).length * co * 0.56 + 54;
  return (
    <g opacity={op} transform={`translate(${x} ${y - 8 * (1 - op)})`}>
      <rect x={-w / 2} y={-co * 0.95} width={w} height={co * 1.55} rx={co * 0.5} fill="#fffdf6" stroke={N} strokeWidth={4} />
      <text y={co * 0.14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={co} fill={N}>
        {chu}
      </text>
    </g>
  );
};

/** Dấu tích xanh trong vòng tròn (thay cho mọi dấu X): nảy lên tại giây `tu`, vẽ nét tích dần */
export const DauTichXanh = ({x, y, t, tu, r = 34}: {x: number; y: number; t: number; tu: number; r?: number}) => {
  const e = nay(t - tu, 7, 11);
  if (e <= 0.01) return null;
  const v = smooth((t - tu - 0.08) / 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.12, e)})`}>
      <circle r={r} fill={XANH} stroke={N} strokeWidth={4} />
      <path d={`M ${-r * 0.45} ${r * 0.02} L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.36}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" pathLength={1} strokeDashoffset={1 - v} />
    </g>
  );
};

/** Biển gỗ trên cột đứng trên mặt đất: tâm bảng ở (x, MAT_DAT - cao); nảy lên từ chân cột tại giây tu; children vẽ trong toạ độ bảng (tâm (0,0)) */
export const BienGo = ({x, t, tu, w = 330, h = 280, cao = 380, children}: {x: number; t: number; tu: number; w?: number; h?: number; cao?: number; children?: ReactNode}) => {
  const e = nay(t - tu, 6.5, 10);
  if (e <= 0.01) return null;
  const s = Math.min(1.08, e);
  return (
    <g transform={`translate(${x} ${MAT_DAT}) scale(${s}) translate(${-x} ${-MAT_DAT})`}>
      <ellipse cx={x} cy={MAT_DAT} rx={64} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 11} y={MAT_DAT - cao + h / 2} width={22} height={cao - h / 2} rx={5} fill={GO} stroke={N} strokeWidth={5} />
      <g transform={`translate(${x} ${MAT_DAT - cao})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#f3d9a4" stroke={N} strokeWidth={6} />
        <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={10} fill="none" stroke="#b98a4e" strokeWidth={3.5} />
        {children}
      </g>
    </g>
  );
};

/* ================= biểu tượng trên biển ================= */
/** c4-2 biển một: hạt đậu lớn bế hạt đậu nhỏ quấn chăn, một giọt tím pastel đi theo cung giữa hai hạt (đường mẹ sang con), không mặt, không cảnh sinh */
export const IconMeCon = ({t, tGiot}: {t: number; tGiot: number}) => {
  const u = smooth((t - tGiot) / 1.2);
  const cx = -52 + 104 * u;
  const cy = -66 - 60 * Math.sin(Math.PI * u);
  return (
    <g>
      <g transform="translate(-36 66) scale(0.62)">
        <NguoiHatDau kieu="tron" mau="#e8b4a4" tho={t} />
      </g>
      <g transform="translate(26 70)">
        <HatDauBe x={0} y={0} s={0.82} t={t} />
      </g>
      {u > 0 && u < 1 && <GiotTim x={cx} y={cy} r={11} op={Math.sin(Math.PI * u) * 1.2} />}
    </g>
  );
};

/** c4-2 biển hai: hai trái tim đứng cách nhau, tam giác cảnh báo vàng ở giữa phía trên. KHÔNG hình cơ thể, không hai khối sát nhau. */
const TRAI_TIM = 'M 0 34 C -58 -6 -50 -52 -24 -52 C -8 -52 0 -40 0 -30 C 0 -40 8 -52 24 -52 C 50 -52 58 -6 0 34 Z';
export const IconTinhDuc = ({t, tu}: {t: number; tu: number}) => {
  const e = nay(t - tu, 7, 10);
  const nho = 1 + 0.03 * Math.sin(t * 2.6);
  return (
    <g>
      <g transform={`translate(-106 58) scale(${nho * 0.82})`}>
        <path d={TRAI_TIM} fill="#f4b6c6" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -36 -34 Q -28 -46 -14 -42" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
      <g transform={`translate(106 58) scale(${nho * 0.82})`}>
        <path d={TRAI_TIM} fill="#f4b6c6" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -36 -34 Q -28 -46 -14 -42" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
      <g transform={`translate(0 -14) scale(${0.86 * Math.min(1.1, e)})`}>
        <path d="M 0 -70 L 66 44 H -66 Z" fill={MAU_GAN.co} stroke={N} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 0 -26 V 8" stroke={N} strokeWidth={9} strokeLinecap="round" />
        <circle cx={0} cy={28} r={6} fill={N} />
      </g>
    </g>
  );
};

/** c4-3 biển ba: ống tiêm nghiêng đặt trên khay (barrel có vạch, mép gờ phẳng, cần đẩy với tay đẩy dẹt), một chấm tím pastel cạnh đầu kim; không kim chạm da */
export const IconKimTiem = ({t, tu}: {t: number; tu: number}) => {
  const e = nay(t - tu, 6, 9);
  return (
    <g transform={`scale(${Math.min(1.08, e)})`}>
      <rect x={-140} y={20} width={280} height={74} rx={14} fill="#dfe8ee" stroke={N} strokeWidth={5} />
      <rect x={-120} y={30} width={240} height={14} rx={7} fill="#fff" opacity={0.55} />
      <g transform="translate(0 34) rotate(-24)">
        {/* thân ống */}
        <rect x={-92} y={-20} width={150} height={40} rx={7} fill="#f1f7f8" stroke={N} strokeWidth={5} />
        <rect x={-86} y={-6} width={84} height={24} fill="#cfe6ef" opacity={0.9} />
        {[-70, -48, -26, -4, 18, 40].map((x, i) => (
          <path key={x} d={`M ${x} -20 v ${i % 2 ? 10 : 16}`} stroke={N} strokeWidth={3} />
        ))}
        {/* gờ phẳng ở đuôi, cần đẩy, tay đẩy dẹt */}
        <rect x={-104} y={-32} width={12} height={64} rx={3} fill="#dfe8ee" stroke={N} strokeWidth={4.5} />
        <path d="M -104 0 H -138" stroke={N} strokeWidth={8} strokeLinecap="round" />
        <rect x={-150} y={-26} width={12} height={52} rx={3} fill="#dfe8ee" stroke={N} strokeWidth={4.5} />
        {/* đầu nối và kim ngắn */}
        <path d="M 58 -10 H 76 L 82 -4 V 4 L 76 10 H 58 Z" fill="#cfd6dc" stroke={N} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 82 0 H 140" stroke={N} strokeWidth={4.5} strokeLinecap="round" />
      </g>
      <GiotTim x={86} y={4} r={9} />
    </g>
  );
};

/** Một dụng cụ trên giá (tâm (0,0)); kieu: dao cạo, bàn chải, dụng cụ xăm dạng bút, khuyên */
export type KieuDungCu = 'dao' | 'ban' | 'xam' | 'khuyen';
const DungCu = ({kieu}: {kieu: KieuDungCu}) => {
  if (kieu === 'dao')
    return (
      <g transform="rotate(-18)">
        <rect x={-14} y={-6} width={28} height={92} rx={8} fill="#8fb3d9" stroke={N} strokeWidth={4.5} />
        <path d="M -34 -6 H 34 L 30 -34 H -30 Z" fill="#cfd6dc" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M -22 -22 H 22" stroke="#fff" strokeWidth={4} opacity={0.7} />
      </g>
    );
  if (kieu === 'ban')
    return (
      <g transform="rotate(14)">
        <path d="M -9 90 L -9 -2 Q -9 -14 0 -14 H 10 V -2 H 3 V 90 Z" fill="#9fd0c3" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        <rect x={-14} y={-60} width={30} height={46} rx={6} fill="#fff" stroke={N} strokeWidth={4.5} />
        {[-8, 0, 8].map((x) => (
          <path key={x} d={`M ${x + 1} -56 v -16`} stroke={N} strokeWidth={4} strokeLinecap="round" />
        ))}
      </g>
    );
  if (kieu === 'xam')
    return (
      <g transform="rotate(-10)">
        {/* thân dụng cụ xăm dạng bút: cán lục giác có đai, đầu côn nhọn, dây cuộn bên cạnh */}
        <path d="M -16 86 L -20 20 L -14 -12 H 14 L 20 20 L 16 86 Z" fill="#f2c063" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        {[6, 34, 62].map((y) => (
          <path key={y} d={`M -19 ${y} H 19`} stroke={N} strokeWidth={3.2} opacity={0.7} />
        ))}
        <path d="M -14 -12 L 0 -62 L 14 -12 Z" fill="#cfd6dc" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M 16 80 C 52 70 40 108 70 98" fill="none" stroke={N} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  return (
    <g>
      <circle r={36} fill="none" stroke={N} strokeWidth={14} />
      <circle r={36} fill="none" stroke="#cfd6dc" strokeWidth={7} />
      <circle cx={0} cy={-36} r={11} fill="#e3b783" stroke={N} strokeWidth={4} />
    </g>
  );
};
/** c4-3 biển bốn: giá bốn dụng cụ xếp 2x2, mỗi dụng cụ nảy lên tại mốc riêng; hai chấm tím pastel hiện sau chữ "dính" (không máu) */
export const IconDungCu = ({t, tu, tChom}: {t: number; tu: [number, number, number, number]; tChom: number}) => {
  const vt: {k: KieuDungCu; x: number; y: number}[] = [
    {k: 'dao', x: -74, y: -34},
    {k: 'ban', x: 74, y: -34},
    {k: 'xam', x: -74, y: 66},
    {k: 'khuyen', x: 74, y: 56},
  ];
  const chom = nay(t - tChom, 7, 10);
  return (
    <g>
      {vt.map((v, i) => {
        const e = nay(t - tu[i], 7, 10);
        if (e <= 0.01) return null;
        return (
          <g key={v.k} transform={`translate(${v.x} ${v.y}) scale(${0.72 * Math.min(1.12, e)})`}>
            <DungCu kieu={v.k} />
          </g>
        );
      })}
      {chom > 0.05 && (
        <g transform={`scale(${Math.min(1, chom)})`}>
          <GiotTim x={-74} y={44} r={9} />
          <GiotTim x={74} y={34} r={9} />
        </g>
      )}
    </g>
  );
};

/* ================= sáu biểu tượng "không lây" trên đường xanh ================= */
export type KieuLay = 'mam' | 'coc' | 'chen' | 'tay' | 'om' | 'ho';
export const IconKhongLay = ({kieu, t}: {kieu: KieuLay; t: number}) => {
  if (kieu === 'mam')
    return (
      <g>
        <ellipse cx={0} cy={40} rx={86} ry={20} fill="#fffaf0" stroke={N} strokeWidth={5} />
        <ellipse cx={-34} cy={20} rx={26} ry={13} fill="#f4c27a" stroke={N} strokeWidth={4} />
        <ellipse cx={30} cy={22} rx={26} ry={13} fill="#a9c97f" stroke={N} strokeWidth={4} />
        <path d="M -12 36 Q 0 8 12 36 Z" fill="#fffdf6" stroke={N} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -40 -22 q 10 -22 0 -40 M 0 -26 q 10 -22 0 -40 M 40 -22 q 10 -22 0 -40" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} transform={`translate(0 ${3 * Math.sin(t * 2)})`} />
      </g>
    );
  if (kieu === 'coc')
    return (
      <g>
        <path d="M -62 -36 H -6 L -14 52 Q -34 62 -54 52 Z" fill="#cfe6ef" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-58} y={-8} width={48} height={50} fill="#9fd0e8" opacity={0.7} />
        <path d="M 6 -6 H 66 L 58 56 H 14 Z" fill="#fff3bd" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -48 -22 V 20" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </g>
    );
  if (kieu === 'chen')
    return (
      <g>
        <path d="M -62 -2 H 62 Q 62 52 0 56 Q -62 52 -62 -2 Z" fill="#fffaf0" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -56 14 H 56" stroke="#6fa8dc" strokeWidth={8} />
        <path d="M -20 -4 L 38 -78 M -4 -4 L 54 -70" stroke={N} strokeWidth={7} strokeLinecap="round" />
        <path d="M -20 -4 L 38 -78 M -4 -4 L 54 -70" stroke="#e3b783" strokeWidth={3.4} strokeLinecap="round" />
      </g>
    );
  if (kieu === 'tay')
    return (
      <g>
        <path d="M -100 28 L -18 -2" stroke={N} strokeWidth={42} strokeLinecap="round" />
        <path d="M -100 28 L -18 -2" stroke="#9fc5e8" strokeWidth={32} strokeLinecap="round" />
        <path d="M 100 28 L 18 -2" stroke={N} strokeWidth={42} strokeLinecap="round" />
        <path d="M 100 28 L 18 -2" stroke="#f0b6a2" strokeWidth={32} strokeLinecap="round" />
        <circle cx={-10} cy={-4} r={28} fill="#f1d9c0" stroke={N} strokeWidth={5} />
        <circle cx={14} cy={-4} r={28} fill="#f1d9c0" stroke={N} strokeWidth={5} />
        <path d="M -20 -16 Q -4 -26 8 -18" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
    );
  if (kieu === 'om')
    return (
      <g>
        <g transform="translate(-26 74) scale(0.36)">
          <NguoiHatDau kieu="tron" mau="#c9b3e6" tho={t} />
        </g>
        <g transform="translate(34 74) scale(0.3) rotate(-6)">
          <NguoiHatDau kieu="manh" mau="#f2c063" tho={t + 1} />
        </g>
        <path d="M -62 24 Q 4 -4 66 24" fill="none" stroke={N} strokeWidth={13} strokeLinecap="round" />
        <path d="M -62 24 Q 4 -4 66 24" fill="none" stroke="#f0b6a2" strokeWidth={6.5} strokeLinecap="round" />
      </g>
    );
  return (
    <g>
      {[
        [-58, 6, 38],
        [-14, -22, 46],
        [38, 8, 40],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#fffdf6" stroke={N} strokeWidth={5} />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.2} fill="#fff" opacity={0.8} />
        </g>
      ))}
      {[
        [78, 24],
        [92, 4],
        [86, 46],
      ].map(([x, y], i) => (
        <circle key={i} cx={x + 4 * Math.sin(t * 3 + i)} cy={y} r={6} fill="#cfe6ef" stroke={N} strokeWidth={3} />
      ))}
    </g>
  );
};

/** Biển nhỏ trên cột cho một biểu tượng "không lây": hiện cùng dấu tích xanh tại giây `tu` */
export const BienKhongLay = ({x, kieu, t, tu}: {x: number; kieu: KieuLay; t: number; tu: number}) => {
  const e = nay(t - tu, 6.5, 10);
  if (e <= 0.01) return null;
  const s = Math.min(1.08, e);
  return (
    <g transform={`translate(${x} ${DUONG_XANH.y - 56}) scale(${s}) translate(${-x} ${-(DUONG_XANH.y - 56)})`}>
      <rect x={x - 9} y={DUONG_XANH.y - 56 - 250} width={18} height={250} rx={5} fill={GO} stroke={N} strokeWidth={4.5} />
      <g transform={`translate(${x} ${DUONG_XANH.y - 56 - 250})`}>
        <rect x={-130} y={-112} width={260} height={224} rx={18} fill="#f3d9a4" stroke={N} strokeWidth={5.5} />
        <rect x={-118} y={-100} width={236} height={200} rx={10} fill="none" stroke="#b98a4e" strokeWidth={3} />
        <g transform="translate(0 -2)">
          <IconKhongLay kieu={kieu} t={t} />
        </g>
        <DauTichXanh x={104} y={-96} t={t} tu={tu + 0.1} r={32} />
      </g>
    </g>
  );
};

/* ================= căn bếp ================= */
/** Căn bếp cắt ngang: tường, sàn gỗ, ô cửa sổ có rèm, kệ lọ, đèn treo (sáng theo `den` 0..1), cửa vào bên trái (đường xanh) và cửa ra hiên bên phải. */
export const CanBep = ({t, den}: {t: number; den: number}) => (
  <g>
    {/* mái nhà phía trên căn bếp */}
    <polygon points={`${BEP.x0 - 100},190 ${(BEP.x0 + BEP.x1) / 2},-70 ${BEP.x1 + 100},190`} fill="#e3b79e" stroke={N} strokeWidth={6} strokeLinejoin="round" />
    <rect x={BEP.x0 - 40} y={180} width={BEP.x1 - BEP.x0 + 80} height={46} fill="#d9a766" stroke={N} strokeWidth={5.5} />
    {/* tường trong */}
    <rect x={BEP.x0} y={226} width={BEP.x1 - BEP.x0} height={MAT_DAT - 226} fill="#f7e4c4" stroke={N} strokeWidth={6} />
    <rect x={BEP.x0} y={600} width={BEP.x1 - BEP.x0} height={MAT_DAT - 600} fill="#efd3a2" />
    <path d={`M ${BEP.x0} 600 H ${BEP.x1}`} stroke={N} strokeWidth={4} opacity={0.6} />
    {Array.from({length: 13}, (_, i) => (
      <path key={i} d={`M ${BEP.x0 + 60 + i * 140} 600 V ${MAT_DAT}`} stroke="#e2c08a" strokeWidth={4} />
    ))}
    {/* sàn gỗ */}
    <rect x={BEP.x0} y={MAT_DAT} width={BEP.x1 - BEP.x0} height={230} fill="#e3b783" />
    <path d={`M ${BEP.x0} ${MAT_DAT} H ${BEP.x1}`} stroke={N} strokeWidth={5} />
    {Array.from({length: 13}, (_, i) => (
      <path key={i} d={`M ${BEP.x0 + 40 + i * 140} ${MAT_DAT} L ${BEP.x0 + i * 140 - 30} 1100`} stroke="#d1aa78" strokeWidth={4} opacity={0.7} />
    ))}
    {/* cửa sổ có rèm */}
    <g transform="translate(6900 410)">
      <rect x={-120} y={-130} width={240} height={270} rx={14} fill="#fdf0d4" stroke={N} strokeWidth={6} />
      <rect x={-98} y={-108} width={196} height={226} rx={8} fill="#d9eef7" />
      <circle cx={40} cy={-52} r={30} fill="#fff3bd" opacity={0.9} />
      <path d="M -98 -108 L 98 118 M -98 5 H 98 M 0 -108 V 118" stroke="#fdf0d4" strokeWidth={8} />
      <path d="M -120 -130 C -90 -60 -138 20 -108 140 H -54 C -70 40 -42 -60 -40 -130 Z" fill="#f0a58a" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 120 -130 C 90 -60 138 20 108 140 H 54 C 70 40 42 -60 40 -130 Z" fill="#f0a58a" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    </g>
    {/* kệ lọ */}
    <g transform="translate(7960 420)">
      <rect x={-120} y={0} width={240} height={16} rx={6} fill={GO} stroke={N} strokeWidth={4.5} />
      <rect x={-96} y={-60} width={50} height={60} rx={12} fill="#b9d6ee" stroke={N} strokeWidth={4.5} />
      <rect x={-20} y={-46} width={44} height={46} rx={10} fill="#f4c27a" stroke={N} strokeWidth={4.5} />
      <circle cx={80} cy={-28} r={28} fill="#a9c97f" stroke={N} strokeWidth={4.5} />
    </g>
    {/* đèn treo trên bàn ăn */}
    <g transform={`translate(${BAN_AN.x} 226)`}>
      <circle cx={0} cy={250} r={380 * (0.55 + 0.45 * den)} fill="url(#tg-warm)" opacity={0.35 + 0.6 * den} />
      <path d="M 0 0 V 130" stroke={N} strokeWidth={5} />
      <path d="M -62 202 C -62 160 -34 134 0 134 C 34 134 62 160 62 202 Z" fill="#f08a4b" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={206} rx={74} ry={16} fill="#fff3bd" opacity={0.7 + 0.3 * den} />
    </g>
    {/* khung cửa vào (trái) và cửa ra hiên (phải) */}
    {[BEP.x0, CUA_RA.x].map((x) => (
      <g key={x}>
        <path d={`M ${x - 62} ${MAT_DAT} V 520 Q ${x - 62} 440 ${x} 440 Q ${x + 62} 440 ${x + 62} 520 V ${MAT_DAT}`} fill="#fff3d9" stroke={N} strokeWidth={6} />
        <path d={`M ${x - 62} ${MAT_DAT} V 520 Q ${x - 62} 440 ${x} 440 Q ${x + 62} 440 ${x + 62} 520 V ${MAT_DAT}`} fill="none" stroke={GO} strokeWidth={14} opacity={0.9} />
        <path d={`M ${x - 62} ${MAT_DAT} V 520 Q ${x - 62} 440 ${x} 440 Q ${x + 62} 440 ${x + 62} 520 V ${MAT_DAT}`} fill="none" stroke={N} strokeWidth={5} />
      </g>
    ))}
    {t < -1 && null}
  </g>
);

/** Bàn ăn tâm (BAN_AN.x), mặt bàn y = BAN_AN.y: khăn, chân, mâm cơm với ba món và bát, hơi nóng; vẽ SAU các thành viên ngồi sau bàn */
export const BanAnGiaDinh = ({t, hoi}: {t: number; hoi: number}) => {
  const {x, y, w} = BAN_AN;
  return (
    <g>
      {[-1, 1].map((s) => (
        <rect key={s} x={x + s * (w / 2 - 10) - 15} y={y + 30} width={30} height={MAT_DAT - y - 30} rx={6} fill={GO} stroke={N} strokeWidth={5} />
      ))}
      <rect x={x - w / 2 + 14} y={y + 24} width={w - 28} height={26} rx={6} fill={GO_SANG} stroke={N} strokeWidth={5} />
      <rect x={x - w / 2} y={y} width={w} height={34} rx={12} fill="#d9a766" stroke={N} strokeWidth={5.5} />
      <path d={`M ${x - w / 2 + 24} ${y + 10} H ${x + 80}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={5} strokeLinecap="round" />
      <rect x={x - w / 2 + 70} y={y - 6} width={w - 140} height={12} rx={4} fill="#f0a58a" stroke={N} strokeWidth={4} />
      {/* mâm cơm chung ở giữa */}
      <ellipse cx={x} cy={y - 14} rx={168} ry={24} fill="#fffaf0" stroke={N} strokeWidth={5} />
      <ellipse cx={x} cy={y - 17} rx={128} ry={13} fill="#f1e6cf" />
      <ellipse cx={x - 70} cy={y - 34} rx={42} ry={17} fill="#f4c27a" stroke={N} strokeWidth={4} />
      <ellipse cx={x + 6} cy={y - 38} rx={38} ry={16} fill="#a9c97f" stroke={N} strokeWidth={4} />
      <ellipse cx={x + 76} cy={y - 32} rx={40} ry={16} fill="#e8a57a" stroke={N} strokeWidth={4} />
      {/* bát cơm trước mỗi người */}
      {[-260, -140, 140, 260].map((dx, i) => (
        <g key={i} transform={`translate(${x + dx} ${y - 12})`}>
          <path d="M -30 -4 H 30 Q 30 24 0 26 Q -30 24 -30 -4 Z" fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
          <path d="M -26 -4 Q 0 -30 26 -4 Z" fill="#fffdf6" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
        </g>
      ))}
      {/* hơi nóng cuộn lên từ mâm */}
      {hoi > 0.01 &&
        [0, 1, 2, 3, 4].map((i) => {
          const age = (t * 0.3 + i / 5) % 1;
          return <ellipse key={i} cx={x - 110 + i * 56 + 14 * Math.sin(age * 6 + i * 2)} cy={y - 60 - age * 190} rx={22 + age * 24} ry={17 + age * 20} fill="#fffaf0" opacity={Math.sin(Math.PI * age) * 0.5 * hoi} />;
        })}
    </g>
  );
};

/** Đôi đũa chuyền gắp: cặp đũa đi theo cung từ mâm tới bát bên cạnh, lặp theo nhịp */
export const DuaChuyen = ({t, tu, tuDen, x0, x1, y}: {t: number; tu: number; tuDen: number; x0: number; x1: number; y: number}) => {
  if (t < tu || t > tuDen) return null;
  const chuKy = 1.7;
  const u = ((t - tu) % chuKy) / chuKy;
  const e = smooth(u < 0.5 ? u / 0.5 : 1 - (u - 0.5) / 0.5);
  const x = x0 + (x1 - x0) * e;
  const yy = y - 90 * Math.sin(Math.PI * e);
  return (
    <g transform={`translate(${x.toFixed(1)} ${yy.toFixed(1)}) rotate(${-24 + 14 * e})`} opacity={muot(t, tu, 0.4) * (1 - muot(t, tuDen - 0.4, 0.4))}>
      <path d="M 0 0 L 104 -12 M 0 10 L 104 0" stroke={N} strokeWidth={7} strokeLinecap="round" />
      <path d="M 0 0 L 104 -12 M 0 10 L 104 0" stroke="#e3b783" strokeWidth={3.4} strokeLinecap="round" />
    </g>
  );
};

/** Trạm nhỏ cạnh bàn ăn: bàn con có phiếu xét nghiệm (kẻ dòng, không chữ số) và lọ vắc-xin nhỏ; (x) tâm, mặt bàn ở y = MAT_DAT - 90 */
export const TramNho = ({x, t, tuPhieu, tuLo}: {x: number; t: number; tuPhieu: number; tuLo: number}) => {
  const y = MAT_DAT - 96;
  const ePhieu = nay(t - tuPhieu, 7, 10);
  const eLo = nay(t - tuLo, 7, 10);
  return (
    <g>
      <rect x={x - 130} y={y} width={260} height={24} rx={8} fill="#d9a766" stroke={N} strokeWidth={5} />
      {[-1, 1].map((s) => (
        <rect key={s} x={x + s * 100 - 10} y={y + 24} width={20} height={MAT_DAT - y - 24} rx={5} fill={GO} stroke={N} strokeWidth={4.5} />
      ))}
      <g transform={`translate(${x - 56} ${y - 4}) scale(${Math.min(1.08, ePhieu)})`} opacity={Math.min(1, ePhieu * 3)}>
        <rect x={-58} y={-132} width={116} height={132} fill="#fffdf6" stroke={N} strokeWidth={4.5} />
        {[-100, -76, -52, -28].map((yy) => (
          <path key={yy} d={`M -40 ${yy} h ${yy === -28 ? 50 : 80}`} stroke={N} strokeWidth={3.5} strokeLinecap="round" opacity={0.45} />
        ))}
        <rect x={-18} y={-148} width={36} height={22} rx={6} fill="#9aa6ad" stroke={N} strokeWidth={4} />
      </g>
      <g transform={`translate(${x + 62} ${y - 4}) scale(${0.62 * Math.min(1.1, eLo)})`} opacity={Math.min(1, eLo * 3)}>
        <rect x={-48} y={-176} width={96} height={176} rx={20} fill="#f1f7f8" fillOpacity={0.92} stroke={N} strokeWidth={6} />
        <rect x={-48} y={-110} width={96} height={110} rx={20} fill="#bfe3dc" opacity={0.9} />
        <rect x={-34} y={-210} width={68} height={36} rx={8} fill="#9aa6ad" stroke={N} strokeWidth={6} />
        <rect x={-36} y={-130} width={72} height={56} rx={5} fill="#fbf3e0" stroke={N} strokeWidth={4} />
      </g>
    </g>
  );
};

/* ================= hiên nhà và ô cửa sổ sáng đèn ================= */
export const HienNha = ({t, sang, xoa = 0}: {t: number; sang: number; /** 0..1: xoá thanh giằng và vệt sáng trong ô cửa khi máy quay xuyên qua, chỉ còn mặt kính phẳng #fff3d9 */ xoa?: number}) => {
  const x0 = CUA_RA.x + 60;
  const x1 = 10500;
  const {x, y, w, h} = O_CUA;
  return (
    <g>
      {/* tường ngoài có ván ngang */}
      <rect x={x0} y={150} width={x1 - x0} height={MAT_DAT - 150} fill="#f2d9b4" stroke={N} strokeWidth={6} />
      {Array.from({length: 11}, (_, i) => (
        <path key={i} d={`M ${x0} ${210 + i * 62} H ${x1}`} stroke="#dfc08c" strokeWidth={4} />
      ))}
      {/* mái hiên */}
      <path d={`M ${x0 - 40} 150 L ${x0 + 40} 70 H ${x1 + 40} V 150 Z`} fill="#e3b79e" stroke={N} strokeWidth={6} strokeLinejoin="round" />
      {/* sàn hiên và hàng cột lan can thấp */}
      <rect x={x0 - 40} y={MAT_DAT} width={x1 - x0 + 120} height={150} fill="#e3b783" stroke={N} strokeWidth={5} />
      {Array.from({length: 12}, (_, i) => (
        <path key={i} d={`M ${x0 + i * 170} ${MAT_DAT} L ${x0 + i * 170 - 40} ${MAT_DAT + 150}`} stroke="#d1aa78" strokeWidth={4} opacity={0.7} />
      ))}
      {/* đèn lồng treo bên cửa ra */}
      <g transform="translate(8820 240)">
        <path d="M 0 -90 V 0" stroke={N} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={52} ry={16} fill="url(#tg-warm)" opacity={0.9} transform="translate(0 50)" />
        <path d="M -34 6 C -52 54 -30 110 0 114 C 30 110 52 54 34 6 Z" fill="#f4b36e" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -20 14 C -26 54 -18 90 0 98" fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
        <rect x={-26} y={-6} width={52} height={14} rx={4} fill={GO} stroke={N} strokeWidth={4} />
      </g>
      {/* chậu cây */}
      <g transform="translate(9120 880)">
        <path d="M -46 -64 H 46 L 36 0 H -36 Z" fill="#d9825b" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 0 -64 C -20 -120 -50 -140 -66 -150 C -40 -160 -10 -130 0 -64 M 0 -64 C 20 -130 50 -156 74 -156 C 60 -130 30 -100 0 -64" fill="#a9c97f" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
      </g>
      {/* ô cửa sổ sáng đèn (cùng hình học với phòng xét nghiệm đầu Chương 5) */}
      <g transform={`translate(${x} ${y})`}>
        <ellipse cx={0} cy={20} rx={820 * (0.4 + 0.6 * sang)} ry={720 * (0.4 + 0.6 * sang)} fill="url(#tg-warm)" opacity={0.95 * sang} />
        <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={14} fill={GO_SANG} stroke={N} strokeWidth={5} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={tronSang(sang)} stroke={N} strokeWidth={5} />
        <path d={`M 0 ${-h / 2} V ${h / 2} M ${-w / 2} 0 H ${w / 2}`} stroke={N} strokeWidth={6} opacity={1 - xoa} />
        <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w / 2 - 22} height={h / 2 - 26} rx={6} fill="#fff" opacity={0.28 * sang * (1 - xoa)} />
        <path d={`M ${-w / 2 - 34} ${h / 2 + 18} H ${w / 2 + 34}`} stroke={N} strokeWidth={10} strokeLinecap="round" />
        <path d={`M ${-w / 2 - 40} ${-h / 2 - 30} Q ${-w / 2 + 10} ${h / 4} ${-w / 2 - 14} ${h / 2}`} fill="#f0c9b0" stroke={N} strokeWidth={4} />
        <path d={`M ${w / 2 + 40} ${-h / 2 - 30} Q ${w / 2 - 10} ${h / 4} ${w / 2 + 14} ${h / 2}`} fill="#f0c9b0" stroke={N} strokeWidth={4} />
        <path d={`M ${-w / 2} ${h / 2 + 20} L ${-w / 2 - 120} ${MAT_DAT - y + 120} H ${w / 2 + 120} L ${w / 2} ${h / 2 + 20} Z`} fill="#fff3bd" opacity={0.18 * sang} />
        {t < -1 && null}
      </g>
    </g>
  );
};
const tronSang = (s: number) => {
  const a = [0x9f, 0xb3, 0xc8];
  const b = [0xff, 0xf3, 0xd9];
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * Math.max(0, Math.min(1, s)));
  return `#${[0, 1, 2].map((i) => c(i).toString(16).padStart(2, '0')).join('')}`;
};

export {inView, muot};
