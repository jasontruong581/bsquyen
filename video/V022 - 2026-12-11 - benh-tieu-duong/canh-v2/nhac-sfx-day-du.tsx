/* Âm thanh của khung ghép toàn video V022: giọng từng cảnh (timeline đầy đủ), nhạc nền THEO CHƯƠNG (bảng NHAC_THEO_CHUONG) và SFX theo bảng sự kiện (SFX_DAY_DU).
   Cách trộn y như Mix của bản thử (src/common/mix.tsx: cùng Bed, mức nhạc, chuyển bài 1,5 s), nhưng bài nhạc đổi theo chương thay vì chỉ hai bài, và giọng chỉ gắn trong khoảng của cảnh.
   Muốn đổi nhạc một chương: sửa bảng dưới (id trong public/music/danh-muc-nhac.json; mỗi bài có mức riêng trong catalog). Bài đổi ở ranh chương: bài sau vào 1,2 s trước đầu chương, bài trước tắt dần trong 1,5 s.
   Chốt nhạc và SFX chính thức: việc của bước sau; đây là bản tạm kế thừa bản thử. Giấy phép nhạc: docs/video-nhac-sfx.md. */
import {Audio, Sequence, staticFile} from 'remotion';
import {Bed, CROSSFADE_SECONDS, MUSIC_VOLUME, db, resolveMusic, resolveSfx, type Sfx} from '../../src/common/mix';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong} from './day-du-chung';
import {canh, chuongs, TONG_KHUNG, timelineDayDu, tuKhoa} from './moc-day-du';

/** Bảng nhạc: chương → bài (id trong danh-muc-nhac.json) và độ lớn chỉnh thêm (dB, âm = nhỏ hơn). Chương liền nhau cùng bài thì chạy liền một bài. */
export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'hazy-after-hours'},
  {chuong: 1, bai: 'hazy-after-hours'},
  {chuong: 2, bai: 'down-the-river'},
  {chuong: 3, bai: 'down-the-river'},
  {chuong: 4, bai: 'down-the-river'},
  {chuong: 5, bai: 'down-the-river'},
  {chuong: 6, bai: 'down-the-river'},
  {chuong: 7, bai: 'down-the-river'},
  {chuong: 8, bai: 'down-the-river'},
];

/** Ranh chương → bài mới vào trước đầu chương chừng này giây (như bản thử: 1,2 s) */
const VAO_SOM = 1.2;

const giayCanh = (id: string) => canh.find((c) => c.id === id)!.batDau;

/** Bảng SFX (giây tuyệt đối). Chỉ giữ SFX của bản thử đã duyệt, dời theo timeline đầy đủ: mốc theo lời của cảnh (tuKhoa), không đặt tay. Không SFX ở đoạn nặng. */
export const SFX_DAY_DU: Sfx[] = [
  {t: giayCanh('s3') + 0.45, src: 'swoosh-core-01', v: 0.2}, // lia lên xưởng tuỵ
  {t: tuKhoa('s3', 'mở') - 0.05, src: 'tick-core-01'}, // ổ khoá mở
  {t: tuKhoa('s5', 'Hơn'), src: 'thump-soft-01', v: 0.5}, // thẻ 90%
  {t: chuongs[2].start - 2.4, src: 'swoosh-core-01', v: 0.2}, // phố co thành hình trên giấy, sang chương lịch sử
  {t: tuKhoa('s7', '11'), src: 'tick-soft-01'}, // mốc 11/01
  {t: tuKhoa('s8', '23'), src: 'tick-core-01'}, // mốc 23/01
  {t: timelineDayDu.total - 1.87, src: 'chime-soft-01'}, // chuông nhẹ ở màn kết (cách cuối 1,87 s như bản thử)
];

/** Đoạn nhạc: các chương liền nhau cùng bài và cùng dB gộp thành một */
const doanNhac = () => {
  const ds: {bai: string; dB: number; tuChuong: number}[] = [];
  for (const n of NHAC_THEO_CHUONG) {
    const cuoi = ds[ds.length - 1];
    if (cuoi && cuoi.bai === n.bai && cuoi.dB === (n.dB ?? 0)) continue;
    ds.push({bai: n.bai, dB: n.dB ?? 0, tuChuong: n.chuong});
  }
  return ds;
};

export const NhacTheoChuong = () => {
  const total = TONG_KHUNG;
  const xf = Math.round(CROSSFADE_SECONDS * FPS);
  const ds = doanNhac();
  // khung đổi bài ở ranh các đoạn
  const chuyen = ds.slice(1).map((d) => Math.min(total - xf - 46, Math.max(xf, khungBatDauChuong(d.tuChuong) - Math.round(VAO_SOM * FPS))));
  return (
    <>
      {ds.map((d, i) => {
        const m = resolveMusic(d.bai);
        const gain = MUSIC_VOLUME * db(d.dB) * db(m.gainDb);
        const tu = i === 0 ? 0 : chuyen[i - 1];
        const den = i === ds.length - 1 ? total : chuyen[i] + xf;
        return <Bed key={`${i}-${d.bai}`} src={m.src} durationSec={m.durationSec || timelineDayDu.total} from={tu} to={den} gain={gain} fadeIn={i === 0 ? 20 : xf} fadeOut={i === ds.length - 1 ? 45 : xf} />;
      })}
    </>
  );
};

/** Giọng đọc: mỗi cảnh một Sequence đúng khoảng của nó (cộng 1,5 s đệm cho đuôi tệp), không để hàng chục thẻ audio mở suốt video */
export const GiongDayDu = () => (
  <>
    {timelineDayDu.scenes.map((s) => (
      <Sequence key={s.id} from={Math.round(s.start * FPS)} durationInFrames={Math.ceil((s.dur + 1.5) * FPS)}>
        <Audio src={staticFile(s.audio)} />
      </Sequence>
    ))}
  </>
);

export const SfxTheoBang = ({bang = SFX_DAY_DU}: {bang?: Sfx[]}) => (
  <>
    {bang.map(resolveSfx).map((x, i) => (
      <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} durationInFrames={FPS * 2}>
        <Audio src={staticFile(x.src)} volume={x.v} />
      </Sequence>
    ))}
  </>
);

/** Cả lớp âm thanh của video đầy đủ */
export const AmThanhDayDu = () => (
  <>
    <GiongDayDu />
    <SfxTheoBang />
    <NhacTheoChuong />
  </>
);
