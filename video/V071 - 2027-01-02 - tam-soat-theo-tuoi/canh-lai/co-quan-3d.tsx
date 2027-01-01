/* Cơ quan 3D của V071, đều là hình minh hoạ (kích thước ước lệ, không theo tỉ lệ thật).
   Gan: lưới thật BodyParts3D (CC BY 4.0, public/mo-hinh/GHI-CONG.txt). Tử cung: hình học của V013. Phổi: cây phế quản của V005.
   Dạ dày, đại tràng, tuyến tiền liệt, tuyến giáp, ADN: dựng bằng mã. Mọi thứ là hàm thuần của t và p (0..1 tiến độ ca).
   Máy quay chỉ đẩy/lùi chậm, không chạy vòng. `lech` đẩy cơ quan sang nửa khung đối diện thẻ chữ. */
import {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import {NenMo, taoHinhViKhuan, taoNgauNhien, taoOng, useMoiTruong} from '../../src/common/giai-phau';
import {buildCanal, buildCervix, buildUterusWall, buildOvary, makeTubePipe, OVARY_C, OVARY_R} from '../../V013 - 2026-11-27 - lap-tu-cung/canh-3d/giai-phau';
import {LOBES, TREE} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/giai-phau';

export type CoQuan = 'gan' | 'tuCung' | 'daDay' | 'daiTrang' | 'phoi' | 'tienLiet' | 'tuyenGiap' | 'adn';
export type Dac = {
  /** hệ số đẩy máy trong ca: 1 = đứng yên, >1 = tiến gần dần */
  day?: number;
  /** khoảng cách máy (hệ số so với mặc định) */
  xa?: number;
  /** điểm nhìn (đơn vị của cơ quan) */
  tam?: [number, number, number];
  /** nốt / polyp / vùng tổn thương: 0..1 */
  not?: number;
  /** polyp bị cắt: 0..1 */
  cat?: number;
  virus?: number;
  que?: boolean;
  soi?: boolean;
  viKhuan?: number;
};

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const kep = (v: number) => Math.max(0, Math.min(1, v));
const mem = (v: number) => v * v * (3 - 2 * v);

const chat = (color: string, opt: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.45, clearcoat: 0.45, clearcoatRoughness: 0.4, ...opt});

const VANG = chat('#ffc94d', {emissive: '#7a4a00', emissiveIntensity: 0.5});
const HONG = chat('#d9707c');
const HONG_NHAT = chat('#eaa0a0');
const DO_SAM = chat('#a83c4c');
const NGA = chat('#f1dcc4');
const KIM = chat('#dfe6ee', {metalness: 0.65, roughness: 0.3});
const DEN = chat('#2b3038', {roughness: 0.35});

const Khoi = ({geo, mat, p, s = 1, r}: {geo: THREE.BufferGeometry; mat: THREE.Material; p?: [number, number, number] | THREE.Vector3; s?: number | [number, number, number]; r?: [number, number, number]}) => (
  <mesh geometry={geo} material={mat} position={p as [number, number, number]} scale={s} rotation={r} />
);

const CAU = new THREE.SphereGeometry(1, 40, 28);
const TRU = new THREE.CylinderGeometry(1, 1, 1, 24);

