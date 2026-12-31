/* Phần 3D của V073 (cảnh 2 và 3): lát cắt quả tim bốn buồng (nhìn từ phía trước, buồng phải của người bệnh ở bên trái màn hình),
   đường điện tim đều rồi loạn, máu ứ trong tiểu nhĩ trái thành cục; rồi mạch máu lên não bị cục máu chặn.
   Máy quay nhìn thẳng, chỉ phóng nhẹ, không quay vòng. Mọi thứ là hàm thuần của t. Hình MINH HOẠ, kích thước ước lệ. */
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {nhieu3, taoHinhHongCau, taoNgauNhien} from '../../src/common/giai-phau';
import {C, CE, W} from './moc';

/* ---------- mốc ---------- */
export const T_RUNG = W(2, 'Khi');
export const T_U = W(3, 'ứ');
export const T_DONG = W(3, 'đông') - 0.55;
export const T_NAO = W(3, 'cục', 1) - 0.2;
export const T_CHAN = W(3, 'chặn');
export const T_DOTQUY = W(3, 'Đó');

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const sm = (a: number, b: number, t: number) => {
  const k = clamp01((t - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/* ---------- nhịp tim: đều trước T_RUNG, loạn sau đó ---------- */
export const NHIP: number[] = (() => {
  const out: number[] = [];
  let x = C(2) + 0.25;
  while (x < T_RUNG) {
    out.push(x);
    x += 0.86;
  }
  const loan = [0.52, 0.94, 0.41, 0.74, 1.08, 0.47, 0.63, 0.98, 0.44, 0.82, 0.55, 1.02];
  for (let i = 0; x < CE(3) + 1; i++) {
    out.push(x);
    x += loan[i % loan.length];
  }
  return out;
})();
const dap = (t: number, tre: number) => {
  let v = 0;
  for (const b of NHIP) {
    const d = t - b - tre;
    if (d > -0.1 && d < 0.34) v = Math.max(v, Math.sin(Math.PI * clamp01((d + 0.04) / 0.34)) ** 2);
  }
  return v;
};

/* ---------- máy quay nhìn thẳng: 1 đơn vị = 100 px ở mặt z=0 khi s=1 ---------- */
export type May = {cx: number; cy: number; s: number};
export const mayTim = (t: number): May => {
  const k = sm(T_U - 0.6, T_DONG + 0.6, t);
  const vao = sm(C(2), T_RUNG, t);
  return {cx: 0 + 0.95 * k, cy: 0 + 1.45 * k, s: 0.97 + 0.05 * vao + 0.34 * k};
};
export const mayNao = (t: number): May => ({cx: 0, cy: 0, s: 1 + 0.07 * sm(T_NAO, CE(3), t)});
export const chieu = (p: {x: number; y: number; z?: number}, m: May) => {
  const xa = 1920 / (2 * 100 * Math.tan((34 * Math.PI) / 360)) / m.s;
  const k = 100 * m.s * (xa / (xa - (p.z ?? 0.55))); // điểm gần máy quay hơn thì dạt ra xa tâm hơn
  return {x: 540 + k * (p.x - m.cx), y: 960 - k * (p.y - m.cy)};
};

const DatMay = ({m}: {m: May}) => {
  const {camera} = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(m.cx, m.cy, 1920 / (2 * 100 * Math.tan((34 * Math.PI) / 360)) / m.s);
  cam.rotation.set(0, 0, 0);
  cam.updateProjectionMatrix();
  return null;
};

/* ---------- hình quả tim ---------- */
const CY = 2.75; // tâm tim trong thế giới
export const RA = {x: -1.55, y: CY + 1.05, rx: 0.95, ry: 0.78};
export const LA = {x: 1.15, y: CY + 1.1, rx: 0.9, ry: 0.72};
const RV = {x: -1.1, y: CY - 0.85, rx: 0.9, ry: 0.92, q: 0.35};
const LV = {x: 1.12, y: CY - 0.95, rx: 0.72, ry: 1.14, q: -0.42};
/** Tiểu nhĩ trái: túi nhỏ ở góc trên ngoài nhĩ trái, nơi máu dễ ứ và đông */
export const TUI = {x: LA.x + 1.12, y: LA.y + 0.34};

const vienNgoai = () => {
  const s = new THREE.Shape();
  const y = CY;
  s.moveTo(0.85, y - 3.05);
  s.bezierCurveTo(2.5, y - 2.4, 3.3, y - 0.9, 3.25, y + 0.55);
  s.bezierCurveTo(3.4, y + 2.0, 2.4, y + 2.5, 1.25, y + 2.3);
  s.bezierCurveTo(0.55, y + 2.2, 0.25, y + 1.95, -0.15, y + 2.0);
  s.bezierCurveTo(-0.9, y + 2.35, -2.3, y + 2.45, -2.8, y + 1.5);
  s.bezierCurveTo(-3.2, y + 0.6, -2.85, y - 0.9, -1.9, y - 1.95);
  s.bezierCurveTo(-1.1, y - 2.8, 0.0, y - 3.2, 0.85, y - 3.05);
  return s;
};

/** Lỗ một buồng: elip xoay, bóp theo nhịp, rung nhiễu khi rung nhĩ; `tui` = phình thêm về phía tiểu nhĩ */
const buong = (b: {x: number; y: number; rx: number; ry: number; q?: number}, bop: number, rung: number, t: number, hat: number, tui = false) => {
  const pts: THREE.Vector2[] = [];
  const N = 56;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    let r = 1 - bop;
    if (rung > 0) r *= 1 + rung * (0.2 * nhieu3(Math.cos(a) * 2.6 + hat, Math.sin(a) * 2.6, t * 7.5) + 0.1 * Math.sin(5 * a + t * 31 + hat));
    let x = Math.cos(a) * b.rx * r;
    let y = Math.sin(a) * b.ry * r;
    if (tui) {
      // phình về góc trên bên phải thành tiểu nhĩ
      const g = Math.exp(-(((a - 0.45) / 0.32) ** 2));
      x += 0.78 * g;
      y += 0.14 * g;
    }
    const c = Math.cos(b.q ?? 0);
    const s = Math.sin(b.q ?? 0);
    pts.push(new THREE.Vector2(b.x + x * c - y * s, b.y + x * s + y * c));
  }
  return new THREE.Path(pts);
};

const Ong = ({p, r, mau, z = -0.55}: {p: [number, number][]; r: number; mau: string; z?: number}) => {
  const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, CY + y, z))), 48, r, 20, false), [p, r, z]);
  const dau = p[p.length - 1];
  return (
    <group>
      <mesh geometry={g}>
        <meshStandardMaterial color={mau} roughness={0.45} />
      </mesh>
      <mesh position={[dau[0], CY + dau[1], z]}>
        <sphereGeometry args={[r, 20, 16]} />
        <meshStandardMaterial color={mau} roughness={0.45} />
      </mesh>
    </group>
  );
};
const ONG_DMC: [number, number][] = [[0.45, 0.6], [0.05, 2.0], [0.15, 3.0], [0.9, 3.3], [1.7, 2.85]];
const ONG_PHOI: [number, number][] = [[-0.45, 0.6], [-0.35, 2.0], [-0.75, 2.75], [-1.5, 3.0]];
const ONG_TMC: [number, number][] = [[-1.95, 1.2], [-2.2, 2.3], [-2.25, 3.3]];
const ONG_TMP1: [number, number][] = [[1.9, 1.35], [3.0, 1.45], [3.75, 1.75]];
const ONG_TMP2: [number, number][] = [[1.9, 0.75], [3.0, 0.55], [3.75, 0.25]];

