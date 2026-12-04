/* Mô hình trái tim của V016, hiện từng phần theo lời đọc:
   khối cơ (tâm thất) → một khoang lẫn máu → vách → tâm thất/tâm nhĩ phải trái (buồng chứa máu đỏ - xanh) → bổ ngang cho thấy thành thất trái dày → bốn van có cánh
   mở đóng → ống lớn → mạch vành mọc quanh tim → nút xoang và tín hiệu điện → tim đập, hạt máu chạy qua từng buồng và từng van.
   Vỏ tim chuyển giữa đặc (xem ống lớn, mạch vành) và trong suốt (xem buồng, van, dòng máu) theo ghostAt (hanh-trinh.ts). */
import * as THREE from 'three';
import {useMemo} from 'react';
import {ToonMesh} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import * as G from './giai-phau';
import {C, mixHex, P0, raw} from './mau';
import {Face, GEO, Pop} from './chung';
import {S, T, clamp01, pop, sm, smooth, win} from './moc';
import {cutAt, cycleAt, flowAt, ghostAt, PERIOD, thump} from './hanh-trinh';

const {V} = G;
const PIV = V(0, 0.6, 0.3);

/* ---------- vỏ đặc/trong suốt ---------- */
const Shell = ({geo, color, rimColor, g, k = 0.88, op = 1, outline = 4, castShadow = false, order}: {geo: THREE.BufferGeometry; color: string; rimColor: string; g: number; k?: number; op?: number; outline?: number; castShadow?: boolean; order?: number}) => {
  const opacity = op * (1 - k * g);
  if (opacity < 0.004) return null;
  const ghost = g > 0.002 || op < 0.999;
  return <ToonMesh geometry={geo} color={color} rimColor={rimColor} opacity={opacity} rim={ghost ? 1 : 0} outline={outline} castShadow={castShadow} renderOrder={ghost ? order ?? 2 : undefined} />;
};

/* ---------- ống (mạch máu lớn) ---------- */
type VessGeos = {aorta: THREE.BufferGeometry; branches: THREE.BufferGeometry[]; pulm: THREE.BufferGeometry; paR: THREE.BufferGeometry; paL: THREE.BufferGeometry; svc: THREE.BufferGeometry; ivc: THREE.BufferGeometry; pv: THREE.BufferGeometry[]};
let vessCache: VessGeos | null = null;
const VESS = (): VessGeos =>
  (vessCache ??= {
    aorta: G.tube(G.AORTA, G.AORTA_R, 64),
    branches: G.AORTA_BRANCHES.map((c) => G.tube(c, 0.24, 16, 8)),
    pulm: G.tube(G.PULM, G.PULM_R, 32),
    paR: G.tube(G.PA_RIGHT, G.PA_R, 32),
    paL: G.tube(G.PA_LEFT, G.PA_R, 32),
    svc: G.tube(G.SVC, G.SVC_R, 24),
    ivc: G.tube(G.IVC, G.IVC_R, 16),
    pv: G.PVEINS.map((c) => G.tube(c, G.PV_R, 24)),
  });

const Vessels = ({t, g}: {t: number; g: number}) => {
  const v = VESS();
  const k = 0.5; // ống đặc, nhưng trong suốt một nửa lúc xem dòng máu
  return (
    <>
      <Pop t={t} ta={T.pulArtery - 0.15} from={[-2.5, 5, 3]} pivot={PIV}>
        <Shell geo={v.pulm} color={C.artery} rimColor={C.arteryRim} g={g} k={k} />
        <Shell geo={v.paR} color={C.artery} rimColor={C.arteryRim} g={g} k={k} />
        <Shell geo={v.paL} color={C.artery} rimColor={C.arteryRim} g={g} k={k} />
      </Pop>
      <Pop t={t} ta={T.aorta - 0.15} from={[3, 6, -1]} pivot={PIV}>
        <Shell geo={v.aorta} color={C.aorta} rimColor={C.aortaRim} g={g} k={k} />
        {v.branches.map((b, i) => (
          <Shell key={i} geo={b} color={C.aorta} rimColor={C.aortaRim} g={g} k={k} />
        ))}
      </Pop>
      <Pop t={t} ta={T.venaCava - 0.15} from={[-4, 4, 1]} pivot={PIV}>
        <Shell geo={v.svc} color={C.vein} rimColor={C.veinRim} g={g} k={k} />
        <Shell geo={v.ivc} color={C.vein} rimColor={C.veinRim} g={g} k={k} />
      </Pop>
      <Pop t={t} ta={S(13) - 0.35} from={[0, 0, -4]} pivot={PIV} dur={0.8}>
        {v.pv.map((p, i) => (
          <Shell key={i} geo={p} color={C.pvein} rimColor={C.aortaRim} g={g} k={k} />
        ))}
      </Pop>
    </>
  );
};

