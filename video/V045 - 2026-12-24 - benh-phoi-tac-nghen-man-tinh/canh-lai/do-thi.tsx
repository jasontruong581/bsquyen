/* Đồ thị minh hoạ "khí thổi ra theo thời gian" và thẻ tỉ số (cảnh c4-2, c4-3). */
import {Hien, MAU, The} from '../../src/common/khuon-lai';
import {Chu} from '../../src/common/chu-the';
import {FONT} from '../../src/common/overlays';
import {P} from '../../src/timeline';
import {C, CE, W} from './moc';

/* ---------- đồ thị minh hoạ "khí thổi ra theo thời gian" (c4-2 và c4-3, một đồ thị chạy xuyên hai cảnh) ---------- */
export const DoThi = ({t}: {t: number}) => {
  const tu = W('c4-2', 'Có', 1) - 0.12;
  const den = CE('c4-3');
  if (t < tu || t >= den) return null;
  const sang = P(t, C('c4-3'), 0.8); // c4-3: đồ thị dời sang trái nhường chỗ cho thẻ tỉ số
  const x0 = 330 - sang * 230;
  const W_ = 1000;
  const H_ = 480;
  const y0 = 170;
  const dau = 1 / 4; // giây đầu tiên = 1/4 trục 4 giây
  /* Đường thể tích–thời gian của hô hấp ký: V(t) = A·(1 − e^(−t/τ)), cả hai đường đi lên từ 0.
     Tỉ số giây đầu / tổng ở giây thứ 4:
       bình thường                 A 1,0  τ 0,6   → 0,81 / 1,00 = 0,81
       đường thở hẹp               A 0,8  τ 1,6   → 0,37 / 0,73 = 0,51
       đường thở hẹp, sau thuốc    A 0,8  τ 1,35  → 0,42 / 0,76 = 0,55 (nhích lên, vẫn dưới 0,7) */
  const luong = (a: number, tau: number, giay: number) => a * (1 - Math.exp(-giay / tau));
  const yV = (v: number) => y0 + H_ - v * (H_ - 40);
  const duong = (a: number, tau: number) => Array.from({length: 61}, (_, i) => `${x0 + (i / 60) * W_},${yV(luong(a, tau, (i / 60) * 4))}`).join(' ');
  const veBinhThuong = P(t, W('c4-2', 'Có', 1) + 0.1, 1.2);
  const veHep = P(t, W('c4-2', 'Có', 1) + 0.5, 1.4);
  const tauHep = 1.6 - 0.25 * P(t, W('c4-2', 'đo'), 1.2); // hít thuốc mở đường thở rồi đo lại: hai đường đã vẽ xong thì đường dưới nhích lên
  const dai = 1500;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={x0 - 90} y={y0 - 50} width={W_ + 170} height={H_ + 170} rx={30} fill="rgba(26,5,10,0.82)" stroke="rgba(255,255,255,0.18)" strokeWidth={3} />
        <path d={`M ${x0} ${y0} V ${y0 + H_} H ${x0 + W_}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
        <text x={x0 - 10} y={y0 - 14} fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff" textAnchor="start">Lượng khí đã thổi ra</text>
        <text x={x0 + W_} y={y0 + H_ + 60} fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff" textAnchor="end">Thời gian</text>
        <polyline points={duong(1, 0.6)}fill="none" stroke={MAU.xanh} strokeWidth={9} strokeLinecap="round" strokeDasharray={dai} strokeDashoffset={dai * (1 - veBinhThuong)} />
        <polyline points={duong(0.8, tauHep)}fill="none" stroke={MAU.ham} strokeWidth={9} strokeLinecap="round" strokeDasharray={dai} strokeDashoffset={dai * (1 - veHep)} />
        {t >= W('c4-3', 'giây') && (
          <g opacity={P(t, W('c4-3', 'giây'), 0.5)}>
            <line x1={x0 + W_ * dau} y1={y0} x2={x0 + W_ * dau} y2={y0 + H_} stroke="#fff" strokeWidth={4} strokeDasharray="14 12" />
            <text x={x0 + W_ * dau + 14} y={y0 + H_ - 24} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">Giây đầu tiên</text>
            <circle cx={x0 + W_ * dau} cy={yV(luong(1, 0.6, 1))} r={13} fill={MAU.xanh} stroke="#fff" strokeWidth={4} />
            <circle cx={x0 + W_ * dau} cy={yV(luong(0.8, tauHep, 1))} r={13} fill={MAU.ham} stroke="#fff" strokeWidth={4} />
          </g>
        )}
        {/* nhãn "Bình thường" nằm trên đoạn đi ngang của đường trên, "Đường thở hẹp" nằm dưới đường dưới */}
        {veBinhThuong > 0.5 && (
          <text x={x0 + W_ * 0.58} y={y0 + 18} fontFamily={FONT} fontWeight={800} fontSize={36} fill={MAU.xanh}>Bình thường</text>
        )}
        {veHep > 0.5 && (
          <text x={x0 + W_ * 0.6} y={y0 + H_ * 0.6} fontFamily={FONT} fontWeight={800} fontSize={36} fill={MAU.ham}>Đường thở hẹp</text>
        )}
        <text x={x0 - 90 + (W_ + 170) / 2} y={y0 + H_ + 110} fontFamily={FONT} fontWeight={600} fontSize={30} fill="rgba(255,255,255,0.78)" textAnchor="middle">Sơ đồ minh hoạ, không phải số đo thật</text>
      </svg>
    </>
  );
};

export const TheTiSo = ({t}: {t: number}) => (
  <Hien t={t} tu={W('c4-3', 'tỉ')} dy={20} style={{position: 'absolute', left: 1260, width: 560, top: 190}}>
    <The sang style={{padding: '34px 36px', textAlign: 'center'}}>
      <Chu style={{fontWeight: 800, fontSize: 38, color: MAU.ham}}>Tỉ số</Chu>
      <Chu style={{fontWeight: 800, fontSize: 40, lineHeight: 1.3, marginTop: 10}}>khí thổi ra trong giây đầu</Chu>
      <div style={{width: '70%', height: 5, background: '#fff', margin: '10px auto'}} />
      <Chu style={{fontWeight: 800, fontSize: 40, lineHeight: 1.3}}>tổng lượng khí thổi ra</Chu>
      <Hien t={t} tu={W('c4-3', 'thấp')} dy={0}>
        <div style={{fontWeight: 900, fontSize: 130, lineHeight: 1, color: MAU.ham, marginTop: 22}}>{'< 0,7'}</div>
        <Chu style={{fontWeight: 600, fontSize: 30, marginTop: 8}}>sau khi dùng thuốc mở đường thở</Chu>
      </Hien>
    </The>
  </Hien>
);
