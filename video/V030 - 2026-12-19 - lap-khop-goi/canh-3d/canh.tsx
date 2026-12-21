/* Cảnh 3D của V030 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: mở đầu cả khớp gối đã lắp, Bản 1 xương đùi và xương chày, Bản 2 sụn khớp, Bản 3 sụn chêm, Bản 4 dây chằng chéo (xương mờ), Bản 5 dây chằng bên,
   Bản 6 xương bánh chè cùng gân và cơ tứ đầu, Bản 7 màng hoạt dịch và lớp dịch; rồi cả khớp chạy tiếp các cảnh "Bạn có biết", bọt khí, đi khám, tập cơ.
   Thật (BodyParts3D): xương đùi, xương chày, xương mác, xương bánh chè, bốn cơ tứ đầu (đuôi cơ thẳng đùi là gân cơ tứ đầu và gân bánh chè). Vẽ bằng code: sụn khớp (lớp mỏng lấy từ mặt xương thật),
   sụn chêm, bốn dây chằng, màng hoạt dịch, lớp dịch, bọt khí, mặt cắt đầu xương và đầu cơ, mũi tên lực (hình minh hoạ). */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame, type Parts} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {T, S, clamp01, smooth, sm, win} from './moc';
import * as H from './hinh';
import {
  aclAt, allAt, bubbleK, cartAt, cartGlow, femurAt, femurDy, filmAt, flash, ghostAt, hookAt, lclAt, mclAt, meniscusAt, muscleAt, musclePulse, patellaAt, pclAt, rubShake, synAt, tibiaAt,
} from './trang-thai';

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

/* ---------- vật liệu ---------- */
const phys = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.32, envMapIntensity: 0.9, side: THREE.DoubleSide, ...o});

/* mặt phẳng cắt: cụm xương đùi bị cắt ở CUT_TOP (đi theo độ nhấc của cụm), cụm xương chày ở CUT_BOT */
const planeTop = new THREE.Plane(new THREE.Vector3(0, -1, 0), H.CUT_TOP);
const planeBot = new THREE.Plane(new THREE.Vector3(0, 1, 0), -H.CUT_BOT);

const makeMats = () => ({
  boneF: phys('#EADFC9', {roughness: 0.55, clearcoat: 0.2, clippingPlanes: [planeTop]}),
  boneT: phys('#EADFC9', {roughness: 0.55, clearcoat: 0.2, clippingPlanes: [planeBot]}),
  fibula: phys('#DCCFB5', {roughness: 0.55, clearcoat: 0.2, clippingPlanes: [planeBot]}),
  patella: phys('#F2E4CB', {roughness: 0.5, clearcoat: 0.3}),
  capBone: phys('#F7EDD6', {roughness: 0.6, clearcoat: 0.1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1}),
  capMuscle: phys('#F08C86', {roughness: 0.55, clearcoat: 0.1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1}),
  muscle: phys('#FFFFFF', {roughness: 0.5, clearcoat: 0.45, vertexColors: true, clippingPlanes: [planeTop]}),
  cartF: phys('#BFEFFF', {roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.12, transparent: true, opacity: 0.92}),
  cartT: phys('#BFEFFF', {roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.12, transparent: true, opacity: 0.92}),
  meniscus: phys('#F5B66A', {roughness: 0.35, clearcoat: 0.6}),
  acl: phys('#FFC24D', {roughness: 0.28, clearcoat: 0.8}),
  pcl: phys('#EE6FA6', {roughness: 0.28, clearcoat: 0.8}),
  mcl: phys('#4FD3A0', {roughness: 0.3, clearcoat: 0.7}),
  lcl: phys('#5DA8FF', {roughness: 0.28, clearcoat: 0.8}),
  syn: phys('#FFE6A0', {roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.3, depthWrite: false}),
  film: phys('#8FE6FF', {roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.04, transparent: true, opacity: 0.5, depthWrite: false, emissive: new THREE.Color('#6FD9FF'), emissiveIntensity: 0.15}),
  bubble: phys('#EAFBFF', {roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.8, depthWrite: false, emissive: new THREE.Color('#BDEBFF'), emissiveIntensity: 0.3}),
  arrow: phys('#FFB02E', {roughness: 0.3, clearcoat: 0.6, emissive: new THREE.Color('#FF8A1F'), emissiveIntensity: 0.25}),
});
type Mats = ReturnType<typeof makeMats>;

