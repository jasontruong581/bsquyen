/* Chương 2 "Máy bơm và đường ống" (40 s): một vòng kín máy bơm + ống (máy quay bám dòng máu), áp lực ép lên thành ống, thành dày và cứng dần,
   máy bơm gồng lên, rồi hệ thống vẫn chạy trong khi vết nứt âm thầm lan. Mọi thứ cùng một thế giới: máy bơm ở gốc, vòng ống bao quanh. */
import {Layer, NhanTheGioi, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CH2} from './chu-b';
import {canh, tuKhoa} from './moc-day-du';
import {ChuMan, Doi, HOME, K, KT, lamMay, May, ramp, TheGioiHa, tc} from './the-gioi-ha';
import {BomTim, CAM_DAT, DauTich, DO, hien, LichTo, nhip, NAVY, Ong, XANH} from './vat-ha';

const S = 1.45; // độ phóng máy bơm: cổ rộng 92, ống r 37 + thành 9 vừa cổ
const R = 37;
const LOOP = [
  {x: 84, y: -235},
  {x: 84, y: -420},
  {x: 1300, y: -420},
  {x: 1300, y: 200},
  {x: -700, y: 200},
  {x: -700, y: -560},
  {x: -84, y: -560},
  {x: -84, y: -235},
];
const NHANH = [
  {x: -330, y: 200},
  {x: -330, y: 62},
  {x: -80, y: 62},
]; // nhánh nuôi máy bơm (mảnh, hẹp dần khi thành cứng)

const cam2 = lamMay([
  K('c2-1', 0, 300, -180, 0.85),
  KT('c2-1', 'mỗi', 40, -110, 1.35),
  K('c2-1', 0.93, 600, -420, 1.25, 0.6),
  K('c2-2', 0.18, 720, -420, 2.0),
  K('c2-2', 0.97, 740, -420, 2.1),
  K('c2-3', 0.5, 760, -420, 2.0),
  K('c2-3', 0.98, 800, -400, 2.1),
  K('c2-4', 0.12, 520, -300, 1.0, 0.6),
  KT('c2-4', 'máu', 10, -110, 1.3),
  K('c2-4', 0.98, 0, -100, 1.4),
  K('c2-5', 0.5, 0, -110, 1.55),
  K('c2-5', 0.98, 40, -140, 1.35),
  K('c2-6', 0.05, 300, -180, 0.85, 0.7),
  KT('c2-6', 'trong khi', 720, -420, 2.0),
  K('c2-6', 0.99, 760, -420, 2.35),
]);

const Mui = ({x, y, huong, dai, a, mau = DO}: {x: number; y: number; huong: 1 | -1; dai: number; a: number; mau?: string}) => (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <line x1={0} y1={0} x2={0} y2={-huong * dai} stroke={mau} strokeWidth={7} strokeLinecap="butt" />
    <path d={`M -13 ${-huong * dai + huong * 2} L 0 ${-huong * (dai + 20)} L 13 ${-huong * dai + huong * 2} Z`} fill={mau} />
  </g>
);

