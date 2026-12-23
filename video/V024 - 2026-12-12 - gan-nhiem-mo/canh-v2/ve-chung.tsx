/* Bộ vẽ dùng chung của bốn khe V038: nền giấy theo chương, khung "bảng cảnh" (mỗi cảnh lời một bảng, mờ chéo khi đổi cảnh, máy quay trôi chậm),
   hàm hiện/ẩn theo mốc lời, thẻ chữ, nhãn, biểu tượng nét. Mọi toạ độ trên khung 1920x1080; vùng hình y 120-900 (phụ đề một dòng ở đáy 94%).
   Chữ hiển thị lấy từ chu-*.ts của từng khe (kiem-nguon.test.mjs quét số). */
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {MAU} from '../../src/dai/layout-ngang';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong} from './day-du-chung';
import {canh, canhTai, tuKhoa} from './moc-day-du';
import {Bui, DefsGiau} from './ve-giau';

export {FONT, MAU};
export const KEM = '#fbf1e1';
export const NAVY = MAU.navy;
export const CAM = MAU.cam;
export const CHU_PHU = MAU.chuPhu;
export const XANH_LA = '#3d8b4f';
export const DO = '#c0392b';
export const HONG = '#f3b4a8';

/* ---------- thời gian ---------- */
/** 0 → 1 mượt trong `d` giây kể từ `at` */
export const hien = (t: number, at: number, d = 0.45) => smooth(clamp01((t - at) / d));
/** 1 → 0 mượt trong `d` giây kể từ `at` */
export const an = (t: number, at: number, d = 0.4) => 1 - smooth(clamp01((t - at) / d));
/** Nảy: 0 → hơi quá 1 → 1 */
export const nay = (t: number, at: number, d = 0.5) => {
  const u = clamp01((t - at) / d);
  if (u <= 0) return 0;
  return 1 + 0.12 * Math.sin(Math.PI * u) * (1 - u) * 2 - (1 - smooth(u));
};
/** Vẽ nét: tỉ lệ đã vẽ 0..1 */
export const ve = (t: number, at: number, d = 0.9) => smooth(clamp01((t - at) / d));

/* ---------- bảng cảnh ---------- */
export type BangProps = {
  /** giây hiện tại (tuyệt đối) */
  t: number;
  /** giây bắt đầu lời và giây hết cảnh (cảnh kế bắt đầu) */
  b: number;
  e: number;
  /** giây bắt đầu cụm chữ trong lời cảnh này (tuKhoa) */
  k: (cum: string, lanThu?: number) => number;
};
export type Bang = (p: BangProps) => JSX.Element | null;

const MO_CHEO = 0.45; // giây mờ chéo giữa hai bảng

/** Một chương vẽ bằng bảng theo cảnh: bảng của cảnh hiện tại, mờ chéo từ bảng trước trong 0,45 s đầu cảnh; máy quay phóng chậm và trôi nhẹ trong mỗi cảnh.
 *  `cac` là bảng theo mã cảnh; cảnh không có bảng dùng bảng cảnh trước trong chương (để một bảng kéo dài nhiều cảnh). */
export const ChuongBang = ({frame, chuong, cac, nen, ruyBang = 'pho'}: {frame: number; chuong: number; cac: Record<string, Bang>; nen: ReactNode; ruyBang?: 'pho' | 'giay' | null}) => {
  const t = frame / FPS;
  const trong = canh.filter((c) => Number(c.id.slice(1, c.id.indexOf('-'))) === chuong);
  const hienTai = canhTai(t);
  const i = Math.max(0, trong.findIndex((c) => c.id === hienTai.id));
  // cảnh "chủ" của bảng: cảnh gần nhất (≤ i) có bảng
  const chu = (j: number) => {
    for (let x = j; x >= 0; x--) if (cac[trong[x].id]) return x;
    return -1;
  };
  const iChu = chu(i);
  const iTruoc = iChu > 0 ? chu(iChu - 1) : -1;
  const veBang = (x: number, op: number) => {
    if (x < 0) return null;
    const c = trong[x];
    // bảng kéo dài tới khi gặp cảnh có bảng kế tiếp
    let y = x + 1;
    while (y < trong.length && !cac[trong[y].id]) y++;
    const het = y < trong.length ? trong[y].batDau : trong[trong.length - 1].hetCanh;
    const B = cac[c.id];
    const u = clamp01((t - c.batDau) / Math.max(1, het - c.batDau));
    const z = 1 + 0.035 * smooth(u);
    const dx = -14 * smooth(u);
    return (
      <AbsoluteFill key={c.id} style={{opacity: op, transform: `translate(${dx}px, 0) scale(${z})`, transformOrigin: '50% 45%'}}>
        <B t={t} b={c.batDau} e={het} k={(cum, lanThu = 0) => tuKhoa(c.id, cum, lanThu)} />
      </AbsoluteFill>
    );
  };
  const batDauChu = iChu >= 0 ? trong[iChu].batDau : 0;
  const mo = iTruoc >= 0 ? smooth(clamp01((t - batDauChu) / MO_CHEO)) : 1;
  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      {nen}
      {mo < 1 && veBang(iTruoc, 1 - mo)}
      {veBang(iChu, mo)}
      {ruyBang && chuong > 0 && chuongTaiKhung(frame) === chuong && <RuyBangChuong frame={frame} ten={nhanChuong(chuong)} batDau={khungBatDauChuong(chuong)} kieu={ruyBang} />}
    </AbsoluteFill>
  );
};

