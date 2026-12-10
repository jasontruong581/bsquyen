/* Entry riêng (không nằm trong src/Root.tsx) để chụp khung thử của bộ khung 16:9, xem vi-du.tsx */
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../timeline';
import {KHUNG} from '../khung-hinh.mjs';
import {durationInFrames, id, ViDuDai} from './vi-du';

registerRoot(() => <Composition id={id} component={ViDuDai} durationInFrames={durationInFrames} fps={FPS} {...KHUNG.ngang} />);
