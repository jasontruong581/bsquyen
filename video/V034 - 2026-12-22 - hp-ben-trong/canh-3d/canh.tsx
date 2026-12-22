/* Cảnh 3D của V034 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Vật liệu bóng ướt (MeshPhysicalMaterial, clearcoat) và ánh sáng môi trường RoomEnvironment cho vẻ "bên trong cơ thể";
   không dùng hậu kỳ (bloom/DOF) để render ổn định. Khu đang thấy (mâm cơm, thực quản, khoang) bật/tắt theo độ cao camera. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {cameraAt, configureCamera, distAt, zoneAt} from './may-quay';
import {E, T, clamp01, sm} from './moc';
import {MUCUS_TOP, SAUCE_Y, TABLE_Y, chopAt, co2At, colonyAt, heroAt, inflamAt, inflamRadiusAt, othersAt, pillsAt, worldHpAt} from './nhan-vat';
import {
  CELLS, HP_LEN, buildCell, buildChopstick, buildDome, buildEsophagus, buildFlagellum, buildFloor, buildHpBody, buildMucusTop, buildPlate,
  buildPillHalf, buildRice, buildRiceBowl, buildRod, buildSauceBowl, floorHeight, mulberry, radialAlpha, woodTexture, ESO_R, SAUCE_R,
} from './hinh';

/* ---------- màu ---------- */
const C = {
  hp: '#86DB45',
  hpSheen: '#E6FFB8',
  hpGlow: '#3F9E1A',
  cell: new THREE.Color('#EE8796'),
  cellAlt: new THREE.Color('#E57086'),
  cellInflam: new THREE.Color('#B00C28'),
  floor: '#C8505F',
  dome: '#9E2F45',
  eso: '#D86A78',
  acid: new THREE.Color('#E3F05A'),
  acidSafe: new THREE.Color('#7FD0FF'),
  mucus: '#DDF1FF',
  cloud: '#6EC6FF',
  other: '#9A87C9',
};

/* ---------- hình dựng sẵn ---------- */
const GEO = {
  hp: buildHpBody(),
  cell: buildCell(),
  mucus: buildMucusTop(),
  floor: buildFloor(),
  dome: buildDome(),
  eso: buildEsophagus(),
  sauceBowl: buildSauceBowl(),
  riceBowl: buildRiceBowl(),
  rice: buildRice(),
  plate: buildPlate(),
  chop: buildChopstick(),
  rod: buildRod(),
  sphere: new THREE.SphereGeometry(1, 24, 16),
  smallSphere: new THREE.SphereGeometry(1, 10, 8),
  pill: buildPillHalf(),
};

