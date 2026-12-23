/* Chương 1 "Hai con số" (63 s): máy bơm đẩy máu vào ống nối với cột đo áp lực, mức cột nhảy giữa 80 và 120 theo nhịp tim (số trên/số dưới);
   rồi bốn bậc thang mức huyết áp (máy quay leo dần), trạm hai đồng hồ "một trong hai số vượt ngưỡng", hai biển WHO và Hoa Kỳ trên đồi có bác sĩ đứng giữa,
   cuối cùng một ngày đo ba lần (mặt trời đi qua ba trạm) và bác sĩ cầm sổ bên tờ lịch khám. */
import {Layer, NhanTheGioi, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CH1} from './chu-a';
import {canh, tuKhoa} from './moc-day-du';
import {ChuThe, Doi, HOME, K, KT, lamMay, May, MatDat, TheGioiHa, tc} from './the-gioi-ha';
import {BienChiDan, BomTim, CAM_DAT, DO, DongHo, hien, KEM, LichTo, MatBich, NAVY, nhip, NguoiHat, Ong, SoTay, veThang} from './vat-ha';

/* hình học cột đo: đáy ở y -330, mức 60..150 mmHg ứng với 0..360 px */
const COT_X = 700;
const COT_DAY = -330;
const mmToY = (mm: number) => COT_DAY - ((mm - 60) / 90) * 360;

const SX = 1500; // bậc thang
const BAC_X = (i: number) => SX + i * 520;
const BAC_TOP = [300, 190, 80, -30];
const MAU_BAC = ['#6fbf7f', '#cfd86a', '#f0b24a', '#e2803a'];
const JX = 4050; // trạm hai đồng hồ
const CX = 5625; // hai biển
const DX = 7200; // một ngày

const cam1 = lamMay([
  K('c1-1', 0, 450, -270, 0.9),
  K('c1-1', 0.9, 470, -280, 0.95),
  K('c1-2', 0.18, 560, -430, 1.15),
  KT('c1-2', 'trương', 560, -320, 1.15),
  K('c1-2', 0.97, 460, -290, 0.95, 0.3),
  K('c1-3', 0.1, BAC_X(0) + 520, 120, 0.78, 0.6),
  KT('c1-3', 'bình', BAC_X(0) + 520, 120, 0.78),
  KT('c1-3', 'từ 120', BAC_X(1) + 520, 40, 0.78),
  KT('c1-4', 'từ 130', BAC_X(2) + 520, -60, 0.78),
  KT('c1-4', 'từ 140', BAC_X(3) + 520, -140, 0.78),
  KT('c1-4', 'chỉ cần', JX, -150, 1.0),
  K('c1-4', 0.93, JX, -150, 1.02, 0.3),
  K('c1-5', 0.12, CX, 100, 0.9, 0.4),
  KT('c1-5', 'mỗi tổ chức', CX, 100, 0.95),
  K('c1-5', 0.97, CX, 100, 1.0),
  K('c1-6', 0.12, DX - 200, 120, 0.88, 0.4),
  KT('c1-6', 'huyết áp thay', DX + 100, 120, 0.88),
  KT('c1-6', 'nên bác', DX + 500, 120, 0.88),
  K('c1-6', 0.97, DX + 560, 120, 0.9),
]);

/** Cột đo (đáy ở gốc cục bộ): khung kính chữ nhật mút phẳng, vạch chia, mức đỏ */
const Cot = ({mm}: {mm: number}) => {
  const hDo = ((mm - 60) / 90) * 360;
  return (
    <g>
      <rect x={-70} y={-30} width={140} height={60} rx={8} fill="#6f8ba8" stroke={NAVY} strokeWidth={5} />
      <rect x={-30} y={-30 - 372} width={60} height={372} fill="#eaf3f9" stroke={NAVY} strokeWidth={5} />
      <rect x={-38} y={-30 - 384} width={76} height={14} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
      <rect x={-26} y={-30 - hDo} width={52} height={hDo + 26} fill={DO} />
      <rect x={-26} y={-30 - hDo - 4} width={52} height={6} fill="#8f2a20" />
      {Array.from({length: 10}, (_, i) => (
        <line key={i} x1={30} y1={-30 - i * 40} x2={i % 2 === 0 ? 50 : 42} y2={-30 - i * 40} stroke={NAVY} strokeWidth={3} />
      ))}
    </g>
  );
};

