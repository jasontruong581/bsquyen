/* Thẻ tên người: "Frederick Banting" kèm dòng phụ "Canada · 1921". */
import {FONT} from '../common/overlays';
import {applyEase} from './util';
import {MAU} from './layout-ngang';
import {envelope, progressAt, slideOffset} from './photo-card-math';

export type TheTenProps = {
  t: number;
  /** giây thẻ bắt đầu hiện */
  at: number;
  /** giây thẻ mờ ra; mặc định at + 4 */
  den?: number;
  /** tên, vd "Frederick Banting" */
  ten: string;
  /** dòng phụ, vd "Canada · 1921" hoặc "Bác sĩ, nhà nghiên cứu · Canada" */
  phu?: string;
  /** góc trên trái của thẻ (px); mặc định chồng lên góc dưới trái khung ảnh mặc định của AnhLichSu */
  x?: number;
  y?: number;
};

export const TheTen = ({t, at, den = at + 4, ten, phu, x = 120, y = 566}: TheTenProps) => {
  const a = envelope(t, at, den, 0.4, 0.4);
  if (a <= 0) return null;
  const p = progressAt(t, at, 0.5);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        maxWidth: 820,
        padding: '14px 34px 16px 28px',
        background: 'rgba(255,255,255,0.95)',
        borderRadius: 20,
        borderLeft: `10px solid ${MAU.cam}`,
        boxShadow: '0 10px 30px rgba(18,59,99,0.2)',
        fontFamily: FONT,
        opacity: a * applyEase('out', p),
        transform: `translateX(${slideOffset(p, 80)}px)`,
      }}
    >
      <div style={{fontWeight: 900, fontSize: 44, lineHeight: 1.15, color: MAU.navy}}>{ten}</div>
      {phu && <div style={{fontWeight: 600, fontSize: 30, lineHeight: 1.25, color: MAU.chuPhu, marginTop: 2}}>{phu}</div>}
    </div>
  );
};