/* ---------- mạch vành: ba nhánh mọc dần quanh tim ---------- */
const COR = (() => {
  let v: THREE.BufferGeometry[] | null = null;
  return () => (v ??= G.CORONARIES().map((c) => G.tube(c, G.CORONARY_R, 56, 8)));
})();
const Coronaries = ({t, g}: {t: number; g: number}) => {
  if (t < T.coronary - 0.1) return null;
  const geos = COR();
  return (
    <>
      {geos.map((geo, i) => {
        const prog = sm(t, T.coronary + i * 0.45 - 0.05, 1.5);
        const total = geo.getIndex()!.count;
        geo.setDrawRange(0, Math.max(0, Math.floor((total * prog) / 6) * 6));
        if (prog <= 0.001) return null;
        return <Shell key={i} geo={geo} color={C.coronary} rimColor={C.coronaryRim} g={g} k={0.45} op={1 - 0.85 * g} outline={3} />;
      })}
    </>
  );
};

/* ---------- van tim: vòng + các cánh mở đóng một chiều ---------- */
const RING = new THREE.TorusGeometry(1, 0.15, 10, 40);
RING.deleteAttribute('uv');
const VALVE_ORDER: Record<keyof typeof G.VALVES, {from: () => number; to: () => number; ball: 'blue' | 'red'; semi: boolean}> = {
  tri: {from: () => T.tri - 0.2, to: () => T.mitral - 0.3, ball: 'blue', semi: false},
  mit: {from: () => T.mitral - 0.2, to: () => T.exits - 0.3, ball: 'red', semi: false},
  pul: {from: () => T.pulValve - 0.5, to: () => T.pipes - 0.2, ball: 'blue', semi: true},
  aor: {from: () => T.aorValve - 0.3, to: () => T.pipes - 0.2, ball: 'red', semi: true},
};
const Valve = ({t, id}: {t: number; id: keyof typeof G.VALVES}) => {
  const spec = G.VALVES[id];
  const meta = VALVE_ORDER[id];
  const cyc = cycleAt(t);
  const open = meta.semi ? cyc.sl : cyc.av;
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), spec.dir), [spec]);
  const n = spec.leaflets;
  const len = spec.r * (meta.semi ? 0.8 : 0.96);
  const wid = ((Math.PI * 2 * spec.r) / n) * (meta.semi ? 0.46 : 0.5);
  const theta = 0.1 + 1.25 * open;
  const demo = win(t, meta.from() + 0.3, meta.to(), 0.3);
  // hạt máu minh họa: lúc van mở, hạt đi qua; lúc van đóng, hạt đến chạm van rồi bật lại (máu không quay đầu)
  const p = cyc.p;
  const openRange = meta.semi ? [0.08, 0.45] : [0.47, 1.04];
  const rel = (x: number) => (x < openRange[0] ? x + 1 : x);
  const po = rel(p);
  const inOpen = po >= openRange[0] && po <= openRange[1];
  const tauOpen = clamp01((po - openRange[0]) / (openRange[1] - openRange[0]));
  const closedStart = openRange[1];
  const closedEnd = openRange[0] + 1;
  const tauClosed = clamp01((po - closedStart) / (closedEnd - closedStart));
  const ballColor = meta.ball === 'blue' ? C.blue : C.red;
  const ballRim = meta.ball === 'blue' ? C.blueRim : C.redRim;
  const zF = -1.25 + 2.5 * tauOpen;
  // đến chạm van ở nửa đầu giai đoạn đóng, bật lại ở nửa sau
  const zB = tauClosed < 0.55 ? 1.5 - 1.15 * smooth(tauClosed / 0.55) : 0.35 + 1.0 * smooth((tauClosed - 0.55) / 0.45);
  const squash = tauClosed > 0.45 && tauClosed < 0.65 ? 0.6 : 1;
  return (
    <group position={[spec.c.x, spec.c.y, spec.c.z]} quaternion={q}>
      <group scale={spec.r}>
        <ToonMesh geometry={RING} color={C.valve} rimColor={C.valveRim} outline={3} />
      </group>
      {Array.from({length: n}, (_, i) => {
        const phi = (i / n) * Math.PI * 2 + (n === 2 ? Math.PI / 2 : Math.PI / 6);
        return (
          <group key={i} position={[Math.cos(phi) * spec.r, Math.sin(phi) * spec.r, 0]} rotation={[0, 0, phi + Math.PI]}>
            <group rotation={[0, -theta, 0]}>
              <ToonMesh geometry={GEO.sphere} color={C.valve} rimColor={C.valveRim} position={[len / 2, 0, 0]} scale={[len / 2, wid / 2, 0.085]} outline={3} />
            </group>
          </group>
        );
      })}
      {demo > 0.01 && (
        <>
          {inOpen && <ToonMesh geometry={GEO.sphere} color={ballColor} rimColor={ballRim} position={[0, 0, zF]} scale={0.2 * demo * Math.sin(Math.PI * clamp01(0.08 + 0.84 * tauOpen))} outline={0} depthTest={false} renderOrder={26} />}
          {!inOpen && <ToonMesh geometry={GEO.sphere} color={ballColor} rimColor={ballRim} position={[0, 0, zB]} scale={[0.2 * demo, 0.2 * demo * squash, 0.2 * demo]} outline={0} depthTest={false} renderOrder={26} />}
        </>
      )}
    </group>
  );
};

