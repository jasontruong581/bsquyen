/* Bàn tay có một vết đứt nhỏ ở đầu ngón trỏ (s1, s2, s15), dựng từ xương bàn tay thật BodyParts3D (ban-tay-day-du.glb, CC BY 4.0, ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt):
   các ngón được duỗi thẳng quanh khớp thật (trục đo từ mô hình), rồi "lớp da" là bao lồi quanh từng đốt xương, bàn tay và cổ tay (phình đều ra khỏi xương), nên bàn tay có
   tỉ lệ thật: đốt thon dần, mô cái, kẽ ngón, cổ tay hẹp. Lớp da chỉ là hình minh hoạ vẽ bằng mã. Đơn vị cm, ngón tay hướng +Y, lòng bàn tay hướng +Z (về phía máy quay). */
import {useMemo} from 'react';
import * as THREE from 'three';
import {ConvexGeometry} from 'three/examples/jsm/geometries/ConvexGeometry.js';
import {S, T, sm, win} from './moc';
import {wet} from './te-bao';
import {TRUC} from './ban-tay-du-lieu';
import type {Geos} from './nao';

const SKIN = '#F2B79F';
/** Dịch cả bàn tay (toạ độ mô hình, gốc ở cổ tay) về giữa khung */
const OFF = new THREE.Vector3(-1.5, -3.5, -1.5);

const v3 = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
const ZERO_Q = new THREE.Quaternion();
const CURL: Record<number, number[]> = {2: [0.16, 0.2, 0.12], 3: [0.12, 0.18, 0.12], 4: [0.18, 0.22, 0.14], 5: [0.24, 0.26, 0.14]};

type Placed = {name: string; pivot: THREE.Vector3; R: THREE.Quaternion; P: THREE.Vector3};
/** Chuỗi bốn đoạn (xương bàn tay + 3 đốt) của một ngón: duỗi thẳng theo hướng xương bàn tay rồi gập nhẹ về phía lòng bàn tay cho tự nhiên */
const chain = (f: number): {segs: Placed[]; tip: THREE.Vector3; dir: THREE.Vector3} => {
  const names = [`xbt-${f}`, `xn-${f}-1`, `xn-${f}-2`, `xn-${f}-3`];
  const ax = names.map((n) => TRUC[n]);
  const pivots = [v3(ax[0].prox)];
  for (let i = 0; i < 3; i++) pivots.push(v3(ax[i].dist).add(v3(ax[i + 1].prox)).multiplyScalar(0.5));
  const tipRest = v3(ax[3].dist);
  const dirs = names.map((_, i) => (i < 3 ? pivots[i + 1] : tipRest).clone().sub(pivots[i]).normalize());
  const flexAxis = new THREE.Vector3().crossVectors(dirs[0], new THREE.Vector3(0, 0, 1)).normalize();
  const segs: Placed[] = [];
  let cum = 0;
  names.forEach((name, i) => {
    if (i === 0) {
      segs.push({name, pivot: pivots[0], R: ZERO_Q.clone(), P: pivots[0].clone()});
      return;
    }
    cum += CURL[f][i - 1];
    const straight = new THREE.Quaternion().setFromUnitVectors(dirs[i], dirs[0]);
    const R = new THREE.Quaternion().setFromAxisAngle(flexAxis, cum).multiply(straight);
    const prev = segs[i - 1];
    segs.push({name, pivot: pivots[i], R, P: prev.P.clone().add(pivots[i].clone().sub(prev.pivot).applyQuaternion(prev.R))});
  });
  const last = segs[3];
  return {segs, tip: last.P.clone().add(tipRest.clone().sub(last.pivot).applyQuaternion(last.R)), dir: dirs[3].clone().applyQuaternion(last.R)};
};
const CHAINS = {2: chain(2), 3: chain(3), 4: chain(4), 5: chain(5)};

/** Điểm đặt vết đứt (đầu ngón trỏ, gần bụng ngón) trong toạ độ thế giới; độ cao mặt da ước lượng, vết được dán sát da lúc dựng */
export const CUT_WORLD = CHAINS[2].tip.clone().addScaledVector(CHAINS[2].dir, -0.55).add(new THREE.Vector3(0, 0, 0.95)).add(OFF);

