/* Các thế giới 3D còn lại của V041 (ngoài lòng mạch ở gioi-mach.tsx): giọt máu rơi và bên trong giọt, tủy xương, vết rách thành mạch với nút tiểu cầu,
   so cỡ 20 hồng cầu : 1 tiểu cầu, huyết tương, ống nghiệm ly tâm, phòng xét nghiệm, ghép bốn nhóm thành giọt máu.
   Mọi thứ là hàm thuần của t (giây). Hình MINH HOẠ: kích thước phóng to và ước lệ. */
import {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  DamHat,
  DamTheoT,
  DongHatChay,
  NenMo,
  OngTrongSuot,
  khoaTuMat,
  taoDongHat,
  taoHinhBachCau,
  taoNgauNhien,
  taoOng,
  vatLieuTrongSuot,
  themHoaVan,
  type DoanMayQuay,
} from '../../src/common/giai-phau';
import {makeCamera} from '../../src/common/camera-hermite';
import {S, E, T, T_TUY, sm} from './moc';
import {HINH_HONG_CAU, HINH_TIEU_CAU, HINH_TIEU_CAU_GAI, caoCau, once, smoothstep} from './hinh';
import {taoHinhTieuCau} from '../../src/common/giai-phau';

/* ---------- dụng cụ chung ---------- */
const Y = new THREE.Vector3(0, 1, 0);
const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const randQ = (r: () => number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6.28, r() * 6.28, r() * 6.28));
const easeBack = (x: number) => {
  const k = Math.max(0, Math.min(1, x)) - 1;
  return 1 + 2.70158 * k * k * k + 1.70158 * k * k;
};
const popK = (t: number, t0: number, d = 0.5) => (t < t0 ? 0 : easeBack((t - t0) / d));
const tranh = (p: THREE.Vector3, c: THREE.Vector3, r: number) => {
  const d = p.distanceTo(c);
  if (d < r) {
    const k = r / Math.max(1e-3, d);
    p.set(c.x + (p.x - c.x) * k, c.y + (p.y - c.y) * k, c.z + (p.z - c.z) * k);
  }
};
const wrap = (x: number, L: number) => ((((x + L / 2) % L) + L) % L) - L / 2;
const K = (t: number, e: [number, number, number], n: [number, number, number]) => ({t, mat: V3(...e), nhin: V3(...n)});
const eyeOf = (keys: ReturnType<typeof khoaTuMat>) => {
  const c = makeCamera(keys, 34, 0.26);
  return (t: number) => c.cameraAt(t).eye;
};
const DONG_RBC = ['#A81B2E', '#BC2A3A', '#98182A', '#B02634'];
const matHongCau = () => themHoaVan(new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.35, envMapIntensity: 0.45}), {tanSo: 3.5, bienDo: 0.4, tanSo2: 16, bienDo2: 0.2, gomGhe: 0.42});
const matTieuCau = () => themHoaVan(new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.5, emissive: new THREE.Color('#5A3C8A'), emissiveIntensity: 0.2, envMapIntensity: 0.5}), {tanSo: 2.5, bienDo: 0.34, tanSo2: 13, bienDo2: 0.18, gomGhe: 0.38});
const matBachCau = () => themHoaVan(new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.5, envMapIntensity: 0.5}), {tanSo: 2.5, bienDo: 0.34, tanSo2: 13, bienDo2: 0.18, gomGhe: 0.38});
const HINH_TIEU_CAU_NHO = once(() => taoHinhTieuCau(0.16, 'tcH'));
const HINH_BACH_CAU = once(() => taoHinhBachCau({hatGiong: 'bc41'}));
const SPH = once(() => caoCau(3, 0.1, 1.3, 'tbk'));

/** Lớp tế bào nền (cầu có nhân) rải quanh một vùng */
type TB = {p: THREE.Vector3; r: number; nhan: THREE.Vector3; rn: number; mau: number};
const LopTeBao = ({cells, pal, nhan = '#8A3A58'}: {cells: TB[]; pal: string[]; nhan?: string}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const refN = useRef<THREE.InstancedMesh>(null);
  const g = SPH();
  const mat = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({roughness: 0.65, metalness: 0}), {tanSo: 2, bienDo: 0.4, tanSo2: 10, bienDo2: 0.2, gomGhe: 0.42}), []);
  const matN = useMemo(() => new THREE.MeshStandardMaterial({color: nhan, roughness: 0.6}), [nhan]);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    const P = pal.map((c) => new THREE.Color(c));
    cells.forEach((c, i) => {
      o.position.copy(c.p);
      o.scale.setScalar(c.r);
      o.updateMatrix();
      ref.current!.setMatrixAt(i, o.matrix);
      ref.current!.setColorAt(i, P[c.mau % P.length]);
      o.position.copy(c.nhan);
      o.scale.setScalar(c.rn);
      o.updateMatrix();
      refN.current!.setMatrixAt(i, o.matrix);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    ref.current!.instanceColor!.needsUpdate = true;
    refN.current!.instanceMatrix.needsUpdate = true;
  }, [cells, pal]);
  return (
    <>
      <instancedMesh ref={ref} args={[g, mat, cells.length]} frustumCulled={false} />
      <instancedMesh ref={refN} args={[g, matN, cells.length]} frustumCulled={false} />
    </>
  );
};
const sinhTeBao = (seed: string, n: number, ok: (p: THREE.Vector3) => boolean, box: [number, number, number], tam: [number, number, number], rr: [number, number]): TB[] => {
  const r = taoNgauNhien(seed);
  const out: TB[] = [];
  let guard = 0;
  while (out.length < n && guard++ < n * 30) {
    const p = V3(tam[0] + (r() - 0.5) * box[0], tam[1] + (r() - 0.5) * box[1], tam[2] + (r() - 0.5) * box[2]);
    if (!ok(p)) continue;
    const rc = rr[0] + (rr[1] - rr[0]) * r();
    const nhan = p.clone().addScaledVector(V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), rc * 0.25);
    out.push({p, r: rc, nhan, rn: rc * 0.42, mau: Math.floor(r() * 4)});
  }
  return out;
};
const PAL_MO = ['#C9747F', '#D98F8F', '#B85F74', '#E0A89A'];

/* =====================================================================
   s1: giọt máu rơi rồi lao vào trong
   ===================================================================== */
