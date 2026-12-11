/* V022 "Bệnh tiểu đường", hướng hình v2: BẢN THỬ ĐẦY ĐỦ 76,5 giây = PhanPho (khung 0 → 1245, "Phố tế bào") rồi PhanBanGiay (1245 → 2295, "Bàn giấy lịch sử"),
   một lớp âm thanh chung (giọng theo timeline.json của v1, nhạc "Hazy After Hours" rồi "Down the River" từ chương 2, SFX thưa).
   Hai nửa vẽ theo giây tuyệt đối nên chỉ cần đặt vào Sequence đúng khoảng. Prop hienPhuDe: true = bản Facebook (phụ đề đốt), false = bản YouTube (dùng tệp .srt). */
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Mix, type Sfx} from '../../src/common/mix';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/dai';
import {FPS} from '../../src/timeline';
import {S, T, timeline} from '../canh/moc';
import {PhanBanGiay} from './ban-giay-phan';
import {PhanPho, KHUNG_PHO} from './phan-pho';

export const idDayDuFb = 'V022-v2-fb';
export const idDayDuYt = 'V022-v2-yt';
export const KHUNG_DAY_DU = 2295;

/** SFX thưa: tick lúc ổ khoá mở, thịch nhẹ lúc thẻ 90%, whoosh rất nhẹ lúc lia lên xưởng tuỵ và lúc sang chương 2, tick mốc 11/01 và 23/01, chuông nhẹ ở màn kết.
    Không SFX ở đoạn đường ứ (s4) và các đoạn nặng. */
const sfx: Sfx[] = [
  {t: S(3) + 0.45, src: 'swoosh-core-01', v: 0.2},
  {t: T.open - 0.05, src: 'tick-core-01'},
  {t: T.more, src: 'thump-soft-01', v: 0.5},
  {t: T.chapter2 - 2.4, src: 'swoosh-core-01', v: 0.2},
  {t: T.d11, src: 'tick-soft-01'},
  {t: T.d23, src: 'tick-core-01'},
  {t: T.end8 + 0.55, src: 'chime-soft-01'},
];

const GIAY_NOI = KHUNG_PHO / FPS; // 41,5: bàn giấy nối vào khung này
/** Dấu thương hiệu của phần giấy vào lại nhẹ nhàng sau lúc phố co lại (không bật đột ngột) */
const dauHienDan = (t: number) => Math.min(1, Math.max(0, (t - (GIAY_NOI + 0.3)) / 0.6));

/** Ẩn mọi chữ (SVG và HTML) để đo diện tích chữ bằng cách so khung có chữ với khung không chữ; không dùng khi xuất bản */
const AN_CHU_CSS = 'svg text, svg tspan {fill: transparent !important; stroke: transparent !important} div {color: transparent !important; text-shadow: none !important}';

export const BanThuDayDu = ({hienPhuDe = true, anChu = false}: {hienPhuDe?: boolean; anChu?: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill>
      {anChu && <style>{AN_CHU_CSS}</style>}
      <Sequence from={0} durationInFrames={KHUNG_PHO}>
        <PhanPho frame={frame} hienPhuDe={hienPhuDe} />
      </Sequence>
      <Sequence from={KHUNG_PHO}>
        <PhanBanGiay frame={frame} batDau={KHUNG_PHO} hienPhuDe={hienPhuDe} />
        <div style={{opacity: dauHienDan(t)}}>
          <DauThuongHieu t={t} den={timeline.total - 2.45} />
        </div>
      </Sequence>
      <Mix tl={timeline} sfx={sfx} music="hazy-after-hours" musicEnd="down-the-river" musicEndAt={(timeline.chuongs?.[1]?.start ?? T.chapter2) - 1.2} />
    </AbsoluteFill>
  );
};
