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
  const dau = Math.min(1, 1 / 4); // giây đầu tiên = 1/4 trục 4 giây
  const duong = (tau: number) => Array.from({length: 61}, (_, i) => `${x0 + (i / 60) * W_},${y0 + H_ - Math.exp(-((i / 60) * 4) / tau) * (H_ - 30)}`).join(' ');
  const veBinhThuong = P(t, W('c4-2', 'Có', 1) + 0.2, 2);
  const veHep = P(t, W('c4-2', 'Có', 1) + 1.8, 2);
  const tauHep = 2.4 - 0.6 * P(t, W('c4-2', 'hít'), 1.2); // sau khi hít thuốc mở đường thở, đường cong thứ hai nhích xuống nhanh hơn
  const dai = 1500;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={x0 - 90} y={y0 - 50} width={W_ + 170} height={H_ + 170} rx={30} fill="rgba(26,5,10,0.82)" stroke="rgba(255,255,255,0.18)" strokeWidth={3} />
        <path d={`M ${x0} ${y0} V ${y0 + H_} H ${x0 + W_}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
        <text x={x0 - 10} y={y0 - 14} fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff" textAnchor="start">Khí thổi ra</text>
        <text x={x0 + W_} y={y0 + H_ + 60} fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff" textAnchor="end">Thời gian</text>
        <polyline points={duong(0.9)} fill="none" stroke={MAU.xanh} strokeWidth={9} strokeLinecap="round" strokeDasharray={dai} strokeDashoffset={dai * (1 - veBinhThuong)} />
        <polyline points={duong(tauHep)} fill="none" stroke={MAU.ham} strokeWidth={9} strokeLinecap="round" strokeDasharray={dai} strokeDashoffset={dai * (1 - veHep)} />
        {t >= W('c4-3', 'giây') && (
          <g opacity={P(t, W('c4-3', 'giây'), 0.5)}>
            <line x1={x0 + W_ * dau} y1={y0} x2={x0 + W_ * dau} y2={y0 + H_} stroke="#fff" strokeWidth={4} strokeDasharray="14 12" />
            <text x={x0 + W_ * dau + 14} y={y0 + 40} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#fff">Giây đầu tiên</text>
          </g>
        )}
        {veBinhThuong > 0.5 && (
          <text x={x0 + W_ * 0.28} y={y0 + H_ - 10} fontFamily={FONT} fontWeight={800} fontSize={36} fill={MAU.xanh}>Bình thường</text>
        )}
        {veHep > 0.5 && (
          <text x={x0 + W_ * 0.55} y={y0 + H_ * 0.32} fontFamily={FONT} fontWeight={800} fontSize={36} fill={MAU.ham}>Đường thở hẹp</text>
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
