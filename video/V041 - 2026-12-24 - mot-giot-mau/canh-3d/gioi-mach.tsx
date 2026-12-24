/* Thế giới "mạch máu" của V041: lòng mạch trong suốt có dòng hồng cầu, mô quanh mạch, và các "trạm" dọc đường
   (phế nang cho oxy vào, tế bào mô nhận oxy, bạch cầu bao lấy vi khuẩn). Dùng cho s2 (chui vào mạch), s3 (hồng cầu), s4 (đông nhất, 120 ngày) và s5 (bạch cầu).
   Mọi thứ là hàm thuần của t (giây). Hình MINH HOẠ: kích thước phóng to và ước lệ. */
import {useLayoutEffect, useMemo, useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {themHoaVan, BachCau, DamTheoT, DongHatChay, NenMo, OngTrongSuot, khoaTuMat, taoHinhViKhuan, vatLieuTrongSuot, taoNgauNhien, type DoanMayQuay, type PhanCaGia} from '../../src/common/giai-phau';
import {S, E, T, T_TUY, win, sm} from './moc';
import {BAN_KINH_MACH, DONG_HONG_CAU, HINH_HONG_CAU, HINH_OXY, MAT_MANG_DO, ONG, TE_BAO_NEN, caoCau, fr, once, smoothstep} from './hinh';

const Y = new THREE.Vector3(0, 1, 0);
const V_H = 8.5;
const ARC0 = 40;
const T0 = 9.4;
const HS = 1.55; // hồng cầu chính phóng to để đủ nổi bật
export const heroArc = (t: number) => ARC0 + V_H * (t - T0);

/* ---------- hồng cầu chính: vị trí, hướng, màu theo thời gian ---------- */
export const hero = (t: number) => {
  const f = fr(heroArc(t));
  const p = f.p.clone().addScaledVector(f.b, 1.5).addScaledVector(f.n, 0.4);
  const phi = (Math.PI / 2) * smoothstep(T.dia - 0.4, T.dia + 1.0, t) + 0.22 * Math.sin(0.8 * t);
  const axis = f.n.clone().multiplyScalar(Math.cos(phi)).addScaledVector(f.b, Math.sin(phi)).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(Y, axis);
  const spin = new THREE.Quaternion().setFromAxisAngle(axis, 0.55 * (t - T0));
  q.premultiply(spin);
  return {p, q, f, axis};
};
const heroMat = (t: number) => {
  const h = hero(t);
  return new THREE.Matrix4().compose(h.p, h.q, new THREE.Vector3(HS, HS, HS));
};
/** Điểm trong khung hồng cầu chính (n, b, t) tại thời điểm t, để máy quay bám theo */
export const heroRel = (t: number, n: number, b: number, tt: number) => {
  const h = hero(t);
  return h.p.clone().addScaledVector(h.f.n, n).addScaledVector(h.f.b, b).addScaledVector(h.f.t, tt);
};

/* ---------- các trạm: phế nang (nhận oxy vào máu) và tế bào mô (nhận oxy từ máu) ---------- */
const T_PHOI = T.oxy - 0.5; // oxy bay vào
const T_MO = T.nuoi - 0.2; // oxy rời hồng cầu
const phePhaiCenter = once(() => {
  const f = fr(heroArc(T.oxy + 0.3));
  return f.p.clone().addScaledVector(f.b, -19).addScaledVector(f.n, 2);
});
const moCenter = once(() => {
  const f = fr(heroArc(T.nuoi + 0.5));
  return f.p.clone().addScaledVector(f.n, 18).addScaledVector(f.b, 3);
});
export const phoiAnchor = () => phePhaiCenter().clone();
const phePhai = once(() => {
  const r = taoNgauNhien('phephai');
  const c = phePhaiCenter();
  return Array.from({length: 6}, (_, i) => ({p: c.clone().add(new THREE.Vector3((r() - 0.5) * 17, (r() - 0.5) * 12, (r() - 0.5) * 17)), r: 6.2 + 3 * r(), i}));
});
const teBaoMo = once(() => {
  const r = taoNgauNhien('tebaomo');
  const c = moCenter();
  return Array.from({length: 7}, () => ({p: c.clone().add(new THREE.Vector3((r() - 0.5) * 16, (r() - 0.5) * 12, (r() - 0.5) * 16)), r: 3.8 + 2.4 * r()}));
});

const gSo = new THREE.Vector3();
const mQ = new THREE.Quaternion();
const mS = new THREE.Vector3();

/** Hạt oxy: 28 hạt, bay từ phế nang tới mặt hồng cầu chính (s3, câu "chở oxy từ phổi"), rồi rời mặt hồng cầu tới tế bào mô ("đi nuôi cơ thể") */
const SO_OXY = 30;
const oxyData = once(() => {
  const r = taoNgauNhien('oxy41');
  const pa = phePhai();
  const mo = teBaoMo();
  return Array.from({length: SO_OXY}, () => {
    const a = 0.3 + 0.5 * r();
    const th = r() * Math.PI * 2;
    const face = r() < 0.5 ? -1 : 1;
    const x = a * Math.cos(th);
    const z = a * Math.sin(th);
    const dayMat = Math.sqrt(Math.max(0, 1 - a * a)) * (0.2072 + 0.50065 * a * a - 0.0702 * a ** 4);
    const al = pa[Math.floor(r() * pa.length)];
    const tb = mo[Math.floor(r() * mo.length)];
    return {
      local: new THREE.Vector3(x, face * (dayMat + 0.1), z),
      from: al.p.clone().add(new THREE.Vector3((r() - 0.5) * 6, (r() - 0.5) * 5, (r() - 0.5) * 6)),
      to: tb.p.clone().add(new THREE.Vector3((r() - 0.5) * 3, (r() - 0.5) * 3, (r() - 0.5) * 3)),
      t1: T_PHOI + 1.3 * r(),
      t2: T_MO + 0.9 * r(),
      hop: new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(2.4 + 2 * r()),
      quay: r() * 6.28,
    };
  });
});

const Oxy = ({t}: {t: number}) => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#BFE4FF', emissive: new THREE.Color('#4FB0FF'), emissiveIntensity: 0.9, roughness: 0.3}), []);
  const d = oxyData();
  const hm = heroMat(t);
  const pw = new THREE.Vector3();
  return (
    <DamTheoT
      so={SO_OXY}
      geometry={HINH_OXY()}
      vatLieu={mat}
      t={t}
      tinh={(i, tt, m) => {
        const o = d[i];
        if (tt < o.t1 - 1.2 || tt > o.t2 + 1.3) return false;
        const bound = pw.copy(o.local).multiplyScalar(HS).applyMatrix4(hm);
        let k = 1;
        if (tt < o.t1) {
          // đang bay vào: tuyến cong từ phế nang tới mặt hồng cầu
          const e = smoothstep(o.t1 - 1.2, o.t1, tt);
          gSo.copy(o.from).lerp(bound, e).addScaledVector(o.hop, Math.sin(Math.PI * e) * 0.9);
          k = 0.4 + 0.6 * smoothstep(o.t1 - 1.2, o.t1 - 0.8, tt);
        } else if (tt < o.t2) {
          gSo.copy(bound);
        } else {
          const e = smoothstep(o.t2, o.t2 + 1.2, tt);
          gSo.copy(bound).lerp(o.to, e).addScaledVector(o.hop, Math.sin(Math.PI * e) * 0.9);
          k = 1 - 0.7 * smoothstep(o.t2 + 0.7, o.t2 + 1.25, tt);
        }
        const rot = o.quay + tt * 1.6;
        mQ.setFromAxisAngle(Y, rot).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rot * 0.7));
        m.compose(gSo, mQ, mS.set(2.1 * k, 2.1 * k, 2.1 * k));
      }}
    />
  );
};

