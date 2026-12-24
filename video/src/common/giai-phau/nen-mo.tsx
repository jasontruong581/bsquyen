/* Nền sâu cho cảnh giải phẫu: (1) vòm nền chuyển màu trên/giữa/dưới có vân mờ như mô ngoài tiêu cự, bám theo máy quay nên không bao giờ
   lộ khoảng tối phẳng ở đỉnh khung; (2) các đốm sáng lớn mờ trôi chậm (tế bào / mô ngoài nét) có thị sai thật; (3) hạt nhỏ trong huyết tương
   (mịn, mờ, không to như bóng bay). Mọi thứ là hàm thuần của t (giây), vị trí hạt suy từ hạt giống. */
import {useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {taoNgauNhien} from './ngau-nhien';

const VERT_HAT = /* glsl */ `
attribute vec3 aBase;
attribute vec3 aVel;
attribute float aSize;
attribute vec4 aCol;
uniform float uT;
uniform vec3 uCen;
uniform vec3 uBox;
uniform float uPx;
uniform float uMin;
uniform float uNear;
varying vec4 vCol;
void main(){
  vec3 p = uCen + mod(aBase * uBox + aVel * uT - uCen, uBox) - uBox * 0.5;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(uMin, aSize * uPx / max(0.05, -mv.z));
  vec3 q = (p - uCen) / uBox * 2.0;
  float e = 1.0 - max(max(abs(q.x), abs(q.y)), abs(q.z));
  vCol = aCol;
  vCol.a *= smoothstep(0.0, 0.18, e) * smoothstep(uNear, uNear * 2.0, -mv.z);
}`;

const FRAG_HAT = /* glsl */ `
varying vec4 vCol;
uniform float uSoft;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  float disc = 1.0 - smoothstep(0.82, 1.0, r);
  float rim = 0.55 + 0.45 * smoothstep(0.35, 0.9, r);
  float blob = exp(-r * r * 3.2) * (1.0 - smoothstep(0.9, 1.0, r));
  float a = mix(disc * rim, blob, uSoft);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
  #include <colorspace_fragment>
}`;

export type TuyChonHat = {
  /** Số hạt */
  so: number;
  /** Hộp bao quanh tâm (đơn vị thế giới), hạt cuộn vòng trong hộp */
  hop: [number, number, number];
  /** Đường kính thế giới nhỏ nhất, lớn nhất */
  kich: [number, number];
  /** Bảng màu (hex) */
  mau: string[];
  /** Độ trong [nhỏ nhất, lớn nhất] */
  alpha: [number, number];
  /** Vận tốc trôi tối đa theo từng trục (đơn vị thế giới / giây) */
  troi?: [number, number, number];
  /** 1 = đốm mờ kiểu bokeh, 0 = chấm có viền */
  mem?: number;
  /** Cộng (additive) thay vì pha trộn thường: cho ánh sáng, không cho hạt */
  cong?: boolean;
  hatGiong: string | number;
  /** Cỡ nhỏ nhất trên màn hình (điểm ảnh) để hạt xa không biến mất */
  nhoNhat?: number;
  /** Hạt gần máy quay hơn khoảng này thì mờ dần (mặc định 0,5) */
  gan?: number;
};

const taoHat = (o: TuyChonHat) => {
  const r = taoNgauNhien(o.hatGiong);
  const base = new Float32Array(o.so * 3);
  const vel = new Float32Array(o.so * 3);
  const size = new Float32Array(o.so);
  const col = new Float32Array(o.so * 4);
  const c = new THREE.Color();
  const troi = o.troi ?? [0.3, 0.6, 0.3];
  for (let i = 0; i < o.so; i++) {
    base.set([r(), r(), r()], i * 3);
    vel.set([(r() - 0.5) * 2 * troi[0], (r() - 0.2) * troi[1], (r() - 0.5) * 2 * troi[2]], i * 3);
    const k = r() * r();
    size[i] = o.kich[0] + (o.kich[1] - o.kich[0]) * k;
    c.set(o.mau[Math.floor(r() * o.mau.length) % o.mau.length]);
    col.set([c.r, c.g, c.b, o.alpha[0] + (o.alpha[1] - o.alpha[0]) * r()], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(o.so * 3), 3));
  g.setAttribute('aBase', new THREE.BufferAttribute(base, 3));
  g.setAttribute('aVel', new THREE.BufferAttribute(vel, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aCol', new THREE.BufferAttribute(col, 4));
  return g;
};

/** Đám hạt (đốm nền hoặc hạt huyết tương) cuộn vòng quanh `tam`. Điểm ảnh/đơn vị lấy từ FOV máy quay */
export const DamHat = ({t, tam, ...o}: TuyChonHat & {t: number; tam: THREE.Vector3}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const height = useThree((s) => s.size.height);
  const geo = useMemo(() => taoHat(o as TuyChonHat), [o.so, o.hatGiong, o.kich[0], o.kich[1], o.mau.join(), o.alpha[0], o.alpha[1]]); // eslint-disable-line react-hooks/exhaustive-deps
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT_HAT,
        fragmentShader: FRAG_HAT,
        transparent: true,
        depthWrite: false,
        blending: o.cong ? THREE.AdditiveBlending : THREE.NormalBlending,
        uniforms: {
          uT: {value: 0},
          uCen: {value: new THREE.Vector3()},
          uBox: {value: new THREE.Vector3(1, 1, 1)},
          uPx: {value: 1},
          uMin: {value: 1},
          uNear: {value: 0.5},
          uSoft: {value: 1},
        },
      }),
    [o.cong],
  );
  const u = mat.uniforms;
  u.uT.value = t;
  u.uCen.value.copy(tam);
  u.uBox.value.set(...o.hop);
  u.uPx.value = height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  u.uMin.value = o.nhoNhat ?? 1.5;
  u.uNear.value = o.gan ?? 0.5;
  u.uSoft.value = o.mem ?? 1;
  return <points geometry={geo} material={mat} frustumCulled={false} renderOrder={o.cong ? 5 : 4} />;
};

