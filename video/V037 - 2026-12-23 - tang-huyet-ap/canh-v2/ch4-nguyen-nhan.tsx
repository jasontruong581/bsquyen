/* Chương 4 "Vì sao huyết áp tăng" (45 s): một con đường dài, máy quay đi dọc theo. Đoạn "không đổi được" (tuổi, gia đình, bệnh đi kèm) rồi đoạn "đổi được"
   (ăn mặn, cân nặng, vận động, rượu bia, thuốc lá), góc riêng cho muối, căng thẳng/giấc ngủ/thuốc, và cuối cùng cụm nguyên nhân quanh đồng hồ rồi tay lái "phần chủ động".
   Đồng hồ áp lực cố định ở góc phải trên (lớp màn hình) nhích lên theo từng yếu tố hiện ra. */
import {Layer, NhanTheGioi, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CH4} from './chu-b';
import {canh, tuKhoa} from './moc-day-du';
import {ChuMan, ChuThe, Doi, HOME, K, KT, lamMay, May, MatDat, ramp, TheGioiHa, tc} from './the-gioi-ha';
import {BienChiDan, CAM_DAT, DauCam, DongHo, hien, KEM, LoMuoi, LoThuoc, Ly, MayCangThang, NAVY, NguoiHat, NhaNho, Ong, Than, TrangNgu, veThang, XANH, Can, nay} from './vat-ha';

const DAT = 400;
const AX = 520; // tuổi
const GX = 1000; // gia đình
const BX = 1480; // bệnh đi kèm
const MX = [2300, 2700, 3100, 3500, 3900]; // đổi được
const SALT = 4650;
const KALI = 4980;
const NG1 = 5380;
const NG2 = 5760;
const STRESS = 6150;
const MOON = 6550;
const PILL = 7030;
const DOC = 7330;
const FIN = 8800;

const cam4Goc = lamMay([
  K('c4-1', 0, AX + 40, 230, 0.95),
  KT('c4-1', 'tuổi', AX + 40, 230, 0.95),
  KT('c4-1', 'trong nhà', GX, 230, 0.95),
  KT('c4-1', 'hoặc', BX - 30, 230, 0.95),
  KT('c4-1', 'tiểu', BX + 230, 230, 0.95),
  K('c4-1', 0.99, MX[0] - 150, 230, 0.95, 0.4),
  KT('c4-2', 'ăn', MX[0], 230, 0.95),
  KT('c4-2', 'thừa', MX[1], 230, 0.95),
  KT('c4-2', 'ít vận', MX[2], 230, 0.95),
  KT('c4-2', 'uống', MX[3], 230, 0.95),
  KT('c4-2', 'hút', MX[4], 230, 0.95),
  K('c4-2', 0.99, MX[4] + 250, 230, 0.95, 0.4),
  K('c4-3', 0.04, SALT + 100, 230, 0.95, 0.5),
  KT('c4-3', 'ít kali', SALT + 190, 230, 0.95),
  KT('c4-3', 'một số', NG1 + 190, 230, 0.95),
  KT('c4-3', 'di truyền', NG1 + 200, 230, 1.0),
  K('c4-3', 0.99, STRESS - 100, 230, 0.95, 0.4),
  K('c4-4', 0.02, STRESS, 230, 0.95, 0.5),
  KT('c4-4', 'ngủ', MOON, 230, 0.95),
  KT('c4-4', 'một số', PILL + 100, 230, 0.95),
  KT('c4-4', 'đừng', PILL + 180, 230, 1.0),
  K('c4-4', 0.99, FIN - 200, 230, 0.95, 0.4),
  K('c4-5', 0.05, FIN, 220, 0.9, 0.5),
  K('c4-5', 0.99, FIN, 220, 0.98),
]);
/** phóng thêm 1,25 lần: vật trên đường to hơn, nhãn dễ đọc */
const cam4 = (t: number): Cam => {
  const c = cam4Goc(t);
  return {x: c.x, y: c.y, z: c.z * 1.25};
};