/* ---------- hemoglobin trong hồng cầu chính: các chấm đỏ phát sáng ---------- */
const hemoData = once(() => {
  const r = taoNgauNhien('hemo41');
  return Array.from({length: 170}, () => {
    const a = 0.82 * Math.sqrt(r());
    const th = r() * Math.PI * 2;
    const half = Math.sqrt(Math.max(0, 1 - a * a)) * (0.2072 + 0.50065 * a * a - 0.0702 * a ** 4);
    return {p: new THREE.Vector3(a * Math.cos(th), (r() * 2 - 1) * half * 0.72, a * Math.sin(th)), k: 0.026 + 0.026 * r(), ph: r() * 6.28};
  });
});

const HeroHong = ({t, nauAn}: {t: number; nauAn: number}) => {
  const h = hero(t);
  const mat = useMemo(() => vatLieuTrongSuot({mau: '#E2333D', duc: 0.5, vien: 0.97, roughness: 0.4, envMapIntensity: 0.7, emissive: '#3A0508'}), []);
  const matHb = useMemo(() => new THREE.MeshStandardMaterial({color: '#FF5A5A', emissive: new THREE.Color('#FF2A2A'), emissiveIntensity: 1.1, roughness: 0.4}), []);
  const ox = smoothstep(T.oxy, T.oxy + 1.4, t) * (1 - smoothstep(T.nuoi, T.nuoi + 1.0, t));
  const base = new THREE.Color('#D3303A');
  const sang = new THREE.Color('#F2444E');
  const toi = new THREE.Color('#9A1E2E');
  const gia = new THREE.Color('#8E5C58');
  const c = base.clone().lerp(sang, ox).lerp(toi, smoothstep(T.nuoi, T.nuoi + 1.2, t) * 0.8).lerp(gia, nauAn);
  (mat as THREE.MeshStandardMaterial).color.copy(c);
  mat.userData.uni.uDuc.value = 0.32 + 0.22 * (1 - smoothstep(T.hemo - 0.4, T.hemo + 0.6, t) * (1 - smoothstep(T.hong + 6.2, T.hong + 7, t)));
  const glow = smoothstep(T.hemo - 0.2, T.hemo + 0.6, t) * (0.7 + 0.3 * Math.sin(t * 5));
  matHb.emissiveIntensity = 0.6 + 1.6 * glow * (1 - nauAn);
  const refHb = useRef<THREE.InstancedMesh>(null);
  const hb = hemoData();
  useLayoutEffect(() => {
    if (!refHb.current) return;
    const o = new THREE.Object3D();
    hb.forEach((d, i) => {
      o.position.copy(d.p);
      o.scale.setScalar(d.k * (1 + 0.25 * Math.sin(t * 4 + d.ph) * glow));
      o.updateMatrix();
      refHb.current!.setMatrixAt(i, o.matrix);
    });
    refHb.current.instanceMatrix.needsUpdate = true;
  });
  const g = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  return (
    <group position={h.p} quaternion={h.q} scale={HS}>
      <instancedMesh ref={refHb} args={[g, matHb, hb.length]} frustumCulled={false} />
      <mesh geometry={HINH_HONG_CAU()} material={mat} renderOrder={3} />
    </group>
  );
};