const useMats = () =>
  useMemo(() => {
    const wet = (color: string, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
      new THREE.MeshPhysicalMaterial({color, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.18, ...extra});
    return {
      hp: wet(C.hp, {sheen: 0.6, sheenColor: new THREE.Color(C.hpSheen), emissive: new THREE.Color(C.hpGlow), emissiveIntensity: 0.25, transparent: true}),
      flag: wet('#B8EE85', {roughness: 0.5, transparent: true}),
      colony: wet(C.hp, {emissive: new THREE.Color(C.hpGlow), emissiveIntensity: 0.6, transparent: true}),
      cell: wet('#ffffff', {roughness: 0.45, clearcoat: 0.7, sheen: 0.25, sheenColor: new THREE.Color('#FFC2CC')}),
      mucus: new THREE.MeshPhysicalMaterial({color: C.mucus, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide, alphaMap: radialAlpha()}),
      floor: wet(C.floor, {roughness: 0.45}),
      dome: wet(C.dome, {side: THREE.BackSide, roughness: 0.5}),
      eso: wet(C.eso, {side: THREE.DoubleSide, roughness: 0.4}),
      acid: new THREE.MeshStandardMaterial({color: '#ffffff', emissive: new THREE.Color('#9AA92A'), emissiveIntensity: 0.5, roughness: 0.3, transparent: true, opacity: 0.85}),
      bubble: new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.05, transmission: 0, transparent: true, opacity: 0.25, clearcoat: 1}),
      cloud: new THREE.MeshPhysicalMaterial({color: C.cloud, roughness: 0.2, transparent: true, opacity: 0.2, depthWrite: false, emissive: new THREE.Color('#2E7FD0'), emissiveIntensity: 0.9}),
      saliva: new THREE.MeshPhysicalMaterial({color: '#EAF6FF', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.22, depthWrite: false}),
      other: wet(C.other, {transparent: true}),
      co2: new THREE.MeshPhysicalMaterial({color: '#F4FBFF', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.55}),
      pillA: wet('#FFFFFF', {roughness: 0.25, transparent: true}),
      pillB: wet('#3A8DEB', {roughness: 0.25, transparent: true}),
      table: new THREE.MeshStandardMaterial({map: woodTexture(), roughness: 0.55}),
      ceramic: new THREE.MeshPhysicalMaterial({color: '#F7F3EA', roughness: 0.18, clearcoat: 1}),
      blueRim: new THREE.MeshPhysicalMaterial({color: '#2F5DA8', roughness: 0.2, clearcoat: 1}),
      // mặt nước chấm để nhám: phẳng và bóng như gương thì ô đèn của môi trường phản chiếu thành mảng cháy trắng khi máy lao xuống
      sauce: new THREE.MeshPhysicalMaterial({color: '#7A3410', roughness: 0.55, clearcoat: 0, emissive: new THREE.Color('#2A0D02'), emissiveIntensity: 0.4}),
      rice: new THREE.MeshStandardMaterial({color: '#FBF8F1', roughness: 0.8}),
      greens: wet('#3E9B35', {roughness: 0.45}),
      meat: wet('#B86B3C', {roughness: 0.5}),
      chop: new THREE.MeshStandardMaterial({color: '#C9A06A', roughness: 0.5}),
      speck: new THREE.MeshStandardMaterial({color: '#B6FF6A', emissive: new THREE.Color('#7CFF2A'), emissiveIntensity: 1.4}),
    };
  }, []);
type Mats = ReturnType<typeof useMats>;

/* ---------- môi trường, sương, ánh sáng ---------- */
const Env = () => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => {
    scene.environment = env;
    scene.environmentIntensity = 0.42;
    return () => {
      scene.environment = null;
    };
  }, [scene, env]);
  return null;
};

const FOG = new THREE.FogExp2('#3A0E18', 0.004);
const Fog = ({t}: {t: number}) => {
  const {scene} = useThree();
  const zone = zoneAt(t);
  const eyeY = cameraAt(t).eye.y;
  scene.fog = zone === 'mam' ? null : FOG;
  // gần mặt niêm mạc: sương mỏng cho rõ chi tiết; giữa khoang: dày hơn cho có chiều sâu
  FOG.density = zone === 'ong' ? 0.012 : 0.0025 + 0.003 * clamp01(eyeY / 60) - 0.0025 * clamp01((eyeY - 60) / 60);
  return null;
};

