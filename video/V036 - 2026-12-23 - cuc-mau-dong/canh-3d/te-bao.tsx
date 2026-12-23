/* Vật liệu chung, tế bào máu chảy trong lòng ống và bộ lắp ráp cục máu đông (tiểu cầu → nút → lưới fibrin → hồng cầu bị bẫy → tan / vỡ ra).
   Cục máu dùng chung cho mọi cảnh (vết đứt, cục máu sai chỗ, mảng bám, tĩnh mạch chân, tim, mảnh vỡ); chỉ khác mốc thời gian và chỗ bám.
   Tế bào và tiểu cầu không có mắt hay mặt: chỉ là hình khối. Mọi vị trí là hàm thuần của t. */
import {useMemo} from 'react';
import * as THREE from 'three';
import {buildDisc, buildRbc, buildSpiky, mulberry} from './hinh';
import {clamp01, sm, smooth} from './moc';

/* ---------- vật liệu ---------- */
export const wet = (color: string, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.2, ...extra});
const emi = (c: string) => new THREE.Color(c);

export const useMats = () =>
  useMemo(
    () => ({
      rbc: wet('#E02634', {roughness: 0.35, emissive: emi('#9A0D1A'), emissiveIntensity: 0.55}),
      rbcVein: wet('#A02440', {roughness: 0.4, emissive: emi('#5A0C24'), emissiveIntensity: 0.5}),
      plt: wet('#B7A4F4', {roughness: 0.35, emissive: emi('#5B48A8'), emissiveIntensity: 0.45}),
      pltAct: wet('#FFA8E6', {roughness: 0.3, emissive: emi('#B02F95'), emissiveIntensity: 0.65}),
      fibrin: new THREE.MeshStandardMaterial({color: '#FFF1E2', roughness: 0.5, emissive: emi('#C9B09C'), emissiveIntensity: 0.55}),
      dust: new THREE.MeshBasicMaterial({color: '#FFC9C9', transparent: true, opacity: 0.85, depthWrite: false}),
      glow: new THREE.MeshBasicMaterial({color: '#FF4B3E', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
      wall: new THREE.MeshPhysicalMaterial({color: '#FFFFFF', vertexColors: true, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.25, side: THREE.DoubleSide, emissive: emi('#5C0F1E'), emissiveIntensity: 0.55}),
      tearDark: new THREE.MeshBasicMaterial({color: '#2A0610', transparent: true, side: THREE.DoubleSide, depthWrite: false}),
      tearRim: new THREE.MeshBasicMaterial({color: '#FF7A6E', transparent: true, side: THREE.DoubleSide, depthWrite: false}),
      plaque: wet('#EAC768', {roughness: 0.5, clearcoat: 0.5, emissive: emi('#7A5A10'), emissiveIntensity: 0.3}),
      plaqueCore: wet('#D68E1E', {roughness: 0.45, emissive: emi('#8A4A00'), emissiveIntensity: 0.5}),
    }),
    [],
  );
export type Mats = ReturnType<typeof useMats>;

export const GEO = {
  sphere: new THREE.SphereGeometry(1, 18, 12),
  small: new THREE.SphereGeometry(1, 8, 6),
  cylinder: new THREE.CylinderGeometry(1, 1, 1, 5, 1).translate(0, 0.5, 0),
  rbc: buildRbc(1),
  disc: buildDisc(1),
  spiky: buildSpiky(1),
};
const Y = new THREE.Vector3(0, 1, 0);
const dummy = new THREE.Object3D();
const q1 = new THREE.Quaternion();

/** Bảng quãng đường chảy tích luỹ theo thời gian, để tốc độ đổi theo t mà vị trí vẫn là hàm thuần của t */
export const makeDist = (speed: (t: number) => number, tEnd = 100) => {
  const dt = 1 / 30;
  const n = Math.ceil(tEnd / dt) + 2;
  const arr = new Float32Array(n);
  for (let i = 1; i < n; i++) arr[i] = arr[i - 1] + speed(i * dt) * dt;
  return (t: number) => {
    const x = Math.max(0, t) / dt;
    const i = Math.min(n - 2, Math.floor(x));
    return arr[i] + (arr[i + 1] - arr[i]) * (x - i);
  };
};

/* ---------- hồng cầu chảy trong ống dọc trục X (ống bán kính R, dài 2L) ---------- */
export type FlowSpec = {n: number; seed: number; L: number; dist: (t: number) => number; radius: (x: number, t: number) => number; R: number; lane?: number; size?: number; vis?: (t: number) => number; vein?: boolean; every?: number};
export const Flow = ({t, spec, mats}: {t: number; spec: FlowSpec; mats: Mats}) => {
  const {n, seed, L, dist, radius, R, lane = 0.62, size = 0.34, vis = () => 1} = spec;
  const cells = useMemo(() => {
    const rnd = mulberry(seed);
    return Array.from({length: n}, () => ({ph: rnd(), a: rnd() * 6.28, u: Math.sqrt(rnd()), s: 0.85 + rnd() * 0.3, tilt: rnd() * 6.28, spin: 0.6 + rnd() * 1.4}));
  }, [n, seed]);
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.rbc, spec.vein ? mats.rbcVein : mats.rbc, n);
    m.frustumCulled = false;
    m.renderOrder = 5;
    return m;
  }, [mats, n, spec.vein]);
  const v = vis(t);
  const d = dist(t);
  cells.forEach((c, i) => {
    const x = (((c.ph + d / (2 * L)) % 1) + 1) % 1 * (2 * L) - L;
    const k = (radius(x, t) / R) * lane * c.u;
    dummy.position.set(x, Math.sin(c.a) * k * R, Math.cos(c.a) * k * R);
    dummy.rotation.set(c.tilt + t * c.spin * 0.6, c.a, c.tilt * 0.5 + t * c.spin * 0.4);
    // mờ dần ở hai đầu ống để không hiện đột ngột
    const edge = clamp01((L - Math.abs(x)) / 2);
    dummy.scale.setScalar(size * c.s * v * edge);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return v > 0.01 ? <primitive object={mesh} /> : null;
};

/* ---------- cục máu đông ---------- */
export type ClotSpec = {
  anchor: [number, number, number];
  /** hướng dòng chảy, hướng vào lòng mạch, hướng còn lại (đơn vị) */
  tx: [number, number, number];
  nrm: [number, number, number];
  bt: [number, number, number];
  /** bán trục: dọc dòng, cao, ngang */
  rx: number;
  ry: number;
  rz: number;
  nPlt: number;
  nRbc: number;
  nFib: number;
  nDecoy: number;
  /** tiểu cầu bay trong dòng máu từ lúc này; spike = lúc đổi hình; stick = lúc bám vào nút */
  appear: number;
  spike: [number, number];
  stick: [number, number];
  fib: [number, number];
  rbc: [number, number];
  speed: number;
  seed: number;
  /** quãng đường (theo hướng dòng) mà tiểu cầu hiện ra trước khi tới chỗ bám; mặc định 3,4 */
  lead?: number;
  /** tan thành hạt (dọn dẹp) */
  dissolve?: [number, number];
  /** một mảnh vỡ ra rồi trôi theo dòng */
  tBreak?: number;
  /** hồng cầu dùng màu tĩnh mạch */
  vein?: boolean;
  size?: number;
};

type Elem = {a: number; c: number; h: number; lane: [number, number, number]; ts: number; ph: number; piece: boolean; delay: number; kind: 'plt' | 'rbc'; spike: number; nx: number; ny: number; nz: number};
const v3 = (a: [number, number, number]) => new THREE.Vector3(a[0], a[1], a[2]);

const buildClot = (s: ClotSpec) => {
  const rnd = mulberry(s.seed);
  const mk = (kind: 'plt' | 'rbc', n: number, win: [number, number], hScale: number): Elem[] => {
    const arr: Elem[] = [];
    for (let i = 0; i < n; i++) {
      const ang = rnd() * 6.283;
      const u = Math.sqrt(rnd());
      const a = Math.cos(ang) * u * s.rx * (kind === 'rbc' ? 0.82 : 1);
      const c = Math.sin(ang) * u * s.rz * (kind === 'rbc' ? 0.82 : 1);
      const hmax = s.ry * Math.sqrt(Math.max(0, 1 - (a / s.rx) ** 2 - (c / s.rz) ** 2));
      const h = hmax * hScale * (0.18 + 0.82 * Math.pow(rnd(), 0.65)) + 0.05;
      const nl = Math.hypot(a / (s.rx * s.rx), h / (s.ry * s.ry), c / (s.rz * s.rz)) || 1;
      arr.push({
        a, c, h, kind,
        lane: [0, (0.3 + rnd() * (s.ry + 0.6)), (rnd() - 0.5) * s.rz * 1.6],
        ts: 0, ph: rnd() * 6.28, piece: false, delay: rnd(), spike: 0,
        nx: a / (s.rx * s.rx) / nl, ny: h / (s.ry * s.ry) / nl, nz: c / (s.rz * s.rz) / nl,
      });
    }
    // dưới thấp bám trước, trên cao bám sau
    arr.sort((p, q) => p.h + (rnd() - 0.5) * 0.3 * s.ry - (q.h + (rnd() - 0.5) * 0.3 * s.ry));
    arr.forEach((e, i) => {
      e.ts = win[0] + ((win[1] - win[0]) * (i + rnd() * 0.6)) / Math.max(1, n);
      e.spike = Math.min(s.spike[0] + (s.spike[1] - s.spike[0]) * rnd(), e.ts - 0.35);
    });
    return arr;
  };
  const plt = mk('plt', s.nPlt, s.stick, 1);
  const rbc = mk('rbc', s.nRbc, s.rbc, 0.62);
  if (s.tBreak !== undefined) {
    // mảnh vỡ ra: các phần tử ở phía hạ lưu và phía trên của cục
    for (const e of [...plt, ...rbc]) e.piece = e.a > s.rx * 0.05 && e.h > s.ry * 0.28;
  }
  const decoys = Array.from({length: s.nDecoy}, () => ({x0: rnd(), y: 0.4 + rnd() * (s.ry + 0.9), z: (rnd() - 0.5) * s.rz * 2.4, ph: rnd() * 6.28, sp: rnd(), spike: s.spike[0] + (s.spike[1] - s.spike[0]) * rnd()}));
  // sợi fibrin nối các phần tử gần nhau
  const nodes = [...plt, ...rbc].map((e) => ({a: e.a, h: e.h, c: e.c}));
  const edges: {i: number; j: number; tg: number}[] = [];
  const seen = new Set<string>();
  const dist2 = (p: (typeof nodes)[0], q: (typeof nodes)[0]) => (p.a - q.a) ** 2 + (p.h - q.h) ** 2 + (p.c - q.c) ** 2;
  nodes.forEach((p, i) => {
    const near = nodes.map((q, j) => ({j, d: j === i ? 1e9 : dist2(p, q)})).sort((x, y) => x.d - y.d).slice(0, 3);
    for (const {j} of near) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push({i, j, tg: 0});
      }
    }
  });
  for (let k = 0; k < Math.floor(s.nFib * 0.35); k++) {
    const i = Math.floor(rnd() * nodes.length);
    const j = Math.floor(rnd() * nodes.length);
    if (i !== j) edges.push({i, j, tg: 0});
  }
  const fibs = edges.slice(0, s.nFib).map((e) => ({...e, tg: s.fib[0] + (s.fib[1] - s.fib[0]) * rnd(), w: 0.7 + rnd() * 0.6, piece: false, delay: rnd()}));
  if (s.tBreak !== undefined) for (const f of fibs) f.piece = (plt[f.i] ?? rbc[f.i - plt.length])?.piece === true;
  const parts = Array.from({length: 70}, () => ({src: Math.floor(rnd() * (plt.length + rbc.length)), dy: (rnd() - 0.5), dz: (rnd() - 0.5), sp: 0.5 + rnd(), s: 0.03 + rnd() * 0.03}));
  return {plt, rbc, decoys, fibs, nodes, parts};
};