/* ---------- phế nang và tế bào mô ---------- */
const BONG = once(() => caoCau(4, 0.1, 1.2, 'bong'));
const PhePhai = ({t}: {t: number}) => {
  const a = smoothstep(T_PHOI - 1.5, T_PHOI - 0.3, t) * (1 - smoothstep(E(3) + 0.1, E(3) + 0.4, t));
  const matV = useMemo(() => vatLieuTrongSuot({mau: '#F6B9C4', duc: 0.18, vien: 0.8, roughness: 0.5, emissive: '#5A2030', emissiveIntensity: 0.35}), []);
  const matK = useMemo(() => new THREE.MeshBasicMaterial({color: '#CFE9FF', transparent: true, opacity: 0.4, depthWrite: false}), []);
  if (a <= 0.01) return null;
  return (
    <group>
      {phePhai().map((b, i) => (
        <group key={i} position={b.p} scale={a * (1 + 0.025 * Math.sin(t * 1.6 + i))}>
          <mesh geometry={BONG()} material={matV} scale={b.r} renderOrder={2} />
          <mesh geometry={BONG()} material={matK} scale={b.r * 0.78} renderOrder={1} />
        </group>
      ))}
    </group>
  );
};
const TeBaoMo = ({t}: {t: number}) => {
  const a = smoothstep(T_MO - 1.6, T_MO - 0.4, t) * (1 - smoothstep(E(3) + 0.1, E(3) + 0.4, t));
  const nhan = useMemo(() => new THREE.MeshStandardMaterial({color: '#B8603A', roughness: 0.6}), []);
  const th = 0.25 + 0.6 * smoothstep(T_MO + 0.6, T_MO + 1.8, t);
  const matV = useMemo(() => vatLieuTrongSuot({mau: '#F0A878', duc: 0.35, vien: 0.9, roughness: 0.55, emissive: '#C0602A', emissiveIntensity: 0.2}), []);
  matV.emissiveIntensity = th;
  if (a <= 0.01) return null;
  return (
    <group>
      {teBaoMo().map((c, i) => (
        <group key={i} position={c.p} scale={a}>
          <mesh geometry={BONG()} material={matV} scale={c.r} renderOrder={2} />
          <mesh geometry={BONG()} material={nhan} scale={c.r * 0.36} position={[c.r * 0.12, 0, c.r * 0.08]} />
        </group>
      ))}
    </group>
  );
};

