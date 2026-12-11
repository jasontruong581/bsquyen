/* Phụ đề đốt vào hình cho khung 16:9: tối đa 2 dòng ~48 px, đáy khối ở 88% chiều cao, nền trắng đục để đọc được trên mọi nền. Chữ đang đọc tô cam. */
import {FONT} from '../common/overlays';
import type {Timeline} from '../timeline';
import {H, MAU, SAFE_NGANG} from './layout-ngang';
import {chiaCumPhuDe, type CumPhuDe, type TuyChonChia} from './phu-de-chia';
import {wordsOf} from './srt';

const cache = new WeakMap<Timeline, CumPhuDe[]>();
const cumCua = (tl: Timeline, opt?: TuyChonChia) => {
  if (opt) return chiaCumPhuDe(wordsOf(tl), opt);
  let c = cache.get(tl);
  if (!c) cache.set(tl, (c = chiaCumPhuDe(wordsOf(tl))));
  return c;
};

export const PhuDeNgang = ({t, tl, tuyChon}: {t: number; tl: Timeline; /** chỉnh maxChars, nghỉ tách cụm... (xem phu-de-chia.ts) */ tuyChon?: TuyChonChia}) => {
  const c = cumCua(tl, tuyChon).find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: H - SAFE_NGANG.captionBottomY, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          maxWidth: SAFE_NGANG.captionMaxWidth,
          padding: '14px 36px',
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 26,
          boxShadow: '0 8px 30px rgba(18,59,99,0.2)',
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: SAFE_NGANG.captionFont,
          lineHeight: 1.3,
          textAlign: 'center',
          color: MAU.navy,
        }}
      >
        {c.words.map((w, i) => (
          <span key={i} style={{color: t >= w.t0 ? (t < w.t1 + 0.08 ? MAU.cam : MAU.navy) : '#6f8396'}}>
            {w.text}
            {i < c.words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </div>
    </div>
  );
};
