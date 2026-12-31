/* Phần 3D của V073 (cảnh 2 và 3): lát cắt quả tim bốn buồng (nhìn từ phía trước, buồng phải của người bệnh ở bên trái màn hình),
   đường điện tim đều rồi loạn, máu ứ trong tiểu nhĩ trái thành cục; rồi bộ não BodyParts3D và động mạch nuôi não bị cục máu chặn.
   Máy quay nhìn thẳng, chỉ phóng nhẹ, không quay vòng. Mọi thứ là hàm thuần của t. Hình MINH HOẠ, kích thước ước lệ. */
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {nhieu3, taoHinhHongCau, taoNgauNhien} from '../../src/common/giai-phau';
import {DOT_SONG_P, DOT_SONG_T, NHANH_SAU, THAN_NEN, useNaoThat, XongNap, type NaoGeo} from './nao-that';
import {NHI_PHAI, NHI_TRAI, TUI, taoLuoiTim, THAT_PHAI, THAT_TRAI} from './tim-luoi';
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
  return {cx: 0.55 * k, cy: -0.47 + 0.75 * k, s: 1.36 + 0.05 * vao + 0.29 * k};
};
export const mayNao = (t: number): May => ({cx: 0, cy: -0.7, s: 0.98 + 0.05 * sm(T_NAO, CE(3), t)});
export const chieu = (p: {x: number; y: number; z?: number}, m: May) => {
  const xa = 1920 / (2 * 100 * Math.tan((34 * Math.PI) / 360)) / m.s;
  const k = 100 * m.s * (xa / (xa - (p.z ?? 0))); // điểm gần máy quay hơn thì dạt ra xa tâm hơn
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

export const RA = {x: NHI_PHAI.x, y: NHI_PHAI.y, z: 0};
export const LA = {x: NHI_TRAI.x, y: NHI_TRAI.y, z: 0};
export {TUI};

const Ong = ({p, r, mau, z = -0.95}: {p: [number, number][]; r: number; mau: string; z?: number}) => {
  const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, z))), 56, r, 28, false), [p, r, z]);
  const dau = p[p.length - 1];
  return (
    <group>
      <mesh geometry={g}>
        <meshPhysicalMaterial color={mau} roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.35} />
      </mesh>
      {/* miệng mạch cắt ngang: viền thành và lòng mạch sẫm */}
      <group position={[dau[0], dau[1], z]} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(dau[0] - p[p.length - 2][0], dau[1] - p[p.length - 2][1], 0).normalize())}>
        <mesh>
          <torusGeometry args={[r * 0.86, r * 0.16, 10, 28]} />
          <meshStandardMaterial color={mau} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, -0.05]}>
          <circleGeometry args={[r * 0.84, 28]} />
          <meshStandardMaterial color="#3d0a14" roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
};
const ONG_DMC: [number, number][] = [[0.25, 0.9], [-0.2, 2.45], [0.1, 3.3], [0.95, 3.55], [1.75, 3.15], [1.95, 2.0]];
const NHANH_DMC: [number, number][][] = [[[-0.05, 3.1], [-0.3, 4.1]], [[0.7, 3.5], [0.65, 4.25]], [[1.35, 3.45], [1.6, 4.15]]];
const ONG_PHOI: [number, number][] = [[-0.45, 0.8], [-0.1, 2.0], [0.8, 2.55], [2.0, 2.7], [3.05, 2.95]];
const ONG_TMC: [number, number][] = [[-1.9, 1.6], [-2.25, 2.8], [-2.3, 4.0]];
const ONG_TMD: [number, number][] = [[-2.1, 0.6], [-2.7, -0.8], [-2.75, -2.5]];
const ONG_TMP1: [number, number][] = [[1.9, 1.3], [2.7, 0.95], [3.45, 1.0]];
const ONG_TMP2: [number, number][] = [[1.7, 0.7], [2.6, 0.2], [3.4, 0.1]];

