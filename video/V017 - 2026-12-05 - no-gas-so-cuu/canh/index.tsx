/* Video nghiêm, trấn an: an toàn khi nghi rò gas, sơ cứu bỏng, hít khói. Không nhân vật, không bong bóng hài, không âm thanh vui,
   không nhắc vụ việc cụ thể, không vẽ vết thương hay lửa nổ. Nguồn từng ý ở NGUON.md cùng thư mục. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Captions, Labels, Outro, Watermark} from '../../src/common/overlays';
import {useFonts} from '../../src/common/fonts';
import {Mix, type Sfx} from '../../src/common/mix';
import {FPS} from '../../src/timeline';
import {Card1, Card2} from './Cards';
import {T, camera, STAGE_OF, stageX} from './Motion';
import {Stages} from './Stages';
import {Backdrop, Defs} from './World';
import {E, W, timeline} from './timeline';

export const id = 'no-gas-so-cuu';
export const durationInFrames = Math.ceil(timeline.total * FPS);

const sfx: Sfx[] = [
  // máy quay trượt sang sân khấu kế
  ...STAGE_OF.slice(0, -1)
    .map((_, i) => i + 1)
    .filter((k) => stageX(k + 1) !== stageX(k))
    .map((k) => ({t: E(k) - 0.1, src: 'sfx/whoosh-02.wav', v: 0.12})),
  // điều cấm, nút khoá, thẻ chữ
  ...[T.noSwitch, T.noFlame, T.noPhone, T.ice, T.tube, T.butter, T.jar, T.blister, T.noFlame2, T.c1, T.c2].map((t) => ({t, src: 'sfx/click-01.wav', v: 0.16})),
  {t: T.stream, src: 'sfx/splash-01.wav', v: 0.14},
  {t: W(12, 'Follow'), src: 'sfx/ding-01.wav', v: 0.25},
  ...timeline.scenes.flatMap((s) => s.labels.map((l) => ({t: l.t, src: 'sfx/ping-01.wav', v: 0.14}))),
];

export const NoGasSoCuuVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const cam = camera(t);

  return (
    <AbsoluteFill style={{background: '#2A6A8D'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Defs />
        <Backdrop t={t} cam={cam} />
        <g transform={`translate(540 800) scale(${cam.z.toFixed(4)}) translate(${(-cam.x).toFixed(2)} ${(-cam.y).toFixed(2)})`}>
          <Stages t={t} frame={frame} cam={cam} />
        </g>
      </svg>
      <Card1 t={t} frame={frame} />
      <Card2 t={t} frame={frame} />
      <Labels t={t} frame={frame} tl={timeline} />
      <Captions t={t} tl={timeline} />
      <Watermark t={t} tl={timeline} />
      <Outro t={t} tl={timeline} note="Lưu lại và gửi cho người nhà" />
      <Mix tl={timeline} sfx={sfx} />
    </AbsoluteFill>
  );
};