const R_GIOT = 9;
const T_GIOT_ROI = 1.0;
const giotData = once(() => {
  const r = taoNgauNhien('giot41');
  const mk = (n: number, rmax: number) =>
    Array.from({length: n}, () => ({
      p: V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(rmax * Math.cbrt(r())),
      q: randQ(r),
      w: 0.25 + 0.5 * r(),
      ph: r() * 6.28,
      dr: V3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.3),
      spin: 0.3 + 0.8 * r(),
      c: Math.floor(r() * 4),
    }));
  return {rbc: mk(560, 7.7), wbc: mk(8, 6.0), plt: mk(110, 7.5)};
});
const giotKeys = once(() =>
  khoaTuMat([
    K(0, [0, 1, 38], [0, 5, 0]),
    K(2.0, [0, 1, 37], [0, 4, 0]),
    K(3.0, [0, 2, 30], [0, 2, 0]),
    K(3.9, [0.5, 1.5, 13.5], [0, 0.5, 0]),
    K(4.6, [1.2, 0.8, 4.5], [-1, 0, -4]),
    K(5.5, [-1.5, 1.0, -0.5], [3, 0.5, -7]),
    K(6.4, [-2.0, -0.5, -4.0], [-2, 0.5, -10]),
    K(7.1, [0.5, 0.5, -6.0], [2, 0, -12]),
  ]),
);
const giotEye = once(() => eyeOf(giotKeys()));
const dropState = (t: number) => {
  const u = Math.min(1, t / T_GIOT_ROI);
  const y = t < T_GIOT_ROI ? 15 * (1 - u * u) : 0;
  const stretch = t < T_GIOT_ROI ? 0.28 * u : 0.12 * Math.sin(15 * (t - T_GIOT_ROI)) * Math.exp(-3.2 * (t - T_GIOT_ROI));
  return {y, sy: 1 + stretch, sxz: 1 - stretch * 0.45};
};
const GiotWorld = ({t}: {t: number}) => {
  const d = giotData();
  const dr = dropState(t);
  const matH = useMemo(matHongCau, []);
  const matT = useMemo(matTieuCau, []);
  const matB = useMemo(matBachCau, []);
  const geoShell = useMemo(() => new THREE.SphereGeometry(R_GIOT, 72, 48), []);
  const eye = t > 2.2 ? giotEye()(t) : null;
  const pm = new THREE.Vector3();
  const fade = smoothstep(3.3, 4.5, t);
  const sf = (a: (typeof d.rbc)[number], tt: number, out: THREE.Vector3) =>
    out.copy(a.p).addScaledVector(a.dr, Math.sin(a.w * tt + a.ph) * 0.5).addScaledVector(V3(Math.cos(a.ph * 2 + tt * a.w * 0.7), Math.sin(a.ph + tt * 0.4), 0), 0.25);
  return (
    <>
      <NenMo t={t} tren="#A24256" giua="#6A2639" duoi="#341424" xa={60} so={60} hat={90} hatGiong="g41" />
      <group position={[0, dr.y, 0]} scale={[dr.sxz, dr.sy, dr.sxz]}>
        <OngTrongSuot geometry={geoShell} mau="#D4223A" duc={0.52 - 0.46 * fade} vien={0.96 - 0.62 * fade} roughness={0.16} />
        <DamTheoT
          so={d.rbc.length}
          geometry={HINH_HONG_CAU()}
          vatLieu={matH}
          t={t}
          mau={DONG_RBC}
          tinh={(i, tt, m) => {
            const a = d.rbc[i];
            sf(a, tt, pm);
            if (eye) tranh(pm, eye, 1.9);
            const q = new THREE.Quaternion().setFromAxisAngle(Y, tt * a.spin).multiply(a.q);
            m.compose(pm, q, V3(0.75, 0.75, 0.75));
          }}
        />
        <DamTheoT
          so={d.wbc.length}
          geometry={HINH_BACH_CAU()}
          vatLieu={matB}
          t={t}
          tinh={(i, tt, m) => {
            const a = d.wbc[i];
            sf(a, tt * 0.7, pm);
            if (eye) tranh(pm, eye, 4.2);
            const q = new THREE.Quaternion().setFromAxisAngle(Y, tt * a.spin * 0.4).multiply(a.q);
            m.compose(pm, q, V3(1.15, 1.15, 1.15));
          }}
        />
        <DamTheoT
          so={d.plt.length}
          geometry={HINH_TIEU_CAU()}
          vatLieu={matT}
          t={t}
          tinh={(i, tt, m) => {
            const a = d.plt[i];
            sf(a, tt * 1.2, pm);
            if (eye) tranh(pm, eye, 1.3);
            const q = new THREE.Quaternion().setFromAxisAngle(Y, tt * a.spin * 1.5).multiply(a.q);
            m.compose(pm, q, V3(0.45, 0.45, 0.45));
          }}
        />
        <DamHat t={t} tam={V3(0, 0, 0)} so={140} hop={[18, 18, 18]} kich={[0.12, 0.4]} mau={['#FFD890', '#FFC070', '#FFE8B8']} alpha={[0.25, 0.6]} troi={[0.3, 0.3, 0.3]} hatGiong="gh41" mem={1} />
      </group>
    </>
  );
};

/* =====================================================================
   s4 (đoạn cuối): tủy xương nhả hồng cầu mới vào mạch
   ===================================================================== */
const SINUS = once(() =>
  taoOng({
    duong: [
      [-38, -9, 7],
      [-12, -6, 3],
      [14, -7, 2],
      [44, -4, 5],
    ],
    banKinh: () => [4.2, 4.2],
    canh: 40,
    khoangCach: 1.2,
    huongLen: [0, 1, 0],
    mau: {a: '#B2505C', b: '#D98A86', bienDo: 0.12, tanSo: 0.2, hatGiong: 'xoang'},
  }),
);
const tuyData = once(() => {
  const r = taoNgauNhien('tuy41');
  const beams = Array.from({length: 11}, () => {
    const c = V3((r() - 0.5) * 44, (r() - 0.35) * 34, (r() - 0.5) * 34);
    const pts = Array.from({length: 5}, (_, k) => c.clone().add(V3((r() - 0.5) * 20 + k * 3, (r() - 0.5) * 16, (r() - 0.5) * 16)));
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 1.0 + 1.5 * r(), 10, false);
    return g;
  });
  const cells = sinhTeBao('tuy41c', 340, (p) => !(Math.abs(p.y + 6.5) < 6.5 && Math.abs(p.z - 4) < 6.5), [56, 40, 40], [0, 2, 0], [0.9, 1.7]);
  return {beams, cells};
});
const MEGA = V3(-9, 3, -5);
export const tuyAnchor = () => MEGA.clone();
const TuyWorld = ({t}: {t: number}) => {
  const d = tuyData();
  const matBeam = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#E4D2A8', roughness: 0.75, envMapIntensity: 0.4}), {tanSo: 1.4, bienDo: 0.4, tanSo2: 7, bienDo2: 0.2, gomGhe: 0.42}), []);
  const matH = useMemo(matHongCau, []);
  const matMega = useMemo(() => vatLieuTrongSuot({mau: '#D9A8C4', duc: 0.4, vien: 0.92, roughness: 0.5, emissive: '#6A2848', emissiveIntensity: 0.25}), []);
  const matLobe = useMemo(() => new THREE.MeshStandardMaterial({color: '#8E4F9C', roughness: 0.6}), []);
  const lobes = useMemo(() => [V3(-1.2, 0.5, 0.4), V3(1.5, 0.2, -0.8), V3(0.2, -1.4, 1.0), V3(-0.4, 1.3, -1.4)], []);
  const t0 = T_TUY - 1.4;
  return (
    <>
      <NenMo t={t} tren="#8A4A56" giua="#5A2A38" duoi="#2A1018" xa={40} so={110} hat={120} hatGiong="tuy" />
      {d.beams.map((g, i) => (
        <mesh key={i} geometry={g} material={matBeam} />
      ))}
      <LopTeBao cells={d.cells} pal={['#D9A0B0', '#C98AA2', '#E3B4A8', '#B87594']} nhan="#7A3A6A" />
      <group position={MEGA} scale={1 + 0.02 * Math.sin(t * 2)}>
        <mesh geometry={SPH()} material={matMega} scale={5.4} renderOrder={2} />
        {lobes.map((l, i) => (
          <mesh key={i} geometry={SPH()} material={matLobe} position={l.clone().multiplyScalar(1.1)} scale={1.7 - 0.1 * i} />
        ))}
      </group>
      <OngTrongSuot geometry={SINUS().geometry} vertexColors duc={0.2} vien={0.8} roughness={0.5} />
      <DamTheoT
        so={30}
        geometry={HINH_HONG_CAU()}
        vatLieu={matH}
        t={t}
        mau={['#D63040', '#E34452', '#C42636']}
        tinh={(i, tt, m) => {
          const ts = t0 + i * 0.13;
          const u = tt - ts;
          if (u < 0) return false;
          const o = SINUS();
          const s = Math.min(0.95, 0.16 + (u * 8) / o.chieuDai);
          const f = o.khung(s);
          const ph = i * 2.4;
          const p = o.tam(s).addScaledVector(f.n, Math.cos(ph) * 2.0).addScaledVector(f.b, Math.sin(ph) * 2.0);
          const k = smoothstep(0, 0.5, u) * 1.1;
          const q = new THREE.Quaternion().setFromAxisAngle(Y, tt * 1.3 + i).multiply(new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), 0.8 + i));
          m.compose(p, q, V3(k, k, k));
        }}
      />
    </>
  );
};
const tuyKeys = once(() =>
  khoaTuMat([K(T_TUY, [-20, 8, 26], [-2, -1, -2]), K(T_TUY + 1.2, [-12, 6, 22], [-4, 0, -1]), K(S(5) - 0.05, [-4, 2, 17], [-5, 1, -2])]),
);