const setOpacity = (mat: THREE.Material, opacity: number, base = 1) => {
  const tr = base < 1 || opacity < 0.995;
  if (mat.transparent !== tr) {
    mat.transparent = tr;
    mat.needsUpdate = true;
  }
  mat.opacity = opacity * base;
  mat.depthWrite = !tr;
};
const glow = (mat: THREE.MeshPhysicalMaterial, g: number, color = '#FFFFFF', gain = 0.5) => {
  mat.emissive.set(color);
  mat.emissiveIntensity = gain * g;
};

/** Bộ phận hiện dần: phóng nhẹ từ 0,6 tới 1 quanh điểm pivot, mờ vào */
const Pop = ({k, pivot, children}: {k: number; pivot: H.V3; children: React.ReactNode}) => {
  if (k < 0.005) return null;
  const s = 0.6 + 0.4 * smooth(clamp01(k));
  return (
    <group position={pivot} scale={[s, s, s]}>
      <group position={[-pivot[0], -pivot[1], -pivot[2]]}>{children}</group>
    </group>
  );
};

/* ---------- hình dựng sẵn ---------- */
/** Màu cơ theo độ cao: đỏ ở thân cơ, chuyển sang màu ngà (gân) ở phần đuôi gần xương bánh chè */
const tintMuscle = (g: THREE.BufferGeometry, tendonY: number, muscleY: number) => {
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const col = new Float32Array(pos.count * 3);
  const red = new THREE.Color('#D9605F');
  const tendon = new THREE.Color('#F3EAD6');
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const u = smooth(clamp01((pos.getY(i) - tendonY) / (muscleY - tendonY)));
    c.copy(tendon).lerp(red, u);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
};