/* ---------- hồng cầu ---------- */
const HC = (() => {
  let g: THREE.BufferGeometry | undefined;
  return () => (g ??= taoHinhHongCau(1, 16, 24));
})();
type Hat = {x: number; y: number; z: number; s: number; q: number; mau: string};
const DamHat = ({hat}: {hat: Hat[]}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.45, emissive: new THREE.Color('#3a0509'), emissiveIntensity: 0.6}), []);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    hat.forEach((h, i) => {
      o.position.set(h.x, h.y, h.z);
      o.rotation.set(0.9 + Math.sin(h.q) * 0.5, Math.cos(h.q * 0.7) * 0.6, h.q);
      o.scale.setScalar(h.s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.set(h.mau));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[HC(), mat, hat.length]} frustumCulled={false} />;
};

/** Hồng cầu quay chậm trong một buồng; trong rung nhĩ thì run; ở nhĩ trái lúc ứ thì dồn dần về tiểu nhĩ và sẫm lại */
const hatBuong = (b: {x: number; y: number; rx: number; ry: number}, n: number, seed: number, t: number, toc: number, mau: string, rung: number, don = 0): Hat[] => {
  const r = taoNgauNhien(`buong${seed}`);
  return Array.from({length: n}, (_, i) => {
    const rr = 0.2 + 0.62 * Math.sqrt(r());
    const a0 = r() * 6.283;
    const vao = r();
    const a = a0 + toc * t * (0.7 + 0.6 * r());
    let x = b.x + Math.cos(a) * b.rx * rr + rung * 0.09 * Math.sin(t * 23 + i * 3.1);
    let y = b.y + Math.sin(a) * b.ry * rr + rung * 0.09 * Math.cos(t * 19 + i * 1.7);
    const di = don > 0 && vao < 0.62 ? sm(vao * 0.5, vao * 0.5 + 0.55, don) : 0;
    x += (TUI.x + 0.22 * Math.cos(a0 * 3) * rr - x) * di;
    y += (TUI.y + 0.2 * Math.sin(a0 * 5) * rr - y) * di;
    return {x, y, z: 0.05 + 0.3 * (r() - 0.5), s: 0.17 + 0.05 * r(), q: a0 + t * 0.6, mau: di > 0.7 ? '#6d0f18' : mau};
  });
};

