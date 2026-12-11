/* Màn kết nền giấy ấm (cùng tông kem của bàn giấy, không dùng ManKetNgang vì nền xanh nhạt của nó lạc tông): phủ kín khung từ giây `at`, mờ vào 0,7 s rồi hiện thẻ thương hiệu,
   dòng mời follow và dòng tham khảo. Đây là chỗ DUY NHẤT trong khe A được mờ dần. */
import {FONT} from '../../src/common/overlays';
import {MAU, SAFE_NGANG} from '../../src/dai/layout-ngang';
import {a_moiFollow, a_thuongHieu} from './chu-a';
import {tienMuot} from './ch-a-may-quay';

export const THAM_KHAO_KET = 'Thông tin trong video chỉ để tham khảo, không thay thế tư vấn của bác sĩ.';

export const ManKetAm = ({t, at}: {t: number; at: number}) => {
  const p = tienMuot(t, at, at + 0.7);
  if (p <= 0) return null;
  const the = tienMuot(t, at + 0.15, at + 0.85);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: 'linear-gradient(160deg, #F6EBD2 0%, #EAD8B2 100%)', opacity: p, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - the) * 36}px)`, opacity: the}}>
        <div style={{padding: '36px 90px 40px', background: '#FFFBF0', borderRadius: 36, boxShadow: '0 18px 54px rgba(90,60,30,0.2)', textAlign: 'center', border: '3px solid #3b2a1e'}}>
          <div style={{fontWeight: 900, fontSize: 104, lineHeight: 1.1, color: MAU.navy}}>{a_thuongHieu}</div>
          <div style={{width: 150, height: 10, borderRadius: 5, background: MAU.cam, margin: '22px auto 20px'}} />
          <div style={{fontWeight: 700, fontSize: 42, color: '#5a4636'}}>{a_moiFollow}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: SAFE_NGANG.sideMargin, right: SAFE_NGANG.sideMargin, bottom: 70, textAlign: 'center', fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: '#5a4636', opacity: the}}>{THAM_KHAO_KET}</div>
    </div>
  );
};
