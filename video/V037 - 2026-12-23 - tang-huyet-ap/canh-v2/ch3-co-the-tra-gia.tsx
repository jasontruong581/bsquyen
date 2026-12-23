/* Chương 3 "Cơ thể phải trả giá" (60 s): một động mạch lớn chạy ngang thế giới, nhánh nhỏ rẽ lên từng cơ quan: tim, não, thận, mắt (máy quay đi một vòng).
   Giọng nghiêm: nền ám lạnh, không hiệu ứng vui. Đoạn cuối quay về ánh sáng ấm và đồng hồ hạ từng nấc: "hạ dù chỉ một chút cũng giúp giảm nguy cơ".
   Không vẽ máu me, không đột tử: chỉ biểu tượng (vết nứt, nút chặn, bộ lọc đục dần). */
import {Layer, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CH3} from './chu-c';
import {canh, tuKhoa} from './moc-day-du';
import {ChuMan, ChuThe, Doi, HOME, K, KT, lamMay, May, ramp, TheGioiHa} from './the-gioi-ha';
import {CAM_DAT, DongHo, hien, KEM, MatCoQuan, Nao, NAVY, nhip, Ong, Than, TimNho, veThang, XANH} from './vat-ha';

const HX = 0;
const BX = 1500;
const TX = 3000;
const EX = 4500;
const RX = 6000;
const ARTERY = [
  {x: -500, y: 0},
  {x: 6800, y: 0},
];

const cam3 = lamMay([
  K('c3-1', 0, 800, -150, 0.6),
  K('c3-1', 0.6, 900, -150, 0.62),
  K('c3-1', 0.97, HX + 60, -190, 1.0, 0.5),
  KT('c3-2', 'nhồi', HX + 80, -200, 1.05),
  K('c3-2', 0.97, HX + 100, -200, 1.0, 0.4),
  K('c3-3', 0.1, BX + 40, -250, 1.0, 0.5),
  KT('c3-3', 'trung tâm', BX + 80, -250, 1.05),
  K('c3-3', 0.9, BX + 100, -250, 1.05, 0.4),
  K('c3-4', 0.12, TX + 130, -230, 1.0, 0.5),
  K('c3-4', 0.92, TX + 160, -230, 1.0, 0.4),
  K('c3-5', 0.12, EX + 120, -240, 1.0, 0.5),
  KT('c3-5', 'dịch vụ', EX + 200, -240, 1.0),
  K('c3-5', 0.93, EX + 240, -240, 1.0, 0.4),
  K('c3-6', 0.14, RX, -230, 0.95, 0.5),
  K('c3-6', 0.99, RX + 40, -230, 1.0),
]);

const Tag = ({x, y, a, children, mau = NAVY, co = 34}: {x: number; y: number; a: number; children: string; mau?: string; co?: number}) => (
  <g opacity={a} transform={`translate(0 ${(1 - a) * 14})`}>
    <ChuThe x={x} y={y} co={co} anchor="start" mau={mau}>{children}</ChuThe>
  </g>
);

/** nhánh từ động mạch chính lên cơ quan */
const Nhanh = ({x, cao = 150, r = 14, t, ap}: {x: number; cao?: number; r?: number; t: number; ap: number}) => <Ong pts={[{x, y: -30}, {x, y: -cao}]} r={r} ap={ap * 0.5} t={t} hat={3} />;

