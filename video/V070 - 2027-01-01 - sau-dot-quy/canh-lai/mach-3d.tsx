/* Mạch máu 3D của V070 (bộ common/giai-phau): tắc bởi cục máu đông, vỡ mạch, mảng xơ vữa với hạt LDL. Hình minh hoạ, kích thước ước lệ.
   Máy nhìn ngang ống, chỉ đẩy/lùi chậm, không chạy vòng. Mọi thứ là hàm thuần của t (giây). */
import {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {DamTheoT, DongHatChay, HongCauChay, NenMo, OngTrongSuot, taoDongHat, taoDongMau, taoHinhHongCau, taoHinhLDL, taoHinhTieuCau, taoNgauNhien, taoOng, useMoiTruong, vatLieuHongCau} from '../../src/common/giai-phau';

export type KieuMach = 'tac' | 'vo' | 'mang';
export type MayMach = {x: number; y: number; z: number; tx: number; ty: number};

const R = 5;
const duong = (a: number, b: number) => Array.from({length: 13}, (_, i) => {
  const x = a + ((b - a) * i) / 12;
  return [x, 1.1 * Math.sin(x / 11), 0] as [number, number, number];
});
const yTai = (x: number) => 1.1 * Math.sin(x / 11);

const Canh = ({t, kieu, may}: {t: number; kieu: KieuMach; may: MayMach}) => {
  const {camera, scene} = useThree();
  useMoiTruong(0.4);
  const pc = camera as THREE.PerspectiveCamera;
  pc.position.set(may.x, may.y, may.z);
  pc.lookAt(may.tx, may.ty, 0);
  pc.fov = 34;
  pc.near = 0.5;
  pc.far = 600;
  pc.updateProjectionMatrix();
  pc.updateMatrixWorld(true);
  scene.background = null;

  const a = useMemo(() => {
    const thanh = taoOng({duong: duong(-45, 45), banKinh: () => R, canh: 48, mau: {a: '#e58a86', b: '#c9545c', tanSo: 0.3, hatGiong: 'thanh'}});
    // lòng mạch: tắc thì dòng dừng trước cục máu đông, sau đó chỉ còn vài tế bào chậm
    const long = taoOng({duong: duong(-45, kieu === 'tac' ? 1.5 : 45), banKinh: (u) => (kieu === 'mang' ? Math.max(2.2, R - 0.4 - 2.6 * Math.exp(-(((u * 90 - 45) / 6) ** 2))) : R - 0.4), canh: 24});
    const sau = taoOng({duong: duong(5, 45), banKinh: () => R - 0.5, canh: 24});
    return {
      thanh,
      dong: taoDongMau({ong: long, banKinhTe: 0.95, tocDo: kieu === 'tac' ? 3 : 8, matDo: 1.1, hatGiong: `v070-${kieu}`}),
      dongSau: taoDongMau({ong: sau, banKinhTe: 0.95, tocDo: 0.7, matDo: 0.18, hatGiong: 'v070-sau'}),
      ldl: taoDongHat({ong: long, banKinh: 0.42, tocDo: 5, cach: 5, lan: 6, hatGiong: 'v070-ldl'}),
    };
  }, [kieu]);

  const hinh = useMemo(
    () => ({
      te: taoHinhHongCau(0.95),
      ldl: taoHinhLDL('v070'),
      tc: taoHinhTieuCau(0.45, 'v070'),
      cuc: new THREE.IcosahedronGeometry(1, 4),
      soi: new THREE.CylinderGeometry(0.06, 0.06, 1, 5),
    }),
    [],
  );
  const mats = useMemo(
    () => ({
      te: vatLieuHongCau(),
      ldl: new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.4, clearcoat: 0.5, emissive: '#5a3c00', emissiveIntensity: 0.35}),
      tc: new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.5, clearcoat: 0.3}),
      cuc: new THREE.MeshPhysicalMaterial({color: '#5c0d16', roughness: 0.5, clearcoat: 0.6}),
      soi: new THREE.MeshBasicMaterial({color: '#f2d3b0', transparent: true, opacity: 0.75}),
      mang: new THREE.MeshPhysicalMaterial({color: '#e8c56a', roughness: 0.55, clearcoat: 0.45}),
    }),
    [],
  );

  // cục máu đông: nhiều khối tròn chồng nhau, hồng cầu dính, sợi tơ huyết
  const khoi = useMemo(() => {
    const r = taoNgauNhien('v070-cuc');
    return {
      cau: Array.from({length: 60}, () => {
        const goc = r() * Math.PI * 2;
        const d = Math.sqrt(r()) * (R - 1.5);
        return {p: [3 + (r() - 0.5) * 4.4, Math.cos(goc) * d, Math.sin(goc) * d] as const, s: 1.0 + r() * 0.8};
      }),
      te: Array.from({length: 70}, () => {
        const goc = r() * Math.PI * 2;
        const d = Math.sqrt(r()) * (R - 0.9);
        return {p: [3 + (r() - 0.62) * 7, Math.cos(goc) * d, Math.sin(goc) * d] as const, q: [r() * 6, r() * 6, r() * 6] as const};
      }),
      soi: Array.from({length: 46}, () => ({p: [3 + (r() - 0.5) * 7, (r() - 0.5) * 7, (r() - 0.5) * 7] as const, q: [r() * 6, r() * 6, r() * 6] as const, l: 2 + r() * 3})),
      mang: Array.from({length: 46}, () => {
        const x = (r() - 0.5) * 13;
        const cao = Math.exp(-((x / 5.2) ** 2));
        const goc = (r() - 0.5) * 2.3;
        const d = R - 0.6 - r() * 1.8 * cao;
        return {p: [x, -Math.cos(goc) * d, Math.sin(goc) * d] as const, s: 0.7 + 1.1 * cao * (0.6 + 0.4 * r())};
      }),
    };
  }, []);

  const lo: [number, number, number, number] | undefined = kieu === 'vo' ? [2, yTai(2) - R, 1.2, 2.6] : undefined;
  return (
    <>
      <NenMo t={t} xa={70} so={70} hat={120} tren="#5a2630" giua="#3a1620" duoi="#1c0a10" hatGiong={`v070-${kieu}`} />
      <hemisphereLight args={['#ffd9d2', '#2a1018', 0.7]} />
      <directionalLight position={[-30, 50, 60]} intensity={2.0} color="#fff0e4" />
      <directionalLight position={[50, -10, 30]} intensity={0.8} color="#9cc8ff" />
      <OngTrongSuot geometry={a.thanh.geometry} vertexColors duc={0.1} vien={0.92} roughness={0.5} lo={lo} />
      <HongCauChay dong={a.dong} t={t} />
      {kieu === 'tac' && (
        <>
          <HongCauChay dong={a.dongSau} t={t} mau="#7c3a48" />
          {khoi.cau.map((c, i) => (
            <mesh key={i} geometry={hinh.cuc} material={mats.cuc} position={[c.p[0], c.p[1] + yTai(c.p[0]), c.p[2]]} scale={c.s} />
          ))}
          {khoi.te.map((c, i) => (
            <mesh key={`t${i}`} geometry={hinh.te} material={mats.cuc} position={[c.p[0], c.p[1] + yTai(c.p[0]), c.p[2]]} rotation={[...c.q]} />
          ))}
          {khoi.soi.map((c, i) => (
            <mesh key={`s${i}`} geometry={hinh.soi} material={mats.soi} position={[c.p[0], c.p[1] * 0.75 + yTai(c.p[0]), c.p[2] * 0.75]} rotation={[...c.q]} scale={[1, c.l, 1]} />
          ))}
        </>
      )}
      {kieu === 'vo' && (
        <DamTheoT
          so={150}
          geometry={hinh.te}
          vatLieu={mats.te}
          t={t}
          mau="#a81c28"
          tinh={(i, tt, m) => {
            const r = taoNgauNhien(`ro-${i}`);
            const k = (tt * (0.22 + 0.18 * r()) + r()) % 1;
            const goc = (r() - 0.5) * Math.PI;
            const xa = k * (2 + 9 * r());
            const p = new THREE.Vector3(2 + Math.sin(goc) * xa * 1.2 + (r() - 0.5) * 2, yTai(2) - R + 0.6 - k * (3 + 5 * r()), 1 + Math.cos(goc) * xa * 0.5);
            const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6 + tt * 0.6, r() * 6, r() * 6));
            const s = 0.95 * Math.min(1, k * 6, (1 - k) * 5);
            m.compose(p, q, new THREE.Vector3(s, s, s));
          }}
        />
      )}
      {kieu === 'mang' && (
        <>
          {khoi.mang.map((c, i) => (
            <mesh key={i} geometry={hinh.cuc} material={mats.mang} position={[c.p[0], c.p[1] + yTai(c.p[0]), c.p[2]]} scale={[c.s * 1.25, c.s * 0.85, c.s]} />
          ))}
          <DongHatChay dong={a.ldl} t={t} geometry={hinh.ldl} vatLieu={mats.ldl} mau={['#ffd34d', '#ffbe2e', '#ffe27a']} />
        </>
      )}
    </>
  );
};

/** Lớp 3D mạch máu phủ kín khung */
export const Mach3D = ({t, kieu, may}: {t: number; kieu: KieuMach; may: MayMach}) => (
  <ThreeCanvas width={1920} height={1080} camera={{fov: 34, position: [0, 0, 40]}}>
    <Canh t={t} kieu={kieu} may={may} />
  </ThreeCanvas>
);
