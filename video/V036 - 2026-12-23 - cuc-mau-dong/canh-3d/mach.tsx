/* Thế giới "trong lòng mạch" của V036: ống mạch cắt dọc (nhìn từ phía trước, thấy mặt trong của nửa thành sau), trục dòng chảy là X, bán kính R.
   Bốn dạng nội dung dùng chung ống và bộ lắp ráp cục máu (te-bao.tsx):
   - 'vet': vết rách ở thành sau, mạch co hẹp, nút tiểu cầu, lưới fibrin, hồng cầu bị bẫy, tan (s3-s6);
   - 'tu-do': cục máu hình thành giữa lòng mạch lành, không vết thương (s7);
   - 'mang-bam': mảng bám trên sàn động mạch nứt ra, tiểu cầu kéo đến, cục máu mọc trên mảng bám (s8);
   - 'vo': cục máu lớn đã thành, một mảnh bứt ra trôi theo dòng (đầu s11). */
import {useMemo} from 'react';
import * as THREE from 'three';
import {Luoi, buildBlob, mulberry} from './hinh';
import {Clot, Flow, GEO, makeDist, type ClotSpec, type FlowSpec, type Mats} from './te-bao';
import {S, T, E, clamp01, keyed, sm, win, type Mach} from './moc';

export const R = 2;
export const L = 12;
const PL_Z = -R + 0.3; // tâm các lớp của mảng bám (sát thành sau)
const CUT = 1.15; // cung bị cắt bỏ quanh hướng nhìn (rad)
const ROWS = 72;
const COLS = 41;

/* ---------- bán kính ống theo vị trí và thời gian ---------- */
/** Mức co mạch (0..1) tại vết rách: co hẹp từ "co", nhả sau khi cục máu đã tan */
export const coMach = (t: number) => sm(t, T.co, 1.2) * (1 - sm(t, T.tan + 1.5, 1.0));
export const radiusAt = (x: number, t: number, kind: Mach) => (kind === 'vet' ? R * (1 - 0.38 * coMach(t) * Math.exp(-((x / 2.6) ** 2))) : R);
/** Bán kính thành tại vết rách khi đã co (chỗ bám của nút tiểu cầu) */
export const R_VET = R * (1 - 0.38);

/* ---------- các mốc cục máu ---------- */
const X: [number, number, number] = [1, 0, 0];
const UP: [number, number, number] = [0, 1, 0];
const Z: [number, number, number] = [0, 0, 1];
export const VET: ClotSpec = {
  anchor: [0, 0, -R_VET], tx: X, nrm: Z, bt: UP, rx: 1.0, ry: 0.62, rz: 0.85,
  nPlt: 40, nRbc: 12, nFib: 90, nDecoy: 14,
  appear: T.tieu, spike: [T.doi, T.doi + 0.9], stick: [T.dinh + 0.1, T.nut + 0.1], fib: [T.soi, T.luoi + 0.5], rbc: [T.giu + 0.5, T.hong + 0.7],
  speed: 1.6, seed: 7, dissolve: [T.tan - 0.4, T.don - 0.4],
};
export const TU_DO: ClotSpec = {
  anchor: [0.2, -R, 0], tx: X, nrm: UP, bt: Z, rx: 1.3, ry: 1.0, rz: 1.0,
  nPlt: 34, nRbc: 14, nFib: 80, nDecoy: 8,
  appear: S(7) + 0.1, spike: [S(7) + 0.6, S(7) + 1.4], stick: [T.cuc7 + 0.5, T.trong7 + 0.4], fib: [T.trong7 - 0.4, T.trong7 + 1.3], rbc: [T.trong7 - 0.2, T.trong7 + 1.4],
  speed: 1.6, lead: 1.6, seed: 13,
};
export const MANG_BAM: ClotSpec = {
  anchor: [0, 0, PL_Z + 0.77], tx: X, nrm: Z, bt: UP, rx: 0.85, ry: 0.65, rz: 0.5,
  nPlt: 36, nRbc: 12, nFib: 80, nDecoy: 10,
  appear: T.tieu8, spike: [T.tieu8 + 0.3, T.tieu8 + 1.0], stick: [T.tieu8 + 1.0, T.moc8 + 0.3], fib: [T.cuc8 + 0.1, T.cuc8 + 1.3], rbc: [T.cuc8 + 0.3, T.cuc8 + 1.4],
  speed: 1.8, lead: 1.6, seed: 21,
};
export const VO: ClotSpec = {
  anchor: [-0.6, -R, 0], tx: X, nrm: UP, bt: Z, rx: 1.5, ry: 1.25, rz: 1.1,
  nPlt: 44, nRbc: 18, nFib: 110, nDecoy: 0,
  appear: S(11) - 9, spike: [S(11) - 8.4, S(11) - 7.8], stick: [S(11) - 7.0, S(11) - 5.4], fib: [S(11) - 6.0, S(11) - 4.6], rbc: [S(11) - 6.0, S(11) - 4.8],
  speed: 1.8, seed: 31, tBreak: T.vo,
};
export const SPECS: Record<Mach, ClotSpec> = {vet: VET, 'tu-do': TU_DO, 'mang-bam': MANG_BAM, vo: VO};

