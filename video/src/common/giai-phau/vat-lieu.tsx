/* Vật liệu trong suốt kiểu "thành mạch / màng tế bào": độ mờ phụ thuộc góc nhìn (Fresnel). Nhìn thẳng vào mặt thì gần như trong, ở mép thì
   đặc, nên không còn vệt sáng chạy dọc tim ống như vật liệu bóng trong suốt thông thường, và thấy rõ vật bên trong.
   `transparent: true` cố định (đổi cờ này sau khi shader biên dịch thì độ mờ bị bỏ qua); độ mờ đổi qua uniform dùng chung. */
import {useMemo} from 'react';
import * as THREE from 'three';

export type TuyChonTrongSuot = {
  mau?: THREE.ColorRepresentation;
  /** Độ mờ khi nhìn thẳng vào mặt (0 = trong hẳn) */
  duc?: number;
  /** Độ mờ ở mép nhìn nghiêng */
  vien?: number;
  /** Độ gắt của chuyển từ giữa ra mép (mặc định 1,6) */
  mu?: number;
  mat?: THREE.Side;
  vertexColors?: boolean;
  roughness?: number;
  envMapIntensity?: number;
  emissive?: THREE.ColorRepresentation;
  emissiveIntensity?: number;
};

type Uni = {uDuc: THREE.IUniform<number>; uVien: THREE.IUniform<number>; uMu: THREE.IUniform<number>; uLo: THREE.IUniform<THREE.Vector4>};

export const vatLieuTrongSuot = (opt: TuyChonTrongSuot = {}) => {
  const u: Uni = {uDuc: {value: opt.duc ?? 0.25}, uVien: {value: opt.vien ?? 0.8}, uMu: {value: opt.mu ?? 1.6}, uLo: {value: new THREE.Vector4(0, 0, 0, 0)}};
  const m = new THREE.MeshStandardMaterial({
    color: opt.mau ?? '#ffffff',
    vertexColors: opt.vertexColors ?? false,
    roughness: opt.roughness ?? 0.7,
    metalness: 0,
    envMapIntensity: opt.envMapIntensity ?? 0.3,
    emissive: opt.emissive ?? '#000000',
    emissiveIntensity: opt.emissiveIntensity ?? 1,
    transparent: true,
    depthWrite: false,
    side: opt.mat ?? THREE.FrontSide,
  });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uDuc = u.uDuc;
    shader.uniforms.uVien = u.uVien;
    shader.uniforms.uMu = u.uMu;
    shader.uniforms.uLo = u.uLo;
    shader.vertexShader = 'varying vec3 vWP;\n' + shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader =
      'uniform float uDuc;\nuniform float uVien;\nuniform float uMu;\nuniform vec4 uLo;\nvarying vec3 vWP;\n' +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
         if (uLo.w > 0.0) {
           float dd = length(vWP - uLo.xyz);
           float rag = 1.0 + 0.3 * sin(vWP.x * 5.0 + vWP.y * 3.0) * sin(vWP.z * 4.0 + 1.0) + 0.12 * sin(vWP.x * 13.0 + vWP.z * 11.0);
           if (dd < uLo.w * rag) discard;
           float rim = 1.0 - smoothstep(uLo.w * rag, uLo.w * rag * 1.4, dd);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.14, 0.18), rim * 0.7);
         }`,
        )
        .replace(
        '#include <opaque_fragment>',
        `float ndv = abs(dot(normalize(normal), normalize(vViewPosition)));
         diffuseColor.a *= mix(uDuc, uVien, pow(1.0 - ndv, uMu));
         #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => 'giai-phau-trong-suot';
  m.userData.uni = u;
  return m;
};

/** Khoét một lỗ rách (bờ lởm chởm, viền đỏ) trên thành tại điểm thế giới (x, y, z), bán kính bk; bk = 0 là không có lỗ */
export const datLo = (m: THREE.Material, x: number, y: number, z: number, bk: number) => {
  const u = m.userData.uni as Uni | undefined;
  u?.uLo.value.set(x, y, z, bk);
};

/** Đổi độ mờ của vật liệu tạo bằng vatLieuTrongSuot (không biên dịch lại) */
export const datDoDuc = (m: THREE.Material, duc: number, vien?: number) => {
  const u = m.userData.uni as Uni | undefined;
  if (!u) return;
  u.uDuc.value = duc;
  if (vien !== undefined) u.uVien.value = vien;
};

