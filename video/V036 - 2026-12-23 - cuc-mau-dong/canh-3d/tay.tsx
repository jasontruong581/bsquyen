/* Bàn tay cách điệu có một vết đứt nhỏ ở ngón trỏ (s1, s2, s15): da, bốn ngón, ngón cái, cổ tay; giọt máu đọng ở vết đứt rồi cầm lại,
   quầng sáng "người hùng" quanh vết lúc nói về cục máu đông. Đơn vị cm, ngón tay hướng +Y, lòng bàn tay hướng +Z (về phía máy quay). */
import {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {S, T, sm, win} from './moc';
import {wet} from './te-bao';

const SKIN = '#F2B79F';
const FINGERS = [
  {x: 2.75, y: 4.1, len: 7.0, ang: -0.06, r: 0.86},
  {x: 0.95, y: 4.3, len: 7.7, ang: -0.01, r: 0.88},
  {x: -0.85, y: 4.2, len: 7.1, ang: 0.04, r: 0.86},
  {x: -2.6, y: 3.8, len: 5.7, ang: 0.12, r: 0.8},
];
/** Vết đứt ở ngón trỏ: toạ độ gốc ngón (trục Y dọc ngón) */
export const CUT_LOCAL = new THREE.Vector3(0, 3.9, 0.86);
/** Vị trí vết đứt trong toạ độ thế giới (đủ chính xác cho máy quay và nhãn) */
export const CUT_WORLD = new THREE.Vector3(FINGERS[0].x - Math.sin(FINGERS[0].ang) * 3.9, FINGERS[0].y + Math.cos(FINGERS[0].ang) * 3.9, 0.9);

const cutCurve = (r: number) => {
  const pts: THREE.Vector3[] = [];
  for (let k = -8; k <= 8; k++) {
    const ph = (k / 8) * 0.66;
    pts.push(new THREE.Vector3(r * Math.sin(ph), CUT_LOCAL.y + 0.07 * Math.sin(ph * 3) + ph * 0.12, r * Math.cos(ph) + 0.004));
  }
  return new THREE.CatmullRomCurve3(pts);
};

/** Mức sáng "người hùng" quanh vết: lúc nhắc "cục máu đông" ở s1 và lúc "người hùng" ở s15 */
export const heroAt = (t: number) => Math.max(win(t, T.cuc1 - 0.1, T.cuc1 + 2.9, 0.5), win(t, S(15) + 0.05, T.sai15 + 0.5, 0.55));

export const TayWorld = ({t}: {t: number}) => {
  const g = useMemo(
    () => ({
      palm: new RoundedBoxGeometry(8.1, 8.6, 2.5, 6, 1.1),
      cap: FINGERS.map((f) => new THREE.CapsuleGeometry(f.r, f.len - 2 * f.r, 8, 16)),
      thumb: new THREE.CapsuleGeometry(1.0, 3.9, 8, 16),
      wrist: new THREE.CylinderGeometry(3.3, 3.6, 22, 24, 1),
      cut: new THREE.TubeGeometry(cutCurve(0.86), 24, 0.05, 6, false),
      star: new THREE.OctahedronGeometry(1, 0),
      ring: new THREE.TorusGeometry(1, 0.05, 8, 40),
    }),
    [],
  );
  const m = useMemo(
    () => ({
      skin: wet(SKIN, {roughness: 0.55, clearcoat: 0.3, clearcoatRoughness: 0.4, sheen: 0.9, sheenColor: new THREE.Color('#FFD6C8'), emissive: new THREE.Color('#5A2A22'), emissiveIntensity: 0.35}),
      cut: new THREE.MeshStandardMaterial({color: '#8B1426', roughness: 0.4, emissive: new THREE.Color('#5A0A14'), emissiveIntensity: 0.6}),
      blood: wet('#B3101F', {roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04, emissive: new THREE.Color('#7A0A14'), emissiveIntensity: 0.55}),
      glow: new THREE.MeshBasicMaterial({color: '#FF7A3A', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
      star: new THREE.MeshBasicMaterial({color: '#FFE08A', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
    }),
    [],
  );
  // giọt máu: lớn dần từ 0,4 s, ngừng và nén lại thành vảy khi "máu tự cầm"
  const grow = sm(t, 0.4, 1.5);
  const stop = sm(t, T.cam - 0.1, 1.2);
  const rb = (0.06 + 0.17 * grow) * (1 - 0.62 * stop);
  const dark = sm(t, T.cam + 0.1, 1.4);
  m.blood.color.set('#B3101F').lerp(new THREE.Color('#5A0A14'), dark);
  m.cut.color.set('#9A1428').lerp(new THREE.Color('#7A1626'), dark);
  // mô tả cú "đứt" lúc đầu video: vết hiện rõ sau 0,25 s để khung đầu và khung cuối (vết đã đóng vảy) gần giống nhau
  const hero = heroAt(t);
  const pulse = 1 + 0.12 * Math.sin(t * 6);
  m.glow.opacity = 0.42 * hero;
  m.star.opacity = hero;
  return (
    <group position={[0, 0, 0]} rotation={[0, 0, 0]}>
      <mesh geometry={g.wrist} material={m.skin} position={[0, -15, -0.3]} />
      <mesh geometry={g.palm} material={m.skin} />
      {FINGERS.map((f, i) => (
        <group key={i} position={[f.x, f.y, 0]} rotation={[0, 0, f.ang]}>
          <mesh geometry={g.cap[i]} material={m.skin} position={[0, f.len / 2, 0]} />
          {i === 0 && (
            <>
              <mesh geometry={g.cut} material={m.cut} renderOrder={3} />
              <mesh position={[0, CUT_LOCAL.y + 0.02, CUT_LOCAL.z + rb * 0.38]} scale={[rb * 1.15, rb * 0.95, rb * 0.62]} material={m.blood} renderOrder={4}>
                <sphereGeometry args={[1, 24, 16]} />
              </mesh>
              <mesh position={[0.28, CUT_LOCAL.y - 0.14 - 0.12 * grow, CUT_LOCAL.z - 0.02 + 0.03]} scale={[0.07 * grow * (1 - stop), 0.08 * grow * (1 - stop), 0.045]} material={m.blood} renderOrder={4}>
                <sphereGeometry args={[1, 12, 8]} />
              </mesh>
            </>
          )}
        </group>
      ))}
      <mesh geometry={g.thumb} material={m.skin} position={[4.5, -1.8, 0.2]} rotation={[0, 0, -0.95]} />
      {hero > 0.01 && (
        <group position={[CUT_WORLD.x, CUT_WORLD.y, CUT_WORLD.z + 0.35]}>
          <mesh material={m.glow} scale={0.55 * pulse * hero} renderOrder={8}>
            <sphereGeometry args={[1, 20, 14]} />
          </mesh>
          <mesh geometry={g.ring} material={m.glow} scale={0.95 * pulse} rotation={[0, 0, 0]} renderOrder={8} />
          {Array.from({length: 7}, (_, i) => {
            const a = (i / 7) * Math.PI * 2 + t * 0.9;
            const rr = 1.35 + 0.15 * Math.sin(t * 3 + i);
            const tw = 0.5 + 0.5 * Math.sin(t * 7 + i * 2);
            return <mesh key={i} geometry={g.star} material={m.star} position={[Math.cos(a) * rr, Math.sin(a) * rr, 0.1]} scale={[0.1 * tw, 0.2 * tw, 0.04]} rotation={[0, 0, a]} renderOrder={9} />;
          })}
        </group>
      )}
    </group>
  );
};