/* ---------- gan (lưới thật) ---------- */
let ganCache: THREE.BufferGeometry[] | null = null;
const TEP_GAN = 'mo-hinh/gan-day-du.glb';
const useGan = () => {
  const [lu, setLu] = useState(ganCache);
  const [cho] = useState(() => (ganCache ? null : delayRender('nạp mô hình gan')));
  useEffect(() => {
    if (ganCache) {
      if (cho !== null) continueRender(cho);
      return;
    }
    new GLTFLoader().load(
      staticFile(TEP_GAN),
      (gltf) => {
        gltf.scene.updateMatrixWorld(true);
        const theo: {ten: string; g: THREE.BufferGeometry}[] = [];
        gltf.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (!m.isMesh) return;
          const g = m.geometry.clone();
          // thuộc tính nén số: đổi sang số thực trước khi nhân ma trận
          for (const k of ['position', 'normal']) {
            const a = g.getAttribute(k);
            const f = new Float32Array(a.count * 3);
            const v = new THREE.Vector3();
            for (let i = 0; i < a.count; i++) {
              v.fromBufferAttribute(a, i);
              f.set([v.x, v.y, v.z], i * 3);
            }
            g.setAttribute(k, new THREE.BufferAttribute(f, 3));
          }
          g.applyMatrix4(m.matrixWorld);
          theo.push({ten: `${o.name}|${o.parent?.name ?? ''}`, g});
        });
        ganCache = theo.map((x) => Object.assign(x.g, {name: x.ten}));
        setLu(ganCache);
        if (cho !== null) continueRender(cho);
      },
      undefined,
      (e) => {
        throw e;
      },
    );
  }, [cho]);
  return lu;
};
const MAT_GAN = chat('#8f3a2c', {roughness: 0.5, clearcoat: 0.6});
const matTheoTen = (ten: string) => (/mat|tui/i.test(ten) ? chat('#6f8f3a') : /cua|chu|tinh/i.test(ten) ? chat('#4a6fae') : /dong/i.test(ten) ? chat('#c43d3d') : /ong/i.test(ten) ? chat('#8aa04a') : MAT_GAN);

const Gan = ({t, d, geo}: {t: number; d: Dac; geo: THREE.BufferGeometry[]}) => {
  const mats = useMemo(() => geo.map((g) => matTheoTen(g.name)), [geo]);
  const virus = useMemo(() => {
    const r = taoNgauNhien('v071-virus');
    return Array.from({length: 26}, () => ({p: V3((r() - 0.5) * 26, (r() - 0.5) * 17, 6 + r() * 6), s: 0.4 + r() * 0.45, f: r() * 6}));
  }, []);
  const gai = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  return (
    <>
      {geo.map((g, i) => (
        <mesh key={i} geometry={g} material={mats[i]} />
      ))}
      {d.not ? <Khoi geo={CAU} mat={VANG} p={[-4.6, 1.6, 7.2]} s={1.5 * mem(d.not) * (1 + 0.05 * Math.sin(t * 2.6))} /> : null}
      {d.virus
        ? virus.map((v, i) => (
            <group key={i} position={[v.p.x + 0.5 * Math.sin(t * 0.7 + v.f), v.p.y + 0.5 * Math.cos(t * 0.9 + v.f), v.p.z]} scale={v.s * mem(kep(d.virus! * 1.6 - i / 40))}>
              <Khoi geo={gai} mat={VANG} />
            </group>
          ))
        : null}
    </>
  );
};

/* ---------- tử cung ---------- */
const TuCung = ({t, d}: {t: number; d: Dac}) => {
  const g = useMemo(
    () => ({
      thanh: buildUterusWall(),
      co: buildCervix(),
      ong: buildCanal(),
      trung: buildOvary(),
      voi: [makeTubePipe(1).geometry, makeTubePipe(-1).geometry],
    }),
    [],
  );
  const dom = useMemo(() => {
    const r = taoNgauNhien('v071-co');
    return Array.from({length: 16}, () => ({p: [(r() - 0.5) * 0.75, -2.35 - r() * 0.8, 0.42] as [number, number, number], s: 0.07 + r() * 0.09}));
  }, []);
  const q = d.que ? 0.5 - 0.5 * Math.cos(t * 2.4) : 0;
  return (
    <>
      <Khoi geo={g.thanh} mat={HONG} />
      <Khoi geo={g.co} mat={HONG_NHAT} />
      <Khoi geo={g.ong} mat={DO_SAM} />
      {g.voi.map((v, i) => (
        <Khoi key={i} geo={v} mat={HONG_NHAT} />
      ))}
      {[1, -1].map((s) => (
        <Khoi key={s} geo={g.trung} mat={NGA} p={[OVARY_C.x * s, OVARY_C.y, OVARY_C.z]} s={[OVARY_R.x, OVARY_R.y, OVARY_R.z]} />
      ))}
      {d.not ? dom.map((c, i) => <Khoi key={i} geo={CAU} mat={VANG} p={c.p} s={c.s * mem(kep(d.not! * 2 - i / 16))} />) : null}
      {d.que ? (
        <group position={[0.12 * Math.sin(t * 3.1), -5.4 + 1.5 * q, 0.75]}>
          <Khoi geo={TRU} mat={KIM} p={[0, -1.4, 0]} s={[0.09, 3, 0.09]} />
          <Khoi geo={CAU} mat={NGA} p={[0, 0.3, 0]} s={[0.2, 0.42, 0.2]} />
        </group>
      ) : null}
    </>
  );
};