/** Một hình ống trong suốt: vẽ mặt trong trước, mặt ngoài sau để thấy cả thành sau lẫn vật bên trong */
export const OngTrongSuot = ({
  geometry,
  mau = '#ffffff',
  duc = 0.25,
  vien = 0.8,
  vertexColors = false,
  roughness = 0.7,
  order = 1,
  lo,
}: {
  geometry: THREE.BufferGeometry;
  mau?: THREE.ColorRepresentation;
  duc?: number;
  vien?: number;
  vertexColors?: boolean;
  roughness?: number;
  order?: number;
  /** Lỗ rách trên thành: toạ độ thế giới và bán kính */
  lo?: [number, number, number, number];
}) => {
  const mats = useMemo(
    () => ({
      sau: vatLieuTrongSuot({mau, vertexColors, roughness, mat: THREE.BackSide}),
      truoc: vatLieuTrongSuot({mau, vertexColors, roughness, mat: THREE.FrontSide}),
    }),
    [mau, vertexColors, roughness],
  );
  datDoDuc(mats.sau, duc, vien);
  datDoDuc(mats.truoc, duc, vien);
  datLo(mats.sau, ...(lo ?? [0, 0, 0, 0]));
  datLo(mats.truoc, ...(lo ?? [0, 0, 0, 0]));
  return (
    <>
      <mesh geometry={geometry} material={mats.sau} renderOrder={order} />
      <mesh geometry={geometry} material={mats.truoc} renderOrder={order + 1} />
    </>
  );
};

/** Thêm vân màu (nhiễu giá trị hai tầng theo toạ độ trong vật thể) lên vật liệu có sẵn: mặt tế bào lớn không còn phẳng một màu.
    Gọi sau khi tạo vật liệu (kể cả vatLieuTrongSuot, vì nối tiếp onBeforeCompile). `tanSo` = số vân trên một đơn vị vật thể. */
export const themHoaVan = <M extends THREE.Material>(m: M, {tanSo = 5, bienDo = 0.28, tanSo2 = 17, bienDo2 = 0.14, gomGhe = 0}: {tanSo?: number; bienDo?: number; tanSo2?: number; bienDo2?: number; gomGhe?: number} = {}): M => {
  const truoc = m.onBeforeCompile;
  m.onBeforeCompile = (shader, renderer) => {
    truoc?.call(m, shader, renderer);
    shader.vertexShader = 'varying vec3 vHV;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHV = position;');
    shader.fragmentShader =
      `varying vec3 vHV;
       float hvH(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
       float hvN(vec3 p){
         vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
         return mix(mix(mix(hvH(i), hvH(i + vec3(1,0,0)), f.x), mix(hvH(i + vec3(0,1,0)), hvH(i + vec3(1,1,0)), f.x), f.y),
                    mix(mix(hvH(i + vec3(0,0,1)), hvH(i + vec3(1,0,1)), f.x), mix(hvH(i + vec3(0,1,1)), hvH(i + vec3(1,1,1)), f.x), f.y), f.z);
       }
      ` +
      shader.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
         if (${gomGhe.toFixed(3)} > 0.0) {
           vec3 pb = vHV * ${tanSo2.toFixed(2)};
           float b0 = hvN(pb);
           vec3 gb = vec3(hvN(pb + vec3(0.25, 0.0, 0.0)) - b0, hvN(pb + vec3(0.0, 0.25, 0.0)) - b0, hvN(pb + vec3(0.0, 0.0, 0.25)) - b0);
           normal = normalize(normal + ${gomGhe.toFixed(3)} * 4.0 * gb);
         }`).replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         { float hv = (hvN(vHV * ${tanSo.toFixed(2)}) - 0.5) * ${bienDo.toFixed(3)} + (hvN(vHV * ${tanSo2.toFixed(2)} + 7.3) - 0.5) * ${bienDo2.toFixed(3)};
           diffuseColor.rgb *= 1.0 + 2.0 * hv; }`,
      );
  };
  const key = m.customProgramCacheKey?.bind(m);
  m.customProgramCacheKey = () => `${key ? key() : ''}|hv${tanSo}|${bienDo}|${tanSo2}|${bienDo2}|${gomGhe}`;
  return m;
};