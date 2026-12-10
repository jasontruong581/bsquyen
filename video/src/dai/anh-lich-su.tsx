/* Ảnh lịch sử/tư liệu: khung bo góc, Ken Burns chậm, chú thích và DÒNG GHI CÔNG ở góc dưới trái màn hình (bắt buộc với ảnh CC BY). */
import {Img} from 'remotion';
import {FONT} from '../common/overlays';
import {MAU, SAFE_NGANG} from './layout-ngang';
import {envelope, imagePlacement, kenBurnsAt, progressAt, type KenBurns} from './photo-card-math';

export type AnhLichSuProps = {
  t: number;
  /** giây ảnh bắt đầu hiện và giây ảnh mờ ra */
  at: number;
  den: number;
  /** đường dẫn ảnh: staticFile('<slug>/anh/ebers.jpg') hoặc URL */
  src: string;
  /** kích thước thật của ảnh (px), để tính Ken Burns và cắt phủ khung */
  kichThuocAnh: {w: number; h: number};
  /** dòng ghi công, vd "Ảnh: Hermann Kern / Wikimedia Commons (công cộng)". Bắt buộc, hiện suốt lúc ảnh hiện */
  ghiCong: string;
  /** chú thích dưới ảnh, vd "Giấy cói Ebers, khoảng 1550 TCN" */
  chuThich?: string;
  /** khung ảnh (px); mặc định nửa trái vùng nội dung */
  khung?: {x: number; y: number; w: number; h: number};
  /** chuyển động máy quay; mặc định zoom chậm 1 → 1,08 */
  kenBurns?: KenBurns;
  /** ảnh minh họa vẽ lại (không phải ảnh thật): hiện nhãn "Ảnh minh họa" ở góc khung */
  minhHoa?: boolean;
};

const KHUNG_MAC_DINH = {x: 96, y: 120, w: 900, h: 600};
const KEN_BURNS_MAC_DINH: KenBurns = {from: {zoom: 1, fx: 0.5, fy: 0.5}, to: {zoom: 1.08, fx: 0.5, fy: 0.5}};

export const AnhLichSu = ({t, at, den, src, kichThuocAnh, ghiCong, chuThich, khung = KHUNG_MAC_DINH, kenBurns = KEN_BURNS_MAC_DINH, minhHoa}: AnhLichSuProps) => {
  const a = envelope(t, at, den, 0.6, 0.6);
  if (a <= 0) return null;
  const view = kenBurnsAt(kenBurns, progressAt(t, at, den - at));
  const p = imagePlacement(kichThuocAnh, {w: khung.w, h: khung.h}, view);
  return (
    <div style={{opacity: a, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: khung.x, top: khung.y, width: khung.w, height: khung.h, borderRadius: 28, overflow: 'hidden', border: `8px solid ${MAU.trang}`, boxSizing: 'border-box', boxShadow: '0 16px 48px rgba(18,59,99,0.22)', background: MAU.nenXanh}}>
        <Img src={src} style={{position: 'absolute', left: p.left, top: p.top, width: p.width, height: p.height, maxWidth: 'none'}} />
        {minhHoa && <div style={{position: 'absolute', right: 16, top: 16, padding: '6px 18px', borderRadius: 16, background: 'rgba(18,59,99,0.82)', color: MAU.trang, fontWeight: 700, fontSize: SAFE_NGANG.sourceFontMin}}>Ảnh minh họa</div>}
      </div>
      {chuThich && <div style={{position: 'absolute', left: khung.x, top: khung.y + khung.h + 14, width: khung.w, fontWeight: 700, fontSize: 34, lineHeight: 1.25, color: MAU.navy}}>{chuThich}</div>}
      <div style={{position: 'absolute', left: SAFE_NGANG.creditLeft, bottom: SAFE_NGANG.creditBottom, maxWidth: 1500, padding: '6px 20px', borderRadius: 14, background: 'rgba(18,59,99,0.82)', color: MAU.trang, fontWeight: 600, fontSize: SAFE_NGANG.sourceFontMin, lineHeight: 1.25}}>{ghiCong}</div>
    </div>
  );
};
