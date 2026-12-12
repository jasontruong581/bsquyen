/* Cầu nối 4→5 xuyên cửa sổ (phần của khe D V024, chép sửa từ V023): đầu c5-1 máy quay đi qua ô cửa sổ sáng đèn của căn nhà ở cuối c4-8 vào phòng xét nghiệm.
   Khe B vẽ ô cửa của NGÔI NHÀ Ở cuối c4-8 (không phải nhà gan có chấm mắt; tường kem, ô cửa ở giữa khung, ánh sáng ấm #fff3d9) và khung ghép phủ ánh sáng ấm lan ra từ giữa khung ở 20 khung cuối Chương 4,
   kín đúng ở ranh rồi mờ ra trong 16 khung đầu Chương 5 (chuyen-chuong.ts). Ở đây: bức tường có ô cửa lộ ra, rồi phóng nhanh về phía máy quay (ô cửa nở ra tới hết khung) để lộ phòng xét nghiệm.
   Khung đầu của Chương 5 là màu #fff3d9 phủ kín (khớp ánh sáng ấm ở khung cuối bên B). Thuần SVG, không bộ lọc. */
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CUA_SO} from './ch-d-moc';

const MAU_ANH_SANG = '#fff3d9';
const TAM = {x: 960, y: 486}; // tâm ô cửa (giữa khung, hơi cao)
const O = {w: 360, h: 440, r: 26}; // ô cửa ở độ phóng 1
const K_CUOI = 7.2; // hệ số phóng cuối: ô cửa phủ hết khung

/** hệ số phóng của tường tại giây t (1 ở đầu, K_CUOI ở cuối); nở theo hàm mũ để cảm giác tiến đều */
export const heSoCuaSo = (t: number) => {
  const u = clamp01((t - CUA_SO.tu) / CUA_SO.dai);
  return Math.exp(Math.log(K_CUOI) * smooth(u));
};
/** lớp ánh sáng ấm trong ô cửa: dày lúc đầu, tan dần khi ô cửa đã nở rộng */
export const doDacAnhSang = (t: number) => 1 - smooth(clamp01(((t - CUA_SO.tu) / CUA_SO.dai) * 1.15));
export const conCuaSo = (t: number) => t < CUA_SO.tu + CUA_SO.dai + 0.04;

export const CuaSoXuyen = ({t}: {t: number}) => {
  if (!conCuaSo(t)) return null;
  const s = heSoCuaSo(t);
  const day = doDacAnhSang(t);
  const x0 = TAM.x - O.w / 2;
  const y0 = TAM.y - O.h / 2;
  const lo = `M ${x0 + O.r} ${y0} H ${x0 + O.w - O.r} A ${O.r} ${O.r} 0 0 1 ${x0 + O.w} ${y0 + O.r} V ${y0 + O.h - O.r} A ${O.r} ${O.r} 0 0 1 ${x0 + O.w - O.r} ${y0 + O.h} H ${x0 + O.r} A ${O.r} ${O.r} 0 0 1 ${x0} ${y0 + O.h - O.r} V ${y0 + O.r} A ${O.r} ${O.r} 0 0 1 ${x0 + O.r} ${y0} Z`;
  const nhieu = 4300;
  const tuong = `M ${TAM.x - nhieu} ${TAM.y - nhieu} H ${TAM.x + nhieu} V ${TAM.y + nhieu} H ${TAM.x - nhieu} Z`;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {/* ánh sáng ấm nằm sau bức tường: chỉ lộ qua ô cửa */}
      <rect width={1920} height={1080} fill={MAU_ANH_SANG} opacity={day} />
      <g transform={`translate(${TAM.x} ${TAM.y}) scale(${s}) translate(${-TAM.x} ${-TAM.y})`}>
        <path d={`${tuong} ${lo}`} fillRule="evenodd" fill="#fff4dc" />
        {/* ván ốp ngang mờ trên tường */}
        {Array.from({length: 22}, (_, i) => (
          <path key={i} d={`M ${TAM.x - 1400} ${TAM.y - 660 + i * 60} H ${TAM.x + 1400}`} stroke="#ecd9b4" strokeWidth={3} opacity={0.5} />
        ))}
        {/* khung cửa sổ gỗ và bệ cửa */}
        <path d={lo} fill="none" stroke="#c99a63" strokeWidth={20} strokeLinejoin="round" />
        <path d={lo} fill="none" stroke="#123b63" strokeWidth={5} strokeLinejoin="round" />
        <rect x={x0 - 34} y={y0 + O.h + 8} width={O.w + 68} height={24} rx={10} fill="#e7c38f" stroke="#123b63" strokeWidth={5} />
        {/* thanh chia ô cửa mờ đi khi máy quay tới gần */}
        <g opacity={(1 - smooth(clamp01((t - CUA_SO.tu) / (CUA_SO.dai * 0.6)))) * 0.9}>
          <path d={`M ${TAM.x} ${y0} V ${y0 + O.h} M ${x0} ${TAM.y} H ${x0 + O.w}`} stroke="#c99a63" strokeWidth={9} />
        </g>
      </g>
    </svg>
  );
};
