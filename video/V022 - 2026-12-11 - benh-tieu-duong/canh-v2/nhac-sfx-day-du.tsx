/* Âm thanh của khung ghép toàn video V022: giọng từng cảnh (timeline đầy đủ), nhạc nền THEO CHƯƠNG (bảng NHAC_THEO_CHUONG) và SFX theo bảng sự kiện (SFX_DAY_DU).
   Cách trộn y như Mix của bản thử (src/common/mix.tsx: cùng Bed, mức nhạc, chuyển bài 1,5 s), nhưng bài nhạc đổi theo chương thay vì chỉ hai bài, và giọng chỉ gắn trong khoảng của cảnh.
   Muốn đổi nhạc một chương: sửa bảng dưới (id trong public/music/danh-muc-nhac.json; mỗi bài có mức riêng trong catalog). Bài đổi ở ranh chương: bài sau vào 1,2 s trước đầu chương, bài trước tắt dần trong 1,5 s.
   Bảng nhạc theo chương (giấy phép ở danh-muc-nhac.json, quy tắc ở docs/video-nhac-sfx.md): 0-1 hazy-after-hours · 2-6 sincerely (CC BY 4.0, cần ghi công vào caption) · 7 handel-la-paix hạ 2,5 dB (CC0) · 8 down-the-river.
   Bài ngắn hơn đoạn cần thì lặp CHỒNG MÉP 1,5 s (chéo dần) để không nghe tiếng cắt. SFX: chỉ ở chỗ nhẹ; vùng im SFX ở VUNG_IM_SFX. */
import {Audio, Sequence, interpolate, staticFile} from 'remotion';
import {CROSSFADE_SECONDS, MUSIC_VOLUME, db, resolveMusic, resolveSfx, type Sfx} from '../../src/common/mix';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong} from './day-du-chung';
import {DO_TRE_CAN, T43, T44} from './ch-b-hang';
import {canh, chuongs, TONG_KHUNG, timelineDayDu, tuKhoa} from './moc-day-du';


/** Bảng nhạc: chương → bài (id trong danh-muc-nhac.json) và độ lớn chỉnh thêm (dB, âm = nhỏ hơn). Chương liền nhau cùng bài thì chạy liền một bài. */
export type NhacChuong = {chuong: number; bai: string; dB?: number};
export const NHAC_THEO_CHUONG: NhacChuong[] = [
  {chuong: 0, bai: 'hazy-after-hours'},
  {chuong: 1, bai: 'hazy-after-hours'},
  {chuong: 2, bai: 'sincerely'},
  {chuong: 3, bai: 'sincerely'},
  {chuong: 4, bai: 'sincerely'},
  {chuong: 5, bai: 'sincerely'},
  {chuong: 6, bai: 'sincerely'},
  {chuong: 7, bai: 'handel-la-paix', dB: -2.5}, // đoạn nặng: bài trầm, hạ nhạc 2,5 dB
  {chuong: 8, bai: 'down-the-river'},
];

/** Ranh chương → bài mới vào trước đầu chương chừng này giây (như bản thử: 1,2 s) */
const VAO_SOM = 1.2;

const giayCanh = (id: string) => canh.find((c) => c.id === id)!.batDau;

/** Vùng IM SFX (giây tuyệt đối, [từ, đến)): đoạn nặng hoặc nghiêm túc. Mọi SFX rơi vào đây bị loại khi dựng, nên thêm SFX mới cũng không lọt vào. */
const khungSangGiay = (a: number, b: number): [number, number] => [a / FPS, b / FPS];
export const VUNG_IM_SFX: [number, number][] = [
  khungSangGiay(2213, 2948), // c2-1…c2-3: giấy sẫm, "bản án" và chiếc đĩa gần trống
  khungSangGiay(5325, 6099), // c3-4…c3-7: đường ứ, nhiều năm trôi, biến chứng
  [chuongs[6].start, chuongs[8].start - 0.5], // Chương 6 và Chương 7 (xử lý, hạ đường huyết, nhiễm toan ceton, cấp cứu)
];
const trongVungIm = (t: number) => VUNG_IM_SFX.some(([a, b]) => t >= a && t < b);

/** Bảng SFX (giây tuyệt đối). Mốc theo lời của cảnh (tuKhoa), không đặt tay. Chỉ ở chỗ nhẹ; vùng nặng im (VUNG_IM_SFX). */
const SFX_THO: Sfx[] = [
  {t: giayCanh('s3') + 0.45, src: 'swoosh-core-01', v: 0.2}, // lia lên xưởng tuỵ
  {t: tuKhoa('s3', 'mở') - 0.05, src: 'tick-core-01'}, // ổ khoá mở
  {t: tuKhoa('s5', 'Hơn'), src: 'thump-soft-01', v: 0.5}, // thẻ 90%
  {t: chuongs[2].start - 2.4, src: 'swoosh-core-01', v: 0.2}, // phố co thành hình trên giấy, sang chương lịch sử
  {t: tuKhoa('s7', '11'), src: 'tick-soft-01'}, // mốc 11/01
  {t: tuKhoa('s8', '23'), src: 'tick-core-01'}, // mốc 23/01
  // Chương 4 (bàn cân): mỗi quả cân chạm đĩa một tiếng thụp nhẹ; viên đường rơi vào thùng "không trực tiếp gây bệnh" một tiếng tích nhẹ
  ...T43.map((x): Sfx => ({t: x.chu + DO_TRE_CAN, src: 'thump-soft-01', v: 0.3})),
  {t: T44.lienQuan + 0.15, src: 'thump-soft-01', v: 0.3},
  {t: T44.gayRa + 0.2, src: 'tick-soft-01', v: 0.3},
  // nối Chương 7 → 8 (tờ giấy mở thành tranh phố đêm), nhẹ
  {t: chuongs[8].start, src: 'swoosh-core-01', v: 0.12},
  {t: timelineDayDu.total - 1.87, src: 'chime-soft-01'}, // chuông nhẹ ở màn kết (cách cuối 1,87 s như bản thử)
];
export const SFX_DAY_DU: Sfx[] = SFX_THO.filter((x) => !trongVungIm(x.t));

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

/** Một bài nhạc từ khung `from` tới `to`: vào dần, ra dần, nếu bài ngắn hơn thì lặp CHỒNG MÉP `xf` khung (cuối bản này chéo dần vào đầu bản kế) */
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
            <Audio src={staticFile(src)} volume={(f) => gain * env(tu + f)} />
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
