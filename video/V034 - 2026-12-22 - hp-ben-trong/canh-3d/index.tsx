/* V034 "Đây là vi khuẩn HP" (video ngắn dọc, khuôn "bên trong cơ thể", gắn bài vi-khuan-hp-va-ung-thu-da-day):
   mở bằng cận cảnh HP giữa axit, tua lại về mâm cơm chung, bay một mạch theo HP xuống thực quản vào dạ dày, hai bí kíp,
   bám và gây viêm, thẻ hiểu lầm, tin vui (test hơi thở, điều trị), khi nào đi khám, rồi quay về đúng khung mở đầu để lặp tròn.
   Hình 3D vẽ bằng code (canh.tsx, hinh.ts) dựng bằng @remotion/three; lớp chữ của khuôn ngắn ở src/common/khuon-ngan.tsx. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Nen} from './nen';
import {HpBenTrongOverlay} from './lop-phu';
import {T, timeline} from './moc';

export const id = 'hp-ben-trong';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const HpBenTrongVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  THREE.ColorManagement.enabled = true;
  // tua lại: hình hơi bạc màu, tương phản cao
  const rewind = t > T.tua - 0.05 && t < T.mam - 0.6;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: rewind ? 'saturate(0.55) contrast(1.15) brightness(1.05)' : undefined}}>
        <Nen t={t} />
        <AbsoluteFill>
          <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.1, far: 2000, position: [0, 20, 20]}} gl={{antialias: true, alpha: true}}>
            <Scene t={t} />
          </ThreeCanvas>
        </AbsoluteFill>
      </AbsoluteFill>
      <HpBenTrongOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
