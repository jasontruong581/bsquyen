/* Nạp mô hình thật BodyParts3D (CC BY 4.0, ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt) từ hai file cùng hệ toạ độ (cm, Y lên, +Z ra trước, +X sang trái của người):
   - cot-song-day-du.glb: da, đốt sống, đĩa đệm, hàm dưới (từ V018);
   - co-mach-nao-day-du.glb: xương sọ, đại não, thân não, động mạch đốt sống, động mạch thân nền và các nhánh sau (làm bằng chuyen-doi-co-mach-nao.mjs).
   Chỉ nạp một lần; khung hình bị giữ (delayRender) tới khi nạp xong và R3F đã dựng khung đầu, nên không bao giờ ra khung trống. */
import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

export type Geos = Record<string, THREE.BufferGeometry>;
export type Models = {spine: Geos; anat: Geos};

/** Gộp ma trận nút vào đỉnh để mọi hình nằm sẵn trong toạ độ thế giới (đơn vị cm) */
const bake = (gltf: {scene: THREE.Object3D}): Geos => {
  gltf.scene.updateMatrixWorld(true);
  const out: Geos = {};
  const v = new THREE.Vector3();
  gltf.scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const src = m.geometry;
    const pos = src.getAttribute('position');
    const nor = src.getAttribute('normal');
    const nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
    const p = new Float32Array(pos.count * 3);
    const n = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
      p.set([v.x, v.y, v.z], i * 3);
      v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
      n.set([v.x, v.y, v.z], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
    const idx = src.getIndex();
    if (idx) g.setIndex(Array.from(idx.array as ArrayLike<number>));
    out[o.name] = g;
  });
  return out;
};

const loadOne = (url: string) => new Promise<Geos>((resolve, reject) => new GLTFLoader().load(staticFile(url), (g) => resolve(bake(g)), undefined, reject));

let cache: Models | null = null;
let loading: Promise<Models> | null = null;
const load = () => (loading ??= Promise.all([loadOne('mo-hinh/cot-song-day-du.glb'), loadOne('mo-hinh/co-mach-nao-day-du.glb')]).then(([spine, anat]) => (cache = {spine, anat})));

let pending: number | null = null;

/** Trả null cho tới khi nạp xong; trong lúc đó khung hình bị giữ lại */
export const useModels = (): Models | null => {
  const [models, setModels] = useState<Models | null>(cache);
  useState(() => {
    if (!cache && pending === null) pending = delayRender('Nạp mô hình cổ, sọ, não, động mạch .glb', {timeoutInMilliseconds: 180000});
    return 0;
  });
  useEffect(() => {
    let alive = true;
    load().then((m) => {
      if (alive) setModels(m);
    });
    return () => {
      alive = false;
    };
  }, []);
  return models;
};

export const useReleaseOnFirstFrame = (ready: boolean) => {
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    if (!ready || pending === null) return;
    advance(performance.now() / 1000);
    const h = pending;
    pending = null;
    requestAnimationFrame(() => continueRender(h));
  }, [advance, ready]);
};
