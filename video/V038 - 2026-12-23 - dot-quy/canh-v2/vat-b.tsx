/* Vật vẽ riêng của khe B (Chương 2 BE-FAST): màu và chữ cái sáu dấu hiệu, huy hiệu chữ cái, vòng xoáy chóng mặt, vòng phần trăm, dải theo dõi sáu chữ.
   Đồ đạc, điện thoại, đồng hồ, mắt… nằm ở vat-b2.tsx; người và phòng ở ve-giau.tsx. Toạ độ khung 1920x1080 (khi đặt trong <Svg>). */
import {FONT, an, hien} from './ve-chung';

export const CHU_CAI = ['B', 'E', 'F', 'A', 'S', 'T'];
export const MAU_CHU = ['#3b7dd8', '#8a5bbf', '#e07a2f', '#3d8b4f', '#d6568a', '#d6452f'];

/** Huy hiệu chữ cái tròn trong hộp 100x100 (dùng làm biểu tượng đầu thẻ thông tin) */
export const BieuTuongChu = ({i}: {i: number}) => (
  <g>
    <circle r={46} fill={MAU_CHU[i]} />
    <circle r={46} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
    <text y={4} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={62} fill="#fff">
      {CHU_CAI[i]}
    </text>
  </g>
);

/** Huy hiệu tròn chỉ có chữ (bảng so sánh c2-8) */
export const HuyHieuNho = ({x, y, r = 54, i, sang = 1, vien}: {x: number; y: number; r?: number; i: number; sang?: number; vien?: string}) => (
  <g transform={`translate(${x} ${y})`} opacity={sang}>
    {vien && <circle r={r + 14} fill="none" stroke={vien} strokeWidth={8} strokeDasharray="3 14" strokeLinecap="round" />}
    <circle r={r} fill="#000" opacity={0.1} cy={6} />
    <circle r={r} fill={MAU_CHU[i]} stroke="#fff" strokeWidth={6} />
    <text y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={r * 1.1} fill="#fff">
      {CHU_CAI[i]}
    </text>
  </g>
);

/** Vòng xoáy chóng mặt (xoay chậm), gốc ở tâm xoáy */
export const XoayChongMat = ({t, r = 64, mau = '#8a5bbf', day = 9}: {t: number; r?: number; mau?: string; day?: number}) => {
  const pts: string[] = [];
  for (let a = 0; a <= 4 * Math.PI; a += 0.25) {
    const rr = 6 + (r - 6) * (a / (4 * Math.PI));
    pts.push(`${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <g transform={`rotate(${t * 140})`}>
      <polyline points={pts.join(' ')} fill="none" stroke={mau} strokeWidth={day} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Vòng tròn: phần `phan` (0..1) tô màu, nền xám; tâm gốc */
export const VongPhanTram = ({phan, r = 100, rong = 38, mau = '#e0623d'}: {phan: number; r?: number; rong?: number; mau?: string}) => {
  const C = 2 * Math.PI * r;
  return (
    <g>
      <circle r={r} fill="none" stroke="#eadfc8" strokeWidth={rong} />
      <circle r={r} fill="none" stroke={mau} strokeWidth={rong} strokeDasharray={`${C * phan} ${C}`} strokeLinecap="round" transform="rotate(-90)" />
      <circle r={r - rong / 2 - 4} fill="#fffaf2" />
    </g>
  );
};

/* ---------- dải theo dõi sáu chữ ---------- */
/** Dải nhỏ ở đỉnh vùng hình (y ~ 213): chữ đang nói sáng và to, chữ đã qua mờ màu, chữ chưa tới xám.
 *  `moc[i]` giây chữ i bắt đầu; `vao`/`ra` giây dải hiện và ẩn. Vẽ trên khung, KHÔNG chịu camera của bảng cảnh. */
export const TheoDoi = ({t, moc, vao, ra}: {t: number; moc: number[]; vao: number; ra: number}) => {
  const op = hien(t, vao, 0.4) * an(t, ra, 0.4);
  if (op <= 0) return null;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: op}}>
      <rect x={560} y={166} width={800} height={94} rx={47} fill="#fffaf2" opacity={0.7} stroke="#e7d6b8" strokeWidth={4} />
      {CHU_CAI.map((c, i) => {
        const x = 960 + (i - 2.5) * 120;
        const tuLuc = moc[i];
        const denLuc = i + 1 < moc.length ? moc[i + 1] : ra;
        const dang = hien(t, tuLuc, 0.35) * an(t, denLuc, 0.35);
        const da = t >= tuLuc;
        const sc = 1 + 0.3 * dang;
        const mau = da ? MAU_CHU[i] : '#d9ceb6';
        return (
          <g key={c} transform={`translate(${x} 213) scale(${sc})`} opacity={da ? 0.55 + 0.45 * dang : 1}>
            {dang > 0.05 && <circle r={31} fill="none" stroke={mau} strokeWidth={5} opacity={0.5 * dang} transform="scale(1.18)" />}
            <circle r={31} fill={mau} stroke="#fff" strokeWidth={4} />
            <text y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={38} fill={da ? '#fff' : '#9b8a6d'}>
              {c}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
