/* Lớp ống kính tuỳ chọn (mặc định không dùng): vẽ cảnh vào một render target có độ sâu và mipmap rồi dùng một quad shader để
   (1) làm mờ theo độ sâu kiểu thấu kính mỏng, mức mờ chọn bằng mip, (2) tối nhẹ chỗ vật này sát vật kia (bóng tiếp xúc kiểu AO),
   (3) thêm quầng sáng ở vùng rất sáng, (4) tối góc và hạt mịn rất nhẹ. Tất cả tất định theo ảnh; không phụ thuộc thời gian.
   Dùng: đặt <LopKinh tieuCu={khoảng cách lấy nét} khauDo={...} /> trong ThreeCanvas. Đặt nền bằng <color attach="background"> trong
   cảnh (không dùng nền DOM phía sau vì lớp này vẽ ra ảnh đặc). Có thêm một render target nên tốn GPU hơn: đo trước khi dùng cho video dài.

   Phỏng theo quad "lens" trong styles/cellular-bio-3d/demo/index.html của doorlessai/explainer-video
   Copyright (c) 2026 Crazy Mei (@CrazyKaomei / github.com/kaomei)
   MIT License: được dùng, sửa, phân phối miễn giữ dòng bản quyền này và thông báo giấy phép
   (toàn văn: https://opensource.org/license/mit). Phần phần mềm này được cung cấp "nguyên trạng", không kèm bảo đảm nào. */
import {useEffect, useMemo} from 'react';
import {useFrame, useThree} from '@react-three/fiber';
import * as THREE from 'three';

export type TuyChonLopKinh = {
  /** Khoảng cách từ máy quay tới mặt phẳng nét (đơn vị thế giới) */
  tieuCu: number;
  /** Độ mở: mờ tối đa (điểm ảnh) khi vật ở rất xa hay rất gần so với mặt nét. 0 = không mờ */
  khauDo?: number;
  /** Độ đậm bóng tiếp xúc (mặc định 0.056, 0 = tắt) */
  ao?: number;
  /** Quầng sáng (mặc định 0.18) */
  quang?: number;
  /** Độ tối góc (mặc định 1) */
  toiGoc?: number;
  /** Hạt mịn (mặc định 0.02) */
  hat?: number;
  /** Số mẫu MSAA của render target (mặc định 4) */
  mau?: number;
};

const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

const FRAG = /* glsl */ `
varying vec2 vUv;
uniform sampler2D source;
uniform sampler2D depthMap;
uniform vec2 res;
uniform vec2 nearFar;
uniform float focal, aperture, aoAmount, halo, vignette, grain;
float zAt(vec2 p){
  float d = texture2D(depthMap, p).r;
  return nearFar.x * nearFar.y / (nearFar.y - d * (nearFar.y - nearFar.x));
}
void main(){
  float z = zAt(vUv);
  float blur = clamp(aperture * abs(1. - focal / z) - .6, 0., 19.);
  float level = max(0., log2(max(1., blur * .57)));
  vec3 c = textureLod(source, vUv, level).rgb;
  float ao = 0.;
  vec2 axis = vec2(1., 0.);
  for (int i = 0; i < 10; i++) {
    float f = (float(i) + .5) * .1;
    vec2 offset = axis / res;
    float r = (z - zAt(vUv + offset * (2. + f * f * 31.))) / focal;
    ao += smoothstep(.002, .012, r) * (1. - smoothstep(.04, .2, r));
    c += textureLod(source, vUv + offset * (sqrt(f) * blur), level).rgb;
    axis = mat2(-.73737, .67549, -.67549, -.73737) * axis;
  }
  c /= 11.;
  c *= 1. - aoAmount * ao * (1. - smoothstep(1., 9., blur));
  vec3 h = textureLod(source, vUv, 4.5).rgb;
  c += max(h - .72, vec3(0.)) * halo;
  vec2 p = vUv - .5;
  c *= 1.012 - .29 * vignette * dot(p, p);
  float g = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584))));
  gl_FragColor = vec4(c + (g - .5) * grain, 1.);
  #include <colorspace_fragment>
}`;

export const LopKinh = ({tieuCu, khauDo = 10, ao = 0.056, quang = 0.18, toiGoc = 1, hat = 0.02, mau = 4}: TuyChonLopKinh) => {
  const gl = useThree((s) => s.gl);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const w = Math.round(size.width * dpr);
  const h = Math.round(size.height * dpr);

  const rt = useMemo(() => {
    const target = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      samples: mau,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
      depthTexture: new THREE.DepthTexture(w, h),
    });
    return target;
  }, [w, h, mau]);
  useEffect(() => () => rt.dispose(), [rt]);

  const quad = useMemo(() => {
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        source: {value: null},
        depthMap: {value: null},
        res: {value: new THREE.Vector2(w, h)},
        nearFar: {value: new THREE.Vector2(0.1, 100)},
        focal: {value: 1},
        aperture: {value: 0},
        aoAmount: {value: 0},
        halo: {value: 0},
        vignette: {value: 1},
        grain: {value: 0},
      },
    });
    const scene = new THREE.Scene();
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return {scene, material, cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)};
  }, [w, h]);

  // Ưu tiên 1: R3F thôi tự vẽ cảnh, mình vẽ cảnh vào rt rồi vẽ quad ra màn
  useFrame(({scene, camera}) => {
    const cam = camera as THREE.PerspectiveCamera;
    const u = quad.material.uniforms;
    u.source.value = rt.texture;
    u.depthMap.value = rt.depthTexture;
    u.nearFar.value.set(cam.near, cam.far);
    u.focal.value = tieuCu;
    u.aperture.value = khauDo;
    u.aoAmount.value = ao;
    u.halo.value = quang;
    u.vignette.value = toiGoc;
    u.grain.value = hat;
    const prev = gl.getRenderTarget();
    gl.setRenderTarget(rt);
    gl.clear();
    gl.render(scene, camera);
    gl.setRenderTarget(prev);
    gl.render(quad.scene, quad.cam);
  }, 1);
  return null;
};
