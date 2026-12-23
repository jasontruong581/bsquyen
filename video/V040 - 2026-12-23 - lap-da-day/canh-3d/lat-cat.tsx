/* Lát cắt thành dạ dày (hình minh hoạ vẽ bằng mã lệnh, to hơn thật): bốn lớp (niêm mạc, dưới niêm mạc, ba lớp cơ chéo-vòng-dọc, thanh mạc), tuyến vị có tế bào thành tiết axit,
   lớp nhầy kèm bicarbonat, tế bào lót nối chặt, tế bào mầm thay mới lớp lót, prostaglandin, mạch máu; vi khuẩn HP, viên thuốc giảm đau kháng viêm (hình chung, không tên) và vết loét.
   Mọi thứ là hàm thuần của t (giây). Hệ trục cục bộ xem hinh.ts. Hạt dùng chung một vật liệu nên "mờ dần" bằng cách thu nhỏ hạt. */
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {T, clamp01, sm, win} from './moc';
import {CELLS, CHIEF, GLANDS, GLAND_R, GLAND_Y, HALF_W, LAYERS, LIPS, PARIETAL, SEAMS, SLAB_X, STEM, SURFACE_Y, ZB, ZC, ZF} from './hinh';
import {
  bicK, epiK, glandK, gradK, hiCirc, hiGland, hiJunction, hiLon, hiMucus, hiMuscle, hiObl, hiParietal, hpK, layerK, lumenAcidK, mucusK, mucusShow, parietalK, pgK, pillK, renewK,
  stemHi, streamK, ulcerK, vesselK,
} from './trang-thai';
import {glow, setOpacity, type Mats} from './vat-lieu';

const frac = (v: number) => v - Math.floor(v);
const layerGeo = new RoundedBoxGeometry(1, 1, 1, 3, 0.05);
const cellGeo = new RoundedBoxGeometry(1, 1, 1, 4, 0.16);
const helixGeo = (() => {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const a = u * Math.PI * 2 * 2.4;
    pts.push(new THREE.Vector3((u - 0.5) * 1.0, Math.sin(a) * 0.1, Math.cos(a) * 0.1));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.055, 8, false);
})();
/** Hộp đơn vị có màu theo chiều cao: đỏ cam phía lòng dạ dày (pH thấp) chuyển sang xanh lục phía tế bào (pH gần trung tính) */
const gradGeo = (() => {
  const g = new THREE.BoxGeometry(1, 1, 1, 1, 8, 1);
  const pos = g.getAttribute('position');
  const col = new Float32Array(pos.count * 3);
  const top = new THREE.Color('#FF8A5C');
  const mid = new THREE.Color('#FFD36B');
  const bot = new THREE.Color('#6FE8C0');
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getY(i) + 0.5;
    if (u > 0.5) c.copy(mid).lerp(top, (u - 0.5) * 2);
    else c.copy(bot).lerp(mid, u * 2);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
})();

