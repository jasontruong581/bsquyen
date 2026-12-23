/* Gan 3D thật cho V024: mô hình BodyParts3D (public/mo-hinh/gan-day-du.glb, CC BY 4.0, ghi công ở GHI-CONG.txt và NGUON.md):
   gan (ghép các phân thùy), túi mật, tĩnh mạch cửa, động mạch gan, tĩnh mạch chủ dưới và tĩnh mạch gan, ống mật.
   Bề mặt gan vẽ bằng vật liệu tự viết, đổi theo BỐN MỨC (hình minh hoạ, không theo tỉ lệ thật):
     mo   0..1  mỡ: gan sáng màu vàng nâu, căng tròn hơn, đốm mỡ nhạt
     viem 0..1  viêm: mảng đỏ cam ấm phập phồng nhẹ
     xo   0..1  xơ hoá: lưới sợi sẹo màu ngà len giữa các tiểu thùy
     xoGan 0..1 xơ gan: mặt gồ ghề thành cục, dải sẹo dày, gan teo nhỏ
   Không mặt, không mắt trên cơ quan. Mọi thứ là hàm thuần của t. Dùng trong <CanhBaChieu> (src/dai/ba-chieu.tsx). */
import {useMemo} from 'react';
import * as THREE from 'three';
import {MayQuay, MoiTruongMem, ThaKhiDaDung, useMoHinhGlb, type HinhHocGlb} from '../../src/dai/ba-chieu';

export const TEP_GAN = 'mo-hinh/gan-day-du.glb';

export type TrangThaiGan = {mo: number; viem: number; xo: number; xoGan: number};
export const GAN_KHOE: TrangThaiGan = {mo: 0, viem: 0, xo: 0, xoGan: 0};
/** Trạng thái điển hình của từng mức (1..4); 0 = gan khoẻ */
export const MUC_GAN: TrangThaiGan[] = [
  GAN_KHOE,
  {mo: 1, viem: 0, xo: 0, xoGan: 0},
  {mo: 1, viem: 1, xo: 0, xoGan: 0},
  {mo: 0.85, viem: 0.55, xo: 1, xoGan: 0},
  {mo: 0.5, viem: 0.15, xo: 1, xoGan: 1},
];
/** Nội suy trạng thái giữa hai mức theo u (0..1) */
export const tronTrangThai = (a: TrangThaiGan, b: TrangThaiGan, u: number): TrangThaiGan => ({
  mo: a.mo + (b.mo - a.mo) * u,
  viem: a.viem + (b.viem - a.viem) * u,
  xo: a.xo + (b.xo - a.xo) * u,
  xoGan: a.xoGan + (b.xoGan - a.xoGan) * u,
});

/* ---------- vật liệu bề mặt gan ---------- */
const NOISE = /* glsl */ `
vec3 h33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); vec3 u = f * f * (3.0 - 2.0 * f);
  float a = h33(i).x, b = h33(i + vec3(1,0,0)).x, c = h33(i + vec3(0,1,0)).x, d = h33(i + vec3(1,1,0)).x;
  float e = h33(i + vec3(0,0,1)).x, f1 = h33(i + vec3(1,0,1)).x, g = h33(i + vec3(0,1,1)).x, h = h33(i + vec3(1,1,1)).x;
  return mix(mix(mix(a,b,u.x), mix(c,d,u.x), u.y), mix(mix(e,f1,u.x), mix(g,h,u.x), u.y), u.z);
}
float fbm(vec3 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
// Worley: x = F1, y = F2, z = mã ô
vec3 worley(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 g = vec3(float(x), float(y), float(z)); vec3 o = h33(i + g); vec3 r = g + o - f; float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = h33(i + g + 7.0).x; } else if (d < d2) { d2 = d; }
  }
  return vec3(sqrt(d1), sqrt(d2), id);
}
`;

const VERT = /* glsl */ `
uniform float uXoGan;
uniform float uMo;
varying vec3 vP;
varying vec3 vN;
varying vec3 vW;
${NOISE}
void main() {
  vec3 p = position;
  // xơ gan: mặt thành cục (đỉnh ô Worley lồi, rãnh lõm); mỡ: căng tròn nhẹ
  vec3 w = worley(p * 0.62);
  float cuc = smoothstep(0.0, 0.55, w.y - w.x);
  p += normal * (uXoGan * (0.42 * cuc - 0.18) + uMo * 0.22);
  vP = p;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const FRAG = /* glsl */ `