/** Van nhĩ thất: hai lá van mỏng, dây chằng xuống cơ nhú; mở khi tâm trương, khép khi thất bóp */
const Van = ({x, y, w, chan, khep}: {x: number; y: number; w: number; chan: [number, number]; khep: number}) => {
  const la = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.02);
    s.quadraticCurveTo(0.55, 0.16, 1, -0.02);
    s.quadraticCurveTo(0.55, -0.02, 0, -0.1);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, {depth: 0.5, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 1, curveSegments: 16});
  }, []);
  const goc = -1.0 * (1 - khep);
  return (
    <group position={[0, 0, -0.55]}>
      {[1, -1].map((k) => {
        const banle: [number, number] = [x - k * w, y];
        const mut: [number, number] = [banle[0] + k * w * 0.98 * Math.cos(goc), y + w * 0.98 * Math.sin(goc)];
        return (
          <group key={k}>
            <mesh geometry={la} position={[banle[0], banle[1], 0]} rotation={[0, 0, k > 0 ? goc : Math.PI - goc]} scale={[w * 0.98, k > 0 ? 1 : -1, 1]}>
              <meshStandardMaterial color="#f0c3b4" roughness={0.55} side={THREE.DoubleSide} />
            </mesh>
            {[-0.06, 0.06].map((d) => {
              const a = new THREE.Vector3(mut[0] + d, mut[1] - 0.04, 0.25);
              const b = new THREE.Vector3(chan[0], chan[1], 0.25);
              const m = a.clone().add(b).multiplyScalar(0.5);
              return (
                <mesh key={d} position={m} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())}>
                  <cylinderGeometry args={[0.014, 0.014, a.distanceTo(b), 6]} />
                  <meshStandardMaterial color="#f3d6c9" roughness={0.6} />
                </mesh>
              );
            })}
          </group>
        );
      })}
      <mesh position={[chan[0], chan[1] - 0.22, 0.2]}>
        <coneGeometry args={[0.2, 0.55, 20]} />
        <meshStandardMaterial color="#8a2533" roughness={0.6} />
      </mesh>
    </group>
  );
};

/* ---------- hồng cầu ---------- */
const HC = (() => {
  let g: THREE.BufferGeometry | undefined;
  return () => (g ??= taoHinhHongCau(1, 16, 24));
})();
type Hat = {x: number; y: number; z: number; s: number; q: number; mau: string};
const DamHat = ({hat, de = false}: {hat: Hat[]; de?: boolean}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.45, emissive: new THREE.Color('#3a0509'), emissiveIntensity: 0.6, transparent: de, depthTest: !de}), [de]);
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
  return <instancedMesh ref={ref} args={[HC(), mat, hat.length]} frustumCulled={false} renderOrder={de ? 7 : 0} />;
};

/** Hồng cầu quay chậm trong một buồng; trong rung nhĩ thì run; ở nhĩ trái lúc ứ thì dồn dần về tiểu nhĩ và sẫm lại */
const hatBuong = (b: {x: number; y: number; rx: number; ry: number; q?: number}, n: number, seed: number, t: number, toc: number, mau: string, rung: number, don = 0): Hat[] => {
  const r = taoNgauNhien(`buong${seed}`);
  return Array.from({length: n}, (_, i) => {
    const rr = 0.2 + 0.62 * Math.sqrt(r());
    const a0 = r() * 6.283;
    const vao = r();
    const a = a0 + toc * t * (0.7 + 0.6 * r());
    const cq = Math.cos(b.q ?? 0);
    const sq = Math.sin(b.q ?? 0);
    const ex = Math.cos(a) * b.rx * rr;
    const ey = Math.sin(a) * b.ry * rr;
    let x = b.x + ex * cq - ey * sq + rung * 0.09 * Math.sin(t * 23 + i * 3.1);
    let y = b.y + ex * sq + ey * cq + rung * 0.09 * Math.cos(t * 19 + i * 1.7);
    const di = don > 0 && vao < 0.62 ? sm(vao * 0.5, vao * 0.5 + 0.55, don) : 0;
    x += (TUI.x + 0.22 * Math.cos(a0 * 3) * rr - x) * di;
    y += (TUI.y + 0.2 * Math.sin(a0 * 5) * rr - y) * di;
    return {x, y, z: -0.42 + 0.3 * (r() - 0.5), s: 0.15 + 0.04 * r(), q: a0 + t * 0.6, mau: di > 0.7 ? '#6d0f18' : mau};
  });
};

/** Cục máu đông: chùm khối gồ ghề sẫm màu */
export const CucMau = ({x, y, k, z = 0.2, de = false}: {x: number; y: number; k: number; z?: number; de?: boolean}) => {
  const khoi = useMemo(() => {
    const r = taoNgauNhien('cuc73');
    return Array.from({length: 16}, (_, i) => ({x: (r() - 0.5) * 0.75 * (i ? 1 : 0), y: (r() - 0.5) * 0.6 * (i ? 1 : 0), z: (r() - 0.5) * 0.3, s: i ? 0.13 + 0.12 * r() : 0.33, m: r() > 0.5 ? '#560a12' : '#3d050b'}));
  }, []);
  if (k <= 0.01) return null;
  return (
    <group position={[x, y, z]} scale={k}>
      {khoi.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, b.z]} scale={b.s} renderOrder={de ? 9 : 0}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={b.m} roughness={0.75} flatShading transparent={de} depthTest={!de} />
        </mesh>
      ))}
    </group>
  );
};

