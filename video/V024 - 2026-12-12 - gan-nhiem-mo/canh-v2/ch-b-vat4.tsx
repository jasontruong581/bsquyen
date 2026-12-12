/* Vật vẽ của KHE B V024 cho Chương 4 "Nguyên nhân và yếu tố nguy cơ": quảng trường Phố gan buổi sáng (2D phẳng, nét navy, lớp thị sai trời 0,15 · xa 0,4 · giữa 0,7 · chủ thể 1,0).
   Quy tắc hình: không đổ lỗi, không chê người béo (thừa cân chỉ là đồng hồ kim), không hình cơ thể to nhỏ bất thường, rượu là thang trượt trừu tượng (không chai, không ly, không người), thực phẩm chỉ là biểu tượng trơn;
   người = hạt đậu không mặt, mọi hạt cùng bảng màu trung tính; không đỏ báo động (viêm = cam đất nhạt), không virus. Mọi chuyển động tính từ giây t hoặc props, không giữ trạng thái giữa các khung. */
import type {ReactNode} from 'react';
import {FONT} from '../../src/common/overlays';
import {Layer, MAU_TG, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {NguoiHatDau} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-b-phong-kham';
import {HatMo, LaGanMo, MAU_MO, NhaMo} from './vat-mo';
import {DongHoHuyetAp, DongHoKim, GiotDuong, OngMoMau} from './bieu-tuong-gan-mo';
import {HOME_QT, MAT_DAT, O_CUA, O_DEN, O_DEN_X, O_DEN_Y, TOA, MAU_AN_SANG} from './ch-b-hang';
import {clamp01, lerp, muot, nay, smooth} from './ch-b-toan';

export const N = MAU_TG.navy;
const GO = '#c99a63';
const GO_SANG = '#e3b783';

/* ================= nền: trời, đồi xa, phố nhà gan, cây và đèn đường ================= */
const MAY: [number, number][] = Array.from({length: 11}, (_, i) => [1000 + i * 720 + ((i * 97) % 5) * 30, 130 + ((i * 53) % 4) * 45]);
const NHA_XA = Array.from({length: 22}, (_, i) => 700 + i * 440 + ((i * 61) % 3) * 40);
const CAY_GIUA = Array.from({length: 30}, (_, i) => 700 + i * 340 + ((i * 41) % 4) * 36);
const Cay = ({x, c}: {x: number; c: number}) => (
  <g>
    <rect x={x - 12} y={MAT_DAT - 250} width={24} height={250} rx={6} fill={GO} stroke={N} strokeWidth={4.5} />
    <circle cx={x} cy={MAT_DAT - 300} r={96 + (c % 3) * 16} fill={['#b9cf98', '#c4d3a0', '#a9c97f'][c % 3]} stroke={N} strokeWidth={5} />
    <circle cx={x - 40} cy={MAT_DAT - 330} r={30} fill="#fff" opacity={0.18} />
  </g>
);
export const NenQuangTruong = ({cam}: {cam: Cam}) => (
  <>
    <rect width={1920} height={1080} fill="url(#tg-troi)" />
    <Layer cam={cam} f={THI_SAI.troi} home={HOME_QT}>
      {MAY.map(([x, y], i) => (
        <g key={i} opacity={0.75}>
          <ellipse cx={x} cy={y} rx={170} ry={44} fill="#fff" />
          <ellipse cx={x + 90} cy={y - 24} rx={110} ry={40} fill="#fff" />
          <ellipse cx={x - 100} cy={y - 12} rx={90} ry={32} fill="#fff" />
        </g>
      ))}
      <circle cx={2500} cy={230} r={440} fill="url(#tg-bokeh)" opacity={0.55} />
      <circle cx={4400} cy={150} r={380} fill="url(#tg-bokeh)" opacity={0.5} />
    </Layer>
    <Layer cam={cam} f={THI_SAI.xa} home={HOME_QT}>
      <path d="M 200 760 C 800 640 1200 700 1700 640 C 2300 580 2700 700 3300 640 C 3900 590 4400 700 5000 650 C 5600 600 6200 700 6900 640 C 7500 590 8100 700 8700 650 C 9300 600 9800 700 10300 650 V 1100 H 200 Z" fill="#f0dcc0" />
      {NHA_XA.map((x, i) => (
        <g key={x} opacity={0.8}>
          <rect x={x - 60} y={650 - (i % 3) * 14} width={120} height={110 + (i % 3) * 14} fill="#e9d3a8" />
          <polygon points={`${x - 76},${650 - (i % 3) * 14} ${x},${588 - (i % 3) * 14} ${x + 76},${650 - (i % 3) * 14}`} fill="#e3b79e" />
          <rect x={x - 16} y={690 - (i % 3) * 14} width={32} height={34} rx={6} fill="#fff3bd" opacity={0.85} />
        </g>
      ))}
    </Layer>
    <Layer cam={cam} f={THI_SAI.giua} home={HOME_QT}>
      <rect x={200} y={MAT_DAT - 90} width={10600} height={300} fill="#cfdcb0" />
      {CAY_GIUA.map((x, i) =>
        i % 4 === 3 ? (
          <g key={x}>
            <path d={`M ${x} ${MAT_DAT - 20} V ${MAT_DAT - 330}`} stroke={N} strokeWidth={6} strokeLinecap="round" />
            <path d={`M ${x - 46} ${MAT_DAT - 300} L ${x - 24} ${MAT_DAT - 352} H ${x + 24} L ${x + 46} ${MAT_DAT - 300} Z`} fill="#f5d99a" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
            <ellipse cx={x} cy={MAT_DAT - 292} rx={52} ry={9} fill="url(#tg-warm)" opacity={0.9} />
          </g>
        ) : (
          <Cay key={x} x={x} c={i} />
        ),
      )}
    </Layer>
  </>
);

/** Mặt đất quảng trường: bãi cỏ, vỉa đá, lối lát đá */
export const MatDatQT = ({x0, x1}: {x0: number; x1: number}) => {
  const a = x0 - 300;
  const w = x1 - x0 + 600;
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
      {Array.from({length: Math.ceil(w / 160)}, (_, i) => {
        const xx = Math.floor(a / 160) * 160 + i * 160;
        return <path key={xx} d={`M ${xx} ${MAT_DAT} l -40 130`} stroke="#d9b98a" strokeWidth={3} opacity={0.55} />;
      })}
    </g>
  );
};

