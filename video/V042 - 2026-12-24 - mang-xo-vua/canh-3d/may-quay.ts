/* Máy quay của V042: mỗi thế giới 3D có đường quay Hermite riêng theo mốc lời đọc; chuyển cảnh là cắt (có lớp lóe che chỗ nối). */
import * as THREE from 'three';
import {taoMayQuayDoan} from '../../src/common/giai-phau';
import {doanMach} from './gioi-mach';
import {doanXet} from './gioi-xet';

const doan = [...doanMach(), ...doanXet()].sort((a, b) => a.from - b.from);
const mq = taoMayQuayDoan(doan, 34, 0.26);
export const cameraAt = mq.cameraAt;
export const distAt = mq.distAt;
export const project = (t: number, p: THREE.Vector3) => mq.project(t, p);
export const datMayQuay = (cam: THREE.PerspectiveCamera, t: number) => mq.dat(cam, t, 0.05, 1500);
