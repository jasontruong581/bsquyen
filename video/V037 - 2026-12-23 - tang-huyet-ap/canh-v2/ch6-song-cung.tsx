/* Chương 6 "Sống cùng huyết áp" (57 s): một con đường đi qua sáu trạm: đồng hồ với bốn việc trong tay bạn, gian bếp (nước chấm, mì gói, đồ muối, đĩa DASH), công viên (150 phút mỗi tuần),
   rượu bia / giấc ngủ / căng thẳng, ngã rẽ "đổi lối sống hay thêm thuốc" với bác sĩ đứng giữa, và lọ thuốc với ba dấu cấm (tự ngừng, tự đổi liều, dùng chung).
   YMYL: không tên thuốc, không liều, không bảo đảm kết quả; "việc chọn thuốc là của bác sĩ". */
import {Layer, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CH6} from './chu-c';
import {canh, tuKhoa} from './moc-day-du';
import {ChuMan, ChuThe, Doi, HOME, K, KT, lamMay, May, MatDat, ramp, TheGioiHa} from './the-gioi-ha';
import {BienChiDan, CAM_DAT, DauCam, DauChan, DauTich, DiaAn, DongHo, DongHoBam, hien, LoMuoi, LoThuoc, Ly, MayCangThang, NAVY, NguoiHat, nay, SoTay, TrangNgu, veThang, VienThuoc, XANH, Can} from './vat-ha';

const DAT = 420;
const H0 = 0; // đồng hồ
const KX = 1750; // bếp
const PX = 3300; // công viên
const RX = 4900; // rượu bia, ngủ
const FX = 6450; // ngã rẽ
const TX = 7950; // lọ thuốc

const cam6 = lamMay([
  K('c6-1', 0, H0, 220, 0.9),
  KT('c6-1', 'ăn nhạt', H0 - 80, 220, 0.95),
  KT('c6-1', 'vận động', H0 + 120, 220, 0.95),
  K('c6-1', 0.97, H0 + 60, 220, 0.95, 0.4),
  K('c6-2', 0.04, KX - 600, 250, 0.95, 0.5),
  KT('c6-2', 'nước chấm', KX - 520, 250, 0.95),
  KT('c6-2', 'chế độ', KX + 80, 230, 0.95),
  K('c6-2', 0.98, KX + 90, 230, 1.0, 0.4),
  K('c6-3', 0.05, PX, 230, 0.95, 0.5),
  KT('c6-3', 'ít', PX, 230, 0.95),
  KT('c6-3', 'bơi', PX + 60, 260, 0.95),
  K('c6-3', 0.98, PX + 90, 260, 0.95, 0.4),
  K('c6-4', 0.04, RX - 300, 250, 0.95, 0.5),
  KT('c6-4', 'rượu', RX - 300, 250, 0.95),
  KT('c6-4', 'ngủ', RX + 200, 250, 0.95),
  KT('c6-4', 'giảm', RX + 520, 250, 0.95),
  K('c6-4', 0.98, RX + 540, 250, 0.95, 0.4),
  K('c6-5', 0.05, FX, 240, 0.9, 0.5),
  K('c6-5', 0.98, FX + 40, 240, 0.95),
  K('c6-6', 0.06, TX, 240, 0.9, 0.5),
  KT('c6-6', 'đừng', TX, 240, 0.9),
  K('c6-6', 0.9, TX + 120, 240, 0.85),
  K('c6-6', 0.99, TX + 170, 240, 0.85),
]);

const Chai = () => (
  <g>
    <rect x={-30} y={-70} width={60} height={110} rx={10} fill="#b66a2c" stroke={NAVY} strokeWidth={5} />
    <rect x={-14} y={-110} width={28} height={44} fill="#b66a2c" stroke={NAVY} strokeWidth={5} />
    <rect x={-20} y={-122} width={40} height={16} rx={4} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
    <rect x={-22} y={-40} width={44} height={50} rx={4} fill="#fffaf2" />
  </g>
);
const GoiMi = () => (
  <g>
    <path d="M -64 40 L -56 -50 L 56 -50 L 64 40 Z" fill="#f0a030" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -50 -4 q 14 -18 28 0 t 28 0 t 28 0" fill="none" stroke="#fff6dc" strokeWidth={7} strokeLinecap="round" />
    <path d="M -50 20 q 14 -18 28 0 t 28 0 t 28 0" fill="none" stroke="#fff6dc" strokeWidth={7} strokeLinecap="round" />
  </g>
);
const HuMuoi = () => (
  <g>
    <rect x={-46} y={-84} width={92} height={22} rx={6} fill="#a9b6c4" stroke={NAVY} strokeWidth={5} />
    <rect x={-52} y={-62} width={104} height={104} rx={16} fill="#dff0e0" stroke={NAVY} strokeWidth={5} />
    <ellipse cx={-14} cy={-14} rx={20} ry={32} fill="#7cbf6a" stroke={NAVY} strokeWidth={3} transform="rotate(20 -14 -14)" />
    <ellipse cx={22} cy={10} rx={18} ry={28} fill="#7cbf6a" stroke={NAVY} strokeWidth={3} transform="rotate(-24 22 10)" />
  </g>
);
const BongChiaGiat = ({x, y, a}: {x: number; y: number; a: number}) => (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={i} cx={-20 + i * 8} cy={-6 + (i % 2) * 6} r={4} fill="#fff" stroke={NAVY} strokeWidth={2} />
    ))}
  </g>
);

