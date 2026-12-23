/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): sân khấu nào đang hiện, bộ phận nào đã lắp,
   lớp nhầy dày hay mỏng, tuyến đang tiết axit, nhóm nào đang được tô sáng theo lời đọc. */
import {T, S, E, sm, win, kf, clamp01} from './moc';

/* ---------- sân khấu ---------- */
/** Bản 1 diễn ra trên cơ quan thật; máy quay bay vào lát cắt ở cuối s2, ra cơ quan ở s12, vào lại ở s15, ra ở s16 (xem may-quay.ts) */
export const organVisible = (t: number) => t < E(2) + 1.0 || (t > S(12) - 0.9 && t < S(15) + 0.8) || t > S(16) - 1.6;
export const slabVisible = (t: number) => (t > E(2) - 0.6 && t < S(12) + 0.2) || (t > S(15) - 1.6 && t < S(16) + 0.6);

/* ---------- lắp từng lớp (Bản 1: bốn lớp thành dạ dày) ---------- */
const A_LAYER = E(2) - 0.5;
export const layerK = (name: 'serosa' | 'lon' | 'circ' | 'obl' | 'sub' | 'muc', t: number) => {
  const i = ['serosa', 'lon', 'circ', 'obl', 'sub', 'muc'].indexOf(name);
  return sm(t, A_LAYER + 0.16 * i, 0.5);
};
/** Tuyến, tế bào lót, tế bào thành... hiện ở Bản 2 */
export const epiK = (t: number) => sm(t, T.inner3 - 0.2, 0.6);
export const glandK = (t: number) => sm(t, T.gland - 0.3, 0.7);
export const parietalK = (t: number) => sm(t, T.parietal - 0.3, 0.6);

/* ---------- tô sáng theo lời đọc (0..1) ---------- */
const NEVER = -1e9;
export const hiObl = (t: number) => win(t, T.obl - 0.15, T.circ - 0.1, 0.25);
export const hiCirc = (t: number) => win(t, T.circ - 0.15, T.lon - 0.1, 0.25);
export const hiLon = (t: number) => win(t, T.lon - 0.15, T.squeeze - 0.1, 0.25);
export const hiMuscle = (t: number) => Math.max(win(t, T.squeeze - 0.1, E(2) + 0.2, 0.3), win(t, T.muscle8 - 0.25, T.gland8 - 0.3, 0.3));
export const hiGland = (t: number) => Math.max(win(t, T.gland - 0.15, T.parietal - 0.1, 0.3), win(t, T.gland8 - 0.25, T.four8 - 0.2, 0.3));
export const hiParietal = (t: number) => win(t, T.parietal - 0.15, T.ph3 - 0.2, 0.3);
export const hiMucus = (t: number) =>
  Math.max(win(t, T.mucus4 - 0.15, T.shield4 - 0.1, 0.3), win(t, T.mucus7 - 0.2, T.bic7 + 1.2, 0.3), win(t, T.mucus8 - 0.25, T.tight8 - 0.3, 0.3), win(t, T.mucus15 - 0.25, T.tight15 - 0.25, 0.3));
export const hiJunction = (t: number) =>
  Math.max(win(t, T.tight5 - 0.3, E(5) + 0.2, 0.3), win(t, T.tight8 - 0.25, T.renew8 - 0.3, 0.3), win(t, T.tight15 - 0.25, T.renew15 - 0.3, 0.3));
export const renewK = (t: number) => Math.max(win(t, T.b5 + 0.6, E(6) + 0.4, 0.4), win(t, T.renew8 - 0.25, T.pg8 - 0.3, 0.3), win(t, T.renew15 - 0.25, T.pg15 - 0.3, 0.3));
export const stemHi = (t: number) => win(t, T.stem6 - 0.2, T.push6 - 0.1, 0.3);

/* ---------- lớp nhầy và độ pH ---------- */
/** Độ dày lớp nhầy (1 = bình thường): mọc ra ở Bản 3, mỏng dần khi HP và thuốc giảm đau kháng viêm làm yếu, phục hồi ở s15 */
export const mucusK = (t: number) =>
  kf(
    [
      [T.mucus4 - 0.1, 0],
      [T.mucus4 + 1.1, 1],
      [T.hp10, 1],
      [T.hp10 + 2.4, 0.72],
      [T.block10, 0.72],
      [T.block10 + 3.0, 0.4],
      [T.hurt11 + 1.2, 0.28],
      [S(12), 0.28],
      [T.back15 - 0.3, 0.28],
      [T.back15 + 1.5, 1],
    ],
    t,
  ) + 0.12 * win(t, T.mucus7 - 0.2, T.bic7 + 1.4, 0.4);
/** Ở Bản 4 tạm làm mờ lớp nhầy để thấy rõ mối nối giữa các tế bào */
export const mucusShow = (t: number) => 1 - 0.82 * win(t, T.b4 + 0.5, E(5) + 0.1, 0.5);
/** Dải màu pH trên lớp nhầy (đỏ cam phía lòng, xanh lục phía tế bào) */
export const gradK = (t: number) => sm(t, T.shield4 - 0.3, 1.0);
/** Các hạt axit rơi xuống từ lòng dạ dày */
export const lumenAcidK = (t: number) => sm(t, T.hcl + 0.4, 0.8);
/** Các hạt axit từ tế bào thành đi lên theo ống tuyến */
export const streamK = (t: number) => sm(t, T.hcl - 0.2, 0.5);
export const bicK = (t: number) => sm(t, T.bic4 - 0.2, 0.6);

/* ---------- Bản 6 và phần làm yếu lá chắn ---------- */
export const pgK = (t: number) => sm(t, T.b6 + 0.5, 0.6) * (1 - 0.9 * sm(t, T.block10 - 0.2, 0.9) * (1 - sm(t, T.back15 - 0.1, 0.8)));
export const vesselK = (t: number) => sm(t, T.b6 + 0.2, 0.7);
export const hpK = (t: number) => sm(t, T.hp9 - 0.4, 1.0) * (1 - sm(t, S(12) + 0.1, 0.3)) * (1 - sm(t, T.back15 - 0.3, 0.5));
export const pillK = (t: number) => sm(t, T.drug9 - 0.3, 0.8) * (1 - sm(t, T.block10 + 2.6, 0.9));
/** Vết loét: tế bào lót quanh hố giữa nhỏ lại và đỏ lên, axit rơi sâu hơn */
export const ulcerK = (t: number) => sm(t, T.hurt11 - 0.3, 1.6) * (1 - sm(t, S(12) + 0.1, 0.3));

export const _unused = [NEVER, clamp01];
