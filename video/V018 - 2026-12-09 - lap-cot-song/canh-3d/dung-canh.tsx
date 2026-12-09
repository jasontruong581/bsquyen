/* Mô hình cột sống của V018, hiện từng phần theo lời đọc:
   một đốt sống (Đốt-đốt) → chồng 24 đốt (7 cổ, 12 ngực, 5 thắt lưng) → đĩa đệm chèn vào giữa (dày nhất ở thắt lưng; vỏ dai, lõi mềm) → xương cùng, xương cụt
   → đường cong chữ S → dây chằng dọc trước và sau → cơ lưng, cơ bụng → ống sống và tủy sống → 31 cặp rễ thần kinh → gù lưng khi ngồi sai tư thế rồi đứng thẳng lại.
   Vật nào cần nhìn xuyên (dây chằng sau, ống sống) thì xương chuyển sang trong suốt theo ghostAt (hanh-trinh.ts). */
import * as THREE from 'three';
import {ToonMesh} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import * as G from './cot-song';
import {C, P0, mixHex, raw} from './mau';
import {Face, GEO, Pop} from './chung';
import {T, S, clamp01, pop, sm, smooth} from './moc';
import {CUM_DH, CUM_DH_ALL, bareAt, discHi, discPopAt, dropOffset, ghostAt, l1Hi, regionHi, rubAt, stackT, type MascState} from './hanh-trinh';

const {V, SPECS} = G;
export const SPINE_MID = V(0, -13.4, 0.5);
const q4 = (x: number) => Math.round(clamp01(x) * 4) / 4;

export type St = {g: number; kappa: number; sigma: number};

const BONE = {
  c: {col: P0.boneC, rim: P0.boneCRim},
  t: {col: P0.boneT, rim: P0.boneTRim},
  l: {col: P0.boneL, rim: P0.boneLRim},
};
const purple = (col: string, rim: string, k: number) => ({color: raw(mixHex(col, P0.problem, q4(k))), rimColor: raw(mixHex(rim, P0.problemRim, q4(k)))});

/** Co về một điểm cố định (mốc `pivot`) khi k < 1: dùng để cho một nhóm bộ phận biến mất gọn */
const Shrink = ({k, pivot = SPINE_MID, children}: {k: number; pivot?: THREE.Vector3; children: React.ReactNode}) => {
  if (k < 0.01) return null;
  return (
    <group position={[pivot.x * (1 - k), pivot.y * (1 - k), pivot.z * (1 - k)]} scale={k}>
      {children}
    </group>
  );
};

/* ---------- đốt sống ---------- */
const Vertebra = ({t, i, st, ghost}: {t: number; i: number; st: St; ghost: number}) => {
  const a = stackT(i);
  if (t < a - 0.02) return null;
  const s = SPECS[i];
  const f = G.frameAt(s.y, st.kappa, st.sigma);
  const y = s.y + (1 - st.g) * CUM_DH[i] + dropOffset(t, i);
  const rub = rubAt(t);
  const jx = rub * 0.07 * Math.sin(t * 21 + i * 1.9);
  const hi = regionHi(t, s.region) || (i === 19 ? l1Hi(t) : 0);
  const b = BONE[s.region];
  const col = hi ? {color: C.lig, rimColor: C.ligRim} : purple(b.col, b.rim, Math.max(rub * 0.85, st.sigma * 0.9));
  const opacity = 1 - 0.62 * ghost;
  return (
    <group position={[jx, y, f.z]} rotation={[f.a, 0, 0]}>
      <ToonMesh geometry={G.vertGeo(s.region)} {...col} opacity={opacity} rim={ghost > 0.002 ? 1 : 0} renderOrder={ghost > 0.002 ? 3 : undefined} scale={s.sz} outline={4} castShadow />
    </group>
  );
};

