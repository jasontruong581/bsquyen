/* Phụ đề đốt cứng kiểu nhẹ cho khung 16:9: 1 dòng (≤ 48 ký tự, chia theo cụm từ), 40 px đậm 700, chữ navy viền kem, KHÔNG hộp, đáy ở 94% chiều cao,
   chỉ tô cam thuật ngữ ở lần đầu xuất hiện. Một dải gradient rất nhẹ ở chân khung giúp đọc trên nền sáng có hoa văn. */
import {FONT} from '../../common/overlays';
import type {Timeline} from '../../timeline';
import {MAU} from '../layout-ngang';
import type {CumPhuDe} from '../phu-de-chia';
import {chiaCumTheoCum} from './phu-de-cum';
import {wordsOf} from '../srt';
import {thuatNguLanDau} from './the-gioi-math';

const KEM = '#fbf1e1';
const cache = new WeakMap<Timeline, {cum: CumPhuDe[]; cam: Set<number>}>();
const THUAT_NGU = ['glucose', 'insulin', 'tuỵ', 'hormone', 'type', 'ceton'];

const duLieu = (tl: Timeline) => {
  let d = cache.get(tl);
  if (!d) {
    const words = wordsOf(tl);
    d = {cum: chiaCumTheoCum(words, {maxChars: 48, nghiTach: 0.45, truoc: 0.05, sau: 0.3}), cam: thuatNguLanDau(words, THUAT_NGU)};
    cache.set(tl, d);
  }
  return d;
};

export const PhuDeNhe = ({t, tl, cuHang = 0.94, coChu = 40}: {t: number; tl: Timeline; /** vị trí đáy chữ (tỉ lệ chiều cao) */ cuHang?: number; coChu?: number}) => {
  const {cum, cam} = duLieu(tl);
  const c = cum.find((x) => t >= x.from && t < x.to);
  const y = 1080 * cuHang;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 190, background: 'linear-gradient(180deg, rgba(251,241,225,0) 0%, rgba(251,241,225,0.5) 100%)'}} />
      {c && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          {/* lớp viền kem dưới, chữ navy trên: tách riêng để viền không đè lên chữ liền kề */}
          <text x={960} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={coChu} fill="none" stroke={KEM} strokeWidth={9} strokeLinejoin="round">
            {c.words.map((w) => w.text).join(' ')}
          </text>
          <text x={960} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={coChu} fill={MAU.navy}>
            {c.words.map((w, i) => (
              <tspan key={i} fill={cam.has(w.t0) ? MAU.cam : MAU.navy}>
                {w.text}
                {i < c.words.length - 1 ? ' ' : ''}
              </tspan>
            ))}
          </text>
        </svg>
      )}
    </>
  );
};