uniform float uMo;
uniform float uViem;
uniform float uXo;
uniform float uXoGan;
uniform float uT;
uniform float uSang;
uniform float uDoTrong;
uniform vec3 uMatCam;
varying vec3 vP;
varying vec3 vN;
varying vec3 vW;
${NOISE}
float doCao(vec3 p) {
  vec3 w = worley(p * 0.62);
  float cuc = smoothstep(0.0, 0.55, w.y - w.x);
  float h = uXoGan * cuc * 1.0;
  h += 0.06 * fbm(p * 2.4);
  return h;
}
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(uMatCam - vW);
  if (dot(N, V) < 0.0) N = -N;
  // pháp tuyến gồ theo đạo hàm màn hình của độ cao (bump)
  float h = doCao(vP);
  vec3 dpx = dFdx(vW), dpy = dFdy(vW);
  float dhx = dFdx(h), dhy = dFdy(h);
  vec3 r1 = cross(dpy, N), r2 = cross(N, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
  N = normalize(abs(det) * N - grad * 1.2);

  // màu nền: gan khoẻ đỏ nâu, sẫm nhẹ theo fbm
  float n1 = fbm(vP * 0.9);
  vec3 khoe = mix(vec3(0.5, 0.2, 0.15), vec3(0.64, 0.29, 0.21), n1);
  vec3 moMau = mix(vec3(0.82, 0.6, 0.32), vec3(0.9, 0.72, 0.42), n1);
  vec3 col = mix(khoe, moMau, uMo);
  // đốm mỡ: giọt nhạt li ti
  vec3 wm = worley(vP * 3.1);
  float dom = (1.0 - smoothstep(0.08, 0.32, wm.x)) * step(0.45, wm.z);
  col = mix(col, vec3(0.99, 0.9, 0.62), dom * uMo * 0.55);
  // viêm: mảng đỏ cam ấm, phập phồng chậm
  float mv = smoothstep(0.48, 0.72, fbm(vP * 0.55 + vec3(0.0, uT * 0.05, 0.0)));
  float nhip = 0.82 + 0.18 * sin(uT * 2.4);
  col = mix(col, vec3(0.9, 0.36, 0.22), mv * uViem * 0.78 * nhip);
  // xơ hoá: lưới sợi ngà theo mép ô (tiểu thùy), dày dần
  vec3 wx = worley(vP * 1.35);
  float mep = wx.y - wx.x;
  float soi = 1.0 - smoothstep(0.015 + 0.03 * uXo, 0.04 + 0.06 * uXo, mep);
  soi *= smoothstep(0.42, 0.62, fbm(vP * 0.7 + 3.0) + 0.12 * uXo);
  col = mix(col, vec3(0.9, 0.86, 0.8), soi * uXo * 0.9);
  // xơ gan: cục màu không đều, dải sẹo dày giữa cục
  vec3 wc = worley(vP * 0.62);
  float bang = 1.0 - smoothstep(0.05, 0.2, wc.y - wc.x);
  vec3 cucMau = mix(vec3(0.66, 0.4, 0.22), vec3(0.8, 0.55, 0.3), wc.z);
  col = mix(col, cucMau, uXoGan * 0.75);
  col = mix(col, vec3(0.86, 0.8, 0.7), bang * uXoGan * 0.75);

  col = pow(col, vec3(2.2)); // màu viết theo sRGB -> tuyến tính (quản lý màu bật)
  // ánh sáng: chính ấm trên trái, phụ xanh lạnh bên phải, viền sáng, bóng loáng nhẹ (bao gan)
  vec3 L1 = normalize(vec3(-0.5, 0.75, 0.6));
  vec3 L2 = normalize(vec3(0.8, -0.1, 0.45));
  float d1 = max(dot(N, L1), 0.0) * 0.85 + 0.15;
  float d2 = max(dot(N, L2), 0.0);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  vec3 H = normalize(L1 + V);
  float bong = (1.0 - uXoGan * 0.6) * (0.55 + 0.25 * uMo);
  float spec = pow(max(dot(N, H), 0.0), 46.0) * bong;
  vec3 c = col * (0.30 + 0.85 * d1 * vec3(1.0, 0.96, 0.9) + 0.28 * d2 * vec3(0.75, 0.85, 1.0));
  c += vec3(1.0, 0.97, 0.92) * spec * 0.55;
  c += mix(vec3(1.0, 0.75, 0.62), vec3(1.0, 0.92, 0.7), uMo) * rim * 0.35;
  c += vec3(1.0, 0.85, 0.55) * uSang * (0.25 + 0.5 * rim);
  gl_FragColor = vec4(c, uDoTrong);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export const taoVatLieuGan = () =>
  new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uMo: {value: 0}, uViem: {value: 0}, uXo: {value: 0}, uXoGan: {value: 0}, uT: {value: 0}, uSang: {value: 0}, uDoTrong: {value: 1},
      uMatCam: {value: new THREE.Vector3()},
    },
    side: THREE.DoubleSide,
  });

