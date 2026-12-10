/* V022 "Bệnh tiểu đường" (video dài khổ ngang 1920x1080), BẢN THỬ khoảng 75 giây: Chương 1 "Tiểu đường là gì" (hoạt hình chìa khoá insulin,
   ba dạng, thẻ 90%) rồi đoạn lịch sử insulin 1921-1922 (ảnh Banting và Best CC BY 2.0, mốc ngày 11/01/1922 → 23/01/1922).
   Giọng Ngọc Linh; phụ đề đốt vào hình; nhạc nền nhẹ và SFX rất thưa. Mọi chữ trên hình ở chu-tren-hinh.ts, nguồn ở NGUON.md. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Mix, type Sfx} from '../../src/common/mix';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {DauThuongHieu, ManKetNgang, NenSang, PhuDeNgang, TheChuong} from '../../src/dai';
import {ChiaKhoaInsulin} from './chia-khoa-insulin';
import {AnhVaVai, BaDangVaSo, ChuyenSangLichSu, NgayThompson} from './lich-su';
import {CHU} from './chu-tren-hinh';
import {sm, T, timeline} from './moc';

export const id = 'benh-tieu-duong';
export const durationInFrames = Math.ceil(timeline.total * FPS);

/** SFX rất thưa và nhẹ (không có tiếng vui): mở khoá, thẻ số liệu, sang chương, hai mốc ngày, kết */
const sfx: Sfx[] = [
  {t: T.open - 0.05, src: 'tick-core-01'},
  {t: T.n90 - 0.1, src: 'thump-soft-01'},
  {t: T.chapter2 - 2.4, src: 'swoosh-core-01', v: 0.2},
  {t: T.d11, src: 'tick-soft-01'},
  {t: T.d23, src: 'tick-core-01'},
  {t: T.end8 + 0.55, src: 'chime-soft-01'},
];

export const BenhTieuDuongVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const chuong2 = timeline.chuongs?.[1]?.start ?? T.chapter2;
  return (
    <AbsoluteFill>
      <NenSang kieu="sang" />
      <AbsoluteFill style={{opacity: sm(t, T.end1 + 0.3, 0.8)}}>
        <NenSang kieu="xanh" />
      </AbsoluteFill>
      <DauThuongHieu t={t} den={T.end8 + 0.4} />
      <ChiaKhoaInsulin t={t} />
      <BaDangVaSo t={t} />
      <ChuyenSangLichSu t={t} />
      <AnhVaVai t={t} />
      <NgayThompson t={t} />
      <TheChuong t={t} at={0.15} so={1} ten={CHU.chuong1} />
      <TheChuong t={t} at={chuong2 - 2.4} dur={2.9} so={2} ten={CHU.chuong2} />
      <PhuDeNgang t={t} tl={timeline} />
      <ManKetNgang t={t} at={T.end8 + 0.55} />
      <Mix tl={timeline} sfx={sfx} music="hazy-after-hours" musicEnd="down-the-river" musicEndAt={chuong2 - 1.2} />
    </AbsoluteFill>
  );
};