/* các van nằm trong tim: chỉ hiện khi vỏ tim trong suốt (chúng nằm sau vỏ đặc), thu nhỏ biến mất khi vỏ đặc trở lại */
const Valves = ({t, g}: {t: number; g: number}) => {
  const vis = clamp01(g * 1.6);
  if (vis < 0.02) return null;
  return (
    <>
      {(['tri', 'mit', 'pul', 'aor'] as const).map((id) => {
        const ta = VALVE_ORDER[id].from();
        const c = G.VALVES[id].c;
        return (
          <Pop key={id} t={t} ta={ta} from={[0, 0, 0]} pivot={c} dur={0.6}>
            <group position={[c.x * (1 - vis), c.y * (1 - vis), c.z * (1 - vis)]} scale={vis}>
              <Valve t={t} id={id} />
            </group>
          </Pop>
        );
      })}
    </>
  );
};

/* ---------- buồng chứa máu (đỏ: giàu oxy, xanh: nghèo oxy) ---------- */
const FILL_PIV = {rv: V(-1.4, 0.2, 0.55), lv: V(0.8, -0.3, -0.15), ra: V(-1.85, 1.95, 0), la: V(0.95, 1.9, -1.05)};
const fillOpacity = (t: number) => 1 - 0.68 * sm(t, T.backflow - 0.2, 0.5);
const Fill = ({t, ta, pivot, blue, children, from}: {t: number; ta: number; pivot: THREE.Vector3; blue: boolean; children: (o: {color: string; rim: string; opacity: number; rimK: number}) => React.ReactNode; from?: [number, number, number]}) => {
  const cut = cutAt(t);
  const vis = 1 - cut;
  if (vis < 0.01) return null;
  const op = fillOpacity(t);
  return (
    <Pop t={t} ta={ta} from={from ?? [0, 0, 0]} pivot={pivot} dur={0.6}>
      <group position={[pivot.x * (1 - vis), pivot.y * (1 - vis), pivot.z * (1 - vis)]} scale={vis}>
        {children({color: blue ? C.blue : C.red, rim: blue ? C.blueRim : C.redRim, opacity: op, rimK: op < 0.98 ? 1 : 0})}
      </group>
    </Pop>
  );
};
const pulse = (t: number, a: number, d = 1.1) => 1 + 0.07 * Math.sin(Math.PI * clamp01((t - a) / d));

