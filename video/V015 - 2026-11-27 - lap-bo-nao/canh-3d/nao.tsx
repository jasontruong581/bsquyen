/* Mô hình bộ não của V015: hai bán cầu đại não (mỗi bên bốn thùy, đổi màu từ hồng nhạt sang màu nhóm khi nói tới từng thùy), tiểu não, thân não và
   tủy sống, hồi hải mã và mạng tế bào thần kinh nhìn thấy khi đại não hóa trong suốt, hộp sọ - màng não - dịch não tủy, mạch máu, tia sáng hoạt động ban đêm,
   dòng "phát lại" ký ức và dòng dịch glymphatic. */
import * as THREE from 'three';
import {ToonMesh} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import {HIPPO_CURVE, LOBES, LOBE_CENTER, NET_NODES, brain, hippo, netLines, shell, skullGeo, surfaceSpots, surfaceZ, vesselCurves, V, type LobeKey} from './giai-phau';
import {C, P0, mixHex, raw} from './mau';
import {Face, GEO, Pop, Sparks} from './chung';
import {S, T, clamp01, pop, sm, smooth, win} from './moc';
import {night} from './hanh-trinh';

const B = brain();
const PIVOT = V(0, -0.3, 0);
const CENTER = V(0, 0.2, 0.3);

const LOBE_AT: Record<LobeKey, number> = {frontal: T.frontal, parietal: T.parietal, temporal: T.temporal, occipital: T.occipital};
const RIM = {frontal: P0.frontalRim, parietal: P0.parietalRim, temporal: P0.temporalRim, occipital: P0.occipitalRim};

/** Màu của một thùy tại mức đổi màu q (0 = hồng nhạt chưa phân biệt, 1 = màu nhóm), chia bậc để không tạo quá nhiều vật liệu */
const lobeColor = (k: LobeKey, q: number) => ({color: raw(mixHex(P0.pale, P0[k], q)), rim: raw(mixHex(P0.paleRim, RIM[k], q))});

type LobeProps = {t: number; k: LobeKey; side: 1 | -1; ghost: number};
const Lobe = ({t, k, side, ghost}: LobeProps) => {
  const tc = LOBE_AT[k];
  const q = Math.round(clamp01((t - (tc - 0.05)) / 0.45) * 4) / 4;
  const {color, rim} = lobeColor(k, q);
  // bung ra rồi trở về khi nói tới thùy này
  const ex = 0.5 * Math.sin(Math.PI * clamp01((t - (tc - 0.1)) / 1.0));
  const dir = LOBE_CENTER[k].clone().sub(CENTER).normalize();
  const geo = side === 1 ? B.lobes[k].right : B.lobes[k].left;
  // dạng trong suốt: các thùy mờ đi nhanh, thay bằng khối liền (Hemisphere) để không lộ mặt cắt giữa các thùy
  const op = 1 - 4 * ghost;
  if (op < 0.01) return null;
  return <ToonMesh geometry={geo} color={color} rimColor={rim} opacity={op} rim={ghost > 0.02 ? 1 : 0} outline={4} castShadow position={[dir.x * ex, dir.y * ex, dir.z * ex * side]} />;
};

/** Hai bán cầu: bay vào cùng lúc, tách nhẹ ra hai bên rồi khép lại khi nói "hai bán cầu" */
const Hemisphere = ({t, side, ghost}: {t: number; side: 1 | -1; ghost: number}) => {
  const gap = 0.8 * Math.sin(Math.PI * clamp01((t - (T.hemi - 0.35)) / 1.3));
  return (
    <Pop t={t} ta={T.cerebrum - 0.25} from={[0, 8, 3 * side]} pivot={PIVOT}>
      <group position={[0, 0, side * gap]}>
        {LOBES.map((k) => (
          <Lobe key={k} t={t} k={k} side={side} ghost={ghost} />
        ))}
        {ghost > 0.02 && <ToonMesh geometry={side === 1 ? B.whole.right : B.whole.left} color={C.pale} rimColor={C.paleRim} opacity={0.3 * Math.min(1, ghost * 2)} rim={1} outline={0} renderOrder={2} />}
      </group>
    </Pop>
  );
};

