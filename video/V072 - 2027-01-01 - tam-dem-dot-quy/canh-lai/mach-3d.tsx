/* 3D cảnh 3 của V072: mạch máu bổ dọc co lại khi gặp nước lạnh đột ngột, máu chảy nhanh hơn, đồng hồ huyết áp đi lên
   (không ghi con số). Máy đứng yên. Mọi thứ là hàm thuần của t. Hình minh hoạ. */
import {ThreeCanvas} from '@remotion/three';
import {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {taoHinhHongCau, taoNgauNhien} from '../../src/common/giai-phau';
import {Cat, Hien, MAU, The} from '../../src/common/khuon-lai';
import {FONT} from '../../src/common/overlays';
import {Chip} from './chung';
import {C, CE, S, W} from './moc';

const sm = (a: number, b: number, t: number) => {
  const k = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const DAI = 26;
/** bán kính lòng mạch tại hoành độ x khi co mức k (0..1) */
const ban = (x: number, k: number) => 2.3 - 1.0 * k * Math.exp(-((x / 3.2) ** 2));

const Thanh = ({k, them, mau, ro}: {k: number; them: number; mau: string; ro: number}) => {
  const g = useMemo(() => new THREE.CylinderGeometry(1, 1, DAI, 64, 80, true, Math.PI / 2, Math.PI), []);
  const goc = useMemo(() => (g.getAttribute('position').array as Float32Array).slice(), [g]);
  useLayoutEffect(() => {
    const p = g.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const y = goc[i * 3 + 1];
      // thành mạch nhăn nhẹ theo vòng cơ trơn khi co
      const r = ban(y, k) + them + 0.05 * k * Math.sin(y * 9) * Math.exp(-((y / 3.2) ** 2));
      p.setXYZ(i, goc[i * 3] * r, y, goc[i * 3 + 2] * r);
    }
    p.needsUpdate = true;
    g.computeVertexNormals();
  }, [g, goc, k, them]);
  return (
    <mesh geometry={g} rotation={[0, 0, -Math.PI / 2]}>
      <meshPhysicalMaterial color={mau} roughness={ro} clearcoat={0.4} side={THREE.DoubleSide} />
    </mesh>
  );
};

/** mép cắt trên và dưới: dải thành mạch có độ dày */
const Mep = ({k}: {k: number}) => (
  <>
    {[1, -1].map((dau) => {
      const s = new THREE.Shape();
      for (let i = 0; i <= 80; i++) {
        const x = -DAI / 2 + (DAI * i) / 80;
        const y = dau * ban(x, k);
        if (i === 0) s.moveTo(x, y);
        else s.lineTo(x, y);
      }
      for (let i = 80; i >= 0; i--) {
        const x = -DAI / 2 + (DAI * i) / 80;
        s.lineTo(x, dau * (ban(x, k) + 0.7 + 0.35 * k * Math.exp(-((x / 3.2) ** 2))));
      }
      return (
        <mesh key={dau}>
          <shapeGeometry args={[s]} />
          <meshStandardMaterial color="#d9707a" roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      );
    })}
  </>
);

const Mau = ({t, k, quang}: {t: number; k: number; quang: number}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => taoHinhHongCau(1, 16, 24), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({color: '#d8343f', roughness: 0.45, emissive: new THREE.Color('#3a0509'), emissiveIntensity: 0.6}), []);
  const hat = useMemo(() => {
    const r = taoNgauNhien('v072-mau');
    return Array.from({length: 180}, () => ({x: r() * DAI, y: r() * 2 - 1, z: -r(), q: r() * 6.28, s: 0.3 + 0.08 * r()}));
  }, []);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    hat.forEach((h, i) => {
      const x = ((h.x + quang) % DAI) - DAI / 2;
      const r = ban(x, k) - 0.3;
      o.position.set(x, h.y * r, h.z * r * 0.7);
      o.rotation.set(0.9 + Math.sin(h.q + t) * 0.5, Math.cos(h.q) * 0.6, h.q + t * 0.8);
      o.scale.setScalar(h.s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, hat.length]} frustumCulled={false} />;
};

/* đồng hồ huyết áp: kim đi lên theo mức co mạch, không ghi con số */
const DongHo = ({k}: {k: number}) => {
  const goc = -110 + 190 * k;
  const cung = (a: number, b: number, mau: string) => {
    const d = (g: number) => `${150 + 112 * Math.sin((g * Math.PI) / 180)} ${150 - 112 * Math.cos((g * Math.PI) / 180)}`;
    return <path d={`M ${d(a)} A 112 112 0 0 1 ${d(b)}`} fill="none" stroke={mau} strokeWidth={24} />;
  };
  return (
    <svg width={340} height={340} viewBox="0 0 300 300" style={{position: 'absolute', left: 560, top: 1290}}>
      <circle cx={150} cy={150} r={142} fill="rgba(26,5,10,0.94)" stroke="#fff" strokeWidth={6} />
      {cung(-120, -20, '#4fae7a')}
      {cung(-20, 50, MAU.vang)}
      {cung(50, 120, '#e0454f')}
      <line x1={150} y1={150} x2={150} y2={52} stroke="#fff" strokeWidth={10} strokeLinecap="round" transform={`rotate(${goc} 150 150)`} />
      <circle cx={150} cy={150} r={16} fill="#fff" />
      <text x={150} y={232} textAnchor="middle" fill="#fff" fontFamily={FONT} fontWeight={800} fontSize={30}>HUYẾT ÁP</text>
    </svg>
  );
};

export const Canh3D = ({t}: {t: number}) => {
  const lanh = W(3, 'lạnh');
  const tim = W(3, 'tim');
  const ap = W(3, 'huyết');
  const nguoi = W(3, 'Người') - 0.1;
  const k = sm(lanh, ap + 0.8, t);
  // quãng máu đã trôi: tốc độ tăng dần từ lúc tim đập nhanh
  const quang = 1.6 * t + 2.2 * Math.max(0, t - tim);
  return (
    <Cat t={t} tu={C(3)} den={CE(3)}>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, #6a1a2c 0%, #3a0c18 45%, #16040a 100%)'}}>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.5, far: 200, position: [0, 0, 31.4]}} gl={{antialias: true, alpha: true}}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[-6, 9, 12]} intensity={2} color="#fff1e6" />
          <directionalLight position={[8, -6, 6]} intensity={0.7} color="#ffb0a0" />
          <group rotation={[0, 0, 0.98]} scale={1.08}>
            <Thanh k={k} them={0} mau="#8e2432" ro={0.45} />
            <Thanh k={k} them={0.7} mau="#b4414e" ro={0.6} />
            <Mep k={k} />
            <Mau t={t} k={k} quang={quang} />
          </group>
        </ThreeCanvas>
        <DongHo k={k} />
        <Chip t={t} tu={S(3) - 0.05} den={CE(3)} text="NƯỚC RẤT LẠNH ĐỘT NGỘT" />
        <Hien t={t} tu={tim - 0.1} den={nguoi} style={{position: 'absolute', left: 60, width: 420, top: 960}}>
          <The sang style={{padding: '16px 0', textAlign: 'center', background: 'rgba(26,5,10,0.94)'}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 42, color: '#fff'}}>TIM ĐẬP NHANH</div>
          </The>
        </Hien>
        <Hien t={t} tu={ap - 0.1} den={nguoi} style={{position: 'absolute', left: 500, width: 420, top: 960}}>
          <The sang style={{padding: '16px 0', textAlign: 'center', background: 'rgba(26,5,10,0.94)', border: `3px solid ${MAU.vang}`}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 42, color: '#fff'}}>HUYẾT ÁP TĂNG ↑</div>
          </The>
        </Hien>
        <Hien t={t} tu={nguoi} den={CE(3)} style={{position: 'absolute', left: 60, width: 860, top: 940}}>
          <The sang style={{padding: '18px 24px', textAlign: 'center', background: 'rgba(26,5,10,0.94)', border: `3px solid ${MAU.vang}`}}>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: '#fff'}}>CÓ BỆNH TIM, HUYẾT ÁP CAO:</div>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 38, color: '#fff'}}>càng nên tránh sốc lạnh</div>
          </The>
        </Hien>
        <div style={{position: 'absolute', top: 220, left: 40, background: 'rgba(0,0,0,0.62)', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 30, padding: '6px 18px', borderRadius: 999}}>Hình minh họa</div>
      </div>
    </Cat>
  );
};