const Fills = ({t}: {t: number}) => {
  const A = G.E;
  const rv = G.rvFill();
  return (
    <>
      <Fill t={t} ta={T.rightSide - 0.15} pivot={FILL_PIV.rv} blue>
        {(o) => <ToonMesh geometry={rv} color={o.color} rimColor={o.rim} opacity={o.opacity} rim={o.rimK} outline={3} scale={pulse(t, T.vent)} position={[FILL_PIV.rv.x * (1 - pulse(t, T.vent)), FILL_PIV.rv.y * (1 - pulse(t, T.vent)), FILL_PIV.rv.z * (1 - pulse(t, T.vent))]} />}
      </Fill>
      <Fill t={t} ta={T.leftSide - 0.15} pivot={FILL_PIV.lv} blue={false}>
        {(o) => (
          <>
            <ToonMesh geometry={GEO.sphere} color={o.color} rimColor={o.rim} opacity={o.opacity} rim={o.rimK} outline={3} position={[A.lvCav[0], A.lvCav[1], A.lvCav[2]]} scale={[A.lvCav[3] - 0.05, A.lvCav[4] - 0.05, A.lvCav[5] - 0.05].map((s) => s * pulse(t, T.vent)) as [number, number, number]} />
            <ToonMesh geometry={GEO.sphere} color={o.color} rimColor={o.rim} opacity={o.opacity} rim={o.rimK} outline={0} position={[0.35, 1.3, -0.05]} scale={0.5} />
          </>
        )}
      </Fill>
      <Fill t={t} ta={T.atria - 0.05} pivot={FILL_PIV.ra} blue>
        {(o) => <ToonMesh geometry={GEO.sphere} color={o.color} rimColor={o.rim} opacity={o.opacity} rim={o.rimK} outline={3} position={[A.raCav[0], A.raCav[1], A.raCav[2]]} scale={[A.raCav[3] - 0.04, A.raCav[4] - 0.04, A.raCav[5] - 0.04].map((s) => s * pulse(t, T.atria)) as [number, number, number]} />}
      </Fill>
      <Fill t={t} ta={T.atria + 0.2} pivot={FILL_PIV.la} blue={false}>
        {(o) => <ToonMesh geometry={GEO.sphere} color={o.color} rimColor={o.rim} opacity={o.opacity} rim={o.rimK} outline={3} position={[A.laCav[0], A.laCav[1], A.laCav[2]]} scale={[A.laCav[3] - 0.04, A.laCav[4] - 0.04, A.laCav[5] - 0.04].map((s) => s * pulse(t, T.atria + 0.25)) as [number, number, number]} />}
      </Fill>
    </>
  );
};

/* ---------- một khoang duy nhất lẫn máu đỏ - xanh, rồi vách ngăn đôi ---------- */
const MIX = Array.from({length: 22}, (_, i) => ({a: 0.8 + ((i * 0.37) % 1.1), b: 0.9 + ((i * 0.53) % 1.2), c: 1.1 + ((i * 0.29) % 0.9), ph: i * 2.1, blue: i % 2 === 0}));
const MixedBlood = ({t}: {t: number}) => {
  const a = T.oneCavity + 0.1;
  const b = T.rightSide - 0.1;
  if (t < a || t > b + 0.6) return null;
  const k = sm(t, a, 0.4) * (1 - sm(t, b, 0.5));
  const sp = sm(t, T.septum + 0.1, 0.9);
  return (
    <>
      {MIX.map((m, i) => {
        const sx = m.blue ? -1.45 : 0.8;
        const wx = m.blue ? 0.45 : 0.35;
        const mx = -0.3 + 1.25 * Math.sin(t * m.a + m.ph);
        const x = mx * (1 - sp) + (sx + wx * Math.sin(t * m.a + m.ph)) * sp;
        const y = -0.4 + 1.1 * Math.sin(t * m.b + m.ph * 1.3);
        const z = 0.15 + 0.45 * Math.sin(t * m.c + m.ph * 0.7);
        return <ToonMesh key={i} geometry={GEO.sphere} color={m.blue ? C.blue : C.red} rimColor={m.blue ? C.blueRim : C.redRim} position={[x, y, z]} scale={0.24 * k} outline={2} />;
      })}
    </>
  );
};

