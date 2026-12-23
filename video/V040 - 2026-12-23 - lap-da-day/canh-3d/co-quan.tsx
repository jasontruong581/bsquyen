/* Cơ quan thật (BodyParts3D: dạ dày, thực quản, tá tràng, CC BY 4.0) đặt ở gốc toạ độ, bóp nhẹ theo nhịp co bóp; bên trong có hạt axit sóng sánh (hình minh hoạ).
   Ở Bản 1 ba lớp cơ (chéo, vòng, dọc) được "bóc" từng lớp ngay trên mô hình dạ dày: mỗi lớp là một vỏ mỏng có sợi theo một hướng (xem vat-lieu.ts). */
import * as THREE from 'three';
import {T, S, E, sm, win} from './moc';
import {hiCirc, hiLon, hiObl} from './trang-thai';
import {setOpacity, type Mats} from './vat-lieu';
import type {Parts} from './mo-hinh';

const frac = (v: number) => v - Math.floor(v);
const N = 44;
const DOTS = Array.from({length: N}, (_, i) => ({
  a: frac(i * 0.61803) * Math.PI * 2,
  b: Math.acos(2 * frac(i * 0.7548 + 0.2) - 1),
  r: 0.35 + 0.6 * frac(i * 0.3819 + 0.1),
  sp: 0.25 + 0.5 * frac(i * 0.5772),
}));

/** Vị trí (theo y của dạ dày) nơi mỗi lớp ngừng: lớp dọc phủ phần trên, lớp vòng phủ phần giữa, lớp chéo lộ ở phần dưới */
const CUT_CIRC = -1.9;
const CUT_LON = 1.9;
const setShell = (mat: THREE.Material, cut: number, glow: number) => {
  const u = (mat as THREE.ShaderMaterial).uniforms;
  u.uCut.value = cut;
  u.uGlow.value = glow;
  mat.visible = cut < 7;
};

export const Organ = ({t, parts, m}: {t: number; parts: Parts; m: Mats}) => {
  const muscle = win(t, T.squeeze - 0.2, E(2), 0.4);
  const squeeze = Math.sin(t * 2.2);
  const amp = 0.03 + 0.045 * muscle;
  const sc: [number, number, number] = [1 + amp * squeeze, 1 - 1.15 * amp * squeeze, 1 + 0.65 * amp * squeeze];
  // hạt axit tắt ở Bản 1 (để thấy lớp cơ) và dịu lại ở các cảnh cảnh báo (s12 đến s14)
  const calm = (1 - 0.55 * win(t, S(12), E(14), 0.6)) * (1 - win(t, T.b1 - 0.4, E(2) + 0.6, 0.4));
  const lk = sm(t, 1.2, 0.8) * calm;
  setOpacity(m.stomach, 0.58);
  const shellOn = t > T.obl - 0.6 && t < E(2) + 1.4;
  setShell(m.shellObl, shellOn ? 8 - 18 * sm(t, T.obl - 0.25, 0.8) : 99, hiObl(t));
  setShell(m.shellCirc, shellOn ? 8 - (8 - CUT_CIRC) * sm(t, T.circ - 0.25, 0.8) : 99, hiCirc(t));
  setShell(m.shellLon, shellOn ? 8 - (8 - CUT_LON) * sm(t, T.lon - 0.25, 0.8) : 99, hiLon(t));
  return (
    <group>
      <group scale={sc}>
        <mesh geometry={parts['da-day']} material={m.stomach} renderOrder={2} frustumCulled={false} />
        <mesh geometry={parts['da-day']} material={m.shellObl} frustumCulled={false} />
        <mesh geometry={parts['da-day']} material={m.shellCirc} frustumCulled={false} />
        <mesh geometry={parts['da-day']} material={m.shellLon} frustumCulled={false} />
        <mesh geometry={parts['thuc-quan']} material={m.esophagus} renderOrder={1} frustumCulled={false} />
        <mesh geometry={parts['ta-trang']} material={m.duodenum} renderOrder={1} frustumCulled={false} />
        {DOTS.map((d, i) => {
          const sl = t * d.sp;
          const rad = d.r;
          const x = 1.4 + 4.4 * rad * Math.sin(d.b) * Math.cos(d.a + sl);
          const y = -0.4 + 3.4 * rad * Math.cos(d.b + 0.6 * Math.sin(sl * 1.3));
          const z = 3.0 * rad * Math.sin(d.b) * Math.sin(d.a + sl);
          return (
            <mesh key={i} material={m.acid} position={[x, y, z]} scale={0.22 * lk} renderOrder={3} frustumCulled={false}>
              <sphereGeometry args={[1, 10, 8]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

export const _unused = [THREE, T];