/** Cục máu đông: chùm khối gồ ghề sẫm màu */
export const CucMau = ({x, y, k, z = 0.2}: {x: number; y: number; k: number; z?: number}) => {
  const khoi = useMemo(() => {
    const r = taoNgauNhien('cuc73');
    return Array.from({length: 16}, (_, i) => ({x: (r() - 0.5) * 0.75 * (i ? 1 : 0), y: (r() - 0.5) * 0.6 * (i ? 1 : 0), z: (r() - 0.5) * 0.3, s: i ? 0.13 + 0.12 * r() : 0.33, m: r() > 0.5 ? '#560a12' : '#3d050b'}));
  }, []);
  if (k <= 0.01) return null;
  return (
    <group position={[x, y, z]} scale={k}>
      {khoi.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, b.z]} scale={b.s}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={b.m} roughness={0.75} flatShading />
        </mesh>
      ))}
    </group>
  );
};

const TheGioiTim = ({t}: {t: number}) => {
  const rung = sm(T_RUNG, T_RUNG + 0.5, t);
  const bopNhi = 0.17 * dap(t, 0) * (1 - rung);
  const bopThat = 0.19 * dap(t, 0.17 * (1 - rung));
  const geo = useMemo(() => {
    const s = vienNgoai();
    s.holes = [buong(RA, bopNhi, rung, t, 1.3), buong(LA, bopNhi, rung, t, 4.7, true), buong(RV, bopThat, 0, t, 2), buong(LV, bopThat, 0, t, 3)];
    return new THREE.ExtrudeGeometry(s, {depth: 0.5, bevelEnabled: true, bevelThickness: 0.28, bevelSize: 0.13, bevelSegments: 5, curveSegments: 40});
  }, [t, bopNhi, bopThat, rung]);
  useLayoutEffect(() => () => geo.dispose(), [geo]);
  const sau = useMemo(() => new THREE.ExtrudeGeometry(vienNgoai(), {depth: 0.2, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.05, curveSegments: 40}), []);

  const don = sm(T_U - 0.2, T_DONG + 0.9, t);
  const hat = [
    ...hatBuong(RA, 24, 1, t, 0.9 + 0.5 * (1 - rung), '#a32a52', rung),
    ...hatBuong(LA, 34, 2, t, 0.35 + 1.2 * (1 - rung), '#e0414a', rung * (1 - don * 0.6), don),
    ...hatBuong(RV, 22, 3, t, 1.6, '#a32a52', 0),
    ...hatBuong(LV, 22, 4, t, 1.9, '#e0414a', 0),
  ];
  // tia điện: nhịp đều = vòng sáng từ nút xoang; rung nhĩ = nhiều đốm chớp hỗn loạn quanh hai nhĩ
  const xoang = {x: RA.x - 0.62, y: RA.y + 0.66};
  let song = -1;
  for (const b of NHIP) if (t >= b - 0.12 && t < b + 0.3 && b < T_RUNG) song = clamp01((t - b + 0.12) / 0.42);
  const khung = Math.floor(t * 11);
  return (
    <group>
      <Ong p={ONG_TMC} r={0.36} mau="#3b5ea6" />
      <Ong p={ONG_PHOI} r={0.4} mau="#4a74b4" z={-0.75} />
      <Ong p={ONG_DMC} r={0.45} mau="#c5353f" />
      <Ong p={ONG_TMP1} r={0.22} mau="#b93a48" />
      <Ong p={ONG_TMP2} r={0.22} mau="#b93a48" />
      <mesh geometry={sau} position={[0, 0, -0.75]}>
        <meshStandardMaterial color="#4a0f1a" roughness={0.85} />
      </mesh>
      <mesh geometry={geo} position={[0, 0, -0.25]}>
        <meshStandardMaterial color="#c4525c" roughness={0.55} />
      </mesh>
      {/* van nhĩ thất: khe thông hai tầng */}
      {[[-1.35, CY + 0.17], [1.2, CY + 0.22]].map(([x, y]) => (
        <group key={x} position={[x, y, 0.56]}>
          <mesh>
            <boxGeometry args={[0.62, 0.34, 0.04]} />
            <meshStandardMaterial color="#5c111d" roughness={0.9} />
          </mesh>
          {[-1, 1].map((k) => (
            <mesh key={k} position={[k * 0.2, -0.02 - 0.06 * (1 - dap(t, 0.17)), 0.05]} rotation={[0, 0, k * (0.35 + 0.5 * dap(t, 0.17))]}>
              <boxGeometry args={[0.34, 0.07, 0.04]} />
              <meshStandardMaterial color="#f3c9bd" roughness={0.6} />
            </mesh>
          ))}
        </group>
      ))}
      <DamHat hat={hat} />
      <CucMau x={TUI.x} y={TUI.y} k={1.05 * sm(T_DONG, T_DONG + 0.9, t)} z={0.55} />
      {t < T_RUNG && (
        <group position={[xoang.x, xoang.y, 0.66]}>
          <mesh>
            <sphereGeometry args={[0.13, 16, 12]} />
            <meshBasicMaterial color="#ffe27a" />
          </mesh>
          {song >= 0 && (
            <mesh>
              <ringGeometry args={[0.2 + 1.9 * song, 0.3 + 1.9 * song, 48, 1, Math.PI * 1.25, Math.PI * 1.1]} />
              <meshBasicMaterial color="#ffd84a" transparent opacity={0.85 * (1 - song)} />
            </mesh>
          )}
        </group>
      )}
      {rung > 0.3 &&
        t < T_U &&
        Array.from({length: 16}, (_, i) => {
          const b = i % 2 ? LA : RA;
          const a = hash(khung * 17 + i) * 6.283;
          const r = 0.55 + 0.6 * hash(khung * 5 + i * 9);
          return (
            <mesh key={i} position={[b.x + Math.cos(a) * b.rx * r, b.y + Math.sin(a) * b.ry * r, 0.68]} rotation={[0, 0, a * 3]}>
              <boxGeometry args={[0.26, 0.055, 0.02]} />
              <meshBasicMaterial color="#ffe066" />
            </mesh>
          );
        })}
    </group>
  );
};

