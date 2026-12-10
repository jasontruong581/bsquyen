/* Thẻ tên chương: hiện 3,2 s ở phần trên (trong 40% chiều cao đầu), mờ vào rồi mờ ra. */
import {FONT} from '../common/overlays';
import type {Timeline} from '../timeline';
import {applyEase} from './util';
import {MAU, SAFE_NGANG, W} from './layout-ngang';
import {envelope, progressAt} from './photo-card-math';

export type TheChuongProps = {
  /** giây hiện tại của video */
  t: number;
  /** giây thẻ bắt đầu hiện */
  at: number;
  /** tên chương, 1-2 dòng (tối đa khoảng 60 ký tự) */
  ten: string;
  /** số chương, hiện dòng nhỏ "CHƯƠNG 3" phía trên; bỏ trống thì chỉ hiện tên */
  so?: number | string;
  /** thẻ hiện bao lâu (giây), mặc định 3,2 */
  dur?: number;
};

export const TheChuong = ({t, at, ten, so, dur = 3.2}: TheChuongProps) => {
  const a = envelope(t, at, at + dur, 0.5, 0.6);
  if (a <= 0) return null;
  const dy = (1 - applyEase('out', progressAt(t, at, 0.7))) * 36;
  return (
    <div style={{position: 'absolute', left: 0, width: W, top: SAFE_NGANG.chapterTop, display: 'flex', justifyContent: 'center', opacity: a, transform: `translateY(${dy}px)`}}>
      <div
        style={{
          maxWidth: 1500,
          minWidth: 520,
          padding: '28px 64px 32px',
          background: 'rgba(255,255,255,0.96)',
          borderRadius: 28,
          borderLeft: `14px solid ${MAU.cam}`,
          boxShadow: '0 12px 40px rgba(18,59,99,0.16)',
          fontFamily: FONT,
        }}
      >
        {so !== undefined && <div style={{fontWeight: 800, fontSize: 30, letterSpacing: 4, color: MAU.cam, marginBottom: 8}}>{`CHƯƠNG ${so}`}</div>}
        <div style={{fontWeight: 900, fontSize: 64, lineHeight: 1.15, color: MAU.navy}}>{ten}</div>
      </div>
    </div>
  );
};

/** Hiện thẻ cho mọi chương trong `tl.chuongs` (do `chuong` trong script.json), đánh số từ 1. Chương mở đầu không muốn đánh số thì dùng TheChuong trực tiếp. */
export const TheChuongTuTimeline = ({t, tl, dur, batDauTu = 1}: {t: number; tl: Timeline; dur?: number; batDauTu?: number}) => (
  <>
    {(tl.chuongs ?? []).map((c, i) => (
      <TheChuong key={i} t={t} at={c.start} ten={c.ten} so={i + batDauTu} dur={dur} />
    ))}
  </>
);
