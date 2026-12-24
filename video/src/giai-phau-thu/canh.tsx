/* Cảnh 3D thử "giải phẫu" theo thời gian (hàm thuần của t, giây): trong lòng mạch có hồng cầu chảy (0–5 s), rút ra khỏi mạch
   (5–9 s), toàn cảnh cây mạch bám trên dạ dày (9–13 s), vòng sang mặt cắt nhiều lớp của thành dạ dày (13–18 s). */
import {useLayoutEffect, useMemo, useRef} from 'react';
import {useFrame, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {HongCauChay, LopKinh, taoNgauNhien} from '../common/giai-phau';
import {mayQuay, taiSan} from './tai-san';

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const NEN = '#2A0D16';

/* Môi trường phản chiếu: gán thẳng trong thân render (không dùng useEffect) để khung đầu tiên đã có, nếu không khung 0 tối và mất lớp sương phản chiếu */
const useMoiTruong = () => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  scene.environment = env;
  scene.environmentIntensity = 0.4;
};

const phys = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.3, envMapIntensity: 0.9, ...o});

/* Hạt nhỏ trôi chậm trong khoảng không: tế bào, bọt, protein lơ lửng. Cho nền có chi tiết và có chiều sâu khi lấy nét */
const SO_HAT = 280;
const HOP = {x: 150, y: 90, z: 150, z0: -50};
const Hat = ({t}: {t: number}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const tRef = useRef(t);
  tRef.current = t;
  const du = useMemo(() => {
    const r = taoNgauNhien('hat');
    return Array.from({length: SO_HAT}, () => ({x: r(), y: r(), z: r(), vx: (r() - 0.5) * 1.2, vy: 0.5 + r() * 1.4, vz: (r() - 0.5) * 1.2, k: 0.1 + r() * r() * 0.55}));
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#F3C2B8', roughness: 0.5, emissive: new THREE.Color('#7A3A3A'), emissiveIntensity: 0.5}), []);
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const apply = () => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const wrap = (v: number) => ((v % 1) + 1) % 1;
    du.forEach((h, i) => {
      o.position.set((wrap(h.x + (h.vx * tRef.current) / HOP.x) - 0.5) * HOP.x, (wrap(h.y + (h.vy * tRef.current) / HOP.y) - 0.5) * HOP.y, HOP.z0 + wrap(h.z + (h.vz * tRef.current) / HOP.z) * HOP.z);
      o.scale.setScalar(h.k);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(apply);
  useFrame(apply);
  return <instancedMesh ref={ref} args={[geo, mat, SO_HAT]} frustumCulled={false} />;
};

export const Canh = ({t, kinh}: {t: number; kinh: boolean}) => {
  const {camera, scene} = useThree();
  useMoiTruong();
  const a = taiSan();
  const cam = mayQuay();

  const mats = useMemo(
    () => ({
      vo: phys({vertexColors: true, clearcoat: 0.25}),
      trong: phys({vertexColors: true, side: THREE.BackSide, roughness: 0.35, clearcoat: 0.7}),
      matCat: phys({vertexColors: true, side: THREE.DoubleSide, roughness: 0.6, clearcoat: 0.15}),
      mach: phys({vertexColors: true, side: THREE.DoubleSide, roughness: 0.38, clearcoat: 0.6}),
      thanSau: phys({vertexColors: true, side: THREE.BackSide, transparent: true}),
      thanTruoc: phys({vertexColors: true, side: THREE.FrontSide, transparent: true}),
    }),
    [],
  );

  // máy quay, nền, sương mù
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

  // thân gốc: trong suốt dần khi máy quay chui ra để thấy hồng cầu bên trong
  const dongDuc = 1 - 0.45 * smooth(5, 7, t);
  for (const m of [mats.thanSau, mats.thanTruoc]) {
    // 	ransparent luôn bật: đổi cờ này giữa chừng không biên dịch lại shader (define OPAQUE), độ trong suốt sẽ bị bỏ qua
    m.opacity = dongDuc;
    m.depthWrite = dongDuc >= 0.999;
  }

  return (
    <>
      <directionalLight position={[-60, 90, 120]} intensity={2.4} color="#FFF3E2" />
      <directionalLight position={[100, -10, 60]} intensity={0.8} color="#9CC8FF" />
      <directionalLight position={[40, 70, -130]} intensity={1.6} color="#FFB9A8" />
      <pointLight position={pc.position} intensity={1.5 * trongMach} decay={2} color="#FFD9C8" />

      <mesh geometry={a.ngoai.geometry} material={mats.vo} />
      <mesh geometry={a.trong.geometry} material={mats.trong} />
      <mesh geometry={a.matCat} material={mats.matCat} />
      <mesh geometry={a.phanCon} material={mats.mach} />
      <mesh geometry={a.hinhTinhMach} material={mats.mach} />
      <mesh geometry={a.than.ong.geometry} material={mats.thanSau} renderOrder={1} />
      <mesh geometry={a.than.ong.geometry} material={mats.thanTruoc} renderOrder={2} />
      <HongCauChay dong={a.dong} t={t} />
      <Hat t={t} />
      {kinh && <LopKinh tieuCu={cam.tieuCu(t)} khauDo={9} />}
    </>
  );
};