const B = {
  ra: {...RA, rx: 0.8, ry: 0.68},
  la: {...LA, rx: 0.72, ry: 0.56},
  rv: {...THAT_PHAI, rx: 0.55, ry: 0.85, q: 0.45},
  lv: {...THAT_TRAI, rx: 0.45, ry: 0.98, q: -0.42},
};

const TheGioiTim = ({t}: {t: number}) => {
  const rung = sm(T_RUNG, T_RUNG + 0.5, t);
  const tim = useMemo(() => taoLuoiTim(), []);
  // cơ tim cử động: nhĩ rồi thất bóp theo nhịp; rung nhĩ thì hai nhĩ không bóp mà gợn lăn tăn hỗn loạn
  useLayoutEffect(() => {
    const p = tim.geo.getAttribute('position') as THREE.BufferAttribute;
    const a = p.array as Float32Array;
    const bopNhi = 0.15 * dap(t, 0) * (1 - rung);
    const bopThat = 0.13 * dap(t, 0.17 * (1 - rung));
    for (let i = 0; i < p.count; i++) {
      const x0 = tim.goc[i * 3];
      const y0 = tim.goc[i * 3 + 1];
      let x = x0;
      let y = y0;
      const wp = tim.nhiP[i];
      const wt = tim.nhiT[i];
      const vp = tim.thatP[i];
      const vt = tim.thatT[i];
      x -= bopNhi * (wp * (x0 - NHI_PHAI.x) + wt * (x0 - NHI_TRAI.x)) + bopThat * (vp * (x0 - THAT_PHAI.x) + vt * (x0 - THAT_TRAI.x));
      y -= bopNhi * (wp * (y0 - NHI_PHAI.y) + wt * (y0 - NHI_TRAI.y)) + bopThat * (vp * (y0 - THAT_PHAI.y) + vt * (y0 - THAT_TRAI.y));
      const w = Math.min(1, wp + wt) * rung;
      if (w > 0) {
        x += w * 0.17 * nhieu3(x0 * 2.7, y0 * 2.7, t * 6.5);
        y += w * 0.17 * nhieu3(x0 * 2.7 + 9, y0 * 2.7 + 4, t * 6.5);
      }
      a[i * 3] = x;
      a[i * 3 + 1] = y;
    }
    p.needsUpdate = true;
    tim.geo.computeVertexNormals();
  }, [tim, t, rung]);

  const don = sm(T_U - 0.2, T_DONG + 0.9, t);
  const hat = [
    ...hatBuong(B.ra, 34, 1, t, 0.9 + 0.5 * (1 - rung), '#a8315e', rung),
    ...hatBuong(B.la, 40, 2, t, 0.35 + 1.2 * (1 - rung), '#e5474f', rung * (1 - don * 0.6), don),
    ...hatBuong(B.rv, 34, 3, t, 1.6, '#a8315e', 0),
    ...hatBuong(B.lv, 34, 4, t, 1.9, '#e5474f', 0),
  ];
  // tia điện: nhịp đều = vòng sáng từ nút xoang; rung nhĩ = nhiều đốm chớp hỗn loạn quanh hai nhĩ
  const xoang = {x: RA.x - 0.72, y: RA.y + 0.78};
  let song = -1;
  for (const b of NHIP) if (t >= b - 0.12 && t < b + 0.3 && b < T_RUNG) song = clamp01((t - b + 0.12) / 0.42);
  const khung = Math.floor(t * 11);
  const khep = dap(t, 0.17 * (1 - rung));
  return (
    <group>
      <Ong p={ONG_TMC} r={0.42} mau="#44619f" />
      <Ong p={ONG_TMD} r={0.42} mau="#44619f" />
      <Ong p={ONG_DMC} r={0.5} mau="#c2323c" z={-1.2} />
      {NHANH_DMC.map((p) => (
        <Ong key={p[1][0]} p={p} r={0.19} mau="#c2323c" z={-1.2} />
      ))}
      <Ong p={ONG_PHOI} r={0.45} mau="#4f79b8" />
      <Ong p={ONG_TMP1} r={0.22} mau="#b93a48" />
      <Ong p={ONG_TMP2} r={0.22} mau="#b93a48" />
      <mesh geometry={tim.geo} frustumCulled={false}>
        <meshPhysicalMaterial vertexColors roughness={0.46} clearcoat={0.45} clearcoatRoughness={0.3} />
      </mesh>
      <Van x={-1.3} y={0.22} w={0.4} chan={[-1.5, -1.15]} khep={khep} />
      <Van x={1.08} y={0.27} w={0.4} chan={[1.4, -1.25]} khep={khep} />
      <DamHat hat={hat} />
      <CucMau x={TUI.x - 0.08} y={TUI.y} k={0.72 * sm(T_DONG, T_DONG + 0.9, t)} z={0.05} />
      {t < T_RUNG && (
        <group position={[xoang.x, xoang.y, 0.12]}>
          <mesh>
            <sphereGeometry args={[0.14, 16, 12]} />
            <meshBasicMaterial color="#ffe27a" />
          </mesh>
          {song >= 0 && (
            <mesh>
              <ringGeometry args={[0.2 + 2.0 * song, 0.3 + 2.0 * song, 48, 1, Math.PI * 1.25, Math.PI * 1.1]} />
              <meshBasicMaterial color="#ffd84a" transparent opacity={0.85 * (1 - song)} />
            </mesh>
          )}
        </group>
      )}
      {rung > 0.3 &&
        t < T_U &&
        Array.from({length: 18}, (_, i) => {
          const b = i % 2 ? B.la : B.ra;
          const a = hash(khung * 17 + i) * 6.283;
          const r = 0.55 + 0.65 * hash(khung * 5 + i * 9);
          return (
            <mesh key={i} position={[b.x + Math.cos(a) * b.rx * r, b.y + Math.sin(a) * b.ry * r, 0.14]} rotation={[0, 0, a * 3]}>
              <boxGeometry args={[0.28, 0.055, 0.02]} />
              <meshBasicMaterial color="#ffe066" />
            </mesh>
          );
        })}
    </group>
  );
};

