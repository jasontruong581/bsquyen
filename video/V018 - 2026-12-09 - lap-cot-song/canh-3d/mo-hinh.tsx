/* Nạp mô hình giải phẫu BodyParts3D (cot-song-day-du.glb, CC BY 4.0, ghi công ở public/mo-hinh/GHI-CONG.txt và NGUON.md) một lần, dùng chung cho mọi khung hình.
   Chờ nạp xong bằng delayRender/continueRender nên khung nào cũng đủ hình; vật liệu bóng mềm (MeshPhysicalMaterial + ánh sáng môi trường) không có viền. */
import {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import {ELEMS, poseAll, poseMatrix, type Elem, type PoseState} from './tu-the';

export type Part = {name: string; group: string; geometry: THREE.BufferGeometry; matrix: THREE.Matrix4};

let cache: Part[] | null = null;
let loading: Promise<Part[]> | null = null;

const loadParts = (): Promise<Part[]> => {
  if (!loading) {
    loading = new Promise<Part[]>((resolve, reject) => {
      new GLTFLoader().load(
        staticFile('mo-hinh/cot-song-day-du.glb'),
        (gltf) => {
          gltf.scene.updateMatrixWorld(true);
          const out: Part[] = [];
          gltf.scene.traverse((o) => {
            const m = o as THREE.Mesh;
            if (m.isMesh) out.push({name: o.name, group: (o.userData.nhom as string) ?? '', geometry: m.geometry, matrix: m.matrixWorld.clone()});
          });
          cache = out;
          resolve(out);
        },
        undefined,
        reject,
      );
    });
  }
  return loading;
};

/* Giữ khung hình tới khi (1) nạp xong .glb và (2) R3F đã dựng được khung đầu có mô hình: nhả ở khung 3D đầu tiên sau khi cảnh có mô hình (useReleaseOnFirstFrame),
   không nhả ngay lúc nạp xong, nếu không ảnh chụp có thể rơi vào lúc cảnh còn trống. */
let pending: number | null = null;

/** Trả null cho tới khi nạp xong; trong lúc đó khung hình bị giữ lại (delayRender), không bao giờ render ra khung trống */
export const useParts = (): Part[] | null => {
  const [parts, setParts] = useState<Part[] | null>(cache);
  useState(() => {
    if (!cache && pending === null) pending = delayRender('Nạp mô hình giải phẫu .glb', {timeoutInMilliseconds: 120000});
    return 0;
  });
  useEffect(() => {
    let alive = true;
    loadParts().then((p) => {
      if (alive) setParts(p);
    });
    return () => {
      alive = false;
    };
  }, []);
  return parts;
};

/** Gọi trong cảnh đã có mô hình: ép R3F dựng ngay một khung (advance) rồi mới nhả delayRender, nên ảnh chụp luôn có mô hình */
export const useReleaseOnFirstFrame = () => {
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    if (pending === null) return;
    advance(performance.now() / 1000);
    const h = pending;
    pending = null;
    requestAnimationFrame(() => continueRender(h));
  }, [advance]);
};

/* ---------- vật liệu ---------- */
const phys = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.32, envMapIntensity: 0.9, ...o});

export const IVORY = '#F1E6CE';
export const TINT = {C: '#9FD3FF', T: '#F7E2A8', L: '#FFB98A', S: '#C9B2F5'} as const;

