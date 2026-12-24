/* Máy quay của V041: mỗi thế giới 3D có đường quay Hermite riêng theo mốc lời đọc; chuyển thế giới là cắt cảnh (có lớp lóe che chỗ nối).
   Các đoạn do từng thế giới khai báo (gioi-*.tsx) vì mốc phụ thuộc vị trí vật trong thế giới. */
import * as THREE from 'three';
import {taoMayQuayDoan} from '../../src/common/giai-phau';
import {doanMach} from './gioi-mach';
import {doanKhac} from './gioi-khac';

const doan = [...doanMach(), ...doanKhac()].sort((a, b) => a.from - b.from);
const mq = taoMayQuayDoan(doan, 34, 0.26);
export const cameraAt = mq.cameraAt;
export const distAt = mq.distAt;
export const project = (t: number, p: THREE.Vector3) => mq.project(t, p);
export const datMayQuay = (cam: THREE.PerspectiveCamera, t: number) => mq.dat(cam, t, 0.05, 1500);