/* =====================================================================
   s6: vết rách thành mạch, tiểu cầu kéo đến thành nút cầm máu
   ===================================================================== */
const R_ONG = 8;
const HOLE = V3(0, -R_ONG + 0.1, 0);
const MOUND = V3(0, -R_ONG + 1.2, 0);
const T6 = S(6);
const N_PLT = 52;
const rachOng = once(() =>
  taoOng({
    duong: [
      [-80, 0, 0],
      [-30, 0, 0],
      [30, 0, 0],
      [80, 0, 0],
    ],
    banKinh: () => [R_ONG, R_ONG],
    canh: 56,
    khoangCach: 1.3,
    huongLen: [0, 1, 0],
    mau: {a: '#B2505C', b: '#D98A86', bienDo: 0.16, tanSo: 0.16, hatGiong: 'vm2'},
  }),
);
const rachDong = once(() => taoDongHat({ong: rachOng(), banKinh: 1, tocDo: 7, cach: 4.4, lan: 16, rhoMin: 0.06, rhoMax: 0.92, hatGiong: 'hc42', xoay: 0.9, parabol: 0.55}));
const rachData = once(() => {
  const r = taoNgauNhien('rach41');
  const slots = Array.from({length: N_PLT}, (_, i) => {
    const th = i * 2.39996;
    const rho = 2.45 * Math.sqrt((i + 0.5) / N_PLT);
    const h = 2.7 * (1 - (rho / 2.7) ** 2);
    return V3(rho * Math.cos(th), -R_ONG + 0.35 + h + 0.15 * r(), rho * Math.sin(th));
  });
  const plt = slots.map((s, i) => ({
    slot: s,
    start: V3(-34 - 8 * r(), -5 + 3 * r(), (r() - 0.5) * 9),
    ta: T.keo - 0.5 + (T.nut - T.keo + 0.5) * Math.pow(i / N_PLT, 0.85),
    q: randQ(r),
    ph: r() * 6.28,
  }));
  const pass = Array.from({length: 16}, () => ({x0: -26 + 52 * r(), y: -3.4 + 5 * r(), z: (r() - 0.5) * 8, q: randQ(r), v: 5.5 + 2 * r()}));
  const fib = Array.from({length: 46}, () => {
    const a = Math.floor(r() * N_PLT);
    let b = Math.floor(r() * N_PLT);
    if (b === a) b = (a + 7) % N_PLT;
    const up = r() < 0.35;
    return {a: slots[a], b: up ? slots[a].clone().add(V3((r() - 0.5) * 3, 1.5 + 2 * r(), (r() - 0.5) * 3)) : slots[b], ta: T.bam + 0.1 + 1.6 * r()};
  });
  const leak = Array.from({length: 7}, (_, i) => ({dx: (r() - 0.5) * 2.4, dz: (r() - 0.5) * 2.4, q: randQ(r), t0: T.khi - 0.2 + 0.25 * i}));
  const cells = sinhTeBao('rach41c', 150, (p) => p.y < -R_ONG - 4.5, [90, 24, 38], [0, -27, 0], [1.8, 3.6]);
  return {plt, pass, fib, leak, cells, slots};
});
/** Tiểu cầu cận cảnh ở đầu cảnh */
export const rachHero = (t: number) => V3(-6 + 0.55 * (t - T6), -1.6 + 0.25 * Math.sin(t * 0.9), 2.2);
const heroGone = T.khi - 0.2;
export const moundCenter = () => MOUND.clone();
const rachKeys = once(() =>
  khoaTuMat([
    K(T6 - 0.1, [-17, 1.5, 4], [-1, -4.5, 0]),
    K(T.tieu - 0.4, [-15, 2.0, 11], [-6, -1.8, 2.2]),
    K(T.tieu + 0.9, rachHero(T.tieu + 0.9).add(V3(-6.8, 2.2, 7.2)).toArray() as [number, number, number], rachHero(T.tieu + 0.9).toArray() as [number, number, number]),
    K(T.that + 0.2, rachHero(T.that + 0.2).add(V3(7.4, 2.0, 7.4)).toArray() as [number, number, number], rachHero(T.that + 0.2).toArray() as [number, number, number]),
    K(T.khi - 0.2, [-12, 0.5, 6], [-1, -5.5, 0]),
    K(T.keo + 0.4, [-11, 1.5, 7.5], [0, -6.4, 0]),
    K(T.bam, [-8, 0.5, 7.5], [0, -6.6, 0]),
    K(T.nut - 0.4, [-3, 0.5, 9.5], [0, -6.4, 0]),
    K(T.nut + 1.2, [7, 1.5, 9.5], [0, -6.3, 0]),
    K(S(7) - 0.05, [9.5, 2.5, 9], [0, -6.2, 0]),
  ]),
);
const rachEye = once(() => eyeOf(rachKeys()));
const RachWorld = ({t}: {t: number}) => {
  const d = rachData();
  const matH = useMemo(matHongCau, []);
  const matT = useMemo(matTieuCau, []);
  const matFib = useMemo(() => new THREE.MeshStandardMaterial({color: '#F4E4C0', roughness: 0.5, emissive: new THREE.Color('#8A7040'), emissiveIntensity: 0.3}), []);
  const geoFib = useMemo(() => new THREE.CylinderGeometry(0.045, 0.045, 1, 5), []);
  const eye = rachEye()(t);
  const mound = smoothstep(T.keo, T.nut + 0.8, t);
  const tuDat = (_s: number, p: THREE.Vector3) => {
    tranh(p, V3(0, -4.6, 0), 5.2 + 1.6 * mound);
    tranh(p, eye, 2.3);
    if (t < heroGone + 0.5) tranh(p, rachHero(t), 3.0);
    return 1;
  };
  const pm = new THREE.Vector3();
  const heroS = 2.4 * (1 - smoothstep(heroGone - 0.4, heroGone + 0.4, t)) * smoothstep(T6 - 0.2, T6 + 0.3, t);
  return (
    <>
      <NenMo t={t} xa={60} so={130} hat={130} hatGiong="r41" />
      <LopTeBao cells={d.cells} pal={PAL_MO} />
      <OngTrongSuot geometry={rachOng().geometry} vertexColors duc={0.18} vien={0.8} roughness={0.55} lo={[HOLE.x, HOLE.y, HOLE.z, 2.5]} />
      <DongHatChay dong={rachDong()} t={t} geometry={HINH_HONG_CAU()} vatLieu={matH} mau={DONG_RBC} tuDat={tuDat} />
      {/* tiểu cầu cận cảnh */}
      {heroS > 0.02 && (
        <mesh geometry={HINH_TIEU_CAU_NHO()} material={matT} position={rachHero(t)} rotation={[0.5 + t * 0.3, t * 0.7, 0.2]} scale={heroS * 0.7} />
      )}
      {/* tiểu cầu trôi qua trước khi bị thương */}
      <DamTheoT
        so={d.pass.length}
        geometry={HINH_TIEU_CAU()}
        vatLieu={matT}
        t={t}
        tinh={(i, tt, m) => {
          if (tt < T6 || tt > T.keo + 0.5) return false;
          const a = d.pass[i];
          const x = wrap(a.x0 + a.v * (tt - T6), 60);
          pm.set(x, a.y, a.z);
          tranh(pm, eye, 2.3);
          tranh(pm, V3(0, -4.6, 0), 5.2);
          const k = 0.8 * (1 - smoothstep(T.keo - 0.3, T.keo + 0.5, tt));
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 1.4).multiply(a.q), V3(k, k, k));
        }}
      />
      {/* tiểu cầu bay tới chỗ rách rồi dính thành nút */}
      <DamTheoT
        so={N_PLT}
        geometry={HINH_TIEU_CAU_GAI()}
        vatLieu={matT}
        t={t}
        tinh={(i, tt, m) => {
          const a = d.plt[i];
          const u = (tt - (a.ta - 2.1)) / 2.1;
          if (u < 0) return false;
          const e = smoothstep(0, 1, Math.min(1, u));
          const c1 = a.slot.clone().add(V3(-9, 3.5, 0));
          pm.copy(a.start).multiplyScalar((1 - e) * (1 - e)).addScaledVector(c1, 2 * e * (1 - e)).addScaledVector(a.slot, e * e);
          if (e >= 1) pm.y += 0.05 * Math.sin(tt * 4 + a.ph);
          else tranh(pm, eye, 2.0);
          const k = 0.52 * Math.min(1, u * 3);
          const q = new THREE.Quaternion().setFromAxisAngle(Y, a.ph + (e < 1 ? tt * 1.6 : 0)).multiply(a.q);
          m.compose(pm, q, V3(k, k, k));
        }}
      />
      {/* sợi fibrin */}
      <DamTheoT
        so={d.fib.length}
        geometry={geoFib}
        vatLieu={matFib}
        t={t}
        tinh={(i, tt, m) => {
          const f = d.fib[i];
          const k = smoothstep(f.ta, f.ta + 1.1, tt);
          if (k <= 0.01) return false;
          const dir = f.b.clone().sub(f.a);
          const len = dir.length();
          m.compose(f.a.clone().addScaledVector(dir, 0.5 * k), new THREE.Quaternion().setFromUnitVectors(Y, dir.normalize()), V3(1, len * k, 1));
        }}
      />
      {/* vài hồng cầu rỉ qua chỗ rách */}
      <DamTheoT
        so={d.leak.length}
        geometry={HINH_HONG_CAU()}
        vatLieu={matH}
        t={t}
        mau="#B02634"
        tinh={(i, tt, m) => {
          const a = d.leak[i];
          const u = tt - a.t0;
          if (u < 0 || tt > T.nut + 0.2) return false;
          pm.set(HOLE.x + a.dx * (0.6 + 0.3 * u), HOLE.y - 0.3 - 1.8 * u - 0.4 * Math.sin(u * 3), HOLE.z + a.dz * (0.6 + 0.3 * u));
          const k = 0.9 * (1 - smoothstep(T.bam, T.nut + 0.2, tt)) * smoothstep(0, 0.3, u);
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, u).multiply(a.q), V3(k, k, k));
        }}
      />
    </>
  );
};