/* ---------- mạch máu lên não ---------- */
const DC = (p: [number, number][], z = 0.9) => new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, z)));
const THAN = DC([[-0.3, -1.6], [0.05, 0.2], [-0.05, 1.5], [0, 2.5]]);
const NHANH_T = DC([[0, 2.5], [-0.75, 3.35], [-1.3, 4.2], [-2.1, 4.55]]);
const NHANH_P = DC([[0, 2.5], [0.7, 3.35], [1.2, 4.15], [2.1, 4.6]]);
const CON = DC([[1.2, 4.15], [1.15, 4.9], [1.5, 5.4]]);
export const DIEM_TAC = NHANH_P.getPointAt(0.55);

export const viTriCuc = (t: number) => {
  const k = clamp01((t - T_NAO) / (T_CHAN - T_NAO));
  const d = THAN.getLength();
  const d2 = NHANH_P.getLength() * 0.55;
  const s = (d * 0.75 + d2) * k;
  const bd = d * 0.25;
  return bd + s <= d ? THAN.getPointAt((bd + s) / d) : NHANH_P.getPointAt(Math.min(0.55, (bd + s - d) / NHANH_P.getLength()));
};

const OngTrong = ({c, r}: {c: THREE.CatmullRomCurve3; r: number}) => {
  const g = useMemo(() => new THREE.TubeGeometry(c, 60, r, 24, false), [c, r]);
  return (
    <mesh geometry={g} renderOrder={3}>
      <meshStandardMaterial color="#ff9a9a" roughness={0.3} transparent opacity={0.3} depthWrite={false} />
    </mesh>
  );
};

