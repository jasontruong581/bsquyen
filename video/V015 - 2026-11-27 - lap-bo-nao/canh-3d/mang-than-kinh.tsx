/* Cảnh phóng to V015: mạng tế bào thần kinh. Nô-nô ở giữa, tám tế bào khác quanh đó, nối với nhau bằng sợi trục; các hạt sáng chạy dọc sợi trục là tín hiệu.
   Ngủ sâu (sóng chậm): toàn mạng đập chậm và đồng bộ cùng một nhịp. Giấc ngủ REM: tín hiệu chạy nhanh, lộn xộn, từng tế bào chớp riêng, gần giống lúc thức.
   Đây là hình minh họa đơn giản hóa, không phải ghi hoạt động thật. */
import * as THREE from 'three';
import {ToonMesh} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import {C} from './mau';
import {GEO, V} from './chung';
import {Nono, DreamCloud} from './nhan-vat';
import {T, clamp01, sm, smooth, win} from './moc';
import {DEEP_T0, REM_T0, stageScale} from './hanh-trinh';

type Cell = {x: number; y: number; z: number; r: number};
export const NONO_AT = V(0, 0.1, 0.6);
const SX = 1.25; // dãn ngang để mạng lấp đầy bề rộng khung
const CELLS: Cell[] = [
  {x: -2.5 * SX, y: 2.4, z: -0.2, r: 0.55},
  {x: 0.4 * SX, y: 3.0, z: -0.4, r: 0.5},
  {x: 2.6 * SX, y: 2.2, z: 0, r: 0.55},
  {x: -3.0 * SX, y: 0.1, z: -0.3, r: 0.5},
  {x: 3.0 * SX, y: -0.2, z: -0.3, r: 0.55},
  {x: -2.3 * SX, y: -2.4, z: 0, r: 0.55},
  {x: 0.2 * SX, y: -2.9, z: -0.3, r: 0.5},
  {x: 2.5 * SX, y: -2.3, z: 0, r: 0.55},
];
const NONO_CELL: Cell = {x: NONO_AT.x, y: NONO_AT.y, z: NONO_AT.z, r: 0.9};
const ALL = [NONO_CELL, ...CELLS];
/** Cặp (chỉ số trong ALL) được nối bằng sợi trục */
const EDGES: [number, number][] = [
  [0, 1], [0, 3], [0, 4], [0, 2], [0, 7], [0, 6],
  [1, 2], [2, 5], [5, 8], [8, 7], [7, 6], [6, 3], [3, 4], [4, 1],
];

const curveOf = (a: Cell, b: Cell, i: number) => {
  const pa = V(a.x, a.y, a.z);
  const pb = V(b.x, b.y, b.z);
  const dir = pb.clone().sub(pa);
  const len = dir.length();
  dir.normalize();
  const sa = pa.clone().addScaledVector(dir, a.r * 0.85);
  const sb = pb.clone().addScaledVector(dir, -b.r * 0.85);
  const side = V(-dir.y, dir.x, 0).multiplyScalar(0.28 * Math.sin(i * 2.7) * Math.min(1, len / 3));
  const mid = sa.clone().lerp(sb, 0.5).add(side).add(V(0, 0, 0.35 * Math.cos(i * 1.9)));
  return new THREE.QuadraticBezierCurve3(sa, mid, sb);
};
const CURVES = EDGES.map(([a, b], i) => curveOf(ALL[a], ALL[b], i));
const TUBES = CURVES.map((c) => {
  const g = new THREE.TubeGeometry(c, 24, 0.09, 6, false);
  g.deleteAttribute('uv');
  return g;
});
const DENDRITE_ANG = [0.4, 1.3, 2.2, 3.1, 4.1, 5.0];

const rnd = (i: number, s = 1) => {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const NeuronStage = ({t}: {t: number}) => {
  const sc = stageScale(t);
  if (sc < 0.01) return null;
  const rem = sm(t, REM_T0, 0.5);
  const deepK = 1 - rem;
  // nhịp ngủ sâu: chậm (khoảng 1,8 giây), cả mạng cùng pha
  const slow = ((t - DEEP_T0) / 1.8) % 1;
  const slowPulse = 0.5 - 0.5 * Math.cos(slow * Math.PI * 2);
  const els: JSX.Element[] = [];

  ALL.forEach((c, i) => {
    if (i === 0) return;
    const j = i - 1;
    const flick = 0.5 + 0.5 * Math.sin(t * (6 + 4 * rnd(j)) + j * 2.1);
    const breathe = 1 + deepK * 0.13 * slowPulse + rem * 0.11 * flick * flick;
    els.push(
      <group key={`c${i}`} position={[c.x, c.y, c.z]} scale={breathe}>
        <ToonMesh geometry={GEO.sphere} color={C.neuron} rimColor={C.neuronRim} scale={c.r} outline={4} castShadow />
        {DENDRITE_ANG.map((a, k) => (
          <ToonMesh key={k} geometry={GEO.cone} color={C.neuron} rimColor={C.neuronRim} position={[Math.cos(a + j) * c.r * 1.12, Math.sin(a + j) * c.r * 1.12, 0]} rotation={[0, 0, a + j - Math.PI / 2]} scale={[0.17, 0.4, 0.17]} outline={2} />
        ))}
      </group>,
    );
  });

  TUBES.forEach((g, i) => {
    els.push(<ToonMesh key={`e${i}`} geometry={g} color="#FFB45C" rimColor={C.neuronRim} outline={3} />);
  });

  /* tín hiệu: ngủ sâu thì cả mạng cùng chạy một nhịp chậm; REM thì mỗi sợi chạy riêng, nhanh, hai hạt */
  CURVES.forEach((cv, i) => {
    const per = 0.5 + 0.5 * rnd(i, 3);
    const beads = rem > 0.5 ? 2 : 1;
    for (let b = 0; b < beads; b++) {
      const fast = ((t * (1 / per) + rnd(i, 7) + b * 0.5) % 1 + 1) % 1;
      const f = rem > 0.5 ? fast : slow;
      const p = cv.getPoint(smooth(clamp01(f)));
      const size = rem > 0.5 ? 0.24 : 0.3 * (0.6 + 0.4 * slowPulse);
      els.push(<ToonMesh key={`p${i}${b}`} geometry={GEO.sphere} color={C.pulse} rimColor={C.hippoRim} position={[p.x, p.y, p.z + 0.12]} scale={size * Math.sin(Math.PI * clamp01(f))} outline={0} depthTest={false} renderOrder={29} />);
    }
  });

  /* Nô-nô ở giữa, ngủ; ngủ sâu thì có chữ Z, REM thì mắt đảo và có đám mây giấc mơ */
  els.push(<Nono key="nono" t={t} p={NONO_AT} s={1.25} mood={rem > 0.5 ? 'mo' : 'ngu'} cap eyeShift={rem > 0.5 ? 0.09 * Math.sin(t * 12) : 0} zzz={deepK} />);
  const dream = win(t, T.rem + 1.0, STAGE_END, 0.5);
  els.push(<DreamCloud key="dream" t={t} p={[1.9, 1.6 + 0.06 * Math.sin(t * 2), 1.3]} s={dream * 0.9} />);

  return <group scale={sc * 0.84}>{els}</group>;
};

const STAGE_END = T.dream + 4.8;