export const Chuong3 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam: Cam = cam3(t);
  const c = (id: string) => canh.find((x) => x.id === id)!;
  const tRelief = c('c3-6').batDau;
  const toi = 0.55 * ramp(t, c('c3-1').batDau + 1, c('c3-2').batDau, 0, 1) * (1 - ramp(t, tuKhoa('c3-6', 'theo'), tuKhoa('c3-6', 'hạ') + 0.5, 0, 1));
  const ap = 0.55 + 0.3 * ramp(t, c('c3-2').batDau, c('c3-5').hetCanh, 0, 1) * (1 - ramp(t, tRelief, tRelief + 2, 0, 1));
  const cung = 0.35 * ramp(t, c('c3-2').batDau, c('c3-5').hetCanh, 0, 1) * (1 - ramp(t, tRelief, tRelief + 2, 0, 1));

  const tNhoi = tuKhoa('c3-2', 'nhồi');
  const tVo = tuKhoa('c3-3', 'vỡ');
  const tTac = tuKhoa('c3-3', 'tắc');
  const tDot = tuKhoa('c3-3', 'đột');
  const tCdc = tuKhoa('c3-3', 'trung tâm');
  const tTriNho = tuKhoa('c3-3', 'trí nhớ');
  const tSaSut = tuKhoa('c3-3', 'sa sút');
  const tThan = tuKhoa('c3-4', 'thận');
  const tBenh = tuKhoa('c3-4', 'bệnh');
  const tMat = tuKhoa('c3-5', 'mắt');
  const ton = (id: string) => ramp(t, c(id).batDau, c(id).hetCanh, 0, 1);

  const kim = veThang(150) - (veThang(150) - veThang(134)) * (ramp(t, tuKhoa('c3-6', 'hạ'), tuKhoa('c3-6', 'hạ') + 1.0, 0, 0.4) + ramp(t, tuKhoa('c3-6', 'giúp'), tuKhoa('c3-6', 'giúp') + 1.0, 0, 0.35) + ramp(t, tuKhoa('c3-6', 'mỗi'), tuKhoa('c3-6', 'mỗi') + 1.0, 0, 0.25));
  const aTim = hien(t, c('c3-2').batDau - 0.5, 0.8);
  const nhipLoan = (Math.sin(t * 9) + Math.sin(t * 5.3 + 1)) * 0.25 + 0.5;

  const lop = (
    <>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        {Array.from({length: 12}, (_, i) => (
          <May key={i} x={-400 + i * 620} y={160 + ((i * 117) % 220)} s={0.9 + (i % 3) * 0.3} op={0.4} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <Doi x0={-1400} x1={7000} y={700} cao={150} mau="#efc8b0" pha={3.1} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        {Array.from({length: 30}, (_, i) =>
          Array.from({length: 6}, (_, j) => <circle key={`${i}-${j}`} cx={i * 240 - 600} cy={j * 210 - 800} r={5} fill="#e4b394" opacity={0.45} />),
        )}
      </Layer>

      <Layer cam={cam} f={1} home={HOME}>
        {/* nhánh (vẽ trước ống chính để đầu dưới nằm sau thành ống chính) */}
        <Nhanh x={HX} cao={170} t={t} ap={ap} />
        <Nhanh x={BX - 10} cao={150} t={t} ap={ap} />
        <Nhanh x={TX - 100} cao={200} t={t} ap={ap} />
        <Nhanh x={TX + 110} cao={200} t={t} ap={ap} />
        <Nhanh x={EX} cao={215} t={t} ap={ap} />
        <Nhanh x={RX} cao={110} r={16} t={t} ap={0} />
        <Ong pts={ARTERY} r={40} ap={ap} cung={cung} t={t} hat={46} toc={0.9} doDay={0} />

        {/* tim */}
        <g transform={`translate(${HX} -250)`} opacity={aTim}>
          <TimNho t={t} s={1.1} ton={ton('c3-2') * 0.5} />
          <g opacity={hien(t, tuKhoa('c3-2', 'rối'), 0.4)}>
            <path d={`M -70 -10 l 20 0 l 10 -${40 * nhipLoan} l 14 ${70 * nhipLoan} l 14 -${60} l 10 30 l 30 0`} fill="none" stroke={KEM} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M -70 -10 l 20 0 l 10 -${40 * nhipLoan} l 14 ${70 * nhipLoan} l 14 -${60} l 10 30 l 30 0`} fill="none" stroke={CAM_DAT} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g opacity={hien(t, tNhoi, 0.5)}>
            <rect x={-26} y={-12} width={52} height={28} rx={6} fill="#d9c27a" stroke={NAVY} strokeWidth={4} transform="rotate(-16 0 0) translate(-50 -40)" />
          </g>
        </g>
        <ChuThe x={HX} y={-60 - 330} co={44} op={aTim}>{CH3.tim}</ChuThe>
        {CH3.timDs.map((s, i) => (
          <Tag key={s} x={HX + 190} y={-330 + i * 64} a={hien(t, [tuKhoa('c3-2', 'đau'), tNhoi, tuKhoa('c3-2', 'suy'), tuKhoa('c3-2', 'rối')][i], 0.5)}>
            {s}
          </Tag>
        ))}

        {/* não */}
        <g transform={`translate(${BX} -300)`}>
          <Nao t={t} s={0.95} ton={ton('c3-3') * 0.7} su={t >= tTac ? 'tac' : t >= tVo ? 'vo' : null} />
        </g>
        <ChuThe x={BX} y={-500} co={44} op={hien(t, c('c3-3').batDau, 0.6)}>{CH3.nao}</ChuThe>
        <Tag x={BX + 210} y={-380} a={hien(t, tVo - 0.3, 0.5)}>{CH3.naoVoTac}</Tag>
        <Tag x={BX + 210} y={-320} a={hien(t, tDot, 0.5)} mau={CAM_DAT} co={40}>{CH3.dotQuy}</Tag>
        <Tag x={BX + 210} y={-250} a={hien(t, tTriNho, 0.5)}>{CH3.triNho}</Tag>
        <Tag x={BX + 210} y={-190} a={hien(t, tSaSut, 0.5)}>{CH3.saSut}</Tag>

        {/* thận */}
        <g transform={`translate(${TX - 100} -280)`}>
          <Than s={0.8} lat t={t} ton={ton('c3-4') * 0.8} />
        </g>
        <g transform={`translate(${TX + 110} -280)`}>
          <Than s={0.8} t={t} ton={ton('c3-4') * 0.8} />
        </g>
        <ChuThe x={TX} y={-480} co={44} op={hien(t, tThan, 0.6)}>{CH3.than}</ChuThe>
        <Tag x={TX + 290} y={-340} a={hien(t, tuKhoa('c3-4', 'bộ'), 0.5)}>{CH3.thanLoc}</Tag>
        <Tag x={TX + 290} y={-280} a={hien(t, tBenh, 0.5)} mau={CAM_DAT}>{CH3.thanMan}</Tag>
        <Tag x={TX + 290} y={-220} a={hien(t, tuKhoa('c3-4', 'suy'), 0.5)}>{CH3.thanSuy}</Tag>

        {/* mắt */}
        <g transform={`translate(${EX} -290)`}>
          <MatCoQuan s={1.0} ap={ton('c3-5')} t={t} />
        </g>
        <ChuThe x={EX} y={-420} co={44} op={hien(t, tMat, 0.6)}>{CH3.mat}</ChuThe>
        <Tag x={EX + 190} y={-300} a={hien(t, tuKhoa('c3-5', 'gây'), 0.5)}>{CH3.matApLuc}</Tag>
        <g opacity={hien(t, tuKhoa('c3-5', 'tim'), 0.6)} transform={`translate(${EX - 260} -80)`}>
          {CH3.hangCoQuan.map((s, i) => (
            <g key={s} opacity={hien(t, [tuKhoa('c3-5', 'tim'), tuKhoa('c3-5', 'não'), tuKhoa('c3-5', 'thận'), tuKhoa('c3-5', 'mắt', 1)][i], 0.4)}>
              <ChuThe x={i * 170} y={0} co={34}>{s}</ChuThe>
            </g>
          ))}
        </g>

        {/* quay về ánh sáng: đồng hồ hạ từng nấc */}
        <g transform={`translate(${RX} -290)`} opacity={hien(t, tRelief + 0.2, 0.8)}>
          <circle r={300} fill="url(#tg-warm)" opacity={0.7} />
          <DongHo R={150} v={kim} t={t} />
        </g>
      </Layer>
    </>
  );

  const tren = (
    <>
      <ChuMan t={t} tu={c('c3-1').batDau + 0.3} den={tuKhoa('c3-1', 'nguyên')} y={170} co={40}>{CH3.nguonWho}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c3-1', 'nguyên')} den={tuKhoa('c3-1', 'nhiều') - 0.2} y={170} co={46} mau={CAM_DAT}>{CH3.tuVong}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c3-1', 'ta cùng')} den={c('c3-1').hetCanh - 0.1} y={170} co={50}>{CH3.vongDi}</ChuMan>
      <ChuMan t={t} tu={tCdc} den={tTriNho - 0.2} y={170} co={38}>{CH3.nguonCdc}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c3-5', 'dịch vụ')} den={tuKhoa('c3-5', 'gây') - 0.2} y={170} co={38}>{CH3.nguonNhs}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c3-6', 'hạ')} den={tuKhoa('c3-6', 'không cần') - 0.2} y={170} co={46} mau={XANH}>{CH3.haMotChut}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c3-6', 'không cần')} den={c('c3-6').hetCanh} y={170} co={46} mau={XANH}>{CH3.khongHoanHao}</ChuMan>
    </>
  );

  return <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={3} toi={toi} />;
};

void nhip;