const camBasis = new THREE.PerspectiveCamera();
const Lights = ({t}: {t: number}) => {
  const c = cameraAt(t);
  configureCamera(camBasis, t);
  const m = camBasis.matrixWorld;
  const right = new THREE.Vector3().setFromMatrixColumn(m, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(m, 1);
  const fwd = new THREE.Vector3().setFromMatrixColumn(m, 2).negate();
  const d = Math.max(8, c.eye.distanceTo(new THREE.Vector3(0, 0, 0)) * 0.2);
  const at = (r: number, u: number, f: number) => c.eye.clone().addScaledVector(right, r * d).addScaledVector(up, u * d).addScaledVector(fwd, f * d);
  // độ sáng đèn rọi theo khoảng cách tới mặt gần nhất: trong ống là thành ống (~7), trong khoang là sàn; tránh cháy trắng khi camera lướt nhanh
  const zone = zoneAt(t);
  const dist = Math.min(distAt(t), zone === 'ong' ? 8 : Math.max(6, c.eye.y + 2));
  const meal = zone === 'mam';
  return (
    <>
      <hemisphereLight args={[meal ? '#FFF1DD' : '#FFC6CF', meal ? '#5A3A22' : '#3A0A14', meal ? 1.1 : 0.9]} />
      <directionalLight position={at(-1.2, 1.6, 0.4)} intensity={meal ? 2.4 : 2.0} color="#FFF1E4" />
      <directionalLight position={at(1.4, -0.4, 2.5)} intensity={0.9} color="#7FB8FF" />
      {/* đèn rọi theo camera: trong ống và khoang tối vẫn thấy ướt bóng */}
      <pointLight position={at(0.2, 0.3, 0)} intensity={meal ? 0 : 1.6 * dist * dist} distance={0} decay={2} color="#FFE4D8" />
    </>
  );
};

/* ---------- HP ---------- */
const AXIS = new THREE.Vector3(1, 0, 0);
const Hp = ({t, mats}: {t: number; mats: Mats}) => {
  const h = heroAt(t);
  const flags = useMemo(() => [0, 1, 2, 3, 4].map((i) => ({ang: (i / 5) * Math.PI * 2 + 0.3, ph0: i * 1.3})), []);
  if (!h.show) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(AXIS, h.dir).multiply(new THREE.Quaternion().setFromAxisAngle(AXIS, h.spin));
  const fade = 1 - h.dying;
  mats.hp.opacity = fade;
  mats.flag.opacity = fade;
  const s = h.scale * (1 - 0.5 * h.dying);
  mats.cloud.opacity = 0.34 * h.cloud;
  return (
    <group position={h.pos} quaternion={q} scale={s}>
      <mesh geometry={GEO.hp} material={mats.hp} />
      {flags.map((f, i) => (
        <FlagMesh key={i} geo={buildFlagellum(t * 9 + f.ph0, f.ang)} mat={mats.flag} />
      ))}
      {h.cloud > 0.01 && <mesh geometry={GEO.sphere} material={mats.cloud} scale={[HP_LEN * 0.85, 2.1, 2.1]} />}
      {h.saliva > 0.01 && <mesh geometry={GEO.sphere} material={mats.saliva} scale={[HP_LEN * 0.95, 2.6, 2.6]} />}
    </group>
  );
};
const FlagMesh = ({geo, mat}: {geo: THREE.BufferGeometry; mat: THREE.Material}) => {
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={mat} />;
};

/* ---------- đàn HP: quanh chỗ bám (s8) và rải khắp sàn khoang (s15) ---------- */
const COLONY = (() => {
  const rnd = mulberry(5);
  return Array.from({length: 16}, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + rnd() * 0.4;
    const r = 3 + Math.sqrt(rnd()) * 7;
    return {p: new THREE.Vector3(Math.cos(a) * r, 1.0 + rnd() * 1.2, Math.sin(a) * r), dir: new THREE.Vector3(rnd() - 0.5, -0.9, rnd() - 0.5).normalize(), sp: 1 + rnd() * 2, delay: rnd() * 0.8 + (i / 16) * 0.4, s: 0.32 + rnd() * 0.18};
  });
})();
const WORLD_HP = (() => {
  const rnd = mulberry(15);
  return Array.from({length: 520}, () => {
    const a = rnd() * Math.PI * 2;
    const r = 6 + Math.sqrt(rnd()) * 120;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    return {p: new THREE.Vector3(x, floorHeight(x, z) + 2.2, z), dir: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), delay: rnd()};
  });
})();
const dummy = new THREE.Object3D();
const Colony = ({t, mats}: {t: number; mats: Mats}) => {
  const k = colonyAt(t);
  const w = worldHpAt(t);
  const n = COLONY.length + WORLD_HP.length;
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.hp, mats.colony, n);
    m.frustumCulled = false;
    return m;
  }, [mats, n]);
  let i = 0;
  for (const c of COLONY) {
    const s = sm(k, c.delay * 0.6, 0.4) * c.s;
    dummy.position.copy(c.p);
    dummy.quaternion.setFromUnitVectors(AXIS, c.dir).multiply(new THREE.Quaternion().setFromAxisAngle(AXIS, t * c.sp));
    dummy.scale.setScalar(Math.max(1e-4, s));
    dummy.updateMatrix();
    mesh.setMatrixAt(i++, dummy.matrix);
  }
  for (const c of WORLD_HP) {
    const s = sm(w, c.delay * 0.5, 0.5) * 1.2;
    dummy.position.copy(c.p);
    dummy.quaternion.setFromUnitVectors(AXIS, c.dir);
    dummy.scale.setScalar(Math.max(1e-4, s));
    dummy.updateMatrix();
    mesh.setMatrixAt(i++, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mats.colony.emissiveIntensity = 0.5 + 1.2 * w;
  return k > 0.001 || w > 0.001 ? <primitive object={mesh} /> : null;
};

/* ---------- tế bào lót: viêm đỏ dần quanh chỗ HP bám ---------- */
const tmpC = new THREE.Color();
const Cells = ({t, mats}: {t: number; mats: Mats}) => {
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.cell, mats.cell, CELLS.length);
    m.frustumCulled = false;
    return m;
  }, [mats]);
  const inf = inflamAt(t);
  const R = inflamRadiusAt(t);
  CELLS.forEach((c, i) => {
    const r = Math.hypot(c.x - 0.3, c.z - 0.2);
    const k = inf * (1 - sm(r, R - 2.5, 3)) * (0.85 + 0.15 * Math.sin(t * 3 + c.ph));
    const breathe = 1 + 0.03 * Math.sin(t * 1.4 + c.ph);
    dummy.position.set(c.x, 0, c.z);
    dummy.quaternion.identity();
    dummy.scale.set(1 + 0.12 * k, c.h * breathe * (1 + 0.25 * k), 1 + 0.12 * k);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    tmpC.copy(c.tint > 0.5 ? C.cell : C.cellAlt).lerp(C.cellInflam, clamp01(k));
    mesh.setColorAt(i, tmpC);
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return <primitive object={mesh} />;
};

/* ---------- axit: hạt vàng lơ lửng trên lớp nhầy; gần HP có mây trung hoà thì chuyển xanh ---------- */
const ACID = (() => {
  const rnd = mulberry(3);
  return Array.from({length: 420}, () => ({p: new THREE.Vector3((rnd() - 0.5) * 44, MUCUS_TOP + 0.8 + rnd() * 26, (rnd() - 0.5) * 44), s: 0.1 + rnd() * 0.12, ph: rnd() * 6.28}));
})();
const Acid = ({t, mats}: {t: number; mats: Mats}) => {
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.smallSphere, mats.acid, ACID.length);
    m.frustumCulled = false;
    return m;
  }, [mats]);
  const h = heroAt(t);
  ACID.forEach((a, i) => {
    const p = a.p.clone();
    p.x += Math.sin(t * 0.4 + a.ph) * 0.6;
    p.y += Math.sin(t * 0.3 + a.ph * 2) * 0.5;
    const d = h.show ? p.distanceTo(h.pos) : 99;
    const safe = h.cloud * (1 - sm(d, 2.6, 1.8));
    dummy.position.copy(p);
    dummy.scale.setScalar(a.s * (1 - 0.4 * safe));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, tmpC.copy(C.acid).lerp(C.acidSafe, safe));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return <primitive object={mesh} />;
};