/* ---------- đĩa đệm ---------- */
const Disc = ({t, i, st, ghost}: {t: number; i: number; st: St; ghost: number}) => {
  const a = discPopAt(i);
  if (t < a - 0.02 || st.g < 0.02) return null;
  const s = SPECS[i];
  const h = s.dh * st.g;
  const top = s.y + (1 - st.g) * CUM_DH[i] - s.hb / 2;
  const f = G.frameAt(G.discY(i), st.kappa, st.sigma);
  const pk = Math.max(0.0001, pop(t, a, 0.45));
  const hi = discHi(t, s.region);
  const col = hi ? {color: C.lig, rimColor: C.ligRim} : {color: C.disc, rimColor: C.discRim};
  const opacity = 1 - 0.62 * ghost;
  return (
    <group position={[0, top - h / 2, f.z]} rotation={[f.a, 0, 0]}>
      <ToonMesh geometry={G.discGeo} {...col} opacity={opacity} rim={ghost > 0.002 ? 1 : 0} renderOrder={ghost > 0.002 ? 3 : undefined} scale={[s.rx * 1.04 * pk, h, s.rz * 1.04 * pk]} outline={3} castShadow />
    </group>
  );
};

/* ---------- xương cùng, xương cụt ---------- */
const Sacrum = ({t, st, ghost}: {t: number; st: St; ghost: number}) => {
  const opacity = 1 - 0.62 * ghost;
  const rim = ghost > 0.002 ? 1 : 0;
  const show = (a: number) => t >= a - 0.02;
  const rise = (a: number) => 9 * (1 - smooth(clamp01((t - a) / 0.8))) ** 2;
  const fs = G.frameAt(G.SAC_Y, st.kappa, st.sigma);
  const fc = G.frameAt(G.COC_Y, st.kappa, st.sigma);
  const shift = (1 - st.g) * CUM_DH_ALL;
  return (
    <>
      {show(T.sacrum - 0.35) && (
        <group position={[0, G.SAC_Y + shift - rise(T.sacrum - 0.35), fs.z]} rotation={[fs.a, 0, 0]}>
          <ToonMesh geometry={G.sacrumGeo()} color={C.sacrum} rimColor={C.sacrumRim} opacity={opacity} rim={rim} renderOrder={rim ? 3 : undefined} outline={4} castShadow />
        </group>
      )}
      {show(T.coccyx - 0.3) && (
        <group position={[0, G.COC_Y + shift - rise(T.coccyx - 0.3), fc.z]} rotation={[fc.a, 0, 0]}>
          <ToonMesh geometry={G.coccyxGeo()} color={C.sacrum} rimColor={C.sacrumRim} opacity={opacity} rim={rim} renderOrder={rim ? 3 : undefined} outline={4} castShadow />
        </group>
      )}
    </>
  );
};

/* ---------- dây chằng dọc trước và sau ---------- */
const withDraw = (geo: THREE.BufferGeometry, p: number) => {
  const total = geo.getIndex()!.count;
  geo.setDrawRange(0, Math.max(0, Math.floor((total * clamp01(p)) / 6) * 6));
};
const Ligaments = ({t}: {t: number}) => {
  const k = (1 - bareAt(t)) * (1 - sm(t, S(10) - 0.5, 0.5));
  if (t < T.lig - 0.1 || k < 0.01) return null;
  const {front, back} = G.ligGeos();
  const pf = sm(t, T.lig + 0.2, 1.9);
  const pb = sm(t, T.back - 0.5, 1.8);
  withDraw(front, pf);
  withDraw(back, pb);
  return (
    <Shrink k={k}>
      {pf > 0.001 && <ToonMesh geometry={front} color={C.lig} rimColor={C.ligRim} scale={[3.4, 1, 1]} outline={3} />}
      {pb > 0.001 && <ToonMesh geometry={back} color={C.lig} rimColor={C.ligRim} scale={[2.8, 1, 1]} outline={3} />}
    </Shrink>
  );
};

