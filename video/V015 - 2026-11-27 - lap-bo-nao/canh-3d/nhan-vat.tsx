/* Nhân vật xuyên suốt của V015: "Nô-nô", một tế bào thần kinh nhỏ màu vàng (thân tròn, vài sợi nhánh, một cái đuôi sợi trục), đi cùng mô hình.
   Ban đêm Nô-nô đội mũ ngủ; cảnh phóng to Nô-nô là một trong các tế bào trong mạng. Không nhân vật nào cười khi nói về bệnh vì video này không có cảnh bệnh. */
import * as THREE from 'three';
import {ToonMesh} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import {C} from './mau';
import {Face, GEO, ZGlyph, type Mood} from './chung';

const DENDRITES = [0.55, 1.05, 2.1, 2.6];

export const Nono = ({t, p, s = 1, mood = 'vui', cap = false, squash = 1, tilt = 0, eyeShift = 0, zzz = 0}: {t: number; p: THREE.Vector3 | [number, number, number]; s?: number; mood?: Mood; cap?: boolean; squash?: number; tilt?: number; eyeShift?: number; zzz?: number}) => {
  if (s < 0.01) return null;
  const pos = Array.isArray(p) ? p : [p.x, p.y, p.z];
  const wob = 1 + 0.03 * Math.sin(t * 6);
  return (
    <group position={[pos[0], pos[1], pos[2]]} rotation={[0, 0, tilt]} scale={[(s * wob) / squash, (s * squash) / wob, s * wob]}>
      <ToonMesh geometry={GEO.sphere} color={C.neuron} rimColor={C.neuronRim} scale={[0.8, 0.74, 0.7]} outline={4} castShadow />
      {DENDRITES.map((a, i) => {
        const sway = 0.1 * Math.sin(t * 2.4 + i * 1.7);
        const hide = cap && (i === 1 || i === 2);
        if (hide) return null;
        const ang = a + sway;
        return <ToonMesh key={i} geometry={GEO.cone} color={C.neuron} rimColor={C.neuronRim} position={[Math.cos(ang) * 0.86, Math.sin(ang) * 0.8, -0.05]} rotation={[0, 0, ang - Math.PI / 2]} scale={[0.34, 0.62, 0.34]} outline={3} />;
      })}
      <ToonMesh geometry={GEO.cone} color={C.neuron} rimColor={C.neuronRim} position={[0.05, -0.86, -0.08]} rotation={[0, 0, Math.PI + 0.25 * Math.sin(t * 2.1)]} scale={[0.3, 0.55, 0.3]} outline={3} />
      <ToonMesh geometry={GEO.sphere} color={C.axon} rimColor={C.neuronRim} position={[0.12 - 0.12 * Math.sin(t * 2.1), -1.2, -0.08]} scale={0.12} outline={2} />
      <Face t={t} mood={mood} z={0.64} scale={1.0} eyeShift={eyeShift} />
      {cap && (
        <group position={[-0.1, 0.68, 0.02]} rotation={[0, 0, 0.35]}>
          <ToonMesh geometry={GEO.cone} color={C.cap} rimColor={C.capRim} position={[0, 0.42, 0]} scale={[1.05, 0.95, 1.05]} outline={4} />
          <ToonMesh geometry={GEO.sphere} color={C.white} rimColor={C.skullRim} position={[0, 0.02, 0]} scale={[0.62, 0.14, 0.56]} outline={3} />
          <ToonMesh geometry={GEO.sphere} color={C.white} rimColor={C.skullRim} position={[0.02, 0.92, 0]} scale={0.15} outline={3} />
        </group>
      )}
      {zzz > 0.01 && (
        <>
          {[0, 1, 2].map((i) => {
            const f = (t * 0.45 + i / 3) % 1;
            return <ZGlyph key={i} p={[0.9 + 0.5 * f, 0.9 + 1.5 * f, 0.4]} s={0.3 + 0.28 * f} rot={0.2 * Math.sin(t * 3 + i)} a={zzz * Math.sin(Math.PI * f)} />;
          })}
        </>
      )}
    </group>
  );
};

/* ---------- đám mây giấc mơ: ba cục tròn trắng và một ngôi sao vàng bên trong ---------- */
export const DreamCloud = ({t, p, s = 1}: {t: number; p: [number, number, number]; s?: number}) => {
  if (s < 0.01) return null;
  return (
    <group position={p} scale={s}>
      {[[0, 0, 0.55], [0.7, 0.08, 0.45], [-0.7, 0.05, 0.42], [0.2, 0.35, 0.4]].map(([x, y, r], i) => (
        <ToonMesh key={i} geometry={GEO.sphere} color={C.cloud} rimColor={C.skullRim} position={[x, y, 0]} scale={r} outline={3} />
      ))}
      <ToonMesh geometry={GEO.octa} color={C.spark} rimColor={C.hippoRim} position={[0.05, 0.05, 0.5]} rotation={[0, t * 2, t * 1.3]} scale={[0.26, 0.34, 0.12]} outline={2} />
      <ToonMesh geometry={GEO.sphere} color={C.cloud} rimColor={C.skullRim} position={[-0.9, -0.55, 0]} scale={0.16} outline={2} />
      <ToonMesh geometry={GEO.sphere} color={C.cloud} rimColor={C.skullRim} position={[-1.25, -0.85, 0]} scale={0.09} outline={2} />
    </group>
  );
};