/* =====================================================================
   s7: so cỡ 20 hồng cầu : 1 tiểu cầu
   ===================================================================== */
const GRID = Array.from({length: 20}, (_, i) => ({c: i % 4, r: Math.floor(i / 4), i}));
export const soSanhTieuCau = () => V3(4.5, 0.2, 0);
const XA = Array.from({length: 46}, (_, i) => {
  const r = taoNgauNhien('xa' + i);
  return {x: (r() - 0.5) * 56, y: (r() - 0.5) * 30, z: 4 + 16 * r(), ph: r() * 6.28, q: randQ(r)};
});
const SoSanhWorld = ({t}: {t: number}) => {
  const matH = useMemo(matHongCau, []);
  const matT = useMemo(matTieuCau, []);
  const qFace = useMemo(() => new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), Math.PI / 2 - 0.2), []);
  const pm = new THREE.Vector3();
  const tp = T.tieu7;
  const kT = popK(t, tp, 0.6);
  return (
    <>
      <NenMo t={t} tren="#8E3A52" giua="#5A2236" duoi="#2C1020" xa={34} so={90} hat={100} hatGiong="ss" />
      <DamTheoT
        so={20}
        geometry={HINH_HONG_CAU()}
        vatLieu={matH}
        t={t}
        mau={DONG_RBC}
        tinh={(i, tt, m) => {
          const g = GRID[i];
          const k = popK(tt, T.hai - 0.05 + 0.075 * i, 0.45) * 0.9;
          if (k <= 0.001) return false;
          pm.set(-2.9 + (g.c - 1.5) * 2.25, 4.5 - g.r * 2.25 + 0.12 * Math.sin(tt * 1.2 + i), 0.15 * Math.cos(tt + i));
          const q = new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), 0.25 * Math.sin(tt * 0.8 + i * 1.7)).multiply(qFace);
          m.compose(pm, q, V3(k, k, k));
        }}
      />
      <DamTheoT so={46} geometry={HINH_HONG_CAU()} vatLieu={matH} t={t} mau={['#A02A44', '#B03450', '#8A2038']} tinh={(i, tt, m) => {
        const a = XA[i];
        pm.set(wrap(a.x + 0.35 * tt, 56), a.y + 0.6 * Math.sin(tt * 0.4 + a.ph), -9 - a.z * 0.7);
        m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.2 + a.ph).multiply(a.q), V3(2.6, 2.6, 2.6));
      }} />
      {kT > 0.01 && (
        <group position={soSanhTieuCau()} scale={1.5 * kT}>
          <mesh geometry={HINH_TIEU_CAU_GAI()} material={matT} rotation={[0.6, t * 0.9, 0.2]} />
        </group>
      )}
    </>
  );
};
const soSanhKeys = once(() =>
  khoaTuMat([K(S(7) - 0.1, [0, 3, 50], [0.2, -0.6, 0]), K(T.hai + 1.8, [-2, 2.5, 48], [0.2, -0.6, 0]), K(T.tieu7 + 0.3, [2, 1.5, 46], [0.4, -0.6, 0]), K(S(8) - 0.15, [3, 1, 44], [0.4, -0.6, 0])]),
);

/* =====================================================================
   s8: huyết tương, dòng chất lỏng vàng chở mọi thứ
   ===================================================================== */
