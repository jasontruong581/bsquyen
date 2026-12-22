/* Nền 2D sau canvas 3D: bếp ấm có đốm sáng mờ khi ở mâm cơm; đỏ rượu sẫm có vân mờ khi ở trong cơ thể. */
import {AbsoluteFill} from 'remotion';
import {zoneAt} from './may-quay';

const BOKEH = Array.from({length: 14}, (_, i) => ({x: (i * 173) % 1080, y: (i * 311) % 1300, r: 60 + ((i * 37) % 90), c: i % 3 === 0 ? '255,214,150' : i % 3 === 1 ? '255,180,120' : '255,240,210'}));

export const Nen = ({t}: {t: number}) => {
  if (zoneAt(t) === 'mam') {
    return (
      <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 35%, #6B4428 0%, #3B2414 55%, #1E120A 100%)'}}>
        {BOKEH.map((b, i) => (
          <div key={i} style={{position: 'absolute', left: b.x - b.r, top: b.y - b.r + Math.sin(t * 0.5 + i) * 10, width: b.r * 2, height: b.r * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(${b.c},0.35), rgba(${b.c},0) 70%)`}} />
        ))}
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{background: 'radial-gradient(110% 70% at 50% 40%, #5A1424 0%, #3A0E18 55%, #1C050B 100%)'}} />;
};
