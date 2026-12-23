/* Cảnh 3D của V040 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: câu hỏi mở đầu trên cơ quan thật (dạ dày BodyParts3D), rồi máy quay bay vào lát cắt thành dạ dày (hình minh hoạ vẽ bằng mã lệnh) kể "Bản 1 đến Bản 6":
   ba lớp cơ, tuyến axit, lớp nhầy kèm bicarbonat, mối nối kín, lớp lót thay mới, prostaglandin; rồi HP và thuốc giảm đau kháng viêm làm yếu lá chắn, vết loét,
   ra lại cơ quan cho phần đi khám, và quay vào lát cắt để tóm tắt. Thật (BodyParts3D): dạ dày, thực quản, tá tràng. Vẽ bằng code: toàn bộ lát cắt, hạt axit, vi khuẩn, viên thuốc. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame, type Parts} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {organVisible, slabVisible} from './trang-thai';
import {makeMats, type Mats} from './vat-lieu';
import {Organ} from './co-quan';
import {Slab} from './lat-cat';

const Env = () => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => {
    gl.localClippingEnabled = true;
    scene.environment = env;
    scene.environmentIntensity = 0.55;
    return () => {
      scene.environment = null;
    };
  }, [gl, scene, env]);
  return null;
};

const camBasis = new THREE.PerspectiveCamera();
const Lights = ({t}: {t: number}) => {
  const c = cameraAt(t);
  configureCamera(camBasis, t);
  const m = camBasis.matrixWorld;
  const right = new THREE.Vector3().setFromMatrixColumn(m, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(m, 1);
  const toCam = c.eye.clone().sub(c.target).normalize();
  const k = Math.max(0.02, c.d / 15);
  const at = (r: number, u: number, f: number) => c.target.clone().addScaledVector(right, r * k).addScaledVector(up, u * k).addScaledVector(toCam, f * k);
  return (
    <>
      <directionalLight position={at(-5, 7, 10)} intensity={1.7} color="#FFF3E2" />
      <directionalLight position={at(7, -1, 6)} intensity={0.8} color="#9CC8FF" />
      <directionalLight position={at(2, 4, -10)} intensity={1.5} color="#8FD0FF" />
    </>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  if (!parts) return null;
  return <SceneBody t={t} parts={parts} mats={mats} />;
};

const SceneBody = ({t, parts, mats}: {t: number; parts: Parts; mats: Mats}) => {
  const {camera} = useThree();
  useReleaseOnFirstFrame();
  configureCamera(camera as THREE.PerspectiveCamera, t);
  return (
    <>
      <Env />
      <Lights t={t} />
      {organVisible(t) && <Organ t={t} parts={parts} m={mats} />}
      {slabVisible(t) && <Slab t={t} m={mats} />}
    </>
  );
};
