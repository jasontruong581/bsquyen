/* Cảnh s1 của "Phố tế bào": bếp phía sau (lớp thị sai 0,7), bàn ăn có đĩa cơm, bánh mì, táo (lớp chủ thể), hơi nóng (lớp tiền cảnh 1,3), cửa mạch trên thành mạch.
   Toạ độ thế giới: mặt đất = mặt trên thành mạch y 680; bàn tâm x = -1480; cửa mạch x = -640. Thức ăn nhỏ dần khi "phân giải" thành hạt (T.break). */
import {smooth, MAU_TG} from '../../src/dai/the-gioi';
import {T} from '../canh/moc';
import {LO_VAO, MAT_DAT} from './hat-pho';

const N = MAU_TG.navy;
export const TAM_BAN = -1480;
const TOP = 560; // mặt bàn

/** Bếp: bức tường sau bàn ăn (vẽ trong lớp 0,7, toạ độ lớp; mép phải ở x = 300 để không lọt vào cảnh xưởng tuỵ) */
export const BepNen = () => (
  <g>
    <rect x={-2100} y={-260} width={2250} height={1400} fill="#f7e4c4" stroke={N} strokeWidth={5} />
    <rect x={-2100} y={470} width={2250} height={700} fill="#efd3a2" />
    <path d={`M -2100 470 H 150`} stroke={N} strokeWidth={4} opacity={0.7} />
    {Array.from({length: 16}, (_, i) => (
      <path key={i} d={`M ${-2040 + i * 140} 470 V 1100`} stroke="#e2c08a" strokeWidth={4} />
    ))}
    {/* cửa sổ có rèm */}
    <g transform="translate(-640 300)">
      <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#fdf0d4" stroke={N} strokeWidth={6} />
      <rect x={-108} y={-128} width={216} height={256} rx={8} fill="#d9eef7" />
      <circle cx={46} cy={-62} r={34} fill="#fff3bd" opacity={0.9} />
      <path d="M -108 -128 L 108 128 M -108 0 H 108 M 0 -128 V 128" stroke="#fdf0d4" strokeWidth={9} />
      <path d="M -130 -150 C -100 -70 -150 20 -118 150 H -62 C -80 40 -50 -70 -48 -150 Z" fill="#f0a58a" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 130 -150 C 100 -70 150 20 118 150 H 62 C 80 40 50 -70 48 -150 Z" fill="#f0a58a" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-152} y={148} width={304} height={20} rx={8} fill="#d9a766" stroke={N} strokeWidth={5} />
    </g>
    {/* kệ lọ */}
    <g transform="translate(-1180 360)">
      <rect x={-130} y={0} width={260} height={16} rx={6} fill="#c99a63" stroke={N} strokeWidth={4.5} />
      <rect x={-104} y={-62} width={54} height={62} rx={12} fill="#b9d6ee" stroke={N} strokeWidth={4.5} />
      <rect x={-92} y={-78} width={30} height={18} rx={5} fill="#c99a63" stroke={N} strokeWidth={4} />
      <rect x={-20} y={-48} width={46} height={48} rx={10} fill="#f4c27a" stroke={N} strokeWidth={4.5} />
      <circle cx={80} cy={-30} r={30} fill="#a9c97f" stroke={N} strokeWidth={4.5} />
    </g>
    {/* đèn treo */}
    <g transform="translate(-200 -260)">
      <path d="M 0 0 V 300" stroke={N} strokeWidth={5} />
      <path d="M -62 372 C -62 330 -34 304 0 304 C 34 304 62 330 62 372 Z" fill="#f08a4b" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={376} rx={74} ry={16} fill="#fff3bd" opacity={0.85} />
    </g>
  </g>
);