/* ---------- nút xoang và tín hiệu điện ---------- */
const Node = ({t}: {t: number}) => {
  if (t < T.node - 0.2) return null;
  const nodeP = G.NODE_P();
  const k = Math.max(0.0001, pop(t, T.node - 0.1, 0.55));
  const th = thump(t);
  const glow = 1 + 0.18 * Math.sin(t * 7) + 0.45 * th;
  const elec = G.ELEC();
  const p2 = ((t - T.beat) / PERIOD) % 1;
  // tín hiệu đi chậm từ lúc nói "tín hiệu" tới lúc tim bắt đầu đập, rồi lặp mỗi nhịp
  const lead = t < T.beat ? sm(t, T.signal, T.beat - T.signal - 0.1) : clamp01(p2 / 0.38);
  const waveOn = t >= T.signal ? 1 : 0;
  return (
    <group>
      <group position={[nodeP.x, nodeP.y, nodeP.z]}>
        <ToonMesh geometry={GEO.sphere} color={C.node} rimColor={C.nodeRim} scale={0.2 * k * glow} outline={0} depthTest={false} renderOrder={27} />
        <ToonMesh geometry={GEO.sphere} color={C.spark} rimColor={C.nodeRim} opacity={0.35} rim={0.4} scale={0.42 * k * glow} outline={0} depthTest={false} renderOrder={26} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const f = (t * 0.9 + i / 6) % 1;
          const a = (i / 6) * Math.PI * 2 + t * 0.6;
          return <ToonMesh key={i} geometry={GEO.octa} color={C.spark} position={[Math.cos(a) * (0.3 + 0.35 * f), Math.sin(a) * (0.3 + 0.35 * f), 0.15]} rotation={[t * 3 + i, t * 2, 0]} scale={0.1 * (1 - f) * k} outline={0} depthTest={false} renderOrder={28} />;
        })}
      </group>
      {waveOn > 0 &&
        [0, 1, 2, 3, 4, 5, 6].map((i) => {
          const u = clamp01(lead - i * 0.045);
          if (u <= 0.001 || (t >= T.beat && lead >= 1)) return null;
          const p = elec.getPointAt(u);
          return <ToonMesh key={i} geometry={GEO.sphere} color={C.node} rimColor={C.nodeRim} position={[p.x, p.y, p.z]} scale={0.19 * (1 - i * 0.1)} outline={0} depthTest={false} renderOrder={27} />;
        })}
    </group>
  );
};

/* ---------- dòng máu: hạt đỏ/xanh chạy qua buồng và van ---------- */
const N_BLOOD = 12;
const BLOOD_SPEED = 0.085;
const Blood = ({t}: {t: number}) => {
  const fl = flowAt(t);
  if (fl < 0.02) return null;
  const e13 = win(t, S(13) - 0.3, S(14), 0.4);
  const e14 = win(t, S(14) - 0.1, S(15) - 0.2, 0.4);
  const bs = 0.7 + 0.5 * e13 + 0.1 * e14;
  const rs = 0.7 + 0.5 * e14 + 0.1 * e13;
  const curves = [
    {c: G.FLOW.blueSvc, blue: true, off: 0},
    {c: G.FLOW.blueIvc, blue: true, off: 0.5},
    {c: G.FLOW.redRight, blue: false, off: 0.25},
    {c: G.FLOW.redLeft, blue: false, off: 0.75},
  ];
  return (
    <>
      {curves.flatMap(({c, blue, off}, ci) =>
        Array.from({length: N_BLOOD}, (_, i) => {
          const u = (((t - T.beat) * BLOOD_SPEED + i / N_BLOOD + off / N_BLOOD) % 1 + 1) % 1;
          const p = c.getPointAt(u);
          const s = 0.15 * Math.pow(Math.sin(Math.PI * u), 0.45) * fl * (blue ? bs : rs);
          return <ToonMesh key={`${ci}-${i}`} geometry={GEO.sphere} color={blue ? C.blue : C.red} rimColor={blue ? C.blueRim : C.redRim} position={[p.x, p.y, p.z]} scale={s} outline={2} />;
        }),
      )}
    </>
  );
};

