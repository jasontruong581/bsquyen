/* Cảnh 3D của V018 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: Bản 1 thanh xương dài, Bản 2 24 đốt, Bản 3 đĩa đệm, Bản 4 xương cùng/cụt, Bản 5 đường cong chữ S, Bản 6 dây chằng + cơ, Bản 7 ống sống, tủy, 31 cặp thần kinh. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Extras, Spine, makeMats, setBoneLook, setOpacity, useParts, useReleaseOnFirstFrame, type ElemLook} from './mo-hinh';
import {ELEMS, VERT_ELEMS, poseAll, type Elem} from './tu-the';
import {Abs, DiscCut, Ligaments, Nerves, Plinth, Rod, SpinalCord} from './ve-code';
import {DISC_H} from './tu-the';

const DISC_L3L4 = ELEMS.findIndex((e) => e.key === 'L3L4');
import {cameraAt, configureCamera} from './may-quay';
import {T, S, E, clamp01, sm, smooth, win} from './moc';
import {TT, bendAt, boneOpacityAt, closeAt, kappaAt, ribsAt, skinAt, slumpAt, tintAt, twistAt} from './trang-thai';

const glowAt = (e: Elem, t: number): {g: number; c: string} => {
  const pulse = 0.65 + 0.35 * Math.sin(t * 8);
  if (e.kind === 'v') {
    if (e.region === 'C' && t > T.n7 - 0.1 && t < T.n12 - 0.2) return {g: pulse, c: '#9FD3FF'};
    if (e.region === 'T' && t > T.n12 - 0.1 && t < T.n5 - 0.3) return {g: pulse, c: '#FFE08A'};
    if (e.region === 'L' && t > T.n5 - 0.1 && t < E(3) + 0.1) return {g: pulse, c: '#FFB98A'};
  }
  if (e.kind === 'd' && t > T.lumbarThick - 0.1 && t < T.neckThin - 0.2 && e.region === 'L') return {g: pulse, c: '#FFF2A8'};
  if (e.kind === 'd' && t > T.neckThin - 0.1 && t < E(6) && e.region === 'C') return {g: pulse, c: '#FFF2A8'};
  if (e.kind === 's' && t > T.sacrum - 0.1 && t < T.onBase - 0.2) return {g: pulse, c: '#C9B2F5'};
  if (t > T.n619 - 0.2 && t < E(14) + 0.1 && e.region === 'L') return {g: 0.5 + 0.5 * Math.sin(t * 6), c: '#FF6A4D'};
  return {g: 0, c: '#fff'};
};

const Env = () => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => {
    scene.environment = env;
    scene.environmentIntensity = 0.55;
    return () => {
      scene.environment = null;
    };
  }, [scene, env]);
  return null;
};

const camBasis = new THREE.PerspectiveCamera();
const Lights = ({t}: {t: number}) => {
  const c = cameraAt(t);
  configureCamera(camBasis, t);
  const m = camBasis.matrixWorld;
  const right = new THREE.Vector3().setFromMatrixColumn(m, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(m, 1);
  const toCam = c.eye.clone().sub(c.target).normalize();
  const at = (r: number, u: number, f: number) => c.target.clone().addScaledVector(right, r).addScaledVector(up, u).addScaledVector(toCam, f);
  return (
    <>
      <directionalLight position={at(-90, 110, 160)} intensity={2.3} color="#FFF3E2" />
      <directionalLight position={at(110, -10, 90)} intensity={0.8} color="#9CC8FF" />
      <directionalLight position={at(40, 70, -160)} intensity={1.7} color="#8FD0FF" />
    </>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  if (!parts) return null;
  return <SceneBody t={t} parts={parts} mats={mats} />;
};

const SceneBody = ({t, parts, mats}: {t: number; parts: NonNullable<ReturnType<typeof useParts>>; mats: ReturnType<typeof makeMats>}) => {
  const {camera} = useThree();
  useReleaseOnFirstFrame();
  configureCamera(camera as THREE.PerspectiveCamera, t);

  const kappa = kappaAt(t);
  const close = closeAt(t);
  const state = {kappa, close, bend: bendAt(t), twist: twistAt(t)};
  const hook = t < 5.4;
  const focus = sm(t, T.disc + 0.1, 0.7) * (1 - sm(t, S(6) - 0.2, 0.6)); // phóng to đĩa cắt ngang: mọi xương khác mờ đi
  const cutOn = focus > 0.05;
  const op = boneOpacityAt(t) * (1 - focus);
  setBoneLook(mats, tintAt(t), op, t > TT.slumpA - 0.1 && t < S(16) ? ['#B79CF2', slumpAt(t) * 0.8] : undefined);
  setOpacity(mats.disc, op);

  const look = (e: Elem): ElemLook => {
    let show = focus < 0.99 || e.key === 'L3L4';
    let dy = 0;
    let scaleY = 1;
    if (!hook) {
      if (e.kind === 'v') {
        const i = VERT_ELEMS.indexOf(e);
        const ta = T.cut + 0.2 + i * 0.07;
        show = show && t >= ta;
        dy = (1 - smooth(clamp01((t - ta) / 0.45))) * 16;
      } else if (e.kind === 'd') {
        const j = ELEMS.filter((x) => x.kind === 'd').indexOf(e);
        const ta = TT.discAdd + 0.15 + j * 0.045;
        show = show && t >= ta && !(cutOn && e.key === 'L3L4');
        scaleY = smooth(clamp01((t - ta) / 0.35));
      } else {
        show = show && t >= TT.sacrumIn;
        dy = -(1 - smooth(clamp01((t - TT.sacrumIn) / 0.9))) * 24;
      }
    }
    const g = glowAt(e, t);
    return {show, k: 1, dy, scaleY, glow: g.g, glowColor: g.c};
  };

  // đĩa cắt ngang ở L3-L4 (Bản 3): đặt đúng chỗ đĩa thật trong tư thế thẳng
  const poses = poseAll(state);
  const l34 = poses[DISC_L3L4].pos;
  const open = sm(t, T.outer - 0.3, 0.7) * (1 - sm(t, S(6) - 0.1, 0.5));
  const nucleus = sm(t, T.core - 0.15, 0.45) * (1 - sm(t, S(6) - 0.1, 0.4));
  const nucT = (t - T.core) * 0.9;

  const rodOpacity = sm(t, TT.rodIn, 0.4) * (1 - sm(t, TT.rodOut, 0.5));
  const rodWobble = t > T.bendWord - 0.1 && t < E(2) + 0.2 ? 0.035 * Math.sin((t - T.bendWord) * 14) * Math.exp(-(t - T.bendWord) * 0.5) : 0;
  const rodDrop = (1 - smooth(clamp01((t - TT.rodIn) / 0.6))) * 20;

  const cord = sm(t, TT.cordA, TT.cordB - TT.cordA) * (1 - slumpAt(t));
  const nerves = 31 * sm(t, TT.nerveA, TT.nerveB - TT.nerveA) * (1 - slumpAt(t));
  const ligF = sm(t, TT.ligFront[0], TT.ligFront[1] - TT.ligFront[0]);
  const ligB = sm(t, TT.ligBack[0], TT.ligBack[1] - TT.ligBack[0]);
  const muscles = win(t, T.muscles - 0.2, T.b7 + 0.1, 0.5) * 0.62;
  const abs = win(t, T.abs - 0.1, T.b7 + 0.1, 0.5);

  return (
    <>
      <Env />
      <Lights t={t} />
      <Spine parts={parts} mats={mats} state={state} look={look} />
      <Extras parts={parts} mats={mats} ribs={ribsAt(t)} muscles={muscles} skin={skinAt(t)} />
      {rodOpacity > 0.01 && (
        <group position={[0, rodDrop, 0]}>
          <Rod y0={-37.5} y1={36.5} wobble={rodWobble} opacity={rodOpacity} />
        </group>
      )}
      <Plinth y={-39.6} k={sm(t, TT.plinthIn, 0.6) * (1 - sm(t, T.curve - 0.2, 0.5))} />
      {cutOn && <DiscCut pos={l34} a={2.25} b={1.95} h={DISC_H[20]} open={open} nucleus={nucleus} phase={nucT} scale={1 + 2.2 * focus} thetaC={-1.1} />}
      <Ligaments front={ligF} back={ligB} />
      <Abs k={abs} />
      <SpinalCord grow={cord} />
      <Nerves count={nerves} />
    </>
  );
};
