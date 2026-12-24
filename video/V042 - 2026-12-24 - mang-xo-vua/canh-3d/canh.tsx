/* Cảnh 3D của V042 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Hai thế giới (moc.ts: CUTS): lát cắt động mạch (gioi-mach.tsx) và giá ống nghiệm (gioi-xet.tsx). Vật liệu bóng ướt, ánh sáng môi trường, đèn đi theo máy quay. */
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {DenTheoCamera, useMoiTruong} from '../../src/common/giai-phau';
import {datMayQuay, distAt} from './may-quay';
import {theGioiAt} from './moc';
import {MachWorld} from './gioi-mach';
import {XetWorld} from './gioi-xet';

export const Scene = ({t}: {t: number}) => {
  const {camera, scene} = useThree();
  const c = datMayQuay(camera as THREE.PerspectiveCamera, t);
  useMoiTruong(0.3);
  scene.background = new THREE.Color('#3A1220');
  const w = theGioiAt(t);
  return (
    <>
      <DenTheoCamera cam={c} d={distAt(t)} />
      {w === 'mach' && <MachWorld t={t} />}
      {w === 'xet' && <XetWorld t={t} />}
    </>
  );
};