/* ---------- phổi (hai bên, xuất hiện lúc nói về dòng máu) ---------- */
const Lung = ({t, p, side}: {t: number; p: THREE.Vector3; side: 1 | -1}) => {
  const k = win(t, S(13) - 0.3, S(15) - 0.25, 0.5);
  if (k < 0.01) return null;
  const breathe = 1 + 0.05 * Math.sin(t * 2.2);
  const glow = side === 1 ? win(t, T.lungO2 - 0.2, T.mitFlow, 0.4) : win(t, T.lungO2 - 0.2, T.mitFlow, 0.4);
  return (
    <group position={[p.x, p.y, p.z]} scale={k * breathe}>
      <ToonMesh geometry={GEO.sphere} color={mixHexRaw(glow)} rimColor={C.lungRim} opacity={0.55} rim={1} outline={0} scale={[1.15, 1.7, 0.95]} renderOrder={2} />
      <ToonMesh geometry={GEO.sphere} color={mixHexRaw(glow)} rimColor={C.lungRim} opacity={0.55} rim={1} outline={0} position={[-side * 0.55, -0.7, 0.2]} scale={[0.75, 1.0, 0.7]} renderOrder={2} />
    </group>
  );
};
const mixHexRaw = (g: number) => raw(mixHex(P0.lung, '#FFFFFF', Math.round(g * 4) / 4 * 0.45));
const Lungs = ({t}: {t: number}) => (
  <>
    <Lung t={t} p={G.LUNG_R} side={-1} />
    <Lung t={t} p={G.LUNG_L} side={1} />
  </>
);

