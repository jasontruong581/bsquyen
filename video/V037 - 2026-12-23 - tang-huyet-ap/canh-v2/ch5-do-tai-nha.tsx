/* Chương 5 "Đo huyết áp tại nhà" (65 s): một dãy trạm trên sàn nhà. Máy quay đi từ người "thấy khỏe" bên chiếc máy đo, qua phòng khám (hồi hộp) và nhà (bình thường),
   chọn máy đã kiểm định, rồi bốn bước đo theo hướng dẫn của CDC (30 phút trước, ngồi 5 phút, tay ngang tim, cùng giờ và ghi sổ), cuối cùng hai cánh cửa ngưỡng 135/85 (nhà) và 140/90 (phòng khám).
   Người vẽ không mặt (đầu tròn, tóc), ghế/bàn/vòng bít/ống dẫn nối bằng mặt bích, không hình dễ hiểu nhầm. */
import type {ReactNode} from 'react';
import {Layer, NhanTheGioi, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CH5} from './chu-d';
import {canh, tuKhoa} from './moc-day-du';
import {ChuMan, ChuThe, Doi, HOME, K, KT, lamMay, May, MatDat, ramp, TheGioiHa} from './the-gioi-ha';
import {BienChiDan, CAM_DAT, DauCam, DauTich, DiaAn, DongHo, DongHoBam, Giot, hien, KEM, NAVY, NguoiHat, NhaNho, SoTay, TimNho, ToaNhaYTe, veThang, XANH, nay} from './vat-ha';

const DAT = 420;
const S1 = 0;
const S2 = 1900;
const S3 = 3600;
const S4 = 5100;
const S5 = 6600;
const S6 = 8100;
const S7 = 9600;
const S8 = 11100;
const DA = '#f2c9a0';

const cam5 = lamMay([
  K('c5-1', 0, S1 + 100, 230, 0.95),
  K('c5-1', 0.96, S1 + 140, 230, 1.0, 0.4),
  K('c5-2', 0.05, S2 - 420, 230, 0.9, 0.5),
  KT('c5-2', 'có thể', S2 - 350, 230, 0.9),
  KT('c5-2', 'ở ngoài', S2 + 380, 230, 0.9),
  KT('c5-2', 'hội chứng', S2 + 40, 230, 0.9),
  K('c5-2', 0.98, S2 + 40, 230, 0.95, 0.4),
  K('c5-3', 0.08, S3, 230, 0.95, 0.5),
  K('c5-3', 0.98, S3 + 60, 230, 1.0, 0.4),
  K('c5-4', 0.08, S4, 220, 0.95, 0.5),
  KT('c5-4', 'đi tiểu', S4 + 20, 220, 0.95),
  K('c5-4', 0.98, S4 + 40, 220, 0.95, 0.4),
  K('c5-5', 0.08, S5, 220, 0.95, 0.5),
  K('c5-5', 0.98, S5 + 40, 220, 0.95, 0.4),
  K('c5-6', 0.08, S6 + 100, 220, 1.0, 0.5),
  KT('c5-6', 'quấn', S6 + 60, 240, 1.15),
  KT('c5-6', 'đừng', S6 + 100, 220, 1.0),
  K('c5-6', 0.98, S6 + 100, 220, 1.0, 0.4),
  K('c5-7', 0.08, S7, 230, 0.95, 0.5),
  K('c5-7', 0.98, S7 + 40, 230, 0.95, 0.4),
  K('c5-8', 0.06, S8 - 60, 230, 0.92, 0.5),
  KT('c5-8', 'thấp hơn', S8 + 100, 230, 0.92),
  K('c5-8', 0.98, S8 + 60, 230, 0.95),
]);

/** chi (tay chân): nét navy dưới, màu da trên, mút tròn */
const Chi = ({d, w = 24, mau = DA}: {d: string; w?: number; mau?: string}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={NAVY} strokeWidth={w + 8} />
    <path d={d} stroke={mau} strokeWidth={w} />
  </g>
);