/* ---------- mô quanh mạch ---------- */
const ToChuc = () => {
  const cells = TE_BAO_NEN();
  const ref = useRef<THREE.InstancedMesh>(null);
  const refN = useRef<THREE.InstancedMesh>(null);
  const g = useMemo(() => caoCau(3, 0.14, 1.4, 'tc'), []);
  const mat = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({roughness: 0.65, metalness: 0, vertexColors: false}), {tanSo: 2, bienDo: 0.4, tanSo2: 10, bienDo2: 0.2, gomGhe: 0.42}), []);
  const matN = useMemo(() => new THREE.MeshStandardMaterial({color: '#8A3A58', roughness: 0.6}), []);
  const PAL = ['#C9747F', '#D98F8F', '#B85F74', '#E0A89A'].map((c) => new THREE.Color(c));
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    cells.forEach((c, i) => {
      o.position.copy(c.p);
      o.scale.setScalar(c.r);
      o.updateMatrix();
      ref.current!.setMatrixAt(i, o.matrix);
      ref.current!.setColorAt(i, PAL[c.mau]);
      o.position.copy(c.nhan);
      o.scale.setScalar(c.rn);
      o.updateMatrix();
      refN.current!.setMatrixAt(i, o.matrix);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    ref.current!.instanceColor!.needsUpdate = true;
    refN.current!.instanceMatrix.needsUpdate = true;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <instancedMesh ref={ref} args={[g, mat, cells.length]} frustumCulled={false} />
      <instancedMesh ref={refN} args={[g, matN, cells.length]} frustumCulled={false} />
    </>
  );
};