/* ---------- cơ lưng, cơ bụng ---------- */
const HOOP = new THREE.TorusGeometry(1, 0.07, 8, 64);
HOOP.rotateX(Math.PI / 2);
HOOP.deleteAttribute('uv');
const Muscles = ({t}: {t: number}) => {
  if (t < T.muscles - 0.3) return null;
  const k = 1 - sm(t, S(10) - 0.5, 0.5);
  if (k < 0.01) return null;
  const geos = G.backMuscleGeo();
  const pm = sm(t, T.muscles, 1.7);
  geos.forEach((g) => withDraw(g, pm));
  return (
    <Shrink k={k}>
      {geos.map((g, i) => pm > 0.001 && <ToonMesh key={i} geometry={g} color={C.muscle} rimColor={C.muscleRim} outline={4} castShadow />)}
      {[0, 1, 2, 3, 4].map((row) =>
        [-1, 1].map((sg) => {
          const a = T.abs - 0.5 + row * 0.16 + (sg > 0 ? 0.05 : 0);
          if (t < a) return null;
          const [x, y, z] = G.absPos(row, sg);
          return (
            <Pop key={`${row}${sg}`} t={t} ta={a} from={[sg * 4, 0, 6]} pivot={V(x, y, z)} dur={0.5}>
              <ToonMesh geometry={GEO.slab} color={C.muscle} rimColor={C.muscleRim} position={[x, y, z]} scale={[1.62, 2.55, 0.95]} outline={4} castShadow />
            </Pop>
          );
        }),
      )}
      {G.HOOP_Y.map((y, i) => {
        const a = T.hug - 0.1 + i * 0.28;
        if (t < a) return null;
        const p = Math.max(0.0001, pop(t, a, 0.7));
        const c = G.canalAt(y);
        const zmid = (c.z - 1.6 + G.ABS_Z + 0.5) / 2;
        const rz = (G.ABS_Z + 0.5 - (c.z - 1.6)) / 2;
        return <ToonMesh key={i} geometry={HOOP} color={C.muscle} rimColor={C.muscleRim} position={[0, y, zmid]} scale={[3.5 * p, 2.4, rz * p]} outline={3} />;
      })}
    </Shrink>
  );
};

/* ---------- ống sống, tủy sống, não, rễ thần kinh ---------- */
const Neural = ({t}: {t: number}) => {
  if (t < T.cord - 0.1) return null;
  const k = 1 - bareAt(t);
  if (k < 0.01) return null;
  const cord = G.cordGeo();
  const pc = sm(t, T.cord, 2.5);
  withDraw(cord, pc);
  const roots = G.rootsGeo();
  const pr = sm(t, T.n31 - 0.1, 3.6);
  withDraw(roots, pr);
  const top = G.canalAt(G.CORD_TOP);
  const over = ghostAt(t) > 0.3;
  return (
    <Shrink k={k}>
      <ToonMesh geometry={cord} color={C.nerve} rimColor={C.nerveRim} outline={over ? 0 : 3} depthTest={!over} renderOrder={over ? 60 : 0} />
      {pc > 0.97 && <ToonMesh geometry={G.filumGeo()} color={C.nerve} rimColor={C.nerveRim} outline={over ? 0 : 2} depthTest={!over} renderOrder={over ? 60 : 0} />}
      {t > T.endL1 - 0.4 && t < T.n31 - 0.2 && (
        <ToonMesh geometry={GEO.sphere} color={C.lig} rimColor={C.ligRim} position={[0, G.CORD_END, G.canalAt(G.CORD_END).z]} scale={0.24 + 0.05 * Math.sin(t * 9)} outline={0} depthTest={false} renderOrder={30} />
      )}
      {pr > 0.001 && <ToonMesh geometry={roots} color={C.nerve} rimColor={C.nerveRim} outline={2} />}
      <Pop t={t} ta={T.main + 1.0} from={[0, 5, 2]} pivot={V(0, top.y + 1.6, top.z)} dur={0.7}>
        <group position={[0, top.y + 1.9, top.z + 0.5]}>
          {[-1, 1].map((sg) => (
            <ToonMesh key={sg} geometry={GEO.sphere} color={C.muscle} rimColor={C.muscleRim} position={[sg * 0.78, 0, 0]} scale={[1.05, 0.95, 1.35]} outline={4} />
          ))}
          <ToonMesh geometry={GEO.sphere} color={C.muscle} rimColor={C.muscleRim} position={[0, -0.7, -0.9]} scale={[0.85, 0.45, 0.6]} outline={4} />
        </group>
      </Pop>
    </Shrink>
  );
};