const mach = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.38, metalness: 0, clearcoat: 0.45, clearcoatRoughness: 0.3, envMapIntensity: 0.8, transparent: true, ...o});

type VatLieuGan = {gan: THREE.ShaderMaterial; tuiMat: THREE.MeshPhysicalMaterial; cua: THREE.MeshPhysicalMaterial; dongMach: THREE.MeshPhysicalMaterial; tmChu: THREE.MeshPhysicalMaterial; ongMat: THREE.MeshPhysicalMaterial};
const taoVatLieu = (): VatLieuGan => ({
  gan: taoVatLieuGan(),
  tuiMat: mach('#5f9e6e', {roughness: 0.3, clearcoat: 0.7}),
  cua: mach('#6d7fc4'),
  dongMach: mach('#d2493c'),
  tmChu: mach('#4c63a8'),
  ongMat: mach('#78b06a'),
});

export type GanThatProps = {
  t: number;
  tt: TrangThaiGan;
  /** góc xoay quanh trục đứng (radian) và nghiêng (radian) */
  xoay?: number;
  nghieng?: number;
  /** tỉ lệ cả khối (xơ gan tự teo thêm) */
  s?: number;
  /** vị trí tâm gan trong cảnh (cm) */
  viTri?: [number, number, number];
  /** độ hiện của mạch máu trong và quanh gan: tĩnh mạch cửa, động mạch gan, tĩnh mạch chủ dưới, tĩnh mạch gan (0..1; túi mật và ống mật luôn hiện) */
  mach?: number;
  /** gan trong suốt để thấy mạch bên trong (1 = đặc, 0,35 = trong) */
  doTrong?: number;
  /** quầng sáng ấm (0..1) */
  sang?: number;
};

/** Khối gan thật và mạch quanh gan (gọi trong cây R3F, sau khi có hình học) */
export const GanThat = ({t, tt, hh, m, xoay = 0, nghieng = 0.12, s = 1, viTri = [0, 0, 0], mach: hienMach = 0, doTrong = 1, sang = 0, matCam}: GanThatProps & {hh: HinhHocGlb; m: VatLieuGan; matCam: THREE.Vector3}) => {
  const u = m.gan.uniforms;
  u.uMo.value = tt.mo;
  u.uViem.value = tt.viem;
  u.uXo.value = tt.xo;
  u.uXoGan.value = tt.xoGan;
  u.uT.value = t;
  u.uSang.value = sang;
  u.uDoTrong.value = doTrong;
  u.uMatCam.value.copy(matCam);
  m.gan.transparent = doTrong < 0.999;
  m.gan.depthWrite = doTrong >= 0.999;
  const opMach = Math.max(0, Math.min(1, hienMach));
  m.tuiMat.opacity = 1;
  m.ongMat.opacity = 1;
  for (const x of [m.cua, m.dongMach, m.tmChu]) {
    x.opacity = opMach;
    x.visible = opMach > 0.01;
    x.depthWrite = opMach > 0.98;
  }
  const teo = 1 - 0.1 * tt.xoGan;
  const sc = s * teo * (1 + 0.05 * tt.mo);
  return (
    <group position={viTri} rotation={[nghieng, xoay, 0]} scale={sc}>
      {hh['tinh-mach-chu'] && <mesh geometry={hh['tinh-mach-chu']} material={m.tmChu} renderOrder={1} frustumCulled={false} />}
      {hh['tinh-mach-cua'] && <mesh geometry={hh['tinh-mach-cua']} material={m.cua} renderOrder={1} frustumCulled={false} />}
      {hh['dong-mach-gan'] && <mesh geometry={hh['dong-mach-gan']} material={m.dongMach} renderOrder={1} frustumCulled={false} />}
      {hh['ong-mat'] && <mesh geometry={hh['ong-mat']} material={m.ongMat} renderOrder={1} frustumCulled={false} />}
      {hh['tui-mat'] && <mesh geometry={hh['tui-mat']} material={m.tuiMat} renderOrder={1} frustumCulled={false} />}
      <mesh geometry={hh.gan} material={m.gan} renderOrder={2} frustumCulled={false} />
    </group>
  );
};

