/* Cảnh 3D cho video dài 16:9 (@remotion/three + R3F + three 0.170). Ba phần nhỏ, dùng chung được:
   - CanhBaChieu: khung ThreeCanvas 1920x1080 nền trong suốt (đặt trên nền 2D của chương), máy quay phối cảnh, ánh sáng môi trường mềm.
   - useMoHinhGlb(tep): nạp một .glb trong public/ (ví dụ mô hình BodyParts3D đã chuyển), trả về hình học từng nút (đã áp ma trận nút);
     khung hình bị giữ (delayRender) tới khi nạp xong và khung 3D đầu đã dựng, nên không ra khung trống.
   - MoiTruongMem: ánh sáng môi trường RoomEnvironment (phản chiếu mềm cho vật liệu bóng).
   Quy tắc: entry nào dựng 3D phải import '../src/common/mau-three' ĐẦU TIÊN; dựng với --gl=angle. Mọi thứ là hàm thuần của t (giây) để khung nào dựng riêng cũng đúng. */
import {useEffect, useMemo, useState, type ReactNode} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

export type HinhHocGlb = Record<string, THREE.BufferGeometry>;

const cache = new Map<string, HinhHocGlb>();
const dangNap = new Map<string, Promise<HinhHocGlb>>();
const dangGiu = new Map<string, number>();

const napGlb = (tep: string): Promise<HinhHocGlb> => {
  const co = dangNap.get(tep);
  if (co) return co;
  const p = new Promise<HinhHocGlb>((resolve, reject) => {
    new GLTFLoader().load(
      staticFile(tep),
      (gltf) => {
        gltf.scene.updateMatrixWorld(true);
        const out: HinhHocGlb = {};
        gltf.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (!m.isMesh) return;
          // bỏ lượng tử hoá: chép ra Float32 theo toạ độ thế giới (áp ma trận nút) để vật liệu tự viết (ShaderMaterial) đọc đúng
          const g = m.geometry;
          const pos = g.getAttribute('position');
          const nor = g.getAttribute('normal');
          const nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
          const ra = new THREE.BufferGeometry();
          const p32 = new Float32Array(pos.count * 3);
          const n32 = new Float32Array(pos.count * 3);
          const v = new THREE.Vector3();
          for (let i = 0; i < pos.count; i++) {
            v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
            p32.set([v.x, v.y, v.z], i * 3);
            if (nor) {
              v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
              n32.set([v.x, v.y, v.z], i * 3);
            }
          }
          ra.setAttribute('position', new THREE.BufferAttribute(p32, 3));
          if (nor) ra.setAttribute('normal', new THREE.BufferAttribute(n32, 3));
          else ra.computeVertexNormals();
          const idx = g.getIndex();
          if (idx) ra.setIndex(Array.from(idx.array as ArrayLike<number>));
          ra.computeBoundingSphere();
          out[o.name] = ra;
        });
        cache.set(tep, out);
        resolve(out);
      },
      undefined,
      reject,
    );
  });
  dangNap.set(tep, p);
  return p;
};

/** Hình học từng nút của tệp .glb trong public/ (vd 'mo-hinh/gan-day-du.glb'); null tới khi nạp xong (khung hình được giữ trong lúc đó) */
export const useMoHinhGlb = (tep: string): HinhHocGlb | null => {
  const [hh, setHh] = useState<HinhHocGlb | null>(cache.get(tep) ?? null);
  useState(() => {
    if (!cache.has(tep) && !dangGiu.has(tep)) dangGiu.set(tep, delayRender(`Nạp mô hình ${tep}`, {timeoutInMilliseconds: 120000}));
    return 0;
  });
  useEffect(() => {
    let song = true;
    napGlb(tep).then((x) => {
      if (song) setHh(x);
    });
    return () => {
      song = false;
    };
  }, [tep]);
  return hh;
};

/** Đặt trong cây R3F khi mô hình đã có: dựng một khung rồi mới thả các delayRender đang giữ */
export const ThaKhiDaDung = () => {
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    if (dangGiu.size === 0) return;
    advance(performance.now() / 1000);
    const ds = [...dangGiu.values()];
    dangGiu.clear();
    requestAnimationFrame(() => ds.forEach((h) => continueRender(h)));
  }, [advance]);
  return null;
};

/** Ánh sáng môi trường mềm (phòng trắng) cho vật liệu bóng; `doSang` 0..1 */
export const MoiTruongMem = ({doSang = 0.55}: {doSang?: number}) => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => {
    scene.environment = env;
    scene.environmentIntensity = doSang;
    return () => {
      scene.environment = null;
    };
  }, [scene, env, doSang]);
  return null;
};

/** Máy quay theo t: đặt vị trí, điểm nhìn, góc nhìn dọc (độ). Gọi trong cây R3F. */
export const MayQuay = ({mat, nhin, fov = 30}: {mat: [number, number, number]; nhin: [number, number, number]; fov?: number}) => {
  const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
  camera.position.set(...mat);
  camera.fov = fov;
  camera.near = 0.1;
  camera.far = 2000;
  camera.updateProjectionMatrix();
  camera.lookAt(...nhin);
  camera.updateMatrixWorld();
  return null;
};

/** Khung 3D 1920x1080 nền trong suốt; con là cây R3F. Bật quản lý màu của three trong khung này (màu hex hiểu là sRGB) như các video 3D đã duyệt. */
export const CanhBaChieu = ({children, rong = 1920, cao = 1080}: {children: ReactNode; rong?: number; cao?: number}) => {
  THREE.ColorManagement.enabled = true;
  return (
    <ThreeCanvas width={rong} height={cao} flat dpr={1} camera={{fov: 30, near: 0.1, far: 2000, position: [0, 0, 60]}} gl={{antialias: true, alpha: true}} style={{position: 'absolute', left: 0, top: 0}}>
      {children}
    </ThreeCanvas>
  );
};