export const Chuong2 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam: Cam = cam2(t);
  const c = (id: string) => canh.find((x) => x.id === id)!;

  const tNhung = tuKhoa('c2-3', 'nhưng');
  const ap = t < tuKhoa('c2-2', 'máu') ? 0.05 : ramp(t, tNhung, tc('c2-3', 0.96), 0.12, 0.88) * (t < tc('c2-6', 0) ? 1 : 1 - 0.1 * ramp(t, tc('c2-6', 0), tc('c2-6', 0.4), 0, 1));
  const cung = ramp(t, tc('c2-4', 0.05), tc('c2-4', 0.75), 0, 1);
  const gong = ramp(t, tc('c2-5', 0.05), tc('c2-5', 0.5), 0, 0.95) * (t < tc('c2-6', 0) ? 1 : 1 - 0.55 * ramp(t, tc('c2-6', 0), tc('c2-6', 0.3), 0, 1));
  const bpm = 72 + 26 * gong;
  const toc = 1.0 - 0.45 * cung;
  const n = nhip(t, bpm);

  const hienMui = hien(t, tuKhoa('c2-2', 'máu'), 0.5) * (t < c('c2-6').batDau + 0.5 ? 1 : 1 - hien(t, c('c2-6').batDau + 0.5, 0.8));
  const nhanh = hien(t, c('c2-4').batDau + 0.2, 0.8) * (1 - hien(t, c('c2-6').batDau, 0.8));
  const nut = ramp(t, tuKhoa('c2-6', 'trong khi'), c('c2-6').hetCanh, 0, 1);

  const lop = (
    <>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        {Array.from({length: 6}, (_, i) => (
          <May key={i} x={-300 + i * 640} y={150 + ((i * 101) % 200)} s={0.9 + (i % 3) * 0.25} op={0.5} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <Doi x0={-1400} x1={3200} y={660} cao={140} mau="#f2cdb3" pha={0.7} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        {Array.from({length: 18}, (_, i) =>
          Array.from({length: 6}, (_, j) => <circle key={`${i}-${j}`} cx={i * 240 - 600} cy={j * 210 - 800} r={5} fill="#e9b999" opacity={0.5} />),
        )}
      </Layer>

      <Layer cam={cam} f={1} home={HOME}>
        {/* nhánh nuôi máy bơm */}
        <g opacity={nhanh}>
          <Ong pts={NHANH} r={9 * (1 - 0.5 * cung)} ap={0} cung={cung * 0.8} t={t} hat={Math.max(2, Math.round(4 - 2 * cung))} toc={toc} doDay={0} />
        </g>
        <Ong pts={LOOP} r={R} ap={ap} cung={cung} t={t} hat={26} toc={toc * (1 + 0.15 * ap)} doDay={4 * ap} />
        <BomTim t={t} bpm={bpm} s={S} gong={gong} />
        {/* mũi tên áp lực lên thành ống trên */}
        {Array.from({length: 7}, (_, i) => {
          const x = 330 + i * 140;
          const dai = 12 + (8 + 14 * ap) * (0.5 + 0.5 * n);
          return (
            <g key={i}>
              <Mui x={x} y={-420 - 8} huong={1} dai={dai} a={hienMui} />
              <Mui x={x + 70} y={-420 + 8} huong={-1} dai={dai} a={hienMui} />
            </g>
          );
        })}
        {/* ống khỏe: dấu tích */}
        <g transform="translate(980 -600)" opacity={hien(t, tuKhoa('c2-3', 'khỏe'), 0.5) * (1 - hien(t, tNhung, 0.5))}>
          <DauTich r={34} />
        </g>
        {/* lịch: mỗi ngày */}
        <g transform="translate(1180 -620) scale(0.5)" opacity={hien(t, tuKhoa('c2-3', 'mỗi'), 0.6) * (1 - hien(t, c('c2-4').batDau, 0.6))}>
          <LichTo khoanh={ramp(t, tuKhoa('c2-3', 'mỗi'), c('c2-3').hetCanh - 1, 0, 1)} />
        </g>
        {/* vết nứt lan trên thành trên */}
        {nut > 0 && (
          <g fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
            {[0, 1, 2, 3].map((i) => {
              const x = 560 + i * 130;
              const d = nut * (46 + (i % 2) * 14);
              return <path key={i} d={`M ${x} ${-420 - R - 6} l 8 ${d * 0.4} l -9 ${d * 0.35} l 8 ${d * 0.25}`} opacity={Math.min(1, nut * 2)} />;
            })}
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={`b${i}`} cx={590 + i * 70} cy={-420 - R - 20 + ((t * 24 + i * 13) % 60)} r={3.5} fill="#b8a272" stroke="none" opacity={nut > 0.2 ? 0.8 : 0} />
            ))}
          </g>
        )}
        {/* đèn xanh: vẫn chạy */}
        <g transform="translate(320 -120)" opacity={hien(t, c('c2-6').batDau + 0.3, 0.6) * (1 - hien(t, tuKhoa('c2-6', 'trong khi') - 0.2, 0.5))}>
          <circle r={86} fill="url(#tg-gold)" opacity={0.8} />
          <circle r={34} fill={XANH} stroke={NAVY} strokeWidth={5} />
        </g>
      </Layer>
    </>
  );

  const tren = (
    <>
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: 0, y: -60}} lech={{x: -300, y: -210}} text={CH2.nhanBom} tu={c('c2-1').batDau + 0.3} den={tuKhoa('c2-1', 'đẩy') - 0.1} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: 600, y: -420}} lech={{x: 100, y: 190}} text={CH2.nhanOng} tu={tuKhoa('c2-1', 'hệ')} den={c('c2-1').hetCanh - 0.2} />
      <ChuMan t={t} tu={tuKhoa('c2-2', 'lực')} den={c('c2-2').hetCanh - 0.1} y={190} co={50} mau={CAM_DAT}>{CH2.lucEp}</ChuMan>
      <ChuMan t={t} tu={c('c2-3').batDau + 0.2} den={tNhung - 0.2} y={190}>{CH2.ongKhoe}</ChuMan>
      <ChuMan t={t} tu={tNhung} den={c('c2-3').hetCanh - 0.1} y={190} co={50} mau={CAM_DAT}>{CH2.moiNgay}</ChuMan>
      <ChuMan t={t} tu={c('c2-4').batDau + 0.2} den={tuKhoa('c2-4', 'máu') - 0.2} y={190} co={44}>{CH2.nguonWho}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c2-4', 'cứng')} den={tuKhoa('c2-4', 'máu') + 0.4} y={250} co={50} mau={CAM_DAT}>{CH2.ongCung}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c2-4', 'máu')} den={c('c2-4').hetCanh - 0.1} y={190} co={50} mau={CAM_DAT}>{CH2.oxy}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c2-5', 'còn')} den={c('c2-5').hetCanh - 0.1} y={190} co={46} mau={CAM_DAT}>{CH2.gong}</ChuMan>
      <ChuMan t={t} tu={c('c2-6').batDau + 0.3} den={tuKhoa('c2-6', 'trong khi') - 0.2} y={190} co={46}>{CH2.vanChay}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c2-6', 'trong khi')} den={c('c2-6').hetCanh} y={190} co={52} mau={CAM_DAT}>{CH2.xuongCap}</ChuMan>
    </>
  );

  return <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={2} toi={ramp(t, tc('c2-5', 0.3), tc('c2-6', 0.9), 0, 0.5)} />;
};