/** Độ trôi của mảnh vỡ ra (cục tăng tốc rồi theo dòng); trả về [dọc dòng, nhấc lên] */
export const pieceOffset = (s: ClotSpec, t: number): [number, number] => {
  if (s.tBreak === undefined) return [0, 0];
  const dt = Math.max(0, t - s.tBreak);
  const vmax = s.speed * 1.35;
  return [vmax * (dt - (1 - Math.exp(-dt * 1.2)) / 1.2), 0.75 * (1 - Math.exp(-dt * 1.6))];
};

const _p = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _ln = new THREE.Vector3();
const DATA = new WeakMap<ClotSpec, ReturnType<typeof buildClot>>();
export const clotData = (s: ClotSpec) => {
  let d = DATA.get(s);
  if (!d) DATA.set(s, (d = buildClot(s)));
  return d;
};
const FR = new WeakMap<ClotSpec, {tx: THREE.Vector3; nrm: THREE.Vector3; bt: THREE.Vector3; anchor: THREE.Vector3}>();
const frameOf = (s: ClotSpec) => {
  let f = FR.get(s);
  if (!f) FR.set(s, (f = {tx: v3(s.tx), nrm: v3(s.nrm), bt: v3(s.bt), anchor: v3(s.anchor)}));
  return f;
};
/** Vị trí một phần tử cục máu: bay trong dòng máu tới giờ bám, rồi trượt vào chỗ của nó (kể cả khi bị bứt ra và trôi theo dòng) */
const placeElem = (spec: ClotSpec, e: Elem, t: number, out: THREE.Vector3, glide = 0.7) => {
  const {tx, nrm, bt, anchor} = frameOf(spec);
  out.copy(anchor).addScaledVector(tx, e.a).addScaledVector(nrm, e.h).addScaledVector(bt, e.c);
  if (e.piece && t > (spec.tBreak ?? 1e9)) {
    const [dx, lift] = pieceOffset(spec, t);
    out.addScaledVector(tx, dx).addScaledVector(nrm, lift);
  }
  if (t < e.ts + glide) {
    const g = smooth(clamp01((t - e.ts) / glide));
    const lane = _ln.copy(anchor).addScaledVector(nrm, e.lane[1]).addScaledVector(bt, e.lane[2]).addScaledVector(tx, -spec.speed * Math.max(0, e.ts - t));
    out.lerpVectors(lane, out, g);
  }
  return out;
};
const decoyAt = (spec: ClotSpec, e: ReturnType<typeof buildClot>['decoys'][0], t: number, out: THREE.Vector3) => {
  const {tx, nrm, bt, anchor} = frameOf(spec);
  const span = 9;
  const x = ((((e.x0 + (spec.speed * (t - spec.appear)) / span) % 1) + 1) % 1) * span - span / 2 + 0.5;
  return out.copy(anchor).addScaledVector(tx, x).addScaledVector(nrm, e.y).addScaledVector(bt, e.z);
};
/** Điểm neo cho nhãn: tiểu cầu trôi (decoy i), tiểu cầu trong nút (plt i), hồng cầu bị bẫy (rbc i), điểm giữa một sợi fibrin (fib i) */
export const elemPoint = (spec: ClotSpec, kind: 'decoy' | 'plt' | 'rbc' | 'fib', i: number, t: number, out = new THREE.Vector3()) => {
  const d = clotData(spec);
  if (kind === 'decoy') return decoyAt(spec, d.decoys[i % d.decoys.length], t, out);
  if (kind === 'plt') return placeElem(spec, d.plt[i % d.plt.length], t, out);
  if (kind === 'rbc') return placeElem(spec, d.rbc[i % d.rbc.length], t, out);
  const f = d.fibs[i % d.fibs.length];
  const ea = f.i < d.plt.length ? d.plt[f.i] : d.rbc[f.i - d.plt.length];
  const eb = f.j < d.plt.length ? d.plt[f.j] : d.rbc[f.j - d.plt.length];
  return placeElem(spec, ea, t, out).add(placeElem(spec, eb, t, _tmp)).multiplyScalar(0.5);
};
const _tmp = new THREE.Vector3();