/* ---------- đĩa đệm phóng to: vỏ dai (xanh lá đậm, nhiều lớp sợi) bọc lõi mềm (xanh lá nhạt) ---------- */
export const MAG_POS = V(5.6, -18.5, 1.8);
const FIBRE = new THREE.TorusGeometry(1, 0.045, 6, 48);
FIBRE.rotateX(Math.PI / 2);
FIBRE.deleteAttribute('uv');
const MagDisc = ({t}: {t: number}) => {
  const a = T.disc - 0.1;
  const k = sm(t, a, 0.5) * (1 - sm(t, S(5) - 0.35, 0.4));
  if (k < 0.01) return null;
  const outerHi = 1 + 0.07 * Math.exp(-(((t - T.outer - 0.3) / 0.35) ** 2));
  const coreHi = 1 + 0.2 * Math.exp(-(((t - T.core - 0.3) / 0.4) ** 2));
  const jig = 1 + 0.05 * Math.sin(t * 7);
  const op = 0.5;
  return (
    <group position={[MAG_POS.x, MAG_POS.y, MAG_POS.z]} rotation={[0.55, t * 0.35, 0]} scale={k * 2.1}>
      <group scale={[1.18 * outerHi, 0.42, 0.98 * outerHi]}>
        <ToonMesh geometry={G.discGeo} color={C.disc} rimColor={C.discRim} opacity={op} rim={1} renderOrder={4} />
        {[0.9, 0.76, 0.62].map((r, j) => (
          <ToonMesh key={j} geometry={FIBRE} color={C.discRim} outline={0} scale={[r, 1.2, r]} position={[0, (j - 1) * 0.12, 0]} rotation={[0, j * 0.6, 0]} />
        ))}
      </group>
      <ToonMesh geometry={GEO.sphere} color={C.discCore} rimColor={C.discCoreRim} scale={[0.48 * coreHi * jig, 0.3 * coreHi / jig, 0.4 * coreHi * jig]} outline={3} />
    </group>
  );
};

/* ---------- Đốt-đốt ---------- */
export const Mascot = ({t, m, cam}: {t: number; m: MascState; cam: THREE.Quaternion}) => {
  if (m.s < 0.01) return null;
  const quat = cam.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(m.rotX + 0.3, m.rotY + 0.32, 0)));
  return (
    <group position={[m.p.x, m.p.y, m.p.z]} quaternion={quat} scale={[m.s / m.squash, m.s * m.squash, m.s]}>
      <ToonMesh geometry={G.vertGeo('l')} color={C.boneL} rimColor={C.boneLRim} outline={5} castShadow />
      <Face t={t} mood={m.mood} z={0.9} scale={1.05} />
    </group>
  );
};

export const SpineModel = ({t, st}: {t: number; st: St}) => {
  const ghost = ghostAt(t);
  return (
    <>
      {SPECS.map((s) => (
        <Vertebra key={'v' + s.i} t={t} i={s.i} st={st} ghost={ghost} />
      ))}
      {SPECS.map((s) => (
        <Disc key={'d' + s.i} t={t} i={s.i} st={st} ghost={ghost} />
      ))}
      <Sacrum t={t} st={st} ghost={ghost} />
      <Ligaments t={t} />
      <Muscles t={t} />
      <Neural t={t} />
      <MagDisc t={t} />
    </>
  );
};