const TheGioiNao = ({t}: {t: number}) => {
  const tac = sm(T_CHAN - 0.1, T_DOTQUY + 0.6, t);
  const vo = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, 40);
    const p = g.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(p.count * 3);
    const v = new THREE.Vector3();
    const sang = new THREE.Color('#d98a90');
    const ranh = new THREE.Color('#8f4450');
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = Math.abs(nhieu3(v.x * 4.6 + 3, v.y * 5.4, v.z * 4.6));
      const h = Math.min(1, n * 4.5);
      c.copy(ranh).lerp(sang, h);
      c.toArray(col, i * 3);
      v.multiplyScalar(0.93 + 0.09 * h);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  // vùng não thiếu máu sau chỗ tắc: chính bề mặt não xám dần, mép mờ
  const goc = useMemo(() => (vo.getAttribute('color').array as Float32Array).slice(), [vo]);
  useLayoutEffect(() => {
    const p = vo.getAttribute('position') as THREE.BufferAttribute;
    const col = vo.getAttribute('color') as THREE.BufferAttribute;
    const toi = new THREE.Color('#4d4452');
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const d = Math.hypot((p.getX(i) * 3.55 - 1.85) / 1.25, (p.getY(i) * 2.45 + 4.4 - 5.0) / 1.05);
      const k = p.getZ(i) > 0 ? Math.max(0, Math.min(1, (1.15 - d) / 0.55)) * 0.85 * tac : 0;
      c.fromArray(goc, i * 3).lerp(toi, k).toArray(col.array, i * 3);
    }
    col.needsUpdate = true;
  }, [vo, goc, tac]);
  const hat: Hat[] = [];
  const thoi = (c: THREE.CatmullRomCurve3, n: number, seed: string, toc: number, dungTu?: number) => {
    const r = taoNgauNhien(seed);
    const len = c.getLength();
    for (let i = 0; i < n; i++) {
      const u0 = (i + r() * 0.6) / n;
      const tt = dungTu !== undefined ? Math.min(t, T_CHAN) : t;
      let u = (u0 + (tt * toc) / len) % 1;
      // trước chỗ tắc máu dồn lại, sau chỗ tắc đứng yên và thưa dần
      if (dungTu !== undefined && tac > 0 && u > dungTu + 0.12 && r() < tac * 0.75) continue;
      if (dungTu !== undefined && tac > 0 && u > dungTu - 0.14 && u < dungTu) u = dungTu - 0.14 * (1 - (u - (dungTu - 0.14)) / 0.14) * 0.9;
      const p = c.getPointAt(u);
      hat.push({x: p.x + (r() - 0.5) * 0.3, y: p.y + (r() - 0.5) * 0.3, z: p.z + (r() - 0.5) * 0.25, s: 0.17, q: i + tt * 2, mau: dungTu !== undefined && u > dungTu && tac > 0.3 ? '#6b4a58' : '#e0414a'});
    }
  };
  thoi(THAN, 26, 'than', 1.7);
  thoi(NHANH_T, 16, 'trai', 1.3);
  thoi(NHANH_P, 16, 'phai', 1.3, 0.55);
  thoi(CON, 6, 'con', 1.0);
  const cuc = viTriCuc(t);
  return (
    <group>
      <mesh geometry={vo} position={[0, 4.4, -0.9]} scale={[3.55, 2.45, 1.25]}>
        <meshStandardMaterial vertexColors roughness={0.7} />
      </mesh>
      <DamHat hat={hat} />
      <CucMau x={cuc.x} y={cuc.y} k={0.85} z={cuc.z + 0.1} />
      <OngTrong c={THAN} r={0.5} />
      <OngTrong c={NHANH_T} r={0.34} />
      <OngTrong c={NHANH_P} r={0.36} />
      <OngTrong c={CON} r={0.22} />
    </group>
  );
};

export const Canh3D = ({t}: {t: number}) => {
  const bat = t >= C(2) && t < CE(3);
  const nao = t >= T_NAO;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: bat ? 1 : 0, background: 'radial-gradient(ellipse at 50% 36%, #6a1a2c 0%, #3a0c18 45%, #16040a 100%)'}}>
      <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.5, far: 200, position: [0, 0, 31.4]}} gl={{antialias: true, alpha: true}}>
        <DatMay m={nao ? mayNao(t) : mayTim(t)} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[-6, 9, 12]} intensity={1.7} color="#fff1e6" />
        <directionalLight position={[8, -3, 6]} intensity={0.6} color="#ffb0a0" />
        {bat && (nao ? <TheGioiNao t={t} /> : <TheGioiTim t={t} />)}
      </ThreeCanvas>
    </div>
  );
};