export const Clot = ({t, spec, mats, glide = 0.7}: {t: number; spec: ClotSpec; mats: Mats; glide?: number}) => {
  const data = clotData(spec);
  const meshes = useMemo(() => {
    const mk = (g: THREE.BufferGeometry, m: THREE.Material, n: number, ro = 6) => {
      const x = new THREE.InstancedMesh(g, m, n);
      x.frustumCulled = false;
      x.renderOrder = ro;
      return x;
    };
    return {
      disc: mk(GEO.disc, mats.plt, spec.nPlt + spec.nDecoy),
      spiky: mk(GEO.spiky, mats.pltAct, spec.nPlt + spec.nDecoy),
      rbc: mk(GEO.rbc, spec.vein ? mats.rbcVein : mats.rbc, spec.nRbc + 1),
      fib: mk(GEO.cylinder, mats.fibrin, Math.max(1, spec.nFib)),
      dust: mk(GEO.small, mats.dust, 70, 7),
      glow: mk(GEO.sphere, mats.glow, 1, 9),
    };
  }, [mats, spec]);
  const tx = useMemo(() => v3(spec.tx), [spec]);
  const nrm = useMemo(() => v3(spec.nrm), [spec]);
  const bt = useMemo(() => v3(spec.bt), [spec]);
  const anchor = useMemo(() => v3(spec.anchor), [spec]);
  const sz = spec.size ?? 1;
  const [pDx, pLift] = pieceOffset(spec, t);
  const dis = spec.dissolve;
  const slot = (e: {a: number; h: number; c: number}, out: THREE.Vector3) => out.copy(anchor).addScaledVector(tx, e.a).addScaledVector(nrm, e.h).addScaledVector(bt, e.c);
  const place = (e: Elem, out: THREE.Vector3) => placeElem(spec, e, t, out, glide);
  const appearAt = (e: Elem) => e.ts - (spec.lead ?? 3.4) / spec.speed;
  const disScale = (e: {delay: number}) => (dis ? 1 - sm(t, dis[0] + e.delay * Math.max(0.1, dis[1] - dis[0] - 0.9), 0.9) : 1);

  let nd = 0;
  let ns = 0;
  data.plt.forEach((e) => {
    const vis = sm(t, appearAt(e), 0.35) * disScale(e);
    if (vis < 0.005) return;
    place(e, _p);
    const stuck = clamp01((t - e.ts) / glide);
    const spikeP = sm(t, e.spike, 0.35);
    // nằm áp mặt vòm khi đã bám; còn đang bay thì lật theo dòng
    q1.setFromUnitVectors(Y, _b.set(0, 0, 0).addScaledVector(tx, e.nx).addScaledVector(nrm, e.ny).addScaledVector(bt, e.nz).normalize());
    dummy.position.copy(_p);
    dummy.quaternion.copy(q1);
    if (stuck < 1) dummy.rotateOnAxis(new THREE.Vector3(1, 0.3, 0.5).normalize(), (1 - stuck) * (t * 2 + e.ph));
    const base = 0.2 * sz;
    // đĩa nhỏ lại khi gai mọc ra (có nảy nhẹ)
    const pop = 1 + 0.35 * Math.sin(Math.PI * clamp01((t - e.spike) / 0.35)) * (spikeP < 1 ? 1 : 0);
    dummy.scale.setScalar(base * vis * (1 - spikeP) * 1.0);
    dummy.updateMatrix();
    meshes.disc.setMatrixAt(nd++, dummy.matrix);
    dummy.scale.setScalar(base * vis * spikeP * 1.25 * pop);
    dummy.updateMatrix();
    meshes.spiky.setMatrixAt(ns++, dummy.matrix);
  });
  data.decoys.forEach((e) => {
    const vis = sm(t, spec.appear, 0.4) * disScale({delay: e.ph / 6.3});
    if (vis < 0.005) return;
    const span = 9;
    const x = ((((e.x0 + (spec.speed * (t - spec.appear)) / span) % 1) + 1) % 1) * span - span / 2 + 0.5;
    _p.copy(anchor).addScaledVector(tx, x).addScaledVector(nrm, e.y).addScaledVector(bt, e.z);
    dummy.position.copy(_p);
    dummy.rotation.set(t * 1.7 + e.ph, e.ph, t * 1.1);
    const spikeP = sm(t, e.spike, 0.35);
    const edge = clamp01((span / 2 - Math.abs(x)) / 1.2);
    dummy.scale.setScalar(0.2 * sz * vis * edge * (1 - spikeP));
    dummy.updateMatrix();
    meshes.disc.setMatrixAt(nd++, dummy.matrix);
    dummy.scale.setScalar(0.2 * sz * vis * edge * spikeP * 1.25);
    dummy.updateMatrix();
    meshes.spiky.setMatrixAt(ns++, dummy.matrix);
  });
  for (let i = nd; i < spec.nPlt + spec.nDecoy; i++) {
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    meshes.disc.setMatrixAt(i, dummy.matrix);
  }
  for (let i = ns; i < spec.nPlt + spec.nDecoy; i++) {
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    meshes.spiky.setMatrixAt(i, dummy.matrix);
  }
  meshes.disc.instanceMatrix.needsUpdate = true;
  meshes.spiky.instanceMatrix.needsUpdate = true;

  let nr = 0;
  data.rbc.forEach((e) => {
    const vis = sm(t, appearAt(e), 0.35) * disScale(e);
    if (vis < 0.005) return;
    place(e, _p);
    dummy.position.copy(_p);
    dummy.rotation.set(e.ph, e.ph * 2 + t * 0.4 * (1 - clamp01((t - e.ts) / glide)), e.ph * 0.5);
    dummy.scale.setScalar(0.34 * sz * vis);
    dummy.updateMatrix();
    meshes.rbc.setMatrixAt(nr++, dummy.matrix);
  });
  for (let i = nr; i < spec.nRbc + 1; i++) {
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    meshes.rbc.setMatrixAt(i, dummy.matrix);
  }
  meshes.rbc.instanceMatrix.needsUpdate = true;

  // sợi fibrin mọc dần từ phần tử này sang phần tử kia
  const fibNode = (i: number, out: THREE.Vector3) => {
    const e = i < data.plt.length ? data.plt[i] : data.rbc[i - data.plt.length];
    return place(e, out);
  };
  data.fibs.forEach((f, k) => {
    const grow = sm(t, f.tg, 0.55) * disScale(f);
    const ea = f.i < data.plt.length ? data.plt[f.i] : data.rbc[f.i - data.plt.length];
    const eb = f.j < data.plt.length ? data.plt[f.j] : data.rbc[f.j - data.plt.length];
    // sợi chỉ có khi cả hai đầu đã bám
    const ready = t > Math.max(ea.ts, eb.ts) - 0.2 ? 1 : 0;
    if (grow < 0.005 || !ready) {
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      meshes.fib.setMatrixAt(k, dummy.matrix);
      return;
    }
    fibNode(f.i, _a);
    fibNode(f.j, _b);
    const d = _p.subVectors(_b, _a);
    const len = d.length();
    dummy.position.copy(_a);
    dummy.quaternion.setFromUnitVectors(Y, d.normalize());
    dummy.scale.set(0.012 * sz * f.w * grow, len * grow, 0.012 * sz * f.w * grow);
    dummy.updateMatrix();
    meshes.fib.setMatrixAt(k, dummy.matrix);
  });
  for (let k = data.fibs.length; k < Math.max(1, spec.nFib); k++) {
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    meshes.fib.setMatrixAt(k, dummy.matrix);
  }
  meshes.fib.instanceMatrix.needsUpdate = true;

  // hạt bụi khi tan
  data.parts.forEach((p, k) => {
    const e = [...data.plt, ...data.rbc][p.src % (data.plt.length + data.rbc.length)];
    if (!dis || !e) {
      dummy.scale.setScalar(0);
    } else {
      const td = dis[0] + e.delay * Math.max(0.1, dis[1] - dis[0] - 0.9) + 0.45;
      const dt = t - td;
      if (dt < 0 || dt > 2.6) dummy.scale.setScalar(0);
      else {
        slot(e, _p);
        _p.addScaledVector(tx, spec.speed * 0.55 * dt * p.sp).addScaledVector(bt, p.dz * 0.5 * dt).addScaledVector(nrm, p.dy * 0.4 * dt);
        dummy.position.copy(_p);
        dummy.scale.setScalar(p.s * sz * Math.sin(Math.PI * clamp01(dt / 2.6)) * 1.5);
      }
    }
    dummy.updateMatrix();
    meshes.dust.setMatrixAt(k, dummy.matrix);
  });
  meshes.dust.instanceMatrix.needsUpdate = true;

  // quầng sáng quanh mảnh vỡ để nổi bật khi trôi
  if (spec.tBreak !== undefined && t > spec.tBreak - 0.15) {
    slot({a: spec.rx * 0.5, h: spec.ry * 0.65, c: 0}, _p);
    _p.addScaledVector(tx, pDx).addScaledVector(nrm, pLift);
    dummy.position.copy(_p);
    dummy.quaternion.identity();
    const pulse = 1 + 0.12 * Math.sin(t * 9);
    dummy.scale.setScalar(spec.rx * 0.62 * pulse * sm(t, spec.tBreak - 0.15, 0.3));
    mats.glow.opacity = 0.34;
  } else dummy.scale.setScalar(0);
  dummy.updateMatrix();
  meshes.glow.setMatrixAt(0, dummy.matrix);
  meshes.glow.instanceMatrix.needsUpdate = true;

  return (
    <>
      <primitive object={meshes.disc} />
      <primitive object={meshes.spiky} />
      <primitive object={meshes.rbc} />
      <primitive object={meshes.fib} />
      <primitive object={meshes.dust} />
      <primitive object={meshes.glow} />
    </>
  );
};

/** Điểm giữa mảnh vỡ ở thời điểm t (cho máy quay đi theo và nhãn) */
export const clotPoint = (s: ClotSpec, t: number, fa: number, fh: number, fc: number, piece = false, out = new THREE.Vector3()) => {
  out.set(s.anchor[0], s.anchor[1], s.anchor[2]);
  out.addScaledVector(_a.set(...s.tx), fa * s.rx).addScaledVector(_b.set(...s.nrm), fh * s.ry).addScaledVector(_p.set(...s.bt), fc * s.rz);
  if (piece) {
    const [dx, lift] = pieceOffset(s, t);
    out.addScaledVector(_a.set(...s.tx), dx).addScaledVector(_b.set(...s.nrm), lift);
  }
  return out;
};
