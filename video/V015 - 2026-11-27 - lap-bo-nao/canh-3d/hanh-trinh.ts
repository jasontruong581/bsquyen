/* Hành trình của Nô-nô (mạch xuyên suốt) và các thời điểm chung cho cả cảnh, tính từ mốc lời đọc (moc.ts).
   Ngoài khung nhảy vào đứng cạnh bên phải mô hình, nhảy mừng mỗi khi có bộ phận mới nảy vào, lo thức khuya rồi đội mũ ngủ lúc trời tối,
   biến mất khi vào cảnh phóng to (lúc đó Nô-nô là một tế bào trong mạng), quay lại ngủ cạnh mô hình, và thức dậy nhảy mừng lúc chúc mừng. */
import * as THREE from 'three';
import {V} from './giai-phau';
import {S, T, clamp01, sm, smooth} from './moc';
import type {Mood} from './chung';

export const REST = V(1.85, -2.6, 1.6);
const OFF = V(6.6, -3.6, 2.4);

/** Cảnh phóng to vào mạng tế bào thần kinh */
export const STAGE_ON = T.deep - 0.45;
export const STAGE_OFF = S(14) - 0.15;

export const B = {
  in0: T.build + 0.35,
  in1: T.build + 1.35,
  cap0: T.dark + 0.4,
  wake: T.party,
};

/** Các lúc có bộ phận mới nảy vào: Nô-nô nhảy mừng theo */
const JUMPS = [T.skull - 0.3, T.cerebrum - 0.25, T.frontal, T.parietal, T.temporal, T.occipital, T.cerebellum - 0.3, T.stem - 0.3, T.hippo - 0.2, T.meninges, T.vessels];

const hop = (a: THREE.Vector3, b: THREE.Vector3, f: number, h: number) => a.clone().lerp(b, smooth(f)).add(V(0, h * Math.sin(Math.PI * f), 0.3 * Math.sin(Math.PI * f)));

export type NonoState = {p: THREE.Vector3; s: number; mood: Mood; squash: number; tilt: number; cap: boolean; zzz: number; eyeShift: number};

export const nonoAt = (t: number): NonoState => {
  const o: NonoState = {p: REST.clone(), s: 0.9, mood: 'vui', squash: 1, tilt: 0, cap: false, zzz: 0, eyeShift: 0};
  const bob = (a = 0.1, w = 2.8) => a * Math.abs(Math.sin(t * w));
  if (t < B.in0) {
    o.s = 0;
    return o;
  }
  if (t < B.in1) {
    const f = clamp01((t - B.in0) / (B.in1 - B.in0));
    o.p = hop(OFF, REST, f, 1.8);
    o.tilt = 0.5 * (1 - f) * Math.sin(f * 9);
    return o;
  }
  // vào cảnh phóng to: biến mất, rồi quay lại đã ngủ
  if (t > STAGE_ON - 0.25 && t < STAGE_OFF + 0.3) {
    o.s = 0;
    return o;
  }
  let j = 0;
  for (const a of JUMPS) j += 0.32 * Math.sin(Math.PI * clamp01((t - a) / 0.5));
  o.p = REST.clone().add(V(0, bob(0.06) + j, 0));
  if (t >= T.party) {
    o.p = REST.clone().add(V(0, 0.55 * Math.abs(Math.sin((t - T.party) * 4)), 0.3));
    o.s = 1.05;
    return o;
  }
  if (t >= T.energy && t < T.dark) o.mood = 'ngac';
  if (t >= B.cap0) {
    o.cap = true;
    o.mood = 'ngu';
    o.zzz = sm(t, B.cap0, 0.6);
    o.p = REST.clone().add(V(0, bob(0.03, 1.4) * 0.5, 0));
    o.tilt = 0.06 * Math.sin(t * 1.4);
  } else if (t >= T.dark - 0.2) {
    o.mood = 'ngac';
  }
  return o;
};

/* ---------- mô hình thu nhỏ biến mất khi vào cảnh phóng to, rồi trở lại ---------- */
export const modelScale = (t: number) => {
  // hai chiều chồng lên nhau một nhịp ngắn để lúc đổi cảnh khung không bị trống
  const zoom = t < STAGE_OFF - 0.5 ? 1 - sm(t, STAGE_ON - 0.25, 0.4) : sm(t, STAGE_OFF - 0.45, 0.5);
  return Math.max(0.0001, zoom);
};
export const stageScale = (t: number) => {
  if (t < STAGE_ON - 0.15) return 0;
  const a = sm(t, STAGE_ON - 0.15, 0.5);
  const b = 1 - sm(t, STAGE_OFF - 0.5, 0.4);
  return Math.max(0, a * b);
};

/* ---------- ngày và đêm ---------- */
/** 0 = ban ngày, 1 = ban đêm; sáng trở lại khi chúc mừng */
export const night = (t: number) => sm(t, T.dark - 0.3, 1.6) * (1 - sm(t, T.party - 0.2, 1.2));

/* ---------- nhịp chung của cảnh phóng to ---------- */
/** Ngủ sâu (sóng chậm đồng bộ) từ lúc vào cảnh đến chữ REM, rồi REM (xung ngẫu nhiên, nhanh) */
export const DEEP_T0 = STAGE_ON + 0.6;
export const REM_T0 = T.rem - 0.1;
