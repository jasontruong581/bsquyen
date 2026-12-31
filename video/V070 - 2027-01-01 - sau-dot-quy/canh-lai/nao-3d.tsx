/* Não 3D của V070: lưới não thật BodyParts3D (CC BY 4.0, ghi công trong post.json và public/mo-hinh/GHI-CONG.txt), nhìn mặt bên bán cầu TRÁI.
   Trên mặt vỏ não có "đường nối" vẽ bằng mã (chỉ là minh hoạ): vùng tổn thương tối đi và đứt đường, đường nối mới mọc vòng quanh.
   Mọi thứ là hàm thuần của t (giây). Máy quay chỉ đẩy/lùi chậm, không chạy vòng; đổi góc bằng cắt thẳng giữa các ca. */
import {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as THREE from 'three';
import {taoNgauNhien, useMoiTruong} from '../../src/common/giai-phau';
import {anh} from './moc';
import {tep} from './nhip';

const TAM = new THREE.Vector3(0, 43.8, 1.2);
/** Máy quay nhìn từ bên trái của người bệnh (+x). `tam` = điểm nhìn, `xa` = khoảng cách */
export type GocNao = {tam: [number, number, number]; xa: number; nhac?: number; lech?: number};
export const GOC = {
  toan: {tam: [0, -0.8, 0.5], xa: 44} as GocNao,
  toanPhai: {tam: [0, -0.8, 3.5], xa: 44} as GocNao,
  ton: {tam: [3, 1.6, 0.8], xa: 34, lech: 0.1} as GocNao,
  vong: {tam: [3, 1.2, -0.2], xa: 39, lech: -0.12} as GocNao,
  tren: {tam: [1, 1.0, 0.5], xa: 42, nhac: 0.34} as GocNao,
  ngonNgu: {tam: [3, -0.6, 1.6], xa: 42, lech: 0.18} as GocNao,
  /** cận vùng tổn thương */
  canTon: {tam: [6, 3.0, 1.0], xa: 20, lech: 0.44, nhac: 0.14} as GocNao,
  /** cận đường nối mới mọc quanh vùng tổn thương */
  canMoi: {tam: [6, 3.0, 1.0], xa: 26, lech: 0.4, nhac: 0.22} as GocNao,
  canXung: {tam: [6, 2.6, 0.2], xa: 24, lech: 0.44, nhac: 0.02} as GocNao,
};
export const VUNG_TON = new THREE.Vector3(6, 3.6, 1.0);
const R_TON = 2.5;
/** Vùng ngôn ngữ (ước lệ): quanh rãnh bên của bán cầu trái */
export const VUNG_NOI = [new THREE.Vector3(5.6, -0.6, 4.2), new THREE.Vector3(6, -0.2, -1.8)];

type Duong = {geo: THREE.BufferGeometry; cong: THREE.CatmullRomCurve3; chet: boolean; pha: number; so: number};
type Nao = {vo: THREE.BufferGeometry; than: THREE.BufferGeometry; goc: Float32Array; lanh: Duong[]; moi: Duong[]; nutLanh: THREE.BufferGeometry; nutChet: THREE.BufferGeometry};

let cache: Nao | null = null;
let dangNap: Promise<Nao> | null = null;

const bake = (o: THREE.Object3D) => {
  const m = o as THREE.Mesh;
  const src = m.geometry;
  const pos = src.getAttribute('position');
  const nor = src.getAttribute('normal');
  const nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
  const p = new Float32Array(pos.count * 3);
  const n = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).sub(TAM);
    p.set([v.x, v.y, v.z], i * 3);
    v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
    n.set([v.x, v.y, v.z], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  const idx = src.getIndex();
  if (idx) g.setIndex(Array.from(idx.array as ArrayLike<number>));
  return g;
};

const dung = (gltf: {scene: THREE.Object3D}): Nao => {
  gltf.scene.updateMatrixWorld(true);
  const theo: Record<string, THREE.BufferGeometry> = {};
  gltf.scene.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) theo[o.name] = bake(o);
  });
  const vo = mergeGeometries([theo['nao-trai'], theo['nao-phai']], false);
  const than = theo['than-nao'];
  const trai = theo['nao-trai'];
  const P = trai.getAttribute('position');
  const N = trai.getAttribute('normal');

  // Điểm mặt ngoài bên trái (pháp tuyến hướng ra +x), lọc theo ô lưới: mỗi ô chỉ giữ điểm ngoài cùng
  const o = new Map<string, {p: THREE.Vector3; n: THREE.Vector3}>();
  for (let i = 0; i < P.count; i++) {
    const n = new THREE.Vector3().fromBufferAttribute(N, i);
    if (n.x < 0.35) continue;
    const p = new THREE.Vector3().fromBufferAttribute(P, i);
    const k = `${Math.round(p.y / 0.7)}_${Math.round(p.z / 0.7)}`;
    const cu = o.get(k);
    if (!cu || p.x > cu.p.x) o.set(k, {p, n});
  }
  const mat = [...o.values()];
  const rng = taoNgauNhien('nao-v070');

  // Nút: lấy mẫu cách đều (điểm xa nhất so với các nút đã chọn)
  const nut: {p: THREE.Vector3; n: THREE.Vector3}[] = [mat[0]];
  const d2 = mat.map((m) => m.p.distanceToSquared(mat[0].p));
  while (nut.length < 78) {
    let best = 0;
    for (let i = 1; i < mat.length; i++) if (d2[i] > d2[best]) best = i;
    nut.push(mat[best]);
    for (let i = 0; i < mat.length; i++) d2[i] = Math.min(d2[i], mat[i].p.distanceToSquared(mat[best].p));
  }

  /** Đưa điểm lên sát mặt ngoài: x = x lớn nhất của mặt quanh (y, z) + khe hở */
  const lenMat = (p: THREE.Vector3, ho: number) => {
    let x = -Infinity;
    for (const m of mat) {
      const dy = m.p.y - p.y;
      const dz = m.p.z - p.z;
      if (dy * dy + dz * dz < 0.8) x = Math.max(x, m.p.x);
    }
    return new THREE.Vector3((Number.isFinite(x) ? x : p.x) + ho, p.y, p.z);
  };
  const duongQua = (diem: THREE.Vector3[], ho: number, r: number, chet: boolean, so: number): Duong => {
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s < diem.length - 1; s++) {
      const a = diem[s];
      const b = diem[s + 1];
      const n = Math.max(2, Math.ceil(a.distanceTo(b) / 0.8));
      for (let i = s === 0 ? 0 : 1; i <= n; i++) pts.push(lenMat(a.clone().lerp(b, i / n), ho));
    }
    const cong = new THREE.CatmullRomCurve3(pts);
    return {geo: new THREE.TubeGeometry(cong, Math.max(12, pts.length * 4), r, 6, false), cong, chet, pha: rng(), so};
  };

  const trong = (p: THREE.Vector3, r: number) => Math.hypot(p.y - VUNG_TON.y, p.z - VUNG_TON.z) < r;
  const lanh: Duong[] = [];
  const co = new Set<string>();
  nut.forEach((a, i) => {
    nut
      .map((b, j) => ({j, d: a.p.distanceTo(b.p)}))
      .filter((x) => x.j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, 2)
      .forEach(({j}) => {
        const k = i < j ? `${i}_${j}` : `${j}_${i}`;
        if (co.has(k)) return;
        co.add(k);
        const b = nut[j];
        const giua = a.p.clone().lerp(b.p, 0.5);
        lanh.push(duongQua([a.p, b.p], 0.14, 0.06, trong(a.p, R_TON) || trong(b.p, R_TON) || trong(giua, R_TON), lanh.length));
      });
  });

  // Đường nối mới: cung vòng quanh vùng tổn thương, từ phía này sang phía kia
  // điểm cung nằm ngoài bóng não thì kéo về phía vùng tổn thương cho tới khi có mặt não bên dưới (không để đường lơ lửng)
  const coMat = (p: THREE.Vector3) => mat.some((m) => (m.p.y - p.y) ** 2 + (m.p.z - p.z) ** 2 < 0.5);
  const tren = (goc: number, r: number) => {
    let k = r;
    let p = new THREE.Vector3(VUNG_TON.x, VUNG_TON.y + Math.sin(goc) * k, VUNG_TON.z + Math.cos(goc) * k);
    while (!coMat(p) && k > 0.5) {
      k -= 0.3;
      p = new THREE.Vector3(VUNG_TON.x, VUNG_TON.y + Math.sin(goc) * k, VUNG_TON.z + Math.cos(goc) * k);
    }
    return p;
  };
  const CUNG: [number, number, number][] = [
    [150, 30, 3.0], [205, 335, 3.2], [120, 45, 3.6], [230, 310, 4.2], [170, 10, 3.9], [255, 20, 3.8], [100, 200, 3.4], [60, -40, 3.7], [140, 260, 4.1],
  ];
  const moi = CUNG.map(([a, b, r], i) => {
    const pts = Array.from({length: 7}, (_, k) => {
      const g = THREE.MathUtils.degToRad(a + ((b - a) * k) / 6);
      return tren(g, r * (1 + 0.1 * Math.sin(k * 2.1 + i)));
    });
    return duongQua(pts, 0.3, 0.075, false, i);
  });

  const hat = (ds: {p: THREE.Vector3}[], r: number) =>
    mergeGeometries(
      ds.map((m) => {
        const g = new THREE.SphereGeometry(r, 10, 8);
        const q = lenMat(m.p, 0.16);
        g.translate(q.x, q.y, q.z);
        return g;
      }),
      false,
    );

  // màu gốc từng đỉnh: hồng kem, chỗ lõm (pháp tuyến hướng vào tâm) tối hơn để nhìn rõ hồi não
  const vp = vo.getAttribute('position');
  const goc = new Float32Array(vp.count * 3);
  const c = new THREE.Color('#d99c96');
  for (let i = 0; i < vp.count; i++) goc.set([c.r, c.g, c.b], i * 3);
  vo.setAttribute('color', new THREE.BufferAttribute(goc.slice(), 3));
  return {vo, than, goc, lanh, moi, nutLanh: hat(nut.filter((m) => !trong(m.p, R_TON)), 0.17), nutChet: hat(nut.filter((m) => trong(m.p, R_TON)), 0.17)};
};