/* ---------- s5: bạch cầu và vi khuẩn ---------- */
const T5 = S(5);
const ARC_W0 = 60;
const V_W = 6.5;
const wbcArc = (t: number) => ARC_W0 + V_W * (t - T5);
const wbcFrame = (t: number) => fr(wbcArc(t));
export const wbcPos = (t: number) => {
  const f = wbcFrame(t);
  return f.p.clone().addScaledVector(f.b, 1.0).addScaledVector(f.n, -0.8);
};
const D0 = [0.35, 0.45, 0.82]; // hướng tới vi khuẩn trong khung (n, b, t)
const dirGerm = (t: number) => {
  const f = wbcFrame(t);
  return f.n.clone().multiplyScalar(D0[0]).addScaledVector(f.b, D0[1]).addScaledVector(f.t, D0[2]).normalize();
};
const T_REACH = T.bach2 - 3.4; // chân giả bắt đầu thò
const T_KEO = T.bach2 - 1.0; // vi khuẩn bị kéo vào
const T_TAN = T.loai5 - 0.2;
const WBC_R = 2.5;
const khoangGerm = (t: number) => 7.3 - 6.0 * smoothstep(T_KEO, T_KEO + 2.2, t);
export const germPos = (t: number) => wbcPos(t).addScaledVector(dirGerm(t), khoangGerm(t));
const chanWbc = (t: number): PhanCaGia[] => {
  const ra = smoothstep(T_REACH, T_KEO + 1.8, t) * (1 - 0.8 * smoothstep(T_TAN, T_TAN + 1.4, t));
  return [{huong: dirGerm(t), ra: ra * 1.9}];
};
const GERM = once(() => taoHinhViKhuan('vk41'));
const Germ = ({t}: {t: number}) => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.45, emissive: new THREE.Color('#3A5A10'), emissiveIntensity: 0.3}), []);
  const hien = smoothstep(S(5) + 2.4, S(5) + 3.2, t) * (1 - smoothstep(T_TAN, T_TAN + 1.4, t));
  if (hien <= 0.01) return null;
  const f = wbcFrame(t);
  const c = germPos(t);
  const OFF: [number, number, number][] = [[0, 0, 0], [0.9, 0.5, -0.4], [-0.7, 0.8, 0.5]];
  const lop = dirGerm(t);
  const base = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), lop.clone().applyAxisAngle(f.n, 0.9).normalize());
  return (
    <group>
      {OFF.map((o, i) => {
        const p = c.clone().addScaledVector(f.n, o[0]).addScaledVector(f.b, o[1]).addScaledVector(f.t, o[2]);
        const q = base.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 1.7 + 0.5 * Math.sin(t * 1.5 + i)));
        const k = hien * (1 - 0.35 * smoothstep(T_TAN - 0.6, T_TAN + 1.2, t)) * 0.95;
        return <mesh key={i} geometry={GERM()} material={mat} position={p} quaternion={q} scale={k} />;
      })}
    </group>
  );
};

/* ---------- thế giới ---------- */
export const MachWorld = ({t}: {t: number}) => {
  const o = ONG();
  const dong = DONG_HONG_CAU();
  const matHc = useMemo(() => themHoaVan(new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.35, envMapIntensity: 0.45}), {tanSo: 3.5, bienDo: 0.4, tanSo2: 26, bienDo2: 0.24, gomGhe: 0.5}), []);
  const dang5 = t >= S(5) - 0.2;
  // tránh: hồng cầu của dòng chảy tránh hồng cầu chính, bạch cầu và vi khuẩn (đẩy ra mặt cầu để không xuyên qua)
  const tranh = useMemo(() => {
    const list: {c: THREE.Vector3; r: number}[] = [];
    if (!dang5) {
      list.push({c: hero(t).p, r: HS * 1.35});
      if (t >= S(4) - 0.2 && t <= T_TUY) list.push({c: matS4(t), r: 5});
    } else {
      list.push({c: wbcPos(t), r: WBC_R * 1.25 + 0.4});
      if (t > S(5) + 2.4 && t < T_TAN + 1.4) list.push({c: germPos(t), r: 1.9});
    }
    return list;
  }, [t, dang5]);
  const tuDat = (_s: number, p: THREE.Vector3) => {
    for (const x of tranh) {
      const d = p.distanceTo(x.c);
      if (d < x.r) {
        const k = x.r / Math.max(1e-3, d);
        p.set(x.c.x + (p.x - x.c.x) * k, x.c.y + (p.y - x.c.y) * k, x.c.z + (p.z - x.c.z) * k);
      }
    }
    return 1;
  };
  // dòng hồng cầu sáng lên một chút ở câu "làm máu có màu đỏ"
  const dongMau = ['#A81B2E', '#BC2A3A', '#98182A', '#B02634'];
  return (
    <>
      <NenMo t={t} xa={70} so={140} hat={150} hatGiong="m41" />
      <ToChuc />
      <OngTrongSuot geometry={o.geometry} vertexColors duc={0.1} vien={0.74} roughness={0.55} />
      <DongHatChay dong={dong} t={t} geometry={HINH_HONG_CAU()} vatLieu={matHc} mau={dongMau} tuDat={tuDat} />
      {!dang5 && <HeroHong t={t} nauAn={smoothstep(T.tram - 0.8, T.tram + 1.2, t) * (t >= S(4) ? 1 : 0)} />}
      {!dang5 && <Oxy t={t} />}
      {!dang5 && <PhePhai t={t} />}
      {!dang5 && <TeBaoMo t={t} />}
      {dang5 && (
        <>
          <BachCau pos={wbcPos(t)} ban={WBC_R} quay={[0.3 + 0.2 * Math.sin(t * 0.5), t * 0.35, 0.1]} t={t} chan={chanWbc(t)} hatGiong="w41" giot={0} />
          <Germ t={t} />
        </>
      )}
    </>
  );
};

