/* Nhân vật xuyên suốt của V016: "Hồng-hồng", một hồng cầu nhỏ (thân tròn dẹt có lõm giữa, hai tay nhỏ). Màu đỏ khi giàu oxy, xanh dương khi nghèo oxy,
   nên chính nhân vật cho thấy quy ước màu của dòng máu. Không có cảnh bệnh nên nhân vật vui suốt video. */
import * as THREE from 'three';
import {ToonMesh} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import {C, P0, mixHex, raw} from './mau';
import {Face, GEO, type Mood} from './chung';

export const Cell = ({t, p, s = 1, mood = 'vui', oxy = 1, squash = 1, tilt = 0}: {t: number; p: THREE.Vector3 | [number, number, number]; s?: number; mood?: Mood; oxy?: number; squash?: number; tilt?: number}) => {
  if (s < 0.01) return null;
  const pos = Array.isArray(p) ? p : [p.x, p.y, p.z];
  const q = Math.round(oxy * 6) / 6;
  const body = raw(mixHex(P0.cellBlue, P0.cellRed, q));
  const dimple = raw(mixHex(mixHex(P0.cellBlue, P0.cellRed, q), '#000000', 0.18));
  const rim = raw(mixHex(P0.blueRim, P0.cellRim, q));
  const wob = 1 + 0.03 * Math.sin(t * 6);
  const wave = 0.25 * Math.sin(t * 5);
  return (
    <group position={[pos[0], pos[1], pos[2]]} rotation={[0, 0, tilt]} scale={[(s * wob) / squash, (s * squash) / wob, s * wob]}>
      <ToonMesh geometry={GEO.sphere} color={body} rimColor={rim} scale={[0.95, 0.9, 0.6]} outline={4} castShadow />
      <ToonMesh geometry={GEO.sphere} color={dimple} rimColor={rim} position={[0, 0, 0.5]} scale={[0.62, 0.58, 0.16]} outline={0} />
      {[-1, 1].map((sd) => (
        <ToonMesh key={sd} geometry={GEO.sphere} color={body} rimColor={rim} position={[sd * 1.0, -0.15 + (sd > 0 ? wave : -wave * 0.5), 0.1]} scale={[0.2, 0.2, 0.2]} outline={3} />
      ))}
      {[-0.38, 0.38].map((x) => (
        <ToonMesh key={x} geometry={GEO.sphere} color={body} rimColor={rim} position={[x, -0.9, 0.05]} scale={[0.25, 0.14, 0.22]} outline={3} />
      ))}
      <Face t={t} mood={mood} z={0.66} scale={0.95} />
    </group>
  );
};