/* ---------- nền ---------- */
/** Nền giấy: màu chính chuyển sắc nhẹ, vài đốm màu lớn trôi chậm, tia sáng chéo từ góc trên trái (thở chậm), lưới chấm giấy, bụi sáng bay lên, viền tối nhẹ ở góc.
 *  Khai luôn gradient dùng chung của ve-giau.tsx (DefsGiau) để mọi lớp SVG khác dùng được. */
export const NenGiay = ({t, mau = KEM, dom = ['#f6dcc0', '#e9e4cf'], seed = 0}: {t: number; mau?: string; dom?: string[]; seed?: number}) => (
  <AbsoluteFill style={{background: mau}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <DefsGiau />
      <defs>
        <radialGradient id={`toi-goc-${seed}`} cx="50%" cy="45%" r="75%">
          <stop offset="65%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#5a3d22" stopOpacity={0.16} />
        </radialGradient>
        <linearGradient id={`nen-doc-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.28} />
          <stop offset="55%" stopColor="#fff" stopOpacity={0} />
          <stop offset="100%" stopColor="#8a5a2e" stopOpacity={0.07} />
        </linearGradient>
        <pattern id={`cham-giay-${seed}`} width={26} height={26} patternUnits="userSpaceOnUse">
          <circle cx={4} cy={5} r={1.3} fill="#8a6a4a" opacity={0.09} />
          <circle cx={17} cy={18} r={1.1} fill="#8a6a4a" opacity={0.07} />
        </pattern>
      </defs>
      {dom.map((c, i) => {
        const a = seed * 1.7 + i * 2.3;
        const x = 960 + 700 * Math.cos(a) + 40 * Math.sin(t * 0.11 + i);
        const y = 540 + 380 * Math.sin(a) + 30 * Math.cos(t * 0.09 + i);
        return <circle key={i} cx={x} cy={y} r={420 + 60 * i} fill={c} opacity={0.55} />;
      })}
      <rect width={1920} height={1080} fill={`url(#nen-doc-${seed})`} />
      <g opacity={0.5 + 0.12 * Math.sin(t * 0.35 + seed)}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${-200 + i * 260} -40 L ${60 + i * 260} -40 L ${980 + i * 420} 1120 L ${640 + i * 420} 1120 Z`} fill="#fff" opacity={0.09 - i * 0.02} />
        ))}
      </g>
      <rect width={1920} height={1080} fill={`url(#cham-giay-${seed})`} />
      <Bui t={t} so={22} seed={seed} mau="#fffaf0" r={4.5} op={0.6} toc={11} />
      <rect width={1920} height={1080} fill={`url(#toi-goc-${seed})`} />
    </svg>
  </AbsoluteFill>
);

/* ---------- chữ ---------- */
/** Tiêu đề lớn giữa khung (một hay hai dòng) */
export const TieuDe = ({t, at, text, y = 470, co = 84, mau = NAVY, phu, coPhu = 40, an: anLuc}: {t: number; at: number; text: string; y?: number; co?: number; mau?: string; phu?: string; coPhu?: number; an?: number}) => {
  const p = hien(t, at, 0.55) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: y - co, textAlign: 'center', opacity: p, transform: `translateY(${18 * (1 - p)}px)`}}>
      <div style={{fontWeight: 900, fontSize: co, lineHeight: 1.18, color: mau}}>{text}</div>
      {phu && <div style={{marginTop: 18, fontWeight: 700, fontSize: coPhu, lineHeight: 1.3, color: CHU_PHU, opacity: hien(t, at + 0.35, 0.5)}}>{phu}</div>}
    </div>
  );
};

/** Thẻ giấy trắng có bóng; con là nội dung. Hiện bằng nảy nhẹ từ `at`. */
export const The = ({t, at, x, y, w, h, children, nen = '#fffaf2', vien = '#e7d6b8', xoay = 0, an: anLuc, tam = 'giua'}: {t: number; at: number; x: number; y: number; w: number; h: number; children?: ReactNode; nen?: string; vien?: string; xoay?: number; an?: number; tam?: 'giua' | 'tren'}) => {
  const s = nay(t, at);
  const op = hien(t, at, 0.3) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (op <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w, height: h, opacity: op, transform: `scale(${0.85 + 0.15 * s}) rotate(${xoay}deg)`, transformOrigin: '50% 60%',
        background: nen, border: `4px solid ${vien}`, borderRadius: 28, boxShadow: '0 14px 30px rgba(90,61,34,0.16)', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: tam === 'giua' ? 'center' : 'flex-start', textAlign: 'center', padding: '22px 26px', boxSizing: 'border-box', fontFamily: FONT,
      }}
    >
      {children}
    </div>
  );
};

