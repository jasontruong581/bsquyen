/* Trộn âm thanh: giọng đọc từng cảnh, hiệu ứng âm thanh, nhạc nền nhỏ dần vào và ra.
   `music` và `src` của SFX nhận id trong public/music/danh-muc-nhac.json, public/sfx/danh-muc-sfx.json
   hoặc đường dẫn như cũ ('music/hope-piano.mp3'). Quy tắc chọn nhạc: docs/video-nhac-sfx.md. */
import {Audio, Sequence, interpolate, staticFile} from 'remotion';
import {FPS, type Timeline} from '../timeline';
import musicCatalog from '../../public/music/danh-muc-nhac.json';
import sfxCatalog from '../../public/sfx/danh-muc-sfx.json';

// `v` có thể bỏ trống khi gọi bằng id: lấy mức gợi ý trong catalog SFX.
export type Sfx = {t: number; src: string; v?: number};

// Chủ kênh thấy nhạc nền hơi ồn ở V002 (26/11/2026) nên giảm 20% so với mức 0.1 ban đầu.
// Mọi bài trong catalog đã chuẩn hoá cùng mức với hope-piano nên giữ nguyên hằng số này.
const MUSIC_VOLUME = 0.08;
// Chuyển bài giữa video: bài đầu tắt dần và bài sau vào dần trong ngần này giây.
const CROSSFADE_SECONDS = 1.5;
// Đoạn kết mặc định cho bài thứ hai khi không chỉ định musicEndAt.
const DEFAULT_END_SECONDS = 25;

type Track = {id: string; file: string; durationSec: number; gainDb: number; legacy?: boolean};
type SfxEntry = {id: string; file: string; v: number; hitAt?: number};
const TRACKS = musicCatalog.tracks as Track[];
const SFX_ENTRIES = sfxCatalog.sfx as SfxEntry[];

/** Bài nhạc theo id hoặc đường dẫn có trong catalog. Bài `legacy` (hope-piano) và đường dẫn ngoài catalog trả về durationSec 0: phát theo đường cũ. */
export const resolveMusic = (music: string) => {
  const t = TRACKS.find((x) => x.id === music || x.file === music);
  if (t) return {src: t.file, durationSec: t.legacy ? 0 : t.durationSec, gainDb: t.gainDb ?? 0};
  if (!music.includes('/')) throw new Error(`Không có bài nhạc id "${music}" trong danh-muc-nhac.json`);
  return {src: music, durationSec: 0, gainDb: 0};
};

const resolveSfx = (x: Sfx) => {
  const byPath = x.src.includes('/');
  const e = byPath ? undefined : SFX_ENTRIES.find((s) => s.id === x.src);
  if (!byPath && !e) throw new Error(`Không có SFX id "${x.src}" trong danh-muc-sfx.json`);
  return {src: e ? e.file : x.src, v: x.v ?? e?.v ?? 0.3, t: x.t - (e?.hitAt ?? 0)};
};

const db = (g: number) => Math.pow(10, g / 20);

/** Đoạn hạ nhạc: từ `from` đến `to` (giây trong video) nhạc nhỏ đi `db` dB (âm), xuống và lên trong 0,5 giây */
export type Dip = {from: number; to: number; db: number};
const dipFactor = (frame: number, dips: Dip[]) =>
  dips.reduce((k, d) => k * db(d.db * interpolate(frame / FPS, [d.from - 0.5, d.from, d.to, d.to + 0.5], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})), 1);

const voiceEls = (tl: Timeline) =>
  tl.scenes.map((s) => (
    <Sequence key={s.id} from={Math.round(s.start * FPS)}>
      <Audio src={staticFile(s.audio)} />
    </Sequence>
  ));
const sfxEls = (sfx: Sfx[]) =>
  sfx.map(resolveSfx).map((x, i) => (
    <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} durationInFrames={FPS * 2}>
      <Audio src={staticFile(x.src)} volume={x.v} />
    </Sequence>
  ));

/** Một bài nhạc từ khung `from` đến `to` (khung tuyệt đối của video), vào dần và ra dần; ngắn hơn đoạn cần thì lặp thủ công. */
const Bed = ({src, durationSec, from, to, gain, fadeIn, fadeOut, dips = []}: {src: string; durationSec: number; from: number; to: number; gain: number; fadeIn: number; fadeOut: number; dips?: Dip[]}) => {
  const len = Math.max(1, Math.floor(durationSec * FPS));
  const repeats = Math.ceil((to - from) / len);
  const env = (g: number) => interpolate(g, [from, from + fadeIn, to - fadeOut, to], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      {Array.from({length: repeats}, (_, i) => {
        const start = from + i * len;
        return (
          <Sequence key={i} from={start} durationInFrames={Math.min(len, to - start)}>
            <Audio src={staticFile(src)} volume={(f) => gain * env(start + f) * dipFactor(start + f, dips)} />
          </Sequence>
        );
      })}
    </>
  );
};