/* ================= nhà gan nền xa (Phố gan buổi sáng) trên mặt đất ================= */
export const PhoNenQT = ({t, xs}: {t: number; xs: number[]}) => (
  <g>
    {xs.map((x, i) => (
      <NhaMo key={x} x={x} y={MAT_DAT - 6} w={150} t={t + i} muc={1} kho={i % 2 ? 'trai' : 'phai'} />
    ))}
  </g>
);

/* ================= sợi chỉ yếu tố: mảnh, mọi sợi cùng độ đậm ================= */
export const SoiYeuTo = ({x1, y1, x2, y2, hien = 1, dam = 0, t = 0, op = 1, chung = 0.1, seed = 0}: {x1: number; y1: number; x2: number; y2: number; hien?: number; dam?: number; t?: number; op?: number; chung?: number; seed?: number}) => {
  const h = clamp01(hien);
  if (h <= 0.001) return null;
  const dai = Math.hypot(x2 - x1, y2 - y1);
  const cx = (x1 + x2) / 2 + Math.sin(t * 0.9 + seed) * 6;
  const cy = (y1 + y2) / 2 + chung * dai + Math.cos(t * 1.1 + seed * 1.7) * 5;
  const d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  const w = 3.2 + 3.2 * clamp01(dam);
  return (
    <g opacity={op}>
      <path d={d} fill="none" stroke={N} strokeWidth={w + 2.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${h} 2`} opacity={0.35} />
      <path d={d} fill="none" stroke="#b6a98c" strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={`${h} 2`} />
    </g>
  );
};
export const HatMoc = ({x, y, op = 1, r = 11}: {x: number; y: number; op?: number; r?: number}) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill="#fff8e6" stroke={N} strokeWidth={3.6} />
  </g>
);

/* ================= nhãn viên thuốc (pill) toạ độ màn hình hoặc thế giới ================= */
export const NhanThe = ({x, y, chu, op, co = 40}: {x: number; y: number; chu: string; op: number; co?: number}) => {
  if (op < 0.01) return null;
  const w = Array.from(chu).length * co * 0.56 + 56;
  return (
    <g opacity={op} transform={`translate(${x} ${y - 8 * (1 - op)})`}>
      <rect x={-w / 2} y={-co * 0.95} width={w} height={co * 1.55} rx={co * 0.5} fill="#fffdf6" stroke={N} strokeWidth={4} />
      <text y={co * 0.14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={co} fill={N}>
        {chu}
      </text>
    </g>
  );
};

/* ================= biển gỗ yếu tố nguy cơ ================= */
/** Biển gỗ trên cột đứng trên mặt đất: tâm bảng ở (x, MAT_DAT - cao); nảy lên từ chân cột tại giây tu; `gop` 0..1 co về tâm khung hội chứng (gx, gy); children vẽ trong toạ độ bảng (tâm (0,0)) */
export const BienGo = ({x, t, tu, w = 300, h = 250, cao = 330, gop = 0, gx = 0, gy = 0, children}: {x: number; t: number; tu: number; w?: number; h?: number; cao?: number; gop?: number; gx?: number; gy?: number; children?: ReactNode}) => {
  const e = nay(t - tu, 6.5, 10);
  if (e <= 0.01) return null;
  const s = Math.min(1.08, e);
  const g = smooth(clamp01(gop));
  const cy0 = MAT_DAT - cao;
  const tx = lerp(0, gx - x, g);
  const ty = lerp(0, gy - cy0, g);
  const co = lerp(1, 0.62, g);
  return (
    <g>
      <g transform={`translate(${x} ${MAT_DAT}) scale(${s}) translate(${-x} ${-MAT_DAT})`} opacity={1 - g}>
        <ellipse cx={x} cy={MAT_DAT} rx={64} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
        <rect x={x - 11} y={MAT_DAT - cao + h / 2} width={22} height={cao - h / 2} rx={5} fill={GO} stroke={N} strokeWidth={5} />
      </g>
      <g transform={`translate(${x + tx} ${cy0 + ty}) scale(${s * co})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#f3d9a4" stroke={N} strokeWidth={6} />
        <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={10} fill="none" stroke="#b98a4e" strokeWidth={3.5} />
        {children}
      </g>
    </g>
  );
};

/** Khung gỗ hội chứng chuyển hoá: bốn ô vuông nhỏ (đã gộp) trong một khung rộng; `hien` 0..1 */
export const KhungHoiChung = ({x, y, w, h, hien}: {x: number; y: number; w: number; h: number; hien: number}) => {
  if (hien < 0.01) return null;
  const s = 0.9 + 0.1 * smooth(hien);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={smooth(hien)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#efd9a8" stroke={N} strokeWidth={7} />
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={16} fill="none" stroke="#b98a4e" strokeWidth={4} />
      <path d={`M 0 ${-h / 2 + 16} V ${h / 2 - 16} M ${-w / 2 + 16} 0 H ${w / 2 - 16}`} stroke="#b98a4e" strokeWidth={4} />
    </g>
  );
};

/* ================= nội dung bốn biển (đồng hồ kim, giọt đường, ống mỡ máu, đồng hồ huyết áp) ================= */
export const MatBienThua = ({t, op = 1}: {t: number; op?: number}) => <DongHoKim x={0} y={4} r={78} kim={0.5 + 0.34 * muot(t, 0, 1.4)} op={op} />;
export const MatBienDuong = ({t, op = 1}: {t: number; op?: number}) => <GiotDuong x={0} y={52} s={1.2} t={t} op={op} />;
export const MatBienMo = ({t, op = 1}: {t: number; op?: number}) => <OngMoMau x={0} y={86} s={1.15} t={t} op={op} />;
export const MatBienHuyetAp = ({t, op = 1}: {t: number; op?: number}) => <DongHoHuyetAp x={-14} y={-6} r={66} kim={0.45 + 0.32 * muot(t, 0, 1.2)} op={op} />;

/* ================= toà nhà tiêu chí: mặt tiền, năm ô đèn ================= */
const MAU_O_TAT = '#9fb3c8';
const tronSang = (s: number) => {
  const a = [0x9f, 0xb3, 0xc8];
  const b = [0xff, 0xf3, 0xbd];
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * clamp01(s));
  return `#${[0, 1, 2].map((i) => c(i).toString(16).padStart(2, '0')).join('')}`;
};
export const ToaTieuChi = ({sang, t}: {sang: number[]; t: number}) => {
  const {x, y, w, h} = TOA;
  const top = y - h;
  return (
    <g>
      <ellipse cx={x + 6} cy={y + 8} rx={w * 0.52} ry={16} fill={N} opacity={0.14} />
      <rect x={x - w / 2} y={top} width={w} height={h} fill="#f2e4c6" stroke={N} strokeWidth={6} />
      <path d={`M ${x - w / 2 - 34} ${top} L ${x - w / 2 + 40} ${top - 76} H ${x + w / 2 - 40} L ${x + w / 2 + 34} ${top} Z`} fill="#e3b79e" stroke={N} strokeWidth={6} strokeLinejoin="round" />
      <rect x={x - w / 2 + 40} y={top + 24} width={w - 80} height={24} rx={8} fill="#fff8e6" stroke={N} strokeWidth={3.5} opacity={0.9} />
      <path d={`M ${x - w / 2 + 16} ${y - 36} H ${x + w / 2 - 16}`} stroke="#dfc08c" strokeWidth={5} />
      {O_DEN_X.map((cx, i) => {
        const s = clamp01(sang[i] ?? 0);
        const l = smooth(s);
        const cy = O_DEN_Y;
        return (
          <g key={i}>
            {l > 0.02 && <ellipse cx={cx} cy={cy} rx={O_DEN.w * (0.7 + 0.6 * l)} ry={O_DEN.h * (0.65 + 0.55 * l)} fill="url(#tg-warm)" opacity={0.85 * l} />}
            <rect x={cx - O_DEN.w / 2 - 12} y={cy - O_DEN.h / 2 - 12} width={O_DEN.w + 24} height={O_DEN.h + 24} rx={14} fill={GO_SANG} stroke={N} strokeWidth={5} />
            <rect x={cx - O_DEN.w / 2} y={cy - O_DEN.h / 2} width={O_DEN.w} height={O_DEN.h} rx={8} fill={tronSang(l)} stroke={N} strokeWidth={5} />
            <g opacity={0.4 + 0.6 * l}>
              {i === 0 && <DongHoKim x={cx} y={cy + 4} r={56} kim={0.5 + 0.3 * l} />}
              {i === 1 && <GiotDuong x={cx} y={cy + 52} s={0.95} t={t} />}
              {i === 2 && <DongHoHuyetAp x={cx - 12} y={cy - 4} r={50} kim={0.5 + 0.2 * l} />}
              {i === 3 && <OngMoMau x={cx} y={cy + 82} s={1.05} t={t} />}
              {i === 4 && <OngMoMau x={cx} y={cy + 82} s={1.05} t={t + 2} />}
            </g>
            <path d={`M ${cx - O_DEN.w / 2 + 14} ${cy - O_DEN.h / 2 + 14} h 46`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35 * (0.5 + l)} />
          </g>
        );
      })}
    </g>
  );
};