const makeGeos = (parts: Parts) => {
  tintMuscle(parts['co-thang-dui'], 6.5, 10.5);
  tintMuscle(parts['co-rong-ngoai'], 1.2, 4.5);
  tintMuscle(parts['co-rong-trong'], 1.2, 4.5);
  tintMuscle(parts['co-rong-giua'], 1.2, 4.5);
  const {plateau, femurBottom} = H.makeHeightFns(parts['xuong-chay'], parts['xuong-dui']);
  const capTop = (g: THREE.BufferGeometry) => H.buildCapY(g, H.CUT_TOP - 0.02);
  const capBot = (g: THREE.BufferGeometry) => H.buildCapY(g, H.CUT_BOT + 0.02);
  return {
    capFemur: capTop(parts['xuong-dui']),
    arrowAt: ((): [number, number] => {
      const g = capTop(parts['xuong-dui']);
      if (!g) return [-2.5, 0];
      g.computeBoundingBox();
      const b = g.boundingBox!;
      return [(b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2];
    })(),
    capRect: capTop(parts['co-thang-dui']),
    capVL: capTop(parts['co-rong-ngoai']),
    capVM: capTop(parts['co-rong-trong']),
    capVI: capTop(parts['co-rong-giua']),
    capTibia: capBot(parts['xuong-chay']),
    capFibula: capBot(parts['xuong-mac']),
    cartF: H.shellFrom(parts['xuong-dui'], H.femurCartilageTest, 0.13),
    cartT: H.shellFrom(parts['xuong-chay'], H.tibiaCartilageTest, 0.13),
    filmF: H.shellFrom(parts['xuong-dui'], H.femurCartilageTest, 0.2),
    filmT: H.shellFrom(parts['xuong-chay'], H.tibiaCartilageTest, 0.2),
    menTrong: H.buildMeniscus('trong', plateau, femurBottom),
    menNgoai: H.buildMeniscus('ngoai', plateau, femurBottom),
    acl: H.tube(H.curve(H.ACL), 0.27, 40, 12),
    pcl: H.tube(H.curve(H.PCL), 0.3, 40, 12),
    mcl: H.flatBand(H.MCL, 0.1, 0.85),
    lcl: H.tube(H.curve(H.LCL), 0.16, 30, 10),
    syn: H.buildSynovium(),
  };
};
type Geos = ReturnType<typeof makeGeos>;

/* ---------- mũi tên lực (hình minh hoạ): ấn từ trên xuống đầu xương đùi ---------- */
const ForceArrow = ({t, mats, at}: {t: number; mats: Mats; at: [number, number]}) => {
  const k = win(t, T.force - 0.3, T.design - 0.4, 0.4);
  if (k < 0.01) return null;
  const grow = 1 + 1.5 * sm(t, T.step, 2.4);
  const pulse = 1 + 0.06 * Math.sin((t - T.step) * 7);
  const L = 2.4 * grow * pulse;
  const r = 0.7;
  const tip = H.CUT_TOP + 0.4;
  setOpacity(mats.arrow, k);
  return (
    <group position={[at[0], tip, at[1]]}>
      <mesh material={mats.arrow} position={[0, 1.4 + L / 2, 0]} renderOrder={20}>
        <cylinderGeometry args={[r * 0.55, r * 0.55, L, 20]} />
      </mesh>
      <mesh material={mats.arrow} position={[0, 0.7, 0]} rotation={[Math.PI, 0, 0]} renderOrder={20}>
        <coneGeometry args={[r * 1.15, 1.4, 24]} />
      </mesh>
    </group>
  );
};

/* ---------- bọt khí trong dịch khớp (vẽ to hơn thật) ---------- */
const Bubbles = ({t, mats, dy}: {t: number; mats: Mats; dy: number}) => {
  const k = bubbleK(t);
  if (k < 0.01) return null;
  return (
    <group>
      {H.BUBBLES.map((b, i) => {
        const born = smooth(clamp01((k * 1.4 - b.at * 0.7) / 0.35));
        if (born < 0.01) return null;
        const drift = 0.16 * Math.sin(t * 1.7 + b.ph);
        const shift = smooth(clamp01((t - T.pockets - 0.5 - b.at * 0.8) / 1.4)); // vài túi khí dịch chuyển sang chỗ khác
        return (
          <mesh key={i} material={mats.bubble} position={[b.x + 0.6 * shift * (i % 2 ? 1 : -1) + drift, b.y + 0.18 + dy * 0.5, b.z + 0.1 * shift]} scale={born * (1 + 0.08 * Math.sin(t * 5 + b.ph))} renderOrder={12}>
            <sphereGeometry args={[b.r, 18, 14]} />
          </mesh>
        );
      })}
    </group>
  );
};

/* ---------- cụm xương đùi: xương đùi, sụn trên xương đùi, xương bánh chè và các cơ tứ đầu ---------- */
const Cap = ({g, mat}: {g: THREE.BufferGeometry | null; mat: THREE.Material}) => (g ? <mesh geometry={g} material={mat} renderOrder={2} frustumCulled={false} /> : null);

const Joint = ({t, parts, geos, mats}: {t: number; parts: Parts; geos: Geos; mats: Mats}) => {
  const ghost = ghostAt(t);
  const fk = femurAt(t);
  const tk = tibiaAt(t);
  const ck = cartAt(t);
  const mk = meniscusAt(t);
  const dy = femurDy(t);
  const shake = rubShake(t);
  planeTop.constant = H.CUT_TOP + dy;
  const boneO = 1 - 0.74 * ghost;
  setOpacity(mats.boneF, fk * boneO);
  setOpacity(mats.boneT, tk * boneO);
  setOpacity(mats.fibula, tk * boneO);
  setOpacity(mats.capBone, Math.min(fk, tk) * boneO);
  setOpacity(mats.capMuscle, muscleAt(t));
  setOpacity(mats.muscle, muscleAt(t));
  setOpacity(mats.patella, patellaAt(t) * (1 - 0.5 * ghost));
  const cg = cartGlow(t);
  setOpacity(mats.cartF, ck * (1 - 0.55 * ghost));
  setOpacity(mats.cartT, ck * (1 - 0.55 * ghost));
  glow(mats.cartF, flash(t, T.cart) * 0.8 + cg * (0.7 + 0.3 * Math.sin(t * 5)), '#9FF0FF', 0.7);
  glow(mats.cartT, flash(t, T.cart) * 0.8 + cg * (0.7 + 0.3 * Math.sin(t * 5)), '#9FF0FF', 0.7);
  setOpacity(mats.meniscus, mk);
  glow(mats.meniscus, flash(t, T.menisc) + 0.6 * flash(t, T.cshape), '#FFE2B8', 0.5);
  const ak = aclAt(t);
  const pk = pclAt(t);
  setOpacity(mats.acl, ak);
  setOpacity(mats.pcl, pk);
  glow(mats.acl, flash(t, T.acl) + 0.5 * flash(t, T.cross), '#FFE9B0', 0.55);
  glow(mats.pcl, flash(t, T.acl + 0.3) + 0.5 * flash(t, T.cross), '#FFD0E4', 0.55);
  const mkk = mclAt(t);
  const lk = lclAt(t);
  setOpacity(mats.mcl, mkk);
  setOpacity(mats.lcl, lk);
  glow(mats.mcl, flash(t, T.inside), '#C8FFE8', 0.55);
  glow(mats.lcl, flash(t, T.outside), '#D0E6FF', 0.55);
  glow(mats.patella, flash(t, T.patella), '#FFEBD0', 0.5);
  glow(mats.muscle, 0.6 * flash(t, T.quadTendon) + 0.6 * flash(t, T.pTendon) + 0.5 * musclePulse(t), '#FFB8A8', 0.5);
  glow(mats.boneF, flash(t, T.femur), '#FFF6E0', 0.45);
  glow(mats.boneT, flash(t, T.tibia), '#FFF6E0', 0.45);
  const sk = synAt(t);
  const fk2 = filmAt(t);
  setOpacity(mats.syn, sk, 0.3);
  setOpacity(mats.film, fk2, 0.5);
  mats.film.emissiveIntensity = 0.15 + 0.12 * Math.sin(t * 3);
  const pm = patellaAt(t);
  const mu = muscleAt(t);
  const mp = 1 + 0.035 * musclePulse(t);
  return (
    <>
      {/* cụm xương chày (đứng yên) */}
      {tk > 0.005 && (
        <Pop k={tk} pivot={[0, -3, 0]}>
          <mesh geometry={parts['xuong-chay']} material={mats.boneT} renderOrder={1} frustumCulled={false} />
          <mesh geometry={parts['xuong-mac']} material={mats.fibula} renderOrder={1} frustumCulled={false} />
          <Cap g={geos.capTibia} mat={mats.capBone} />
          <Cap g={geos.capFibula} mat={mats.capBone} />
          {ck > 0.01 && <mesh geometry={geos.cartT} material={mats.cartT} renderOrder={3} frustumCulled={false} />}
        </Pop>
      )}
      {/* sụn chêm (nằm trên mâm chày) */}
      {mk > 0.01 && (
        <Pop k={mk} pivot={[0, 0, 0]}>
          <mesh geometry={geos.menTrong} material={mats.meniscus} renderOrder={4} frustumCulled={false} />
          <mesh geometry={geos.menNgoai} material={mats.meniscus} renderOrder={4} frustumCulled={false} />
        </Pop>
      )}
      {/* dây chằng chéo */}
      {ak > 0.01 && (
        <Pop k={ak} pivot={[0, 1, 0]}>
          <mesh geometry={geos.acl} material={mats.acl} renderOrder={6} frustumCulled={false} />
        </Pop>
      )}
      {pk > 0.01 && (
        <Pop k={pk} pivot={[0, 1, -1]}>
          <mesh geometry={geos.pcl} material={mats.pcl} renderOrder={6} frustumCulled={false} />
        </Pop>
      )}
      {/* dây chằng bên */}
      {mkk > 0.01 && (
        <Pop k={mkk} pivot={[4, 0, 0]}>
          <mesh geometry={geos.mcl} material={mats.mcl} renderOrder={6} frustumCulled={false} />
        </Pop>
      )}
      {lk > 0.01 && (
        <Pop k={lk} pivot={[-4, 0, -1]}>
          <mesh geometry={geos.lcl} material={mats.lcl} renderOrder={6} frustumCulled={false} />
        </Pop>
      )}
      {/* cụm xương đùi (nhấc lên khi cần, rung nhẹ lúc hai đầu xương cọ nhau) */}
      <group position={[shake, dy, 0]}>
        {fk > 0.005 && (
          <Pop k={fk} pivot={[0, 3, 0]}>
            <mesh geometry={parts['xuong-dui']} material={mats.boneF} renderOrder={1} frustumCulled={false} />
            <Cap g={geos.capFemur} mat={mats.capBone} />
            {ck > 0.01 && <mesh geometry={geos.cartF} material={mats.cartF} renderOrder={3} frustumCulled={false} />}
            {fk2 > 0.01 && <mesh geometry={geos.filmF} material={mats.film} renderOrder={9} frustumCulled={false} />}
          </Pop>
        )}
        {pm > 0.01 && (
          <Pop k={pm} pivot={[-0.8, 1.5, 3]}>
            <mesh geometry={parts['banh-che']} material={mats.patella} renderOrder={2} frustumCulled={false} />
          </Pop>
        )}
        {mu > 0.01 && (
          <Pop k={mu} pivot={[0, 3, 3]}>
            <group scale={[mp, 1, mp]}>
              <mesh geometry={parts['co-thang-dui']} material={mats.muscle} renderOrder={2} frustumCulled={false} />
              <mesh geometry={parts['co-rong-ngoai']} material={mats.muscle} renderOrder={2} frustumCulled={false} />
              <mesh geometry={parts['co-rong-trong']} material={mats.muscle} renderOrder={2} frustumCulled={false} />
              <mesh geometry={parts['co-rong-giua']} material={mats.muscle} renderOrder={2} frustumCulled={false} />
              <Cap g={geos.capRect} mat={mats.capMuscle} />
              <Cap g={geos.capVL} mat={mats.capMuscle} />
              <Cap g={geos.capVM} mat={mats.capMuscle} />
              <Cap g={geos.capVI} mat={mats.capMuscle} />
            </group>
          </Pop>
        )}
      </group>
      {/* lớp dịch trên mâm chày */}
      {fk2 > 0.01 && <mesh geometry={geos.filmT} material={mats.film} renderOrder={9} frustumCulled={false} />}
      {/* màng hoạt dịch bao quanh khe khớp */}
      {sk > 0.01 && <mesh geometry={geos.syn} material={mats.syn} renderOrder={10} frustumCulled={false} />}
      <Bubbles t={t} mats={mats} dy={dy} />
      <ForceArrow t={t} mats={mats} at={geos.arrowAt} />
    </>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  const geos = useMemo(() => (parts ? makeGeos(parts) : null), [parts]);
  if (!parts || !geos) return null;
  return <SceneBody t={t} parts={parts} mats={mats} geos={geos} />;
};

const SceneBody = ({t, parts, mats, geos}: {t: number; parts: Parts; mats: Mats; geos: Geos}) => {
  const {camera} = useThree();
  useReleaseOnFirstFrame();
  configureCamera(camera as THREE.PerspectiveCamera, t);
  return (
    <>
      <Env />
      <Lights t={t} />
      <Joint t={t} parts={parts} geos={geos} mats={mats} />
    </>
  );
};

export const _unused = [hookAt, allAt, S];
