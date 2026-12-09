/* Những thứ mô hình BodyParts3D không có, tự vẽ bằng code (hình MINH HOẠ, không phải giải phẫu chính xác từng chi tiết):
   thanh xương dài (Bản 1), nền đỡ, đĩa đệm cắt ngang có nhân gel, tủy sống, 31 cặp rễ thần kinh, dây chằng dọc trước/sau, cơ bụng. */
import {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {DISC, SACRAL_CANAL, VERT} from './du-lieu';

const phys = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.4, metalness: 0, clearcoat: 0.4, clearcoatRoughness: 0.3, envMapIntensity: 0.9, ...o});

/* ---------- đường tâm ống sống (hệ mô hình), làm trơn z ---------- */
const canalPts: [number, number][] = (() => {
  const raw = VERT.map((v) => [v.c[1], v.canal] as [number, number]);
  const sm = raw.map((p, i) => {
    const a = raw[Math.max(0, i - 1)][1];
    const b = raw[Math.min(raw.length - 1, i + 1)][1];
    return [p[0], (a + p[1] * 2 + b) / 4] as [number, number];
  });
  return [[38, -0.8] as [number, number], ...sm, ...SACRAL_CANAL];
})();
/** z của tâm ống sống tại độ cao y (nội suy tuyến tính theo các điểm đo) */
export const canalZ = (y: number) => {
  for (let i = 0; i < canalPts.length - 1; i++) {
    const [y0, z0] = canalPts[i];
    const [y1, z1] = canalPts[i + 1];
    if (y <= y0 && y >= y1) return z0 + ((z1 - z0) * (y0 - y)) / (y0 - y1);
  }
  return canalPts[canalPts.length - 1][1];
};

/* ---------- ống loft: một đường cong, bán kính đổi dọc theo đường; drawRange để mọc dần ---------- */
const RADIAL = 12;
export const loftTube = (curve: THREE.Curve<THREE.Vector3>, segs: number, radius: (u: number) => number, radial = RADIAL) => {
  const pos: number[] = [];
  const idx: number[] = [];
  const frames = curve.computeFrenetFrames(segs, false);
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const p = curve.getPointAt(u);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const r = radius(u);
    for (let j = 0; j < radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const c = Math.cos(a) * r;
      const s = Math.sin(a) * r;
      pos.push(p.x + c * N.x + s * B.x, p.y + c * N.y + s * B.y, p.z + c * N.z + s * B.z);
    }
  }
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * radial + j;
      const b = i * radial + ((j + 1) % radial);
      const c = (i + 1) * radial + j;
      const d = (i + 1) * radial + ((j + 1) % radial);
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
const setGrow = (g: THREE.BufferGeometry, f: number) => g.setDrawRange(0, Math.floor(Math.max(0, Math.min(1, f)) * (g.index?.count ?? 0)));

/* ---------- thanh xương dài (Bản 1) và nền đỡ (Bản 4) ---------- */
const MAT_ROD = phys('#F1E6CE');
export const Rod = ({y0, y1, wobble = 0, opacity = 1}: {y0: number; y1: number; wobble?: number; opacity?: number}) => {
  const len = y1 - y0;
  const geo = useMemo(() => new THREE.CapsuleGeometry(2.1, len - 4.2, 12, 28), [len]);
  MAT_ROD.transparent = opacity < 0.995;
  MAT_ROD.opacity = opacity;
  return (
    <group position={[0.06, (y0 + y1) / 2, 0.4]} rotation={[wobble, 0, 0]}>
      <mesh geometry={geo} material={MAT_ROD} />
    </group>
  );
};

