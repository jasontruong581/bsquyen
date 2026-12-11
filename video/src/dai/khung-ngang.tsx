/* Nền sáng và watermark của khung 16:9. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../common/overlays';
import {MAU, SAFE_NGANG} from './layout-ngang';
import {progressAt} from './photo-card-math';

/** Nền xanh nhạt chuyển sáng, phủ kín khung. Đặt dưới cùng. */
export const NenSang = ({kieu = 'sang'}: {/** 'sang' nền gần trắng; 'xanh' nền xanh nhạt để đổi nhịp giữa các chương */ kieu?: 'sang' | 'xanh'}) => (
  <AbsoluteFill style={{background: kieu === 'xanh' ? `linear-gradient(160deg, ${MAU.nenXanh} 0%, #f0f7fd 100%)` : `linear-gradient(160deg, ${MAU.nen} 0%, #eaf3fb 100%)`}} />
);

/** "HIỂU ĐÚNG Y KHOA" mờ ở góc trên phải. `den` (giây): mờ đi trước màn kết. */
export const DauThuongHieu = ({t, den}: {t: number; den?: number}) => (
  <div
    style={{
      position: 'absolute',
      top: SAFE_NGANG.watermarkTop,
      right: SAFE_NGANG.watermarkRight,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: 28,
      letterSpacing: 3,
      color: MAU.navy,
      opacity: 0.45 * (1 - progressAt(t, den ?? Infinity, 0.4)),
    }}
  >
    HIỂU ĐÚNG Y KHOA
  </div>
);