/** Mức sáng "người hùng" quanh vết: lúc nhắc "cục máu đông" ở s1 và lúc "người hùng" ở s15 */
export const heroAt = (t: number) => Math.max(win(t, T.cuc1 - 0.1, T.cuc1 + 2.9, 0.5), win(t, S(15) + 0.05, T.sai15 + 0.5, 0.55));

type Tf = (p: THREE.Vector3) => THREE.Vector3;
/** 42 hướng đều trên mặt cầu (đỉnh của khối 20 mặt chia nhỏ một lần) để phình lớp da đều quanh xương */
const DIRS = (() => {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const pos = g.getAttribute('position');
  const seen = new Map<string, THREE.Vector3>();
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i).normalize();
    seen.set(`${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`, v);
  }
  return [...seen.values()];
})();
const hullPoints = (pts: THREE.Vector3[]) => {
  const g = new ConvexGeometry(pts);
  const pos = g.getAttribute('position');
  const seen = new Map<string, THREE.Vector3>();
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    seen.set(`${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`, v);
  }
  return [...seen.values()];
};
/** Lớp da quanh một hay nhiều xương: bao lồi của các đỉnh xương, phình thêm r (cm) đều mọi phía (tổng Minkowski với hình cầu), rồi làm mịn pháp tuyến */
const skinHull = (geos: Geos, names: string[], tf: Tf | Record<string, Tf>, r: number, keep?: (p: THREE.Vector3) => boolean): THREE.BufferGeometry => {
  const raw: THREE.Vector3[] = [];
  for (const name of names) {
    const g = geos['tay:' + name];
    if (!g) continue;
    const pos = g.getAttribute('position');
    const f = typeof tf === 'function' ? tf : tf[name];
    for (let i = 0; i < pos.count; i++) {
      const p = f(new THREE.Vector3().fromBufferAttribute(pos, i));
      if (!keep || keep(p)) raw.push(p);
    }
  }
  const base = hullPoints(raw);
  const pts: THREE.Vector3[] = [];
  const dirOf = new Map<string, THREE.Vector3>();
  for (const p of base)
    for (const d of DIRS) {
      const q = p.clone().addScaledVector(d, r);
      pts.push(q);
      dirOf.set(`${q.x.toFixed(3)},${q.y.toFixed(3)},${q.z.toFixed(3)}`, d);
    }
  const h = new ConvexGeometry(pts);
  // pháp tuyến mỗi đỉnh là hướng phình ra của chính nó: bề mặt tròn mượt, không lộ các mặt phẳng của bao lồi
  const pos = h.getAttribute('position');
  const nrm = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const d = dirOf.get(`${pos.getX(i).toFixed(3)},${pos.getY(i).toFixed(3)},${pos.getZ(i).toFixed(3)}`) ?? new THREE.Vector3(0, 0, 1);
    nrm.set([d.x, d.y, d.z], i * 3);
  }
  h.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  h.deleteAttribute('uv');
  return h;
};
const buildSkin = (geos: Geos) => {
  const out: THREE.BufferGeometry[] = [];
  const id: Tf = (p) => p;
  
  const MC = ['xbt-2', 'xbt-3', 'xbt-4', 'xbt-5'];
  const CARPAL = ['xc-thuyen', 'xc-nguyet', 'xc-tamgiac', 'xc-dau', 'xc-thang', 'xc-the', 'xc-ca', 'xc-moc'];
  // lòng bàn tay: xương cổ tay + nửa gần của bốn xương bàn tay (nửa xa đi theo từng ngón cho kẽ ngón không bị bịt)
  out.push(skinHull(geos, [...CARPAL, ...MC, 'xbt-1'], id, 1.0, (p) => p.y < 5.6 && (p.x < 3.2 || p.y < 3.0)));
  // phần xa của từng xương bàn tay (đầu xương bàn tay)
  for (const n of MC) out.push(skinHull(geos, [n], id, 0.72, (p) => p.y > 3.4));
  // ba đốt của từng ngón, đã duỗi
  for (const f of [2, 3, 4, 5] as const) {
    const {segs} = CHAINS[f];
    const tfs: Record<string, Tf> = {};
    for (const s of segs) {
      tfs[s.name] = (p) => p.clone().sub(s.pivot).applyQuaternion(s.R).add(s.P);
    }
    const rr = [0, 0.66, 0.58, 0.5];
    segs.slice(1).forEach((s, i) => out.push(skinHull(geos, [s.name], tfs, rr[i + 1])));
  }
  // ngón cái và mô cái
  out.push(skinHull(geos, ['xbt-1'], id, 0.85));
  out.push(skinHull(geos, ['xn-1-1'], id, 0.78));
  out.push(skinHull(geos, ['xn-1-3'], id, 0.68));
  out.push(skinHull(geos, ['xc-thang', 'xc-the', 'xbt-1'], id, 1.15, (p) => p.y < 3.2));
  // cổ tay: các xương cổ tay và phần xa xương quay, xương trụ
  out.push(skinHull(geos, [...CARPAL, 'xuong-quay', 'xuong-tru'], id, 1.15, (p) => p.y > -22));
  return out;
};

