/* 3D cảnh 2 của V074: quả tim nhìn từ phía trước với động mạch vành; một nhánh bị cục máu bịt, vùng cơ tim phía dưới sẫm dần.
   Máy chỉ đẩy nhẹ, không xoay. Mọi thứ là hàm thuần của t. Hình minh hoạ. */
import {ThreeCanvas} from '@remotion/three';
import {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {nhieu3} from '../../src/common/giai-phau';
import {Cat, Hien, MAU, The} from '../../src/common/khuon-lai';
import {ChamNhan, DuongNhan} from '../../src/common/khuon-lai-dong';
import {FONT, NAVY} from '../../src/common/overlays';
import {Chip} from './chung';
import {C, CE, S, W} from './moc';
import {matTruoc, taoVoTim} from './tim-luoi';

const sm = (a: number, b: number, t: number) => {
  const k = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const duong = (p: [number, number][]) => new THREE.CatmullRomCurve3(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(40).map((v) => matTruoc(v.x, v.y)));
const NHANH: [[number, number][], number][] = [
  [[[0.15, 1.2], [0.3, 0.2], [0.55, -0.9], [0.9, -1.9], [1.05, -2.8]], 0.15],
  [[[0.55, -0.9], [1.35, -1.25], [2.0, -1.9]], 0.085],
  [[[0.3, 0.2], [1.3, 0.1], [2.2, -0.4], [2.6, -1.0]], 0.1],
  [[[-0.35, 1.1], [-1.2, 0.5], [-1.9, -0.35], [-1.95, -1.35]], 0.14],
  [[[-1.2, 0.5], [-1.0, -0.6], [-0.55, -1.7]], 0.08],
  [[[0.9, -1.9], [0.35, -2.35]], 0.07],
];
const TAC: [number, number] = [0.5, -0.65];

const Tim = ({t, tac}: {t: number; tac: number}) => {
  const {geo, goc, mach} = useMemo(() => {
    const geo = taoVoTim();
    const p = geo.getAttribute('position');
    const col = new Float32Array(p.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const van = nhieu3(p.getX(i) * 2.2 + p.getY(i) * 1.1, p.getY(i) * 5.5 - p.getX(i) * 3, p.getZ(i) * 3);
      c.set('#b23c47').multiplyScalar(1 + 0.28 * van).toArray(col, i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return {geo, goc: col.slice(), mach: NHANH.map(([d, r]) => new THREE.TubeGeometry(duong(d), 60, r, 14, false))};
  }, []);
  // vùng cơ tim sau chỗ tắc sẫm dần
  useLayoutEffect(() => {
    const p = geo.getAttribute('position');
    const col = geo.getAttribute('color') as THREE.BufferAttribute;
    const toi = new THREE.Color('#38204a');
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const d = Math.hypot((p.getX(i) - 1.05) / 1.25, (p.getY(i) + 2.0) / 1.45);
      const k = p.getZ(i) > 0 ? Math.max(0, Math.min(1, (1.2 - d) / 0.55)) * tac : 0;
      c.fromArray(goc, i * 3).lerp(toi, k).toArray(col.array, i * 3);
    }
    col.needsUpdate = true;
  }, [geo, goc, tac]);
  const nhip = 1 + 0.018 * Math.max(0, Math.sin(t * 7.5)) ** 6;
  const cuc = matTruoc(TAC[0], TAC[1], 0.14);
  return (
    <group scale={nhip}>
      {[[-1.9, 1.6, -2.3, 4.0, '#44619f'], [-0.2, 1.4, 0.6, 3.9, '#c2323c'], [0.6, 1.3, 2.6, 2.9, '#4f79b8']].map(([x0, y0, x1, y1, m]) => (
        <mesh key={String(m)} geometry={new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x0 as number, y0 as number, -0.7), new THREE.Vector3(((x0 as number) + (x1 as number)) / 2, (y1 as number) - 0.3, -0.8), new THREE.Vector3(x1 as number, y1 as number, -0.9)]), 30, 0.45, 24, false)}>
          <meshPhysicalMaterial color={m as string} roughness={0.45} clearcoat={0.4} />
        </mesh>
      ))}
      <mesh geometry={geo}>
        <meshPhysicalMaterial vertexColors roughness={0.48} clearcoat={0.45} clearcoatRoughness={0.3} />
      </mesh>
      {mach.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshPhysicalMaterial color="#e05a55" roughness={0.35} clearcoat={0.6} />
        </mesh>
      ))}
      <mesh position={cuc} scale={0.3 * tac}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#2a0308" roughness={0.7} flatShading />
      </mesh>
    </group>
  );
};

