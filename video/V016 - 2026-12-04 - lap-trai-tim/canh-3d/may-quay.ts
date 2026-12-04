/* Camera một mạch của V016: nhìn toàn tim (xoay chậm) → áp sát khối cơ và xoay sang bên lúc dựng vách → lùi về nhìn tâm nhĩ, tâm thất → áp sát mặt cắt thành dày
   (thẳng từ phía trước) → áp sát từng van (ba lá, hai lá, hai van ở cửa ra) → lùi, quét ngang các ống lớn → vòng quanh tim theo mạch vành → áp sát nút xoang
   → toàn cảnh dòng máu → lùi xa, đẩy tim lên phần trên khung để dành chỗ cho bảng số liệu và thói quen → toàn cảnh lúc chúc mừng.
   Mỗi mốc: [t, phương vị (độ), góc nâng (độ), khoảng cách, x, y, z của điểm nhìn]. Mốc lặp liền nhau để camera đứng yên. */
import {makeCamera, type CamKey} from '../../src/common/camera-hermite';
import {VALVES, V, heartToWorld} from './giai-phau';
import {S, T} from './moc';

const w = (x: number, y: number, z: number) => {
  const p = heartToWorld(V(x, y, z));
  return [p.x, p.y, p.z] as const;
};
const k = (t: number, az: number, el: number, d: number, tg: readonly number[]): CamKey => [t, az, el, d, tg[0], tg[1], tg[2]];
const mid = (a: readonly number[], b: readonly number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2] as const;

const HOOK = [-0.75, -0.45, 0] as const;
const VENT = w(0.0, -0.8, 0.3);
const UPPER = w(0.0, 0.6, 0.0);
const FULL = w(0.0, 1.2, 0.0);
const CUT = w(0.3, -0.5, 0.4);
const TRI = w(VALVES.tri.c.x, VALVES.tri.c.y, VALVES.tri.c.z);
const MIT = w(VALVES.mit.c.x, VALVES.mit.c.y, VALVES.mit.c.z);
const PUL_AOR = mid(w(VALVES.pul.c.x, VALVES.pul.c.y, VALVES.pul.c.z), w(VALVES.aor.c.x, VALVES.aor.c.y, VALVES.aor.c.z));
const NODE = w(-1.4, 2.4, 0.5);
/** Tim nằm ở phần trên khung, chừa phần dưới cho bảng */
const COMPACT = [FULL[0] - 0.2, FULL[1] - 1.05, FULL[2]] as const;

const KEYS: CamKey[] = [
  k(0, -8, 5, 27, HOOK),
  k(3.4, -4, 5, 27, HOOK),
  k(S(2) + 0.2, 2, 6, 19.5, VENT),
  k(T.oneCavity, 6, 7, 19, VENT),
  k(T.septum - 0.3, 14, 6, 19, VENT),
  k(T.leftSide, 20, 7, 19, VENT),
  k(S(4), 8, 10, 21.5, UPPER),
  k(S(5) + 0.5, -8, 6, 21.5, UPPER),
  k(S(5) + 3.2, -4, 5, 21.5, UPPER),
  k(T.thickQ - 0.5, 0, 3, 19.5, CUT),
  k(T.thick + 0.8, 3, 1, 18, CUT),
  k(S(7) - 0.4, 3, 2, 18.5, CUT),
  k(S(7) + 0.6, -14, 32, 12, TRI),
  k(S(8) - 0.5, -10, 32, 12.5, TRI),
  k(S(8) + 0.5, 12, 32, 12, MIT),
  k(S(9) - 0.5, 12, 32, 12.5, MIT),
  k(S(9) + 0.5, 0, 30, 14, PUL_AOR),
  k(S(10) - 0.6, 0, 30, 14.5, PUL_AOR),
  k(S(10) + 1.4, -10, 12, 25, FULL),
  k(T.venaCava, 8, 10, 25, FULL),
  k(S(11), -12, 8, 25, FULL),
  k(T.coronary + 0.8, -26, 6, 24, FULL),
  k(T.coronary + 2.4, 0, 5, 24, FULL),
  k(S(12) - 0.3, 22, 6, 24.5, FULL),
  k(S(12) + 0.4, -6, 8, 23.5, NODE),
  k(T.signal + 1.2, -8, 8, 24, NODE),
  k(T.beat - 0.4, 0, 8, 26, FULL),
  k(S(13) + 0.2, -4, 6, 30.5, FULL),
  k(S(13) + 4, -6, 5, 30.5, FULL),
  k(S(14) + 0.5, 5, 6, 30.5, FULL),
  k(S(14) + 6, 8, 6, 30, FULL),
  k(S(15) + 0.2, 4, 7, 35, COMPACT),
  k(S(16) + 8, 6, 8, 35, COMPACT),
  k(T.party - 0.6, 4, 7, 35, COMPACT),
  k(T.party + 1.4, 0, 8, 28.5, [FULL[0] - 0.8, FULL[1] - 0.2, FULL[2]]),
  k(T.party + 8, 0, 8, 28.5, [FULL[0] - 0.8, FULL[1] - 0.2, FULL[2]]),
];

export const {cameraAt, project} = makeCamera(KEYS, 32, 0.26);