const Sofa = () => (
  <g>
    <rect x={-100} y={-120} width={200} height={80} rx={22} fill="#7aa6c8" stroke={NAVY} strokeWidth={5} />
    <rect x={-120} y={-70} width={50} height={96} rx={16} fill="#6592b6" stroke={NAVY} strokeWidth={5} />
    <rect x={70} y={-70} width={50} height={96} rx={16} fill="#6592b6" stroke={NAVY} strokeWidth={5} />
    <rect x={-84} y={-62} width={168} height={72} rx={14} fill="#8db6d6" stroke={NAVY} strokeWidth={5} />
    <rect x={-110} y={26} width={14} height={18} fill={NAVY} />
    <rect x={96} y={26} width={14} height={18} fill={NAVY} />
  </g>
);
const DieuThuoc = () => (
  <g>
    <rect x={-80} y={-12} width={110} height={24} fill="#fffaf2" stroke={NAVY} strokeWidth={4} />
    <rect x={30} y={-12} width={50} height={24} fill="#e2a24a" stroke={NAVY} strokeWidth={4} />
    <rect x={-92} y={-12} width={14} height={24} fill="#c0392b" stroke={NAVY} strokeWidth={4} />
    {[0, 1].map((i) => (
      <path key={i} d={`M ${-96 - i * 6} -16 c -14 -26 14 -34 0 -62`} fill="none" stroke="#b8c4ce" strokeWidth={5} strokeLinecap="round" />
    ))}
  </g>
);
const Chuoi = () => (
  <g>
    <path d="M -64 -34 C -34 56 44 52 70 -44 C 38 16 -30 16 -64 -34 Z" fill="#f6d24a" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -64 -34 l -8 -8 M 70 -44 l 8 -4" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
  </g>
);
const DuongVien = ({a = 1}: {a?: number}) => (
  <g opacity={a}>
    <rect x={-26} y={-26} width={52} height={52} rx={6} fill="#ffffff" stroke={NAVY} strokeWidth={4} transform="rotate(12)" />
    <path d="M -14 -12 L 4 -18" stroke="#d6e4ee" strokeWidth={6} strokeLinecap="round" transform="rotate(12)" />
  </g>
);
const TayLai = () => (
  <g>
    <circle r={112} fill="none" stroke={NAVY} strokeWidth={34} />
    <circle r={112} fill="none" stroke="#3d8b4f" strokeWidth={22} />
    {[0, 120, 240].map((g) => (
      <rect key={g} x={-9} y={-104} width={18} height={96} fill="#3d8b4f" stroke={NAVY} strokeWidth={4} transform={`rotate(${g})`} />
    ))}
    <circle r={34} fill="#3d8b4f" stroke={NAVY} strokeWidth={6} />
  </g>
);