/* ---------- dòng chảy theo từng dạng ---------- */
const DIST: Record<Mach, (t: number) => number> = {
  vet: makeDist((t) => 1.6 + 0.25 * sm(t, T.co, 1.2)),
  'tu-do': makeDist(() => 1.6),
  'mang-bam': makeDist(() => 1.8),
  vo: makeDist(() => 1.8),
};
const flowSpec = (kind: Mach): FlowSpec => {
  const vis = kind === 'vet' ? (t: number) => 1 - 0.0 * t : kind === 'mang-bam' ? (t: number) => 1 - 0.55 * sm(t, T.tieu8 + 1.4, 1.2) : () => 1;
  return {n: kind === 'vo' ? 26 : 38, seed: 5 + kind.length, L, dist: DIST[kind], radius: (x, t) => radiusAt(x, t, kind), R, lane: kind === 'vet' ? 0.66 : 0.6, vis};
};
const FLOWS = (['vet', 'tu-do', 'mang-bam', 'vo'] as Mach[]).reduce((o, k) => ({...o, [k]: flowSpec(k)}), {} as Record<Mach, FlowSpec>);

/* ---------- ống mạch ---------- */
const PALETTE: Record<Mach, [number, number, number]> = {vet: [1.0, 0.56, 0.6], 'tu-do': [1.0, 0.66, 0.68], 'mang-bam': [1.0, 0.46, 0.5], vo: [1.0, 0.5, 0.54]};
const useTube = () => useMemo(() => new Luoi(ROWS, COLS), []);
const updateTube = (tube: Luoi, t: number, kind: Mach) => {
  const base = PALETTE[kind];
  for (let i = 0; i < ROWS; i++) {
    const x = -L + (2 * L * i) / (ROWS - 1);
    const r = radiusAt(x, t, kind);
    // vòng cơ nhẹ dọc ống và đốm nhỏ để thành mạch không phẳng
    const band = 0.93 + 0.07 * Math.sin(x * 2.6);
    for (let j = 0; j < COLS; j++) {
      const th = CUT + ((2 * Math.PI - 2 * CUT) * j) / (COLS - 1);
      tube.set(i, j, x, r * Math.sin(th), r * Math.cos(th));
      const n = 0.94 + 0.06 * Math.sin(x * 5.3 + th * 7) * Math.cos(th * 3 + x);
      const f = band * n;
      tube.setColor(i, j, base[0] * f, base[1] * f, base[2] * f);
    }
  }
  tube.finish();
};

/* ---------- vết rách ở thành sau ---------- */
const jag = (seed: number, n: number, rx: number, ry: number, k: number) => {
  const rnd = mulberry(seed);
  const s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = (0.62 + rnd() * 0.5) * (i % 2 === 0 ? 1.0 : 0.72) * k;
    const x = Math.cos(a) * r * rx;
    const y = Math.sin(a) * r * ry;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return new THREE.ShapeGeometry(s);
};
const TEAR_RIM = jag(3, 12, 1.0, 0.62, 0.78);
const TEAR_DARK = jag(3, 12, 1.0, 0.62, 0.55);