/* ---------- mạng tế bào thần kinh trong não (hiện khi đại não trong suốt) ---------- */
const NET_MAT = new THREE.MeshBasicMaterial({color: raw(P0.neuron), toneMapped: false, transparent: true, depthWrite: false});
const NET_GEO = netLines();
const Network = ({t}: {t: number}) => {
  const k = win(t, T.cells - 0.3, T.soft - 0.25, 0.3);
  if (k < 0.01) return null;
  NET_MAT.opacity = 0.95 * k;
  return (
    <>
      <mesh geometry={NET_GEO} material={NET_MAT} />
      {NET_NODES.flatMap((p, i) =>
        [1, -1].map((s) => {
          const b = 0.5 + 0.5 * Math.sin(t * 3.2 + i * 1.9);
          return <mesh key={`${i}${s}`} geometry={GEO.sphere} material={NET_MAT} position={[p.x, p.y, p.z * s]} scale={0.1 + 0.1 * b * b} />;
        }),
      )}
    </>
  );
};

/* ---------- hồi hải mã ---------- */
const HippoPair = ({t}: {t: number}) => {
  const H = hippo();
  const glow = 1 + 0.07 * Math.sin(t * 5) * (win(t, T.hippo, T.soft, 0.3) + win(t, T.replay - 0.5, T.longTerm + 2, 0.3));
  return (
    <Pop t={t} ta={T.hippo - 0.2} from={[0, 0, 0]} pivot={V(0, -0.3, 0)} dur={0.7}>
      <group scale={glow}>
        <ToonMesh geometry={H.right} color={C.hippo} rimColor={C.hippoRim} outline={3} />
      </group>
    </Pop>
  );
};

/* ---------- dòng "phát lại" ký ức: hạt vàng từ hồi hải mã lên vỏ não ---------- */
const TARGETS = surfaceSpots(16, 21);
const Replay = ({t}: {t: number}) => {
  const k = win(t, T.replay - 0.3, T.longTerm + 2.2, 0.35);
  if (k < 0.01) return null;
  return (
    <>
      {TARGETS.map((s, j) => {
        const f = (((t - T.replay) * 0.5 + j / TARGETS.length) % 1 + 1) % 1;
        const a = HIPPO_CURVE.getPointAt((j * 0.37) % 1);
        const b = s.p.clone().addScaledVector(s.n, -0.05);
        const m = a.clone().lerp(b, 0.5).add(V(0, 0.45, 0.3));
        const p = new THREE.QuadraticBezierCurve3(a, m, b).getPoint(smooth(f));
        return <ToonMesh key={j} geometry={GEO.sphere} color={C.pulse} rimColor={C.hippoRim} position={[p.x, p.y, p.z]} scale={0.15 * Math.sin(Math.PI * f) * k} outline={0} depthTest={false} renderOrder={30} />;
      })}
    </>
  );
};

/* ---------- mạch máu bám mặt não, hạt máu chạy dọc; ở cảnh glymphatic có thêm dòng dịch xanh quanh mạch ---------- */
const VES_R = vesselCurves(0.045, 1);
const VES_L = vesselCurves(0.045, -1);
const tube = (c: THREE.CatmullRomCurve3, r: number) => {
  const g = new THREE.TubeGeometry(c, 48, r, 6, false);
  g.deleteAttribute('uv');
  return g;
};
const VES_GEO = [...VES_R, ...VES_L].map((c) => tube(c, 0.06));
const GLY_GEO = [...VES_R, ...VES_L].map((c) => tube(c, 0.13));
const VES_CURVES = [...VES_R, ...VES_L];