/* ================= chuỗi xoắn (gen) ================= */
/** Chuỗi xoắn đơn giản đứng thẳng, tâm (x, y), cao `cao`; `sang` 0..1 một đoạn giữa sáng vàng bơ; `t` giây cho xoay nhẹ */
export const ChuoiXoan = ({x, y, cao = 440, rong = 70, sang = 0, t = 0, hien = 1}: {x: number; y: number; cao?: number; rong?: number; sang?: number; t?: number; hien?: number}) => {
  if (hien < 0.01) return null;
  const n = 26;
  const pts = (ph: number) => Array.from({length: n + 1}, (_, i) => {
    const u = i / n;
    return {x: x + rong * Math.sin(u * 5.2 * Math.PI + ph + t * 0.9), y: y - cao / 2 + cao * u};
  });
  const a = pts(0);
  const b = pts(Math.PI);
  const dd = (p: {x: number; y: number}[]) => p.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
  const s = smooth(sang);
  const iA = Math.round(n * 0.34);
  const iB = Math.round(n * 0.62);
  return (
    <g opacity={smooth(hien)}>
      {a.map((p, i) => (i % 2 === 0 && i > 0 && i < n ? <path key={i} d={`M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${b[i].x.toFixed(1)} ${b[i].y.toFixed(1)}`} stroke={i >= iA && i <= iB ? tronMau(s) : '#b8a98e'} strokeWidth={i >= iA && i <= iB ? 6 + 2 * s : 5} strokeLinecap="round" /> : null))}
      <path d={dd(a)} fill="none" stroke={N} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <path d={dd(b)} fill="none" stroke={N} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <path d={dd(a)} fill="none" stroke="#9fc1dd" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path d={dd(b)} fill="none" stroke="#e3b79e" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      {s > 0.02 && <path d={dd(a.slice(iA, iB + 1))} fill="none" stroke={MAU_MO.mo} strokeWidth={9 * s} strokeLinecap="round" opacity={0.9} />}
      {s > 0.02 && <path d={dd(b.slice(iA, iB + 1))} fill="none" stroke={MAU_MO.mo} strokeWidth={9 * s} strokeLinecap="round" opacity={0.9} />}
      {s > 0.02 && <ellipse cx={x} cy={y - cao / 2 + (cao * (iA + iB)) / (2 * n)} rx={rong * 2} ry={cao * 0.18} fill="url(#tg-warm)" opacity={0.6 * s} />}
    </g>
  );
};
const tronMau = (s: number) => {
  const a = [0xb8, 0xa9, 0x8e];
  const b = [0xf3, 0xdc, 0x97];
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * clamp01(s));
  return `#${[0, 1, 2].map((i) => c(i).toString(16).padStart(2, '0')).join('')}`;
};