/** Máy quay của cảnh gan: khoảng cách d (cm), góc ngang a, cao y; nhìn vào `nhin` */
export type MayGan = {d: number; a?: number; y?: number; nhin?: [number, number, number]; fov?: number};

const CanhGanBen = ({hh, cam, ...p}: GanThatProps & {hh: HinhHocGlb; cam: MayGan}) => {
  const m = useMemo(() => taoVatLieu(), []);
  const a = cam.a ?? 0;
  const nhin = cam.nhin ?? [0, 0, 0];
  const mat: [number, number, number] = [nhin[0] + cam.d * Math.sin(a), nhin[1] + (cam.y ?? 0), nhin[2] + cam.d * Math.cos(a)];
  const matCam = useMemo(() => new THREE.Vector3(), []);
  matCam.set(...mat);
  return (
    <>
      <ThaKhiDaDung />
      <MoiTruongMem doSang={0.6} />
      <MayQuay mat={mat} nhin={nhin} fov={cam.fov ?? 30} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-20, 30, 40]} intensity={1.6} color="#fff3e2" />
      <directionalLight position={[30, -5, 25]} intensity={0.7} color="#9cc8ff" />
      <directionalLight position={[5, 20, -40]} intensity={1.1} color="#ffe2c8" />
      <GanThat {...p} hh={hh} m={m} matCam={matCam} />
    </>
  );
};

/** Cảnh gan 3D đặt trong <CanhBaChieu>: nạp mô hình (giữ khung tới khi nạp xong), máy quay `cam`, gan theo `tt` */
export const CanhGan = (p: GanThatProps & {cam: MayGan}) => {
  const hh = useMoHinhGlb(TEP_GAN);
  if (!hh) return null;
  return <CanhGanBen {...p} hh={hh} />;
};

const SO_GAN_TOI_DA = 4;

/** Nhiều khối gan trong cùng một cảnh (tối đa 4, mỗi khối một bộ vật liệu riêng), chung máy quay và ánh sáng; vd bốn mức xếp hàng */
export const CanhNhieuGan = ({t, cam, gan}: {t: number; cam: MayGan; gan: Omit<GanThatProps, 't'>[]}) => {
  const hh = useMoHinhGlb(TEP_GAN);
  const ms = useMemo(() => Array.from({length: SO_GAN_TOI_DA}, () => taoVatLieu()), []);
  const matCam = useMemo(() => new THREE.Vector3(), []);
  if (!hh) return null;
  const a = cam.a ?? 0;
  const nhin = cam.nhin ?? [0, 0, 0];
  const mat: [number, number, number] = [nhin[0] + cam.d * Math.sin(a), nhin[1] + (cam.y ?? 0), nhin[2] + cam.d * Math.cos(a)];
  matCam.set(...mat);
  return (
    <>
      <ThaKhiDaDung />
      <MoiTruongMem doSang={0.6} />
      <MayQuay mat={mat} nhin={nhin} fov={cam.fov ?? 30} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-20, 30, 40]} intensity={1.6} color="#fff3e2" />
      <directionalLight position={[30, -5, 25]} intensity={0.7} color="#9cc8ff" />
      <directionalLight position={[5, 20, -40]} intensity={1.1} color="#ffe2c8" />
      {gan.slice(0, SO_GAN_TOI_DA).map((g, i) => (
        <GanThat key={i} t={t} {...g} hh={hh} m={ms[i]} matCam={matCam} />
      ))}
    </>
  );
};
