/* Cảnh 3D của V036 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Mỗi lúc chỉ dựng một thế giới (moc.ts: CUTS): bàn tay, não, lòng mạch (vết đứt / sai chỗ / mảng bám / mảnh vỡ), ghế máy bay, cẳng chân, tim,
   sơ đồ cơ thể, lưới não, người đi bộ, nền hồng cầu. Vật liệu bóng ướt và ánh sáng môi trường RoomEnvironment; không dùng hậu kỳ để render ổn định. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {configureCamera, distAt, cameraAt} from './may-quay';
import {theGioiAt, machAt} from './moc';
import {useMats} from './te-bao';
import {MachWorld} from './mach';
import {TayWorld} from './tay';
import {NaoLoe, LuoiNao, useNao, useReleaseOnFirstFrame, type Geos} from './nao';
import {TimWorld} from './tim';
import {ThanWorld} from './than';
import {ChanWorld, DiBoWorld, MayBayWorld, TroiWorld} from './nguoi';

const Env = () => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => {
    scene.environment = env;
    scene.environmentIntensity = 0.45;
    return () => {
      scene.environment = null;
    };
  }, [scene, env]);
  return null;
};

const camBasis = new THREE.PerspectiveCamera();
/** Ba đèn đi theo máy quay (sáng chính từ trên trái, đèn phụ lạnh từ dưới phải, đèn điểm sát máy), cường độ theo khoảng cách */
const Lights = ({t}: {t: number}) => {
  const c = cameraAt(t);
  configureCamera(camBasis, t);
  const m = camBasis.matrixWorld;
  const right = new THREE.Vector3().setFromMatrixColumn(m, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(m, 1);
  const fwd = new THREE.Vector3().setFromMatrixColumn(m, 2).negate();
  const d = Math.max(3, distAt(t));
  const at = (r: number, u: number, f: number) => c.eye.clone().addScaledVector(right, r * d).addScaledVector(up, u * d).addScaledVector(fwd, f * d);
  const k = Math.min(1.6, 0.5 + d / 12);
  return (
    <>
      <hemisphereLight args={['#FFC9D2', '#241030', 0.85]} />
      <directionalLight position={at(-1.2, 1.6, 0.4)} intensity={2.0} color="#FFF1E4" />
      <directionalLight position={at(1.4, -0.4, 2.5)} intensity={0.9} color="#7FB8FF" />
      <pointLight position={at(0.2, 0.3, -0.1)} intensity={Math.min(95, 1.0 * k * d * d)} distance={0} decay={2} color="#FFE4D8" />
    </>
  );
};

const World = ({t, geos}: {t: number; geos: Geos}) => {
  const mats = useMats();
  const w = theGioiAt(t);
  return (
    <>
      <Env />
      <Lights t={t} />
      {w === 'tay' && <TayWorld t={t} geos={geos} />}
      {w === 'nao-loe' && <NaoLoe t={t} geos={geos} />}
      {w === 'mach' && <MachWorld t={t} kind={machAt(t)} mats={mats} />}
      {w === 'nguoi-may-bay' && <MayBayWorld t={t} mats={mats} />}
      {w === 'chan' && <ChanWorld t={t} mats={mats} />}
      {w === 'tim' && <TimWorld t={t} mats={mats} />}
      {w === 'than' && <ThanWorld t={t} geos={geos} />}
      {w === 'luoi-nao' && <LuoiNao t={t} geos={geos} />}
      {w === 'di-bo' && <DiBoWorld t={t} mats={mats} />}
      {w === 'canh-bao' && <TroiWorld t={t} mats={mats} />}
    </>
  );
};

export const Scene = ({t}: {t: number}) => {
  const {camera} = useThree();
  const geos = useNao();
  useReleaseOnFirstFrame(geos !== null);
  configureCamera(camera as THREE.PerspectiveCamera, t);
  return geos ? <World t={t} geos={geos} /> : null;
};