/* ---------- bọt: bọt axit lăn tăn (mở đầu) và bọt CO2 từ HP (s12) ---------- */
const BUBBLES = (() => {
  const rnd = mulberry(21);
  return Array.from({length: 40}, () => ({x: (rnd() - 0.5) * 18, z: (rnd() - 0.5) * 18, sp: 1.2 + rnd() * 1.5, ph: rnd() * 20, s: 0.15 + rnd() * 0.3}));
})();
const Bubbles = ({t, mats}: {t: number; mats: Mats}) => {
  const co2 = co2At(t);
  const h = heroAt(t);
  return (
    <>
      {BUBBLES.map((b, i) => {
        const y = MUCUS_TOP + (((t * b.sp + b.ph) % 14) + 14) % 14;
        return <mesh key={i} geometry={GEO.sphere} material={mats.bubble} position={[b.x, y, b.z]} scale={b.s} />;
      })}
      {co2 > 0.01 &&
        BUBBLES.slice(0, 24).map((b, i) => {
          const life = ((t * 1.6 + b.ph) % 4) / 4;
          const src = i % 3 === 0 && h.show ? h.pos : COLONY[i % COLONY.length].p;
          return <mesh key={`c${i}`} geometry={GEO.sphere} material={mats.co2} position={[src.x + Math.sin(i + life * 5) * 0.8, src.y + 0.6 + life * 9, src.z + Math.cos(i * 2.1) * 0.8]} scale={(0.18 + life * 0.35) * co2} />;
        })}
    </>
  );
};