export const Chuong4 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam: Cam = cam4(t);
  const c = (id: string) => canh.find((x) => x.id === id)!;

  /* thời điểm hiện từng yếu tố */
  const mocTuoi = tuKhoa('c4-1', 'tuổi');
  const mocNha = tuKhoa('c4-1', 'trong nhà');
  const mocBenh = tuKhoa('c4-1', 'hoặc');
  const mocDoi = [tuKhoa('c4-2', 'ăn'), tuKhoa('c4-2', 'thừa'), tuKhoa('c4-2', 'ít vận'), tuKhoa('c4-2', 'uống'), tuKhoa('c4-2', 'hút')];
  const tMuoi = tuKhoa('c4-3', 'muối');
  const tKali = tuKhoa('c4-3', 'ít kali');
  const tNhay = tuKhoa('c4-3', 'một số');
  const tDt = tuKhoa('c4-3', 'di truyền');
  const tCang = tuKhoa('c4-4', 'căng');
  const tNgu = tuKhoa('c4-4', 'ngủ');
  const tThuoc = tuKhoa('c4-4', 'một số');
  const tDung = tuKhoa('c4-4', 'đừng');
  const tKhongLoi = tuKhoa('c4-5', 'bệnh');
  const tChuDong = tuKhoa('c4-5', 'và');

  const moc = [mocTuoi, mocNha, mocBenh, ...mocDoi, tMuoi, tNhay, tCang, tNgu, tThuoc];
  const dem = moc.filter((m) => t >= m).length;
  const kim = veThang(118) + 0.026 * dem + 0.012 * Math.sin(t * 2);
  const tuoiGia = ramp(t, mocTuoi, mocTuoi + 2.8, 0, 1);

  /* muối roi */
  const roi = Math.max(0, t - tMuoi);
  const tinhMuoi = ramp(t, tMuoi, tNhay, 0, 1);
  const cumX = FIN;
  const gocXoay = t * 0.18;

  const lop = (
    <>
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        {Array.from({length: 10}, (_, i) => (
          <May key={i} x={-300 + i * 600} y={150 + ((i * 113) % 230)} s={0.9 + (i % 3) * 0.3} op={0.5 + 0.15 * (i % 2)} />
        ))}
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <Doi x0={-1400} x1={7600} y={650} cao={170} mau="#f2cdb3" pha={0.2} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <Doi x0={-1400} x1={9000} y={820} cao={120} mau="#ecc3a6" pha={1.9} />
      </Layer>

      <Layer cam={cam} f={1} home={HOME}>
        <MatDat x0={-500} x1={10000} y={DAT} mau="#e8c9a0" />

        {/* đoạn không đổi được */}
        <g transform="translate(180 400)">
          <BienChiDan w={330} h={100} cao={230} chu={[CH4.khongDoi]} co={38} />
        </g>
        <g opacity={hien(t, mocTuoi - 0.2, 0.6)}>
          <g transform={`translate(${AX} 295)`}>
            <rect x={-150} y={50} width={300} height={56} rx={6} fill="#a67c52" stroke={NAVY} strokeWidth={5} />
            <g transform="translate(0 0)">
              <Ong pts={[{x: -130, y: 0}, {x: 130, y: 0}]} r={26} ap={0.1} cung={tuoiGia * 0.85} doDay={tuoiGia * 16} t={t} hat={5} toc={1 - 0.5 * tuoiGia} bich={[true, true]} />
            </g>
          </g>
          <ChuThe x={AX} y={DAT + 60} co={34}>{CH4.tuoi}</ChuThe>
          <ChuThe x={AX} y={DAT + 100} co={26} dam={600}>{CH4.tuoiPhu}</ChuThe>
        </g>
        <g opacity={hien(t, mocNha - 0.2, 0.6)}>
          <g transform={`translate(${GX} ${DAT - 88})`}>
            <NhaNho w={220} sang={0.7} />
          </g>
          {/* cây gia đình */}
          <g stroke={NAVY} strokeWidth={5} fill="none">
            <path d={`M ${GX - 60} 60 V 100 H ${GX} V 130 M ${GX + 60} 60 V 100 H ${GX}`} />
          </g>
          {[
            [-60, 40, true],
            [60, 40, false],
            [0, 150, true],
          ].map(([dx, y, am], i) => (
            <circle key={i} cx={GX + (dx as number)} cy={y as number} r={24} fill={am ? '#f0a030' : '#d6e4ee'} stroke={NAVY} strokeWidth={5} />
          ))}
          <ChuThe x={GX} y={DAT + 60} co={34}>{CH4.giaDinh}</ChuThe>
        </g>
        <g opacity={hien(t, mocBenh - 0.2, 0.6)}>
          <g transform={`translate(${BX - 60} ${DAT - 130})`}>
            <Than s={0.55} t={t} ton={0.2} />
          </g>
          <g transform={`translate(${BX + 240} ${DAT - 30})`}>
            <DuongVien />
            <g transform="translate(60 12)">
              <DuongVien />
            </g>
            <g transform="translate(26 -44)">
              <DuongVien />
            </g>
          </g>
          <ChuThe x={BX - 40} y={DAT + 60} co={32}>{CH4.thanBenh}</ChuThe>
          <ChuThe x={BX + 260} y={DAT + 60} co={32} op={hien(t, tuKhoa('c4-1', 'tiểu'), 0.5)}>{CH4.tieuDuong}</ChuThe>
        </g>

        {/* đoạn đổi được */}
        <g transform="translate(1980 400)">
          <BienChiDan w={290} h={100} cao={230} chu={[CH4.doiDuoc]} co={38} mau="#e3f3df" />
        </g>
        <g opacity={hien(t, mocDoi[0] - 0.2, 0.5)} transform={`translate(${MX[0]} ${DAT - 104})`}>
          <LoMuoi s={0.85} />
        </g>
        <ChuThe x={MX[0]} y={DAT + 60} co={32} op={hien(t, mocDoi[0] - 0.2, 0.5)}>{CH4.man}</ChuThe>
        <g opacity={hien(t, mocDoi[1] - 0.2, 0.5)} transform={`translate(${MX[1]} ${DAT - 150}) rotate(-72) scale(0.7)`}>
          <Can />
        </g>
        <g opacity={hien(t, mocDoi[1] - 0.2, 0.5)}>
          <rect x={MX[1] - 70} y={DAT - 28} width={140} height={28} rx={6} fill="#dfe8ef" stroke={NAVY} strokeWidth={5} />
          <rect x={MX[1] - 36} y={DAT - 110} width={72} height={84} rx={8} fill="#fffaf2" stroke={NAVY} strokeWidth={5} />
          <path d={`M ${MX[1] - 14} ${DAT - 80} h 28`} stroke={XANH} strokeWidth={6} strokeLinecap="round" />
        </g>
        <ChuThe x={MX[1]} y={DAT + 60} co={32} op={hien(t, mocDoi[1] - 0.2, 0.5)}>{CH4.can}</ChuThe>
        <g opacity={hien(t, mocDoi[2] - 0.2, 0.5)} transform={`translate(${MX[2]} ${DAT - 40})`}>
          <Sofa />
        </g>
        <ChuThe x={MX[2]} y={DAT + 60} co={32} op={hien(t, mocDoi[2] - 0.2, 0.5)}>{CH4.ghe}</ChuThe>
        <g opacity={hien(t, mocDoi[3] - 0.2, 0.5)} transform={`translate(${MX[3]} ${DAT - 110}) scale(0.9)`}>
          <Ly />
        </g>
        <ChuThe x={MX[3]} y={DAT + 60} co={32} op={hien(t, mocDoi[3] - 0.2, 0.5)}>{CH4.ruou}</ChuThe>
        <g opacity={hien(t, mocDoi[4] - 0.2, 0.5)} transform={`translate(${MX[4]} ${DAT - 110})`}>
          <DauCam r={92}>
            <DieuThuoc />
          </DauCam>
        </g>
        <ChuThe x={MX[4]} y={DAT + 60} co={32} op={hien(t, mocDoi[4] - 0.2, 0.5)}>{CH4.thuoc}</ChuThe>

        {/* muối, kali, nhạy cảm, di truyền */}
        <g opacity={hien(t, tMuoi - 0.3, 0.6)}>
          <g transform={`translate(${SALT} ${DAT - 190}) rotate(${-40 + 4 * Math.sin(t * 3)}) scale(1.5)`}>
            <LoMuoi s={1} />
          </g>
          <g transform={`translate(${SALT + 150} ${DAT})`}>
            <path d={`M -90 0 Q 0 ${-70 * Math.min(1, roi / 3)} 90 0 Z`} fill="#fdfdfd" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
          </g>
          {Array.from({length: 14}, (_, i) => {
            const ph = ((t * 0.9 + i * 0.37) % 1);
            return <circle key={i} cx={SALT + 120 + ph * 40 + (i % 3) * 8} cy={DAT - 330 + ph * 330} r={4.5} fill="#ffffff" stroke={NAVY} strokeWidth={2} opacity={roi > 0.3 ? 1 : 0} />;
          })}
          <ChuThe x={SALT + 40} y={DAT + 60} co={38}>{CH4.muoi}</ChuThe>
        </g>
        <g opacity={hien(t, tKali - 0.2, 0.6)} transform={`translate(${KALI} ${DAT - 80})`}>
          <g transform="scale(1.1)">
            <Chuoi />
          </g>
          <g transform="translate(78 -112)">
            <circle r={24} fill={KEM} stroke={NAVY} strokeWidth={5} />
            <rect x={-12} y={-3.5} width={24} height={7} fill={CAM_DAT} />
          </g>
          <ChuThe x={0} y={DAT - (DAT - 80) + 60} co={32}>{CH4.kali}</ChuThe>
        </g>
        {[NG1, NG2].map((x, i) => (
          <g key={i} opacity={hien(t, tNhay - 0.2, 0.6)}>
            <g transform={`translate(${x} ${DAT - 150}) scale(0.6)`}>
              <NguoiHat ao={i === 0 ? '#8fb3d9' : '#e7a88a'} toc={i === 0 ? '#5b3a29' : '#2f2a28'} />
            </g>
            <g transform={`translate(${x} ${DAT - 380})`}>
              <DongHo R={72} v={veThang(i === 0 ? 122 + 6 * tinhMuoi : 122 + 46 * tinhMuoi)} t={t} rung={i === 1 ? tinhMuoi * 0.8 : 0} />
            </g>
          </g>
        ))}
        {/* sợi nối gia đình */}
        <g opacity={hien(t, tDt - 0.2, 0.7)} stroke={NAVY} strokeWidth={5} fill="none" strokeDasharray="12 10" strokeLinecap="round">
          <path d={`M ${NG1 + 30} ${DAT - 190} Q ${(NG1 + NG2) / 2} ${DAT - 260} ${NG2 - 30} ${DAT - 190}`} />
        </g>

        {/* căng thẳng, giấc ngủ, thuốc */}
        <g opacity={hien(t, tCang - 0.2, 0.6)} transform={`translate(${STRESS} ${DAT - 250}) scale(1.4)`}>
          <MayCangThang />
        </g>
        <ChuThe x={STRESS} y={DAT + 60} co={32} op={hien(t, tCang - 0.2, 0.6)}>{CH4.cangThang}</ChuThe>
        <g opacity={hien(t, tNgu - 0.2, 0.6)} transform={`translate(${MOON} ${DAT - 250}) scale(1.1)`}>
          <TrangNgu t={t} />
        </g>
        <ChuThe x={MOON + 20} y={DAT + 60} co={32} op={hien(t, tNgu - 0.2, 0.6)}>{CH4.ngu}</ChuThe>
        <g opacity={hien(t, tThuoc - 0.2, 0.6)}>
          <g transform={`translate(${PILL} ${DAT - 105}) scale(1.1)`}>
            <LoThuoc />
          </g>
          <g transform={`translate(${DOC} ${DAT - 200}) scale(0.9)`} opacity={hien(t, tDung - 0.2, 0.6)}>
            <NguoiHat bacSi />
          </g>
        </g>

        {/* cụm nguyên nhân quanh đồng hồ rồi tay lái */}
        <g transform={`translate(${cumX} 220)`} opacity={hien(t, c('c4-5').batDau + 0.1, 0.8) * (1 - ramp(t, tChuDong, tChuDong + 0.8, 0, 1))}>
          <DongHo R={110} v={veThang(138)} t={t} />
          {[
            <LoMuoi key="m" s={0.42} />,
            <NhaNho key="n" w={70} />,
            <TrangNgu key="t" t={t} s={0.5} />,
            <MayCangThang key="c" s={0.5} />,
            <Ly key="l" s={0.4} />,
            <Than key="th" s={0.28} t={t} />,
          ].map((el, i) => {
            const a = gocXoay + (i * Math.PI * 2) / 6;
            return (
              <g key={i} transform={`translate(${Math.cos(a) * 250} ${Math.sin(a) * 170})`}>
                {el}
              </g>
            );
          })}
        </g>
        <g transform={`translate(${cumX} 230) rotate(${Math.sin(t * 0.9) * 6}) scale(${nay(t, tChuDong + 0.2, 0.8)})`} opacity={hien(t, tChuDong + 0.2, 0.6)}>
          <TayLai />
        </g>
      </Layer>
    </>
  );

  /* đồng hồ cố định ở màn hình */
  const hud = (
    <g opacity={hien(t, c('c4-1').batDau + 0.2, 0.8) * (1 - ramp(t, tKhongLoi - 0.5, tKhongLoi + 0.3, 0, 1))} transform="translate(1735 330)">
      <DongHo R={100} v={kim} t={t} rung={dem > 8 ? 0.5 : 0} />
    </g>
  );

  const tren = (
    <>
      {hud}
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: SALT + 140, y: DAT - 40}} lech={{x: 190, y: -170}} text={CH4.muoiPhu} tu={tuKhoa('c4-3', 'ăn')} den={tKali - 0.1} />
      <ChuMan t={t} tu={tNhay} den={tDt - 0.1} y={190} co={44}>{CH4.nhay}</ChuMan>
      <ChuMan t={t} tu={tDt} den={c('c4-3').hetCanh - 0.2} y={190} co={44} mau={CAM_DAT}>{CH4.diTruyen}</ChuMan>
      <ChuMan t={t} tu={tThuoc} den={tDung - 0.1} y={190} co={42}>{CH4.thuocMay}</ChuMan>
      <ChuMan t={t} tu={tDung} den={c('c4-4').hetCanh - 0.2} y={190} co={42} mau={CAM_DAT}>{CH4.doiThuoc}</ChuMan>
      <ChuMan t={t} tu={tKhongLoi} den={tChuDong - 0.2} y={190} co={52}>{CH4.khongLoi}</ChuMan>
      <ChuMan t={t} tu={tChuDong} den={c('c4-5').hetCanh} y={190} co={52} mau={XANH}>{CH4.chuDong}</ChuMan>
    </>
  );

  return <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={4} />;
};

void KEM;
void tc;