const MAT_PLINTH = phys('#2E8FD9', {roughness: 0.3, clearcoat: 0.8, transparent: true, opacity: 0.85});
const MAT_PLINTH_RING = new THREE.MeshBasicMaterial({color: '#7FD6FF', transparent: true, opacity: 0.8});
export const Plinth = ({y, k}: {y: number; k: number}) => (
  <group position={[0.06, y - (1 - k) * 6, 0.4]} scale={[k, k, k]}>
    <mesh material={MAT_PLINTH}>
      <cylinderGeometry args={[11, 11.6, 1.6, 64]} />
    </mesh>
    <mesh material={MAT_PLINTH_RING} position={[0, 0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[10.6, 11, 64]} />
    </mesh>
  </group>
);

/* ---------- đĩa đệm cắt ngang: vỏ nhiều lớp sợi (nêm cắt lộ các lớp) + nhân gel ở giữa ---------- */
const sectionTexture = (() => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const g = c.getContext('2d')!;
  const bands = 7;
  for (let i = 0; i < bands; i++) {
    g.fillStyle = i % 2 ? '#2A9F91' : '#5CD6C6';
    g.fillRect((256 / bands) * i, 0, 256 / bands + 1, 64);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();
const tex = (draw: (g: CanvasRenderingContext2D) => void, w: number, h: number, repeat?: [number, number]) => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
};
/* mặt bên: các dải sợi bắt chéo (vòng sợi); mặt trên/dưới: các vòng đồng tâm (lớp sợi) */
const fibreTex = tex((g) => {
  g.fillStyle = '#3CC6B6';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(15,100,92,0.55)';
  g.lineWidth = 5;
  for (let i = -128; i < 256; i += 32) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + 128, 128);
    g.stroke();
    g.beginPath();
    g.moveTo(i + 128, 0);
    g.lineTo(i, 128);
    g.stroke();
  }
}, 128, 128, [10, 1]);
const ringTex = tex((g) => {
  g.fillStyle = '#4FD1C1';
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(20,110,100,0.6)';
  g.lineWidth = 7;
  for (const f of [0.6, 0.68, 0.76, 0.84, 0.92]) {
    g.beginPath();
    g.arc(256, 256, f * 256, 0, Math.PI * 2);
    g.stroke();
  }
}, 512, 512);
const MAT_DISC_SIDE = phys('#FFFFFF', {map: fibreTex, roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.2});
const MAT_DISC_CAP = phys('#FFFFFF', {map: ringTex, roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.2});
const MAT_SECTION = new THREE.MeshStandardMaterial({map: sectionTexture, roughness: 0.5, side: THREE.DoubleSide});
const MAT_NUCLEUS = phys('#FFC247', {roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1, emissive: new THREE.Color('#8A5200'), emissiveIntensity: 0.3});
const NUC_R = 0.54; // nhân chiếm khoảng một nửa bán kính đĩa

/** a, b = bán kính ngang (x, z), h = bề dày; open 0..1 = độ mở của nêm cắt (100 độ); nucleus 0..1 = nhân gel hiện ra và bóp nhẹ theo phase */
export const DiscCut = ({pos, a, b, h, open, nucleus, phase = 0, scale = 1, thetaC = -1.1}: {pos: THREE.Vector3; a: number; b: number; h: number; open: number; nucleus: number; phase?: number; scale?: number; thetaC?: number}) => {
  const gap = (open * 100 * Math.PI) / 180;
  const start = thetaC + gap / 2;
  const len = Math.PI * 2 - gap;
  const q = Math.round(len * 40);
  const geo = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 72, 1, false, start, len), [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const edges = [thetaC - gap / 2, thetaC + gap / 2];
  const squish = 1 + 0.07 * Math.sin(phase * 8);
  return (
    <group position={pos} scale={scale}>
      <group scale={[a, h, b]}>
        <mesh geometry={geo} material={[MAT_DISC_SIDE, MAT_DISC_CAP, MAT_DISC_CAP]} />
        {open > 0.02 &&
          edges.map((th, i) => (
            <mesh key={i} position={[((1 + NUC_R) / 2) * Math.sin(th), 0, ((1 + NUC_R) / 2) * Math.cos(th)]} rotation={[0, th - Math.PI / 2, 0]} material={MAT_SECTION}>
              <planeGeometry args={[1 - NUC_R, 1]} />
            </mesh>
          ))}
        {nucleus > 0.01 && (
          <mesh scale={[NUC_R * nucleus * squish, 0.4 * nucleus / squish, NUC_R * nucleus * squish]} material={MAT_NUCLEUS}>
            <sphereGeometry args={[1, 40, 28]} />
          </mesh>
        )}
      </group>
    </group>
  );
};