/** Máy đo: hộp có màn hình hiện số; nối ống dẫn từ bên trái (cổ có mặt bích) */
const MayDo = ({hien: h = 1, so = true}: {hien?: number; so?: boolean}) => (
  <g opacity={h}>
    <rect x={-66} y={-92} width={132} height={92} rx={12} fill="#e9eef3" stroke={NAVY} strokeWidth={5} />
    <rect x={-50} y={-78} width={100} height={46} rx={6} fill="#cfe9d4" stroke={NAVY} strokeWidth={3} />
    {so && (
      <text x={0} y={-45} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={900} fontSize={30} fill={NAVY}>
        120 / 80
      </text>
    )}
    <circle cx={-30} cy={-14} r={9} fill={CAM_DAT} stroke={NAVY} strokeWidth={3} />
    <rect x={-4} y={-22} width={50} height={16} rx={5} fill="#6f8ba8" stroke={NAVY} strokeWidth={3} />
    <rect x={-84} y={-60} width={22} height={34} rx={4} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
  </g>
);

const Ban = ({w = 280, cao = 186}: {w?: number; cao?: number}) => (
  <g>
    <rect x={0} y={-cao} width={w} height={16} rx={4} fill="#c79a66" stroke={NAVY} strokeWidth={5} />
    <rect x={14} y={-cao + 16} width={16} height={cao - 16} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
    <rect x={w - 30} y={-cao + 16} width={16} height={cao - 16} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
  </g>
);

/** Người ngồi nhìn ngang (sàn ở y 0). cheo: bắt chéo chân; tay: đặt tay lên bàn có vòng bít; noi: mở miệng "đang nói" bằng bong bóng */
const NguoiNgoi = ({cheo = false, tay = false, cuffA = 0, ao = '#8fb3d9'}: {cheo?: boolean; tay?: boolean; cuffA?: number; ao?: string}) => (
  <g>
    {/* ghế */}
    <rect x={-86} y={-262} width={16} height={178} rx={6} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
    <rect x={-86} y={-98} width={170} height={18} rx={6} fill="#c79a66" stroke={NAVY} strokeWidth={5} />
    <rect x={-80} y={-80} width={14} height={80} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
    <rect x={62} y={-80} width={14} height={80} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
    {/* chân sau */}
    {cheo ? <Chi d="M 6 -116 L 110 -126 L 150 -58 L 112 -20" mau="#9fb5c9" /> : <Chi d="M 10 -112 L 112 -112 L 112 -18" mau="#9fb5c9" />}
    <path d="M 112 -18 L 150 -14 L 150 0 L 100 0 Z" fill="#6b5a4a" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" transform={cheo ? 'translate(-6 0)' : undefined} />
    {/* thân và đầu */}
    <path d="M -44 -254 C -52 -190 -46 -130 -30 -102 L 40 -102 C 48 -150 44 -210 34 -254 Z" fill={ao} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <Chi d="M 8 -108 L 112 -108 L 112 -16" mau="#8fa8bf" />
    <path d="M 112 -16 L 152 -12 L 152 0 L 102 0 Z" fill="#6b5a4a" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={0} cy={-296} r={36} fill={DA} stroke={NAVY} strokeWidth={5} />
    <path d="M -36 -304 C -32 -340 32 -340 36 -304 C 22 -318 -22 -318 -36 -304 Z" fill="#5b3a29" stroke={NAVY} strokeWidth={3} />
    {/* tay */}
    {tay ? (
      <g>
        <Chi d="M 6 -242 L 70 -200 L 190 -200" />
        <g transform="translate(38 -221) rotate(33)" opacity={cuffA}>
          <rect x={-26} y={-26} width={52} height={52} rx={6} fill="#6aa0c8" stroke={NAVY} strokeWidth={5} />
          <path d="M -14 -16 v 32 M 0 -16 v 32 M 14 -16 v 32" stroke="#bcd9ee" strokeWidth={3} />
        </g>
      </g>
    ) : (
      <Chi d="M 6 -242 L 50 -176 L 96 -124" />
    )}
  </g>
);

const Cam1 = ({r = 70, children}: {r?: number; children: ReactNode}) => <DauCam r={r}>{children}</DauCam>;