/* ---------- vi khuẩn khác rơi cùng HP rồi tan trong axit (s6) ---------- */
const OTHERS = [
  [-3.4, 1.2, 1.0, 0.4], [2.8, -1.4, -1.8, 1.1], [-1.6, 2.6, -2.8, 2.0], [3.6, 2.0, 1.6, 2.6], [-4.2, -1.8, -0.6, 3.3], [0.8, 3.4, 2.8, 4.4],
] as const;
const Others = ({t, mats}: {t: number; mats: Mats}) => {
  const o = othersAt(t);
  if (!o.show) return null;
  const h = heroAt(t);
  mats.other.opacity = 1 - o.melt;
  return (
    <>
      {OTHERS.map(([dx, dy, dz, ph], i) => {
        const m = clamp01(o.melt * 1.4 - i * 0.07);
        return (
          <mesh key={i} geometry={GEO.rod} material={mats.other} position={[h.pos.x + dx * (1 + m), h.pos.y + dy + 1.5 * m, h.pos.z + dz]} rotation={[t * 0.7 + ph, ph, t * 0.4]} scale={Math.max(0.01, (1 - m) * 0.9)} />
        );
      })}
    </>
  );
};

/* ---------- thuốc rơi xuống (s12) ---------- */
const Pills = ({t, mats}: {t: number; mats: Mats}) => {
  const p = pillsAt(t);
  if (!p.show) return null;
  const fade = 1 - p.melt;
  mats.pillA.opacity = fade;
  mats.pillB.opacity = fade;
  return (
    <>
      {[[-3, 0.3], [2.5, 0.0], [0.5, 0.55]].map(([x, d], i) => {
        const f = clamp01((p.fall - d * 0.4) / 0.8);
        const y = 34 - f * f * 26;
        return (
          <group key={i} position={[x, y, (i - 1) * 2.4]} rotation={[t * 1.3 + i, t * 0.8, 0.6 + i]} scale={(1 - 0.6 * p.melt) * 1.1}>
            <mesh geometry={GEO.pill} material={mats.pillA} />
            <mesh geometry={GEO.pill} material={mats.pillB} rotation={[Math.PI, 0, 0]} />
          </group>
        );
      })}
    </>
  );
};

