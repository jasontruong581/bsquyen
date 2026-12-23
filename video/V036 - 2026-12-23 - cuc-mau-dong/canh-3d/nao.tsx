/* Bộ não thật BodyParts3D (CC BY 4.0, ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt) từ co-mach-nao-day-du.glb (cùng file với V035):
   - NaoLoe: lóe sang bộ não lúc nói "đột quỵ" (s1), nhịp đập gấp, vùng thiếu máu tối lại;
   - LuoiNao: lưới 10 bộ não, 9 bộ sáng đỏ vì "mạch máu bị tắc" (s12).
   Nạp một lần; khung hình bị giữ (delayRender) tới khi nạp xong và R3F đã dựng khung đầu, nên không bao giờ ra khung trống. */
import {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import {T, S, sm, clamp01} from './moc';
import {buildBlob} from './hinh';
import {wet} from './te-bao';

export type Geos = Record<string, THREE.BufferGeometry>;

/** Tâm bộ não trong toạ độ mô hình (cm) */
export const NAO_TAM = new THREE.Vector3(0, 43.8, 1.2);

const bake = (gltf: {scene: THREE.Object3D}, origin: THREE.Vector3, prefix: string): Geos => {
  gltf.scene.updateMatrixWorld(true);
  const out: Geos = {};
  const v = new THREE.Vector3();
  gltf.scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const src = m.geometry;
    const pos = src.getAttribute('position');
    const nor = src.getAttribute('normal');
    const nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
    const p = new Float32Array(pos.count * 3);
    const n = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).sub(origin);
      p.set([v.x, v.y, v.z], i * 3);
      v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
      n.set([v.x, v.y, v.z], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
    const idx = src.getIndex();
    if (idx) g.setIndex(Array.from(idx.array as ArrayLike<number>));
    out[prefix + o.name] = g;
  });
  return out;
};

const loadGlb = (file: string, origin: THREE.Vector3, prefix: string) =>
  new Promise<Geos>((resolve, reject) => new GLTFLoader().load(staticFile(file), (g) => resolve(bake(g, origin, prefix)), undefined, reject));

/** Bộ não (gốc ở tâm não, khoá theo tên nút) và xương bàn tay (gốc ở giữa cổ tay, khoá "tay:" + tên nút) */
let cache: Geos | null = null;
let loading: Promise<Geos> | null = null;
const load = () =>
  (loading ??= Promise.all([
    loadGlb('mo-hinh/co-mach-nao-day-du.glb', NAO_TAM, ''),
    loadGlb('mo-hinh/ban-tay-day-du.glb', new THREE.Vector3(), 'tay:'),
  ]).then(([a, b]) => (cache = {...a, ...b})));
let pending: number | null = null;

/** Trả null cho tới khi nạp xong; trong lúc đó khung hình bị giữ lại */
export const useNao = (): Geos | null => {
  const [geos, setGeos] = useState<Geos | null>(cache);
  useState(() => {
    if (!cache && pending === null) pending = delayRender('Nạp mô hình não .glb', {timeoutInMilliseconds: 180000});
    return 0;
  });
  useEffect(() => {
    let alive = true;
    load().then((m) => {
      if (alive) setGeos(m);
    });
    return () => {
      alive = false;
    };
  }, []);
  return geos;
};

export const useReleaseOnFirstFrame = (ready: boolean) => {
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    if (!ready || pending === null) return;
    advance(performance.now() / 1000);
    const h = pending;
    pending = null;
    requestAnimationFrame(() => continueRender(h));
  }, [advance, ready]);
};