/** Dòng chữ trong thẻ */
export const Chu = ({text, co = 40, dam = 800, mau = NAVY, mt = 0}: {text: string; co?: number; dam?: number; mau?: string; mt?: number}) => (
  <div style={{fontSize: co, fontWeight: dam, color: mau, lineHeight: 1.22, marginTop: mt}}>{text}</div>
);

/** Nhãn viên thuốc (pill) đặt tại (x, y) là tâm */
export const Nhan = ({t, at, x, y, text, nen = NAVY, mau = KEM, co = 34, an: anLuc}: {t: number; at: number; x: number; y: number; text: string; nen?: string; mau?: string; co?: number; an?: number}) => {
  const s = nay(t, at, 0.45);
  const op = hien(t, at, 0.25) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (op <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * s})`, opacity: op, background: nen, color: mau, fontFamily: FONT, fontWeight: 800, fontSize: co, padding: '10px 26px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 6px 14px rgba(18,59,99,0.18)'}}>
      {text}
    </div>
  );
};

/** Dòng nguồn nhỏ (≥ 28 px) ở chân vùng hình */
export const Nguon = ({t, at, text, y = 880, an: anLuc}: {t: number; at: number; text: string; y?: number; an?: number}) => {
  const op = hien(t, at, 0.4) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (op <= 0) return null;
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: 28, color: CHU_PHU, opacity: op * 0.9}}>{text}</div>;
};

/** Lớp SVG phủ cả khung (toạ độ 1920x1080) */
export const Svg = ({children, op = 1}: {children: ReactNode; op?: number}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: op, overflow: 'visible'}}>
    {children}
  </svg>
);

/** Nhóm SVG hiện bằng nảy quanh tâm (cx, cy) */
export const NhomNay = ({t, at, cx, cy, children, an: anLuc, d = 0.5}: {t: number; at: number; cx: number; cy: number; children: ReactNode; an?: number; d?: number}) => {
  const s = nay(t, at, d);
  const op = hien(t, at, 0.25) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (op <= 0) return null;
  return (
    <g opacity={op} transform={`translate(${cx} ${cy}) scale(${0.7 + 0.3 * s}) translate(${-cx} ${-cy})`}>
      {children}
    </g>
  );
};

/** Dấu tích tròn xanh / dấu chéo tròn đỏ */
export const DauTich = ({x, y, r = 30, dung = true}: {x: number; y: number; r?: number; dung?: boolean}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={dung ? XANH_LA : DO} />
    {dung ? (
      <path d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.35}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d={`M ${-r * 0.38} ${-r * 0.38} L ${r * 0.38} ${r * 0.38} M ${r * 0.38} ${-r * 0.38} L ${-r * 0.38} ${r * 0.38}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" />
    )}
  </g>
);

/** Mũi tên nét vẽ dần từ (x1,y1) tới (x2,y2), cong theo `cong` (px lệch giữa đoạn) */
export const MuiTen = ({t, at, x1, y1, x2, y2, cong = 0, mau = CAM, w = 8, d = 0.7, net = false}: {t: number; at: number; x1: number; y1: number; x2: number; y2: number; cong?: number; mau?: string; w?: number; d?: number; net?: boolean}) => {
  const p = ve(t, at, d);
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / len) * cong;
  const cy = my + (dx / len) * cong;
  const L = len * 1.15;
  const goc = Math.atan2(y2 - cy, x2 - cx);
  const dau = 22;
  return (
    <g>
      <path d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" stroke={mau} strokeWidth={w} strokeLinecap="round" strokeDasharray={net ? '4 18' : `${L} ${L}`} strokeDashoffset={net ? 0 : L * (1 - p)} opacity={net ? p : 1} />
      {p > 0.92 && (
        <path
          d={`M ${x2 - dau * Math.cos(goc - 0.5)} ${y2 - dau * Math.sin(goc - 0.5)} L ${x2} ${y2} L ${x2 - dau * Math.cos(goc + 0.5)} ${y2 - dau * Math.sin(goc + 0.5)}`}
          fill="none" stroke={mau} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
        />
      )}
    </g>
  );
};

/** Người đơn giản (đầu tròn + thân bo), dùng cho hàng người và gia đình */
export const Nguoi = ({x, y, s = 1, mau = '#8fb3d9', da = '#f2c9a0', nho = false}: {x: number; y: number; s?: number; mau?: string; da?: string; nho?: boolean}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (nho ? 0.72 : 1)})`}>
    <path d="M -46 120 C -46 50, 46 50, 46 120 Z" fill={mau} />
    <circle cx={0} cy={22} r={30} fill={da} />
    <path d="M -30 14 C -26 -12, 26 -12, 30 14 C 18 2, -18 2, -30 14 Z" fill="#5b3a29" />
  </g>
);