export const Chuong6 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam: Cam = cam6(t);
  const c = (id: string) => canh.find((x) => x.id === id)!;

  const m1 = [tuKhoa('c6-1', 'ăn nhạt'), tuKhoa('c6-1', 'giảm cân'), tuKhoa('c6-1', 'vận động'), tuKhoa('c6-1', 'bỏ thuốc')];
  const kim = veThang(150) - 0.06 * m1.filter((m) => t >= m + 0.8).length - 0.012 * Math.max(0, Math.min(1, (t - m1[3]) / 1.2));
  const tNc = tuKhoa('c6-2', 'nước chấm');
  const tMi = tuKhoa('c6-2', 'mì gói');
  const tDm = tuKhoa('c6-2', 'đồ muối');
  const tTh = tuKhoa('c6-2', 'thường');
  const tDash = tuKhoa('c6-2', 'chế độ');
  const tRau = tuKhoa('c6-2', 'rau');
  const tTc = tuKhoa('c6-2', 'trái cây');
  const tNg = tuKhoa('c6-2', 'ngũ cốc');
  const tDau = tuKhoa('c6-2', 'đậu');
  const t150 = tuKhoa('c6-3', 'ít');
  const tBo = tuKhoa('c6-3', 'đi bộ');
  const tBoi = tuKhoa('c6-3', 'bơi');
  const tNhay = tuKhoa('c6-3', 'nhảy');
  const dong = ramp(t, t150, c('c6-3').hetCanh - 1.0, 0, 1);

  const tRuou = tuKhoa('c6-4', 'rượu');
  const tNgu = tuKhoa('c6-4', 'ngủ');
  const tGiam = tuKhoa('c6-4', 'giảm');
  const tCo1 = tuKhoa('c6-5', 'có người');
  const tCo2 = tuKhoa('c6-5', 'có người', 1);
  const tBs = tuKhoa('c6-5', 'theo');
  const tViec = tuKhoa('c6-5', 'việc');
  const tUong = tuKhoa('c6-6', 'uống');
  const tNgung = tuKhoa('c6-6', 'đừng tự ngừng');
  const tDoi = tuKhoa('c6-6', 'đừng tự đổi');
  const tChung = tuKhoa('c6-6', 'đừng dùng');
  const tMuon = tuKhoa('c6-6', 'muốn');

  const lop = (
    <>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        {Array.from({length: 14}, (_, i) => (
          <May key={i} x={-300 + i * 560} y={150 + ((i * 109) % 230)} s={0.9 + (i % 3) * 0.3} op={0.5 + 0.15 * (i % 2)} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <Doi x0={-1400} x1={7200} y={660} cao={170} mau="#f2cdb3" pha={4.2} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <Doi x0={-1400} x1={9200} y={820} cao={120} mau="#ecc3a6" pha={5.5} />
      </Layer>

      <Layer cam={cam} f={1} home={HOME}>
        <MatDat x0={-900} x1={9400} y={DAT} mau="#e8c9a0" />

        {/* đồng hồ và bốn việc */}
        <g transform={`translate(${H0} 0)`}>
          <rect x={-14} y={DAT - 90} width={28} height={90} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
          <g transform={`translate(0 ${DAT - 240})`}>
            <DongHo R={150} v={kim} t={t} />
          </g>
        </g>
        <g opacity={hien(t, m1[0], 0.5)} transform={`translate(${H0 - 620} ${DAT - 100})`}>
          <LoMuoi s={0.8} />
        </g>
        <g opacity={hien(t, m1[1], 0.5)} transform={`translate(${H0 - 330} ${DAT - 95})`}>
          <rect x={-70} y={-20} width={140} height={28} rx={6} fill="#dfe8ef" stroke={NAVY} strokeWidth={5} />
          <rect x={-36} y={-100} width={72} height={84} rx={8} fill="#fffaf2" stroke={NAVY} strokeWidth={5} />
          <path d="M -14 -66 h 28" stroke={XANH} strokeWidth={6} strokeLinecap="round" />
        </g>
        <g opacity={hien(t, m1[2], 0.5)}>
          <DauChan x={H0 + 340} y={DAT - 60} goc={-10} />
          <DauChan x={H0 + 400} y={DAT - 100} goc={-10} tr />
          <DauChan x={H0 + 470} y={DAT - 60} goc={-10} />
        </g>
        <g opacity={hien(t, m1[3], 0.5)} transform={`translate(${H0 + 700} ${DAT - 80})`}>
          <DauCam r={90}>
            <g transform="scale(0.7)">
              <rect x={-80} y={-12} width={110} height={24} fill="#fffaf2" stroke={NAVY} strokeWidth={4} />
              <rect x={30} y={-12} width={50} height={24} fill="#e2a24a" stroke={NAVY} strokeWidth={4} />
              <rect x={-92} y={-12} width={14} height={24} fill="#c0392b" stroke={NAVY} strokeWidth={4} />
            </g>
          </DauCam>
        </g>
        {[CH6.anNhat, CH6.giamCan, CH6.vanDong, CH6.boThuoc].map((s, i) => (
          <ChuThe key={s} x={[H0 - 620, H0 - 330, H0 + 400, H0 + 700][i]} y={DAT + 60} co={30} op={hien(t, m1[i], 0.5)}>
            {s}
          </ChuThe>
        ))}

        {/* bếp */}
        {[
          {x: KX - 700, el: <Chai />, ten: CH6.nuocCham, at: tNc},
          {x: KX - 530, el: <GoiMi />, ten: CH6.miGoi, at: tMi},
          {x: KX - 340, el: <HuMuoi />, ten: CH6.doMuoi, at: tDm},
        ].map(({x, el, ten, at}) => (
          <g key={ten} opacity={hien(t, at - 0.2, 0.5)}>
            <g transform={`translate(${x} ${DAT - 60})`}>{el}</g>
            <BongChiaGiat x={x} y={DAT - 200} a={hien(t, tTh, 0.6)} />
            <ChuThe x={x} y={DAT + 60} co={30}>{ten}</ChuThe>
          </g>
        ))}
        <ChuThe x={KX - 530} y={DAT - 270} co={36} op={hien(t, tTh, 0.6)} mau={CAM_DAT}>{CH6.matHon}</ChuThe>
        <g opacity={hien(t, tDash - 0.2, 0.7)}>
          <rect x={KX + 70 - 12} y={DAT - 120} width={24} height={120} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
          <g transform={`translate(${KX + 70} ${DAT - 250}) scale(1.0)`}>
            <DiaAn />
          </g>
          <ChuThe x={KX + 70} y={DAT - 420} co={42}>{CH6.dash}</ChuThe>
          <ChuThe x={KX + 70 - 190} y={DAT - 300} co={32} anchor="end" op={hien(t, tTc, 0.4)}>{CH6.dashPhan[1]}</ChuThe>
          <ChuThe x={KX + 70 - 190} y={DAT - 240} co={32} anchor="end" op={hien(t, tDau, 0.4)}>{CH6.dashPhan[3]}</ChuThe>
          <ChuThe x={KX + 70 + 190} y={DAT - 320} co={32} anchor="start" op={hien(t, tRau, 0.4)}>{CH6.dashPhan[0]}</ChuThe>
          <ChuThe x={KX + 70 + 190} y={DAT - 200} co={32} anchor="start" op={hien(t, tNg, 0.4)}>{CH6.dashPhan[2]}</ChuThe>
          <g transform={`translate(${KX + 70 + 360} ${DAT - 70})`} opacity={hien(t, tuKhoa('c6-2', 'ít natri'), 0.5)}>
            <DauCam r={64}>
              <g transform="scale(0.55)">
                <LoMuoi />
              </g>
            </DauCam>
          </g>
          <ChuThe x={KX + 70 + 360} y={DAT + 60} co={30} op={hien(t, tuKhoa('c6-2', 'ít natri'), 0.5)}>{CH6.itNatri}</ChuThe>
        </g>

        {/* công viên */}
        <g opacity={hien(t, t150 - 0.3, 0.7)} transform={`translate(${PX} ${DAT - 330})`}>
          <DongHoBam R={105} p={dong} chu="150" />
          <ChuThe x={0} y={160} co={30} dam={700}>phút</ChuThe>
        </g>
        <g opacity={hien(t, t150, 0.7)}>
          {Array.from({length: 7}, (_, i) => (
            <g key={i} transform={`translate(${PX - 270 + i * 90} ${DAT - 110})`}>
              <rect x={-34} y={-34} width={68} height={68} rx={10} fill="#fffaf2" stroke={NAVY} strokeWidth={4} />
              {dong > (i + 0.5) / 7 && (
                <g transform="scale(0.55)">
                  <DauTich r={30} />
                </g>
              )}
            </g>
          ))}
        </g>
        <ChuThe x={PX} y={DAT + 60} co={34} op={hien(t, t150, 0.7)}>{CH6.hangTuan}</ChuThe>
        <g opacity={hien(t, tBo - 0.2, 0.5)}>
          {[0, 1, 2, 3].map((i) => (
            <DauChan key={i} x={PX - 520 + i * 70} y={DAT - 40 - (i % 2) * 28} goc={-90} tr={i % 2 === 0} />
          ))}
          <ChuThe x={PX - 430} y={DAT + 60} co={30}>{CH6.dangVanDong[0]}</ChuThe>
        </g>
        <g opacity={hien(t, tBoi - 0.2, 0.5)} transform={`translate(${PX + 500} ${DAT - 50})`}>
          <path d="M -90 8 q 15 -16 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0" fill="none" stroke="#5aa0d0" strokeWidth={8} strokeLinecap="round" />
          <path d="M -90 34 q 15 -16 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0" fill="none" stroke="#9cc3e4" strokeWidth={8} strokeLinecap="round" />
          <circle cx={Math.sin(t * 1.6) * 20} cy={-16 + Math.sin(t * 3) * 3} r={20} fill="#f2c9a0" stroke={NAVY} strokeWidth={4} />
          <ChuThe x={0} y={110} co={30}>{CH6.dangVanDong[1]}</ChuThe>
        </g>
        <g opacity={hien(t, tNhay - 0.2, 0.5)} transform={`translate(${PX + 760} ${DAT - 150 + 12 * Math.abs(Math.sin(t * 4))}) rotate(${8 * Math.sin(t * 4)}) scale(0.7)`}>
          <NguoiHat ao="#e7a88a" />
        </g>
        <ChuThe x={PX + 760} y={DAT + 60} co={30} op={hien(t, tNhay - 0.2, 0.5)}>{CH6.dangVanDong[2]}</ChuThe>

        {/* rượu bia, giấc ngủ, căng thẳng */}
        <g opacity={hien(t, tRuou - 0.2, 0.6)} transform={`translate(${RX - 300} ${DAT - 150})`}>
          <DauCam r={100}>
            <g transform="translate(0 -40) scale(0.85)">
              <Ly />
            </g>
          </DauCam>
        </g>
        <ChuThe x={RX - 300} y={DAT + 60} co={30} op={hien(t, tRuou - 0.2, 0.6)}>{CH6.ruou}</ChuThe>
        <g opacity={hien(t, tNgu - 0.2, 0.6)} transform={`translate(${RX + 200} ${DAT - 200}) scale(1.15)`}>
          <TrangNgu t={t} />
        </g>
        <ChuThe x={RX + 220} y={DAT + 60} co={30} op={hien(t, tNgu - 0.2, 0.6)}>{CH6.ngu}</ChuThe>
        <g opacity={hien(t, tGiam - 0.2, 0.6)} transform={`translate(${RX + 560} ${DAT - 230}) scale(${1.4 - 0.5 * ramp(t, tGiam, tGiam + 2, 0, 1)})`}>
          <MayCangThang />
        </g>
        <ChuThe x={RX + 560} y={DAT + 60} co={30} op={hien(t, tGiam - 0.2, 0.6)}>{CH6.cangThang}</ChuThe>

        {/* ngã rẽ */}
        <g transform={`translate(${FX - 380} ${DAT})`} opacity={hien(t, tCo1 - 0.2, 0.6)}>
          <BienChiDan w={380} h={130} cao={200} chu={['Có người chỉ cần', 'đổi lối sống']} co={34} mau="#e3f3df" />
          <g transform="translate(0 -420) scale(0.7)">
            <DauChan x={-30} y={0} goc={-90} />
            <DauChan x={30} y={0} goc={-90} tr />
          </g>
        </g>
        <g transform={`translate(${FX + 380} ${DAT})`} opacity={hien(t, tCo2 - 0.2, 0.6)}>
          <BienChiDan w={380} h={130} cao={200} chu={['Có người cần', 'thêm thuốc']} co={34} mau="#fde8c8" />
          <g transform="translate(0 -420) scale(0.6)">
            <LoThuoc />
          </g>
        </g>
        <g transform={`translate(${FX} ${DAT - 140}) scale(0.95)`} opacity={hien(t, tBs - 0.2, 0.6)}>
          <NguoiHat bacSi />
        </g>
        <g transform={`translate(${FX + 130} ${DAT - 60}) rotate(-8)`} opacity={hien(t, tViec - 0.2, 0.6)}>
          <SoTay s={0.4} dong={2} />
        </g>

        {/* lọ thuốc và ba dấu cấm */}
        <g transform={`translate(${TX} ${DAT - 150}) scale(${1.5 * nay(t, tUong - 0.3, 0.7)})`} opacity={hien(t, tUong - 0.3, 0.5)}>
          <LoThuoc />
        </g>
        <g transform={`translate(${TX + 110} ${DAT - 330})`} opacity={hien(t, tUong + 1.4, 0.5)}>
          <DauTich r={38} />
        </g>
        <g transform={`translate(${TX - 420} ${DAT - 130})`} opacity={hien(t, tNgung - 0.2, 0.5)}>
          <DauCam r={86}>
            <g transform="scale(1.7)">
              <VienThuoc r={16} />
            </g>
          </DauCam>
        </g>
        <g transform={`translate(${TX} ${DAT - 440})`} opacity={hien(t, tDoi - 0.2, 0.5)}>
          <DauCam r={86}>
            <g transform="translate(-26 0) scale(1.4)">
              <VienThuoc r={16} />
            </g>
            <g transform="translate(26 0) scale(1.4)">
              <VienThuoc r={16} mau="#f0c0a0" />
            </g>
          </DauCam>
        </g>
        <g transform={`translate(${TX + 430} ${DAT - 130})`} opacity={hien(t, tChung - 0.2, 0.5)}>
          <DauCam r={96}>
            <g transform="translate(-44 4) scale(0.38)">
              <NguoiHat ao="#8fb3d9" />
            </g>
            <g transform="translate(44 4) scale(0.38)">
              <NguoiHat ao="#e7a88a" />
            </g>
            <g transform="translate(0 -4) scale(0.5)">
              <LoThuoc />
            </g>
          </DauCam>
        </g>
        <ChuThe x={TX - 420} y={DAT + 60} co={28} op={hien(t, tNgung - 0.2, 0.5)}>Tự ngừng thuốc</ChuThe>
        <ChuThe x={TX + 430} y={DAT + 60} co={28} op={hien(t, tChung - 0.2, 0.5)}>Dùng chung thuốc</ChuThe>
        <g transform={`translate(${TX + 800} ${DAT - 140}) scale(0.95)`} opacity={hien(t, tMuon - 0.2, 0.6)}>
          <NguoiHat bacSi />
        </g>
      </Layer>
    </>
  );

  const tren = (
    <>
      <ChuMan t={t} tu={c('c6-1').batDau + 0.3} den={tuKhoa('c6-1', 'theo') - 0.1} y={170} co={46}>{CH6.tinTot}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c6-1', 'theo')} den={c('c6-1').hetCanh - 0.1} y={170} co={38}>{CH6.nguonWho}</ChuMan>
      <ChuMan t={t} tu={tuKhoa('c6-3', 'về')} den={c('c6-3').hetCanh - 0.2} y={170} co={38}>{`${CH6.nguonWho} · ${CH6.mucVua}`}</ChuMan>
      <ChuMan t={t} tu={tBs} den={tViec - 0.2} y={170} co={38}>{`${CH6.nguonWho}: ${CH6.tuyBenhKhac}`}</ChuMan>
      <ChuMan t={t} tu={tViec} den={c('c6-5').hetCanh} y={170} co={48} mau={CAM_DAT}>{CH6.bacSiChon}</ChuMan>
      <ChuMan t={t} tu={tUong} den={tNgung - 0.2} y={170} co={46} mau={XANH}>{CH6.uongDung}</ChuMan>
      <ChuMan t={t} tu={tNgung} den={tDoi - 0.2} y={170} co={46} mau={CAM_DAT}>{CH6.khongNgung}</ChuMan>
      <ChuMan t={t} tu={tDoi} den={tChung - 0.2} y={170} co={46} mau={CAM_DAT}>{CH6.khongDoiLieu}</ChuMan>
      <ChuMan t={t} tu={tChung} den={tMuon - 0.2} y={170} co={44} mau={CAM_DAT}>{CH6.khongDungChung}</ChuMan>
      <ChuMan t={t} tu={tMuon} den={c('c6-6').hetCanh} y={170} co={46}>{CH6.hoiBacSi}</ChuMan>
    </>
  );

  return <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={6} />;
};

void Can;
void BienChiDan;