const HOP: [number, number, number] = [34, 22, 26];
type Nhom = {k: string; t: number; n: number; geo: () => THREE.BufferGeometry; mat: () => THREE.Material; co: [number, number]; mau?: string[]};
const hinhY = once(() => {
  const mk = (len: number, rz: number, x: number, y: number) => {
    const g = new THREE.CapsuleGeometry(0.07, len, 4, 8);
    g.deleteAttribute('uv');
    g.rotateZ(rz);
    g.translate(x, y, 0);
    return g;
  };
  return mergeGeometries([mk(0.55, 0, 0, -0.35), mk(0.5, 0.62, -0.17, 0.2), mk(0.5, -0.62, 0.17, 0.2)], false)!;
});
const NHOM: Nhom[] = [
  {k: 'nuoc', t: T.nuoc, n: 340, geo: () => new THREE.SphereGeometry(0.2, 10, 8), mat: () => new THREE.MeshStandardMaterial({color: '#A8DCFF', emissive: new THREE.Color('#3E9BFF'), emissiveIntensity: 0.55, roughness: 0.25}), co: [0.7, 1.3]},
  {k: 'muoi', t: T.muoi, n: 120, geo: () => new THREE.BoxGeometry(0.38, 0.38, 0.38), mat: () => new THREE.MeshStandardMaterial({color: '#FFFFFF', roughness: 0.3, emissive: new THREE.Color('#9AA8C0'), emissiveIntensity: 0.25}), co: [0.8, 1.3]},
  {k: 'duong', t: T.duong, n: 100, geo: () => new THREE.IcosahedronGeometry(0.42, 0), mat: () => new THREE.MeshStandardMaterial({color: '#FFB3C7', roughness: 0.3, emissive: new THREE.Color('#FF5A90'), emissiveIntensity: 0.3, flatShading: true}), co: [0.8, 1.3]},
  {k: 'mo', t: T.mo, n: 80, geo: () => new THREE.SphereGeometry(1, 20, 14), mat: () => new THREE.MeshPhysicalMaterial({color: '#FFD04A', roughness: 0.15, clearcoat: 1, emissive: new THREE.Color('#B07A10'), emissiveIntensity: 0.25}), co: [0.3, 0.8]},
  {k: 'protein', t: T.protein, n: 80, geo: () => new THREE.TorusKnotGeometry(0.3, 0.09, 64, 8, 2, 3), mat: () => new THREE.MeshStandardMaterial({color: '#B98CFF', roughness: 0.35, emissive: new THREE.Color('#6A3CC0'), emissiveIntensity: 0.3}), co: [0.9, 1.3]},
  {k: 'kt', t: T.kt, n: 60, geo: hinhY, mat: () => new THREE.MeshStandardMaterial({color: '#6EE0A0', roughness: 0.35, emissive: new THREE.Color('#1F9F60'), emissiveIntensity: 0.4}), co: [1.5, 2.1]},
  {k: 'thai', t: T.thai, n: 70, geo: () => new THREE.DodecahedronGeometry(0.36), mat: () => new THREE.MeshStandardMaterial({color: '#7A5E4A', roughness: 0.9, flatShading: true}), co: [0.8, 1.3]},
];
export const MAU_NHOM: Record<string, string> = {nuoc: '#6EC0FF', muoi: '#FFFFFF', duong: '#FF8FB0', mo: '#FFD04A', protein: '#B98CFF', kt: '#6EE0A0', thai: '#B08C6C'};
const plasmaData = once(() => {
  const r = taoNgauNhien('plasma41');
  const nhom = NHOM.map((g, gi) => ({
    ...g,
    inst: Array.from({length: g.n}, () => ({p: V3((r() - 0.5) * HOP[0], (r() - 0.5) * HOP[1], (r() - 0.5) * HOP[2]), v: 1.1 + 1.6 * r(), q: randQ(r), w: 0.3 + r(), ph: r() * 6.28, k: g.co[0] + (g.co[1] - g.co[0]) * r(), dl: 0.7 * r(), sp: 0.4 + r()})),
    gi,
  }));
  const cells = Array.from({length: 34}, () => ({p: V3((r() - 0.5) * HOP[0], (r() - 0.5) * HOP[1], (r() - 0.5) * HOP[2] - 3), v: 0.6 + 0.8 * r(), q: randQ(r), w: 0.3 + r(), ph: r() * 6.28, s: r()}));
  return {nhom, cells};
});
const huyetKeys = once(() =>
  khoaTuMat([
    K(S(8) - 0.1, [-6, 4, 24], [0, 0, 0]),
    K(T.huyet + 1.0, [-10, 5, 20], [0, 0, 0]),
    K(T.hon + 0.6, [-4, 3, 17], [1, 0, 0]),
    K(T.muoi - 0.5, [9, 4, 18], [0, 0.5, 0]),
    K(T.mo, [15, 2, 14], [0, 0, 0]),
    K(T.kt - 0.6, [10, 0, 17], [-1, 0, 0]),
    K(T.thai + 0.4, [-9, -1, 18], [0, 0.5, 0]),
    K(S(9) - 0.15, [-4, 3, 22], [0, 0, 0]),
  ]),
);
const huyetEye = once(() => eyeOf(huyetKeys()));
const HuyetWorld = ({t}: {t: number}) => {
  const d = plasmaData();
  const eye = huyetEye()(t);
  const matH = useMemo(matHongCau, []);
  const matB = useMemo(matBachCau, []);
  const matT = useMemo(matTieuCau, []);
  const mats = useMemo(() => NHOM.map((g) => g.mat()), []);
  const geos = useMemo(() => NHOM.map((g) => g.geo()), []);
  const pm = new THREE.Vector3();
  const pos = (a: {p: THREE.Vector3; v: number; w: number; ph: number}, tt: number) =>
    pm.set(wrap(a.p.x + a.v * tt, HOP[0]), a.p.y + 0.9 * Math.sin(a.w * tt + a.ph), wrap(a.p.z + 0.3 * a.v * tt * Math.cos(a.ph), HOP[2]));
  return (
    <>
      <NenMo t={t} tren="#E3A84A" giua="#A8682A" duoi="#4A2A10" xa={30} so={120} hat={160} hatGiong="p41" mau={['#F0B860', '#D98A3A', '#FFD890', '#C07428', '#F8CC80']} mauHat={['#FFF0C8', '#FFD890', '#FFE8B0']} />
      <DamHat t={t} tam={V3(0, 0, 0)} so={520} hop={[40, 26, 30]} kich={[0.12, 0.5]} mau={['#FFE9B0', '#FFD070', '#FFF3D0']} alpha={[0.18, 0.5]} troi={[1.2, 0.2, 0.2]} hatGiong="hp41" mem={1} />
      {/* tế bào trôi trong dòng (chở tế bào) */}
      <DamTheoT
        so={20}
        geometry={HINH_HONG_CAU()}
        vatLieu={matH}
        t={t}
        mau={DONG_RBC}
        tinh={(i, tt, m) => {
          const a = d.cells[i];
          pos(a, tt * 0.8);
          tranh(pm, eye, 2.5);
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.6 + a.ph).multiply(a.q), V3(1.5, 1.5, 1.5));
        }}
      />
      <DamTheoT
        so={3}
        geometry={HINH_BACH_CAU_G()}
        vatLieu={matB}
        t={t}
        tinh={(i, tt, m) => {
          const a = d.cells[20 + i];
          pos(a, tt * 0.7);
          tranh(pm, eye, 6.5);
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.3).multiply(a.q), V3(1.15, 1.15, 1.15));
        }}
      />
      <DamTheoT
        so={11}
        geometry={HINH_TIEU_CAU()}
        vatLieu={matT}
        t={t}
        tinh={(i, tt, m) => {
          const a = d.cells[23 + i];
          pos(a, tt * 0.9);
          tranh(pm, eye, 2.0);
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt).multiply(a.q), V3(0.85, 0.85, 0.85));
        }}
      />
      {d.nhom.map((g, gi) => (
        <DamTheoT
          key={g.k}
          so={g.n}
          geometry={geos[gi]}
          vatLieu={mats[gi]}
          t={t}
          tinh={(i, tt, m) => {
            const a = g.inst[i];
            const k = popK(tt, g.t - 0.1 + a.dl, 0.55) * a.k;
            if (k <= 0.001) return false;
            pos(a, tt);
            tranh(pm, eye, 1.5 + a.k);
            m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * a.sp + a.ph).multiply(a.q), V3(k, k, k));
          }}
        />
      ))}
    </>
  );
};
const HINH_BACH_CAU_G = () => HINH_BACH_CAU();

/* =====================================================================
   s9: ống nghiệm ly tâm, ba lớp 55 · 1 · 44
   ===================================================================== */