/* ---------- mâm cơm: chén nước chấm ở giữa, 4 bát cơm, đĩa rau, đĩa thịt, 4 đôi đũa chấm qua lại ---------- */
const SEATS = [0, 1, 2, 3].map((i) => {
  const a = Math.PI / 4 + (i * Math.PI) / 2;
  return {a, x: Math.cos(a) * 24, z: Math.sin(a) * 24};
});
const SPECKS = (() => {
  const rnd = mulberry(9);
  return Array.from({length: 26}, () => ({a: rnd() * 6.28, r: Math.sqrt(rnd()) * (SAUCE_R - 0.8), ph: rnd() * 6.28}));
})();
const Meal = ({t, mats}: {t: number; mats: Mats}) => {
  const glow = sm(t, T.cham - 0.3, 0.6);
  mats.speck.emissiveIntensity = 0.8 + 0.8 * Math.sin(t * 6) * 0.5 + 0.6 * glow;
  return (
    <group position={[0, TABLE_Y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={mats.table}>
        <planeGeometry args={[420, 420]} />
      </mesh>
      <mesh geometry={GEO.sauceBowl} material={mats.ceramic} />
      <mesh position={[0, SAUCE_Y - TABLE_Y, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.sauce}>
        <circleGeometry args={[SAUCE_R, 48]} />
      </mesh>
      {SPECKS.map((s, i) => (
        <mesh key={i} geometry={GEO.smallSphere} material={mats.speck} position={[Math.cos(s.a + t * 0.2) * s.r, SAUCE_Y - TABLE_Y + 0.05, Math.sin(s.a + t * 0.2) * s.r]} scale={[0.32 * glow + 0.01, 0.08, 0.14 * glow + 0.01]} />
      ))}
      {SEATS.map((s, i) => (
        <group key={i} position={[s.x, 0, s.z]}>
          <mesh geometry={GEO.riceBowl} material={mats.ceramic} />
          <mesh position={[0, 6.4, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.blueRim}>
            <ringGeometry args={[8.5, 9.05, 48]} />
          </mesh>
          <mesh geometry={GEO.rice} material={mats.rice} />
        </group>
      ))}
      <group position={[0, 0, -34]}>
        <mesh geometry={GEO.plate} material={mats.ceramic} />
        {Array.from({length: 14}, (_, i) => (
          <mesh key={i} position={[Math.sin(i * 2.3) * 6, 1.6 + (i % 3) * 0.5, Math.cos(i * 1.7) * 4]} rotation={[Math.PI / 2, 0, i * 0.7]} material={mats.greens}>
            <cylinderGeometry args={[0.45, 0.45, 9, 8]} />
          </mesh>
        ))}
      </group>
      <group position={[0, 0, 34]}>
        <mesh geometry={GEO.plate} material={mats.ceramic} />
        {Array.from({length: 9}, (_, i) => (
          <mesh key={i} position={[Math.sin(i * 2.1) * 5.5, 1.6, Math.cos(i * 1.3) * 5]} rotation={[0, i * 0.9, 0]} material={mats.meat}>
            <boxGeometry args={[4.2, 1.2, 2.6]} />
          </mesh>
        ))}
      </group>
      {SEATS.map((s, i) => {
        const c = chopAt(t, i);
        // đôi đũa: gốc ở phía người ngồi, đầu đũa trỏ vào chén nước chấm khi chấm
        const base = new THREE.Vector3(s.x * 1.45, 9 + 3 * c.dip, s.z * 1.45);
        const rest = new THREE.Vector3(s.x * 0.62, 7.4, s.z * 0.62 + 4);
        const dipTip = new THREE.Vector3(Math.cos(s.a) * 3, SAUCE_Y - TABLE_Y + 0.4, Math.sin(s.a) * 3);
        const tip = rest.clone().lerp(dipTip, c.dip);
        const dir = tip.clone().sub(base).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
        const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(0.55);
        const len = tip.distanceTo(base) / 26;
        return (
          <group key={`d${i}`}>
            {[-1, 1].map((sgn) => (
              <mesh key={sgn} geometry={GEO.chop} material={mats.chop} position={base.clone().addScaledVector(side, sgn)} quaternion={q} scale={[1, 1, len]} />
            ))}
            {c.dip > 0.4 && <mesh geometry={GEO.smallSphere} material={mats.speck} position={tip} scale={0.35 * glow} />}
          </group>
        );
      })}
    </group>
  );
};

/* ---------- toàn cảnh ---------- */
export const Scene = ({t}: {t: number}) => {
  const {camera} = useThree();
  const mats = useMats();
  configureCamera(camera as THREE.PerspectiveCamera, t);
  const zone = zoneAt(t);
  const eyeY = cameraAt(t).eye.y;
  const inBody = zone !== 'mam';
  const nearWall = eyeY < 70;
  // s5 → s6: máy lùi ra ngoài ống thực quản thì ẩn ống, kẻo thành ngoài che kín khung
  const eye = cameraAt(t).eye;
  const hideEso = t > E(5) - 0.6 && t < T.biKip && Math.hypot(eye.x, eye.z) > ESO_R - 3;
  return (
    <>
      <Env />
      <Fog t={t} />
      <Lights t={t} />
      {!inBody && <Meal t={t} mats={mats} />}
      {inBody && (
        <>
          {!hideEso && <mesh geometry={GEO.eso} material={mats.eso} />}
          <mesh geometry={GEO.dome} material={mats.dome} />
          <mesh geometry={GEO.floor} material={mats.floor} />
          {nearWall ? <Cells t={t} mats={mats} /> : null}
          <mesh geometry={GEO.mucus} material={mats.mucus} renderOrder={2} />
          <Acid t={t} mats={mats} />
          <Bubbles t={t} mats={mats} />
          <Colony t={t} mats={mats} />
          <Others t={t} mats={mats} />
          <Pills t={t} mats={mats} />
        </>
      )}
      <Hp t={t} mats={mats} />
    </>
  );
};