const VERT_VOM = /* glsl */ `
varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`;

const FRAG_VOM = /* glsl */ `
varying vec3 vDir;
uniform vec3 uTren;
uniform vec3 uGiua;
uniform vec3 uDuoi;
uniform float uT;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 c = mix(uDuoi, uGiua, smoothstep(-0.7, 0.1, h));
  c = mix(c, uTren, smoothstep(0.05, 0.85, h));
  float n = sin(d.x * 5.0 + uT * 0.05) * sin(d.y * 6.0 + 1.3) * sin(d.z * 5.5 - uT * 0.04 + 2.0)
          + 0.5 * sin(d.x * 11.0 + d.z * 9.0 + 0.7) * sin(d.y * 13.0 - uT * 0.03);
  c *= 1.0 + 0.32 * n;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

export type TuyChonNen = {
  t: number;
  /** Màu vòm: trên, giữa, dưới */
  tren?: string;
  giua?: string;
  duoi?: string;
  /** Khoảng cách tới tiêu điểm (để đặt lớp đốm mờ) */
  xa?: number;
  /** Số đốm mờ lớn (0 = không) */
  so?: number;
  /** Bảng màu đốm mờ */
  mau?: string[];
  hatGiong?: string | number;
  /** Số hạt nhỏ trong huyết tương (0 = không) */
  hat?: number;
  mauHat?: string[];
};

/** Nền: vòm màu + đốm mờ lớn + hạt nhỏ, đặt quanh điểm cách máy quay `xa` về phía trước. Bỏ `scene.background` đi vì vòm đã phủ hết */
export const NenMo = ({t, tren = '#86354C', giua = '#5C2236', duoi = '#2E111F', xa = 40, so = 150, mau = ['#A63A4E', '#C9606A', '#8A2C44', '#E08C94', '#6E2640'], hatGiong = 'nen', hat = 160, mauHat = ['#F6D9C6', '#E8B8A8', '#FFE8D6']}: TuyChonNen) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const vom = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT_VOM,
        fragmentShader: FRAG_VOM,
        side: THREE.BackSide,
        depthWrite: false,
        depthTest: false,
        fog: false,
        uniforms: {uTren: {value: new THREE.Color()}, uGiua: {value: new THREE.Color()}, uDuoi: {value: new THREE.Color()}, uT: {value: 0}},
      }),
    [],
  );
  vom.uniforms.uTren.value.set(tren);
  vom.uniforms.uGiua.value.set(giua);
  vom.uniforms.uDuoi.value.set(duoi);
  vom.uniforms.uT.value = t;
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const tam = camera.position.clone().addScaledVector(fwd, xa);
  const far = Math.max(100, camera.far * 0.6);
  return (
    <>
      <mesh position={camera.position.toArray()} renderOrder={-100} frustumCulled={false}>
        <sphereGeometry args={[far, 24, 16]} />
        <primitive object={vom} attach="material" />
      </mesh>
      {so > 0 && <DamHat t={t} tam={tam} so={so} hop={[xa * 3.2, xa * 3.6, xa * 3]} kich={[xa * 0.3, xa * 1.1]} mau={mau} alpha={[0.1, 0.3]} troi={[xa * 0.01, xa * 0.012, xa * 0.01]} mem={1} hatGiong={`${hatGiong}-bokeh`} nhoNhat={6} gan={xa * 0.35} />}
      {hat > 0 && <DamHat t={t} tam={tam} so={hat} hop={[xa * 1.4, xa * 1.6, xa * 1.4]} kich={[xa * 0.012, xa * 0.05]} mau={mauHat} alpha={[0.22, 0.6]} troi={[xa * 0.02, xa * 0.04, xa * 0.02]} mem={0.35} hatGiong={`${hatGiong}-hat`} nhoNhat={1.6} gan={xa * 0.08} />}
    </>
  );
};