const cutCurve = (surf: (x: number, y: number) => THREE.Vector3, c0: THREE.Vector3, side: THREE.Vector3, up: THREE.Vector3) => {
  const pts: THREE.Vector3[] = [];
  for (let k = -8; k <= 8; k++) {
    const u = (k / 8) * 0.62;
    const base = c0.clone().addScaledVector(side, u).addScaledVector(up, 0.03 * Math.sin(u * 6));
    pts.push(surf(base.x, base.y).add(new THREE.Vector3(0, 0, 0.02)));
  }
  return new THREE.CatmullRomCurve3(pts);
};

export const TayWorld = ({t, geos}: {t: number; geos: Geos}) => {
  const skin = useMemo(() => buildSkin(geos), [geos]);
  const m = useMemo(
    () => ({
      skin: wet(SKIN, {roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.4, sheen: 0.9, sheenColor: new THREE.Color('#FFD6C8'), emissive: new THREE.Color('#5A2A22'), emissiveIntensity: 0.35}),
      cut: new THREE.MeshStandardMaterial({color: '#8B1426', roughness: 0.4, emissive: new THREE.Color('#5A0A14'), emissiveIntensity: 0.6}),
      blood: wet('#B3101F', {roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04, emissive: new THREE.Color('#7A0A14'), emissiveIntensity: 0.55}),
      mouth: new THREE.MeshStandardMaterial({color: '#3A0510', roughness: 0.6, emissive: new THREE.Color('#2A0308'), emissiveIntensity: 0.5}),
      lip: new THREE.MeshStandardMaterial({color: '#C4505C', roughness: 0.5, emissive: new THREE.Color('#6A1A26'), emissiveIntensity: 0.5}),
      glow: new THREE.MeshBasicMaterial({color: '#FF7A3A', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
      star: new THREE.MeshBasicMaterial({color: '#FFE08A', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
    }),
    [],
  );
  const g = useMemo(() => ({star: new THREE.OctahedronGeometry(1, 0), ring: new THREE.TorusGeometry(1, 0.05, 8, 40), sph: new THREE.SphereGeometry(1, 24, 16)}), []);
  // vết đứt dán sát mặt da đầu ngón trỏ: bắn tia từ phía máy quay xuống lớp da của đốt xa
  const cut = useMemo(() => {
    const mesh = new THREE.Mesh(skin[SKIN_TIP_INDEX]);
    mesh.updateMatrixWorld(true);
    const ray = new THREE.Raycaster();
    const surf = (x: number, y: number) => {
      ray.set(new THREE.Vector3(x, y, 30), new THREE.Vector3(0, 0, -1));
      const hit = ray.intersectObject(mesh, false)[0];
      return hit ? hit.point.clone() : new THREE.Vector3(x, y, CUT_WORLD.z - OFF.z);
    };
    const d = CHAINS[2].dir;
    const c0 = CHAINS[2].tip.clone().addScaledVector(d, -0.55);
    const side = new THREE.Vector3(d.y, -d.x, 0).normalize();
    const up = new THREE.Vector3(d.x, d.y, 0).normalize();
    const p0 = surf(c0.x, c0.y);
    return {curve: cutCurve(surf, c0, side, up), p0, side, up};
  }, [skin]);
  const tube = useMemo(() => new THREE.TubeGeometry(cut.curve, 24, 0.05, 6, false), [cut]);
  // giọt máu: lớn dần từ 0,4 s, ngừng và nén lại thành vảy khi "máu tự cầm"; rồi tan đi khi chui vào vết (s2)
  const grow = sm(t, 0.4, 1.5);
  const stop = sm(t, T.cam - 0.1, 1.2);
  const dive = t >= S(2) - 0.5 && t < S(15) - 0.5 ? sm(t, S(2) - 0.12, S(3)) : 0;
  const rb = (0.06 + 0.17 * grow) * (1 - 0.62 * stop) * (1 - Math.min(1, dive * 2.2));
  const dark = sm(t, T.cam + 0.1, 1.4);
  m.blood.color.set('#B3101F').lerp(new THREE.Color('#5A0A14'), dark);
  m.cut.color.set('#9A1428').lerp(new THREE.Color('#7A1626'), dark);
  const hero = heroAt(t);
  const pulse = 1 + 0.12 * Math.sin(t * 6);
  m.glow.opacity = 0.42 * hero;
  m.star.opacity = hero;
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), cut.side);
  const p0 = cut.p0;
  const mouthW = 0.3 + 0.75 * dive;
  return (
    <group>
      <group position={OFF}>
        {skin.map((s, i) => (
          <mesh key={i} geometry={s} material={m.skin} />
        ))}
        <mesh geometry={tube} material={m.cut} renderOrder={3} />
        {dive > 0.001 && (
          <group position={[p0.x, p0.y, p0.z + 0.12]} quaternion={quat}>
            <mesh geometry={g.sph} material={m.lip} scale={[mouthW * 1.18, 0.26 * mouthW * 1.35, 0.02]} renderOrder={4} />
            <mesh geometry={g.sph} material={m.mouth} position={[0, 0, 0.03]} scale={[mouthW, 0.26 * mouthW, 0.02]} renderOrder={5} />
          </group>
        )}
        <mesh geometry={g.sph} material={m.blood} position={[p0.x, p0.y, p0.z + 0.04 + rb * 0.3]} scale={[rb * 1.15, rb * 0.95, rb * 0.62]} renderOrder={6} />
      </group>
      {hero > 0.01 && (
        <group position={[CUT_WORLD.x, CUT_WORLD.y, CUT_WORLD.z + 0.35]}>
          <mesh geometry={g.sph} material={m.glow} scale={0.55 * pulse * hero} renderOrder={8} />
          <mesh geometry={g.ring} material={m.glow} scale={0.95 * pulse} rotation={[0, 0, 0]} renderOrder={8} />
          {Array.from({length: 7}, (_, i) => {
            const a = (i / 7) * Math.PI * 2 + t * 0.9;
            const rr = 1.35 + 0.15 * Math.sin(t * 3 + i);
            const tw = 0.5 + 0.5 * Math.sin(t * 7 + i * 2);
            return <mesh key={i} geometry={g.star} material={m.star} position={[Math.cos(a) * rr, Math.sin(a) * rr, 0.1]} scale={[0.1 * tw, 0.2 * tw, 0.04]} rotation={[0, 0, a]} renderOrder={9} />;
          })}
        </group>
      )}
    </group>
  );
};

/** Chỉ số của lớp da đốt xa ngón trỏ trong mảng buildSkin: 1 (lòng bàn tay) + 4 (đầu xương bàn tay) + đốt của ngón trỏ (3 đốt, đốt xa là thứ ba) */
const SKIN_TIP_INDEX = 1 + 4 + 2;