export const Vessels = ({t}: {t: number}) => {
  const first = win(t, T.vessels - 0.2, T.dark - 0.3, 0.4);
  const second = win(t, T.glym - 0.3, T.hours - 0.4, 0.45);
  const k = Math.max(first, second);
  if (k < 0.01) return null;
  const gly = second;
  return (
    <group scale={k}>
      {VES_GEO.map((g, i) => (
        <ToonMesh key={i} geometry={g} color={C.vessel} outline={2} />
      ))}
      {first > 0.02 &&
        VES_CURVES.map((c, i) => {
          const f = (t * 0.28 + i * 0.19) % 1;
          const p = c.getPointAt(f);
          return <ToonMesh key={`b${i}`} geometry={GEO.sphere} color={C.vesselLight} position={[p.x, p.y, p.z]} scale={0.1 * Math.sin(Math.PI * f)} outline={0} depthTest={false} renderOrder={29} />;
        })}
      {gly > 0.02 &&
        GLY_GEO.map((g, i) => <ToonMesh key={`g${i}`} geometry={g} color={C.glym} rimColor={C.glymRim} opacity={0.5} rim={1} outline={0} renderOrder={4} />)}
      {gly > 0.02 &&
        VES_CURVES.flatMap((c, i) =>
          [0, 1, 2].map((j) => {
            const f = 1 - ((t * 0.22 + i * 0.13 + j / 3) % 1);
            const p = c.getPointAt(f);
            return <ToonMesh key={`d${i}${j}`} geometry={GEO.sphere} color={C.glym} rimColor={C.glymRim} position={[p.x, p.y, p.z]} scale={0.13 * Math.sin(Math.PI * f)} outline={0} depthTest={false} renderOrder={29} />;
          }),
        )}
    </group>
  );
};

/* ---------- tia sáng hoạt động trên vỏ não (ban đêm não vẫn làm việc), và tia năng lượng ở cảnh "dùng năng lượng" ---------- */
const SPOTS = surfaceSpots(40, 7);
const SPOT_PH = SPOTS.map((_, i) => ({a: 2.0 + ((i * 0.37) % 1.4), ph: i * 2.3}));
export const Activity = ({t}: {t: number}) => {
  const n = night(t);
  const energy = win(t, T.energy - 0.2, T.vessels + 1.6, 0.4);
  return (
    <>
      {n > 0.02 &&
        SPOTS.flatMap((s, i) =>
          [1, -1].map((side) => {
            const w = Math.max(0, Math.sin(t * SPOT_PH[i].a + SPOT_PH[i].ph));
            const sc = 0.2 * w * w * n;
            if (sc < 0.004) return null;
            return <ToonMesh key={`${i}${side}`} geometry={GEO.octa} color={C.spark} position={[s.p.x + s.n.x * 0.08, s.p.y + s.n.y * 0.08, (s.p.z + s.n.z * 0.08) * side]} rotation={[t * 2 + i, t * 3, 0]} scale={sc} outline={0} />;
          }),
        )}
      {energy > 0.02 && (
        <>
          <Sparks center={V(2.9, 1.5, 1.7)} n={7} f={(t * 0.8) % 1} radius={0.7} size={0.2 * energy} seed={61} top />
          <Sparks center={V(-2.7, 1.3, 1.7)} n={7} f={(t * 0.8 + 0.33) % 1} radius={0.7} size={0.2 * energy} seed={62} top />
          <Sparks center={V(0.1, 2.3, 1.7)} n={7} f={(t * 0.8 + 0.66) % 1} radius={0.7} size={0.2 * energy} seed={63} top />
        </>
      )}
    </>
  );
};

/* ---------- toàn bộ bộ não (hiện từng phần theo lời đọc) ---------- */
export const BrainModel = ({t, ghost}: {t: number; ghost: number}) => (
  <>
    <Hemisphere t={t} side={1} ghost={ghost} />
    <Hemisphere t={t} side={-1} ghost={ghost} />
    <Pop t={t} ta={T.cerebellum - 0.3} from={[-9, -3, 0]} pivot={PIVOT}>
      <ToonMesh geometry={B.cerebellum} color={C.cerebellum} rimColor={C.cerebellumRim} outline={4} castShadow />
    </Pop>
    <Pop t={t} ta={T.stem - 0.3} from={[0, -9, 0]} pivot={PIVOT}>
      <ToonMesh geometry={B.stem} color={C.stem} rimColor={C.stemRim} outline={4} castShadow />
    </Pop>
    <HippoPair t={t} />
    <Network t={t} />
    <Replay t={t} />
    <Vessels t={t} />
    <Activity t={t} />
  </>
);