/* ---------- tủy sống ---------- */
const MAT_CORD = phys('#FFEBA8', {roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.2});
const CORD_TOP = 38;
export const CORD_END = (DISC[18].c[1] + DISC[18].c[1] + VERT[19].c[1]) / 3 - 0.2; // gần đĩa L1-L2

const cordGeo = (() => {
  const ys = [CORD_TOP, 36, 33, 30, 27, 24, 20, 14, 8, 2, -3, -6, -8, CORD_END];
  const pts = ys.map((y) => new THREE.Vector3(0.06, y, canalZ(y)));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const total = CORD_TOP - CORD_END;
  const radius = (u: number) => {
    const y = CORD_TOP - u * total;
    const enlarge = Math.exp(-(((y - 26) / 5) ** 2)) * 0.12 + Math.exp(-(((y + 1) / 6) ** 2)) * 0.1;
    const taper = u > 0.9 ? Math.max(0.12, 1 - ((u - 0.9) / 0.1) ** 1.4 * 0.75) : 1;
    return (0.4 + enlarge) * taper;
  };
  return loftTube(curve, 120, radius, 16);
})();
export const SpinalCord = ({grow}: {grow: number}) => {
  setGrow(cordGeo, grow);
  const tipY = CORD_TOP - grow * (CORD_TOP - CORD_END);
  return (
    <>
      <mesh geometry={cordGeo} material={MAT_CORD} frustumCulled={false} />
      {grow > 0.01 && grow < 0.999 && (
        <mesh position={[0.06, tipY, canalZ(tipY)]} material={MAT_CORD}>
          <sphereGeometry args={[0.5, 16, 12]} />
        </mesh>
      )}
    </>
  );
};

/* ---------- 31 cặp dây thần kinh ---------- */
const MAT_NERVE = phys('#FFD23C', {roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.25});
type Nerve = {name: string; yc: number; ye: number; sacral: boolean};
export const NERVES: Nerve[] = (() => {
  const out: Nerve[] = [];
  const lin = (a: number, b: number, i: number, n: number) => a + ((b - a) * i) / Math.max(1, n - 1);
  const exitY = [35.3, 33.3, ...DISC.slice(0, 6).map((d) => d.c[1]), ...DISC.slice(6, 18).map((d) => d.c[1]), ...DISC.slice(18, 23).map((d) => d.c[1])];
  const names = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', ...Array.from({length: 12}, (_, i) => `T${i + 1}`), ...Array.from({length: 5}, (_, i) => `L${i + 1}`)];
  const ycs = [
    ...Array.from({length: 8}, (_, i) => lin(33, 23.5, i, 8)),
    ...Array.from({length: 12}, (_, i) => lin(22, -2.5, i, 12)),
    ...Array.from({length: 5}, (_, i) => lin(-3.5, -6.4, i, 5)),
  ];
  names.forEach((n, i) => out.push({name: n, yc: ycs[i], ye: exitY[i], sacral: false}));
  const sacralExit = [-24.4, -27, -29.6, -32, -34];
  ['S1', 'S2', 'S3', 'S4', 'S5'].forEach((n, i) => out.push({name: n, yc: lin(-7, -8.4, i, 5), ye: sacralExit[i], sacral: true}));
  out.push({name: 'Co1', yc: -8.9, ye: -35.4, sacral: true});
  return out;
})();

const nerveGeos = NERVES.flatMap((n) =>
  [1, -1].map((s) => {
    const zc = (y: number) => canalZ(y);
    const down = n.yc - n.ye; // phần đi xuống trong ống (đuôi ngựa) trước khi chui ra
    const pts: THREE.Vector3[] = [new THREE.Vector3(0.06 + s * 0.3, n.yc, zc(n.yc))];
    if (down > 3) {
      const steps = Math.min(4, Math.ceil(down / 6));
      for (let k = 1; k <= steps; k++) {
        const y = n.yc - (down * k) / (steps + 0.3);
        pts.push(new THREE.Vector3(0.06 + s * (0.35 + 0.18 * (k % 2)), y, zc(y)));
      }
    }
    const zE = zc(n.ye);
    const lateral = n.sacral ? 2.2 : 2.5;
    pts.push(new THREE.Vector3(0.06 + s * lateral * 0.55, n.ye + 0.4, zE + 0.1));
    pts.push(new THREE.Vector3(0.06 + s * lateral, n.ye, zE + (n.sacral ? 1.6 : 0.2)));
    pts.push(new THREE.Vector3(0.06 + s * (lateral + 3.2), n.ye - 1.4, zE + (n.sacral ? 3.2 : 0.4)));
    pts.push(new THREE.Vector3(0.06 + s * (lateral + 6.4), n.ye - 3.4, zE + (n.sacral ? 4.5 : 0.8)));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    return loftTube(curve, 36, (u) => 0.17 * (1 - 0.55 * u) + 0.03, 8);
  }),
);