/* ---------- dạ dày ---------- */
const DD_DUONG: [number, number, number][] = [
  [1.2, 7.5, 0],
  [1.0, 5.0, 0],
  [2.3, 3.2, 0],
  [2.9, 0.6, 0],
  [1.6, -1.8, 0],
  [-0.8, -2.8, 0],
  [-3.2, -2.1, 0],
  [-4.6, -2.9, 0],
  [-4.8, -5.4, 0],
];
const ban = (u: number) => {
  const moc: [number, number][] = [[0, 0.55], [0.14, 0.62], [0.28, 2.3], [0.45, 2.75], [0.6, 2.1], [0.72, 1.25], [0.8, 0.5], [0.86, 0.85], [1, 0.75]];
  for (let i = 1; i < moc.length; i++)
    if (u <= moc[i][0]) {
      const [a, ra] = moc[i - 1];
      const [b, rb] = moc[i];
      return ra + (rb - ra) * mem((u - a) / (b - a));
    }
  return 0.75;
};
const DaDay = ({t, d}: {t: number; d: Dac}) => {
  const ong = useMemo(() => taoOng({duong: DD_DUONG, banKinh: ban, canh: 48, buoc: 150, capDau: true, capCuoi: true, nanSong: (u, a) => (u > 0.25 && u < 0.72 ? 0.07 * Math.sin(a * 14 + u * 9) : 0), mau: {a: '#e3948d', b: '#c9636b', tanSo: 0.5, hatGiong: 'daday'}}), []);
  const mat = useMemo(() => chat('#ffffff', {vertexColors: true, clearcoat: 0.6}), []);
  const vk = useMemo(() => {
    const r = taoNgauNhien('v071-hp');
    return Array.from({length: 22}, () => {
      const u = 0.28 + r() * 0.42;
      return {u, a: -0.9 + r() * 1.8, f: r() * 6, q: [r() * 6, r() * 6, r() * 6] as [number, number, number]};
    });
  }, []);
  const hp = useMemo(() => taoHinhViKhuan('v071', '#b9d95a'), []);
  const matVk = useMemo(() => chat('#ffffff', {vertexColors: true, emissive: '#3a4a00', emissiveIntensity: 0.4}), []);
  const diemSoi = useMemo(() => new THREE.CatmullRomCurve3([V3(1.6, 12, 4), V3(1.3, 7.4, 2.4), V3(1.6, 4.4, 2.7), V3(2.6, 1.6, 3.4)]), []);
  const tay = kep(0.25 + d.day!);
  const ongSoi = useMemo(() => (d.soi ? new THREE.TubeGeometry(diemSoi, 60, 0.28, 16) : null), [diemSoi, d.soi]);
  return (
    <>
      <mesh geometry={ong.geometry} material={mat} />
      {d.viKhuan
        ? vk.map((c, i) => {
            const tam = ong.tam(c.u);
            const r = ban(c.u) + 0.25;
            return <Khoi key={i} geo={hp} mat={matVk} p={[tam.x + r * Math.sin(c.a) * 0.8, tam.y + 0.15 * Math.sin(t * 2 + c.f), tam.z + r * Math.cos(c.a)]} r={[c.q[0], c.q[1], c.q[2] + 0.25 * Math.sin(t * 1.7 + c.f)]} s={0.62 * mem(kep(d.viKhuan! * 2 - i / 22))} />;
          })
        : null}
      {ongSoi && tay > 0 ? (
        <>
          <mesh geometry={ongSoi} material={DEN} />
          <Khoi geo={CAU} mat={VANG} p={[2.6, 1.6, 3.4]} s={0.4} />
          <pointLight position={[2.4, 1.2, 4]} intensity={14} distance={6} color="#fff2c0" />
        </>
      ) : null}
    </>
  );
};

