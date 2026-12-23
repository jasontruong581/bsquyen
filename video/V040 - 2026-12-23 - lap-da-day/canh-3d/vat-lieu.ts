/* Vật liệu dùng chung của V040 (cơ quan thật và lát cắt thành dạ dày vẽ bằng mã lệnh). Mỗi vật liệu tạo một lần; độ trong suốt và ánh sáng đổi theo t ở nơi dùng. */
import * as THREE from 'three';

const phys = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.32, envMapIntensity: 0.9, side: THREE.DoubleSide, ...o});
const glass = (color: string, opacity: number, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  phys(color, {transparent: true, opacity, depthWrite: false, roughness: 0.3, clearcoat: 0.6, ...o});
const glowDot = (color: string) => new THREE.MeshBasicMaterial({color, transparent: true, depthWrite: false});

export const planeEsophagus = new THREE.Plane(new THREE.Vector3(0, -1, 0), 6.5);

/* Lớp cơ vẽ lên chính mô hình dạ dày: ba vỏ mỏng ôm sát mặt dạ dày (đẩy ra theo pháp tuyến), mỗi vỏ có sợi theo một hướng.
   Sợi tính theo toạ độ cực quanh tâm cong của dạ dày (hình chữ J): dọc = vòng cung quanh tâm, vòng = tia từ tâm, chéo = xoắn ốc.
   Vỏ chỉ hiện ở phía y >= uCut nên "bóc" từng lớp theo chiều từ trên xuống, để lộ lớp bên dưới. */
const SHELL_VERT = `
uniform float uOff;
varying vec3 vN;
varying vec3 vP;
varying vec3 vV;
void main() {
  vec3 p = position + normal * uOff;
  vP = p;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
const SHELL_FRAG = `
uniform int uKind;
uniform float uCut;
uniform float uGlow;
uniform vec3 uCol;
varying vec3 vN;
varying vec3 vP;
varying vec3 vV;
const float PI = 3.14159265;
void main() {
  if (vP.y < uCut) discard;
  vec2 d = vP.xy - vec2(-1.0, 1.2);
  float r = length(d);
  float a = atan(d.y, d.x);
  float s;
  if (uKind == 0) s = r * 1.5 + a * (56.0 / (2.0 * PI));
  else if (uKind == 1) s = a * (84.0 / (2.0 * PI));
  else s = r * 3.2;
  float f = fract(s);
  float ridge = smoothstep(0.0, 0.22, f) * (1.0 - smoothstep(0.78, 1.0, f));
  ridge = mix(0.8, ridge, smoothstep(1.6, 3.2, r)); // gần tâm cong sợi dày đặc: làm dịu để khỏi nhiễu hình
  vec3 N = normalize(vN);
  vec3 V = normalize(vV);
  float diff = 0.5 + 0.5 * max(dot(N, normalize(vec3(-0.35, 0.65, 0.75))), 0.0);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.5);
  vec3 col = uCol * (0.5 + 0.5 * ridge) * diff;
  col += vec3(1.0, 0.85, 0.8) * rim * 0.25;
  float e = 1.0 - smoothstep(0.0, 0.25, vP.y - uCut);
  col += vec3(1.0, 0.95, 0.8) * (e * 0.5 + uGlow * 0.3);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const shell = (kind: number, color: string, off: number) =>
  new THREE.ShaderMaterial({
    uniforms: {uKind: {value: kind}, uCut: {value: 99}, uGlow: {value: 0}, uOff: {value: off}, uCol: {value: new THREE.Color(color)}},
    vertexShader: SHELL_VERT,
    fragmentShader: SHELL_FRAG,
  });

export const makeMats = () => ({
  // ba lớp cơ trên mô hình dạ dày thật (chéo ở trong, vòng ở giữa, dọc ở ngoài)
  shellObl: shell(0, '#F59482', 0.1),
  shellCirc: shell(1, '#E4635F', 0.21),
  shellLon: shell(2, '#C94A66', 0.32),
  // cơ quan thật
  stomach: glass('#EE8F8F', 0.6, {roughness: 0.38, clearcoat: 0.8}),
  esophagus: phys('#F0AAA2', {transparent: true, roughness: 0.45, clippingPlanes: [planeEsophagus]}),
  duodenum: phys('#E39880', {transparent: true, roughness: 0.45}),
  inflame: glowDot('#FF4B3A'),
  // các lớp thành dạ dày
  serosa: phys('#F6DADC', {transparent: true, roughness: 0.5}),
  lon: phys('#C94A66', {transparent: true, roughness: 0.4}),
  circ: phys('#E4635F', {transparent: true, roughness: 0.4}),
  obl: phys('#F59482', {transparent: true, roughness: 0.4}),
  ridgeLon: phys('#FFB5C4', {transparent: true, roughness: 0.3}),
  ridgeCirc: phys('#FFC1B0', {transparent: true, roughness: 0.3}),
  ridgeObl: phys('#FFD9C9', {transparent: true, roughness: 0.3}),
  sub: glass('#F5E4C8', 0.55, {roughness: 0.5}),
  muc: glass('#F9CDBB', 0.42, {roughness: 0.5}),
  back: new THREE.MeshBasicMaterial({color: '#2B3A8C', transparent: true, opacity: 0.55, depthWrite: false}),
  cell: phys('#F59DB4', {transparent: true, roughness: 0.38}),
  cellHurt: phys('#C8372E', {transparent: true, roughness: 0.5, emissive: new THREE.Color('#7A1010'), emissiveIntensity: 0.3}),
  nucleus: phys('#C0527A', {transparent: true, roughness: 0.5}),
  junction: new THREE.MeshBasicMaterial({color: '#5CF0FF', transparent: true, depthWrite: false}),
  mucus: glass('#FFD98A', 0.5, {roughness: 0.2, clearcoat: 0.9}),
  grad: new THREE.MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false}),
  glandShell: glass('#8FDCD6', 0.2, {roughness: 0.2}),
  lumenCore: new THREE.MeshBasicMaterial({color: '#3B1030', transparent: true, opacity: 0.55, depthWrite: false}),
  parietal: phys('#8E7DFF', {transparent: true, emissive: new THREE.Color('#5B45E8'), emissiveIntensity: 0.25}),
  chief: phys('#D9B98C', {transparent: true}),
  stem: phys('#7CF08A', {transparent: true, emissive: new THREE.Color('#1FA84A'), emissiveIntensity: 0.35}),
  vessel: glass('#C93C48', 0.65, {roughness: 0.3}),
  // hạt
  acid: glowDot('#FF6A3D'),
  bic: glowDot('#4FE3EA'),
  pg: phys('#FFD23C', {transparent: true, emissive: new THREE.Color('#FFB300'), emissiveIntensity: 0.8}),
  blood: phys('#E8404A', {transparent: true, emissive: new THREE.Color('#A81420'), emissiveIntensity: 0.3}),
  renew: phys('#6FF28A', {transparent: true, emissive: new THREE.Color('#2DB354'), emissiveIntensity: 0.45}),
  renewMid: phys('#C9E87A', {transparent: true, emissive: new THREE.Color('#8AA83A'), emissiveIntensity: 0.3}),
  renewOld: phys('#D9CBA0', {transparent: true}),
  // vi khuẩn HP (hình minh hoạ, không có mặt) và viên thuốc (hình chung, không tên)
  hp: phys('#B5C93A', {transparent: true, emissive: new THREE.Color('#5E6E0C'), emissiveIntensity: 0.45}),
  pillA: phys('#FFFFFF', {transparent: true, roughness: 0.3}),
  pillB: phys('#3B8BFF', {transparent: true, roughness: 0.3}),
});
export type Mats = ReturnType<typeof makeMats>;

export const setOpacity = (mat: THREE.Material, opacity: number) => {
  const m = mat as THREE.Material & {opacity: number};
  m.opacity = Math.max(0, Math.min(1, opacity));
  m.visible = m.opacity > 0.01;
};

const BLACK = new THREE.Color('#000000');
/** Tô sáng một vật liệu theo k (0..1): phát sáng màu `color` */
export const glow = (mat: THREE.MeshPhysicalMaterial, k: number, color: string, base = 0) => {
  if (k < 0.001 && base === 0) {
    mat.emissive.copy(BLACK);
    mat.emissiveIntensity = 0;
    return;
  }
  mat.emissive.set(color);
  mat.emissiveIntensity = base + 0.55 * k;
};
