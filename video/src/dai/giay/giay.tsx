/* Đồ vật trên bàn giấy: tờ giấy viền mực có bóng đổ phẳng, vân giấy là ảnh PNG tĩnh (không dùng bộ lọc nhiễu), cuốn lịch xé.
   Đặt trong <svg width=1920 height=1080 viewBox="0 0 1920 1080"> (bên trong một lớp thị sai). */
import type {ReactNode} from 'react';
import {MAU_GIAY} from './muc';

/** Định nghĩa dùng chung: mẫu vân giấy. `van` là ảnh PNG tiền (nền trong suốt, hạt mực nâu mờ) cạnh `tile` px. */
export const GiayDefs = ({van, tile = 256}: {van: string; tile?: number}) => (
  <defs>
    <pattern id="giay-van" width={tile} height={tile} patternUnits="userSpaceOnUse">
      <image href={van} width={tile} height={tile} />
    </pattern>
  </defs>
);

/**
 * Tờ giấy: (x, y) là TÂM tờ, nghiêng `goc` độ quanh tâm. Viền mực 4 px, bóng đổ phẳng dịch `bong` px xuống.
 * `children` vẽ trong toạ độ cục bộ góc trái-trên của tờ (0..w, 0..h).
 */
export const ToGiay = ({x, y, w, h, goc = 0, bong = 14, vien = 4, mau = MAU_GIAY.giay, van = true, op = 1, children}: {x: number; y: number; w: number; h: number; goc?: number; bong?: number; vien?: number; mau?: string; van?: boolean; op?: number; children?: ReactNode}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc})`} opacity={op}>
    <rect x={-w / 2} y={-h / 2 + bong} width={w} height={h} fill={MAU_GIAY.muc} opacity={0.17} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={mau} stroke={MAU_GIAY.muc} strokeWidth={vien} />
    {van && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#giay-van)" />}
    <g transform={`translate(${-w / 2} ${-h / 2})`}>{children}</g>
  </g>
);

/**
 * Cuốn lịch xé treo tường: tâm (x, y), tờ trên cùng có dải đỏ (tháng) và số ngày to. `soTo` tờ còn lại dưới tờ trên tạo độ dày.
 * Số ngày và tên tháng truyền từ ngoài (chỉ dùng chữ trong dữ liệu đã duyệt).
 */
export const LichXe = ({x, y, w = 360, h = 480, thang, ngay, soTo = 6, hienTo = true}: {x: number; y: number; w?: number; h?: number; thang: string; ngay: string; soTo?: number; hienTo?: boolean}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* dây và đinh treo */}
    <path d={`M ${-w * 0.28} ${-h / 2 + 6} L 0 ${-h / 2 - 70} L ${w * 0.28} ${-h / 2 + 6}`} fill="none" stroke={MAU_GIAY.muc} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={0} cy={-h / 2 - 76} r={9} fill="#9a8a6a" stroke={MAU_GIAY.muc} strokeWidth={4} />
    {/* bóng và các tờ bên dưới */}
    <rect x={-w / 2} y={-h / 2 + 14} width={w} height={h} fill={MAU_GIAY.muc} opacity={0.17} />
    {Array.from({length: soTo}, (_, i) => {
      const k = soTo - i;
      return <rect key={i} x={-w / 2 + k * 0.6} y={-h / 2 + k * 2.6} width={w - k * 1.2} height={h} fill={k % 2 ? '#efe2c4' : '#f6ecd3'} stroke={MAU_GIAY.muc} strokeWidth={2.6} />;
    })}
    {hienTo && (
      <g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={MAU_GIAY.giay} stroke={MAU_GIAY.muc} strokeWidth={4} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#giay-van)" />
        <rect x={-w / 2} y={-h / 2} width={w} height={96} fill="#c0392b" stroke={MAU_GIAY.muc} strokeWidth={4} />
        <text x={0} y={-h / 2 + 64} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={40} fill="#fbf3e0">
          {thang}
        </text>
        <text x={0} y={h / 2 - 100} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={900} fontSize={190} fill={MAU_GIAY.muc}>
          {ngay}
        </text>
      </g>
    )}
  </g>
);

/** Một tờ lịch (chỉ mặt giấy, không chữ số) để bay ngang tiền cảnh, vẽ trong toạ độ màn hình quanh tâm (0,0) */
export const ToLichTrang = ({w = 360, h = 480}: {w?: number; h?: number}) => (
  <g>
    <rect x={-w / 2 + 4} y={-h / 2 + 12} width={w} height={h} fill={MAU_GIAY.muc} opacity={0.16} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={MAU_GIAY.giay} stroke={MAU_GIAY.muc} strokeWidth={4} />
    <rect x={-w / 2} y={-h / 2} width={w} height={96} fill="#c0392b" stroke={MAU_GIAY.muc} strokeWidth={4} />
    <rect x={-w / 2 + 70} y={-h / 2 + 150} width={w - 140} height={16} rx={8} fill={MAU_GIAY.muc} opacity={0.18} />
    <rect x={-w / 2 + 110} y={-h / 2 + 200} width={w - 220} height={16} rx={8} fill={MAU_GIAY.muc} opacity={0.14} />
  </g>
);
