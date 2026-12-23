/* Vật vẽ riêng của khe A (Chương 0, 1, 7) của V038: bữa cơm tối, người có khuôn mặt xệ một bên, đồng hồ, điện thoại, huy hiệu chữ BE-FAST,
   máy chụp, cảnh phục hồi chức năng. Mọi vật vẽ quanh gốc (0, 0); đặt bằng <g transform="translate(x y) scale(s)">. */
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CAM, DO, FONT, KEM, NAVY, XANH_LA} from './ve-chung';

export const DA = '#f4d2b4';
export const TOC = '#5b3a29';
const AO = ['#8fb3d9', '#e9a48e', '#a9cfa4', '#f0c777'];

/** Người ngồi (từ ngực lên) có khuôn mặt: `xe` 0..1 là độ xệ của một bên mặt (khoé miệng và mí mắt bên trái hình). Tâm ở giữa đầu. */
export const NguoiMat = ({s = 1, xe = 0, ao = AO[0], tuoi = 'gia'}: {s?: number; xe?: number; ao?: string; tuoi?: 'gia' | 'tre'}) => {
  const x = smooth(clamp01(xe));
  return (
    <g transform={`scale(${s})`}>
      <path d="M -105 190 C -105 70, 105 70, 105 190 Z" fill={ao} />
      <rect x={-22} y={46} width={44} height={40} rx={14} fill={DA} />
      <circle cx={0} cy={0} r={78} fill={DA} />
      <path d={tuoi === 'gia' ? 'M -76 -14 C -72 -74, 72 -74, 76 -14 C 56 -44, -56 -44, -76 -14 Z' : 'M -80 -4 C -80 -86, 80 -86, 80 -4 C 60 -48, -60 -48, -80 -4 Z'} fill={tuoi === 'gia' ? '#cfc9c2' : TOC} />
      {/* mắt: bên trái hình sụp mí khi xệ */}
      <ellipse cx={-30} cy={-4 + 7 * x} rx={8} ry={9 - 4 * x} fill={NAVY} />
      <ellipse cx={30} cy={-4} rx={8} ry={9} fill={NAVY} />
      <path d={`M -50 ${-22 + 6 * x} Q -30 ${-32 + 6 * x} -12 ${-22 + 4 * x}`} stroke={TOC} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M 12 -22 Q 30 -32 50 -22" stroke={TOC} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* miệng: cười cân đối -> xệ một bên */}
      <path d={`M -30 ${30 + 24 * x} Q -4 ${54 + 8 * x} 30 ${28 - 6 * x}`} stroke={DO} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Khuôn mặt lớn dùng cho dấu hiệu "F": cân đối hoặc xệ (cùng `xe` như trên) */
export const MatLon = ({s = 1, xe = 0}: {s?: number; xe?: number}) => <NguoiMat s={s} xe={xe} ao="#f0c777" />;

/** Đũa (hai chiếc) quanh gốc; `p` 0..1: cầm trên tay -> rơi (xoay và rơi xuống) */
export const Dua = ({p = 0}: {p?: number}) => {
  const u = smooth(clamp01(p));
  const rot = 18 + 70 * u;
  const dy = 420 * u * u;
  return (
    <g transform={`translate(0 ${dy}) rotate(${rot})`} opacity={1 - 0.6 * clamp01((p - 0.8) / 0.2)}>
      <rect x={-6} y={-80} width={10} height={170} rx={5} fill="#b97a4a" transform="rotate(-6)" />
      <rect x={8} y={-80} width={10} height={170} rx={5} fill="#c98c5a" transform="rotate(4)" />
    </g>
  );
};

/** Bàn ăn nhìn thẳng (mặt bàn + chân + ba bát), rộng khoảng 1300. Gốc ở giữa mặt bàn. */
export const BanAn = ({t = 0}: {t?: number}) => (
  <g>
    <rect x={-640} y={-6} width={1280} height={46} rx={20} fill="#d9a86f" />
    <rect x={-640} y={-6} width={1280} height={14} rx={7} fill="#e8c18c" />
    <rect x={-560} y={40} width={34} height={150} rx={10} fill="#c28f58" />
    <rect x={526} y={40} width={34} height={150} rx={10} fill="#c28f58" />
    {[-380, -60, 280].map((x, i) => (
      <g key={i} transform={`translate(${x} -6)`}>
        <path d="M -70 0 C -70 -56, 70 -56, 70 0 Z" fill="#fffaf2" stroke="#e1cfae" strokeWidth={5} />
        <ellipse cx={0} cy={-4} rx={62} ry={9} fill="#f6e7c8" />
        <g opacity={0.5} stroke="#e1cfae" strokeWidth={5} strokeLinecap="round" fill="none">
          <path d={`M -16 -70 C -30 -${96 + 6 * Math.sin(t * 1.5 + i)}, 0 -${112 + 6 * Math.sin(t * 1.5 + i)}, -12 -140`} />
          <path d={`M 18 -70 C 4 -${100 + 6 * Math.sin(t * 1.3 + i)}, 34 -${116 + 6 * Math.sin(t * 1.3 + i)}, 20 -144`} />
        </g>
      </g>
    ))}
  </g>
);

/** Bát cơm có cơm vun và đôi đũa gác (gốc ở đáy bát) */
export const BatCom = ({dua = true, s = 1}: {dua?: boolean; s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={62} ry={10} fill="url(#vg-bong)" />
    <path d="M -20 0 L 20 0 L 16 -10 L -16 -10 Z" fill="#e7dcc9" />
    <path d="M -56 -46 C -52 -14, -28 -8, 0 -8 C 28 -8, 52 -14, 56 -46 Z" fill="#fffaf2" stroke="#d9c9ad" strokeWidth={3} />
    <path d="M -54 -36 C -40 -26, 40 -26, 54 -36" stroke="#5b8fd1" strokeWidth={4} fill="none" opacity={0.75} />
    <ellipse cx={0} cy={-46} rx={56} ry={10} fill="#f3ece0" />
    <path d="M -46 -48 C -40 -78, 40 -78, 46 -48 Z" fill="#fffdf8" />
    <g fill="#efe6d6">
      {[-24, -8, 10, 26, -14, 4, 18].map((x, i) => (
        <ellipse key={i} cx={x} cy={-54 - (i > 3 ? 12 : 0)} rx={4} ry={2.5} />
      ))}
    </g>
    {dua && (
      <g>
        <rect x={-70} y={-58} width={150} height={6} rx={3} fill="#b97a4a" transform="rotate(-8)" />
        <rect x={-66} y={-50} width={150} height={6} rx={3} fill="#c98c5a" transform="rotate(-5)" />
      </g>
    )}
  </g>
);

/** Đĩa thức ăn (gốc ở đáy đĩa): 'ca' cá kho, 'rau' rau xanh, 'canh' nồi canh bốc hơi */
export const DiaMon = ({loai, t = 0}: {loai: 'ca' | 'rau' | 'canh'; t?: number}) => (
  <g>
    <ellipse cx={0} cy={4} rx={110} ry={14} fill="url(#vg-bong)" />
    {loai === 'canh' ? (
      <g>
        <path d="M -84 -70 C -84 -10, -60 0, 0 0 C 60 0, 84 -10, 84 -70 Z" fill="#c9733f" />
        <path d="M 84 -70 C 84 -10, 60 0, 0 0 C 40 -6, 66 -20, 70 -70 Z" fill="#000" opacity={0.12} />
        <ellipse cx={0} cy={-70} rx={84} ry={16} fill="#e9b45a" />
        <ellipse cx={0} cy={-70} rx={72} ry={11} fill="#f2c977" />
        {[-34, 0, 30].map((x, i) => (
          <ellipse key={i} cx={x} cy={-71} rx={12} ry={4} fill="#6aa35f" />
        ))}
        <rect x={-104} y={-66} width={22} height={10} rx={5} fill="#a85e30" />
        <rect x={82} y={-66} width={22} height={10} rx={5} fill="#a85e30" />
        <g fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={6} strokeLinecap="round">
          {[-30, 4, 36].map((x, i) => (
            <path key={i} d={`M ${x} -92 C ${x - 18} ${-120 - 6 * Math.sin(t * 1.4 + i)}, ${x + 16} ${-146 - 6 * Math.sin(t * 1.2 + i)}, ${x - 4} ${-176 - 4 * Math.sin(t + i)}`} opacity={0.5 + 0.3 * Math.sin(t * 1.5 + i * 2)} />
          ))}
        </g>
      </g>
    ) : (
      <g>
        <ellipse cx={0} cy={-6} rx={100} ry={22} fill="#fffaf2" stroke="#d9c9ad" strokeWidth={3} />
        <ellipse cx={0} cy={-10} rx={80} ry={15} fill="#f3ece0" />
        {loai === 'ca' ? (
          <g>
            <path d="M -60 -16 C -40 -40, 30 -40, 50 -18 L 74 -34 L 70 -6 L 50 -12 C 30 6, -40 6, -60 -16 Z" fill="#c9733f" stroke="#a85e30" strokeWidth={3} />
            <path d="M -20 -30 L -14 -6 M 0 -32 L 6 -4 M 20 -30 L 26 -8" stroke="#a85e30" strokeWidth={3} />
            <ellipse cx={-30} cy={-26} rx={16} ry={4} fill="#fff" opacity={0.3} />
          </g>
        ) : (
          <g>
            {[-50, -26, 0, 24, 48, -36, -10, 14, 38].map((x, i) => (
              <ellipse key={i} cx={x} cy={-18 - (i > 4 ? 12 : 0)} rx={20} ry={9} fill={i % 2 ? '#6aa35f' : '#7fb36f'} transform={`rotate(${(i * 37) % 60 - 30} ${x} ${-18 - (i > 4 ? 12 : 0)})`} />
            ))}
            <circle cx={-14} cy={-34} r={5} fill="#e06a4a" />
            <circle cx={20} cy={-30} r={5} fill="#e06a4a" />
          </g>
        )}
      </g>
    )}
  </g>
);

/** Bàn ăn gỗ nhìn hơi từ trên: mặt bàn hình thang (mép sau y=-80, mép trước y=0), mép dày, chân bàn. Gốc ở giữa mép trước. Rộng mép trước 2*nua. */
export const BanAnPhoiCanh = ({nua = 640}: {nua?: number}) => {
  const sau = nua * 0.88;
  return (
    <g>
      <ellipse cx={0} cy={250} rx={nua + 60} ry={40} fill="url(#vg-bong)" />
      {[-nua + 60, nua - 60, -sau + 50, sau - 50].map((x, i) => (
        <g key={i}>
          <rect x={x - 18} y={i < 2 ? 36 : -30} width={36} height={i < 2 ? 220 : 210} rx={10} fill={i < 2 ? '#a8733f' : '#94643a'} />
          {i < 2 && <rect x={x - 12} y={40} width={8} height={210} rx={4} fill="#fff" opacity={0.15} />}
        </g>
      ))}
      <path d={`M ${-sau} -80 L ${sau} -80 L ${nua} 0 L ${-nua} 0 Z`} fill="url(#vg-go)" />
      <g stroke="#b17a45" strokeWidth={2.5} opacity={0.5} fill="none">
        <path d={`M ${-sau + 40} -60 C -200 -64, 200 -54, ${sau - 30} -62`} />
        <path d={`M ${-nua + 60} -26 C -300 -30, 260 -20, ${nua - 60} -28`} />
        <path d={`M ${-sau + 120} -44 C -100 -46, 100 -40, ${sau - 120} -44`} />
      </g>
      <path d={`M ${-sau} -80 L ${sau} -80`} stroke="#e8c18c" strokeWidth={5} />
      <rect x={-nua} y={0} width={nua * 2} height={40} rx={8} fill="#a8733f" />
      <rect x={-nua} y={0} width={nua * 2} height={8} rx={4} fill="#d6a26b" />
    </g>
  );
};

/** Đồng hồ treo tường lớn (bán kính r): kim phút quay theo `t`, kim giờ chậm. `qua` 0..1 tô cung "thời gian đã qua" màu cam. */
export const DongHoLon = ({r = 200, t = 0, qua = 0}: {r?: number; t?: number; qua?: number}) => {
  const phut = (t * 40) % 360;
  const gio = (t * 40) / 12;
  const cung = (a: number) => {
    const x = r * 0.86 * Math.sin((a * Math.PI) / 180);
    const y = -r * 0.86 * Math.cos((a * Math.PI) / 180);
    return [x, y];
  };
  const [ex, ey] = cung(Math.max(1, 359 * qua));
  return (
    <g>
      <circle r={r} fill="#fffaf2" stroke={NAVY} strokeWidth={r * 0.06} />
      {qua > 0 && <path d={`M 0 0 L 0 ${-r * 0.86} A ${r * 0.86} ${r * 0.86} 0 ${qua > 0.5 ? 1 : 0} 1 ${ex} ${ey} Z`} fill={CAM} opacity={0.35} />}
      {Array.from({length: 12}, (_, i) => (
        <line key={i} x1={0} y1={-r * 0.86} x2={0} y2={-r * (i % 3 === 0 ? 0.7 : 0.78)} stroke={NAVY} strokeWidth={r * (i % 3 === 0 ? 0.045 : 0.03)} strokeLinecap="round" transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={NAVY} strokeWidth={r * 0.06} strokeLinecap="round" transform={`rotate(${gio})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.74} stroke={DO} strokeWidth={r * 0.04} strokeLinecap="round" transform={`rotate(${phut})`} />
      <circle r={r * 0.06} fill={NAVY} />
    </g>
  );
};

/** Điện thoại đứng; `so` là dòng chữ trên màn hình (vd "115") */
export const DienThoaiLon = ({s = 1, so = '115', sang = 1}: {s?: number; so?: string; sang?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={300} rx={26} fill={NAVY} />
    <rect x={-68} y={-128} width={136} height={250} rx={14} fill={sang > 0 ? '#fffaf2' : '#2d3f55'} />
    <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill={DO}>{so}</text>
    <circle cx={0} cy={134} r={9} fill="#2d3f55" />
  </g>
);

/** Huy hiệu tròn chữ cái BE-FAST (r = bán kính) */
export const HuyHieu = ({chu, mau, r = 60, op = 1, sang = 1}: {chu: string; mau: string; r?: number; op?: number; sang?: number}) => (
  <g opacity={op * (0.35 + 0.65 * sang)}>
    <circle r={r} fill={mau} stroke={KEM} strokeWidth={r * 0.1} />
    <text x={0} y={r * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 1.0} fill="#fff">{chu}</text>
  </g>
);
export const MAU_BEFAST: Record<string, string> = {B: '#5b8fd1', E: '#3d8b4f', F: '#e08a3c', A: '#c0504a', S: '#8a63b8', T: '#123b63'};

/** Máy chụp (vòng tròn lớn + giường), `vao` 0..1 giường trượt vào */
export const MayChup = ({s = 1, vao = 0}: {s?: number; vao?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-170} y={60} width={340} height={26} rx={13} fill="#b8c4d0" />
    <rect x={-170 + 90 * smooth(vao)} y={36} width={220} height={26} rx={13} fill="#dbe4ec" />
    <circle r={150} fill="#e6edf3" stroke="#9fb0c0" strokeWidth={18} />
    <circle r={92} fill="#2d3f55" />
    <circle r={92} fill="none" stroke="#7fa6c9" strokeWidth={6} opacity={0.6} />
    <path d="M -170 160 H 170" stroke="#9fb0c0" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Người tập (thân đơn giản) với tư thế tay: 'chong' hai tay chống thanh song song, 'gio' giơ tay, 'cam' cầm cốc */
export const NguoiTap = ({s = 1, ao = '#e9a48e', gio = 0}: {s?: number; ao?: string; gio?: number}) => (
  <g transform={`scale(${s})`}>
    <circle cx={0} cy={-120} r={36} fill={DA} />
    <path d="M -30 -134 C -22 -170, 22 -170, 30 -134 C 16 -148, -16 -148, -30 -134 Z" fill={TOC} />
    <path d="M -40 -80 C -40 -96, 40 -96, 40 -80 L 36 30 H -36 Z" fill={ao} />
    <path d={`M -36 -70 L ${-84 - 6 * gio} ${-20 - 60 * gio}`} stroke={ao} strokeWidth={22} strokeLinecap="round" />
    <path d={`M 36 -70 L ${84 + 6 * gio} ${-20 - 60 * gio}`} stroke={ao} strokeWidth={22} strokeLinecap="round" />
    <rect x={-34} y={30} width={26} height={110} rx={10} fill="#4a5b6e" />
    <rect x={8} y={30} width={26} height={110} rx={10} fill="#4a5b6e" />
  </g>
);

/** Bong bóng lời nói rỗng với đuôi nhọn ở dưới trái */
export const BongLoi = ({w = 340, h = 150, mau = '#fffaf2', vien = '#e1cfae', duoi = 'trai'}: {w?: number; h?: number; mau?: string; vien?: string; duoi?: 'trai' | 'phai'}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.6} fill={mau} stroke={vien} strokeWidth={5} />
    <path d={duoi === 'trai' ? `M ${-w / 2 + 50} ${h / 2 - 4} L ${-w / 2 + 20} ${h / 2 + 40} L ${-w / 2 + 90} ${h / 2 - 4} Z` : `M ${w / 2 - 50} ${h / 2 - 4} L ${w / 2 - 20} ${h / 2 + 40} L ${w / 2 - 90} ${h / 2 - 4} Z`} fill={mau} stroke={vien} strokeWidth={5} />
    <rect x={-w / 2 + 6} y={h / 2 - 12} width={w - 12} height={14} fill={mau} />
  </g>
);

/** Dấu cảnh báo tam giác (không nhấp nháy) */
export const TamGiacCanhBao = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -64 L 66 52 H -66 Z" fill="#f0c777" stroke={CAM} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-6} y={-24} width={12} height={46} rx={6} fill={NAVY} />
    <circle cy={38} r={7} fill={NAVY} />
  </g>
);

export const TICH = XANH_LA;