const Bac = ({i, a, sang}: {i: number; a: number; sang: number}) => {
  const x = BAC_X(i);
  const top = BAC_TOP[i];
  return (
    <g>
      <g opacity={sang} transform={`translate(0 ${(1 - sang) * 70})`}>
        <rect x={x} y={top} width={520} height={900} fill={MAU_BAC[i]} stroke={NAVY} strokeWidth={6} />
        <rect x={x} y={top} width={520} height={24} fill="#ffffff" opacity={0.28} />
      </g>
      <g opacity={a} transform={`translate(${x + 260} ${top + (1 - a) * 30})`}>
        <BienChiDan w={470} h={140} cao={130} chu={[CH1.bac[i].ten, CH1.bac[i].so]} co={i === 3 ? 31 : 34} />
      </g>
    </g>
  );
};

const Tram = ({x, tre, mm, v, t, a}: {x: number; tre: string; mm?: number; v: number; t: number; a: number}) => (
  <g opacity={a} transform={`translate(${x} 330)`}>
    <rect x={-12} y={-230} width={24} height={230} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
    <g transform="translate(0 -310)">
      <DongHo R={80} v={v} t={t} />
    </g>
    <ChuThe x={0} y={-420} co={40}>{tre}</ChuThe>
    {mm !== undefined && null}
  </g>
);