/* ================= hàng hạt đậu đủ cỡ, mỗi hạt có bóng lá gan nhỏ ================= */
export const HAT_HANG: {kieu: 'manh' | 'tron'; co: number; mau: string}[] = [
  {kieu: 'manh', co: 1.0, mau: '#b9c8d8'},
  {kieu: 'tron', co: 0.96, mau: '#c8d3c0'},
  {kieu: 'manh', co: 0.9, mau: '#d3c8d8'},
  {kieu: 'tron', co: 1.0, mau: '#b9c8d8'},
  {kieu: 'manh', co: 1.04, mau: '#c8d3c0'},
  {kieu: 'tron', co: 0.92, mau: '#d3c8d8'},
  {kieu: 'manh', co: 1.08, mau: '#b9c8d8'},
];
/** Một hạt đậu đi trên phố: (x, y) giữa bàn chân; `am` 0..1 ấm lên vàng bơ nhạt (quầng sau lưng, lá gan trên đầu đầy hạt mỡ); `buoc` giây cho bước chân nhún nhẹ */
export const HatDauDi = ({x, y, i, am, t}: {x: number; y: number; i: number; am: number; t: number}) => {
  const k = HAT_HANG[i % HAT_HANG.length];
  const a = smooth(clamp01(am));
  const nhun = Math.abs(Math.sin(t * 5 + i * 1.3)) * 5;
  return (
    <g transform={`translate(${x} ${y - nhun})`}>
      {a > 0.02 && <ellipse cx={0} cy={-120 * k.co} rx={120 * k.co} ry={170 * k.co} fill={MAU_MO.mo} opacity={0.5 * a} />}
      <NguoiHatDau kieu={k.kieu} mau={k.mau} co={k.co} tho={t} />
      <g transform={`translate(0 ${-250 * k.co - 8})`}>
        <LaGanMo x={0} y={0} w={92} t={t + i} mo={0.15 + 0.85 * a} />
      </g>
    </g>
  );
};