/* ---------- đại tràng ---------- */
const DT_DUONG: [number, number, number][] = [
  [-6.4, -5.2, 0],
  [-7.2, -1.5, 0],
  [-7.0, 2.6, 0],
  [-5.6, 4.6, 0],
  [-2.2, 3.9, 0.4],
  [1.6, 3.7, 0.4],
  [5.2, 4.9, 0],
  [6.8, 3.0, 0],
  [7.0, -1.0, 0],
  [6.2, -3.9, 0],
  [3.0, -4.6, 0],
  [1.2, -6.2, 0],
  [0.6, -8.4, 0],
];
const DaiTrang = ({t, d}: {t: number; d: Dac}) => {
  const ong = useMemo(() => taoOng({duong: DT_DUONG, banKinh: (u) => (u > 0.93 ? 1.0 : 1.35 * (0.86 + 0.24 * Math.abs(Math.sin(u * Math.PI * 27)))), canh: 36, buoc: 300, capDau: true, capCuoi: true, mau: {a: '#e9a08f', b: '#cf6f6c', tanSo: 0.6, hatGiong: 'dt'}}), []);
  const mat = useMemo(() => chat('#ffffff', {vertexColors: true, clearcoat: 0.55, transparent: true, opacity: 0.62}), []);
  const uP = 0.685;
  const tam = ong.tam(uP);
  const cat = d.cat ?? 0;
  const s = mem(d.not ?? 0) * (1 + 0.04 * Math.sin(t * 2.4));
  const roi = mem(kep(cat * 1.6 - 0.6));
  return (
    <>
      <group position={[tam.x - 0.75, tam.y, tam.z + 0.45]}>
        {s > 0 ? <Khoi geo={TRU} mat={DO_SAM} p={[0.55, 0, 0]} r={[0, 0, Math.PI / 2]} s={[0.16 * s, 0.7, 0.16 * s]} /> : null}
        {s > 0 ? <Khoi geo={CAU} mat={VANG} p={[-1.4 * roi, -2.2 * roi, 0.2 * roi]} s={0.72 * s} /> : null}
        {cat > 0 && cat < 0.85 ? (
          <mesh position={[0.35, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.15 - 0.85 * mem(kep(cat * 1.7))} material={KIM}>
            <torusGeometry args={[0.75, 0.06, 10, 48]} />
          </mesh>
        ) : null}
      </group>
      <mesh geometry={ong.geometry} material={mat} renderOrder={2} />
    </>
  );
};

/* ---------- phổi ---------- */
const Phoi = ({t, d}: {t: number; d: Dac}) => {
  const vo = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#e58c96', roughness: 0.5, transparent: true, opacity: 0.3, depthWrite: false}), []);
  const cay = useMemo(() => chat('#f3cfc0'), []);
  const tui = useMemo(() => chat('#e9808d'), []);
  const tho = 1 + 0.025 * Math.sin(t * 1.5);
  return (
    <group scale={[tho, tho, tho]}>
      <mesh geometry={TREE.tubes} material={cay} />
      <mesh geometry={TREE.rings} material={NGA} />
      <mesh geometry={TREE.alveoli} material={tui} />
      {LOBES.map((l) => (
        <Khoi key={l.id} geo={CAU} mat={vo} p={l.c} s={l.r} />
      ))}
      {d.not ? <Khoi geo={CAU} mat={VANG} p={[-1.35, 0.1, 0.9]} s={0.17 * mem(d.not)} /> : null}
    </group>
  );
};

/* ---------- tuyến tiền liệt ---------- */
const TienLiet = ({t}: {t: number}) => {
  const bang = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#e9c46a', roughness: 0.35, transparent: true, opacity: 0.55, depthWrite: false}), []);
  const tuyen = useMemo(() => chat('#c9596a', {emissive: '#3a0a12', emissiveIntensity: 0.3}), []);
  const s = 1 + 0.015 * Math.sin(t * 2.2);
  return (
    <>
      <Khoi geo={CAU} mat={bang} p={[0, 2.6, 0]} s={[3.2, 2.7, 2.6]} />
      <group scale={s}>
        <Khoi geo={CAU} mat={tuyen} p={[-0.62, -1.3, 0]} s={[1.35, 1.25, 1.15]} />
        <Khoi geo={CAU} mat={tuyen} p={[0.62, -1.3, 0]} s={[1.35, 1.25, 1.15]} />
      </group>
      <Khoi geo={TRU} mat={NGA} p={[0, -2.4, 0.9]} s={[0.28, 3.6, 0.28]} />
      <Khoi geo={TRU} mat={NGA} p={[0, 0.2, 0.9]} s={[0.36, 1.2, 0.36]} />
      {[1, -1].map((k) => (
        <Khoi key={k} geo={TRU} mat={NGA} p={[3.5 * k, 5.1, -1.5]} r={[0, 0, -0.75 * k]} s={[0.22, 2.6, 0.22]} />
      ))}
    </>
  );
};

/* ---------- tuyến giáp ---------- */
const TuyenGiap = ({t, d}: {t: number; d: Dac}) => {
  const tuyen = useMemo(() => chat('#b8485a'), []);
  const notNho: [number, number, number, number][] = [
    [-2.3, -0.2, 1.25, 0.42],
    [-1.8, 1.3, 1.05, 0.26],
    [2.2, -0.9, 1.25, 0.34],
    [2.5, 0.8, 1.05, 0.22],
  ];
  return (
    <>
      <Khoi geo={TRU} mat={NGA} p={[0, -0.5, -0.4]} s={[1.15, 10, 1.15]} />
      {Array.from({length: 11}, (_, i) => (
        <mesh key={i} position={[0, -5 + i * 0.9, -0.4]} rotation={[Math.PI / 2, 0, 0]} material={HONG_NHAT}>
          <torusGeometry args={[1.18, 0.17, 10, 40]} />
        </mesh>
      ))}
      {[1, -1].map((k) => (
        <Khoi key={k} geo={CAU} mat={tuyen} p={[2.1 * k, 0.5, 0.1]} r={[0, 0, -0.18 * k]} s={[1.35, 2.7, 1.25]} />
      ))}
      <Khoi geo={CAU} mat={tuyen} p={[0, -0.6, 0.55]} s={[1.5, 0.6, 0.55]} />
      {d.not ? notNho.map((n, i) => <Khoi key={i} geo={CAU} mat={VANG} p={[n[0], n[1], n[2]]} s={n[3] * mem(kep(d.not! * 2 - i / 4)) * (1 + 0.05 * Math.sin(t * 2 + i))} />) : null}
    </>
  );
};

/* ---------- ADN ---------- */
const Adn = ({t}: {t: number}) => {
  const a = chat('#ff8a7a');
  const b = chat('#7fc4ff');
  const pts = Array.from({length: 38}, (_, i) => {
    const y = -9 + i * 0.5;
    const g = i * 0.42 + t * 0.35;
    return {y, a: V3(2.1 * Math.cos(g), y, 2.1 * Math.sin(g)), b: V3(-2.1 * Math.cos(g), y, -2.1 * Math.sin(g)), g};
  });
  return (
    <group rotation={[0, 0, 0.32]}>
      {pts.map((p, i) => (
        <group key={i}>
          <Khoi geo={CAU} mat={a} p={p.a} s={0.42} />
          <Khoi geo={CAU} mat={b} p={p.b} s={0.42} />
          {i % 2 === 0 ? <Khoi geo={TRU} mat={i === 20 ? VANG : NGA} p={[0, p.y, 0]} r={[0, -p.g, Math.PI / 2]} s={[i === 20 ? 0.3 : 0.13, 4.2, i === 20 ? 0.3 : 0.13]} /> : null}
        </group>
      ))}
    </group>
  );
};

const NEN: Record<CoQuan, {xa: number; tam: [number, number, number]; tren: string; giua: string; duoi: string}> = {
  gan: {xa: 52, tam: [0, 0, 0], tren: '#5a3a2c', giua: '#3a2018', duoi: '#1c0e0a'},
  tuCung: {xa: 25, tam: [0, -1.1, 0], tren: '#6a2a44', giua: '#45182c', duoi: '#220a16'},
  daDay: {xa: 34, tam: [-0.5, 0.6, 0], tren: '#5c2a30', giua: '#3c1620', duoi: '#1e0a10'},
  daiTrang: {xa: 39, tam: [0, -0.6, 0], tren: '#55303a', giua: '#371b24', duoi: '#1c0c12'},
  phoi: {xa: 17, tam: [0, 0.3, 0], tren: '#2a4058', giua: '#182838', duoi: '#0a121c'},
  tienLiet: {xa: 25, tam: [0, 0.4, 0], tren: '#2c3e58', giua: '#1a2638', duoi: '#0c121c'},
  tuyenGiap: {xa: 25, tam: [0, 0, 0], tren: '#4a2c48', giua: '#2e182e', duoi: '#160a18'},
  adn: {xa: 30, tam: [0, 0, 0], tren: '#243a5c', giua: '#142440', duoi: '#080e1e'},
};

const Canh = ({t, p, loai, d, ben, gan}: {t: number; p: number; loai: CoQuan; d: Dac; ben: 'l' | 'r' | null; gan: THREE.BufferGeometry[] | null}) => {
  const {camera, scene} = useThree();
  useMoiTruong(0.4);
  const n = NEN[loai];
  const pc = camera as THREE.PerspectiveCamera;
  const xa = (n.xa * (d.xa ?? 1)) / (1 + ((d.day ?? 1.09) - 1) * p);
  const tam = d.tam ?? n.tam;
  // thẻ bên trái thì cơ quan nằm nửa phải: dời điểm nhìn sang trái
  const ngang = xa * Math.tan((32 * Math.PI) / 360) * (16 / 9) * 0.4;
  const dx = ben === 'l' ? -ngang : ben === 'r' ? ngang : 0;
  pc.position.set(tam[0] + dx, tam[1] + xa * 0.05, tam[2] + xa);
  pc.lookAt(tam[0] + dx, tam[1], tam[2]);
  pc.fov = 32;
  pc.near = 0.5;
  pc.far = 800;
  pc.updateProjectionMatrix();
  pc.updateMatrixWorld(true);
  scene.background = null;
  return (
    <>
      <NenMo t={t} xa={xa * 1.9} so={50} hat={90} tren={n.tren} giua={n.giua} duoi={n.duoi} hatGiong={`v071-${loai}`} />
      <hemisphereLight args={['#ffe4dc', '#231018', 0.75]} />
      <directionalLight position={[-30, 50, 60]} intensity={2.0} color="#fff0e4" />
      <directionalLight position={[50, -10, 30]} intensity={0.8} color="#a8ccff" />
      {loai === 'gan' && gan && <Gan t={t} d={d} geo={gan} />}
      {loai === 'tuCung' && <TuCung t={t} d={d} />}
      {loai === 'daDay' && <DaDay t={t} d={{...d, day: p}} />}
      {loai === 'daiTrang' && <DaiTrang t={t} d={d} />}
      {loai === 'phoi' && <Phoi t={t} d={d} />}
      {loai === 'tienLiet' && <TienLiet t={t} />}
      {loai === 'tuyenGiap' && <TuyenGiap t={t} d={d} />}
      {loai === 'adn' && <Adn t={t} />}
    </>
  );
};

/** Lớp 3D phủ kín khung */
// lưới gan phải nạp xong trước khi dựng canvas: canvas chỉ vẽ lại khi khung đổi
export const CoQuan3D = ({t, p, loai, d = {}, ben = null}: {t: number; p: number; loai: CoQuan; d?: Dac; ben?: 'l' | 'r' | null}) => {
  const gan = useGan();
  if (loai === 'gan' && !gan) return null;
  return (
    <ThreeCanvas key={loai} width={1920} height={1080} camera={{fov: 32, position: [0, 0, 40]}}>
      <Canh t={t} p={p} loai={loai} d={d} ben={ben} gan={gan} />
    </ThreeCanvas>
  );
};
