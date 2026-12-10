/* Nạp mô hình mắt BodyParts3D (public/mo-hinh/mat-day-du.glb, CC BY 4.0, ghi công ở NGUON.md và GHI-CONG.txt) một lần, dùng chung cho mọi khung hình.
   Chờ nạp xong bằng delayRender/continueRender nên khung nào cũng đủ hình. Mỗi bộ phận được đổi sang toạ độ thế giới (cm, gốc ở tâm nhãn cầu, hướng nhìn +y)
   để có thể "kéo dài nhãn cầu" bằng cách dịch các đỉnh ở nửa sau (cận thị) mà không phải nạp lại. */
import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

export type PartName = 'cung-mac' | 'giac-mac' | 'mong-mat' | 'thuy-tinh-the' | 'dich-kinh' | 'vong-mac' | 'day-thi-giac';
export type Part = {name: PartName; geometry: THREE.BufferGeometry; rest: Float32Array; restNormal: Float32Array};

let cache: Part[] | null = null;
let loading: Promise<Part[]> | null = null;

const loadParts = (): Promise<Part[]> => {
  if (!loading) {
    loading = new Promise<Part[]>((resolve, reject) => {
      new GLTFLoader().load(
        staticFile('mo-hinh/mat-day-du.glb'),
        (gltf) => {
          gltf.scene.updateMatrixWorld(true);
          const out: Part[] = [];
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
            g.setAttribute('position', new THREE.BufferAttribute(p.slice(), 3));
            g.setAttribute('normal', new THREE.BufferAttribute(n.slice(), 3));
            const idx = src.getIndex();
            if (idx) g.setIndex(Array.from(idx.array as ArrayLike<number>));
            out.push({name: o.name as PartName, geometry: g, rest: p, restNormal: n});
          });
          cache = out;
          resolve(out);
        },
        undefined,
        reject,
      );
    });
  }
  return loading;
};

/* Giữ khung hình tới khi nạp xong .glb và R3F đã dựng được khung đầu có mô hình (nhả ở useReleaseOnFirstFrame) */
let pending: number | null = null;

/** Trả null cho tới khi nạp xong; trong lúc đó khung hình bị giữ lại (delayRender), không bao giờ render ra khung trống */
export const useParts = (): Part[] | null => {
  const [parts, setParts] = useState<Part[] | null>(cache);
  useState(() => {
    if (!cache && pending === null) pending = delayRender('Nạp mô hình mắt .glb', {timeoutInMilliseconds: 120000});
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

/* ---------- kéo dài nhãn cầu (cận thị) ---------- */
/** Mức "dính vào phần sau": 0 ở nửa trước (tới mặt sau thủy tinh thể), 1 ở cực sau; dùng chung cho mọi bộ phận nên các lớp luôn khít nhau */
export const Y_FRONT = 0.4;
export const Y_BACK = -1.15;
export const posteriorW = (y: number) => {
  const p = Math.max(0, Math.min(1, (Y_FRONT - y) / (Y_FRONT - Y_BACK)));
  return p * p * (3 - 2 * p);
};
/** Điểm (x, y) của một điểm trên mô hình gốc sau khi kéo dài e cm: dịch xuống theo w, thu hẹp nhẹ bề ngang */
export const elongate = (x: number, y: number, z: number, e: number): [number, number, number] => {
  const w = posteriorW(y);
  const s = 1 - 0.1 * (e / 0.55) * Math.sin(Math.PI * Math.min(1, w * 1.0)) * 0.6;
  return [x * s, y - e * w, z * s];
};

const AX = {x: -0.065, z: 0.023, rIn: 0.15, rOut: 0.656};
export const applyElongation = (parts: Part[], e: number, pupilR: number) => {
  for (const p of parts) {
    const pos = p.geometry.getAttribute('position') as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    const r = p.rest;
    if (p.name === 'day-thi-giac') {
      // dây thần kinh đi theo cực sau: dịch nguyên khối
      for (let i = 0; i < r.length; i += 3) {
        a[i] = r[i];
        a[i + 1] = r[i + 1] - e;
        a[i + 2] = r[i + 2];
      }
    } else if (p.name === 'mong-mat') {
      // đồng tử to/nhỏ: kéo giãn vòng mống mắt theo bán kính quanh trục quang học
      const k = (AX.rOut - pupilR) / (AX.rOut - AX.rIn);
      for (let i = 0; i < r.length; i += 3) {
        const dx = r[i] - AX.x;
        const dz = r[i + 2] - AX.z;
        const rr = Math.hypot(dx, dz) || 1e-6;
        const r2 = AX.rOut - (AX.rOut - rr) * k;
        a[i] = AX.x + (dx / rr) * r2;
        a[i + 1] = r[i + 1];
        a[i + 2] = AX.z + (dz / rr) * r2;
      }
    } else {
      for (let i = 0; i < r.length; i += 3) {
        const q = elongate(r[i], r[i + 1], r[i + 2], e);
        a[i] = q[0];
        a[i + 1] = q[1];
        a[i + 2] = q[2];
      }
    }
    pos.needsUpdate = true;
  }
};

