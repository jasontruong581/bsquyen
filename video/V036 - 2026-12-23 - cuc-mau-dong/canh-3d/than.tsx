/* Sơ đồ cơ thể (s11): não ở trên, tim ở giữa, hai lá phổi hai bên (vẽ bằng code, hình minh hoạ; não là mô hình thật), ống khí quản và hai động mạch cảnh.
   Mảnh cục máu đi lần lượt ba đường: tới phổi ("phổi"), tới động mạch vành của tim ("động mạch tim"), tới não ("não").
   Đường nào tới lượt thì sáng lên, mảnh cục máu chạy dọc đường rồi mắc lại, vùng phía sau tối đi. Mọi vị trí là hàm thuần của t. */
import {useMemo} from 'react';
import * as THREE from 'three';
import {GEO, wet} from './te-bao';
import {Tim} from './tim';
import {buildBlob} from './hinh';
import {T, sm, win} from './moc';
import type {Geos} from './nao';

export const NAO_Y = 26;
const curve = (pts: number[][]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
export const DUONG = {
  phoi: curve([[-1.4, -0.5, 2.9], [-1.0, 3.0, 2.4], [-0.6, 5.0, 1.8], [-2.5, 6.2, 0.4], [-6.0, 5.2, -1.0], [-10.0, 2.6, -1.5]]),
  tim: curve([[0.3, 5.6, 0.5], [0.8, 3.3, 1.6], [0.5, 1.2, 2.6], [1.1, -1.6, 3.0], [2.4, -4.2, 1.8]]),
  nao: curve([[0.3, 5.8, 0.2], [0.4, 9.0, -0.3], [0.9, 14.0, -0.2], [1.3, 19.0, 0.4], [2.2, NAO_Y - 5.6, 1.8]]),
};
/** Giờ bắt đầu chạy và thời lượng của từng đường */
export const CHAY = {
  phoi: [T.phoi - 0.25, 1.35],
  tim: [T.dong11 - 0.25, 1.35],
  nao: [T.nao - 0.25, 1.2],
} as const;
type Duong = keyof typeof DUONG;
const DS: Duong[] = ['phoi', 'tim', 'nao'];
/** Vị trí mảnh cục máu trên đường theo thời gian (nằm yên ở cuối đường sau khi tới) */
export const manhAt = (d: Duong, t: number, out = new THREE.Vector3()) => DUONG[d].getPointAt(sm(t, CHAY[d][0], CHAY[d][1]), out);

const TUBES = {
  phoi: new THREE.TubeGeometry(DUONG.phoi, 60, 0.26, 8, false),
  tim: new THREE.TubeGeometry(DUONG.tim, 40, 0.26, 8, false),
  nao: new THREE.TubeGeometry(DUONG.nao, 60, 0.26, 8, false),
  carotidA: new THREE.TubeGeometry(curve([[0.65, 9.4, -0.3], [0.9, 14.0, -0.2], [1.3, 19.4, 0.4]]), 30, 0.55, 10, false),
  carotidB: new THREE.TubeGeometry(curve([[1.6, 9.1, -0.9], [2.0, 14.0, -0.6], [2.2, 19.6, 0.6]]), 30, 0.5, 10, false),
  trachea: new THREE.TubeGeometry(curve([[0, 15.5, -2.4], [0, 8.6, -2.6]]), 8, 0.9, 12, false),
  bronchiR: new THREE.TubeGeometry(curve([[0, 8.6, -2.6], [-2.2, 6.6, -2.6], [-6.0, 3.4, -2.2]]), 16, 0.55, 10, false),
  bronchiL: new THREE.TubeGeometry(curve([[0, 8.6, -2.6], [2.2, 6.6, -2.6], [6.0, 3.4, -2.2]]), 16, 0.55, 10, false),
  lungR: buildBlob(4.6, 10.6, 4.2, 0.1, 2.2, 11, 36),
  lungR2: buildBlob(4.0, 5.2, 3.6, 0.1, 2.6, 12, 30),
  lungL: buildBlob(4.2, 10.2, 4.2, 0.1, 2.2, 13, 36),
  lungL2: buildBlob(3.7, 5.0, 3.5, 0.1, 2.6, 14, 30),
};

const useMatsBody = () =>
  useMemo(
    () => ({
      lung: wet('#F6BCC8', {roughness: 0.5, clearcoat: 0.5, transparent: true, opacity: 0.72, depthWrite: false, emissive: new THREE.Color('#7A3A48'), emissiveIntensity: 0.35}),
      airway: wet('#F3EEE8', {roughness: 0.4, emissive: new THREE.Color('#8C857E'), emissiveIntensity: 0.4}),
      carotid: wet('#E03A44', {roughness: 0.35, emissive: new THREE.Color('#8A1018'), emissiveIntensity: 0.55}),
      dark: DS.map(() => new THREE.MeshBasicMaterial({color: '#0B1D3F', transparent: true, depthWrite: false})),
      ring: DS.map(() => new THREE.MeshBasicMaterial({color: '#FF3B30', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide})),
      brain: wet('#EFA9BA', {roughness: 0.45, emissive: new THREE.Color('#5A1626'), emissiveIntensity: 0.3}),
      stem: wet('#E39AAE', {roughness: 0.45, emissive: new THREE.Color('#4A1020'), emissiveIntensity: 0.25}),
      clot: wet('#B31224', {roughness: 0.3, emissive: new THREE.Color('#D0192E'), emissiveIntensity: 0.9}),
      glow: new THREE.MeshBasicMaterial({color: '#FF5A3C', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
      path: DS.map(() => new THREE.MeshStandardMaterial({color: '#7C86B8', roughness: 0.5, emissive: new THREE.Color('#2B3260'), emissiveIntensity: 0.5, transparent: true, opacity: 0.85})),
    }),
    [],
  );

const INFARCT: Record<Duong, {p: [number, number, number]; s: [number, number, number]; lodge: THREE.Vector3}> = {
  phoi: {p: [-10.4, -1.6, -1.0], s: [3.4, 4.6, 3.0], lodge: DUONG.phoi.getPointAt(1)},
  tim: {p: [2.9, -3.6, 1.0], s: [2.2, 2.6, 2.0], lodge: DUONG.tim.getPointAt(1)},
  nao: {p: [3.4, NAO_Y - 2.6, 1.6], s: [2.6, 2.6, 2.2], lodge: DUONG.nao.getPointAt(1)},
};

export const ThanWorld = ({t, geos}: {t: number; geos: Geos}) => {
  const m = useMatsBody();
  const GE = TUBES;
  const enter = sm(t, T.phoi - 0.5, 0.5);
  const p = new THREE.Vector3();
  const lit = DS.map((d) => sm(t, CHAY[d][0] - 0.15, 0.4) * (1 - 0.0));
  const orange = useMemo(() => new THREE.Color('#FFB04A'), []);
  const grey = useMemo(() => new THREE.Color('#7C86B8'), []);
  DS.forEach((d, i) => {
    m.path[i].color.copy(grey).lerp(orange, lit[i]);
    m.path[i].emissive.set('#2B3260').lerp(new THREE.Color('#FF8A1E'), lit[i]);
    m.path[i].emissiveIntensity = 0.5 + 0.7 * lit[i];
  });
  const pulse = 1 + 0.15 * Math.sin(t * 9);
  return (
    <group scale={enter}>
      <mesh geometry={GE.lungR} material={m.lung} position={[-10.4, 1.4, -1.6]} renderOrder={2} />
      <mesh geometry={GE.lungR2} material={m.lung} position={[-10.0, -4.8, -1.4]} renderOrder={2} />
      <mesh geometry={GE.lungL} material={m.lung} position={[10.2, 1.4, -1.6]} renderOrder={2} />
      <mesh geometry={GE.lungL2} material={m.lung} position={[9.8, -4.6, -1.4]} renderOrder={2} />
      <mesh geometry={GE.trachea} material={m.airway} />
      <mesh geometry={GE.bronchiR} material={m.airway} />
      <mesh geometry={GE.bronchiL} material={m.airway} />
      <mesh geometry={GE.carotidA} material={m.carotid} />
      <mesh geometry={GE.carotidB} material={m.carotid} />
      <Tim t={t} />
      <group position={[0, NAO_Y, 0]} scale={0.98}>
        <mesh geometry={geos['nao-phai']} material={m.brain} />
        <mesh geometry={geos['nao-trai']} material={m.brain} />
        <mesh geometry={geos['than-nao']} material={m.stem} />
      </group>
      {DS.map((d, i) => (
        <mesh key={d} geometry={GE[d]} material={m.path[i]} renderOrder={3} />
      ))}
      {DS.map((d, i) => {
        const [t0, dur] = CHAY[d];
        const arrived = sm(t, t0 + dur, 0.5);
        const inf = INFARCT[d];
        m.dark[i].opacity = 0.5 * arrived;
        m.ring[i].opacity = Math.max(0, Math.min(1, arrived * (0.5 + 0.5 * Math.sin(t * 8))));
        const on = t > t0 - 0.05;
        manhAt(d, t, p);
        const traveling = on && t < t0 + dur;
        const size = d === 'nao' ? 0.55 : 0.62;
        return (
          <group key={d}>
            {on && (
              <group position={p.clone()}>
                <mesh geometry={GEO.sphere} material={m.clot} scale={size * pulse} renderOrder={6} />
                <mesh geometry={GEO.sphere} material={m.glow} scale={size * 2.1 * pulse * (0.5 + 0.5 * (traveling ? 1 : win(t, t0 + dur, t0 + dur + 3, 0.3)))} renderOrder={7} />
              </group>
            )}
            {arrived > 0.01 && (
              <>
                <mesh geometry={GEO.sphere} position={inf.p} scale={[inf.s[0] * arrived, inf.s[1] * arrived, inf.s[2] * arrived]} material={m.dark[i]} renderOrder={5} />
                <mesh position={inf.lodge} scale={1.3 * arrived * pulse} material={m.ring[i]} renderOrder={8}>
                  <torusGeometry args={[1, 0.08, 8, 32]} />
                </mesh>
              </>
            )}
          </group>
        );
      })}
    </group>
  );
};