const R_ON = 2.4;
const Y_DAY = -8; // đáy ống
const Y_HEMI = Y_DAY + R_ON; // đường nối nửa cầu đáy và thân
const Y_DINH = 9;
const Y_DO = -1.0; // mặt trên lớp hồng cầu (44%)
const Y_BUFFY = Y_DO + 0.55; // mặt trên lớp mỏng trắng (1%, vẽ phóng to)
const Y_MAT = 7.2; // mặt chất lỏng
const lopGiua = (a: number, b: number) => (a + b) / 2;
export const ongAnchor = {huyetTuong: () => V3(R_ON * 0.9, lopGiua(Y_BUFFY, Y_MAT), 0), tray: () => V3(R_ON * 0.9, Y_BUFFY - 0.25, 0), hong: () => V3(R_ON * 0.9, lopGiua(Y_HEMI, Y_DO), 0)};
const hinhOng = once(() => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI + (Math.PI / 2) * (i / 16);
    pts.push(new THREE.Vector2(Math.max(0.001, R_ON * (1 + Math.cos(a))), Y_HEMI + R_ON * Math.sin(a)));
  }
  pts.push(new THREE.Vector2(R_ON, Y_DINH));
  pts.push(new THREE.Vector2(R_ON + 0.2, Y_DINH + 0.05));
  const g = new THREE.LatheGeometry(pts, 56);
  return g;
});
const ongHemi = once(() => {
  const g = new THREE.SphereGeometry(R_ON * 0.93, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  g.translate(0, Y_HEMI, 0);
  return g;
});
const ongData = once(() => {
  const r = taoNgauNhien('ong41');
  const pt = (rho: number, y0: number, y1: number) => {
    const a = r() * 6.28;
    const rr = Math.sqrt(r()) * rho;
    return {a, rr, y: y0 + (y1 - y0) * r()};
  };
  const hc = Array.from({length: 200}, () => ({m: pt(1.75, Y_HEMI - 1.4, Y_MAT - 0.4), f: pt(1.75, Y_DAY + 1.1, Y_DO - 0.35), q: randQ(r), dl: r(), w: 0.4 + r()}));
  const bc = Array.from({length: 9}, () => ({m: pt(1.6, Y_HEMI, Y_MAT - 0.5), f: pt(1.55, Y_DO + 0.12, Y_BUFFY - 0.12), q: randQ(r), dl: r(), w: 0.4 + r()}));
  const tc = Array.from({length: 40}, () => ({m: pt(1.7, Y_HEMI, Y_MAT - 0.4), f: pt(1.7, Y_DO + 0.1, Y_BUFFY - 0.1), q: randQ(r), dl: r(), w: 0.4 + r()}));
  const pl = Array.from({length: 90}, () => ({m: pt(1.8, Y_HEMI - 1.5, Y_MAT - 0.3), f: pt(1.85, Y_BUFFY + 0.3, Y_MAT - 0.3), q: randQ(r), dl: r(), w: 0.4 + r()}));
  return {hc, bc, tc, pl};
});
const T_SEP0 = S(9) + 0.5;
const sepOf = (t: number) => smoothstep(T_SEP0, T.p55 + 0.2, t);
const omega = (t: number) => 11 * (1 - Math.exp(-1.2 * Math.max(0, t - S(9) + 0.1))) * Math.exp(-0.62 * Math.max(0, t - T_SEP0 - 0.8)) * (1 - 0.2 * sepOf(t));
const spinAng = (t: number) => {
  // tích phân gần đúng: lấy tích luỹ từng bước nhỏ (tất định theo t)
  let a = 0;
  const t0 = S(9) - 0.1;
  const n = Math.max(0, Math.ceil((t - t0) / 0.05));
  for (let i = 0; i < n; i++) a += omega(t0 + i * 0.05) * 0.05;
  return a;
};
const Kinh = ({x = 0, z = 0, s = 1, duc = 0.07, vien = 0.55}: {x?: number; z?: number; s?: number; duc?: number; vien?: number}) => (
  <group position={[x, 0, z]} scale={s}>
    <OngTrongSuot geometry={hinhOng()} mau="#CFE6FF" duc={duc} vien={vien} roughness={0.08} order={8} />
  </group>
);
const OngNghiemWorld = ({t}: {t: number}) => {
  const d = ongData();
  const sep = sepOf(t);
  const matH = useMemo(matHongCau, []);
  const matT = useMemo(matTieuCau, []);
  const matB = useMemo(matBachCau, []);
  const matP = useMemo(() => new THREE.MeshStandardMaterial({color: '#FFD890', emissive: new THREE.Color('#FFB040'), emissiveIntensity: 0.5, roughness: 0.4}), []);
  const geoP = useMemo(() => new THREE.IcosahedronGeometry(0.09, 1), []);
  const mix = useMemo(() => vatLieuTrongSuot({mau: '#C0463E', duc: 0.7, vien: 0.8, roughness: 0.3}), []);
  const plasma = useMemo(() => vatLieuTrongSuot({mau: '#F2B44C', duc: 0.55, vien: 0.8, roughness: 0.25, emissive: '#B06A10', emissiveIntensity: 0.25}), []);
  const red = useMemo(() => vatLieuTrongSuot({mau: '#9E1E2C', duc: 0.7, vien: 0.9, roughness: 0.3, emissive: '#3A0508', emissiveIntensity: 0.4}), []);
  const buffy = useMemo(() => vatLieuTrongSuot({mau: '#FBF3E6', duc: 0.92, vien: 0.98, roughness: 0.4, emissive: '#DDD0B8', emissiveIntensity: 0.55}), []);
  const setA = (m: THREE.Material, a: number) => {
    const u = (m.userData as {uni: {uDuc: {value: number}; uVien: {value: number}}}).uni;
    u.uDuc.value = a * u.uVien.value * 0.85;
    u.uVien.value = Math.max(0.0001, u.uVien.value);
  };
  void setA;
  const geoCyl = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 48, 1, false), []);
  const Layer = ({y0, y1, mat, a, r = 2.18}: {y0: number; y1: number; mat: THREE.Material; a: number; r?: number}) => {
    const u = (mat.userData as {uni: {uDuc: {value: number}; uVien: {value: number}}}).uni;
    const base = (mat.userData.base ??= {duc: u.uDuc.value, vien: u.uVien.value}) as {duc: number; vien: number};
    u.uDuc.value = base.duc * a;
    u.uVien.value = base.vien * a;
    if (a < 0.01 || y1 - y0 < 0.01) return null;
    return <mesh geometry={geoCyl} material={mat} position={[0, (y0 + y1) / 2, 0]} scale={[r, y1 - y0, r]} renderOrder={4} />;
  };
  const Hemi = ({mat, a}: {mat: THREE.Material; a: number}) => {
    const u = (mat.userData as {uni: {uDuc: {value: number}; uVien: {value: number}}}).uni;
    const base = (mat.userData.base ??= {duc: u.uDuc.value, vien: u.uVien.value}) as {duc: number; vien: number};
    u.uDuc.value = base.duc * a;
    u.uVien.value = base.vien * a;
    if (a < 0.01) return null;
    return <mesh geometry={ongHemi()} material={mat} renderOrder={4} />;
  };
  const ang = spinAng(t);
  const pm = new THREE.Vector3();
  const place = (a: {m: {a: number; rr: number; y: number}; f: {a: number; rr: number; y: number}; dl: number}, tt: number, out: THREE.Vector3) => {
    const e = smoothstep(T_SEP0 + 0.1 + a.dl * 1.6, T_SEP0 + 2.6 + a.dl * 1.6, tt);
    const rr = a.m.rr + (a.f.rr - a.m.rr) * e;
    const y = a.m.y + (a.f.y - a.m.y) * e + 0.06 * Math.sin(tt * 2 + a.dl * 9) * (1 - e);
    const az = a.m.a + ang * (1 - 0.6 * e) + (a.f.a - a.m.a) * e;
    return out.set(rr * Math.cos(az), y, rr * Math.sin(az));
  };
  const show = smoothstep(S(9) - 0.1, S(9) + 0.3, t);
  return (
    <>
      <NenMo t={t} tren="#7E3250" giua="#4E1E34" duoi="#220E1C" xa={32} so={70} hat={90} hatGiong="on41" />
      {/* hai ống phụ phía sau cho có chiều sâu */}
      <Kinh x={-6.5} z={-5} s={1} duc={0.1} vien={0.6} />
      <Kinh x={6.8} z={-6.5} s={1} duc={0.1} vien={0.6} />
      <group position={[-6.5, 0, -5]}>
        <mesh geometry={geoCyl} material={plasma} position={[0, -1, 0]} scale={[2.18, 12, 2.18]} />
      </group>
      <group position={[6.8, 0, -6.5]}>
        <mesh geometry={geoCyl} material={red} position={[0, -2.5, 0]} scale={[2.18, 9, 2.18]} />
      </group>
      <Kinh />
      {/* chất lỏng: lúc đầu trộn đều, sau ly tâm tách thành ba lớp */}
      <Hemi mat={mix} a={(1 - sep) * show} />
      <Layer y0={Y_HEMI} y1={Y_MAT} mat={mix} a={(1 - sep) * show} />
      <Hemi mat={red} a={sep} />
      <Layer y0={Y_HEMI} y1={Y_DO} mat={red} a={sep} />
      <Layer y0={Y_DO} y1={Y_BUFFY} mat={buffy} a={sep} r={2.2} />
      <Layer y0={Y_BUFFY} y1={Y_MAT} mat={plasma} a={sep} />
      {/* hạt */}
      <DamTheoT
        so={d.hc.length}
        geometry={HINH_HONG_CAU()}
        vatLieu={matH}
        t={t}
        mau={DONG_RBC}
        tinh={(i, tt, m) => {
          const a = d.hc[i];
          place(a, tt, pm);
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * a.w * 2).multiply(a.q), V3(0.34, 0.34, 0.34));
        }}
      />
      <DamTheoT
        so={d.bc.length}
        geometry={HINH_BACH_CAU()}
        vatLieu={matB}
        t={t}
        tinh={(i, tt, m) => {
          const a = d.bc[i];
          place(a, tt, pm);
          m.compose(pm, a.q, V3(0.5, 0.5, 0.5));
        }}
      />
      <DamTheoT
        so={d.tc.length}
        geometry={HINH_TIEU_CAU()}
        vatLieu={matT}
        t={t}
        tinh={(i, tt, m) => {
          const a = d.tc[i];
          place(a, tt, pm);
          m.compose(pm, a.q, V3(0.2, 0.2, 0.2));
        }}
      />
      <DamTheoT
        so={d.pl.length}
        geometry={geoP}
        vatLieu={matP}
        t={t}
        tinh={(i, tt, m) => {
          const a = d.pl[i];
          place(a, tt, pm);
          m.compose(pm, a.q, V3(1, 1, 1));
        }}
      />
    </>
  );
};
const ongKeys = once(() =>
  khoaTuMat([
    K(S(9) - 0.1, [16, 4, 26], [0, 0.5, 0]),
    K(T.ghep + 1.4, [13, 3, 20], [0, 0.5, 0]),
    K(T.p55 - 0.2, [10, 5, 17], [0, 2.4, 0]),
    K(T.p55 + 1.4, [8, 3, 16.5], [0, 2.8, 0]),
    K(T.p44 + 0.2, [7, -1, 15], [0, -3.2, 0]),
    K(T.p1 - 0.2, [5, 0.5, 14], [0, -1.3, 0]),
    K(T.p1 + 1.0, [4, 1, 11], [0, -1.0, 0]),
    K(S(10) - 0.05, [5, 2, 13], [0, -0.5, 0]),
  ]),
);