/* ---------- toàn bộ tim (hiện từng phần theo lời đọc) ---------- */
export const HeartModel = ({t}: {t: number}) => {
  const g = ghostAt(t);
  const cut = cutAt(t);
  const vent = G.ventWhole();
  const wall = G.wallCut();
  const caps = G.wallCaps();
  const septum = G.septumGeo();
  const one = G.oneCavity();
  const atria = G.atriaClosed();
  const oneK = Math.max(0.0001, pop(t, T.oneCavity - 0.1, 0.5)) * (1 - sm(t, T.septum - 0.05, 0.3));
  const septumVis = 1 - cut;
  const wallColorQ = Math.round(sm(t, T.thick - 0.3, 0.5) * 4) / 4;
  const lvColor = raw(mixHex(P0.vent, P0.ventDeep, wallColorQ));
  const rvColor = raw(mixHex(P0.vent, P0.ventPale, wallColorQ));
  return (
    <>
      {/* khối cơ: các tâm thất liền một mảnh; trong suốt khi cần xem bên trong; ẩn khi bổ ngang */}
      <Pop t={t} ta={T.block - 0.25} from={[0, 6, 2]} pivot={PIV} dur={0.7}>
        <Shell geo={vent} color={C.vent} rimColor={C.ventRim} g={g} op={1 - cut} castShadow />
      </Pop>
      {cut > 0.01 && (
        <group scale={cut}>
          <ToonMesh geometry={wall.lv} color={lvColor} rimColor={C.ventDeepRim} outline={3} />
          <ToonMesh geometry={wall.rv} color={rvColor} rimColor={C.ventPaleRim} outline={3} />
          <ToonMesh geometry={caps.lv} color={C.cut} rimColor={C.cut} outline={0} />
          <ToonMesh geometry={caps.rv} color={C.cut} rimColor={C.cut} outline={0} />
        </group>
      )}
      {/* một khoang lẫn máu */}
      {oneK > 0.01 && t > T.oneCavity - 0.2 && (
        <group scale={oneK}>
          <ToonMesh geometry={one} color={C.mixed} rimColor={C.mixedRim} opacity={0.85} rim={1} outline={0} renderOrder={1} />
        </group>
      )}
      <MixedBlood t={t} />
      {/* vách */}
      <Pop t={t} ta={T.septum - 0.1} from={[0, 0, 0]} pivot={V(-0.3, -0.3, 0.3)} dur={0.7}>
        <group scale={septumVis}>
          <ToonMesh geometry={septum} color={C.septum} rimColor={C.septumRim} outline={3} opacity={1} />
        </group>
      </Pop>
      <Fills t={t} />
      {/* tâm nhĩ */}
      <Pop t={t} ta={T.atria - 0.55} from={[-3, 5, 0]} pivot={PIV} dur={0.7}>
        <Shell geo={atria.ra} color={C.atria} rimColor={C.atriaRim} g={g} op={1 - cut} castShadow />
      </Pop>
      <Pop t={t} ta={T.atria - 0.3} from={[3, 5, -2]} pivot={PIV} dur={0.7}>
        <Shell geo={atria.la} color={C.atria} rimColor={C.atriaRim} g={g} op={1 - cut} castShadow />
      </Pop>
      <Valves t={t} g={g} />
      <Vessels t={t} g={g} />
      <Coronaries t={t} g={g} />
      <Node t={t} />
      <Blood t={t} />
      <Lungs t={t} />
    </>
  );
};

/* ---------- trái tim nguyên vẹn có mặt (đoạn mở đầu) ---------- */
export const HookHeart = ({t}: {t: number}) => {
  const leave = S(2) - 0.15;
  if (t > leave + 1.6) return null;
  const inK = Math.max(0.0001, pop(t, 0.1, 0.6));
  const away = sm(t, leave, 0.7);
  const k = inK * (1 - away);
  const th = thump(t);
  const bounce = 0.1 * Math.abs(Math.sin(t * 2.4));
  const v = VESS();
  const vent = G.ventWhole();
  const atria = G.atriaClosed();
  const ventScale = 1 + 0.06 * th;
  return (
    <group position={[0, -1.6 + bounce + 3.6 * away * away, 0.3]} rotation={[0, Math.sin(t * 0.9) * 0.3, G.HEART_TILT + 0.03 * Math.sin(t * 2.6)]} scale={k * 0.7 * ventScale}>
      <ToonMesh geometry={vent} color={C.vent} rimColor={C.ventRim} outline={5} castShadow />
      <ToonMesh geometry={atria.ra} color={C.atria} rimColor={C.atriaRim} outline={5} />
      <ToonMesh geometry={atria.la} color={C.atria} rimColor={C.atriaRim} outline={5} />
      <ToonMesh geometry={v.aorta} color={C.aorta} rimColor={C.aortaRim} outline={4} />
      {v.branches.map((b, i) => (
        <ToonMesh key={i} geometry={b} color={C.aorta} rimColor={C.aortaRim} outline={3} />
      ))}
      <ToonMesh geometry={v.pulm} color={C.artery} rimColor={C.arteryRim} outline={4} />
      <ToonMesh geometry={v.paR} color={C.artery} rimColor={C.arteryRim} outline={4} />
      <ToonMesh geometry={v.paL} color={C.artery} rimColor={C.arteryRim} outline={4} />
      <ToonMesh geometry={v.svc} color={C.vein} rimColor={C.veinRim} outline={4} />
      <ToonMesh geometry={v.ivc} color={C.vein} rimColor={C.veinRim} outline={4} />
      <group position={[-0.1, -0.5, 1.8]}>
        <Face t={t} mood="ngac" z={0} scale={1.45} />
      </group>
    </group>
  );
};
