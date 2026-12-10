/* Nạp mô hình thật BodyParts3D (public/mo-hinh/than-day-du.glb, CC BY 4.0, ghi công ở NGUON.md và GHI-CONG.txt): thận, niệu quản, bàng quang, động mạch và tĩnh mạch.
   Chỉ nạp một lần; khung hình bị giữ (delayRender) tới khi nạp xong và R3F đã dựng khung đầu, nên không bao giờ ra khung trống. */
import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

export type PartName =
  | 'than-phai'
  | 'than-trai'
  | 'nieu-quan-phai'
  | 'nieu-quan-trai'
  | 'bang-quang'
  | 'dong-mach-chu'
  | 'dm-than-phai'
  | 'dm-than-trai'
  | 'tm-chu-duoi'
  | 'tm-than-phai'
  | 'tm-than-trai';
export type Parts = Record<PartName, THREE.BufferGeometry>;

let cache: Parts | null = null;
let loading: Promise<Parts> | null = null;

const loadParts = (): Promise<Parts> => {
  if (!loading) {
    loading = new Promise<Parts>((resolve, reject) => {
      new GLTFLoader().load(
        staticFile('mo-hinh/than-day-du.glb'),
        (gltf) => {
          gltf.scene.updateMatrixWorld(true);
          const out: Partial<Parts> = {};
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
            out[o.name as PartName] = g;
          });
          cache = out as Parts;
          resolve(cache);
        },
        undefined,
        reject,
      );
    });
  }
  return loading;
};

let pending: number | null = null;

/** Trả null cho tới khi nạp xong; trong lúc đó khung hình bị giữ lại */
export const useParts = (): Parts | null => {
  const [parts, setParts] = useState<Parts | null>(cache);
  useState(() => {
    if (!cache && pending === null) pending = delayRender('Nạp mô hình thận .glb', {timeoutInMilliseconds: 120000});
    return 0;
  });
  useEffect(() => {
    let alive = true;
    loadParts().then((p) => {
      if (alive) setParts(p);
    });
    return () => {
      alive = false;
    };
  }, []);
  return parts;
};

export const useReleaseOnFirstFrame = () => {
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    if (pending === null) return;
    advance(performance.now() / 1000);
    const h = pending;
    pending = null;
    requestAnimationFrame(() => continueRender(h));
  }, [advance]);
};
