/* Thẻ số liệu/ngưỡng: nhãn, số lớn đếm lên (hoặc chữ cố định như khoảng "5,7 – 6,4 %"), ghi chú và DÒNG NGUỒN bắt buộc (≥ 28 px). */
import {FONT} from '../common/overlays';
import {countUp, formatVi} from './chart-math';
import {popScale} from './flat-math';
import {CONTENT, MAU, SAFE_NGANG} from './layout-ngang';
import {envelope} from './photo-card-math';

export type TheSoLieuProps = {
  t: number;
  /** giây thẻ nảy vào */
  at: number;
  /** giây thẻ mờ ra (bỏ trống = ở lại tới hết cảnh, bên gọi tự ngắt) */
  den?: number;
  /** nhãn phía trên, vd "Đường huyết lúc đói" */
  nhan: string;
  /** số đếm lên từ 0; bỏ trống nếu dùng `giaTriChu` */
  giaTri?: number;
  thapPhan?: number;
  /** chữ hiện trước số, vd "≥ " */
  tienTo?: string;
  /** thay cho số đếm: chữ cố định, vd "5,7 – 6,4" */
  giaTriChu?: string;
  /** đơn vị sau số, vd "mg/dL", "%" */
  donVi?: string;
  /** dòng chú phụ, vd "sau khi nhịn ăn ít nhất 8 giờ" */
  ghiChu?: string;
  /** nguồn của con số, vd "Theo Hiệp hội Đái tháo đường Hoa Kỳ (ADA)". Bắt buộc: mọi số trên hình phải có nguồn trong NGUON.md */
  nguon: string;
  /** bề rộng thẻ (px), mặc định 540; cỡ số lớn tự thu nhỏ để vừa thẻ */
  w?: number;
  /** nếu đặt: vị trí góc trên trái (px); bỏ trống thì thẻ căn giữa vùng nội dung (hoặc do HangTheSoLieu xếp) */
  x?: number;
  y?: number;
  /** màu nhấn của số */
  mau?: string;
  /** ép cỡ số lớn (px); bỏ trống thì tự vừa thẻ. HangTheSoLieu dùng để mọi thẻ cùng cỡ */
  coSoLon?: number;
};

/** Giây số đếm lên mất bao lâu */
const DEM_GIAY = 1.1;

/** Ước bề rộng chữ số đậm (em), cố ý ước dư ~10%: chữ số ~0,70, dấu phẩy/chấm/cách ~0,34, ký tự khác ~0,70 */
const beRongEm = (s: string) => [...s].reduce((sum, c) => sum + (/[,.\s]/.test(c) ? 0.34 : 0.7), 0);

/** Cỡ chữ số lớn nhất (≤ 132) để cả hàng "tiền tố số đơn vị" vừa bề rộng thẻ mà không xuống dòng */
const coSo = (cuoi: string, tienTo: string | undefined, donVi: string | undefined, w: number) => {
  const khaDung = w - 72 - 6 - (tienTo ? beRongEm(tienTo) * 64 + 14 : 0) - (donVi ? beRongEm(donVi) * 48 + 14 : 0);
  return Math.max(56, Math.min(132, Math.floor(khaDung / beRongEm(cuoi))));
};

export const TheSoLieu = ({t, at, den, nhan, giaTri, thapPhan = 0, tienTo, giaTriChu, donVi, ghiChu, nguon, w = 540, x, y, mau = MAU.navy, coSoLon}: TheSoLieuProps) => {
  const a = envelope(t, at, den ?? at + 1e6, 0.35, den === undefined ? 0 : 0.5);
  if (a <= 0) return null;
  const cuoi = giaTriChu ?? formatVi(giaTri ?? 0, thapPhan);
  const hien = giaTriChu ?? formatVi(countUp(t, at + 0.25, DEM_GIAY, giaTri ?? 0), thapPhan);
  const scale = 0.9 + 0.1 * Math.min(1.08, popScale(t - at));
  const viTri = x === undefined || y === undefined ? {position: 'relative' as const} : {position: 'absolute' as const, left: x, top: y};
  return (
    <div
      style={{
        ...viTri,
        width: w,
        boxSizing: 'border-box',
        padding: '28px 36px 26px',
        background: MAU.trang,
        borderRadius: 32,
        border: `3px solid ${MAU.vien}`,
        boxShadow: '0 14px 44px rgba(18,59,99,0.14)',
        fontFamily: FONT,
        color: MAU.navy,
        opacity: a,
        transform: `scale(${scale})`,
      }}
    >
      <div style={{fontWeight: 700, fontSize: 36, lineHeight: 1.2, color: MAU.chuPhu}}>{nhan}</div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 10, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>
        {tienTo && <span style={{fontWeight: 800, fontSize: 64, color: mau}}>{tienTo}</span>}
        <span style={{position: 'relative', display: 'inline-block', fontWeight: 900, fontSize: coSoLon ?? coSo(cuoi, tienTo, donVi, w), lineHeight: 1.05, color: mau}}>
          <span style={{visibility: 'hidden'}}>{cuoi}</span>
          <span style={{position: 'absolute', left: 0, top: 0}}>{hien}</span>
        </span>
        {donVi && <span style={{fontWeight: 800, fontSize: 48, color: MAU.chuPhu}}>{donVi}</span>}
      </div>
      {ghiChu && <div style={{fontWeight: 600, fontSize: 34, lineHeight: 1.25, marginTop: 8}}>{ghiChu}</div>}
      <div style={{height: 3, background: MAU.vien, margin: '18px 0 14px'}} />
      <div style={{fontWeight: 600, fontSize: SAFE_NGANG.sourceFontMin, lineHeight: 1.25, color: MAU.chuPhu}}>{nguon}</div>
    </div>
  );
};

/** Xếp nhiều thẻ thành một hàng căn giữa vùng nội dung, mỗi thẻ nảy vào cách nhau `buoc` giây. Ví dụ: ba ngưỡng chẩn đoán. */
export const HangTheSoLieu = ({t, at, cacThe, buoc = 0.6, den, top}: {t: number; at: number; cacThe: Omit<TheSoLieuProps, 't' | 'at' | 'den' | 'x' | 'y'>[]; buoc?: number; den?: number; top?: number}) => {
  const dongCo = Math.min(...cacThe.map((c) => coSo(c.giaTriChu ?? formatVi(c.giaTri ?? 0, c.thapPhan ?? 0), c.tienTo, c.donVi, c.w ?? 540)));
  return (
  <div style={{position: 'absolute', left: CONTENT.x, width: CONTENT.w, top: top ?? CONTENT.y + 130, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 36}}>
    {cacThe.map((c, i) => (
      <TheSoLieu key={i} coSoLon={dongCo} {...c} t={t} at={at + i * buoc} den={den} />
    ))}
  </div>
  );
};
