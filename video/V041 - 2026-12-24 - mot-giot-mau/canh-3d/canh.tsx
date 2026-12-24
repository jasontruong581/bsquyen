/* Cảnh 3D của V041 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Mỗi lúc chỉ dựng một thế giới (moc.ts: CUTS): giọt máu, lòng mạch, tủy xương, vết rách thành mạch, so cỡ, huyết tương, ống nghiệm ly tâm,
   phòng xét nghiệm, ghép giọt máu. Vật liệu bóng ướt, ánh sáng môi trường RoomEnvironment, đèn đi theo máy quay; không dùng hậu kỳ để render ổn định. */
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {DenTheoCamera, useMoiTruong} from '../../src/common/giai-phau';
import {datMayQuay, distAt} from './may-quay';
import {theGioiAt} from './moc';
import {MachWorld} from './gioi-mach';
import {KhacWorld} from './gioi-khac';

const World = ({t}: {t: number}) => {
  const w = theGioiAt(t);
  return (
    <>
      {w === 'mach' && <MachWorld t={t} />}
      <KhacWorld t={t} w={w} />
    </>
  );
};

export const Scene = ({t}: {t: number}) => {
  const {camera, scene} = useThree();
  const c = datMayQuay(camera as THREE.PerspectiveCamera, t);
  useMoiTruong(0.3);
  scene.background = new THREE.Color('#3A1220');
  return (
    <>
      <DenTheoCamera cam={c} d={distAt(t)} />
      <World t={t} />
    </>
  );
};