/* ---------- hộp sọ, màng não (ba lớp) và dịch não tủy ---------- */
export const Shells = ({t}: {t: number}) => {
  const a1 = sm(t, T.skull - 0.3, 0.5) * (1 - sm(t, T.hippo - 0.7, 0.5));
  const a2 = sm(t, T.soft - 0.2, 0.5) * (1 - sm(t, T.weight - 0.2, 0.5));
  const skull = Math.max(a1, a2);
  const wrap = sm(t, T.meninges - 0.1, 0.5) * (1 - sm(t, T.weight - 0.2, 0.5));
  const layers = [
    {off: 0.08, color: C.pia, rim: C.pia, at: T.meninges, op: 0.34},
    {off: 0.16, color: C.arachnoid, rim: C.skullRim, at: T.meninges + 0.35, op: 0.3},
    {off: 0.24, color: C.dura, rim: C.skullRim, at: T.meninges + 0.7, op: 0.32},
    {off: 0.42, color: C.csf, rim: C.csfRim, at: T.csf - 0.1, op: 0.3},
  ];
  return (
    <>
      {skull > 0.01 && <ToonMesh geometry={skullGeo()} color={C.skull} rimColor={C.skullRim} opacity={0.27 * skull} rim={1} outline={0} renderOrder={2} scale={1 + 0.05 * (1 - skull)} />}
      {wrap > 0.01 &&
        layers.map((l, i) => {
          const g = sm(t, l.at, 0.6);
          if (g < 0.01) return null;
          return <ToonMesh key={i} geometry={shell(l.off)} color={l.color} rimColor={l.rim} opacity={l.op * wrap * g} rim={1} outline={0} renderOrder={3 + i} scale={1 + 0.06 * (1 - g)} />;
        })}
      {wrap > 0.01 &&
        Array.from({length: 16}, (_, i) => {
          const a = i * 2.4 + t * 0.25;
          const r = 0.9 + ((i * 0.37) % 1) * 0.1;
          const x = Math.cos(a) * 3.55 * r;
          const y = 0.5 + Math.sin(a * 1.3 + i) * 2.0;
          const z = Math.sin(a) * 2.9 * r;
          const g = sm(t, T.csf, 0.6) * wrap;
          return <ToonMesh key={i} geometry={GEO.sphere} color={C.csf} rimColor={C.csfRim} opacity={0.62} rim={0.5} outline={0} position={[x, y, z]} scale={0.13 * g * (0.7 + 0.5 * ((i * 0.31) % 1))} renderOrder={6} />;
        })}
    </>
  );
};

/* ---------- bộ não nguyên vẹn có mặt (đoạn mở đầu) ---------- */
export const HookBrain = ({t}: {t: number}) => {
  const leave = S(2) - 0.15;
  if (t > leave + 1.6) return null;
  const inK = Math.max(0.0001, pop(t, 0.1, 0.6));
  const away = sm(t, leave, 0.7);
  const k = inK * (1 - away) * 0.86;
  const squash = 1 - 0.08 * Math.sin(Math.PI * clamp01((t - T.build + 0.1) / 0.35));
  const bounce = 0.12 * Math.abs(Math.sin(t * 2.4));
  const fz = (surfaceZ(1.9, 0.1) ?? 2.4) + 0.03;
  return (
    <group position={[0, -0.8 + bounce + 3.4 * away * away, 0.3]} rotation={[0, Math.sin(t * 0.9) * 0.35, 0.03 * Math.sin(t * 2.6)]} scale={[k / squash, k * squash, k]}>
      {LOBES.map((l) => {
        const c = lobeColor(l, 1);
        return (
          <group key={l}>
            <ToonMesh geometry={B.lobes[l].right} color={c.color} rimColor={c.rim} outline={5} castShadow />
            <ToonMesh geometry={B.lobes[l].left} color={c.color} rimColor={c.rim} outline={5} />
          </group>
        );
      })}
      <ToonMesh geometry={B.cerebellum} color={C.cerebellum} rimColor={C.cerebellumRim} outline={5} />
      <ToonMesh geometry={B.stem} color={C.stem} rimColor={C.stemRim} outline={5} />
      <group position={[1.9, 0.1, fz]}>
        <Face t={t} mood="ngac" z={0} scale={1.5} />
      </group>
    </group>
  );
};
