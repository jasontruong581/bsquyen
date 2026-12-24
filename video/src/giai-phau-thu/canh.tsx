/* Cảnh 3D thử "giải phẫu" theo thời gian (hàm thuần của t, giây): trong lòng mạch có hồng cầu chảy (0–5 s), rút ra khỏi mạch
   (5–9 s), toàn cảnh cây mạch bám trên dạ dày (9–13 s), vòng sang mặt cắt nhiều lớp của thành dạ dày (13–18 s).
   Nền, hạt trong huyết tương, vật liệu thân gốc trong suốt và môi trường dùng thẳng từ bộ dựng (common/giai-phau). */
import {useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {HongCauChay, LopKinh, NenMo, OngTrongSuot, useMoiTruong} from '../common/giai-phau';
import {mayQuay, taiSan} from './tai-san';

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const NEN = '#2A0D16';

const phys = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.3, envMapIntensity: 0.9, ...o});

export const Canh = ({t, kinh}: {t: number; kinh: boolean}) => {
  const {camera, scene} = useThree();
  useMoiTruong(0.4);
  const a = taiSan();
  const cam = mayQuay();

  const mats = useMemo(
    () => ({
      vo: phys({vertexColors: true, clearcoat: 0.25}),
      trong: phys({vertexColors: true, side: THREE.BackSide, roughness: 0.35, clearcoat: 0.7}),
      matCat: phys({vertexColors: true, side: THREE.DoubleSide, roughness: 0.6, clearcoat: 0.15}),
      mach: phys({vertexColors: true, side: THREE.DoubleSide, roughness: 0.38, clearcoat: 0.6}),
    }),
    [],
  );

  // máy quay, sương mù
  const c = cam.cameraAt(t);
  const pc = camera as THREE.PerspectiveCamera;
  const trongMach = 1 - smooth(5, 7, t);
  pc.position.copy(c.eye);
  pc.quaternion.copy(c.quat);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(c.quat);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quat);
  pc.position.addScaledVector(right, 0.05 * Math.sin(1.3 * t) * trongMach).addScaledVector(up, 0.04 * Math.sin(1.9 * t + 1) * trongMach);
  pc.fov = c.fov;
  pc.near = 0.05;
  pc.far = 600;
  pc.updateProjectionMatrix();
  pc.updateMatrixWorld(true);
  const xa = smooth(5, 10, t);
  const nen = new THREE.Color(NEN);
  scene.background = nen;
  const fog = (scene.fog as THREE.Fog | null) ?? (scene.fog = new THREE.Fog(NEN, 1, 2));
  fog.color.copy(nen);
  fog.near = 2.5 + (150 - 2.5) * xa;
  fog.far = 20 + (420 - 20) * xa;

  // thân gốc: đặc khi máy quay ở trong, trong suốt dần khi chui ra để thấy hồng cầu bên trong
  const ra = smooth(5, 7, t);
  const duc = 1 - 0.8 * ra;
  const vien = 1 - 0.2 * ra;

  return (
    <>
      <NenMo t={t} xa={60 + 60 * xa} so={110} hat={140}hatGiong="thu" />
      <directionalLight position={[-60, 90, 120]} intensity={2.4} color="#FFF3E2" />
      <directionalLight position={[100, -10, 60]} intensity={0.8} color="#9CC8FF" />
      <directionalLight position={[40, 70, -130]} intensity={1.6} color="#FFB9A8" />
      <pointLight position={pc.position} intensity={1.5 * trongMach} decay={2} color="#FFD9C8" />

      <mesh geometry={a.ngoai.geometry} material={mats.vo} />
      <mesh geometry={a.trong.geometry} material={mats.trong} />
      <mesh geometry={a.matCat} material={mats.matCat} />
      <mesh geometry={a.phanCon} material={mats.mach} />
      <mesh geometry={a.hinhTinhMach} material={mats.mach} />
      <OngTrongSuot geometry={a.than.ong.geometry} vertexColors duc={duc} vien={vien} roughness={0.5} />
      <HongCauChay dong={a.dong} t={t} />
      {kinh && <LopKinh tieuCu={cam.tieuCu(t)} khauDo={9} />}
    </>
  );
};
