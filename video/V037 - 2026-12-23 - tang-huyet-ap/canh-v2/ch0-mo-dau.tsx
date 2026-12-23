/* Chương 0 "Mở đầu" (46 s): đêm yên ở ngoài nhà, cửa sổ sáng, máy quay xuyên vào "hệ thống đường ống" trong cơ thể: máy bơm + vòng ống, đồng hồ áp lực tăng
   mà chuông báo im lặng, rồi lia sang lưới nhà minh họa 44% không biết mình mắc, và con đường có biển chỉ đường tới các chương sau.
   Một thế giới liền mạch (máy quay Hermite), các khối đặt cách nhau theo trục x: nhà ngoài ở x≈0, vòng ống ở X0, lưới nhà ở X1, con đường ở X2. */
import {Layer, NhanTheGioi, THI_SAI, type Cam} from '../../src/dai/the-gioi';
import {tron} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CH0} from './chu-a';
import {canh, tuKhoa} from './moc-day-du';
import {ChuThe, Doi, HOME, K, KT, lamMay, May, MatDat, TheGioiHa, tc, trong} from './the-gioi-ha';
import {BienChiDan, BomTim, DauCam, DongHo, hien, NAVY, NhaNho, Ong, veThang, DO, VANG, XANH, CAM_DAT, KEM} from './vat-ha';

const X0 = 3000; // vòng ống
const X1 = 5600; // lưới nhà
const X2 = 8400; // con đường
const OUT: {x: number; y: number}[] = [
  {x: 64, y: -178},
  {x: 64, y: -290},
  {x: 1000, y: -290},
  {x: 1000, y: 150},
  {x: -460, y: 150},
  {x: -460, y: -420},
  {x: -64, y: -420},
  {x: -64, y: -178},
];
const ONG = OUT.map((p) => ({x: p.x + X0, y: p.y}));

const tSw = () => tuKhoa('c0-1', 'đường'); // lúc chuyển từ ngoài nhà vào trong
const BIEN_X = (i: number) => X2 + i * 560;

const camNgoai = () => lamMay([[0, 0, 330, 1.0], [tSw() - 0.05, -57, 296, 7.5]], false);
const camTrong = () =>
  lamMay([
    [tSw() + 0.1, X0, -60, 1.6],
    K('c0-1', 0.97, X0 + 250, -130, 0.85),
    KT('c0-2', 'áp', X0 + 420, -100, 1.0),
    K('c0-2', 0.78, X0 + 470, -100, 1.25, 0.6),
    K('c0-3', 0.06, X1 + 260, 200, 0.8, 0.4),
    KT('c0-3', '600', X1 + 280, 200, 0.84),
    K('c0-3', 0.96, X1 + 300, 200, 0.88, 0.5),
    K('c0-4', 0.1, BIEN_X(0) + 120, 220, 0.9, 0.6),
    KT('c0-4', 'là gì', BIEN_X(1) + 100, 230, 0.9),
    KT('c0-4', 'máy bơm', BIEN_X(2) + 100, 230, 0.9),
    KT('c0-4', 'làm hại', BIEN_X(3) + 100, 230, 0.9),
    KT('c0-4', 'vì sao', BIEN_X(4) + 100, 230, 0.9),
    KT('c0-4', 'cách đo', BIEN_X(5) + 100, 230, 0.9),
    KT('c0-4', 'khi nào', BIEN_X(6) + 100, 230, 0.9, 0.0),
    K('c0-4', 0.99, BIEN_X(6) + 340, 240, 0.95),
  ]);

const camNgoaiHam = camNgoai();
const camTrongHam = camTrong();
const camTai = (t: number): Cam => (t < tSw() ? camNgoaiHam(t) : camTrongHam(t));

