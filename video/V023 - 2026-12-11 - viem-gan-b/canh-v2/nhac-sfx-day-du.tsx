/* Âm thanh của khung ghép toàn video V023: giọng từng cảnh (timeline đầy đủ), nhạc nền THEO CHƯƠNG và SFX theo bảng.
   Bảng nhạc, vùng NGHIÊM và bảng SFX nằm ở nhac-bang-day-du.ts (thuần, có test). Cách trộn y như V022 (src/common/mix.tsx: cùng Bed, mức nhạc, chuyển bài 1,5 s):
   bài đổi ở ranh chương, bài sau vào 1,2 s trước đầu chương, bài trước tắt dần 1,5 s; bài ngắn hơn đoạn cần thì lặp CHỒNG MÉP 1,5 s để không nghe tiếng cắt.
   Khác V022: nhạc hạ thêm 2,5 dB (mờ 0,5 s hai mép) ở các cảnh NGHIÊM c3-6, c3-7, c6-6, c6-8, c6-9 cộng 2 s trước/sau; Chương 7 hạ 2,5 dB ngay trong bảng nhạc. */
import {Audio, Sequence, interpolate, staticFile} from 'remotion';
import {CROSSFADE_SECONDS, MUSIC_VOLUME, db, resolveMusic, resolveSfx, type Sfx} from '../../src/common/mix';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong} from './day-du-chung';
import {TONG_KHUNG, timelineDayDu} from './moc-day-du';
import {SFX_DAY_DU, VAO_SOM, doanNhac, heSoNhacNghiem} from './nhac-bang-day-du';

export {DB_NHAC_NGHIEM, NHAC_THEO_CHUONG, SFX_DAY_DU, VUNG_IM_SFX, heSoNhacNghiem} from './nhac-bang-day-du';

/** Một bài nhạc từ khung `from` tới `to`: vào dần, ra dần, hạ ở vùng NGHIÊM; nếu bài ngắn hơn thì lặp CHỒNG MÉP `xf` khung (cuối bản này chéo dần vào đầu bản kế) */
const BedLap = ({src, durationSec, from, to, gain, fadeIn, fadeOut, xf}: {src: string; durationSec: number; from: number; to: number; gain: number; fadeIn: number; fadeOut: number; xf: number}) => {
  const len = Math.max(xf * 3, Math.floor(durationSec * FPS));
  const buoc = len - xf;
  const n = Math.max(1, Math.ceil((to - from - xf) / buoc));
  return (
    <>
      {Array.from({length: n}, (_, k) => {
        const tu = from + k * buoc;
        const den = Math.min(tu + len, to);
        const dau = k === 0 ? fadeIn : xf;
        const cuoi = k === n - 1 ? fadeOut : xf;
        const env = (f: number) => interpolate(f, [tu, tu + dau, den - cuoi, den], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <Sequence key={k} from={tu} durationInFrames={den - tu}>
            <Audio src={staticFile(src)} volume={(f) => gain * env(tu + f) * heSoNhacNghiem((tu + f) / FPS)} />
          </Sequence>
        );
      })}
    </>
  );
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
        return <BedLap key={`${i}-${d.bai}`} src={m.src} durationSec={m.durationSec || timelineDayDu.total} from={tu} to={den} gain={gain} fadeIn={i === 0 ? 20 : xf} fadeOut={i === ds.length - 1 ? 45 : xf} xf={xf} />;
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