/* ================= thang trượt ba nấc (rượu: thang trừu tượng) ================= */
const MAU_THANG = ['#F3DC97', '#EBC989', '#E0B27E'];
/** Thang trượt nằm ngang rộng `w` chia ba đoạn (MASLD, MetALD, bệnh gan do rượu); `p` 0..1 vị trí núm (lá gan nhỏ), `hien` 0..1 */
export const ThangTruot = ({x, y, w, p, hien, t}: {x: number; y: number; w: number; p: number; hien: number; t: number}) => {
  if (hien < 0.01) return null;
  const h = 64;
  const seg = w / 3;
  const kx = x - w / 2 + w * clamp01(p);
  return (
    <g opacity={smooth(hien)}>
      <rect x={x - w / 2 - 10} y={y - h / 2 - 10} width={w + 20} height={h + 20} rx={h / 2 + 10} fill="#fffdf6" stroke={N} strokeWidth={5} />
      {MAU_THANG.map((m, i) => (
        <path key={i} d={`M ${x - w / 2 + i * seg + (i === 0 ? h / 2 : 0)} ${y - h / 2} H ${x - w / 2 + (i + 1) * seg - (i === 2 ? h / 2 : 0)} ${i === 2 ? `A ${h / 2} ${h / 2} 0 0 1 ${x + w / 2 - h / 2} ${y + h / 2}` : `V ${y + h / 2}`} H ${x - w / 2 + i * seg + (i === 0 ? h / 2 : 0)} ${i === 0 ? `A ${h / 2} ${h / 2} 0 0 1 ${x - w / 2 + h / 2} ${y - h / 2}` : 'Z'}`} fill={m} stroke="none" />
      ))}
      {[1, 2].map((i) => (
        <path key={i} d={`M ${x - w / 2 + i * seg} ${y - h / 2} V ${y + h / 2}`} stroke={N} strokeWidth={4} />
      ))}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="none" stroke={N} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${x - w / 2 + i * seg} ${y + h / 2 + 12} v 16`} stroke={N} strokeWidth={4} strokeLinecap="round" />
      ))}
      <g transform={`translate(${kx} ${y - h / 2 - 12})`}>
        <circle cy={-34} r={64} fill="url(#tg-warm)" opacity={0.7} />
        <path d="M 0 52 L -12 20 H 12 Z" fill="#fff" stroke={N} strokeWidth={3.5} strokeLinejoin="round" transform="translate(0 -4)" />
        <g transform="translate(0 -52)">
          <LaGanMo x={0} y={0} w={110} t={t} mo={0.5} />
        </g>
      </g>
    </g>
  );
};

/** Hai vòng tròn giao nhau ("bạn có thể có cả hai"): vòng trái vàng bơ (MASLD), vòng phải hổ phách nhạt (bệnh gan do rượu), phần giao vàng đậm; `p` 0..1 trượt vào nhau */
export const HaiVongGiao = ({x, y, r = 175, p, hien}: {x: number; y: number; r?: number; p: number; hien: number}) => {
  if (hien < 0.01) return null;
  const d = lerp(r * 1.9, r * 0.95, smooth(clamp01(p)));
  return (
    <g opacity={smooth(hien)}>
      <defs>
        <clipPath id="clip-vong-trai">
          <circle cx={x - d / 2} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x - d / 2} cy={y} r={r} fill="#F3DC97" fillOpacity={0.85} stroke={N} strokeWidth={6} />
      <circle cx={x + d / 2} cy={y} r={r} fill="#E0B27E" fillOpacity={0.8} stroke={N} strokeWidth={6} />
      <circle cx={x + d / 2} cy={y} r={r} fill="#d4a45a" fillOpacity={0.9} clipPath="url(#clip-vong-trai)" />
      <circle cx={x - d / 2} cy={y} r={r} fill="none" stroke={N} strokeWidth={6} />
      <circle cx={x + d / 2} cy={y} r={r} fill="none" stroke={N} strokeWidth={6} />
    </g>
  );
};

/* ================= ngôi nhà ở nhỏ cuối phố, ô cửa vuông ================= */
const tronCua = (s: number) => {
  const a = [0x9f, 0xb3, 0xc8];
  const b = [0xff, 0xf3, 0xd9];
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * clamp01(s));
  return `#${[0, 1, 2].map((i) => c(i).toString(16).padStart(2, '0')).join('')}`;
};
/** Ngôi nhà ở: tường ván, mái ngói, cửa ra vào bên phải, ô cửa vuông giữa (KHÔNG chấm mắt, khung nhiều ô, rèm hai bên), chậu cây. `sang` 0..1 ô cửa sáng đèn; `xoa` 0..1 xoá thanh giằng và vệt sáng khi máy quay xuyên qua */
export const NhaO = ({t, sang, xoa = 0}: {t: number; sang: number; xoa?: number}) => {
  const cx = O_CUA.x;
  const {w, h} = O_CUA;
  const x0 = cx - 430;
  const x1 = cx + 430;
  const top = O_CUA.y - 180;
  return (
    <g>
      <ellipse cx={cx + 6} cy={MAT_DAT + 8} rx={560} ry={16} fill={N} opacity={0.13} />
      <rect x={x0} y={top} width={x1 - x0} height={MAT_DAT - top} fill="#f6e3c2" stroke={N} strokeWidth={6} />
      {Array.from({length: 5}, (_, i) => (
        <path key={i} d={`M ${x0} ${top + 70 + i * 56} H ${x1}`} stroke="#dfc08c" strokeWidth={3.6} />
      ))}
      <polygon points={`${x0 - 54},${top} ${cx},${top - 150} ${x1 + 54},${top}`} fill="#e3b79e" stroke={N} strokeWidth={6} strokeLinejoin="round" />
      {/* cửa ra vào bên phải */}
      <g transform={`translate(${cx + 320} ${MAT_DAT})`}>
        <path d="M -56 0 V -168 Q -56 -206 0 -206 Q 56 -206 56 -168 V 0 Z" fill="#b98a5a" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={32} cy={-90} r={6} fill="#f5d99a" stroke={N} strokeWidth={3} />
        <path d="M -44 -6 V -166" stroke="#fff" strokeWidth={4} opacity={0.3} strokeLinecap="round" />
      </g>
      {/* ô cửa vuông sáng đèn: cùng hình học phòng xét nghiệm ở đầu Chương 5 */}
      <g transform={`translate(${cx} ${O_CUA.y})`}>
        <ellipse cx={0} cy={20} rx={820 * (0.4 + 0.6 * sang)} ry={720 * (0.4 + 0.6 * sang)} fill="url(#tg-warm)" opacity={0.95 * sang} />
        <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={14} fill={GO_SANG} stroke={N} strokeWidth={5} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={tronCua(sang)} stroke={N} strokeWidth={5} />
        <path d={`M 0 ${-h / 2} V ${h / 2} M ${-w / 2} 0 H ${w / 2}`} stroke={N} strokeWidth={6} opacity={1 - xoa} />
        <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w / 2 - 22} height={h / 2 - 26} rx={6} fill="#fff" opacity={0.28 * sang * (1 - xoa)} />
        <path d={`M ${-w / 2 - 34} ${h / 2 + 18} H ${w / 2 + 34}`} stroke={N} strokeWidth={10} strokeLinecap="round" />
        <path d={`M ${-w / 2 - 40} ${-h / 2 - 30} Q ${-w / 2 + 10} ${h / 4} ${-w / 2 - 14} ${h / 2}`} fill="#f0c9b0" stroke={N} strokeWidth={4} />
        <path d={`M ${w / 2 + 40} ${-h / 2 - 30} Q ${w / 2 - 10} ${h / 4} ${w / 2 + 14} ${h / 2}`} fill="#f0c9b0" stroke={N} strokeWidth={4} />
        <path d={`M ${-w / 2} ${h / 2 + 20} L ${-w / 2 - 120} ${MAT_DAT - O_CUA.y + 120} H ${w / 2 + 120} L ${w / 2} ${h / 2 + 20} Z`} fill="#fff3bd" opacity={0.18 * sang} />
      </g>
      {/* chậu cây bên trái */}
      <g transform={`translate(${cx - 330} ${MAT_DAT - 2})`}>
        <path d="M -46 -64 H 46 L 36 0 H -36 Z" fill="#d9825b" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 0 -64 C -20 -120 -50 -140 -66 -150 C -40 -160 -10 -130 0 -64 M 0 -64 C 20 -130 50 -156 74 -156 C 60 -130 30 -100 0 -64" fill="#a9c97f" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

export {MAU_AN_SANG, muot};