/** Cái chuông báo (không có chữ), tâm (0,0) */
const Chuong = () => (
  <g>
    <circle cx={0} cy={-62} r={8} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
    <path d="M -46 36 C -46 -18 -34 -54 0 -56 C 34 -54 46 -18 46 36 Z" fill={VANG} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-58} y={36} width={116} height={14} rx={6} fill="#c99a14" stroke={NAVY} strokeWidth={5} />
    <circle cx={0} cy={62} r={12} fill="#c99a14" stroke={NAVY} strokeWidth={4} />
  </g>
);

/** Hình một nhóm cảnh nền theo hệ số thị sai: trời, xa, giữa */
const Nen = ({cam, t, trongNha, ngoai}: {cam: Cam; t: number; trongNha: boolean; ngoai: boolean}) => (
  <>
    <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
      {Array.from({length: 7}, (_, i) => (
        <May key={i} x={-300 + i * 520} y={160 + ((i * 97) % 220)} s={0.9 + (i % 3) * 0.25} op={0.55 + 0.2 * (i % 2)} />
      ))}
      {ngoai && (
        <g transform="translate(640 170)">
          <path d="M 40 -80 A 80 80 0 1 0 80 40 A 62 62 0 0 1 40 -80 Z" fill="#fff3c4" stroke="#e8d28a" strokeWidth={4} />
        </g>
      )}
    </Layer>
    <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
      <Doi x0={-1400} x1={5200} y={620} cao={150} mau="#f2cdb3" pha={0.4} />
    </Layer>
    {trongNha && (
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        {Array.from({length: 22}, (_, c) =>
          Array.from({length: 7}, (_, r) => <circle key={`${c}-${r}`} cx={c * 260 - 200} cy={r * 200 - 700} r={5} fill="#e9b999" opacity={0.5} />),
        )}
      </Layer>
    )}
  </>
);