const Bat = ({f}: {f: number}) => (
  <g transform={`translate(${TAM_BAN - 90} 552) scale(${f})`}>
    <path d="M -64 -4 H 64 C 64 34 38 52 0 52 C -38 52 -64 34 -64 -4 Z" fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -62 12 H 62" stroke="#6fa8dc" strokeWidth={8} />
    <path d="M -58 -4 C -62 -64 62 -64 58 -4 Z" fill="#fffdf6" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    {[
      [-30, -22, 20],
      [-6, -34, -15],
      [20, -24, 35],
      [-14, -12, 70],
      [34, -10, -25],
      [-38, -8, -60],
    ].map(([x, y, a], i) => (
      <path key={i} d="M -7 0 H 7" transform={`translate(${x} ${y}) rotate(${a})`} stroke="#d9cfb8" strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);
const Banh = ({f}: {f: number}) => (
  <g transform={`translate(${TAM_BAN + 10} 540) scale(${f})`}>
    <ellipse rx={64} ry={32} fill="#e9b86e" stroke={N} strokeWidth={5} />
    <path d="M -34 -16 l 14 22 M -6 -22 l 14 26 M 22 -16 l 14 22" stroke="#c98a3e" strokeWidth={5} strokeLinecap="round" />
    <path d="M -46 -8 Q -20 -30 12 -26" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" />
  </g>
);
const Tao = ({f}: {f: number}) => (
  <g transform={`translate(${TAM_BAN + 108} 520) scale(${f})`}>
    <circle r={36} fill="#9bcf6a" stroke={N} strokeWidth={5} />
    <path d="M 0 -34 Q 4 -52 14 -56" fill="none" stroke={N} strokeWidth={5} strokeLinecap="round" />
    <path d="M 8 -44 C 24 -60 42 -52 40 -44 C 30 -36 16 -38 8 -44 Z" fill="#6fae4f" stroke={N} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -20 -16 Q -26 4 -14 20" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Bàn ăn, đĩa, thức ăn (co nhỏ khi bị "phân giải") */
export const BanAn = ({t}: {t: number}) => {
  const tan = smooth((t - T.break + 0.05) / 1.6);
  const f = 1 - 0.68 * tan;
  return (
    <g>
      {/* chân bàn và thân bàn */}
      <rect x={TAM_BAN - 290} y={TOP + 30} width={30} height={MAT_DAT - TOP - 30} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={TAM_BAN + 260} y={TOP + 30} width={30} height={MAT_DAT - TOP - 30} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={TAM_BAN - 270} y={TOP + 28} width={540} height={26} rx={6} fill="#e3b783" stroke={N} strokeWidth={5} />
      <rect x={TAM_BAN - 300} y={TOP} width={600} height={34} rx={12} fill="#d9a766" stroke={N} strokeWidth={5.5} />
      <path d={`M ${TAM_BAN - 280} ${TOP + 10} H ${TAM_BAN + 120}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={5} strokeLinecap="round" />
      {/* khăn trải kẻ ô */}
      <rect x={TAM_BAN - 230} y={TOP - 6} width={460} height={10} rx={4} fill="#f0a58a" stroke={N} strokeWidth={4} />
      {/* đĩa */}
      <ellipse cx={TAM_BAN} cy={TOP - 10} rx={196} ry={19} fill="#fffaf0" stroke={N} strokeWidth={5} />
      <ellipse cx={TAM_BAN} cy={TOP - 13} rx={150} ry={11} fill="#f1e6cf" />
      {/* tia lấp lánh lúc thức ăn vỡ thành hạt */}
      {t > T.break - 0.05 && t < T.break + 1.1 &&
        Array.from({length: 9}, (_, i) => {
          const u = (t - T.break + 0.05) / 1.1;
          const ang = (-Math.PI * (0.1 + 0.8 * (i / 8))) + 0.2 * Math.sin(i * 3);
          const r = 40 + 190 * (1 - Math.pow(1 - u, 2.2)) * (0.7 + 0.3 * ((i * 7) % 3) / 2);
          return <path key={i} d="M 0 -15 L 4.5 -4.5 L 15 0 L 4.5 4.5 L 0 15 L -4.5 4.5 L -15 0 L -4.5 -4.5 Z" transform={`translate(${TAM_BAN - 30 + Math.cos(ang) * r * 1.2} ${505 + Math.sin(ang) * r}) rotate(${u * 160}) scale(${0.7 + 0.5 * Math.sin(Math.PI * u)})`} fill="#ffd54a" stroke="#c97a00" strokeWidth={3} opacity={Math.sin(Math.PI * Math.min(1, u))} />;
        })}
      {/* thức ăn */}
      <g transform={`translate(0 ${(1 - f) * 0})`}>
        <Bat f={f} />
        <Banh f={f} />
        <Tao f={f} />
      </g>
    </g>
  );
};

/** Cửa mạch: lỗ trên thành mạch, hạt nhảy xuống đây (vẽ sau thành mạch) */
export const CuaMach = () => (
  <g>
    <ellipse cx={LO_VAO.x} cy={LO_VAO.y} rx={78} ry={13} fill="#a8453f" stroke={N} strokeWidth={5} />
    <path d={`M ${LO_VAO.x - 90} ${MAT_DAT} C ${LO_VAO.x - 70} ${MAT_DAT - 18} ${LO_VAO.x - 40} ${MAT_DAT - 18} ${LO_VAO.x - 30} ${MAT_DAT}`} fill="#e9c995" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M ${LO_VAO.x + 90} ${MAT_DAT} C ${LO_VAO.x + 70} ${MAT_DAT - 18} ${LO_VAO.x + 40} ${MAT_DAT - 18} ${LO_VAO.x + 30} ${MAT_DAT}`} fill="#e9c995" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);

/** Hơi nóng cuộn lên từ bát cơm: vẽ trong lớp tiền cảnh 1,3 (toạ độ lớp), mờ, không viền */
export const HoiNong = ({t, goc}: {t: number; goc: {x: number; y: number}}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const age = (t * 0.28 + i / 4) % 1;
      const o = Math.sin(Math.PI * age) * 0.5;
      return <ellipse key={i} cx={goc.x + 16 * Math.sin(age * 6 + i * 2) + (i - 1.5) * 20} cy={goc.y - age * 190} rx={26 + age * 26} ry={20 + age * 22} fill="#fffaf0" opacity={o * 1.5} />;
    })}
  </g>
);
