/* Bộ não thật BodyParts3D (CC BY 4.0, ghi công ở NGUON.md, caption và public/mo-hinh/GHI-CONG.txt): bán cầu phải nhìn từ mặt trong,
   thân não, hai động mạch đốt sống, động mạch thân nền và nhánh sau bên phải. Đường tâm mạch lấy từ chính mô hình (duong-mach.json).
   Toạ độ sau khi đổi: +x ra phía sau đầu (bên phải màn hình), y lên, +z về phía máy quay; đơn vị cảnh = DV cho 1 cm. */
import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import data from './duong-mach.json';

export const DV = 0.53;
const TAM = {y: 41.2, z: 1.2};
const doi = (x: number, y: number, z: number) => new THREE.Vector3(-(z - TAM.z) * DV, (y - TAM.y) * DV, x * DV);

export type NaoGeo = {nao: THREE.BufferGeometry; than: THREE.BufferGeometry};

let cache: NaoGeo | null = null;
let loading: Promise<NaoGeo> | null = null;
const nap = () =>
  (loading ??= new Promise<NaoGeo>((resolve, reject) =>
    new GLTFLoader().load(
      staticFile('mo-hinh/co-mach-nao-day-du.glb'),
      (gltf) => {
        gltf.scene.updateMatrixWorld(true);
        const lay = (ten: string) => {
          const m = gltf.scene.getObjectByName(ten) as THREE.Mesh;
          const src = m.geometry.getAttribute('position');
          const v = new THREE.Vector3();
          const p = new Float32Array(src.count * 3);
          for (let i = 0; i < src.count; i++) {
            v.fromBufferAttribute(src, i).applyMatrix4(m.matrixWorld);
            doi(v.x, v.y, v.z).toArray(p, i * 3);
          }
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(p, 3));
          const idx = m.geometry.getIndex();
          if (idx) g.setIndex(Array.from(idx.array as ArrayLike<number>));
          g.computeVertexNormals();
          return g;
        };
        resolve((cache = {nao: lay('nao-phai'), than: lay('than-nao')}));
      },
      undefined,
      reject,
    ),
  ));

let giu: number | null = null;

/** null cho tới khi nạp xong; khung hình bị giữ lại tới khi R3F dựng xong khung có não (XongNap) */
export const useNaoThat = () => {
  const [geo, setGeo] = useState(cache);
  useState(() => {
    if (!cache && giu === null) giu = delayRender('Nạp mô hình não .glb', {timeoutInMilliseconds: 180000});
    return 0;
  });
  useEffect(() => {
    nap().then(setGeo);
  }, []);
  return geo;
};

/** Đặt bên trong ThreeCanvas: vẽ lại một khung khi đã có hình rồi mới thả khung */
export const XongNap = ({co}: {co: boolean}) => {
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    if (!co || giu === null) return;
    advance(performance.now() / 1000);
    const h = giu;
    giu = null;
    requestAnimationFrame(() => continueRender(h));
  }, [advance, co]);
  return null;
};

const C = (data as {centers: Record<string, number[][]>}).centers;
/** bỏ điểm lặp và đoạn đi lố rồi nội suy đường cong đều */
const duong = (...keys: string[]) => {
  const out: THREE.Vector3[] = [];
  for (const k of keys)
    for (const a of C[k]) {
      const v = doi(a[0], a[1], a[2]);
      if (out.length && out[out.length - 1].distanceTo(v) < 0.03 * DV) continue;
      for (let j = 0; j < out.length - 2; j++)
        if (out[j].distanceTo(v) < 0.12 * DV) {
          out.length = j + 1;
          break;
        }
      out.push(v);
    }
  return new THREE.CatmullRomCurve3(out, false, 'centripetal');
};
export const DOT_SONG_P = duong('dsPhai');
export const DOT_SONG_T = duong('dsTrai');
export const THAN_NEN = duong('nen');
export const NHANH_SAU = duong('FJ1675', 'FJ1687');