export const makeMats = () => ({
  bone: {C: phys(IVORY), T: phys(IVORY), L: phys(IVORY), S: phys(IVORY)},
  disc: phys('#37C3B5', {roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2}),
  rib: phys('#E9DCC0'),
  cart: phys('#9ED8E8', {roughness: 0.35}),
  other: phys('#E4D8BF'),
  muscle: phys('#C4545C', {roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.4, sheen: 0.4, sheenColor: new THREE.Color('#FF9AA0')}),
  skin: new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {uColor: {value: new THREE.Color('#8FD0FF')}, uBase: {value: 0.05}, uRim: {value: 0.55}, uK: {value: 1}},
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uColor; uniform float uBase; uniform float uRim; uniform float uK; varying vec3 vN; varying vec3 vV;
      void main(){ float f = pow(1.0-abs(dot(normalize(vN),normalize(vV))), 2.3); float a = (uBase + uRim*f)*uK; gl_FragColor = vec4(uColor*(0.75+0.5*f), a); }`,
  }),
});
export type Mats = ReturnType<typeof makeMats>;

const cA = new THREE.Color();
const cB = new THREE.Color();
const mixColor = (out: THREE.Color, a: string, b: string, k: number) => out.copy(cA.set(a)).lerp(cB.set(b), k);

/** Mức tô màu theo vùng (tint = 1: màu từng vùng, 0: màu ngà); opacity: độ đục xương (1 = đặc) */
export const setBoneLook = (m: Mats, tint: number, opacity = 1, extra?: [string, number]) => {
  (['C', 'T', 'L', 'S'] as const).forEach((r) => {
    const mat = m.bone[r];
    mixColor(mat.color, IVORY, TINT[r], tint);
    if (extra) mat.color.lerp(cB.set(extra[0]), extra[1]);
    setOpacity(mat, opacity);
  });
};

export const setOpacity = (mat: THREE.Material, opacity: number) => {
  const tr = opacity < 0.995;
  if (mat.transparent !== tr) {
    mat.transparent = tr;
    mat.needsUpdate = true;
  }
  mat.opacity = opacity;
  mat.depthWrite = !tr;
};

/* ---------- chồng xương ---------- */
export type ElemLook = {show: boolean; k: number; dy: number; glow?: number; glowColor?: string; scaleY?: number};

const tmp = new THREE.Matrix4();
const dropM = new THREE.Matrix4();

/** Vẽ 24 đốt, 23 đĩa và xương cùng theo tư thế; look(e) quyết định hiện/ẩn, rơi vào, phát sáng của từng mảnh */
export const Spine = ({parts, mats, state, look}: {parts: Part[]; mats: Mats; state: PoseState; look: (e: Elem) => ElemLook}) => {
  const byName = useMemo(() => new Map(parts.map((p) => [p.name, p])), [parts]);
  const poses = poseAll(state);
  return (
    <>
      {ELEMS.map((e, i) => {
        const l = look(e);
        if (!l.show) return null;
        const part = byName.get(e.node ?? e.cloneOf ?? '');
        if (!part) return null;
        const m = new THREE.Matrix4();
        // ma trận gốc của mô hình; đĩa T12-L1 nhân bản từ đĩa T11-T12 và dịch tới tâm của nó
        const base = part.matrix.clone();
        if (e.node === null && e.cloneOf) {
          const src = ELEMS.find((x) => x.node === e.cloneOf)!;
          base.premultiply(tmp.makeTranslation(e.nat.x - src.nat.x, e.nat.y - src.nat.y, e.nat.z - src.nat.z));
        }
        poseMatrix(e, poses[i], m).multiply(base);
        if (l.dy !== 0) m.premultiply(dropM.makeTranslation(0, l.dy, 0));
        const mat = e.kind === 'd' ? mats.disc : mats.bone[e.region === 'S' ? 'S' : e.region];
        const sy = l.scaleY ?? 1;
        return (
          <group key={e.key} matrix={m} matrixAutoUpdate={false}>
            <mesh geometry={part.geometry} material={mat} scale={[1, sy, 1]} />
            {l.glow ? <mesh geometry={part.geometry} scale={[1.04, 1.04 * sy, 1.04]}>
              <meshBasicMaterial color={l.glowColor ?? '#FFD23C'} transparent opacity={0.28 * l.glow} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh> : null}
          </group>
        );
      })}
    </>
  );
};

/* ---------- bộ phận phụ (tư thế tự nhiên) ---------- */
const COL_BACK = /iliocostalis|longissimus_thoracis|spinalis|semispinalis_thoracis|semispinalis_cervicis|interspinalis|longissimus_cervicis/;

export const Extras = ({parts, mats, ribs, muscles, skin, cartilage}: {parts: Part[]; mats: Mats; ribs: number; muscles: number; skin: number; cartilage?: boolean}) => {
  const rib = useMemo(() => parts.filter((p) => p.group === 'xuong-suon' || p.group === 'xuong-nguc'), [parts]);
  const cart = useMemo(() => parts.filter((p) => p.group === 'suon-sun'), [parts]);
  const mus = useMemo(() => parts.filter((p) => p.group === 'co' && COL_BACK.test(p.name)), [parts]);
  const body = useMemo(() => parts.filter((p) => p.group === 'da'), [parts]);
  const hip = useMemo(() => parts.filter((p) => /hip_bone/.test(p.name)), [parts]);
  setOpacity(mats.rib, ribs);
  setOpacity(mats.cart, ribs);
  setOpacity(mats.muscle, muscles);
  mats.skin.uniforms.uK.value = skin;
  return (
    <>
      {ribs > 0.01 && rib.map((p) => (
        <group key={p.name} matrix={p.matrix} matrixAutoUpdate={false}>
          <mesh geometry={p.geometry} material={mats.rib} />
        </group>
      ))}
      {ribs > 0.01 && cartilage !== false && cart.map((p) => (
        <group key={p.name} matrix={p.matrix} matrixAutoUpdate={false}>
          <mesh geometry={p.geometry} material={mats.cart} />
        </group>
      ))}
      {ribs > 0.01 && hip.map((p) => (
        <group key={p.name} matrix={p.matrix} matrixAutoUpdate={false}>
          <mesh geometry={p.geometry} material={mats.other} />
        </group>
      ))}
      {muscles > 0.01 && mus.map((p) => (
        <group key={p.name} matrix={p.matrix} matrixAutoUpdate={false}>
          <mesh geometry={p.geometry} material={mats.muscle} />
        </group>
      ))}
      {skin > 0.01 && body.map((p) => (
        <group key={p.name} matrix={p.matrix} matrixAutoUpdate={false} renderOrder={20}>
          <mesh geometry={p.geometry} material={mats.skin} renderOrder={20} />
        </group>
      ))}
    </>
  );
};