type BoxP = {x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; mat: THREE.Material; order?: number};
const Box = ({x0, x1, y0, y1, z0, z1, mat, order = 0}: BoxP) => (
  <mesh geometry={layerGeo} material={mat} position={[(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]} scale={[x1 - x0, y1 - y0, z1 - z0]} renderOrder={order} frustumCulled={false} />
);
const Ball = ({p, r, mat, order = 6}: {p: [number, number, number]; r: number; mat: THREE.Material; order?: number}) =>
  r < 0.004 ? null : (
    <mesh position={p} material={mat} scale={r} renderOrder={order} frustumCulled={false}>
      <sphereGeometry args={[1, 14, 10]} />
    </mesh>
  );

/* ---------- các lớp thành và sợi cơ ---------- */
const Ridges = ({kind, y, z0, z1, mat}: {kind: 'circ' | 'lon' | 'obl'; y: number; z0: number; z1: number; mat: THREE.Material}) => {
  const items: React.ReactNode[] = [];
  const geo = (len: number) => <cylinderGeometry args={[0.085, 0.085, len, 8]} />;
  if (kind === 'circ') {
    for (let z = z0 + 0.3; z < z1 - 0.1; z += 0.42)
      items.push(
        <mesh key={z} material={mat} position={[0, y, z]} rotation={[0, 0, Math.PI / 2]} renderOrder={4} frustumCulled={false}>
          {geo(HALF_W * 2 - 0.2)}
        </mesh>,
      );
  } else if (kind === 'lon') {
    for (let x = -HALF_W + 0.3; x < HALF_W - 0.1; x += 0.46)
      items.push(
        <mesh key={x} material={mat} position={[x, y, (z0 + z1) / 2]} rotation={[Math.PI / 2, 0, 0]} renderOrder={4} frustumCulled={false}>
          {geo(z1 - z0 - 0.1)}
        </mesh>,
      );
  } else {
    // sợi chéo 45 độ trong mặt phẳng X-Z, cắt vừa mép bậc thang
    for (let x = -HALF_W + 0.2; x < HALF_W - 0.1; x += 0.5)
      items.push(
        <mesh key={x} material={mat} position={[x, y, (z0 + z1) / 2]} rotation={[Math.PI / 2, 0, Math.atan2(0.55, 1)]} renderOrder={4} frustumCulled={false}>
          {geo((z1 - z0) * 1.1)}
        </mesh>,
      );
  }
  return <>{items}</>;
};

const Wall = ({t, m}: {t: number; m: Mats}) => {
  const L = LAYERS;
  const kSer = layerK('serosa', t);
  const kLon = layerK('lon', t);
  const kCirc = layerK('circ', t);
  const kObl = layerK('obl', t);
  const kSub = layerK('sub', t);
  const kMuc = layerK('muc', t);
  const sq = win(t, T.squeeze - 0.1, T.mix + 1.2, 0.3);
  const sObl = 1 - 0.18 * sq * (0.5 + 0.5 * Math.sin(t * 3));
  const sCirc = 1 - 0.18 * sq * (0.5 + 0.5 * Math.sin(t * 3 + 2.1));
  const sLon = 1 - 0.18 * sq * (0.5 + 0.5 * Math.sin(t * 3 + 4.2));
  setOpacity(m.serosa, kSer);
  setOpacity(m.lon, kLon);
  setOpacity(m.circ, kCirc);
  setOpacity(m.obl, kObl);
  setOpacity(m.sub, 0.55 * kSub);
  setOpacity(m.muc, 0.42 * kMuc);
  setOpacity(m.ridgeLon, kLon);
  setOpacity(m.ridgeCirc, kCirc);
  setOpacity(m.ridgeObl, kObl);
  const hm = hiMuscle(t);
  glow(m.obl, Math.max(hiObl(t), hm), '#FFB199');
  glow(m.circ, Math.max(hiCirc(t), hm), '#FF8F86');
  glow(m.lon, Math.max(hiLon(t), hm), '#FF7C9E');
  /** Một lớp cơ: đáy cố định, đỉnh hạ xuống khi co (s), lớn dần khi mới lắp (k) */
  const dims = (name: 'serosa' | 'lon' | 'circ' | 'obl', k: number, s: number) => {
    const [y0, y1] = L[name].y;
    const hh = (y1 - y0) * s * (0.3 + 0.7 * k);
    return {hh, y0, top: y0 + hh};
  };
  const lay = (name: 'serosa' | 'lon' | 'circ' | 'obl', mat: THREE.Material, k: number, s = 1) => {
    const d = dims(name, k, s);
    return <mesh key={name} geometry={layerGeo} material={mat} position={[0, d.y0 + d.hh / 2, (ZB + L[name].zf) / 2]} scale={[HALF_W * 2, d.hh, L[name].zf - ZB]} renderOrder={1} frustumCulled={false} />;
  };
  const sub = L.sub;
  const muc = L.muc;
  const pieces: [number, number][] = [
    [-HALF_W, GLANDS[0] - GLAND_R],
    [GLANDS[0] + GLAND_R, GLANDS[1] - GLAND_R],
    [GLANDS[1] + GLAND_R, GLANDS[2] - GLAND_R],
    [GLANDS[2] + GLAND_R, HALF_W],
  ];
  return (
    <>
      {kSer > 0.01 && lay('serosa', m.serosa, kSer)}
      {kLon > 0.01 && lay('lon', m.lon, kLon, sLon)}
      {kCirc > 0.01 && lay('circ', m.circ, kCirc, sCirc)}
      {kObl > 0.01 && lay('obl', m.obl, kObl, sObl)}
      {kLon > 0.5 && <Ridges kind="lon" y={dims('lon', kLon, sLon).top + 0.04} z0={L.circ.zf} z1={L.lon.zf} mat={m.ridgeLon} />}
      {kCirc > 0.5 && <Ridges kind="circ" y={dims('circ', kCirc, sCirc).top + 0.04} z0={L.obl.zf} z1={L.circ.zf} mat={m.ridgeCirc} />}
      {kObl > 0.5 && <Ridges kind="obl" y={dims('obl', kObl, sObl).top + 0.04} z0={ZF} z1={L.obl.zf} mat={m.ridgeObl} />}
      {kSub > 0.01 && <Box x0={-HALF_W} x1={HALF_W} y0={sub.y[0]} y1={sub.y[1]} z0={ZB} z1={ZF} mat={m.sub} order={2} />}
      {kMuc > 0.01 && pieces.map(([a, b], i) => <Box key={i} x0={a} x1={b} y0={muc.y[0]} y1={muc.y[1]} z0={ZB} z1={ZF} mat={m.muc} order={2} />)}
    </>
  );
};

/* ---------- tế bào lót, mối nối, tuyến ---------- */
const Epithelium = ({t, m}: {t: number; m: Mats}) => {
  const k = epiK(t);
  const ulk = ulcerK(t);
  const hj = hiJunction(t);
  setOpacity(m.cell, k);
  setOpacity(m.cellHurt, ulk * 0.92);
  setOpacity(m.nucleus, k);
  setOpacity(m.junction, 0.45 * k + 0.55 * hj);
  setOpacity(m.inflame, 0.3 * ulk);
  if (k < 0.01) return null;
  const crater = (x: number) => Math.abs(x) < 1.6;
  return (
    <>
      {CELLS.map((c, i) => {
        const hurt = crater(c.x) ? ulk : 0;
        const h = (0.4 + 0.6 * k) * (1 - 0.68 * hurt);
        const w = c.w - 0.05;
        return (
          <group key={i}>
            <mesh geometry={cellGeo} material={m.cell} position={[c.x, 1.9 + h / 2, ZC]} scale={[w, h, ZF - ZB - 0.02]} renderOrder={3} frustumCulled={false} />
            {hurt > 0.01 && <mesh geometry={cellGeo} material={m.cellHurt} position={[c.x, 1.9 + h / 2, ZC]} scale={[w + 0.01, h + 0.01, ZF - ZB - 0.01]} renderOrder={4} frustumCulled={false} />}
            <Ball p={[c.x, 1.9 + h * 0.45, ZF - 0.01]} r={0.19 * k * (1 - 0.5 * hurt)} mat={m.nucleus} order={5} />
          </group>
        );
      })}
      {[...SEAMS, ...LIPS].map((x, i) => {
        const gone = crater(x) ? 1 - ulk : 1;
        const s = (1 + 1.6 * hj) * gone;
        return <mesh key={i} material={m.junction} position={[x, 2.74, ZC]} scale={[0.1 * s, 0.38 * (0.6 + 0.4 * k), ZF - ZB + 0.02]} renderOrder={6} frustumCulled={false}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>;
      })}
      {ulk > 0.01 && <Box x0={-1.9} x1={1.9} y0={0.95} y1={1.9} z0={ZB} z1={ZF + 0.01} mat={m.inflame} order={3} />}
    </>
  );
};

const Glands = ({t, m}: {t: number; m: Mats}) => {
  const gk = glandK(t);
  const pk = parietalK(t);
  const hg = hiGland(t);
  const hp = hiParietal(t);
  const sh = stemHi(t);
  setOpacity(m.glandShell, 0.2 * gk + 0.22 * hg);
  setOpacity(m.lumenCore, 0.55 * gk);
  setOpacity(m.parietal, pk);
  setOpacity(m.chief, gk);
  setOpacity(m.stem, gk);
  glow(m.parietal, hp, '#B3A6FF', 0.25);
  glow(m.stem, sh, '#B8FFC2', 0.35);
  if (gk < 0.01) return null;
  const hgt = GLAND_Y[1] - GLAND_Y[0];
  const pulse = 1 + 0.14 * hp * Math.sin(t * 7);
  return (
    <>
      {GLANDS.map((gx) => (
        <group key={gx}>
          <mesh material={m.glandShell} position={[gx, GLAND_Y[0] + hgt / 2, ZC]} scale={[1, gk, 1]} renderOrder={5} frustumCulled={false}>
            <cylinderGeometry args={[GLAND_R, GLAND_R * 0.9, hgt, 24, 1, true]} />
          </mesh>
          <mesh material={m.lumenCore} position={[gx, GLAND_Y[0] + hgt / 2, ZC]} renderOrder={5} frustumCulled={false} scale={[1, gk, 1]}>
            <cylinderGeometry args={[0.08, 0.08, hgt, 10]} />
          </mesh>
          {PARIETAL.map((p, i) => (
            <Ball key={`p${i}`} p={[gx + p.dx, p.y, ZC + 0.02]} r={0.3 * pk * pulse} mat={m.parietal} order={6} />
          ))}
          {CHIEF.map((p, i) => (
            <Ball key={`c${i}`} p={[gx + p.dx, p.y, ZC + 0.02]} r={0.2 * gk} mat={m.chief} order={6} />
          ))}
          {STEM.map((p, i) => (
            <Ball key={`s${i}`} p={[gx + p.dx, p.y, ZC + 0.02]} r={0.22 * gk * (1 + 0.25 * sh * Math.sin(t * 6 + i))} mat={m.stem} order={6} />
          ))}
        </group>
      ))}
    </>
  );
};

/* ---------- lớp nhầy ---------- */
const Mucus = ({t, m}: {t: number; m: Mats}) => {
  const mk = mucusK(t);
  const show = mucusShow(t);
  const hm = hiMucus(t);
  const thick = 0.8 * mk;
  setOpacity(m.mucus, (0.5 + 0.25 * hm) * show);
  setOpacity(m.grad, 0.62 * gradK(t) * show);
  glow(m.mucus, hm, '#FFF1B0');
  if (thick < 0.02) return null;
  return (
    <>
      <mesh geometry={layerGeo} material={m.mucus} position={[0, SURFACE_Y + thick / 2, ZC]} scale={[HALF_W * 2, thick, ZF - ZB + 0.02]} renderOrder={8} frustumCulled={false} />
      <mesh geometry={gradGeo} material={m.grad} position={[0, SURFACE_Y + thick / 2, ZC]} scale={[HALF_W * 2, thick, ZF - ZB + 0.025]} renderOrder={9} frustumCulled={false} />
    </>
  );
};

/* ---------- hạt: axit, bicarbonat, prostaglandin, máu, tế bào mới ---------- */
const N_LUMEN = 26;
const Particles = ({t, m}: {t: number; m: Mats}) => {
  const out: React.ReactNode[] = [];
  const mk = mucusK(t);
  const show = mucusShow(t);
  const ulk = ulcerK(t);
  const topMucus = SURFACE_Y + 0.8 * mk * show;
  const lk = lumenAcidK(t);
  const sk = streamK(t);
  const gk = glandK(t);
  const hj = hiJunction(t);

  // axit từ tế bào thành đi lên theo ống tuyến rồi ra hố
  if (sk * gk > 0.01) {
    GLANDS.forEach((gx, gi) => {
      for (let i = 0; i < 6; i++) {
        const u = frac(t * 0.26 + i / 6 + gi * 0.17);
        const y = -0.9 + u * 3.9;
        const side = i % 2 ? 0.3 : -0.3;
        const x = gx + side * (1 - sm(u, 0, 0.3));
        const r = 0.09 * Math.sin(Math.PI * Math.min(1, u * 1.2)) * sk * gk;
        out.push(<Ball key={`st${gi}-${i}`} p={[x, y, ZC + 0.2]} r={r} mat={m.acid} order={7} />);
      }
    });
  }
  // axit trong lòng dạ dày rơi xuống rồi bị chặn lại ở mặt lớp nhầy (hoặc ở mặt tế bào khi không có nhầy; sâu hơn ở vết loét)
  if (lk > 0.01) {
    for (let i = 0; i < N_LUMEN; i++) {
      const x = -HALF_W + 0.3 + (HALF_W * 2 - 0.6) * frac(i * 0.8191725 + 0.5);
      const z = ZB + 0.15 + (ZF - ZB - 0.3) * frac(i * 0.6710436 + 0.5);
      const ph = frac(i * 0.5497004 + 0.5);
      const u = frac(t / 4.5 + ph);
      const fall = 0.78;
      const crater = Math.abs(x) < 1.7 ? Math.max(0, 1 - Math.abs(x) / 1.7) : 0;
      const yEnd = Math.max(1.1, topMucus + 0.1 - 1.5 * ulk * Math.sqrt(crater));
      const yTop = 6.6;
      const f = u < fall ? u / fall : 1;
      const bounce = ulk * crater > 0.3 ? 0 : 0.35;
      const y = yTop + (yEnd - yTop) * (f * f * (3 - 2 * f) * 0.5 + f * 0.5) + (u >= fall ? bounce * Math.sin(Math.PI * ((u - fall) / (1 - fall))) : 0);
      const fade = Math.min(1, u / 0.08) * (u < fall ? 1 : 1 - (u - fall) / (1 - fall));
      out.push(<Ball key={`lu${i}`} p={[x, y, z]} r={0.14 * lk * fade} mat={m.acid} order={7} />);
    }
  }
  // các hạt axit đập vào mối nối giữa hai tế bào (Bản 4): bật ngược lại, không lọt qua kẽ hở
  if (hj > 0.02) {
    [-1.5, 1.5, 1.5, -1.5, 1.5].forEach((x, i) => {
      const u = frac(t / 2.6 + i * 0.21);
      const f = Math.min(1, u / 0.62);
      const yEnd = 2.98;
      const y = 5.2 + (yEnd - 5.2) * f * f * (3 - 2 * f) + (u > 0.62 ? 0.55 * Math.sin(Math.PI * ((u - 0.62) / 0.38)) : 0);
      const fade = Math.min(1, u / 0.1) * (u < 0.62 ? 1 : 1 - (u - 0.62) / 0.38);
      out.push(<Ball key={`sj${i}`} p={[x + (i % 3 - 1) * 0.07, y, ZC + (i % 2 ? 0.25 : -0.2)]} r={0.14 * hj * fade} mat={m.acid} order={7} />);
    });
  }
  // bicarbonat: từ mặt tế bào lên vào lớp nhầy; ít đi khi prostaglandin bị chặn
  const protect = 1 - 0.78 * sm(t, T.block10 - 0.2, 1.2) * (1 - sm(t, T.back15 - 0.1, 0.8));
  const bk = bicK(t) * protect * show;
  if (bk > 0.02 && mk > 0.05) {
    const n = 18;
    for (let i = 0; i < n; i++) {
      if (i / n > protect) continue;
      const c = CELLS[i % CELLS.length];
      const u = frac(t / 3 + frac(i * 0.37));
      const x = c.x + (frac(i * 0.53) - 0.5) * 0.7;
      const y = SURFACE_Y + 0.06 + u * 0.72 * mk;
      out.push(<Ball key={`bi${i}`} p={[x, y, ZB + 0.2 + (ZF - ZB - 0.4) * frac(i * 0.29)]} r={0.075 * Math.sin(Math.PI * u) * bk} mat={m.bic} order={10} />);
    }
  }
  // prostaglandin: sao vàng từ tế bào lót đi lên lớp nhầy và đi xuống mạch máu
  const pk = pgK(t);
  setOpacity(m.pg, pk);
  if (pk > 0.02) {
    for (let i = 0; i < 12; i++) {
      const c = CELLS[i % CELLS.length];
      const up = i < 6;
      const u = frac(t / 3.6 + i * 0.27);
      const y = up ? 2.45 + u * 0.8 : 2.35 - u * 2.2;
      const s = 0.22 * Math.sin(Math.PI * u) * Math.min(1, pk * 1.4);
      if (s < 0.004) continue;
      out.push(
        <mesh key={`pg${i}`} material={m.pg} position={[c.x + (up ? 0.12 : -0.12), y, ZF - 0.08]} rotation={[t * 2 + i, t * 1.7, 0]} scale={s} renderOrder={10} frustumCulled={false}>
          <octahedronGeometry args={[1, 0]} />
        </mesh>,
      );
    }
  }
  // mạch máu nuôi niêm mạc
  const vk = vesselK(t);
  setOpacity(m.vessel, 0.65 * vk);
  setOpacity(m.blood, vk);
  if (vk > 0.02) {
    out.push(
      <mesh key="vmain" material={m.vessel} position={[0, -2.3, ZC]} rotation={[0, 0, Math.PI / 2]} renderOrder={3} frustumCulled={false}>
        <cylinderGeometry args={[0.2, 0.2, HALF_W * 2 - 0.1, 14]} />
      </mesh>,
    );
    [-4, -1.5, 1.5, 4].forEach((x, ci) => {
      out.push(
        <mesh key={`cap${ci}`} material={m.vessel} position={[x, -0.2, ZC]} renderOrder={3} frustumCulled={false}>
          <cylinderGeometry args={[0.09, 0.09, 4.2, 10]} />
        </mesh>,
      );
      for (let i = 0; i < 3; i++) out.push(<Ball key={`bc${ci}-${i}`} p={[x, -2.2 + frac(i / 3 + t * 0.15 + ci * 0.2) * 3.9, ZC + 0.02]} r={0.12 * vk} mat={m.blood} order={7} />);
    });
    for (let i = 0; i < 9; i++) out.push(<Ball key={`bm${i}`} p={[-HALF_W + 0.2 + frac(i / 9 + t * 0.13) * (HALF_W * 2 - 0.4), -2.3, ZC + 0.02]} r={0.16 * vk} mat={m.blood} order={7} />);
  }
  return <>{out}</>;
};

/* ---------- tế bào mầm sinh tế bào mới, đẩy dần lên bề mặt (Bản 5) ---------- */
const Renewal = ({t, m}: {t: number; m: Mats}) => {
  const rk = renewK(t) * glandK(t);
  if (rk < 0.02) return null;
  const out: React.ReactNode[] = [];
  GLANDS.forEach((gx, gi) => {
    [-1, 1].forEach((side, si) => {
      const u = frac(t / 3.4 + gi * 0.31 + si * 0.5);
      const x0 = gx + side * 0.3;
      const x1 = gx + side * 0.42;
      const x2 = gx + side * 0.95;
      let x: number;
      let y: number;
      let a = 1;
      if (u < 0.45) {
        const f = sm(u, 0, 0.45);
        x = x0 + (x1 - x0) * f;
        y = 1.5 + (2.62 - 1.5) * f;
        a = Math.min(1, u / 0.08);
      } else if (u < 0.72) {
        const f = sm(u, 0.45, 0.27);
        x = x1 + (x2 - x1) * f;
        y = 2.62 + (3.0 - 2.62) * f;
      } else {
        const f = (u - 0.72) / 0.28;
        x = x2;
        y = 3.0 + 0.5 * f;
        a = 1 - f;
      }
      const mat = u < 0.45 ? m.renew : u < 0.72 ? m.renewMid : m.renewOld;
      out.push(<Ball key={`rn${gi}-${si}`} p={[x, y, ZC + 0.04]} r={0.27 * a * rk} mat={mat} order={7} />);
    });
  });
  return <>{out}</>;
};

/* ---------- vi khuẩn HP (hình minh hoạ, không có mặt) và viên thuốc giảm đau kháng viêm (hình chung) ---------- */
const HP_X = [-2.4, -0.5, 1.3, 3.0];
const Intruders = ({t, m}: {t: number; m: Mats}) => {
  const hk = hpK(t);
  const pk = pillK(t);
  setOpacity(m.hp, hk);
  setOpacity(m.pillA, pk);
  setOpacity(m.pillB, pk);
  const out: React.ReactNode[] = [];
  if (hk > 0.02) {
    HP_X.forEach((hx, k) => {
      const down = sm(t, T.hp9 + 0.3 * k, 1.9);
      const rest = SURFACE_Y + 0.3 + 0.05 * Math.sin(t * 1.7 + k);
      const y = rest + (6.0 - k * 0.4 - rest) * (1 - down);
      const x = hx + 0.25 * Math.sin(t * 0.9 + k * 1.7) + 0.35 * (1 - down) * Math.sin(t * 2 + k);
      out.push(
        <mesh key={`hp${k}`} geometry={helixGeo} material={m.hp} position={[x, y, ZC + 0.1 * Math.sin(k)]} rotation={[t * 3 + k, 0, 0.3 * Math.sin(t + k)]} scale={hk} renderOrder={11} frustumCulled={false} />,
      );
    });
  }
  if (pk > 0.02) {
    const y = 5.7 + 0.15 * Math.sin(t * 1.4) - 1.2 * sm(t, T.drug10 - 0.3, 1.3);
    out.push(
      <group key="pill" position={[2.8, y, ZC]} rotation={[0, 0, 0.6 + 0.15 * Math.sin(t * 1.1)]} scale={pk * 2.2}>
        <mesh material={m.pillA} position={[-0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={11} frustumCulled={false}>
          <cylinderGeometry args={[0.22, 0.22, 0.3, 16]} />
        </mesh>
        <mesh material={m.pillA} position={[-0.3, 0, 0]} renderOrder={11} frustumCulled={false}>
          <sphereGeometry args={[0.22, 16, 12]} />
        </mesh>
        <mesh material={m.pillB} position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={11} frustumCulled={false}>
          <cylinderGeometry args={[0.22, 0.22, 0.3, 16]} />
        </mesh>
        <mesh material={m.pillB} position={[0.3, 0, 0]} renderOrder={11} frustumCulled={false}>
          <sphereGeometry args={[0.22, 16, 12]} />
        </mesh>
      </group>,
    );
  }
  return <>{out}</>;
};

export const Slab = ({t, m}: {t: number; m: Mats}) => {
  setOpacity(m.acid, 0.95);
  setOpacity(m.bic, 0.95);
  return (
    <group position={[SLAB_X, 0, 0]}>
      <mesh material={m.back} position={[0, 0.6, ZB - 0.03]} scale={[HALF_W * 2 + 0.1, 12.6, 0.04]} renderOrder={0} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      <Wall t={t} m={m} />
      <Epithelium t={t} m={m} />
      <Glands t={t} m={m} />
      <Mucus t={t} m={m} />
      <Particles t={t} m={m} />
      <Renewal t={t} m={m} />
      <Intruders t={t} m={m} />
    </group>
  );
};

export const _unused = [clamp01];