const useNaoMats = () =>
  useMemo(
    () => ({
      brain: wet('#EFA9BA', {roughness: 0.45, emissive: new THREE.Color('#5A1626'), emissiveIntensity: 0.3}),
      stem: wet('#E39AAE', {roughness: 0.45, emissive: new THREE.Color('#4A1020'), emissiveIntensity: 0.25}),
      dark: new THREE.MeshBasicMaterial({color: '#0B1D3F', transparent: true, depthWrite: false}),
      glow: new THREE.MeshBasicMaterial({color: '#FF3B30', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
      clot: wet('#9C0F1E', {roughness: 0.3, emissive: new THREE.Color('#C0152A'), emissiveIntensity: 0.9}),
    }),
    [],
  );
const CEREBELLUM = buildBlob(4.2, 2.0, 3.0, 0.07, 9, 4, 36);

/* ---------- s1: não lóe lên với nhịp đập gấp ---------- */
export const NaoLoe = ({t, geos}: {t: number; geos: Geos}) => {
  const m = useNaoMats();
  const k = clamp01((t - (T.dotQuy - 0.04)) / 0.6);
  // hai nhịp đập gấp trong 0,6 s
  const beat = Math.max(0, Math.sin(k * Math.PI * 4 - 0.4)) ** 2;
  const sc = 1 + 0.06 * beat;
  m.brain.emissive.set('#5A1626').lerp(new THREE.Color('#FF2A2A'), 0.55 * beat);
  m.glow.opacity = 0.22 * beat;
  m.dark.opacity = 0.5 * sm(t, T.dotQuy + 0.1, 0.35);
  return (
    <group rotation={[0.18, 0.62 + 0.25 * k, 0]} scale={sc}>
      <mesh geometry={geos['nao-phai']} material={m.brain} />
      <mesh geometry={geos['nao-trai']} material={m.brain} />
      <mesh geometry={geos['than-nao']} material={m.stem} />
      <mesh geometry={CEREBELLUM} material={m.stem} position={[0, -6.4, -4.6]} />
      <mesh position={[4.4, 1.4, 3.8]} scale={[3.2, 3.0, 3.4]} material={m.dark} renderOrder={5}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
      <mesh position={[4.9, 1.6, 4.4]} scale={0.8 + 0.12 * beat} material={m.clot} renderOrder={6}>
        <sphereGeometry args={[1, 16, 12]} />
      </mesh>
      <mesh scale={8.2} material={m.glow} renderOrder={7}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
    </group>
  );
};

/* ---------- s12: 10 bộ não, 9 bộ sáng "mạch máu bị tắc" ---------- */
export const LUOI_X = 22;
export const LUOI_Y = 16;
/** Lưới 3 cột × 4 hàng: chín bộ ở ba hàng đầu, bộ thứ mười đứng riêng ở hàng cuối, giữa */
export const luoiPos = (i: number) => new THREE.Vector3(i < 9 ? ((i % 3) - 1) * LUOI_X : 0, (1.5 - (i < 9 ? Math.floor(i / 3) : 3)) * LUOI_Y, 0);
/** Thứ tự sáng: bộ 10 (hàng dưới, ngoài cùng bên phải) không sáng */
export const LUOI_SANG = [0, 1, 2, 3, 4, 5, 6, 7, 8];
export const LuoiNao = ({t, geos}: {t: number; geos: Geos}) => {
  const m = useNaoMats();
  const on = useMemo(() => ({red: new THREE.Color('#FF3B30'), base: new THREE.Color('#EFA9BA')}), []);
  const items = Array.from({length: 10}, (_, i) => {
    const p = luoiPos(i);
    const t0 = T.gan + 0.02 + i * 0.105;
    const lit = i < 9 ? sm(t, t0, 0.18) : 0;
    const pop = i < 9 ? Math.sin(Math.PI * clamp01((t - t0) / 0.45)) : 0;
    return {p, lit, pop, i};
  });
  const enter = sm(t, S(12), 0.5);
  return (
    <group>
      {items.map(({p, lit, pop, i}) => {
        const mat = i < 9 ? (lit > 0.01 ? litMat(m, lit, on) : m.brain) : m.brain;
        return (
          <group key={i} position={p} rotation={[0.04, Math.PI / 2, 0]} scale={enter * (1 + 0.1 * pop)}>
            <mesh geometry={geos['nao-phai']} material={mat} />
            <mesh geometry={geos['than-nao']} material={m.stem} />
            <mesh geometry={CEREBELLUM} material={m.stem} position={[0, -6.4, -4.6]} />
            {i < 9 && lit > 0.01 && (
              <mesh position={[-6.4, 2.2, 2.0]} scale={0.95 * lit} material={m.clot} renderOrder={6}>
                <sphereGeometry args={[1, 16, 12]} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};
const litCache = new Map<number, THREE.Material>();
const litMat = (m: ReturnType<typeof useNaoMats>, lit: number, on: {red: THREE.Color; base: THREE.Color}) => {
  const key = Math.round(lit * 20);
  let x = litCache.get(key);
  if (!x) {
    const mm = m.brain.clone();
    mm.color.copy(on.base).lerp(on.red, 0.35 * (key / 20));
    mm.emissive.set('#5A1626').lerp(new THREE.Color('#FF2A20'), 0.5 * (key / 20));
    mm.emissiveIntensity = 0.3 + 0.5 * (key / 20);
    litCache.set(key, mm);
    x = mm;
  }
  return x;
};
