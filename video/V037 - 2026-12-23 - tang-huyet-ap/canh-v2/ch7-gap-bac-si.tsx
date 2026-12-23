/* Chương 7 "Khi nào gặp bác sĩ" (63 s) và màn kết: lịch khám mỗi năm, phòng khám, tình huống cấp cứu (180/120 kèm triệu chứng, giọng nghiêm, không SFX), "chờ 5 phút rồi đo lại",
   ba việc "Đo, ghi lại, hỏi bác sĩ", mối nối sang video cục máu đông / đột quỵ, rồi màn kết ManKetNgang. Một con đường dài, máy quay đi từ trạm này sang trạm khác. */
import {AbsoluteFill} from 'remotion';
import {Layer, NhanTheGioi, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {ManKetNgang} from '../../src/dai';
import {FPS} from '../../src/timeline';
import {CH7} from './chu-a';
import {canh, timelineDayDu, tuKhoa} from './moc-day-du';
import {ChuMan, ChuThe, Doi, HOME, K, KT, lamMay, May, MatDat, ramp, TheGioiHa} from './the-gioi-ha';
import {BienChiDan, BomTim, CAM_DAT, DauTich, DongHo, DongHoBam, hien, KEM, LichTo, MatCoQuan, Nao, NAVY, NguoiHat, nay, SoTay, TimNho, ToaNhaYTe, veThang, XANH} from './vat-ha';

const DAT = 420;
const Z1 = 0;
const Z2 = 1700;
const Z3 = 3500;
const Z4 = 5400;
const Z5 = 7100;
const Z6 = 8800;
const Z7 = 10400;

const cam7 = lamMay([
  K('c7-1', 0, Z1 + 60, 220, 0.92),
  K('c7-1', 0.97, Z1 + 100, 220, 0.98, 0.4),
  K('c7-2', 0.08, Z2, 240, 0.92, 0.5),
  K('c7-2', 0.97, Z2 + 40, 240, 0.97, 0.4),
  K('c7-3', 0.05, Z3, 200, 0.88, 0.5),
  KT('c7-3', 'hãy', Z3 + 360, 220, 0.9),
  K('c7-3', 0.98, Z3 + 420, 220, 0.9, 0.4),
  K('c7-4', 0.06, Z4, 220, 0.9, 0.5),
  KT('c7-4', 'chờ', Z4 + 60, 220, 0.95),
  KT('c7-4', 'vẫn', Z4 + 360, 220, 0.95),
  K('c7-4', 0.98, Z4 + 400, 220, 0.95, 0.4),
  K('c7-5', 0.06, Z5, 230, 0.9, 0.5),
  K('c7-5', 0.97, Z5 + 60, 230, 0.96, 0.4),
  K('c7-6', 0.06, Z6 - 60, 240, 0.9, 0.5),
  KT('c7-6', 'nếu', Z6 + 380, 240, 0.9),
  [tuKhoa('c7-6', 'video', 1), Z6 + 700, 240, 0.9],
  K('c7-6', 0.98, Z6 + 720, 240, 0.92, 0.4),
  K('c7-7', 0.05, Z7, 230, 0.95, 0.5),
  K('c7-7', 0.99, Z7 + 30, 230, 1.02),
]);

/** Biểu tượng triệu chứng trong vòng tròn kem (0,0), bán kính 44 */
const BieuTuong = ({i}: {i: number}) => (
  <g>
    <circle r={46} fill={KEM} stroke={NAVY} strokeWidth={5} />
    {i === 0 && (
      <g>
        <circle r={22} fill="#f2c9a0" stroke={NAVY} strokeWidth={4} />
        <path d="M 4 -34 L -10 -2 L 4 -4 L -8 30" fill="none" stroke="#e2574c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )}
    {i === 1 && (
      <g transform="translate(0 4) scale(0.2)">
        <TimNho t={0} s={1} />
      </g>
    )}
    {i === 2 && (
      <g fill="none" stroke={NAVY} strokeWidth={4} strokeLinecap="round">
        <ellipse cx={-13} cy={4} rx={11} ry={20} fill="#f4b8b0" />
        <ellipse cx={13} cy={4} rx={11} ry={20} fill="#f4b8b0" />
        <path d="M 0 -26 v 30" />
      </g>
    )}
    {i === 3 && (
      <g transform="scale(0.2)">
        <MatCoQuan t={0} s={1} ap={0} />
        <path d="M -170 -20 h -60 M -170 20 h -60 M 170 -20 h 60 M 170 20 h 60" stroke={CAM_DAT} strokeWidth={14} strokeLinecap="round" strokeDasharray="22 18" />
      </g>
    )}
    {i === 4 && (
      <g fill="none" stroke={NAVY} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M -24 6 q 10 -22 22 -6 q 8 -18 18 -2 q 10 -14 18 4 l -8 24 q -12 8 -30 0 Z" fill="#f2c9a0" />
        <path d="M -30 -22 q 6 -8 12 0 M -10 -30 q 6 -8 12 0" stroke="#e2574c" />
      </g>
    )}
    {i === 5 && (
      <g>
        <path d="M -26 -16 h 52 a 8 8 0 0 1 8 8 v 18 a 8 8 0 0 1 -8 8 h -30 l -14 14 v -14 h -8 a 8 8 0 0 1 -8 -8 v -18 a 8 8 0 0 1 8 -8 Z" fill="#fffaf2" stroke={NAVY} strokeWidth={4} />
        <path d="M -16 2 h 8 M 0 2 h 6 M 14 2 h 8" stroke="#e2574c" strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
  </g>
);

const DienThoai = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-44} y={-80} width={88} height={160} rx={16} fill="#6f8ba8" stroke={NAVY} strokeWidth={6} />
    <rect x={-34} y={-62} width={68} height={104} rx={6} fill="#cfe9d4" stroke={NAVY} strokeWidth={3} />
    <circle cx={0} cy={60} r={9} fill={KEM} stroke={NAVY} strokeWidth={3} />
    <path d="M -14 -22 q 0 -12 14 -12 q 14 0 14 12 q 0 18 -14 18 q -14 0 -14 -18 Z" fill="none" stroke={NAVY} strokeWidth={4} />
  </g>
);

export const Chuong7 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam: Cam = cam7(t);
  const c = (id: string) => canh.find((x) => x.id === id)!;
  const e = timelineDayDu.total;

  const tNam = tuKhoa('c7-1', 'kể cả');
  const tDay = tuKhoa('c7-1', 'đây');
  const tHoac = tuKhoa('c7-2', 'hoặc');
  const tMot = tuKhoa('c7-3', 'có một');
  const tRat = tuKhoa('c7-3', 'huyết áp rất');
  const tKem = tuKhoa('c7-3', 'kèm');
  const ts = ['đau đầu', 'đau ngực', 'khó thở', 'nhìn mờ', 'tê', 'nói khó'].map((k) => tuKhoa('c7-3', k));
  const tDen = tuKhoa('c7-3', 'hãy');
  const tNeu = tuKhoa('c7-4', 'nếu');
  const tVien = tuKhoa('c7-4', 'viện');
  const tCho = tuKhoa('c7-4', 'chờ');
  const tLai = tuKhoa('c7-4', 'đo lại');
  const tVan = tuKhoa('c7-4', 'vẫn');
  const tGoi = tuKhoa('c7-4', 'gọi');
  const tDo = tuKhoa('c7-5', 'đo');
  const tGhi = tuKhoa('c7-5', 'ghi');
  const tHoi = tuKhoa('c7-5', 'hỏi');
  const tVo = tuKhoa('c7-6', 'vỡ');
  const tTac = tuKhoa('c7-6', 'tắc');
  const tDotQuy = tuKhoa('c7-6', 'đột');
  const tNeu6 = tuKhoa('c7-6', 'nếu');
  const tSau = tuKhoa('c7-6', 'video', 1);

  const kim3 = veThang(120) + (veThang(186) - veThang(120)) * ramp(t, tRat, tRat + 1.6, 0, 1);
  const dong5 = ramp(t, tCho, tCho + 3.5, 0, 1);
  const toi = 0.32 * ramp(t, c('c7-3').batDau - 0.5, c('c7-3').batDau + 1.5, 0, 1) * (1 - ramp(t, c('c7-4').batDau + 3, c('c7-5').batDau + 0.5, 0, 1));

  const lop = (
    <>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        {Array.from({length: 18}, (_, i) => (
          <May key={i} x={-300 + i * 640} y={150 + ((i * 113) % 230)} s={0.9 + (i % 3) * 0.3} op={0.5} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <Doi x0={-1400} x1={9000} y={650} cao={160} mau="#f2cdb3" pha={0.5} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <Doi x0={-1400} x1={11000} y={820} cao={115} mau="#ecc3a6" pha={3.3} />
      </Layer>

      <Layer cam={cam} f={1} home={HOME}>
        <MatDat x0={-900} x1={12000} y={DAT} mau="#e8c9a0" />

        {/* 1: mỗi năm một lần */}
        <g transform={`translate(${Z1 + 260} ${DAT - 250}) scale(1.5)`} opacity={hien(t, c('c7-1').batDau + 0.3, 0.7)}>
          <LichTo khoanh={ramp(t, c('c7-1').batDau + 1.5, c('c7-1').batDau + 3.5, 0, 1)} />
        </g>
        <g transform={`translate(${Z1 - 180} ${DAT - 150}) scale(1.1)`}>
          <NguoiHat />
        </g>
        <g transform={`translate(${Z1 - 180} ${DAT - 340})`} opacity={hien(t, tNam, 0.6)}>
          <DauTich r={32} />
        </g>
        <ChuThe x={Z1 - 180} y={DAT + 60} co={30} op={hien(t, tNam, 0.6)}>{CH7.keCaKhoe}</ChuThe>

        {/* 2: phòng khám */}
        <g transform={`translate(${Z2 + 200} ${DAT - 120}) scale(1.0)`}>
          <ToaNhaYTe sang={hien(t, c('c7-2').batDau + 1, 0.8)} />
        </g>
        <g transform={`translate(${Z2 - 220 + 360 * ramp(t, c('c7-2').batDau + 0.3, c('c7-2').hetCanh - 0.6, 0, 1)} ${DAT - 105}) scale(0.8)`}>
          <NguoiHat ao="#e7a88a" />
        </g>
        <g transform={`translate(${Z2 - 420} ${DAT})`} opacity={hien(t, c('c7-2').batDau + 0.3, 0.7)}>
          <BienChiDan w={300} h={90} cao={130} chu={['Phòng khám']} co={36} />
        </g>
        <g transform={`translate(${Z2 + 200} ${DAT - 380})`} opacity={hien(t, tHoac, 0.6)}>
          <DongHo R={80} v={veThang(146)} t={t} rung={0.4} />
        </g>

        {/* 3: cấp cứu */}
        <g transform={`translate(${Z3} ${DAT - 250})`} opacity={hien(t, tMot - 0.3, 0.6)}>
          <circle r={290} fill="url(#tg-warm)" opacity={0.18} />
          <DongHo R={190} v={kim3} t={t} rung={ramp(t, tRat, tRat + 1.6, 0, 1)} sang={ramp(t, tRat + 1, tRat + 1.8, 0, 1) * (0.6 + 0.4 * Math.sin(t * 5))} />
          <ChuThe x={0} y={270} co={54} mau={CAM_DAT} op={hien(t, tRat, 0.6)}>{CH7.capCuuSo}</ChuThe>
        </g>
        {CH7.trieuChung.map((s, i) => {
          const px = Z3 + (i % 2 === 0 ? -520 : 520);
          const py = DAT - 380 + Math.floor(i / 2) * 150;
          return (
            <g key={s} transform={`translate(${px} ${py})`} opacity={hien(t, ts[i] - 0.15, 0.4)}>
              <BieuTuong i={i} />
              <ChuThe x={i % 2 === 0 ? -64 : 64} y={12} co={32} anchor={i % 2 === 0 ? 'end' : 'start'}>{s}</ChuThe>
            </g>
          );
        })}
        <g transform={`translate(${Z3 + 980} ${DAT - 130}) scale(0.9)`} opacity={hien(t, tDen - 0.2, 0.6)}>
          <ToaNhaYTe sang={1} />
        </g>
        <g transform={`translate(${Z3 + 980} ${DAT - 380})`} opacity={hien(t, tDen - 0.2, 0.6)}>
          <ChuThe x={0} y={0} co={36} mau={CAM_DAT}>{CH7.capCuuLoi}</ChuThe>
        </g>

        {/* 4: không triệu chứng: chờ năm phút, đo lại, gọi bác sĩ */}
        <g transform={`translate(${Z4} ${DAT - 250})`} opacity={hien(t, tNeu - 0.2, 0.6)}>
          <DongHo R={110} v={veThang(182)} t={t} />
        </g>
        <ChuThe x={Z4} y={DAT - 90} co={30} op={hien(t, tVien - 0.2, 0.6)}>{CH7.khongTrieuChung}</ChuThe>
        <g transform={`translate(${Z4 + 340} ${DAT - 250})`} opacity={hien(t, tCho - 0.2, 0.6)}>
          <DongHoBam R={95} p={dong5} chu="5" />
          <ChuThe x={0} y={140} co={28} dam={700}>phút</ChuThe>
        </g>
        <g transform={`translate(${Z4 + 700} ${DAT - 250})`} opacity={hien(t, tLai - 0.2, 0.6)}>
          <DongHo R={110} v={veThang(184)} t={t} />
          <ChuThe x={0} y={160} co={30}>{CH7.doLai}</ChuThe>
        </g>
        <g transform={`translate(${Z4 + 1050} ${DAT - 150})`} opacity={hien(t, tGoi - 0.3, 0.6)}>
          <DienThoai s={1.2} />
        </g>
        <g transform={`translate(${Z4 + 1250} ${DAT - 150}) scale(0.9)`} opacity={hien(t, tGoi - 0.3, 0.6)}>
          <NguoiHat bacSi />
        </g>

        {/* 5: đo, ghi lại, hỏi bác sĩ */}
        <g transform={`translate(${Z5 - 380} ${DAT - 150}) scale(1.1)`}>
          <NguoiHat />
        </g>
        {[
          {x: Z5 + 100, at: tDo, ten: CH7.ba[0]},
          {x: Z5 + 520, at: tGhi, ten: CH7.ba[1]},
          {x: Z5 + 940, at: tHoi, ten: CH7.ba[2]},
        ].map(({x, at, ten}, i) => (
          <g key={ten} opacity={hien(t, at - 0.2, 0.5)} transform={`translate(${x} ${DAT - 150 - 8 * Math.sin((t - at) * 3) * (t > at ? Math.exp(-(t - at)) : 0)})`}>
            <circle r={130} fill="#fffaf2" stroke={NAVY} strokeWidth={6} />
            {i === 0 && (
              <g transform="scale(0.9) translate(0 30)">
                <rect x={-66} y={-92} width={132} height={92} rx={12} fill="#e9eef3" stroke={NAVY} strokeWidth={5} />
                <rect x={-50} y={-78} width={100} height={46} rx={6} fill="#cfe9d4" stroke={NAVY} strokeWidth={3} />
              </g>
            )}
            {i === 1 && (
              <g transform="scale(0.6)">
                <SoTay dong={4} />
              </g>
            )}
            {i === 2 && (
              <g transform="translate(0 -20) scale(0.7)">
                <NguoiHat bacSi />
              </g>
            )}
            <ChuThe x={0} y={190} co={42} mau={i === 2 ? XANH : NAVY}>{ten}</ChuThe>
          </g>
        ))}

        {/* 6: nối sang video đột quỵ */}
        <g transform={`translate(${Z6} ${DAT - 300})`}>
          <Nao t={t} s={0.95} su={t >= tTac ? 'tac' : t >= tVo ? 'vo' : null} ton={0.25} />
        </g>
        <ChuThe x={Z6} y={DAT - 530} co={40} op={hien(t, tDotQuy, 0.5)} mau={CAM_DAT}>{CH7.noiTiep}</ChuThe>
        <g transform={`translate(${Z6 + 560} ${DAT})`} opacity={hien(t, tNeu6 - 0.3, 0.6)}>
          <BienChiDan w={360} h={110} cao={210} chu={['Video trước:', CH7.videoTruoc]} co={34} />
        </g>
        <g transform={`translate(${Z6 + 1020} ${DAT})`} opacity={hien(t, tSau - 0.3, 0.6)}>
          <BienChiDan w={380} h={110} cao={260} chu={['Video sau:', CH7.noiTiep]} co={36} mau="#fde8c8" />
        </g>

        {/* 7: kết */}
        <g transform={`translate(${Z7} ${DAT - 150}) scale(1.0)`}>
          <circle r={320} fill="url(#tg-warm)" opacity={0.55} />
          <BomTim t={t} s={1.0} />
        </g>
        <g transform={`translate(${Z7 + 430} ${DAT - 300})`}>
          <DongHo R={110} v={veThang(116)} t={t} />
        </g>
        <g transform={`translate(${Z7 - 430} ${DAT - 150})`}>
          <NguoiHat />
        </g>
      </Layer>
    </>
  );

  const tren = (
    <>
      <ChuMan t={t} tu={c('c7-1').batDau + 0.2} den={tNam - 0.2} y={170} co={50}>{CH7.moiNam}</ChuMan>
      <ChuMan t={t} tu={tDay} den={c('c7-1').hetCanh - 0.1} y={170} co={38}>{CH7.nguonNhlbi}</ChuMan>
      <ChuMan t={t} tu={c('c7-2').batDau + 0.2} den={tHoac - 0.2} y={170} co={44}>Nghĩ mình có thể bị tăng huyết áp</ChuMan>
      <ChuMan t={t} tu={tHoac} den={c('c7-2').hetCanh - 0.1} y={170} co={44}>Hoặc đã được báo cao mà chưa kiểm soát được</ChuMan>
      <ChuMan t={t} tu={tMot} den={tRat - 0.2} y={170} co={56} mau={CAM_DAT}>{CH7.capCuu}</ChuMan>
      <ChuMan t={t} tu={tNeu} den={tVien - 0.2} y={170} co={44} mau={CAM_DAT}>{CH7.khongTrieuChung}</ChuMan>
      <ChuMan t={t} tu={tVien} den={tLai - 0.2} y={170} co={36}>{CH7.nguonNhlbi}</ChuMan>
      <ChuMan t={t} tu={tLai} den={tVan - 0.2} y={170} co={48}>{CH7.cho5}</ChuMan>
      <ChuMan t={t} tu={tVan} den={c('c7-4').hetCanh - 0.1} y={170} co={48} mau={CAM_DAT}>{CH7.vanCao}</ChuMan>
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: Z6, y: DAT - 300}} lech={{x: -420, y: -60}} text="Động mạch nuôi não" tu={tVo - 0.2} den={tTac + 2.0} mau={CAM_DAT} />
    </>
  );

  return (
    <AbsoluteFill>
      <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={7} toi={toi} />
      <ManKetNgang t={t} at={e - 2.45} loiKet={CH7.loiKet} moi="Follow để hiểu rõ hơn về cơ thể mình" />
    </AbsoluteFill>
  );
};

void nay;
void TimNho;