/* =====================================================================
   s10: phòng xét nghiệm (giá ống nghiệm + tế bào lơ lửng); tờ phiếu là lớp 2D
   ===================================================================== */
const XET_LOP = [
  {y0: Y_HEMI, y1: Y_DO, m: '#9E1E2C'},
  {y0: Y_DO, y1: Y_BUFFY, m: '#FBF3E6'},
  {y0: Y_BUFFY, y1: Y_MAT, m: '#F2B44C'},
];
const xetData = once(() => {
  const r = taoNgauNhien('xet41');
  const mk = (n: number, k: number) =>
    Array.from({length: n}, () => {
      const a = r() * 6.28;
      return {a, rr: 9 + 9 * r(), y: -1 + 13 * r(), w: 0.12 + 0.18 * r(), q: randQ(r), k: k * (0.8 + 0.4 * r()), ph: r() * 6.28};
    });
  return {hc: mk(46, 1.5), bc: mk(5, 2.6), tc: mk(16, 0.8)};
});
const XetWorld = ({t}: {t: number}) => {
  const d = xetData();
  const matH = useMemo(matHongCau, []);
  const matT = useMemo(matTieuCau, []);
  const matB = useMemo(matBachCau, []);
  const matRack = useMemo(() => new THREE.MeshStandardMaterial({color: '#2C3E58', roughness: 0.5, metalness: 0.1}), []);
  const matLop = useMemo(() => XET_LOP.map((l) => vatLieuTrongSuot({mau: l.m, duc: l.m === '#FBF3E6' ? 0.9 : 0.7, vien: 0.9, roughness: 0.3})), []);
  const geoCyl = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 40, 1, false), []);
  const pm = new THREE.Vector3();
  const fl = (a: {a: number; rr: number; y: number; w: number; ph: number}, tt: number) => pm.set(a.rr * Math.cos(a.a + a.w * tt), a.y + 0.8 * Math.sin(tt * 0.6 + a.ph), a.rr * Math.sin(a.a + a.w * tt) - 4);
  return (
    <>
      <NenMo t={t} tren="#3E5A8E" giua="#243658" duoi="#0E1424" xa={44} so={110} hat={120} hatGiong="xet" mau={['#4A6AA8', '#6A86C0', '#2E4678', '#8CA4D8', '#364E88']} mauHat={['#DDE8FF', '#B8CCF2', '#EAF1FF']} />
      <mesh position={[0, -10.4, 0]} material={matRack}>
        <boxGeometry args={[26, 1.2, 9]} />
      </mesh>
      <mesh position={[0, -8.9, 0]} material={matRack}>
        <boxGeometry args={[26, 0.4, 9]} />
      </mesh>
      {[-9.6, -4.8, 0, 4.8, 9.6].map((x, k) => (
        <group key={k} position={[x, 0, 0]}>
          <Kinh s={0.98} />
          {XET_LOP.map((l, i) => (
            <mesh key={i} geometry={geoCyl} material={matLop[i]} position={[0, (l.y0 + l.y1) / 2, 0]} scale={[2.18, l.y1 - l.y0 - (k % 2 ? 0 : 0), 2.18]} renderOrder={4} />
          ))}
          <mesh geometry={ongHemi()} material={matLop[0]} renderOrder={4} />
        </group>
      ))}
      <DamTheoT so={d.hc.length} geometry={HINH_HONG_CAU()} vatLieu={matH} t={t} mau={DONG_RBC} tinh={(i, tt, m) => {
        const a = d.hc[i];
        fl(a, tt);
        m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.6 + a.ph).multiply(a.q), V3(a.k, a.k, a.k));
      }} />
      <DamTheoT so={d.bc.length} geometry={HINH_BACH_CAU()} vatLieu={matB} t={t} tinh={(i, tt, m) => {
        const a = d.bc[i];
        fl(a, tt);
        m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.3).multiply(a.q), V3(a.k, a.k, a.k));
      }} />
      <DamTheoT so={d.tc.length} geometry={HINH_TIEU_CAU()} vatLieu={matT} t={t} tinh={(i, tt, m) => {
        const a = d.tc[i];
        fl(a, tt);
        m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt).multiply(a.q), V3(a.k, a.k, a.k));
      }} />
    </>
  );
};
const xetKeys = once(() =>
  khoaTuMat([K(S(10) - 0.1, [14, 6, 32], [0, 0.5, 0]), K(T.cong + 1, [9, 6, 30], [0, 0.5, 0]), K(T.hoi, [-6, 8, 31], [0, 0.5, 0]), K(T.di + 0.5, [-10, 8, 30], [0, 0.5, 0]), K(S(11) - 0.05, [-12, 7, 30], [0, 0.5, 0])]),
);

