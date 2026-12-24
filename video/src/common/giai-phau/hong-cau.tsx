/* Thành phần React của hồng cầu chảy: một InstancedMesh cập nhật ma trận mỗi khung. Phần tính toán thuần ở dong-mau.ts.

   Phỏng theo cách dùng InstancedMesh trong styles/amerra-medical-3d/demo/index.html và styles/cellular-bio-3d/demo/index.html
   của doorlessai/explainer-video
   Copyright (c) 2026 Crazy Mei (@CrazyKaomei / github.com/kaomei)
   MIT License: được dùng, sửa, phân phối miễn giữ dòng bản quyền này và thông báo giấy phép
   (toàn văn: https://opensource.org/license/mit). Phần phần mềm này được cung cấp "nguyên trạng", không kèm bảo đảm nào. */
import {useLayoutEffect, useMemo, useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {capNhatHongCau, taoHinhHongCau, vatLieuHongCau, type DongMau} from './dong-mau';

export const HongCauChay = ({dong, t, mau, vatLieu}: {dong: DongMau; t: number; mau?: string; vatLieu?: THREE.Material}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const tRef = useRef(t);
  tRef.current = t;
  const geo = useMemo(() => taoHinhHongCau(dong.banKinhTe), [dong.banKinhTe]);
  const mat = useMemo(() => vatLieu ?? vatLieuHongCau(), [vatLieu]);
  const apply = () => {
    if (ref.current) capNhatHongCau(ref.current, dong, tRef.current, mau);
  };
  // lớp trước khi R3F vẽ: cả khi vẽ theo cam kết (commit) lẫn khi vẽ theo vòng lặp
  useLayoutEffect(apply);
  useFrame(apply);
  return <instancedMesh ref={ref} args={[geo, mat, dong.te.length]} frustumCulled={false} />;
};
