/* Thành phần riêng của V068: hàng số (bảng ngưỡng mg/dL) và biểu đồ cột ba mốc. Nền kính nhẹ như TheChu, chữ trắng, chữ ≥ 34 px. */
import {Hien, MAU, Nguon} from '../../src/common/khuon-lai';
import {TheNhe} from '../../src/common/khuon-lai-them';
import {Chu, useCoChu} from '../../src/common/chu-the';
import {P} from '../../src/timeline';
import {FONT} from '../../src/common/overlays';

/** Một hàng bảng: nhãn bên trái, số bên phải, dòng phụ nhỏ; dải màu bên trái (`mau`). Hiện lúc `tu`. */
export const HangSo = ({t, tu, x, y, w, nhan, so, phu, mau = MAU.ham, sang = false, co: co0 = 44}: {t: number; tu: number; x: number; y: number; w: number; nhan: string; so: string; phu?: string; mau?: string; sang?: boolean; co?: number}) => {
  const cc = useCoChu();
  const co = cc(co0);
  return (
    <Hien t={t} tu={tu} dy={0} style={{position: 'absolute', left: x, top: y, width: w}}>
      <TheNhe sang={sang} style={{padding: '16px 30px 16px 26px', display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(26,5,10,0.78)', borderLeft: `14px solid ${mau}`}}>
        <div style={{flex: 1}}>
          <Chu style={{fontWeight: 800, fontSize: co, lineHeight: 1.2}}>{nhan}</Chu>
          {phu && <Chu style={{fontWeight: 500, fontSize: cc(Math.round(co * 0.78)), marginTop: 2, color: 'rgba(255,255,255,0.9)'}}>{phu}</Chu>}
        </div>
        <Chu style={{fontWeight: 900, fontSize: Math.round(co * 1.3), color: mau, whiteSpace: 'nowrap'}}>{so}</Chu>
      </TheNhe>
    </Hien>
  );
};

/** Biểu đồ cột ba mốc: mỗi cột mọc lên trong 1,2 giây từ lúc `t` của nó. `max` là giá trị ứng với chiều cao đầy. */
export const BieuDoCot = ({t, x, y, w, h, cot, max}: {t: number; x: number; y: number; w: number; h: number; cot: {nhan: string; v: number; hienThi: string; t: number; sang?: boolean}[]; max: number}) => {
  const cc = useCoChu();
  const n = cot.length;
  const gap = 70;
  const cw = (w - gap * (n - 1)) / n;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 100, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: -24, top: -90, width: w + 48, height: h + 190, borderRadius: 28, background: 'rgba(26,5,10,0.78)'}} />
      <div style={{position: 'absolute', left: 0, top: h, width: w, height: 4, background: 'rgba(255,255,255,0.5)'}} />
      {cot.map((c, i) => {
        const vao = P(t, c.t, 1.2);
        const ch = (c.v / max) * h * vao;
        return (
          <div key={i} style={{position: 'absolute', left: i * (cw + gap), top: 0, width: cw, height: h + 100}}>
            <div style={{position: 'absolute', left: 0, width: cw, bottom: 100, height: ch, borderRadius: '18px 18px 0 0', background: c.sang ? `linear-gradient(180deg, ${MAU.ham}, #c4571a)` : 'linear-gradient(180deg, rgba(255,214,170,0.95), rgba(214,120,90,0.85))', boxShadow: '0 0 30px rgba(255,170,90,0.3)'}} />
            <div style={{position: 'absolute', left: 0, width: cw, bottom: 100 + ch + 8, textAlign: 'center', opacity: vao}}>
              <Chu style={{fontWeight: 900, fontSize: cc(58), color: '#fff', textShadow: '0 3px 14px #000'}}>{c.hienThi}</Chu>
            </div>
            <div style={{position: 'absolute', left: 0, width: cw, bottom: 30, textAlign: 'center', opacity: P(t, c.t, 0.5)}}>
              <Chu style={{fontWeight: 800, fontSize: cc(44), color: '#fff', textShadow: '0 3px 12px #000'}}>{c.nhan}</Chu>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Giới hạn rượu bia: vẽ ở lớp ngoài chuỗi khung để đứng yên qua các lần đổi hình trong cảnh */
export const TheRuouBia = ({t, tu, den}: {t: number; tu: number; den: number}) => {
  const cc = useCoChu();
  return (
    <>
      <Hien t={t} tu={tu} den={den} dy={0} style={{position: 'absolute', left: 60, top: 620, width: 820}}>
        <TheNhe sang style={{padding: '20px 28px', background: 'rgba(26,5,10,0.85)'}}>
          <Chu style={{fontWeight: 800, fontSize: cc(36), lineHeight: 1.25}}>Không có mức uống nào an toàn. Nếu uống: nam không quá 2 đơn vị cồn mỗi ngày, nữ 1; không quá 5 ngày mỗi tuần</Chu>
          <Chu style={{fontWeight: 500, fontSize: cc(28), marginTop: 8, color: 'rgba(255,255,255,0.9)'}}>1 đơn vị ≈ 3/4 lon bia 330 ml 5%, hoặc 30 ml rượu 40 độ</Chu>
        </TheNhe>
      </Hien>
      <Nguon t={t} tu={tu} den={den} text="Bộ Y tế (qua VnEconomy)" />
    </>
  );
};