const Nhan = ({t, tu, den, text, hop, neo}: {t: number; tu: number; den: number; text: string; hop: {x: number; y: number}; neo: {x: number; y: number}}) =>
  t < tu || t > den ? null : (
    <>
      <DuongNhan t={t} tu={tu} den={den} x1={neo.x} y1={neo.y} x2={hop.x} y2={hop.y} />
      <ChamNhan t={t} tu={tu} den={den} x={neo.x} y={neo.y} />
      <Hien t={t} tu={tu + 0.1} den={den} dy={10} style={{position: 'absolute', left: hop.x, top: hop.y, width: 0, height: 0}}>
        <div style={{position: 'absolute', transform: 'translate(-50%, -50%)', background: 'rgba(255,255,255,0.96)', color: NAVY, fontFamily: FONT, fontWeight: 800, fontSize: 46, padding: '12px 28px', borderRadius: 24, whiteSpace: 'nowrap'}}>{text}</div>
      </Hien>
    </>
  );

/** 1 đơn vị ở mặt z=0 = 135 px; gốc toạ độ ở giữa khung (R3F tự cho máy nhìn về gốc) */
const chieu = (x: number, y: number, z: number) => {
  const xa = 31.4 / 1.5;
  const k = 150 * (xa / (xa - z));
  return {x: 540 + k * x, y: 960 - k * y};
};

export const Canh3D = ({t}: {t: number}) => {
  const tacT = W(2, 'tắc') - 0.2;
  const tac = sm(tacT, tacT + 1.6, t);
  const dn = chieu(0.3, 0.2, 1.3);
  const cuc = chieu(TAC[0], TAC[1], 1.45);
  const vung = chieu(1.2, -2.25, 1.0);
  return (
    <Cat t={t} tu={C(2)} den={CE(2)}>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, #6a1a2c 0%, #3a0c18 45%, #16040a 100%)'}}>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.5, far: 200, position: [0, -0.6, 31.4 / 1.5]}} gl={{antialias: true, alpha: true}}>
          <ambientLight intensity={0.55} />
          <directionalLight position={[-9, 8, 9]} intensity={2.1} color="#fff1e6" />
          <directionalLight position={[8, -3, 6]} intensity={0.6} color="#ffb0a0" />
          <directionalLight position={[6, 6, -8]} intensity={1.4} color="#ffd0d8" />
          <Tim t={t} tac={tac} />
        </ThreeCanvas>
        <Chip t={t} tu={S(2) - 0.05} den={CE(2)} text="NHỒI MÁU CƠ TIM" />
        <Nhan t={t} tu={W(2, 'mạch')} den={tacT + 0.3} text="Động mạch vành" hop={{x: 300, y: 450}} neo={dn} />
        <Nhan t={t} tu={tacT + 0.5} den={CE(2) - 0.1} text="Mạch bị tắc" hop={{x: 240, y: 640}} neo={cuc} />
        <Nhan t={t} tu={W(2, 'Phần')} den={CE(2) - 0.1} text="Cơ tim thiếu máu" hop={{x: 730, y: 1390}} neo={vung} />
        <Hien t={t} tu={W(2, 'Đến') - 0.1} den={CE(2)} style={{position: 'absolute', left: 60, width: 860, top: 1470}}>
          <The sang style={{padding: '18px 24px', textAlign: 'center', background: 'rgba(26,5,10,0.94)', border: `3px solid ${MAU.vang}`}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 48, color: '#fff'}}>ĐẾN SỚM, CỨU SỚM</div>
          </The>
        </Hien>
        <div style={{position: 'absolute', top: 220, left: 40, background: 'rgba(0,0,0,0.62)', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 30, padding: '6px 18px', borderRadius: 999}}>Hình minh họa</div>
      </div>
    </Cat>
  );
};