export const Chuong1 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam: Cam = cam1(t);
  const mm = 82 + 38 * nhip(t, 72);
  const c = (id: string) => canh.find((x) => x.id === id)!;

  const tHai = tuKhoa('c1-1', 'hai');
  const tVd = tuKhoa('c1-1', 'ví dụ');
  const tTren = tuKhoa('c1-2', 'trên');
  const tTruong = tuKhoa('c1-2', 'trương');
  const hienDuong = hien(t, tHai, 0.6);

  const buoc = [hien(t, tuKhoa('c1-3', 'dưới') - 0.3, 0.7), hien(t, tuKhoa('c1-3', 'từ 120') - 0.3, 0.7), hien(t, tuKhoa('c1-4', 'từ 130') - 0.3, 0.7), hien(t, tuKhoa('c1-4', 'từ 140') - 0.3, 0.7)];
  const tCan = tuKhoa('c1-4', 'chỉ cần');

  /* mặt trời đi qua ba trạm */
  const tD0 = c('c1-6').batDau + 0.8;
  const tD1 = c('c1-6').hetCanh - 1.2;
  const pS = Math.max(0, Math.min(1, (t - tD0) / (tD1 - tD0)));
  const sunX = DX - 520 + pS * 1240;
  const sunY = 120 + ((sunX - DX) / 620) ** 2 * 70;

  const lop = (
    <>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        {Array.from({length: 9}, (_, i) => (
          <May key={i} x={-200 + i * 600} y={150 + ((i * 131) % 240)} s={0.9 + (i % 3) * 0.3} op={0.5 + 0.2 * (i % 2)} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <Doi x0={-1200} x1={5200} y={640} cao={170} mau="#f2cdb3" pha={1.1} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <Doi x0={-1200} x1={6000} y={800} cao={110} mau="#ecc3a6" pha={2.3} />
      </Layer>

      <Layer cam={cam} f={1} home={HOME}>
        {/* máy bơm + ống + cột đo */}
        <Ong pts={[{x: 58, y: -162}, {x: 58, y: -300}, {x: COT_X - 70, y: -300}]} r={22} t={t} hat={9} bich={[false, true]} toc={1.2} />
        <BomTim t={t} s={1} />
        <g transform={`translate(${COT_X} ${COT_DAY + 30})`}>
          <Cot mm={mm} />
        </g>
        {/* vạch 120 và 80 */}
        <g opacity={hienDuong}>
          {[120, 80].map((v) => (
            <g key={v}>
              <line x1={COT_X - 150} y1={mmToY(v)} x2={COT_X + 80} y2={mmToY(v)} stroke={NAVY} strokeWidth={3} strokeDasharray="14 10" />
              <ChuThe x={COT_X - 170} y={mmToY(v) + 14} co={40} anchor="end">{String(v)}</ChuThe>
            </g>
          ))}
        </g>
        <g opacity={hien(t, tVd, 0.5)}>
          <ChuThe x={COT_X + 120} y={-230} co={58} anchor="start">{CH1.vd}</ChuThe>
          <ChuThe x={COT_X + 120} y={-180} co={34} anchor="start" dam={600}>{CH1.donVi}</ChuThe>
        </g>
        {/* làm sáng vạch theo lời */}
        {t > tTren && t < tTruong && <circle cx={COT_X} cy={mmToY(120)} r={48 + 6 * Math.sin(t * 6)} fill="none" stroke={CAM_DAT} strokeWidth={7} />}
        {t > tTruong && t < c('c1-2').hetCanh && <circle cx={COT_X} cy={mmToY(80)} r={48 + 6 * Math.sin(t * 6)} fill="none" stroke="#1f6fb8" strokeWidth={7} />}

        {/* bốn bậc thang */}
        {[0, 1, 2, 3].map((i) => (
          <Bac key={i} i={i} a={buoc[i]} sang={hien(t, c('c1-3').batDau + 0.3 + i * 0.35, 0.6)} />
        ))}
        <rect x={BAC_X(3) + 520} y={BAC_TOP[3]} width={1100} height={900} fill="#e9c9a0" stroke={NAVY} strokeWidth={6} opacity={hien(t, tCan - 0.5, 0.7)} />
        <g opacity={hien(t, tCan - 0.3, 0.7)}>
          <g transform={`translate(${JX - 140} ${BAC_TOP[3] - 90})`}>
            <rect x={-12} y={0} width={24} height={90} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
            <g transform="translate(0 -110)">
              <DongHo R={105} v={veThang(158)} t={t} rung={0.6} sang={0.7 + 0.3 * Math.sin(t * 5)} />
            </g>
            <ChuThe x={0} y={-262} co={40}>{CH1.soTren}</ChuThe>
          </g>
          <g transform={`translate(${JX + 140} ${BAC_TOP[3] - 90})`}>
            <rect x={-12} y={0} width={24} height={90} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
            <g transform="translate(0 -110)">
              <DongHo R={105} v={veThang(104)} t={t} />
            </g>
            <ChuThe x={0} y={-262} co={40}>{CH1.soDuoi}</ChuThe>
          </g>
          <ChuThe x={JX} y={BAC_TOP[3] + 110} co={40} op={hien(t, tCan + 0.4, 0.6)}>{CH1.motTrongHai}</ChuThe>
        </g>

        {/* hai biển: Hoa Kỳ và WHO */}
        <MatDat x0={4650} x1={6500} y={330} mau="#ecd2a8" />
        <g transform={`translate(${CX - 300} 330)`} opacity={hien(t, tuKhoa('c1-5', 'tổ chức') - 0.2, 0.6)}>
          <BienChiDan w={480} h={190} cao={170} chu={[CH1.whoTen, CH1.whoSo, CH1.whoNgay]} co={30} />
          <g transform="translate(-70 -430) scale(0.42)">
            <LichTo />
          </g>
          <g transform="translate(70 -430) scale(0.42)">
            <LichTo khoanh={1} />
          </g>
        </g>
        <g transform={`translate(${CX + 300} 330)`} opacity={hien(t, tuKhoa('c1-5', 'thì') - 0.2, 0.6)}>
          <BienChiDan w={420} h={190} cao={250} chu={[CH1.ahaTen, 'Giai đoạn 1', '130–139 hoặc 80–89']} co={30} />
        </g>
        <g transform={`translate(${CX} 190)`} opacity={hien(t, tuKhoa('c1-5', 'ngưỡng nào'), 0.6)}>
          <NguoiHat bacSi s={0.9} />
        </g>

        {/* một ngày đo ba lần */}
        <MatDat x0={6500} x1={8800} y={330} mau="#ecd2a8" />
        {[0, 1, 2].map((i) => (
          <Tram key={i} x={DX - 500 + i * 500} tre={[CH1.mocSang, CH1.mocTrua, CH1.mocToi][i]} v={veThang([128, 142, 133][i])} t={t} a={hien(t, tD0 + i * ((tD1 - tD0) / 3), 0.7)} mm={undefined} />
        ))}
        <g transform={`translate(${sunX} ${sunY})`} opacity={pS < 0.78 ? 1 : 0}>
          <circle r={110} fill="url(#tg-gold)" />
          <circle r={46} fill="#ffd54a" stroke="#d9a21b" strokeWidth={5} />
        </g>
        <g transform={`translate(${DX + 500} 100)`} opacity={pS >= 0.74 ? Math.min(1, (pS - 0.74) * 8) : 0}>
          <path d="M 30 -60 A 60 60 0 1 0 60 30 A 46 46 0 0 1 30 -60 Z" fill="#f6dd8a" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <g opacity={hien(t, tuKhoa('c1-6', 'nên'), 0.7)}>
          <g transform={`translate(${DX + 900} 120)`}>
            <LichTo s={1.1} khoanh={hien(t, tuKhoa('c1-6', 'lần khám'), 1.0)} />
          </g>
          <g transform={`translate(${DX + 700} 160)`}>
            <NguoiHat bacSi s={1.2} />
          </g>
          <g transform={`translate(${DX + 780} 220) rotate(-8)`}>
            <SoTay s={0.5} dong={3} />
          </g>
        </g>
      </Layer>
    </>
  );

  const tren = (
    <>
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: COT_X + 30, y: mmToY(120)}} lech={{x: 190, y: -20}} text={`${CH1.tamThu}: ${CH1.soTren.toLowerCase()}`} tu={tTren} den={tTruong - 0.3} mau={CAM_DAT} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: COT_X + 30, y: mmToY(80)}} lech={{x: 190, y: 40}} text={`${CH1.tamTruong}: ${CH1.soDuoi.toLowerCase()}`} tu={tTruong} den={c('c1-2').hetCanh - 0.6} mau="#1f6fb8" />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: 0, y: -40}} lech={{x: -250, y: -190}} text={CH1.luc} tu={tuKhoa('c1-2', 'co')} den={tuKhoa('c1-2', 'co') + 2.0} />
      {t >= tuKhoa('c1-3', 'theo') && t <= c('c1-3').hetCanh - 0.2 && (
        <text x={960} y={150} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={700} fontSize={31} fill={NAVY} stroke={KEM} strokeWidth={8} strokeLinejoin="round" paintOrder="stroke" opacity={Math.min(1, (t - tuKhoa('c1-3', 'theo')) / 0.5, (c('c1-3').hetCanh - 0.2 - t) / 0.5)}>
          {CH1.nguon1}
        </text>
      )}
      {t >= tuKhoa('c1-5', 'mỗi tổ chức') && t <= c('c1-5').hetCanh && (
        <text x={960} y={160} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={48} fill={CAM_DAT} stroke={KEM} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke" opacity={Math.min(1, (t - tuKhoa('c1-5', 'mỗi tổ chức')) / 0.5)}>
          {CH1.nguongKhac}
        </text>
      )}
      {t >= tuKhoa('c1-5', 'ngưỡng nào') + 0.8 && t <= c('c1-5').hetCanh && (
        <text x={960} y={850} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={42} fill={NAVY} stroke={KEM} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke" opacity={Math.min(1, (t - tuKhoa('c1-5', 'ngưỡng nào') - 0.8) / 0.5)}>
          {CH1.bacSi}
        </text>
      )}
      {t >= tuKhoa('c1-6', 'một') && t <= tuKhoa('c1-6', 'nên') && (
        <text x={960} y={170} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={48} fill={NAVY} stroke={KEM} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke">
          {CH1.khongChacLaBenh}
        </text>
      )}
      {t >= tuKhoa('c1-6', 'nên') && (
        <text x={960} y={170} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={48} fill={NAVY} stroke={KEM} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke" opacity={Math.min(1, (t - tuKhoa('c1-6', 'nên')) / 0.5)}>
          {CH1.nhieuLan}
        </text>
      )}
    </>
  );

  return <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={1} />;
};

void MatBich;
void DO;