const Tear = ({t, mats}: {t: number; mats: Mats}) => {
  const heal = 1 - sm(t, T.lanh + 0.1, 1.7);
  if (heal < 0.01) return null;
  const z = -radiusAt(0, t, 'vet') + 0.014;
  const pulse = 0.65 + 0.35 * Math.sin(t * 6);
  mats.tearRim.opacity = (0.55 + 0.35 * pulse * (1 - sm(t, T.nut, 0.6))) * heal;
  mats.tearDark.opacity = 0.95 * heal;
  return (
    <group position={[0, 0, z]} scale={heal}>
      <mesh geometry={TEAR_RIM} material={mats.tearRim} renderOrder={4} />
      <mesh geometry={TEAR_DARK} material={mats.tearDark} position={[0, 0, 0.004]} renderOrder={5} />
    </group>
  );
};

/** Máu rỉ qua vết rách: hồng cầu lao về phía vết rồi biến mất sau thành; ít đi khi mạch co, hết khi nút kín */
const LEAK_N = 16;
const Leak = ({t, mats}: {t: number; mats: Mats}) => {
  const cells = useMemo(() => {
    const rnd = mulberry(77);
    return Array.from({length: LEAK_N}, () => ({x: (rnd() - 0.5) * 0.7, y: (rnd() - 0.5) * 0.45, ph: rnd(), s: 0.8 + rnd() * 0.4}));
  }, []);
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.rbc, mats.rbc, LEAK_N);
    m.frustumCulled = false;
    m.renderOrder = 6;
    return m;
  }, [mats]);
  const rate = keyed(t, [[0, 1], [T.co, 1], [T.co + 1.4, 0.4], [T.bam, 0.35], [T.nut + 0.4, 0], [999, 0]]) * (1 - sm(t, T.lanh, 0.5));
  const o = new THREE.Object3D();
  const r0 = radiusAt(0, t, 'vet');
  cells.forEach((c, i) => {
    const p = (((t / 1.2 + c.ph) % 1) + 1) % 1;
    const on = i / LEAK_N < rate ? 1 : 0;
    o.position.set(c.x * (1 - 0.5 * p), c.y * (1 - 0.5 * p), 0.25 + (-r0 - 0.25 - 0.06) * p);
    o.rotation.set(p * 5, p * 3, 0);
    o.scale.setScalar(0.3 * c.s * on * (1 - sm(p, 0.82, 0.18)) * Math.min(1, p * 6));
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return <primitive object={mesh} />;
};

/* ---------- mảng bám nằm trong thành động mạch (s8): dày lên theo từng lớp (thành dày, lớp mỡ vàng, lõi mỡ cam dưới nắp xơ mỏng), phồng vào lòng mạch;
   nắp xơ nứt ra, mỡ tràn ra, tiểu cầu kéo đến đúng chỗ nứt ---------- */
const PL_BASE = buildBlob(1.4, 0.95, 0.55, 0.3, 3.6, 5, 56);
const PL_MID = buildBlob(1.08, 0.72, 0.5, 0.24, 4.2, 8, 48);
const PL_CORE = buildBlob(0.7, 0.44, 0.38, 0.14, 3.2, 11, 36);
const PL_CAP = buildBlob(0.9, 0.58, 0.46, 0.16, 3.4, 6, 44);
const CRACK_GEO = jag(9, 12, 1.0, 0.2, 0.9);
const SPILL = (() => {
  const rnd = mulberry(41);
  return Array.from({length: 24}, () => ({x: (rnd() - 0.5) * 0.9, y: (rnd() - 0.5) * 0.3, ph: rnd(), sp: 0.5 + rnd() * 0.8, s: 0.05 + rnd() * 0.05}));
})();
/** Chỗ nứt trên nắp xơ (mặt trước của mảng bám) */
export const PLAQUE_TOP = new THREE.Vector3(0, 0, PL_Z + 0.77);
const Plaque = ({t, mats}: {t: number; mats: Mats}) => {
  const open = sm(t, T.nut8 - 0.15, 0.7);
  const m = useMemo(
    () => ({
      base: mats.plaque.clone(),
      mid: mats.plaque.clone(),
      core: mats.plaqueCore.clone(),
      cap: mats.plaque.clone(),
      crack: new THREE.MeshBasicMaterial({color: '#3B1500', transparent: true, side: THREE.DoubleSide, depthWrite: false}),
      rim: new THREE.MeshBasicMaterial({color: '#FFAA44', transparent: true, side: THREE.DoubleSide, depthWrite: false}),
    }),
    [mats],
  );
  m.base.color.set('#F3E0A4');
  m.mid.color.set('#E8C25E');
  m.cap.color.set('#F7E7B4');
  m.cap.transparent = true;
  m.cap.opacity = 0.78;
  m.cap.depthWrite = false;
  const spill = useMemo(() => {
    const s = new THREE.InstancedMesh(GEO.sphere, mats.plaqueCore, SPILL.length);
    s.frustumCulled = false;
    s.renderOrder = 7;
    return s;
  }, [mats]);
  const o = new THREE.Object3D();
  SPILL.forEach((s, i) => {
    const dt = t - (T.nut8 + 0.1 + s.ph * 1.6);
    if (dt < 0 || dt > 3.2) o.scale.setScalar(0);
    else {
      o.position.set(PLAQUE_TOP.x + s.x + s.sp * dt * 0.9, PLAQUE_TOP.y + s.y + 0.08 * dt, PLAQUE_TOP.z + 0.06 + dt * 0.22 - dt * dt * 0.02);
      o.scale.setScalar(s.s * Math.sin(Math.PI * clamp01(dt / 3.2)) * 1.8);
    }
    o.updateMatrix();
    spill.setMatrixAt(i, o.matrix);
  });
  spill.instanceMatrix.needsUpdate = true;
  m.crack.opacity = 0.95 * open;
  m.rim.opacity = (0.6 + 0.3 * Math.sin(t * 7)) * open;
  return (
    <>
      <mesh geometry={PL_BASE} material={m.base} position={[0, 0, PL_Z]} renderOrder={3} />
      <mesh geometry={PL_MID} material={m.mid} position={[0, 0.02, PL_Z + 0.17]} renderOrder={3} />
      <mesh geometry={PL_CORE} material={m.core} position={[0, 0, PL_Z + 0.3]} renderOrder={4} />
      <mesh geometry={PL_CAP} material={m.cap} position={[0, 0, PL_Z + 0.33]} renderOrder={5} />
      <group position={[PLAQUE_TOP.x, PLAQUE_TOP.y, PLAQUE_TOP.z]} scale={[0.35 + 0.45 * open, 0.2 + 0.9 * open, 1]}>
        <mesh geometry={CRACK_GEO} material={m.rim} scale={1.22} renderOrder={6} />
        <mesh geometry={CRACK_GEO} material={m.crack} position={[0, 0, 0.006]} renderOrder={7} />
      </group>
      <primitive object={spill} />
    </>
  );
};
/** Vòng cảnh báo đỏ nhấp nháy quanh cục máu sai chỗ (s7) */
const Canh = ({t}: {t: number}) => {
  const a = win(t, T.trong7 - 0.1, E(7) + 0.5, 0.35);
  const pulse = 1 + 0.08 * Math.sin(t * 8);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({color: '#FF3B30', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide}), []);
  mat.opacity = 0.5 * a * (0.7 + 0.3 * Math.sin(t * 8));
  if (a < 0.01) return null;
  return (
    <mesh position={[0.2, -R + 0.9, 0]} scale={[1.9 * pulse, 1.55 * pulse, 1.55 * pulse]} renderOrder={9}>
      <sphereGeometry args={[1, 24, 16]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
};

/* ---------- thế giới ---------- */
export const MachWorld = ({t, kind, mats}: {t: number; kind: Mach; mats: Mats}) => {
  const tube = useTube();
  updateTube(tube, t, kind);
  mats.wall.emissive.set(kind === 'mang-bam' ? '#6B1018' : '#5C0F1E');
  const spec = SPECS[kind];
  return (
    <>
      <mesh geometry={tube.geo} material={mats.wall} renderOrder={1} frustumCulled={false} />
      <Flow t={t} spec={FLOWS[kind]} mats={mats} />
      {kind === 'vet' && (
        <>
          <Tear t={t} mats={mats} />
          <Leak t={t} mats={mats} />
        </>
      )}
      {kind === 'mang-bam' && <Plaque t={t} mats={mats} />}
      {kind === 'tu-do' && <Canh t={t} />}
      <Clot t={t} spec={spec} mats={mats} />
    </>
  );
};