const nap = () =>
  (dangNap ??= new Promise<Nao>((ok, loi) => new GLTFLoader().load(staticFile('mo-hinh/co-mach-nao-day-du.glb'), (g) => ok((cache = dung(g))), undefined, loi)));

const useNao = () => {
  const [nao, setNao] = useState<Nao | null>(cache);
  const [giu] = useState(() => (cache ? null : delayRender('Nạp mô hình não', {timeoutInMilliseconds: 180000})));
  useEffect(() => {
    let song = true;
    nap().then((n) => {
      if (song) setNao(n);
    });
    return () => {
      song = false;
    };
  }, []);
  return {nao, giu};
};

export type TrangThaiNao = {
  /** 0..1 vùng tổn thương tối đi */
  ton: number;
  /** 0..1 đường nối mới mọc */
  moc: number;
  /** số đường nối mới được dùng (tối đa 9) */
  soMoi?: number;
  /** 0..1 cả mạng sáng lên */
  sang?: number;
  /** 0..1 vùng ngôn ngữ sáng */
  noi?: number;
};

export const mayNao = (goc: GocNao, p: number, rong: number, cao: number) => {
  const cam = new THREE.PerspectiveCamera(32, rong / cao, 1, 400);
  const tam = new THREE.Vector3(...goc.tam);
  const xa = goc.xa * (1 - 0.07 * p);
  // lệch tâm: đưa não sang một bên khung, chừa chỗ cho thẻ
  tam.z += (goc.lech ?? 0) * xa * 0.5;
  const nhac = goc.nhac ?? 0.08;
  cam.position.set(tam.x + Math.cos(nhac) * xa, tam.y + Math.sin(nhac) * xa, tam.z + 0.12 * xa);
  cam.lookAt(tam);
  cam.updateMatrixWorld(true);
  return cam;
};

