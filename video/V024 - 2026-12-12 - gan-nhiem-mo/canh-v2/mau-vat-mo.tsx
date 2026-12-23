/* Tờ mẫu bộ vật V024 (composition V024-mau-vat ở entry-full.tsx), mỗi giây một tờ:
   khung 0-29: gan 2D (vat-gan-2d.tsx) khoẻ, mỡ, xơ hoá · khung 30-59: gan 3D thật bốn mức (gan-3d.tsx) · khung 60-89: cận cảnh mô 3D (mo-gan-3d.tsx) mức 0 đến 3.
   Chụp: npx remotion still "<entry-full.tsx>" V024-mau-vat out.png --frame=0|30|45|60|… --gl=angle */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {FONT} from '../../src/common/overlays';
import {CanhBaChieu} from '../../src/dai/ba-chieu';
import {CanhGan, MUC_GAN} from './gan-3d';
import {MoGan3D} from './mo-gan-3d';
import {GanVe} from './vat-gan-2d';

export const idMauVat = 'V024-mau-vat';

const Nhan = ({x, text}: {x: number; text: string}) => (
  <div style={{position: 'absolute', left: x - 200, width: 400, top: 860, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#123b63'}}>{text}</div>
);

export const MauVat = () => {
  const f = useCurrentFrame();
  useFonts();
  if (f < 30)
    return (
      <AbsoluteFill style={{background: '#fbf1e1'}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g transform="translate(400 500)"><GanVe /></g>
          <g transform="translate(960 500)"><GanVe mo={1} /></g>
          <g transform="translate(1520 500)"><GanVe mo={0.8} xo={1} /></g>
        </svg>
        <Nhan x={400} text="Gan khoẻ" />
        <Nhan x={960} text="Gan nhiễm mỡ" />
        <Nhan x={1520} text="Xơ hoá" />
      </AbsoluteFill>
    );
  if (f < 60) {
    const muc = Math.min(4, Math.floor((f - 30) / 6));
    return (
      <AbsoluteFill style={{background: '#fbf1e1'}}>
        <CanhBaChieu>
          <CanhGan t={f / 30} tt={MUC_GAN[muc]} cam={{d: 62, y: 6}} />
        </CanhBaChieu>
        <Nhan x={960} text={muc === 0 ? 'Gan khoẻ' : `Mức ${muc}`} />
      </AbsoluteFill>
    );
  }
  const muc = Math.min(3, Math.floor((f - 60) / 8));
  return (
    <AbsoluteFill style={{background: '#f7e3d3'}}>
      <CanhBaChieu>
        <MoGan3D t={f / 30} tt={MUC_GAN[muc]} cam={{d: 46, a: 0.35, b: 0.85}} />
      </CanhBaChieu>
      <Nhan x={960} text={muc === 0 ? 'Mô gan khoẻ' : `Mô gan mức ${muc}`} />
    </AbsoluteFill>
  );
};