/* ---------- mạch máu lên não (mô hình BodyParts3D) ---------- */
const TAC_U = 0.5;
export const DIEM_TAC = NHANH_SAU.getPointAt(TAC_U);
const DOAN = () => {
  const a = DOT_SONG_P.getLength() * 0.45;
  const b = THAN_NEN.getLength();
  const c = NHANH_SAU.getLength() * TAC_U;
  return {a, b, c, tong: a + b + c};
};
export const viTriCuc = (t: number) => {
  const {a, b, c, tong} = DOAN();
  const s = tong * clamp01((t - T_NAO) / (T_CHAN - T_NAO));
  if (s < a) return DOT_SONG_P.getPointAt(0.55 + 0.45 * (s / a));
  if (s < a + b) return THAN_NEN.getPointAt((s - a) / b);
  return NHANH_SAU.getPointAt(TAC_U * Math.min(1, (s - a - b) / c));
};

const MachNao = ({c, r0, r1}: {c: THREE.CatmullRomCurve3; r0: number; r1: number}) => {
  const g = useMemo(() => {
    const N = 120;
    const geo = new THREE.TubeGeometry(c, N, 1, 16, false);
    const p = geo.getAttribute('position') as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i <= N; i++) {
      const tam = c.getPointAt(i / N);
      const r = r0 + (r1 - r0) * (i / N);
      for (let j = 0; j <= 16; j++) {
        const k = i * 17 + j;
        v.fromBufferAttribute(p, k).sub(tam).multiplyScalar(r).add(tam);
        p.setXYZ(k, v.x, v.y, v.z);
      }
    }
    return geo;
  }, [c, r0, r1]);
  // vẽ đè lên não (không xét độ sâu) để thấy trọn đường mạch
  return (
    <mesh geometry={g} renderOrder={5}>
      <meshPhysicalMaterial color="#c92f3b" roughness={0.35} clearcoat={0.6} transparent opacity={0.9} depthTest={false} depthWrite={false} emissive="#4a060c" />
    </mesh>
  );
};