const Canh = ({t, nao, giu, goc, p, tt}: {t: number; nao: Nao; giu: number | null; goc: GocNao; p: number; tt: TrangThaiNao}) => {
  const {camera, size, advance, scene} = useThree();
  useMoiTruong(0.35);
  const c = mayNao(goc, p, size.width, size.height);
  const pc = camera as THREE.PerspectiveCamera;
  pc.position.copy(c.position);
  pc.quaternion.copy(c.quaternion);
  pc.fov = c.fov;
  pc.near = 1;
  pc.far = 400;
  pc.updateProjectionMatrix();
  pc.updateMatrixWorld(true);
  scene.background = null;
  useEffect(() => {
    if (giu === null) return;
    advance(performance.now() / 1000);
    requestAnimationFrame(() => continueRender(giu));
  }, [advance, giu]);

  const mats = useMemo(
    () => ({
      vo: new THREE.MeshPhysicalMaterial({vertexColors: true, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 0.7}),
      than: new THREE.MeshPhysicalMaterial({color: '#c98a86', roughness: 0.6}),
      lanh: new THREE.MeshBasicMaterial({color: '#ffd08a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
      chet: new THREE.MeshBasicMaterial({color: '#4a2530', transparent: true, depthWrite: false}),
      moi: new THREE.MeshBasicMaterial({color: '#6ff2c8', transparent: true, depthWrite: false}),
      quang: new THREE.MeshBasicMaterial({color: '#35d8a8', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.35}),
      xung: new THREE.MeshBasicMaterial({color: '#fff6dc', transparent: true, depthWrite: false}),
      nut: new THREE.MeshBasicMaterial({color: '#ffe3ae'}),
      nutChet: new THREE.MeshBasicMaterial({color: '#e8b36f'}),
    }),
    [],
  );
  const sang = tt.sang ?? 0;
  mats.lanh.opacity = 0.5 + 0.35 * sang;
  mats.nutChet.color.set('#ffe3ae').lerp(new THREE.Color('#3a1a26'), tt.ton);

  // tô vùng tổn thương và vùng ngôn ngữ lên đỉnh
  const col = nao.vo.getAttribute('color') as THREE.BufferAttribute;
  const pos = nao.vo.getAttribute('position');
  const arr = col.array as Float32Array;
  const toi = new THREE.Color('#4b2a45');
  const am = new THREE.Color('#ffb347');
  const v = new THREE.Vector3();
  const noi = tt.noi ?? 0;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let r = nao.goc[i * 3];
    let g = nao.goc[i * 3 + 1];
    let b = nao.goc[i * 3 + 2];
    if (v.x > 1.5) {
      const d = Math.hypot(v.y - VUNG_TON.y, v.z - VUNG_TON.z);
      const k = tt.ton * THREE.MathUtils.clamp((R_TON + 0.6 - d) / 1.2, 0, 1) * 0.92;
      r += (toi.r - r) * k;
      g += (toi.g - g) * k;
      b += (toi.b - b) * k;
      if (noi > 0) {
        const dn = Math.min(...VUNG_NOI.map((q) => Math.hypot(v.y - q.y, v.z - q.z)));
        const kn = noi * THREE.MathUtils.clamp((2.7 - dn) / 1.1, 0, 1) * 0.85;
        r += (am.r - r) * kn;
        g += (am.g - g) * kn;
        b += (am.b - b) * kn;
      }
    }
    arr[i * 3] = r;
    arr[i * 3 + 1] = g;
    arr[i * 3 + 2] = b;
  }
  col.needsUpdate = true;

  const soMoi = tt.soMoi ?? nao.moi.length;
  const xung = (d: Duong, k: number, r: number, toc: number) => {
    const q = d.cong.getPoint((((t * toc + d.pha + k * 0.5) % 1) + 1) % 1);
    return (
      <mesh key={`${d.so}-${k}-${r}`} position={q} material={mats.xung}>
        <sphereGeometry args={[r, 8, 6]} />
      </mesh>
    );
  };
  return (
    <>
      <hemisphereLight args={['#ffe2d2', '#2a1018', 0.55]} />
      <directionalLight position={[60, 40, 30]} intensity={1.5} color="#fff0e2" />
      <directionalLight position={[20, -10, -60]} intensity={0.9} color="#9fc4ff" />
      <directionalLight position={[-10, 60, 20]} intensity={0.5} color="#ffd9b0" />
      <mesh geometry={nao.vo} material={mats.vo} />
      <mesh geometry={nao.than} material={mats.than} />
      {nao.lanh.map((d) => (
        <mesh key={d.so} geometry={d.geo} material={d.chet && tt.ton > 0.5 ? mats.chet : mats.lanh} />
      ))}
      <mesh geometry={nao.nutLanh} material={mats.nut} />
      <mesh geometry={nao.nutChet} material={mats.nutChet} />
      {nao.lanh.filter((d, i) => i % 3 === 0 && !(d.chet && tt.ton > 0.5)).map((d) => xung(d, 0, 0.13 + 0.05 * sang, 0.45))}
      {tt.moc > 0 &&
        nao.moi.slice(0, soMoi).map((d, i) => {
          const f = THREE.MathUtils.clamp(tt.moc * (1 + 0.08 * soMoi) - i * 0.08, 0, 1);
          if (f <= 0) return null;
          const tong = d.geo.getIndex()!.count;
          d.geo.setDrawRange(0, Math.floor((f * tong) / 36) * 36);
          return (
            <group key={`m${i}`}>
              <mesh geometry={d.geo} material={mats.moi} renderOrder={3} />
              <mesh position={d.cong.getPoint(f)} material={mats.quang}>
                <sphereGeometry args={[0.3, 12, 10]} />
              </mesh>
              {f >= 1 && [0, 1].map((k) => xung(d, k, 0.2, 0.3))}
            </group>
          );
        })}
    </>
  );
};

/** Lớp 3D não phủ kín khung. `p` = 0..1 tiến độ đẩy máy trong ca */
export const Nao3D = ({t, goc, p, tt}: {t: number; goc: GocNao; p: number; tt: TrangThaiNao}) => {
  const {nao, giu} = useNao();
  return (
    <AbsoluteFill style={{background: '#1d0f15', overflow: 'hidden'}}>
      {/* nền: ảnh phòng khách mờ và tối, để khung không trơ một màu */}
      <Img src={staticFile(anh(tep('tap-di')))} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(22px) brightness(0.36) saturate(0.85)', transform: 'scale(1.08)'}} />
      <AbsoluteFill>
        <ThreeCanvas width={1920} height={1080} camera={{fov: 32, position: [50, 0, 0]}}>{nao && <Canh t={t} nao={nao} giu={giu} goc={goc} p={p} tt={tt} />}</ThreeCanvas>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