/** Số cặp đã hiện (0..31, có phần lẻ: cặp đang mọc) */
export const Nerves = ({count, fade = 1}: {count: number; fade?: number}) => {
  MAT_NERVE.transparent = fade < 0.99;
  MAT_NERVE.opacity = fade;
  return (
    <>
      {NERVES.map((_, i) => {
        const f = Math.max(0, Math.min(1, count - i));
        if (f <= 0) return null;
        return [0, 1].map((s) => {
          const g = nerveGeos[i * 2 + s];
          setGrow(g, f);
          return <mesh key={`${i}-${s}`} geometry={g} material={MAT_NERVE} frustumCulled={false} />;
        });
      })}
    </>
  );
};

/** Điểm (hệ mô hình) nơi cặp dây thứ i đi ra khỏi cột sống, bên phải khung (s = -1) hay trái (s = +1) */
export const nerveExitPoint = (i: number, s = 1) => {
  const n = NERVES[i];
  return new THREE.Vector3(0.06 + s * (n.sacral ? 4 : 5.5), n.ye - 1.4, canalZ(n.ye) + (n.sacral ? 3 : 0.4));
};

/* ---------- dây chằng dọc trước và dọc sau ---------- */
const ribbon = (pts: THREE.Vector3[], width: number) => {
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const segs = 90;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const p = curve.getPointAt(i / segs);
    pos.push(p.x - width / 2, p.y, p.z, p.x + width / 2, p.y, p.z);
  }
  for (let i = 0; i < segs; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
const ligFront = ribbon([...VERT.slice(1).map((v) => new THREE.Vector3(0.06, v.c[1], v.za + 0.14)), new THREE.Vector3(0.06, -23.4, 1.7)], 1.7);
const ligBack = ribbon(VERT.slice(1).map((v) => new THREE.Vector3(0.06, v.c[1], v.zp - 0.08)), 1.3);
const MAT_LIG = phys('#FFA94D', {roughness: 0.45, clearcoat: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color('#5A2A00'), emissiveIntensity: 0.25});
const MAT_LIG2 = phys('#FF8F3C', {roughness: 0.45, clearcoat: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color('#5A2A00'), emissiveIntensity: 0.25});
export const Ligaments = ({front, back}: {front: number; back: number}) => {
  setGrow(ligFront, front);
  setGrow(ligBack, back);
  return (
    <>
      {front > 0.01 && <mesh geometry={ligFront} material={MAT_LIG} frustumCulled={false} />}
      {back > 0.01 && <mesh geometry={ligBack} material={MAT_LIG2} frustumCulled={false} />}
    </>
  );
};

/* ---------- cơ bụng (hai dải thẳng bụng chia múi), chỉ minh hoạ ---------- */
const MAT_ABS = phys('#E27C86', {roughness: 0.45, clearcoat: 0.55, clearcoatRoughness: 0.35, transparent: true});
export const Abs = ({k, z = 11.2}: {k: number; z?: number}) => {
  const geo = useMemo(() => {
    const g = new RoundedBoxGeometry(3.4, 4.2, 1.4, 4, 0.55);
    g.deleteAttribute('uv');
    return g;
  }, []);
  MAT_ABS.opacity = 0.92 * k;
  if (k < 0.01) return null;
  return (
    <>
      {[-1, 1].map((s) =>
        [0, 1, 2, 3, 4].map((r) => (
          <mesh key={`${s}-${r}`} geometry={geo} material={MAT_ABS} position={[0.06 + s * 2.2, -1.5 - r * 4.4 - (1 - k) * 4, z + 0.1 * Math.abs(r - 2)]} scale={[1, 1, 1]} />
        )),
      )}
    </>
  );
};
