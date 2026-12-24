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

type Uni = {uDuc: THREE.IUniform<number>; uVien: THREE.IUniform<number>; uMu: THREE.IUniform<number>};

export const vatLieuTrongSuot = (opt: TuyChonTrongSuot = {}) => {
  const u: Uni = {uDuc: {value: opt.duc ?? 0.25}, uVien: {value: opt.vien ?? 0.8}, uMu: {value: opt.mu ?? 1.6}};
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
    shader.fragmentShader =
      'uniform float uDuc;\nuniform float uVien;\nuniform float uMu;\n' +
      shader.fragmentShader.replace(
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
}: {
  geometry: THREE.BufferGeometry;
  mau?: THREE.ColorRepresentation;
  duc?: number;
  vien?: number;
  vertexColors?: boolean;
  roughness?: number;
  order?: number;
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
  return (
    <>
      <mesh geometry={geometry} material={mats.sau} renderOrder={order} />
      <mesh geometry={geometry} material={mats.truoc} renderOrder={order + 1} />
    </>
  );
};
