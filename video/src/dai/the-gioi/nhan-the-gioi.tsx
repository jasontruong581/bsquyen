/* Nhãn gắn vào toạ độ thế giới: một chấm ở vật, đường dẫn vẽ dần, chữ nảy lên; đi theo máy quay (vị trí tính qua toScreen).
   Đặt trong một <svg width=1920 height=1080> phủ lên cảnh. Sống 1,5-3 giây; tối đa 2 nhãn cùng lúc (kiểm bằng nhanDongThoiToiDa). */
import {FONT} from '../../common/overlays';
import {MAU} from '../layout-ngang';
import {clamp01, smooth, toScreen, type Cam, type Pt} from './the-gioi-math';

const KEM = '#fbf1e1';

export const NhanTheGioi = ({
  t,
  cam,
  home,
  f = 1,
  mucTieu,
  lech,
  text,
  tu,
  den,
  mau = MAU.navy,
  coChu = 46,
}: {
  t: number;
  cam: Cam;
  home: Pt;
  /** hệ số thị sai của lớp chứa vật được gắn nhãn (mặc định lớp chủ thể) */
  f?: number;
  /** vị trí vật theo thời gian (toạ độ thế giới); hằng số thì đứng yên, hàm thì nhãn đi theo vật */
  mucTieu: Pt | ((t: number) => Pt);
  /** nhãn nằm cách vật bao nhiêu px trên màn hình */
  lech: Pt;
  text: string;
  tu: number;
  den: number;
  mau?: string;
  coChu?: number;
}) => {
  if (t < tu || t > den) return null;
  const vao = smooth(clamp01((t - tu) / 0.45));
  const ra = 1 - smooth(clamp01((t - (den - 0.35)) / 0.35));
  const a = vao * ra;
  if (a <= 0.001) return null;
  const mt = typeof mucTieu === 'function' ? mucTieu(t) : mucTieu;
  const s = toScreen(mt, cam, f, home);
  // nhãn không tràn khỏi vùng an toàn: dịch chỗ đặt chữ, đầu đường dẫn vẫn bám vật
  const lx = Math.max(150, Math.min(1770, s.x + lech.x));
  const ly = Math.max(190, Math.min(900, s.y + lech.y));
  const veDan = smooth(clamp01((t - tu) / 0.4));
  const chuA = smooth(clamp01((t - tu - 0.2) / 0.3));
  const anchor = lech.x >= 0 ? 'start' : 'end';
  const tx = lx + (lech.x >= 0 ? 10 : -10);
  const pulse = 1 + 0.25 * Math.sin((t - tu) * 5);
  return (
    <g opacity={ra}>
      <line x1={s.x} y1={s.y} x2={s.x + (lx - s.x) * veDan} y2={s.y + (ly - s.y) * veDan} stroke={KEM} strokeWidth={9} strokeLinecap="round" />
      <line x1={s.x} y1={s.y} x2={s.x + (lx - s.x) * veDan} y2={s.y + (ly - s.y) * veDan} stroke={mau} strokeWidth={4} strokeLinecap="round" />
      <circle cx={s.x} cy={s.y} r={12 * pulse} fill={KEM} />
      <circle cx={s.x} cy={s.y} r={7} fill={mau} />
      <text
        x={tx}
        y={ly + 14 + (1 - chuA) * 12}
        textAnchor={anchor}
        fontFamily={FONT}
        fontWeight={800}
        fontSize={coChu}
        fill={mau}
        stroke={KEM}
        strokeWidth={10}
        strokeLinejoin="round"
        paintOrder="stroke"
        opacity={chuA}
      >
        {text}
      </text>
    </g>
  );
};
