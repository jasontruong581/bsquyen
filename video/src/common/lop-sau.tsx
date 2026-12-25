/* Lớp ảnh 2.5D (parallax) cho khuôn lai: một mặt phẳng phủ kín khung, shader lấy ảnh AI và bản độ sâu `<tên>.sau.png`
   (sinh bằng scripts/tao-do-sau.py, sáng = gần) rồi dịch từng điểm ảnh theo độ sâu × độ lệch máy, nên vật gần trượt nhanh hơn vật xa.
   Máy (đẩy, lia, xoay) cũng nằm trong shader, đúng công thức CSS translate → rotate → scale quanh tâm của canh-anh.tsx (hàm `project`),
   nên nhãn, chấm và quầng sáng vẽ bằng DOM bên trên vẫn trỏ đúng chỗ. Ảnh lấy mẫu sắc nét ở mọi độ phóng (không phóng bitmap của canvas).
   Màu: ShaderMaterial không đi qua colorspace_fragment, texture không gán colorSpace, nên giá trị điểm ảnh ra đúng như trong tệp ảnh
   (không phụ thuộc cờ ColorManagement mà mau-three.ts ghim); entry vẫn phải import mau-three đầu tiên như mọi video có three. */
import {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';

export type KetQuaAnh = {anh: HTMLImageElement; sau: HTMLImageElement | null};

const boNho = new Map<string, KetQuaAnh>();
const dangTai = new Map<string, Promise<KetQuaAnh>>();

const taiMot = (url: string): Promise<HTMLImageElement | null> =>
  new Promise((xong) => {
    const im = new Image();
    im.onload = () => xong(im);
    im.onerror = () => xong(null);
    im.src = url;
  });

/** Đường dẫn bản độ sâu của một ảnh: `a/b/01-x.png` → `a/b/01-x.sau.png` */
export const duongDoSau = (src: string) => src.replace(/\.(png|jpe?g)$/i, '.sau.png');

const taiCa = (src: string): Promise<KetQuaAnh> => {
  let p = dangTai.get(src);
  if (!p) {
    p = Promise.all([taiMot(staticFile(src)), taiMot(staticFile(duongDoSau(src)))]).then(([anh, sau]) => {
      if (!anh) throw new Error(`Không tải được ảnh ${src}`);
      const kq = {anh, sau};
      boNho.set(src, kq);
      return kq;
    });
    dangTai.set(src, p);
  }
  return p;
};

/** Tải ảnh và bản độ sâu (nếu có). Trả `undefined` trong lúc tải (đã giữ khung bằng delayRender), `sau: null` nếu không có tệp độ sâu. */
export const useAnhVaDoSau = (src: string, bat: boolean): KetQuaAnh | undefined => {
  const [kq, setKq] = useState<KetQuaAnh | undefined>(() => (bat ? boNho.get(src) : undefined));
  const [handle] = useState<number | null>(() => (bat && !boNho.has(src) ? delayRender(`Tải ảnh và độ sâu ${src}`, {timeoutInMilliseconds: 60000}) : null));
  useEffect(() => {
    if (!bat) return;
    let con = true;
    taiCa(src).then(
      (r) => {
        if (con) setKq(r);
        if (handle !== null) continueRender(handle);
      },
      () => {
        if (handle !== null) continueRender(handle);
      },
    );
    return () => {
      con = false;
    };
  }, [src, bat, handle]);
  return kq;
};

const VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
#define NO_NGOAI 5.0
#define NO_TRONG 2.5
varying vec2 vUv;
uniform sampler2D tAnh;
uniform sampler2D tSau;
uniform vec2 uRes;      // kích thước khung (px)
uniform vec4 uMay;      // x, y (phân số khung), scale, góc xoay (radian)
uniform vec2 uPx;       // 1 / kích thước bản độ sâu (px)
uniform vec2 uCover;    // phần ảnh nhìn thấy theo kiểu cover (su, sv)
uniform vec2 uLech;     // độ lệch máy (đơn vị uv ảnh) ứng với độ sâu 1
uniform float uTam;     // tiêu điểm (độ sâu không bị dịch)
uniform float uTiaz;    // dịch hướng tâm theo độ sâu (vật gần phóng nhanh hơn khi máy đẩy)
uniform vec4 uSang;     // đèn quét: tâm (phân số khung), độ mạnh, nhịp thở độ sáng


// Độ sâu "nở" ra vài điểm ảnh: bản độ sâu thường hụt vào trong so với mép màu của vật (viền sáng 2–4 px của mép tay, găng, tay áo
// vẫn mang độ sâu của nền), nên viền đó trượt theo nền và tách khỏi vật thành một đường chấm li ti. Lấy độ sâu lớn nhất trong
// vòng quanh điểm đang xét để viền màu đi cùng vật.
float doSau(vec2 p) {
  float d = texture2D(tSau, p).r;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7853982;
    vec2 o = vec2(cos(a), sin(a));
    d = max(d, texture2D(tSau, p + o * uPx * NO_NGOAI).r);
    d = max(d, texture2D(tSau, p + o * uPx * NO_TRONG).r);
  }
  return d;
}
void main() {
  vec2 s = vec2(vUv.x, 1.0 - vUv.y);
  vec2 p = (s - 0.5) * uRes;
  p -= uMay.xy * uRes;
  float a = -uMay.w;
  p = vec2(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a));
  p /= uMay.z;
  vec2 f = p / uRes + 0.5;
  vec2 uv = (f - 0.5) * uCover + 0.5;
  vec2 g = uv;
  // hai lượt: lượt đầu đọc độ sâu tại chỗ, lượt hai đọc lại tại điểm đã dịch cho bớt rách mép vật
  for (int i = 0; i < 2; i++) {
    float d = doSau(g);
    float k = d - uTam;
    g = (uv - 0.5) * (1.0 - uTiaz * k) + 0.5 - uLech * k;
  }
  g = clamp(g, vec2(0.0005), vec2(0.9995));
  vec3 mau = texture2D(tAnh, g).rgb;
  // đèn quét trôi chậm (nhân vào màu nên chỉ làm sáng mô, không làm sáng nền tối) và độ sáng thở nhẹ
  vec2 dd = (s - uSang.xy) * vec2(uRes.x / uRes.y, 1.0);
  float gain = 1.0 + uSang.z * exp(-dot(dd, dd) / 0.16) + uSang.w;
  gl_FragColor = vec4(min(mau * gain, vec3(1.0)), 1.0);
}`;

export type LopSauProps = {
  anh: HTMLImageElement;
  sau: HTMLImageElement;
  width: number;
  height: number;
  /** máy: dịch theo phân số khung, phóng, xoay (độ) */
  may: {x: number; y: number; scale: number; rot: number};
  /** rộng/cao của file ảnh */
  aspect: number;
  /** độ lệch máy theo uv ảnh (độ sâu 1 dịch nhiều nhất) */
  lech: {x: number; y: number};
  tam?: number;
  tiaz?: number;
  /** đèn quét: tâm (phân số khung), độ mạnh, nhịp thở độ sáng (cộng vào hệ số sáng) */
  sang?: {x: number; y: number; manh: number; tho: number};
  /** làm mờ (px) khi ảnh chỉ làm nền cho thẻ 2D */
  blur?: number;
};

const tao = (img: HTMLImageElement) => {
  const t = new THREE.Texture(img);
  t.flipY = false;
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.needsUpdate = true;
  return t;
};

const MatPhang = ({anh, sau, width, height, may, aspect, lech, tam = 0.45, tiaz = 0, sang = {x: 0.5, y: 0.5, manh: 0, tho: 0}}: LopSauProps) => {
  const vat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          tAnh: {value: tao(anh)},
          tSau: {value: tao(sau)},
          uRes: {value: new THREE.Vector2(width, height)},
          uMay: {value: new THREE.Vector4(0, 0, 1, 0)},
          uCover: {value: new THREE.Vector2(1, 1)},
          uPx: {value: new THREE.Vector2(1 / sau.naturalWidth, 1 / sau.naturalHeight)},
          uLech: {value: new THREE.Vector2(0, 0)},
          uTam: {value: tam},
          uTiaz: {value: 0},
          uSang: {value: new THREE.Vector4(0.5, 0.5, 0, 0)},
        },
      }),
    [anh, sau, width, height],
  );
  useEffect(
    () => () => {
      vat.uniforms.tAnh.value.dispose();
      vat.uniforms.tSau.value.dispose();
      vat.dispose();
    },
    [vat],
  );
  const khungAsp = width / height;
  const cover = aspect < khungAsp ? {su: 1, sv: aspect / khungAsp} : {su: khungAsp / aspect, sv: 1};
  vat.uniforms.uMay.value.set(may.x, may.y, may.scale, (may.rot * Math.PI) / 180);
  vat.uniforms.uCover.value.set(cover.su, cover.sv);
  vat.uniforms.uLech.value.set(lech.x, lech.y);
  vat.uniforms.uTam.value = tam;
  vat.uniforms.uTiaz.value = tiaz;
  vat.uniforms.uSang.value.set(sang.x, sang.y, sang.manh, sang.tho);
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <primitive object={vat} attach="material" />
    </mesh>
  );
};

/** Canvas WebGL phủ kín khung, vẽ một khung hình parallax theo tư thế máy và độ lệch hiện tại */
export const LopSau = (p: LopSauProps) => (
  <div style={{position: 'absolute', inset: 0, filter: p.blur ? `blur(${p.blur}px)` : undefined}}>
    <ThreeCanvas width={p.width} height={p.height} flat linear gl={{antialias: false}} camera={{position: [0, 0, 1], near: 0.1, far: 10}}>
      <MatPhang {...p} />
    </ThreeCanvas>
  </div>
);