export const Mix = ({
  tl,
  sfx,
  music = 'music/hope-piano.mp3',
  musicEnd,
  musicEndAt,
  musicGainDb = 0,
}: {
  tl: Timeline;
  sfx: Sfx[];
  /** id trong danh-muc-nhac.json hoặc đường dẫn (mặc định hope-piano như các video cũ). */
  music?: string;
  /** Bài nhạc thứ hai cho đoạn kết (id hoặc đường dẫn); bài đầu tắt dần, bài này vào dần. */
  musicEnd?: string;
  /** Giây trong video lúc bài thứ hai bắt đầu vào (mặc định cách cuối 25 giây). */
  musicEndAt?: number;
  /** Chỉnh riêng mức nhạc của video này (dB, âm là nhỏ hơn). */
  musicGainDb?: number;
}) => {
  const main = resolveMusic(music);
  const end = musicEnd ? resolveMusic(musicEnd) : null;
  const voice = voiceEls(tl);
  const sfxList = sfxEls(sfx);

  // Đường cũ (hope-piano hoặc đường dẫn ngoài catalog, không đổi bài): giữ nguyên cách phát để video đã dựng không đổi.
  if (!end && main.durationSec === 0) {
    return (
      <>
        {voice}
        {sfxList}
        <Audio
          src={staticFile(main.src)}
          loop
          volume={(f) => MUSIC_VOLUME * db(musicGainDb) * interpolate(f, [0, 20, tl.total * FPS - 45, tl.total * FPS], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        />
      </>
    );
  }

  const total = Math.round(tl.total * FPS);
  const xf = Math.round(CROSSFADE_SECONDS * FPS);
  const switchAt = end ? Math.min(total - xf - 46, Math.max(xf, Math.round((musicEndAt ?? Math.max(8, tl.total - DEFAULT_END_SECONDS)) * FPS))) : total;
  const volume = MUSIC_VOLUME * db(musicGainDb);
  return (
    <>
      {voice}
      {sfxList}
      <Bed src={main.src} durationSec={main.durationSec || tl.total} from={0} to={end ? switchAt + xf : total} gain={volume * db(main.gainDb)} fadeIn={20} fadeOut={end ? xf : 45} />
      {end ? <Bed src={end.src} durationSec={end.durationSec || tl.total} from={switchAt} to={total} gain={volume * db(end.gainDb)} fadeIn={xf} fadeOut={45} /> : null}
    </>
  );
};

/** Một bài trong MixChuong: phát từ giây `from` đến `to` (giây trong video), `gainDb` chỉnh riêng bài này */
export type Bai = {music: string; from: number; to: number; gainDb?: number};

/** Trộn cho video dài đổi nhạc theo chương: mỗi bài vào dần ở `from` và chéo dần với bài kế (`to` của bài này nên bằng `from` của bài kế
   cộng thời gian chéo; hàm tự nối bài i với bài i+1 và kéo dài bài i thêm 1,5 giây). `dips`: hạ nhạc dưới đoạn nghiêm túc. Quy tắc: docs/video-nhac-sfx.md */
export const MixChuong = ({tl, sfx, tracks, dips = [], musicGainDb = 0}: {tl: Timeline; sfx: Sfx[]; tracks: Bai[]; dips?: Dip[]; musicGainDb?: number}) => {
  const total = Math.round(tl.total * FPS);
  const xf = Math.round(CROSSFADE_SECONDS * FPS);
  return (
    <>
      {voiceEls(tl)}
      {sfxEls(sfx)}
      {tracks.map((b, i) => {
        const m = resolveMusic(b.music);
        const from = i === 0 ? 0 : Math.round(b.from * FPS);
        const to = i === tracks.length - 1 ? total : Math.min(total, Math.round(tracks[i + 1].from * FPS) + xf);
        return <Bed key={b.music + i} src={m.src} durationSec={m.durationSec || tl.total} from={from} to={to} gain={MUSIC_VOLUME * db(musicGainDb + m.gainDb + (b.gainDb ?? 0))} fadeIn={i === 0 ? 20 : xf} fadeOut={i === tracks.length - 1 ? 45 : xf} dips={dips} />;
      })}
    </>
  );
};