export const Chuong0 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = camTai(t);
  const sw = tSw();
  const ngoai = t < sw + 0.6;
  const trongNha = t > sw - 0.6;

  /* áp lực: kim tăng dần trong cảnh c0-2 */
  const tA = tuKhoa('c0-2', 'áp');
  const tB = canh.find((c) => c.id === 'c0-2')!.hetCanh;
  const dichKim = Math.max(0, Math.min(1, (t - tA) / (tB - tA - 1.5)));
  const kim = veThang(118) + (veThang(152) - veThang(118)) * dichKim * dichKim * (3 - 2 * dichKim);
  const apLuc = Math.max(0, Math.min(1, (kim - veThang(122)) / 0.3));
  const hienDH = hien(t, tuKhoa('c0-1', 'bơm') + 0.8, 0.7);

  /* lưới nhà */
  const tLuoi = tc('c0-3', 0);
  const t14 = tuKhoa('c0-3', '1,4');
  const t600 = tuKhoa('c0-3', '600');
  const dieuChinh = hien(t, t600 + 0.3, 1.0); // nhà chưa biết chuyển màu

  const lop = (
    <>
      <Nen cam={cam} t={t} trongNha={trongNha} ngoai={ngoai} />

      {/* ngôi nhà đêm */}
      {ngoai && (
        <Layer cam={cam} f={1} home={HOME}>
          <MatDat x0={-1400} x1={1400} y={420} mau="#d9b48b" />
          <g transform="translate(0 300)">
            <NhaNho w={300} sang={hien(t, 0.3, 1.2)} mauMai="#c76a45" />
          </g>
          <g transform="translate(-57 296)" opacity={hien(t, 0.3, 1.2) * 0.45}>
            <circle r={160} fill="url(#tg-warm)" />
          </g>
        </Layer>
      )}

      {/* vòng ống */}
      {trongNha && (
        <Layer cam={cam} f={1} home={HOME}>
          <Ong pts={ONG} r={22} ap={apLuc} t={t} hat={26} toc={1.0 + 0.2 * apLuc} />
          <g transform={`translate(${X0} 0)`}>
            <BomTim t={t} s={1.1} gong={apLuc * 0.5} />
          </g>
          {/* đồng hồ áp lực nằm trong vòng ống */}
          <g transform={`translate(${X0 + 620} -70)`} opacity={hienDH}>
            <DongHo R={130} v={kim} t={t} rung={apLuc * 0.7} nhan={[{v: veThang(120), chu: '120'}, {v: veThang(140), chu: '140'}, {v: veThang(180), chu: '180'}]} />
          </g>
          {/* chuông báo bị tắt tiếng */}
          <g transform={`translate(${X0 + 270} -50)`} opacity={hien(t, tuKhoa('c0-2', 'tiếng'), 0.6)}>
            <DauCam r={78} op={1}>
              <g transform="scale(0.8)">
                <Chuong />
              </g>
            </DauCam>
          </g>
          {/* đèn xanh: mọi thứ vẫn bình thường */}
          <g transform={`translate(${X0 + 770} -240)`} opacity={hien(t, tuKhoa('c0-2', 'bình'), 0.6)}>
            <circle r={70} fill="url(#tg-gold)" opacity={0.8} />
            <circle r={30} fill={XANH} stroke={NAVY} strokeWidth={5} />
          </g>
        </Layer>
      )}

      {/* lưới nhà minh họa tỉ lệ */}
      {trongNha && cam.x > X1 - 1900 && cam.x < X1 + 2300 && (
        <Layer cam={cam} f={1} home={HOME}>
          {Array.from({length: 100}, (_, i) => {
            const c = i % 10;
            const r = Math.floor(i / 10);
            const chuaBiet = (i * 37 + 11) % 100 < 44;
            const x = X1 + 330 + c * 104;
            const y = -330 + r * 104 + 20;
            const ra = hien(t, tLuoi + 0.4 + (c + r) * 0.05, 0.4);
            const mai = tron('#6aa0c8', '#f0a030', chuaBiet ? dieuChinh : 0);
            const sang = chuaBiet ? 1 - dieuChinh : 1;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * ra})`} opacity={ra * (chuaBiet ? 1 : 1 - 0.45 * dieuChinh)}>
                <NhaNho w={62} mauMai={t < t14 ? '#b9c4cf' : mai} sang={t < t14 ? 0.3 : sang} />
                {chuaBiet && dieuChinh > 0.5 && (
                  <text x={0} y={-48} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={900} fontSize={34} fill={CAM_DAT} opacity={(dieuChinh - 0.5) * 2}>
                    {CH0.hoi}
                  </text>
                )}
              </g>
            );
          })}
          {/* bảng WHO */}
          <g transform={`translate(${X1 - 260} 230)`} opacity={hien(t, tuKhoa('c0-3', 'theo'), 0.6)}>
            <BienChiDan w={520} h={250} cao={170} chu={[]} />
            <ChuThe x={0} y={-330} co={34}>{CH0.bangNguon[0]}</ChuThe>
            <ChuThe x={0} y={-292} co={34}>{CH0.bangNguon[1]}</ChuThe>
            <g opacity={hien(t, t14, 0.5)}>
              <ChuThe x={0} y={-240} co={58} mau="#1f6fb8">{CH0.bang1}</ChuThe>
              <ChuThe x={0} y={-196} co={26} dam={600}>{CH0.bang1b}</ChuThe>
            </g>
          </g>
          <g transform={`translate(${X1 - 260} 520)`} opacity={hien(t, t600, 0.6)}>
            <rect x={-240} y={-100} width={480} height={150} rx={18} fill="#fff6e4" stroke={NAVY} strokeWidth={6} />
            <ChuThe x={0} y={-36} co={56} mau={CAM_DAT}>{CH0.bang2}</ChuThe>
            <ChuThe x={0} y={18} co={32}>{CH0.bang2b}</ChuThe>
          </g>
          <ChuThe x={X1 + 330 + 468} y={-330 + 10 * 104 + 40} co={24} dam={600}>{CH0.chuThichLuoi}</ChuThe>
        </Layer>
      )}

      {/* con đường và biển chỉ đường */}
      {trongNha && cam.x > X2 - 1900 && (
        <Layer cam={cam} f={1} home={HOME}>
          <MatDat x0={X2 - 1600} x1={X2 + 4800} y={420} mau="#ecd2a8" />
          <rect x={X2 - 1600} y={440} width={6400} height={110} fill="#c7b196" />
          {Array.from({length: 40}, (_, i) => (
            <path key={i} d={`M ${X2 - 1500 + i * 160} 495 h 70`} stroke="#fff3da" strokeWidth={9} strokeLinecap="round" />
          ))}
          {CH0.bienDuong.map((chu, i) => {
            const mocBien = [tuKhoa('c0-4', 'nghe'), tuKhoa('c0-4', 'là gì'), tuKhoa('c0-4', 'máy bơm'), tuKhoa('c0-4', 'làm hại'), tuKhoa('c0-4', 'vì sao'), tuKhoa('c0-4', 'cách đo'), tuKhoa('c0-4', 'khi nào')][i];
            const a = hien(t, mocBien - 0.2, 0.5);
            const hai = chu.length > 16;
            return (
              <g key={i} transform={`translate(${BIEN_X(i)} 420) scale(${0.85 + 0.15 * a})`} opacity={a}>
                <BienChiDan w={hai ? 430 : 380} h={hai ? 150 : 110} cao={170} chu={hai ? [chu.slice(0, chu.lastIndexOf(' ', 15)), chu.slice(chu.lastIndexOf(' ', 15) + 1)] : [chu]} co={hai ? 36 : 38} />
              </g>
            );
          })}
        </Layer>
      )}
    </>
  );

  /* chớp sáng khi bay vào cửa sổ */
  const chop = trong(t, sw - 0.55, sw + 0.5, 0.45);
  const tren = (
    <>
      {ngoai && <rect width={1920} height={1080} fill="#fff4cf" opacity={Math.max(0, chop)} />}
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: X0, y: -20}} lech={{x: -270, y: -190}} text={CH0.nhanBom} tu={tuKhoa('c0-1', 'bơm')} den={tuKhoa('c0-1', 'bơm') + 2.2} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: X0 + 1000, y: -60}} lech={{x: -280, y: 170}} text={CH0.nhanOng} tu={tuKhoa('c0-1', 'đường') + 0.9} den={tuKhoa('c0-1', 'đường') + 2.7} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: X0 + 620, y: -200}} lech={{x: 60, y: -150}} text={CH0.nhanApLuc} tu={tA + 0.2} den={tA + 2.6} mau={CAM_DAT} />
      {t > tuKhoa('c0-2', 'kẻ') && t < canh.find((c) => c.id === 'c0-2')!.hetCanh && (
        <g opacity={trong(t, tuKhoa('c0-2', 'kẻ'), canh.find((c) => c.id === 'c0-2')!.hetCanh, 0.6)}>
          <text x={960} y={190} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={900} fontSize={66} fill={DO} stroke={KEM} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
            {CH0.tenKe}
          </text>
        </g>
      )}
      {t > tuKhoa('c0-2', 'tiếng') && t < tuKhoa('c0-2', 'tiếng') + 2.4 && (
        <g opacity={trong(t, tuKhoa('c0-2', 'tiếng'), tuKhoa('c0-2', 'tiếng') + 2.4, 0.5)}>
          <text x={960} y={850} textAnchor="middle" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={44} fill={NAVY} stroke={KEM} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke">
            {CH0.yenLang}
          </text>
        </g>
      )}
    </>
  );

  return <TheGioiHa frame={frame} cam={cam} lop={lop} tren={tren} chuong={0} nen={t < sw ? ['#f6d9c2', '#e2bfc4'] : undefined} />;
};