const TheGioiNao = ({t, geo}: {t: number; geo: NaoGeo}) => {
  const tac = sm(T_CHAN - 0.1, T_DOTQUY + 0.6, t);
  const nao = useMemo(() => {
    const g = geo.nao.clone();
    const p = g.getAttribute('position');
    const col = new Float32Array(p.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      c.set('#dc9096').multiplyScalar(1 + 0.12 * nhieu3(p.getX(i) * 2.2, p.getY(i) * 2.2, p.getZ(i) * 2.2));
      c.toArray(col, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [geo]);
  // vùng não thiếu máu sau chỗ tắc: chính bề mặt não tái sẫm dần, mép mờ
  const goc = useMemo(() => (nao.getAttribute('color').array as Float32Array).slice(), [nao]);
  useLayoutEffect(() => {
    const p = nao.getAttribute('position') as THREE.BufferAttribute;
    const col = nao.getAttribute('color') as THREE.BufferAttribute;
    const toi = new THREE.Color('#514656');
    const c = new THREE.Color();
    const tam = NHANH_SAU.getPointAt(0.88);
    for (let i = 0; i < p.count; i++) {
      const d = Math.hypot((p.getX(i) - tam.x) / 1.7, (p.getY(i) - tam.y) / 1.35);
      const k = Math.max(0, Math.min(1, (1.15 - d) / 0.55)) * 0.9 * tac;
      c.fromArray(goc, i * 3).lerp(toi, k).toArray(col.array, i * 3);
    }
    col.needsUpdate = true;
  }, [nao, goc, tac]);
  const hat: Hat[] = [];
  const thoi = (c: THREE.CatmullRomCurve3, n: number, seed: string, toc: number, dungTu?: number) => {
    const r = taoNgauNhien(seed);
    const len = c.getLength();
    for (let i = 0; i < n; i++) {
      const u0 = (i + r() * 0.6) / n;
      const tt = dungTu !== undefined ? Math.min(t, T_CHAN) : t;
      let u = (u0 + (tt * toc) / len) % 1;
      // trước chỗ tắc máu dồn lại, sau chỗ tắc đứng yên và thưa dần
      if (dungTu !== undefined && tac > 0 && u > dungTu + 0.1 && r() < tac * 0.8) continue;
      const p = c.getPointAt(u);
      hat.push({x: p.x + (r() - 0.5) * 0.1, y: p.y + (r() - 0.5) * 0.1, z: p.z + 0.1, s: 0.1, q: i + tt * 2, mau: dungTu !== undefined && u > dungTu && tac > 0.3 ? '#6b4a58' : '#ffb0a8'});
    }
  };
  thoi(DOT_SONG_P, 20, 'dsp', 1.6);
  thoi(DOT_SONG_T, 20, 'dst', 1.6);
  thoi(THAN_NEN, 8, 'nen', 1.4);
  thoi(NHANH_SAU, 18, 'sau', 1.2, TAC_U);
  const cuc = viTriCuc(t);
  return (
    <group>
      <mesh geometry={nao}>
        <meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.35} clearcoatRoughness={0.35} />
      </mesh>
      <mesh geometry={geo.than}>
        <meshPhysicalMaterial color="#d9a79a" roughness={0.55} clearcoat={0.3} />
      </mesh>
      <MachNao c={DOT_SONG_P} r0={0.19} r1={0.17} />
      <MachNao c={DOT_SONG_T} r0={0.19} r1={0.17} />
      <MachNao c={THAN_NEN} r0={0.22} r1={0.2} />
      <MachNao c={NHANH_SAU} r0={0.17} r1={0.08} />
      <group renderOrder={8}>
        <DamHat hat={hat} de />
        <CucMau x={cuc.x} y={cuc.y} k={0.55} z={cuc.z + 0.1} de />
      </group>
    </group>
  );
};

export const Canh3D = ({t}: {t: number}) => {
  const bat = t >= C(2) && t < CE(3);
  const nao = t >= T_NAO;
  const geo = useNaoThat();
  return (
    <div style={{position: 'absolute', inset: 0, opacity: bat ? 1 : 0, background: 'radial-gradient(ellipse at 50% 36%, #6a1a2c 0%, #3a0c18 45%, #16040a 100%)'}}>
      <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.5, far: 200, position: [0, 0, 31.4]}} gl={{antialias: true, alpha: true}}>
        <DatMay m={nao ? mayNao(t) : mayTim(t)} />
        <XongNap co={!!geo} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[-9, 8, 7]} intensity={2.0} color="#fff1e6" />
        <directionalLight position={[8, -3, 6]} intensity={0.65} color="#ffb0a0" />
        <directionalLight position={[6, 6, -8]} intensity={1.4} color="#ffd0d8" />
        {bat && (nao ? geo && <TheGioiNao t={t} geo={geo} /> : <TheGioiTim t={t} />)}
      </ThreeCanvas>
    </div>
  );
};
