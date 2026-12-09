/* Thử nhập mô hình giải phẫu (BodyParts3D, CC BY 4.0) dạng .glb vào cảnh three.js của Remotion với chất liệu toon + viền đen giống V018. Chỉ là thử nghiệm. */
import {AbsoluteFill, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import {useMemo} from 'react';
import {ToonMesh, shared} from '../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';

export type ShotProps = {shot: 'nguyen' | 'can-canh' | 'cat-doc' | 'dang-nguoi' | 'co-lung' | 'lung-3-4' | 'cat-gan'};

const GLB = staticFile('spike-mo-hinh/cot-song-day-du.glb');

type Part = {name: string; group: string; geometry: THREE.BufferGeometry; matrix: THREE.Matrix4};

const useParts = (): Part[] => {
  const gltf = useLoader(GLTFLoader, GLB);
  return useMemo(() => {
    gltf.scene.updateMatrixWorld(true);
    const out: Part[] = [];
    gltf.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) out.push({name: o.name, group: (o.userData.nhom as string) ?? '', geometry: m.geometry, matrix: m.matrixWorld.clone()});
    });
    return out;
  }, [gltf]);
};

/* màu sRGB: raw() không cần vì canvas linear + ColorManagement tắt trong chat-lieu */
const COL: Record<string, {color: string; opacity?: number; rim?: number; rimColor?: string; outline?: number}> = {
  'xuong-song': {color: '#F3E9D2'},
  'xuong-suon': {color: '#E9DEC4'},
  'xuong-nguc': {color: '#E9DEC4'},
  'xuong-khac': {color: '#E0D5BC'},
  'suon-sun': {color: '#9ED8E8'},
  'dia-dem': {color: '#4FB6E6'},
  'tuy-song': {color: '#FFD23C'},
  co: {color: '#E0707A'},
  'co-hoanh': {color: '#D96A74'},
  da: {color: '#8FD0FF', opacity: 0.16, rim: 1, rimColor: '#9FE0FF', outline: 0},
};

const Spine = ({parts, include, ghost = 1, cutX, ol = 5}: {parts: Part[]; include: (p: Part) => boolean; ghost?: number; cutX?: number; ol?: number}) => (
  <>
    {parts.filter(include).map((p) => {
      const c = COL[p.group] ?? {color: '#ffffff'};
      const o = p.group === 'xuong-song' || p.group === 'dia-dem' || p.group === 'tuy-song' ? 1 : ghost;
      if (cutX !== undefined) return <CutMesh key={p.name} part={p} color={c.color} cutX={cutX} />;
      return (
        <group key={p.name} matrix={p.matrix} matrixAutoUpdate={false}>
          <ToonMesh geometry={p.geometry} color={c.color} opacity={c.opacity ?? o} rim={c.rim ?? 0} rimColor={c.rimColor} outline={c.outline ?? ol} />
        </group>
      );
    })}
  </>
);

/* mặt cắt dọc giữa: cắt bỏ nửa x > cutX, thấy bên trong ống tủy; mặt trong tô màu sẫm */
const CutMesh = ({part, color, cutX}: {part: Part; color: string; cutX: number}) => {
  const mats = useMemo(() => {
    const plane = new THREE.Plane(new THREE.Vector3(1, 0, 0), -cutX);
    const front = new THREE.MeshLambertMaterial({color, clippingPlanes: [plane], side: THREE.FrontSide});
    const back = new THREE.MeshBasicMaterial({color: new THREE.Color(color).multiplyScalar(0.55), clippingPlanes: [plane], side: THREE.BackSide});
    return {front, back};
  }, [color, cutX]);
  return (
    <group matrix={part.matrix} matrixAutoUpdate={false}>
      <mesh geometry={part.geometry} material={mats.front} />
      <mesh geometry={part.geometry} material={mats.back} />
    </group>
  );
};

const Rig = ({eye, target, fov}: {eye: [number, number, number]; target: [number, number, number]; fov: number}) => {
  const {camera, gl} = useThree();
  gl.localClippingEnabled = true;
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...eye);
  cam.fov = fov;
  cam.near = 1;
  cam.far = 1000;
  cam.lookAt(...target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
  return null;
};

const isSpine = (p: Part) => ['xuong-song', 'dia-dem'].includes(p.group);
const isCore = (p: Part) => isSpine(p) || p.group === 'tuy-song';

const Scene = ({shot}: ShotProps) => {
  const parts = useParts();
  shared.uTime.value = 0;
  shared.uLamp.value = 0;
  shared.uFogK.value = 0;
  shared.uLight.value.set(0.55, 0.75, 0.75).normalize();
  const back = (p: Part) => p.group === 'co' && !/rhomboid|levator|serratus|trapezius|ascending|descending|psoas/.test(p.name);
  switch (shot) {
    case 'nguyen':
      return (
        <>
          <Rig eye={[-150, 0, 10]} target={[0, 0, -2]} fov={30} />
          <Spine parts={parts} include={(p) => isCore(p)} />
        </>
      );
    case 'can-canh':
      // vài đốt thắt lưng + đĩa đệm, nhìn chếch 3/4 từ phía sau bên
      return (
        <>
          <Rig eye={[-38, -18, 58]} target={[0, -22, 3]} fov={28} />
          <Spine parts={parts} include={(p) => /^(L[2-5]|sacrum)$|disk_of_(second|third|fourth|fifth)_lumbar/.test(p.name)} />
        </>
      );
    case 'cat-doc':
      return (
        <>
          <Rig eye={[-140, -4, 35]} target={[0, -2, -3]} fov={30} />
          <Spine parts={parts} include={(p) => isCore(p) && true} cutX={0.2} />
        </>
      );
    case 'cat-gan':
      return (
        <>
          <Rig eye={[-58, -10, -22]} target={[0, -10, -3]} fov={28} />
          <Spine parts={parts} include={(p) => isCore(p)} cutX={0.2} />
        </>
      );
    case 'dang-nguoi':
      return (
        <>
          <Rig eye={[-400, -28, 90]} target={[0, -28, 0]} fov={26} />
          <Spine parts={parts} include={(p) => isCore(p) || p.group === 'xuong-suon' || p.group === 'xuong-nguc' || p.group === 'suon-sun' || p.group === 'xuong-khac' || p.group === 'da' || p.group === 'dia-dem'} ghost={0.9} ol={2.5} />
        </>
      );
    case 'co-lung':
      return (
        <>
          <Rig eye={[-20, 8, -210]} target={[0, 8, 0]} fov={26} />
          <Spine parts={parts} include={(p) => isCore(p) || p.group === 'xuong-suon' || p.group === 'xuong-khac' || p.group === 'co'} />
        </>
      );
    default:
      return (
        <>
          <Rig eye={[-100, 10, 110]} target={[0, 6, -2]} fov={30} />
          <Spine parts={parts} include={(p) => isCore(p) || p.group === 'xuong-suon' || p.group === 'xuong-nguc' || p.group === 'suon-sun'} />
        </>
      );
  }
};

export const Shot = ({shot}: ShotProps) => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #1c5aa8 0%, #0d2f66 45%, #04132f 100%)'}}>
    <ThreeCanvas width={1080} height={1920} linear flat dpr={1} camera={{fov: 30, near: 1, far: 1000, position: [90, 0, 0]}} gl={{antialias: true, alpha: true}}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[40, 60, 80]} intensity={1.2} />
      <Scene shot={shot} />
    </ThreeCanvas>
  </AbsoluteFill>
);





