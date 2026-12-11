/* Màn kết khổ ngang: lời kết, thẻ thương hiệu "Hiểu Đúng Y Khoa" và dòng tham khảo. Phủ kín khung, đặt trên cùng (che cả phụ đề). */
import {FONT} from '../common/overlays';
import {applyEase} from './util';
import {H, MAU, SAFE_NGANG, W} from './layout-ngang';
import {progressAt} from './photo-card-math';

export type ManKetNgangProps = {
  t: number;
  /** giây màn kết bắt đầu hiện (thường sau khi lời đọc cuối kết thúc) */
  at: number;
  /** lời kết lớn phía trên thẻ thương hiệu, vd "Hiểu đúng để sống chung". Bỏ trống thì chỉ có thẻ thương hiệu */
  loiKet?: string;
  /** dòng nhỏ dưới tên thương hiệu */
  moi?: string;
  /** dòng tham khảo ở đáy; mặc định theo quy định YMYL của kênh */
  thamKhao?: string;
};

export const THAM_KHAO_MAC_DINH = 'Thông tin tham khảo, không thay thế tư vấn của bác sĩ.';

export const ManKetNgang = ({t, at, loiKet, moi = 'Follow để hiểu rõ hơn về cơ thể mình', thamKhao = THAM_KHAO_MAC_DINH}: ManKetNgangProps) => {
  const p = progressAt(t, at, 0.7);
  if (p <= 0) return null;
  const e = applyEase('out', p);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: `linear-gradient(160deg, ${MAU.nen} 0%, ${MAU.nenXanh} 100%)`, opacity: p, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 0, width: W, top: loiKet ? 190 : 300, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - e) * 36}px)`}}>
        {loiKet && <div style={{fontWeight: 900, fontSize: 84, lineHeight: 1.15, color: MAU.navy, textAlign: 'center', maxWidth: 1500, marginBottom: 36}}>{loiKet}</div>}
        <div style={{padding: '36px 90px 40px', background: MAU.trang, borderRadius: 36, boxShadow: '0 18px 54px rgba(18,59,99,0.16)', textAlign: 'center', border: `3px solid ${MAU.vien}`}}>
          <div style={{fontWeight: 900, fontSize: 104, lineHeight: 1.1, color: MAU.navy}}>Hiểu Đúng Y Khoa</div>
          <div style={{width: 150, height: 10, borderRadius: 5, background: MAU.cam, margin: '22px auto 20px'}} />
          <div style={{fontWeight: 700, fontSize: 42, color: MAU.chuPhu}}>{moi}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: SAFE_NGANG.sideMargin, right: SAFE_NGANG.sideMargin, bottom: 70, textAlign: 'center', fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: MAU.chuPhu}}>{thamKhao}</div>
    </div>
  );
};