/* =====================================================================
   s11: bốn nhóm xếp thành giọt máu
   ===================================================================== */
const R_G = 8;
const H_G = 15; // đỉnh nhọn của giọt
const rhoG = (h: number) => (h < 0 ? Math.sqrt(Math.max(0, R_G * R_G - h * h)) : R_G * Math.pow(Math.max(0, 1 - h / H_G), 1.45));
const hinhGiot = once(() => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 60; i++) {
    const h = -R_G + ((H_G + R_G) * i) / 60;
    pts.push(new THREE.Vector2(Math.max(0.001, rhoG(h)), h));
  }
  return new THREE.LatheGeometry(pts, 64);
});
const gheoData = once(() => {
  const r = taoNgauNhien('ghep41');
  const slot = (shrink = 0.9) => {
    for (let k = 0; k < 400; k++) {
      const h = -R_G + (H_G + R_G) * r();
      const x = (r() - 0.5) * 2 * R_G;
      const z = (r() - 0.5) * 2 * R_G;
      const rh = rhoG(h) * shrink;
      if (x * x + z * z < rh * rh) return V3(x, h, z);
    }
    return V3(0, 0, 0);
  };
  const far = () => V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(34 + 16 * r());
  const mk = (n: number) => Array.from({length: n}, () => ({s: slot(), f: far(), q: randQ(r), dl: r(), ph: r() * 6.28}));
  return {hc: mk(230), bc: mk(9), tc: mk(70), pl: mk(240)};
});
const T11 = S(11);
const gheoDelay = {pl: T11 + 0.0, hc: T11 + 0.5, bc: T11 + 1.4, tc: T11 + 1.9};
export const gheoAnchor = () => V3(0, 2, 0);
const GhepWorld = ({t}: {t: number}) => {
  const d = gheoData();
  const matH = useMemo(matHongCau, []);
  const matT = useMemo(matTieuCau, []);
  const matB = useMemo(matBachCau, []);
  const matP = useMemo(() => new THREE.MeshStandardMaterial({color: '#FFD890', emissive: new THREE.Color('#FFB040'), emissiveIntensity: 0.6, roughness: 0.4}), []);
  const geoP = useMemo(() => new THREE.IcosahedronGeometry(0.2, 1), []);
  const psi = 0.4 * (t - T11);
  const pm = new THREE.Vector3();
  const rot = useMemo(() => new THREE.Quaternion(), []);
  rot.setFromAxisAngle(Y, psi);
  const fly = (a: {s: THREE.Vector3; f: THREE.Vector3; dl: number}, t0: number, tt: number, out: THREE.Vector3) => {
    const e = smoothstep(t0 + a.dl * 1.1, t0 + a.dl * 1.1 + 1.6, tt);
    out.copy(a.f).lerp(a.s, e).applyQuaternion(rot);
    return e;
  };
  const shell = smoothstep(T11 + 2.4, T11 + 3.6, t);
  return (
    <>
      <NenMo t={t} tren="#8E3A54" giua="#5A2238" duoi="#2A1020" xa={50} so={90} hat={110} hatGiong="gh" />
      <group position={[0, 1, 0]}>
        <DamTheoT so={d.pl.length} geometry={geoP} vatLieu={matP} t={t} tinh={(i, tt, m) => {
          const a = d.pl[i];
          const e = fly(a, gheoDelay.pl, tt, pm);
          const k = 0.35 + 0.65 * e;
          m.compose(pm, rot, V3(k, k, k));
        }} />
        <DamTheoT so={d.hc.length} geometry={HINH_HONG_CAU()} vatLieu={matH} t={t} mau={DONG_RBC} tinh={(i, tt, m) => {
          const a = d.hc[i];
          const e = fly(a, gheoDelay.hc, tt, pm);
          const q = new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.8 * (1 - e) + a.ph).multiply(a.q);
          m.compose(pm, rot.clone().multiply(q), V3(0.95, 0.95, 0.95));
        }} />
        <DamTheoT so={d.bc.length} geometry={HINH_BACH_CAU()} vatLieu={matB} t={t} tinh={(i, tt, m) => {
          const a = d.bc[i];
          fly(a, gheoDelay.bc, tt, pm);
          m.compose(pm, rot.clone().multiply(a.q), V3(2.0, 2.0, 2.0));
        }} />
        <DamTheoT so={d.tc.length} geometry={HINH_TIEU_CAU()} vatLieu={matT} t={t} tinh={(i, tt, m) => {
          const a = d.tc[i];
          fly(a, gheoDelay.tc, tt, pm);
          m.compose(pm, rot.clone().multiply(a.q), V3(0.8, 0.8, 0.8));
        }} />
        <group rotation={[0, psi, 0]}>
          <OngTrongSuot geometry={hinhGiot()} mau="#D4223A" duc={0.12 * shell} vien={0.8 * shell} roughness={0.15} order={9} />
        </group>
      </group>
    </>
  );
};
const gheoKeys = once(() =>
  khoaTuMat([K(T11 - 0.1, [0, 3, 58], [0, 3, 0]), K(T11 + 2.5, [4, 4, 48], [0, 3, 0]), K(T11 + 5.0, [6, 3, 42], [0, 3, 0]), K(E(11) + 3.0, [8, 3, 40], [0, 3, 0])]),
);

/* =====================================================================
   ghép các thế giới và máy quay
   ===================================================================== */
export const KhacWorld = ({t, w}: {t: number; w: string}) => (
  <>
    {w === 'giot' && <GiotWorld t={t} />}
    {w === 'tuy' && <TuyWorld t={t} />}
    {w === 'rach' && <RachWorld t={t} />}
    {w === 'so-sanh' && <SoSanhWorld t={t} />}
    {w === 'huyet-tuong' && <HuyetWorld t={t} />}
    {w === 'ong-nghiem' && <OngNghiemWorld t={t} />}
    {w === 'xet-nghiem' && <XetWorld t={t} />}
    {w === 'ghep' && <GhepWorld t={t} />}
  </>
);

export const doanKhac = (): DoanMayQuay[] => [
  {from: 0, keys: giotKeys()},
  {from: T_TUY, keys: tuyKeys()},
  {from: S(6) - 0.1, keys: rachKeys()},
  {from: S(7) - 0.1, keys: soSanhKeys()},
  {from: S(8) - 0.1, keys: huyetKeys()},
  {from: S(9) - 0.1, keys: ongKeys()},
  {from: S(10) - 0.1, keys: xetKeys()},
  {from: S(11) - 0.1, keys: gheoKeys()},
];
void Y_DAY;
void sm;
void rachOng;