/* ---------- máy quay ---------- */
const V = (x: THREE.Vector3) => x;
const mk = (t: number, mat: THREE.Vector3, nhin: THREE.Vector3) => ({t, mat, nhin});
const ZOOM = 1.8;
const heroEye = (t: number, a: number, b: number, c: number, ta = 0, tb = 0, tc = 0) => mk(t, heroRel(t, a * ZOOM, b * ZOOM, c * ZOOM), heroRel(t, ta, tb, tc));
const wbcRel = (t: number, n: number, b: number, tt: number) => {
  const f = wbcFrame(t);
  return wbcPos(t).addScaledVector(f.n, n).addScaledVector(f.b, b).addScaledVector(f.t, tt);
};
const wbcEye = (t: number, a: number, b: number, c: number, ta = 0, tb = 0, tc = 0) => mk(t, wbcRel(t, a * 1.35, b * 1.35, c * 1.35), wbcRel(t, ta, tb, tc));

/** Mắt máy nằm trên đường tâm mạch phía sau hồng cầu chính lui đơn vị cung (luôn trong lòng mạch), lệch (n, b) so với tâm */
const duongEyeH = (t: number, lui: number, n: number, b: number, tg = hero(t).p) => {
  const f = fr(heroArc(t) - lui);
  return mk(t, f.p.clone().addScaledVector(f.n, n).addScaledVector(f.b, b), tg);
};
const duongEyeW = (t: number, lui: number, n: number, b: number, tg = wbcPos(t)) => {
  const f = fr(wbcArc(t) - lui);
  return mk(t, f.p.clone().addScaledVector(f.n, n).addScaledVector(f.b, b), tg);
};
const keys4 = () => [
  duongEyeH(S(4) - 0.1, 13, 2.4, 0.4, heroRel(S(4) - 0.1, 0, 0, 6)),
  duongEyeH(T.dong4 + 1.4, 11, 2.6, 1.0, heroRel(T.dong4 + 1.4, 0, 0, 7)),
  duongEyeH(T.moi4 - 0.4, 9, 2.8, 0.8, heroRel(T.moi4 - 0.4, 0, 0, 6)),
  heroEye(T.moi4 + 0.3, 6.5, 2.5, -4.5, 0, 0, 0),
  heroEye(T.tram + 0.4, 5.2, 2.4, -3.5, 0, 0, 0),
  heroEye(T_TUY - 0.05, 4.6, 2.0, -3, 0, 0, 0),
];
/** Vị trí mắt máy (xấp xỉ, nội suy tuyến tính) trong đoạn s4 — để dòng hồng cầu tránh ra, không che ống kính */
const matS4 = (t: number) => {
  const k = keys4();
  if (t <= k[0].t) return k[0].mat;
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i].t) return k[i - 1].mat.clone().lerp(k[i].mat, (t - k[i - 1].t) / (k[i].t - k[i - 1].t));
  }
  return k[k.length - 1].mat;
};const giua = (t: number) => wbcPos(t).lerp(germPos(t), 0.5);
export const doanMach = (): DoanMayQuay[] => {
  const f0 = fr(heroArc(T.thu));
  // s2: từ ngoài thu nhỏ vào lòng mạch
  const s2 = ([
    mk(S(2) - 0.1, f0.p.clone().addScaledVector(f0.n, 78).addScaledVector(f0.b, 36).addScaledVector(f0.t, -30), f0.p.clone()),
    mk(T.chui - 0.2, f0.p.clone().addScaledVector(f0.n, 26).addScaledVector(f0.b, 12).addScaledVector(f0.t, -12), f0.p.clone()),
    mk(S(3) - 0.15, heroRel(S(3), 7.5, 1.2, -4), heroRel(S(3), 0, 0, 0)),
    heroEye(S(3) + 0.15, 6.4, 0.6, -2.4),
    heroEye(T.dia, 4.8, 1.4, -3.4),
    heroEye(T.lom + 0.2, 3.4, 4.4, -1.4),
    heroEye(T.hemo - 0.3, 2.7, 3.2, -0.8),
    heroEye(T.hemo + 1.2, 2.5, 2.6, -1.2),
    heroEye(T.loai + 1.2, 4.2, 3.2, -4.8, 0, 0, 0.5),
    heroEye(T.viec - 0.1, 7.2, 2.4, -7.5, 0, 0, 0),
  ]);
  const lung = phePhaiCenter();
  const mo = moCenter();
  const bay = (t: number, c: THREE.Vector3, k: number, dn: number, db: number, dt: number) => {
    const h = hero(t).p;
    const tgt = h.clone().lerp(c, k);
    return mk(t, heroRel(t, dn, db, dt), tgt);
  };
  const s3b = ([
    heroEye(T.viec - 0.1, 7.2, 2.4, -7.5),
    bay(T.oxy - 0.8, lung, 0.4, 9, 3, -9),
    bay(T.oxy + 0.2, lung, 0.3, 5.5, 4, -6.5),
    bay(T.phoi + 0.3, lung, 0.25, 4.6, 3.6, -5.2),
    bay(T.nuoi - 0.1, mo, 0.45, -3.8, 1.6, -7.2),
    bay(T.nuoi + 0.9, mo, 0.5, -5, 1.2, -6),
  ]);
  // s3 (gộp s2 + s3a + s3b) thành một đoạn liền, chuyển nối tại mốc trùng
  const seg1 = khoaTuMat([...s2.slice(0, -1), ...s3b]);
  // s4a: đông nhất (nhìn dọc dòng chảy), rồi theo một hồng cầu già dần
  const seg1b = khoaTuMat(keys4());

  const seg5 = khoaTuMat([
    wbcEye(S(5) - 0.1, 9.5, 2.0, -9, 0, 0.5, 0),
    wbcEye(T.bach + 0.6, 8, 3.5, -7, 0, 0, 0),
    wbcEye(T.doi + 0.8, 7, 5.5, -5.5, 0, 0, 0),
    duongEyeW(T.ho + 0.1, 15, 2.6, 1.2, wbcRel(T.ho + 0.1, 0, 0, 4)),
    duongEyeW(T.sau + 0.9, 13, 3.0, 1.4, wbcRel(T.sau + 0.9, 0, 0, 3)),
    duongEyeW(T.bach2 - 1.9, 10, -3.2, -1.2, giua(T.bach2 - 1.9)),
    duongEyeW(T.bach2 - 0.2, 8.5, -3.4, -1.6, giua(T.bach2 - 0.2)),
    duongEyeW(T.loai5 - 0.6, 8.5, -3.2, -1.8, giua(T.loai5 - 0.6)),
    duongEyeW(E(5) + 0.2, 14, -2.2, -1.5, wbcPos(E(5) + 0.2)),
  ]);
  void V;
  return [
    {from: S(2) - 0.1, keys: seg1},
    {from: S(4) - 0.1, keys: seg1b},
    {from: S(5) - 0.1, keys: seg5},
  ];
};
void win;
void sm;
void BAN_KINH_MACH;
void useFrame;
