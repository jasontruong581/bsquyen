import {Composition} from 'remotion';
import {Shot, type ShotProps} from './Shot';

export const Root = () => (
  <Composition id="mh" component={Shot} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{shot: 'nguyen'} as ShotProps} />
);