export const Chuong5 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam: Cam = cam5(t);
  const c = (id: string) => canh.find((x) => x.id === id)!;

  const tDo = tuKhoa('c5-1', 'đo');
  const tDay = tuKhoa('c5-1', 'đây');
  const tCo = tuKhoa('c5-2', 'có thể');
  const tNgoai = tuKhoa('c5-2', 'ở ngoài');
  const tHc = tuKhoa('c5-2', 'hội chứng');
  const tChon = tuKhoa('c5-3', 'hãy');
  const tNho = tuKhoa('c5-3', 'nhờ');
  const tRoi = tuKhoa('c5-3', 'rồi');
  const t30 = tuKhoa('c5-4', 'trước');
  const t4a = [tuKhoa('c5-4', 'không'), tuKhoa('c5-4', 'không', 1), tuKhoa('c5-4', 'không', 2), tuKhoa('c5-4', 'không', 3)];
  const tTieu = tuKhoa('c5-4', 'đi tiểu');
  const tNgoi = tuKhoa('c5-5', 'ngồi');
  const tChan = tuKhoa('c5-5', 'hai', 1);
  const tCheo = tuKhoa('c5-5', 'không');
  const tTay = tuKhoa('c5-6', 'đặt');
  const tQuan = tuKhoa('c5-6', 'quấn');
  const tDung = tuKhoa('c5-6', 'đừng');
  const tGio = tuKhoa('c5-7', 'đo');
  const tHai = tuKhoa('c5-7', 'ít nhất');
  const tGhi = tuKhoa('c5-7', 'ghi');
  const tLuu = tuKhoa('c5-8', 'lưu');
  const tThap = tuKhoa('c5-8', 'thấp hơn');
  const tMang = tuKhoa('c5-8', 'vì vậy');

  const dong30 = ramp(t, t30, t30 + 5, 0, 1);
  const dong5 = ramp(t, tNgoi, tNgoi + 4, 0, 1);

  const lop = (
    <>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        {Array.from({length: 16}, (_, i) => (
          <May key={i} x={-300 + i * 600} y={150 + ((i * 107) % 230)} s={0.9 + (i % 3) * 0.3} op={0.45} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <Doi x0={-1400} x1={9000} y={660} cao={150} mau="#f2cdb3" pha={0.9} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <Doi x0={-1400} x1={11000} y={820} cao={110} mau="#ecc3a6" pha={2.6} />
      </Layer>

      <Layer cam={cam} f={1} home={HOME}>
        <MatDat x0={-900} x1={12600} y={DAT} mau="#e8c9a0" />

        {/* 1: người thấy khỏe, bên chiếc máy đo */}
        <g transform={`translate(${S1 - 260} ${DAT - 150}) scale(1.1)`}>
          <NguoiHat />
        </g>
        <g transform={`translate(${S1 - 120} ${DAT - 360})`} opacity={hien(t, c('c5-1').batDau + 0.8, 0.6)}>
          <ellipse cx={0} cy={0} rx={150} ry={56} fill="#fffaf2" stroke={NAVY} strokeWidth={5} />
          <g transform="translate(-40 0) scale(0.7)">
            <DauTich r={30} />
          </g>
          <text x={22} y={10} fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={28} fill={NAVY}>
            Khỏe
          </text>
        </g>
        <g transform={`translate(${S1 + 220} ${DAT})`}>
          <Ban w={280} cao={150} />
          <g transform="translate(140 -150)">
            <circle r={150} fill="url(#tg-warm)" opacity={hien(t, tDo, 0.8) * 0.9} />
            <MayDo hien={hien(t, tDo - 0.3, 0.6)} />
          </g>
        </g>
        <ChuThe x={S1 - 260} y={DAT + 60} co={30} op={hien(t, c('c5-1').batDau + 0.8, 0.6)}>{CH5.khongTrieuChung}</ChuThe>

        {/* 2: phòng khám và nhà */}
        <g transform={`translate(${S2 - 560} ${DAT - 96}) scale(0.8)`} opacity={hien(t, tCo - 0.5, 0.6)}>
          <ToaNhaYTe sang={0.5} />
        </g>
        <g transform={`translate(${S2 - 280} ${DAT - 100}) scale(0.75)`} opacity={hien(t, tCo - 0.3, 0.6)}>
          <NguoiHat />
          {[0, 1].map((i) => (
            <Giot key={i} x={i ? 54 : -54} y={-10 + ((t * 40 + i * 25) % 50)} s={0.9} op={0.9} />
          ))}
        </g>
        <g transform={`translate(${S2 - 280} ${DAT - 400})`} opacity={hien(t, tCo - 0.3, 0.6)}>
          <DongHo R={80} v={veThang(150)} t={t} rung={0.6} />
        </g>
        <ChuThe x={S2 - 420} y={DAT + 60} co={30} op={hien(t, tCo - 0.3, 0.6)}>{CH5.phongKham}</ChuThe>
        <g transform={`translate(${S2 + 380} ${DAT - 104})`} opacity={hien(t, tNgoai - 0.3, 0.6)}>
          <NhaNho w={260} sang={0.8} />
        </g>
        <g transform={`translate(${S2 + 240} ${DAT - 90}) scale(0.7)`} opacity={hien(t, tNgoai - 0.3, 0.6)}>
          <NguoiHat ao="#e7a88a" />
        </g>
        <g transform={`translate(${S2 + 400} ${DAT - 400})`} opacity={hien(t, tNgoai - 0.3, 0.6)}>
          <DongHo R={80} v={veThang(118)} t={t} />
        </g>
        <ChuThe x={S2 + 340} y={DAT + 60} co={30} op={hien(t, tNgoai - 0.3, 0.6)}>{CH5.oNha}</ChuThe>
        <g transform={`translate(${S2 + 40} ${DAT - 150}) scale(0.9)`} opacity={hien(t, tHc - 0.2, 0.6)}>
          <NguoiHat bacSi />
        </g>

        {/* 3: máy đã kiểm định */}
        <g transform={`translate(${S3 + 10} ${DAT})`} opacity={hien(t, tChon - 0.3, 0.6)}>
          <Ban w={280} cao={150} />
          <g transform="translate(140 -150) scale(1.2)">
            <MayDo />
          </g>
          <g transform={`translate(230 -330) scale(${nay(t, tChon + 0.8, 0.6)})`}>
            <DauTich r={42} />
          </g>
          <ChuThe x={200} y={-380} co={30}>{CH5.daKiemDinh}</ChuThe>
        </g>
        <g transform={`translate(${S3 - 260} ${DAT - 150}) scale(0.9)`} opacity={hien(t, tNho - 0.3, 0.6)}>
          <NguoiHat bacSi />
        </g>

        {/* 4: bước một, 30 phút */}
        <g transform={`translate(${S4} ${DAT - 330})`} opacity={hien(t, t30 - 0.3, 0.6)}>
          <DongHoBam R={105} p={dong30} chu="30" />
          <ChuThe x={0} y={150} co={28} dam={700}>phút</ChuThe>
        </g>
        {[
          <g key="a" transform="translate(0 0) scale(0.32)"><DiaAn /></g>,
          <g key="b" transform="scale(0.9)"><rect x={-60} y={-10} width={90} height={20} fill="#fffaf2" stroke={NAVY} strokeWidth={4} /><rect x={30} y={-10} width={36} height={20} fill="#e2a24a" stroke={NAVY} strokeWidth={4} /></g>,
          <g key="c"><rect x={-34} y={-36} width={64} height={60} rx={10} fill="#fffaf2" stroke={NAVY} strokeWidth={5} /><path d="M 30 -22 h 14 a 12 12 0 0 1 0 24 h -14" fill="none" stroke={NAVY} strokeWidth={5} /><path d="M -14 -56 q 6 -12 0 -22 M 6 -56 q 6 -12 0 -22" fill="none" stroke="#b8c4ce" strokeWidth={5} strokeLinecap="round" /></g>,
          <g key="d"><rect x={-44} y={-18} width={90} height={34} rx={14} fill="#e2574c" stroke={NAVY} strokeWidth={5} /><rect x={-44} y={10} width={90} height={10} fill="#ffffff" stroke={NAVY} strokeWidth={3} /></g>,
        ].map((el, i) => (
          <g key={i} transform={`translate(${S4 - 410 + i * 270} ${DAT - 110})`} opacity={hien(t, t4a[i] - 0.2, 0.5)}>
            <Cam1 r={76}>{el}</Cam1>
            <ChuThe x={0} y={170} co={28}>{CH5.b1[i]}</ChuThe>
          </g>
        ))}
        <ChuThe x={S4} y={DAT + 100} co={34} op={hien(t, tTieu - 0.2, 0.5)} mau={CAM_DAT}>{CH5.b1Tieu2}</ChuThe>

        {/* 5: bước hai, ngồi năm phút */}
        <g transform={`translate(${S5 - 140} ${DAT})`} opacity={hien(t, tNgoi - 0.3, 0.6)}>
          <NguoiNgoi />
        </g>
        <g transform={`translate(${S5 + 300} ${DAT - 330})`} opacity={hien(t, tNgoi - 0.3, 0.6)}>
          <DongHoBam R={95} p={dong5} chu="5" />
          <ChuThe x={0} y={140} co={28} dam={700}>phút</ChuThe>
        </g>
        <ChuThe x={S5 - 60} y={DAT + 60} co={30} op={hien(t, tChan - 0.2, 0.5)}>{CH5.b2Chan}</ChuThe>
        <g transform={`translate(${S5 + 480} ${DAT})`} opacity={hien(t, tCheo - 0.2, 0.5)}>
          <g transform="scale(0.5) translate(-60 0)">
            <DauCam r={190}>
              <g transform="translate(0 -150)">
                <NguoiNgoi cheo />
              </g>
            </DauCam>
          </g>
        </g>
        <ChuThe x={S5 + 480} y={DAT + 60} co={30} op={hien(t, tCheo - 0.2, 0.5)}>{CH5.b2Cheo}</ChuThe>

        {/* 6: bước ba, tay ngang tim */}
        <g transform={`translate(${S6 - 240} ${DAT})`} opacity={hien(t, tTay - 0.4, 0.6)}>
          <NguoiNgoi tay cuffA={hien(t, tQuan - 0.2, 0.5)} />
          <g transform="translate(60 0)">
            <Ban w={260} cao={186} />
          </g>
          <g transform="translate(250 -186)" opacity={hien(t, tQuan - 0.2, 0.5)}>
            <MayDo />
          </g>
          <path d="M 52 -236 C 90 -300 150 -300 166 -240" fill="none" stroke={NAVY} strokeWidth={14} opacity={hien(t, tQuan - 0.2, 0.5)} />
          <path d="M 52 -236 C 90 -300 150 -300 166 -240" fill="none" stroke="#9fb3c4" strokeWidth={8} opacity={hien(t, tQuan - 0.2, 0.5)} />
          <g transform="translate(-4 -205)" opacity={hien(t, tTay + 0.4, 0.6)}>
            <TimNho t={t} s={0.14} />
          </g>
          <line x1={10} y1={-205} x2={246} y2={-205} stroke={CAM_DAT} strokeWidth={4} strokeDasharray="12 10" opacity={hien(t, tTay + 0.8, 0.6)} />
        </g>
        <g transform={`translate(${S6 - 120} ${DAT - 440})`} opacity={hien(t, tDung - 0.2, 0.5)}>
          <DauCam r={64}>
            <path d="M -40 -22 h 80 a 12 12 0 0 1 0 28 h -52 l -20 22 v -22 h -8 a 12 12 0 0 1 0 -28 Z" fill="#fffaf2" stroke={NAVY} strokeWidth={4} />
          </DauCam>
        </g>

        {/* 7: bước bốn, cùng giờ, hai lần, ghi sổ */}
        <g transform={`translate(${S7 - 300} ${DAT - 300})`} opacity={hien(t, tGio - 0.2, 0.5)}>
          <DongHoBam R={95} p={0.25} mau="#f0a030" />
          <circle cx={0} cy={0} r={8} fill={NAVY} />
          <g transform="translate(0 -130)">
            <circle r={44} fill="url(#tg-gold)" />
            <circle r={22} fill="#ffd54a" stroke="#d9a21b" strokeWidth={4} />
          </g>
        </g>
        <ChuThe x={S7 - 300} y={DAT + 20} co={30} op={hien(t, tGio - 0.2, 0.5)}>{CH5.b4Gio}</ChuThe>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${S7 + 20 + i * 230} ${DAT - 190})`} opacity={hien(t, tHai - 0.2 + i * 0.6, 0.5)}>
            <MayDo />
          </g>
        ))}
        <ChuThe x={S7 + 130} y={DAT + 20} co={30} op={hien(t, tHai - 0.2, 0.5)}>{CH5.b4Hai}</ChuThe>
        <g transform={`translate(${S7 + 560} ${DAT - 160}) rotate(-6)`} opacity={hien(t, tGhi - 0.3, 0.6)}>
          <SoTay s={1.0} dong={Math.round(ramp(t, tGhi, tGhi + 2.5, 0, 4))} />
        </g>

        {/* 8: hai cửa ngưỡng */}
        <g transform={`translate(${S8 - 380} ${DAT})`} opacity={hien(t, tLuu, 0.6)}>
          <BienChiDan w={420} h={190} cao={170} chu={['Đo tại nhà', '135 / 85']} co={40} mau="#e3f3df" />
        </g>
        <g transform={`translate(${S8 + 320} ${DAT})`} opacity={hien(t, tThap - 0.4, 0.6)}>
          <BienChiDan w={420} h={190} cao={270} chu={['Phòng khám', '140 / 90']} co={40} mau="#fde8c8" />
        </g>
        <g transform={`translate(${S8 - 20} ${DAT - 150}) scale(0.95)`} opacity={hien(t, tMang - 0.3, 0.6)}>
          <NguoiHat bacSi />
        </g>
        <g transform={`translate(${S8 - 150} ${DAT - 60}) rotate(-8)`} opacity={hien(t, tMang - 0.3, 0.6)}>
          <SoTay s={0.5} dong={4} />
        </g>
      </Layer>
    </>
  );

  const nhanBuoc = (i: number, tu: number, den: number) => <ChuMan key={i} t={t} tu={tu} den={den} y={170} co={52} mau={CAM_DAT}>{CH5.buoc[i]}</ChuMan>;
  const tren = (
    <>
      <ChuMan t={t} tu={tDay} den={c('c5-1').hetCanh - 0.1} y={170} co={38}>{CH5.nguonCdc}</ChuMan>
      <ChuMan t={t} tu={tDo - 0.2} den={tDay - 0.2} y={170} co={50} mau={CAM_DAT}>{CH5.doLaCach}</ChuMan>
      <ChuMan t={t} tu={tCo} den={tHc - 0.2} y={170} co={42}>{CH5.motPhanBa}</ChuMan>
      <ChuMan t={t} tu={tHc} den={c('c5-2').hetCanh - 0.1} y={170} co={50} mau={CAM_DAT}>{CH5.aoChoang}</ChuMan>
      <ChuMan t={t} tu={tChon} den={tNho - 0.2} y={170} co={48}>{CH5.chonMay}</ChuMan>
      <ChuMan t={t} tu={tNho} den={tRoi - 0.2} y={170} co={46}>{CH5.chiCach}</ChuMan>
      <ChuMan t={t} tu={tRoi} den={c('c5-3').hetCanh - 0.1} y={170} co={48} mau={CAM_DAT}>{CH5.moiLanDo}</ChuMan>
      {nhanBuoc(0, c('c5-4').batDau, tuKhoa('c5-4', 'không') - 0.2)}
      <ChuMan t={t} tu={t30} den={tTieu - 0.2} y={250} co={40}>{CH5.b1Tieu}</ChuMan>
      {nhanBuoc(1, c('c5-5').batDau, tChan - 0.2)}
      <ChuMan t={t} tu={tNgoi} den={c('c5-5').hetCanh - 0.2} y={250} co={40}>{CH5.b2Tieu}</ChuMan>
      {nhanBuoc(2, c('c5-6').batDau, tQuan - 0.2)}
      <ChuMan t={t} tu={tTay} den={tQuan - 0.2} y={250} co={40}>{CH5.b3Tay}</ChuMan>
      <ChuMan t={t} tu={tQuan} den={tDung - 0.2} y={250} co={40}>{CH5.b3Quan}</ChuMan>
      <ChuMan t={t} tu={tDung} den={c('c5-6').hetCanh - 0.2} y={250} co={40} mau={CAM_DAT}>{CH5.b3Noi}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c5-6', 'sao')} den={tQuan - 0.2} y={310} co={34} mau={XANH}>{CH5.b3Tim}</ChuMan>
      {nhanBuoc(3, c('c5-7').batDau, tHai - 0.2)}
      <ChuMan t={t} tu={tHai} den={tGhi - 0.2} y={250} co={38}>{CH5.b4Hai}</ChuMan>
      <ChuMan t={t} tu={tGhi} den={c('c5-7').hetCanh - 0.2} y={250} co={40}>{CH5.b4So}</ChuMan>
      <ChuMan t={t} tu={tLuu} den={tThap - 0.2} y={170} co={38}>{CH5.nguonNhs}</ChuMan>
      <ChuMan t={t} tu={tMang} den={c('c5-8').hetCanh} y={170} co={46} mau={XANH}>{CH5.mangSo}</ChuMan>
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: S6 - 240 + 38, y: DAT - 221}} lech={{x: -260, y: -170}} text="Vòng bít" tu={tQuan} den={tQuan + 2.2} />
    </>
  );

  return <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={5} />;
};

void KEM;
