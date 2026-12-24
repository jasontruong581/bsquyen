/* Môi trường phản chiếu, ba đèn đi theo máy quay, và máy quay nhiều đoạn (mỗi thế giới 3D một đường quay Hermite).
   Môi trường gán thẳng trong thân render (không dùng useEffect) để khung đầu đã có, nếu không khung 0 tối. */
import {useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {makeCamera, type Cam, type CamKey} from '../camera-hermite';

export const useMoiTruong = (cuong = 0.45) => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  scene.environment = env;
  scene.environmentIntensity = cuong;
};

/** Đèn chính ấm từ trên trái, đèn phụ lạnh từ dưới phải, đèn điểm sát máy quay; cường độ theo khoảng cách `d` tới tiêu điểm */
export const DenTheoCamera = ({cam, d, anhSangNen = 0.5, mauTren = '#FFC9D2', mauDuoi = '#241030', chinh = 1.5, dauMay = 0.5}: {cam: Cam; d: number; anhSangNen?: number; mauTren?: string; mauDuoi?: string; chinh?: number; dauMay?: number}) => {
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quat);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quat);
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quat);
  const D = Math.max(3, d);
  const at = (r: number, u: number, f: number) => cam.eye.clone().addScaledVector(right, r * D).addScaledVector(up, u * D).addScaledVector(fwd, f * D);
  const k = Math.min(1.6, 0.5 + D / 12);
  return (
    <>
      <hemisphereLight args={[mauTren, mauDuoi, anhSangNen]} />
      <directionalLight position={at(-1.2, 1.6, 0.4)} intensity={chinh} color="#FFF1E4" />
      <directionalLight position={at(1.4, -0.4, 2.5)} intensity={0.9} color="#7FB8FF" />
      <pointLight position={at(0.2, 0.3, -0.1)} intensity={Math.min(95, dauMay * k * D * D)} distance={0} decay={2} color="#FFE4D8" />
    </>
  );
};

export type DoanMayQuay = {from: number; keys: CamKey[]};

const mem = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Ghép nhiều đoạn máy quay (mỗi đoạn một thế giới); `from` của đoạn sau là chỗ cắt cảnh. Trả về cameraAt, project (cho nhãn 2D), distAt (cho đèn) */
export const taoMayQuayDoan = (doan: DoanMayQuay[], fov = 34, lift = 0.26) => {
  for (const s of doan) for (let i = 1; i < s.keys.length; i++) if (s.keys[i][0] < s.keys[i - 1][0] + 0.05) s.keys[i][0] = s.keys[i - 1][0] + 0.05;
  const cams = doan.map((s) => makeCamera(s.keys, fov, lift));
  const pick = (t: number) => {
    let k = 0;
    doan.forEach((s, i) => {
      if (t >= s.from) k = i;
    });
    return k;
  };
  const distAt = (t: number) => {
    const keys = doan[pick(t)].keys;
    if (t <= keys[0][0]) return keys[0][3];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return keys[i - 1][3] + (keys[i][3] - keys[i - 1][3]) * mem(keys[i - 1][0], keys[i][0], t);
    return keys[keys.length - 1][3];
  };
  return {
    cameraAt: (t: number) => cams[pick(t)].cameraAt(t),
    project: (t: number, p: THREE.Vector3) => cams[pick(t)].project(t, p),
    distAt,
    /** Đặt camera three.js theo t */
    dat: (camera: THREE.PerspectiveCamera, t: number, near = 0.05, far = 2000) => {
      const c = cams[pick(t)].cameraAt(t);
      camera.position.copy(c.eye);
      camera.quaternion.copy(c.quat);
      camera.near = near;
      camera.far = far;
      if (camera.fov !== c.fov) camera.fov = c.fov;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      return c;
    },
  };
};

/** Danh sách mốc (thời điểm, mắt, điểm nhìn) trong toạ độ thế giới → mốc [t, phương vị, góc nâng, khoảng cách, x, y, z] của makeCamera,
    đã gỡ nhảy góc 360 độ để phương vị không quay vòng ngược */
export const khoaTuMat = (m: {t: number; mat: THREE.Vector3; nhin: THREE.Vector3}[]): CamKey[] => {
  const keys: CamKey[] = m.map(({t, mat, nhin}) => {
    const v = mat.clone().sub(nhin);
    const d = Math.max(1e-3, v.length());
    return [t, THREE.MathUtils.radToDeg(Math.atan2(v.x, v.z)), THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(v.y / d, -1, 1))), d, nhin.x, nhin.y, nhin.z];
  });
  for (let i = 1; i < keys.length; i++) {
    while (keys[i][1] - keys[i - 1][1] > 180) keys[i][1] -= 360;
    while (keys[i][1] - keys[i - 1][1] < -180) keys[i][1] += 360;
  }
  return keys;
};