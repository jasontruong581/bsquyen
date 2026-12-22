/* Máy quay một mạch của V034 (khuôn "bên trong cơ thể"): bay liên tục qua cùng một thế giới, không cắt cảnh.
   Thế giới (đơn vị tuỳ ý, y lên): mặt trong dạ dày ở y = 0 (tế bào lót), lớp nhầy tới y = 5, axit phía trên;
   khoang dạ dày là vòm cầu bán kính 140 tâm (0, 40, 0); thực quản đi thẳng đứng từ đỉnh vòm (y 178) lên y 296; mâm cơm ở mặt bàn y 296.
   Mở đầu và kết thúc cùng một khung (cận cảnh HP) để video lặp tròn. Mỗi mốc: [t, phương vị, góc nâng, khoảng cách, x, y, z điểm nhìn]. */
import * as THREE from 'three';
import {makeCamera, type CamKey} from '../../src/common/camera-hermite';
import {S, T, E, timeline} from './moc';
import {HOOK_HP, heroAt} from './nhan-vat';

const H = HOOK_HP;
const hookKey = (t: number, az = 28, d = 15): CamKey => [t, az, 8, d, H.x, H.y, H.z];
const tube = (t: number, y: number, az: number): CamKey => [t, az, 80, 9, 0, y, 0];

const KEYS: CamKey[] = [
  hookKey(0, 28, 15),
  hookKey(T.axit, 40, 12.5),
  [E(2), 52, 14, 13, H.x, H.y + 0.5, H.z],
  // s3 tua lại: quay ngược đường bay, vọt lên qua khoang và thực quản về mâm cơm
  [T.tua + 0.35, 60, 30, 26, 0, 14, 0],
  [T.tua + 0.8, 70, 60, 70, 0, 110, 0],
  tube(T.tua + 1.15, 240, 80),
  [S(4) - 0.05, 100, 52, 62, 0, 298, 0],
  // s4 mâm cơm: trôi chậm vòng quanh
  [T.cham, 130, 46, 52, 0, 298, 0],
  [T.dua + 0.6, 160, 54, 40, 0, 299, 0],
  [S(5), 176, 70, 22, 0, 299.5, 0],
  // s5 lao xuống chén nước chấm, vào thực quản bám theo HP (mốc lấy từ chính đường đi của HP)
  [T.nuocBot + 0.1, 182, 84, 9, 0, 300, 0],
  ...[0.3, 0.55, 0.8, 1].map((k, i): CamKey => {
    const t = T.nuocBot + 0.1 + (E(5) - 0.05 - T.nuocBot - 0.1) * k;
    return tube(t, heroAt(t).pos.y, 190 + i * 6);
  }),
  // s6 ra khoang dạ dày: bám theo HP rơi xuống, vi khuẩn khác tan quanh nó
  ...[0.25, 0.5, 0.75].map((k, i): CamKey => {
    const t = E(5) + (T.biKip + 0.3 - E(5)) * k;
    const p = heroAt(t).pos;
    return [t, 210 + i * 5, 40 - i * 10, 30 - i * 5, p.x, p.y, p.z];
  }),
  [T.biKip + 0.3, 228, 12, 13, 0, 11, 0],
  // s7 hai bí kíp: bám theo HP
  [T.trungHoa + 0.2, 238, 10, 11, 0, 10, 0],
  [T.hai, 252, 8, 10.5, 0, 9.5, 0],
  [T.nhay, 272, 14, 11, 0, 4.2, 0],
  // s8 bám vào tế bào lót, ở lì nhiều năm: lùi ra thấy cả đàn
  [T.bam + 0.3, 290, 22, 10, 0, 2.2, 0],
  [T.nhieuNam + 0.3, 305, 34, 18, 0, 2, 0],
  // s9 viêm âm ỉ: nhìn chếch xuống cho thấy vùng đỏ lan rộng
  [T.viem + 0.5, 318, 48, 24, 0, 1, 0],
  // s10-s11 hiểu lầm: trôi chậm, nghiêm
  [S(10) + 1.5, 330, 40, 30, 0, 2, 0],
  [S(11) + 1.0, 342, 30, 24, 0, 2, 0],
  // s12 tin vui: test hơi thở, thuốc rơi xuống, HP tan
  [T.thoi + 0.5, 352, 18, 17, 0, 5, 0],
  [T.dieuTri + 0.8, 362, 22, 24, 0, 7, 0],
  [T.kiemTra + 0.6, 372, 30, 22, 0, 3, 0],
  // s13 niêm mạc lành lại
  [S(13) + 2.0, 384, 36, 26, 0, 1.5, 0],
  // s14 khi nào đi khám: lùi xa, xoay chậm
  [S(14) + 3.5, 400, 44, 44, 0, 2, 0],
  [E(14), 412, 48, 60, 0, 4, 0],
  // s15 hơn nửa thế giới: lùi hẳn ra khoang, cả mặt niêm mạc lấm tấm HP; "Có thể là bạn": sà về đúng khung mở đầu
  [T.theGioi + 0.6, 425, 58, 150, 0, 10, 0],
  [T.coThe - 0.1, 432, 52, 120, 0, 8, 0],
  [T.coThe + 1.3, 382, 12, 17, H.x, H.y, H.z],
  hookKey(T.follow + 0.6, 386, 15),
  hookKey(timeline.total, 388, 15), // 388 = 28 + 360: khung cuối trùng khung đầu
];
// Giọng thật có thể đổi nhịp: giữ các mốc tăng dần (cách nhau ít nhất 0,05 s) để spline không gãy
for (let i = 1; i < KEYS.length; i++) if (KEYS[i][0] < KEYS[i - 1][0] + 0.05) KEYS[i][0] = KEYS[i - 1][0] + 0.05;

export const {cameraAt, project, distAt} = makeCamera(KEYS, 34, 0.26);

/** Đặt camera three.js theo thời gian t */
export const configureCamera = (cam: THREE.PerspectiveCamera, t: number) => {
  const c = cameraAt(t);
  cam.position.copy(c.eye);
  cam.quaternion.copy(c.quat);
  if (cam.fov !== c.fov) {
    cam.fov = c.fov;
    cam.updateProjectionMatrix();
  }
  cam.updateMatrixWorld(true);
};

/** Camera đang ở khu nào: 'mam' (trên mặt bàn), 'ong' (trong thực quản), 'khoang' (trong dạ dày) */
export const zoneAt = (t: number): 'mam' | 'ong' | 'khoang' => {
  const y = cameraAt(t).eye.y;
  if (y > 299.2) return 'mam';
  if (y > 176) return 'ong';
  return 'khoang';
};
