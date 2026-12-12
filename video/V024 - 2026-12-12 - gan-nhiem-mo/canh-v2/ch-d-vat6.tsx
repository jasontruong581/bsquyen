/* Vật của Chương 6 "Xử lý và phòng ngừa" (khe D V024): "Phố gan ban ngày", máy quay đi dọc phố qua các trạm lối sống; kho mỡ của các nhà vơi dần suốt chương.
   c6-1 ba trạm (bếp, đôi giày, đồng hồ kim) · c6-2 hai biển % kèm nhà demo (kho vơi, quầng cam tan) · c6-3 thang bậc, hạt đậu bước từng bậc · c6-4 rau cá sáng, hộp và ly trơn lùi mờ
   c6-5 đôi giày bước nhanh, đồng hồ kim quét một vòng · c6-6 ly trơn mờ dần, phố bình tĩnh · c6-7 bàn ăn ấm · c6-8 ba biểu tượng nối lá gan và trái tim
   c6-9 hạt đậu vào phòng khám, kệ hộp thuốc trơn, ba biểu tượng sáng lại · c6-10 lọ thảo dược, dấu chấm than thành biểu tượng bác sĩ, ba nhà sáng đèn.
   Không đỏ báo động, không virus, không tên thuốc, không nhãn hiệu, không hình người ngoài hạt đậu không mặt; chữ trên hình vẽ bằng NhanNoi (ch-d-chuong6.tsx). */
import {Layer, THI_SAI, viewRect, type Cam, type Pt} from '../../src/dai/the-gioi';
import {clamp01, lerp, smooth} from '../../src/dai/the-gioi';
import {NhaGan} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/vat-gan';
import {DoiGiay, DongHoHuyetAp, DongHoKim, GiotDuong, HopThucPhamTron, LyTron, OngMoMau, RauCa, TraiTim} from './bieu-tuong-gan-mo';
import {T6, X6} from './ch-d-moc';
import {BienGoD, Chu, Dau, DauTich, MAU_D, N, mauDau, noiSuyThoiGian, pop} from './ch-d-vat';
import {HatMo, KhoMo, LaGanMo, NhaMo} from './vat-mo';

/** Mực kho mỡ của các nhà trên phố: vơi dần suốt chương (kho vơi gần hết ở c6-10) */
export const mucKhoPho = (t: number) =>
  noiSuyThoiGian(t, [
    [T6.c61, 0.66],
    [T6.so5, 0.66],
    [T6.mo2 + 0.6, 0.54],
    [T6.c64, 0.46],
    [T6.c66, 0.42],
    [T6.c68, 0.34],
    [T6.c69, 0.28],
    [T6.hay10, 0.16],
    [T6.hetC610, 0.1],
  ]);

/** Hàng nhà phía sau (lớp giữa), cách đều 420, kho mỡ vơi theo mucKhoPho; không đặt trong lớp chính nên không đè trạm */
export const PhoNhaGiua = ({t, cam, home}: {t: number; cam: Cam; home: Pt}) => {
  const vr = viewRect(cam, THI_SAI.giua, home);
  const i0 = Math.floor((vr.x0 - 300) / 420);
  const i1 = Math.ceil((vr.x1 + 300) / 420);
  const out = [];
  for (let i = i0; i <= i1; i++) out.push(<NhaMo key={i} x={i * 420 + 210} y={818} w={150} t={t} muc={1} khoMuc={mucKhoPho(t)} op={0.92} />);
  return (
    <Layer cam={cam} f={THI_SAI.giua} home={home}>
      {out}
    </Layer>
  );
};

/** bệ gỗ đặt vật; (x) giữa, mặt trên ở y=800-cao */
const Be = ({x, w = 190, cao = 66, op = 1}: {x: number; w?: number; cao?: number; op?: number}) => (
  <g opacity={op}>
    <rect x={x - w / 2} y={800 - cao} width={w} height={cao} rx={10} fill={MAU_D.go} stroke={N} strokeWidth={5} />
    <rect x={x - w / 2 - 8} y={800 - cao - 14} width={w + 16} height={18} rx={8} fill={MAU_D.goSang} stroke={N} strokeWidth={5} />
  </g>
);

/* ============================ c6-1: ba trạm ============================ */
const sangTram = (t: number, tu: number) => smooth((t - tu) / 0.5);

/** Trạm bếp: quầy, nồi có nắp, hơi nước; tối rồi sáng lên */
export const TramBep = ({t}: {t: number}) => {
  const x = X6.bep;
  const u = sangTram(t, T6.an1 - 0.2);
  return (
    <g opacity={0.88 + 0.12 * u}>
      <circle cx={x} cy={600} r={190} fill="url(#tg-gold)" opacity={0.75 * u} />
      <rect x={x - 130} y={650} width={260} height={150} rx={12} fill="#e7c38f" stroke={N} strokeWidth={5} />
      <rect x={x - 142} y={634} width={284} height={26} rx={10} fill="#f0cf9d" stroke={N} strokeWidth={5} />
      <circle cx={x - 70} cy={720} r={12} fill={MAU_D.go} stroke={N} strokeWidth={4} />
      <circle cx={x - 30} cy={720} r={12} fill={MAU_D.go} stroke={N} strokeWidth={4} />
      <g transform={`translate(${x} 634) scale(${1 + 0.03 * u * Math.sin(t * 5)} 1)`}>
        <path d="M -66 0 V -64 Q -66 -78 -52 -78 H 52 Q 66 -78 66 -64 V 0 Z" fill="#cfd8dc" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-92} y={-58} width={30} height={16} rx={8} fill="#b9c4c9" stroke={N} strokeWidth={4} />
        <rect x={62} y={-58} width={30} height={16} rx={8} fill="#b9c4c9" stroke={N} strokeWidth={4} />
        <ellipse cx={0} cy={-80} rx={72} ry={16} fill="#dfe6e9" stroke={N} strokeWidth={5} />
        <circle cx={0} cy={-100} r={10} fill="#b9c4c9" stroke={N} strokeWidth={4} />
        <path d="M -42 -58 V -20" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      </g>
      {[-34, 0, 34].map((dx, i) => {
        const ph = (t * 0.7 + i * 0.33) % 1;
        return <path key={i} d={`M ${x + dx} ${520 - ph * 70} q -12 -18 0 -34 t 0 -34`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.85 * u * (1 - ph)} />;
      })}
    </g>
  );
};

/** Trạm vận động: bục có đôi giày xanh ngọc nhạt, nhún khi sáng lên */
export const TramGiay = ({t}: {t: number}) => {
  const x = X6.giay;
  const u = sangTram(t, T6.van1 - 0.2);
  const nhun = u * Math.abs(Math.sin(t * 5.5)) * 12;
  return (
    <g opacity={0.88 + 0.12 * u}>
      <circle cx={x} cy={640} r={190} fill="url(#tg-gold)" opacity={0.75 * u} />
      <Be x={x} w={300} cao={56} />
      <DoiGiay x={x} y={744 - nhun} s={1.7} goc={u * 5 * Math.sin(t * 5.5)} />
    </g>
  );
};

/** Trạm cân nặng: đồng hồ kim trên trụ (không cân điện tử, không số kg) */
export const TramCanNang = ({t}: {t: number}) => {
  const x = X6.can;
  const u = sangTram(t, T6.can1 - 0.2);
  const kim = 0.3 + 0.28 * u * smooth((t - T6.can1) / 0.9) + 0.015 * Math.sin(t * 2.2);
  return (
    <g opacity={0.88 + 0.12 * u}>
      <circle cx={x} cy={610} r={190} fill="url(#tg-gold)" opacity={0.75 * u} />
      <rect x={x - 16} y={660} width={32} height={140} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <ellipse cx={x} cy={800} rx={92} ry={16} fill="#d9b27a" stroke={N} strokeWidth={5} />
      <DongHoKim x={x} y={580} r={104} kim={kim} />
    </g>
  );
};

/* ============================ c6-2: hai biển % và hai nhà demo ============================ */
const dong1 = (s: string, co: number) => <Chu x={0} y={co * 0.35} s={s} co={co} vien={false} />;

/** Biển "3 đến 5%: giảm mỡ" kèm nhà có kho vơi một nấc; biển "7 đến 10%: giảm viêm" kèm nhà có quầng cam tan */
export const HaiBienPhanTram = ({t, giu3, giu7}: {t: number; giu3: string; giu7: string}) => {
  const x3 = X6.bien3;
  const x7 = X6.bien7;
  const khoA = 0.74 - 0.24 * smooth((t - (T6.so5 + 0.1)) / 1.6);
  const kA = pop(t, T6.giam2 - 0.2);
  const kB = pop(t, T6.giam2b - 0.2);
  const muc7 = lerp(2, 1, smooth((t - (T6.viem2 - 1.1)) / 1.6));
  const khoB = lerp(0.95, 0.48, smooth((t - (T6.viem2 - 1.0)) / 1.8));
  const mui = pop(t, T6.mo2 - 0.25);
  return (
    <g>
      <BienGoD x={x3} t={t} tu={T6.giam2 - 0.1} ngang={620} cao={170} cotCao={330}>
        {dong1(giu3, 46)}
      </BienGoD>
      {kA > 0.01 && (
        <g transform={`translate(${x3 + 350} 800) scale(${Math.min(1, kA)}) translate(${-(x3 + 350)} -800)`}>
          <NhaMo x={x3 + 350} y={800} w={170} t={t} muc={1} khoMuc={khoA} />
        </g>
      )}
      {mui > 0.01 && (
        <g transform={`translate(${x3 + 506} 650) scale(${mui})`}>
          <path d="M 0 40 L -26 4 H -10 V -34 H 10 V 4 H 26 Z" fill="#5FB5AA" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        </g>
      )}
      <BienGoD x={x7} t={t} tu={T6.giam2b - 0.1} ngang={640} cao={170} cotCao={330}>
        {dong1(giu7, 44)}
      </BienGoD>
      {kB > 0.01 && (
        <g transform={`translate(${x7 + 350} 800) scale(${Math.min(1, kB)}) translate(${-(x7 + 350)} -800)`}>
          <NhaMo x={x7 + 350} y={800} w={170} t={t} muc={muc7} khoMuc={khoB} />
        </g>
      )}
    </g>
  );
};

/* ============================ c6-3: thang bậc ============================ */
const BAC = {rong: 100, cao: 44, n: 5};
/** Thang năm bậc thấp; hạt đậu không mặt bước từng bậc; bên cạnh một dốc gắt mờ nhạt (không ai trên dốc, không ngã) */
export const ThangBac = ({t}: {t: number}) => {
  const x = X6.thang;
  const x0 = x - (BAC.rong * BAC.n) / 2;
  const kThang = pop(t, T6.c63 - 0.4);
  const u = clamp01((t - (T6.tuTu3 - 0.3)) / 4.6) * BAC.n;
  const i = Math.min(BAC.n - 1, Math.floor(u));
  const f = u - i;
  const dinh = (k: number) => 800 - BAC.cao * (k + 1);
  const yDau = lerp(dinh(i), dinh(Math.min(BAC.n - 1, i + 1)), smooth(f)) - 16 * Math.sin(Math.PI * f);
  const xDau = x0 + (i + f) * BAC.rong + 40;
  const kDoc = 0.3 * smooth((t - (T6.nhanh3 - 0.3)) / 0.7);
  const dxDoc = X6.doc;
  return (
    <g>
      {kThang > 0.01 && (
        <g transform={`translate(${x} 800) scale(${Math.min(1, kThang)}) translate(${-x} -800)`}>
          {Array.from({length: BAC.n}, (_, k) => (
            <g key={k}>
              <rect x={x0 + k * BAC.rong} y={dinh(k)} width={BAC.rong} height={800 - dinh(k)} fill={k % 2 ? MAU_D.goSang : '#f0cf9d'} stroke={N} strokeWidth={5} />
              <rect x={x0 + k * BAC.rong + 8} y={dinh(k) + 6} width={BAC.rong - 16} height={10} rx={5} fill="#fff" opacity={0.45} />
            </g>
          ))}
        </g>
      )}
      {kThang > 0.5 && <Dau x={xDau} y={yDau} s={1.25} mau={mauDau(1)} t={t} di={f > 0.02 && u < BAC.n} />}
      {/* dốc gắt mờ nhạt */}
      <g opacity={kDoc}>
        <path d={`M ${dxDoc - 230} 800 L ${dxDoc + 230} 800 L ${dxDoc + 230} 470 Z`} fill="#d8dfe2" stroke={N} strokeWidth={5} strokeLinejoin="round" strokeDasharray="14 10" />
      </g>
    </g>
  );
};

/* ============================ c6-4: ăn uống ============================ */
/** Ba bệ: rau và cá (dấu tích xanh), hộp thực phẩm trơn và ly nước ngọt trơn lùi xa mờ dần (không gạch chéo) */
export const BaMonAn = ({t}: {t: number}) => {
  const k = (tu: number) => pop(t, tu);
  const lui = (tu: number, dai: number) => smooth((t - tu) / dai);
  const luiHop = lui(T6.han4 + 0.2, 1.2);
  const luiLy = lui(T6.tranh4 + 0.1, 1.1);
  const kRau = k(T6.c64 + 0.05);
  const sangRau = smooth((t - T6.dia4) / 0.6);
  return (
    <g>
      {/* rau và cá */}
      <g transform={`translate(${X6.rauCa} 800) scale(${Math.min(1, kRau)}) translate(${-X6.rauCa} -800)`}>
        <circle cx={X6.rauCa} cy={650} r={170} fill="url(#tg-gold)" opacity={0.75 * sangRau} />
        <Be x={X6.rauCa} />
        <RauCa x={X6.rauCa} y={734} s={1.55} />
      </g>
      <DauTich x={X6.rauCa + 108} y={560} r={34} u={smooth((t - (T6.dia4 + 0.6)) / 0.4)} />
      {/* hộp trơn */}
      <g opacity={1 - 0.88 * luiHop} transform={`translate(${X6.hop} ${800 - 70 * luiHop}) scale(${1 - 0.42 * luiHop}) translate(${-X6.hop} -800)`}>
        <Be x={X6.hop} />
        <HopThucPhamTron x={X6.hop} y={734} s={1.5} />
      </g>
      {/* ly trơn có ống hút */}
      <g opacity={1 - 0.88 * luiLy} transform={`translate(${X6.ly1} ${800 - 70 * luiLy}) scale(${1 - 0.42 * luiLy}) translate(${-X6.ly1} -800)`}>
        <Be x={X6.ly1} />
        <LyTron x={X6.ly1} y={734} s={1.35} />
      </g>
    </g>
  );
};

/* ============================ c6-5: vận động ============================ */
/** Đôi giày bước nhanh dọc phố; đồng hồ kim quét một vòng kèm vòng tiến trình; sau đó trái tim hồng nhỏ ("có lợi ngay cả khi chưa giảm cân") */
export const ChayBo = ({t}: {t: number}) => {
  const xg = Math.min(X6.chayDen + 60, X6.chayTu + 100 + (t - T6.c65) * 190);
  const chay = t > T6.c65 + 0.05;
  const nhip = Math.sin(t * 2 * Math.PI * 1.7);
  const dx = X6.dongHo;
  const q = clamp01((t - (T6.so150 - 0.15)) / 4.7);
  const kDh = pop(t, T6.so150 - 0.5);
  const heart = pop(t, T6.loi5 - 0.1);
  return (
    <g>
      {chay && <DoiGiay x={xg} y={800 - 4 - Math.abs(nhip) * 24} s={1.7} goc={7 * nhip} />}
      {/* vạch nhỏ dưới chân để thấy chuyển động */}
      {chay && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${xg - 190 - i * 70} ${790 - i * 3} h -${34 - i * 6}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7 - i * 0.16} />)}
      {kDh > 0.01 && (
        <g transform={`translate(${dx} 800) scale(${Math.min(1, kDh)}) translate(${-dx} -800)`}>
          <rect x={dx - 16} y={670} width={32} height={130} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
          <ellipse cx={dx} cy={800} rx={92} ry={16} fill="#d9b27a" stroke={N} strokeWidth={5} />
          <circle cx={dx} cy={560} r={135} fill="none" stroke={N} strokeWidth={13} opacity={0.18} />
          <circle cx={dx} cy={560} r={135} fill="none" stroke="#5FB5AA" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${q} 2`} transform={`rotate(-90 ${dx} 560)`} />
          <DongHoKim x={dx} y={560} r={108} kim={q} />
        </g>
      )}
      {heart > 0.01 && <TraiTim x={dx + 20} y={382} s={0.62 * heart} t={t} />}
    </g>
  );
};

/* ============================ c6-6: ly mờ dần, phố bình tĩnh ============================ */
/** Một ly trơn đặt trên bàn nhỏ mờ dần ở xa; không chai, không nhãn hiệu, không người */
export const LyMoDan = ({t}: {t: number}) => {
  const x = X6.lyXa;
  const u = smooth((t - (T6.ruou6 + 0.2)) / (T6.bo6 + 0.6 - (T6.ruou6 + 0.2)));
  const kBan = pop(t, T6.c66 - 0.5);
  return (
    <g>
      {kBan > 0.01 && (
        <g transform={`translate(${x} 800) scale(${Math.min(1, kBan)}) translate(${-x} -800)`}>
          <ellipse cx={x} cy={706} rx={112} ry={20} fill="#f0cf9d" stroke={N} strokeWidth={5} />
          <rect x={x - 10} y={706} width={20} height={94} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={5} />
          <ellipse cx={x} cy={800} rx={62} ry={12} fill="#d9b27a" stroke={N} strokeWidth={5} />
          <g opacity={1 - 0.92 * u} transform={`translate(${x} ${702 - 30 * u}) scale(${1.25 - 0.5 * u}) translate(${-x} -702)`}>
            <LyTron x={x} y={702} s={1} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ============================ c6-7: bàn ăn ấm ============================ */
/** Bàn ăn ấm: phần ăn nhỏ vừa phải (cơm, rau, cá) trên đĩa, một ly nước lọc, một món nhỏ mình thích; dấu tích xanh tại "điều độ" */
export const BanAn = ({t}: {t: number}) => {
  const x = X6.banAn;
  const k = pop(t, T6.c67 + 0.2);
  const tich = smooth((t - (T6.dieuDo7 + 0.15)) / 0.4);
  const px = x - 80;
  return (
    <g>
      <g transform={`translate(${x} 800) scale(${Math.min(1, k)}) translate(${-x} -800)`}>
        <circle cx={x} cy={600} r={330} fill="url(#tg-gold)" opacity={0.55} />
        {[-250, 250].map((dx) => (
          <rect key={dx} x={x + dx - 12} y={716} width={24} height={84} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={5} />
        ))}
        <rect x={x - 330} y={686} width={660} height={34} rx={10} fill="#F2C4A4" stroke={N} strokeWidth={5} />
        <path d={`M ${x - 330} 720 ${Array.from({length: 11}, (_, i) => `q 30 ${i % 2 ? -16 : 16} 60 0`).join(' ')}`} fill="#F2C4A4" stroke={N} strokeWidth={4} />
        {/* đĩa và phần ăn nhỏ */}
        <ellipse cx={px} cy={684} rx={132} ry={22} fill="#fffaf0" stroke={N} strokeWidth={5} />
        <ellipse cx={px} cy={680} rx={92} ry={13} fill="#f4ead2" />
        <path d={`M ${px - 62} 676 Q ${px - 50} 640 ${px - 22} 650 Q ${px - 6} 656 ${px - 4} 676 Z`} fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={px + 26} cy={664} r={19} fill="#8FCB9B" stroke={N} strokeWidth={4} />
        <circle cx={px + 50} cy={672} r={14} fill="#a9d6a8" stroke={N} strokeWidth={4} />
        <path d={`M ${px + 62} 676 C ${px + 70} 660 ${px + 94} 660 ${px + 104} 674 C ${px + 94} 686 ${px + 72} 686 ${px + 62} 676 Z`} fill="#9FC1DD" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
        {[-30, 0, 30].map((dx, i) => {
          const ph = (t * 0.6 + i * 0.35) % 1;
          return <path key={i} d={`M ${px + dx} ${610 - ph * 50} q -10 -14 0 -26 t 0 -26`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7 * (1 - ph)} />;
        })}
        {/* ly nước lọc */}
        <g transform={`translate(${x + 150} 686)`}>
          <path d="M -30 -92 H 30 L 24 0 H -24 Z" fill="#EAF6F8" fillOpacity={0.8} stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M -27 -58 H 27 L 24 0 H -24 Z" fill="#CDE6F2" />
          <path d="M -17 -80 L -14 -26" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        </g>
        {/* một món nhỏ mình thích */}
        <g transform={`translate(${x + 250} 684)`}>
          <ellipse cx={0} cy={0} rx={46} ry={11} fill="#fffaf0" stroke={N} strokeWidth={4} />
          <circle cx={0} cy={-14} r={20} fill="#E3B27A" stroke={N} strokeWidth={4} />
          {[-8, 5, 0].map((dx, i) => (
            <circle key={i} cx={dx} cy={-18 + i * 6} r={2.6} fill="#8A5A2B" />
          ))}
        </g>
      </g>
      <DauTich x={x + 70} y={540} r={36} u={tich} />
    </g>
  );
};

/* ============================ c6-8: ba biểu tượng nối lá gan và trái tim ============================ */
/** Bảng trên hai chân: giọt đường, đồng hồ huyết áp, ống mỡ máu hiện lần lượt, nối bằng đường chấm xanh ngọc vào lá gan; lá gan nối tiếp sang trái tim */
export const CumBienChung = ({t}: {t: number}) => {
  const bx = X6.nganDuong;
  const gx = X6.gan8;
  const tx = X6.tim8;
  const ys = [350, 505, 670];
  const tuIcon = [T6.duong8 - 0.15, T6.huyetAp8 - 0.1, T6.moMau8 - 0.1];
  const kBang = pop(t, T6.c68 - 0.1);
  const kGan = pop(t, T6.duong8 - 0.4);
  const sangGan = smooth((t - T6.chamSoc8) / 0.7);
  const kTim = pop(t, T6.tim8 - 0.4);
  const noi = (y: number, i: number) => {
    const h = smooth((t - (tuIcon[i] + 0.35)) / 0.7);
    if (h <= 0.01) return null;
    const d = `M ${bx + 95} ${y} C ${bx + 220} ${y} ${gx - 230} 530 ${gx - 140} 530`;
    return (
      <g key={i}>
        <path d={d} fill="none" stroke={N} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${h} 2`} opacity={0.25} />
        <path d={d} fill="none" stroke="#5FB5AA" strokeWidth={5.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${h * 0.04} 0.035`} />
      </g>
    );
  };
  const hTim = smooth((t - (T6.tim8 - 0.2)) / 0.6);
  const dTim = `M ${gx + 140} 530 C ${gx + 220} 530 ${tx - 160} 520 ${tx - 80} 520`;
  return (
    <g>
      <g transform={`translate(${bx + 600} 800) scale(${Math.min(1, kBang)}) translate(${-(bx + 600)} -800)`}>
        {[bx - 20, bx + 1220].map((px) => (
          <rect key={px} x={px - 14} y={760} width={28} height={40} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={5} />
        ))}
        <rect x={bx - 130} y={250} width={1400} height={520} rx={36} fill="#FFF3D4" fillOpacity={0.88} stroke={N} strokeWidth={5.5} />
      </g>
      {ys.map((y, i) => noi(y, i))}
      <path d={dTim} fill="none" stroke="#5FB5AA" strokeWidth={5.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${hTim * 0.04} 0.035`} opacity={hTim > 0.01 ? 1 : 0} />
      <g transform={`translate(${bx} ${ys[0] + 40}) scale(${pop(t, tuIcon[0])}) translate(${-bx} ${-(ys[0] + 40)})`}>
        <GiotDuong x={bx} y={ys[0]} s={1.25} t={t} />
      </g>
      <g transform={`translate(${bx} ${ys[1]}) scale(${pop(t, tuIcon[1])}) translate(${-bx} ${-ys[1]})`}>
        <DongHoHuyetAp x={bx - 10} y={ys[1]} r={58} kim={0.7} />
      </g>
      <g transform={`translate(${bx} ${ys[2]}) scale(${pop(t, tuIcon[2])}) translate(${-bx} ${-ys[2]})`}>
        <OngMoMau x={bx} y={ys[2] + 70} s={0.9} t={t} />
      </g>
      {kGan > 0.01 && (
        <g transform={`translate(${gx} 530) scale(${Math.min(1, kGan)}) translate(${-gx} -530)`}>
          <circle cx={gx} cy={530} r={190} fill="url(#tg-gold)" opacity={0.7 * sangGan} />
          <LaGanMo x={gx} y={530} w={270} t={t} mo={0.45} muc={1} />
        </g>
      )}
      {kTim > 0.01 && (
        <g transform={`translate(${tx} 600) scale(${Math.min(1, kTim)}) translate(${-tx} -600)`}>
          <circle cx={tx} cy={545} r={130} fill="url(#tg-gold)" opacity={0.6 * hTim} />
          <TraiTim x={tx} y={606} s={1.05} t={t} />
        </g>
      )}
    </g>
  );
};

/* ============================ c6-9: phòng khám, kệ thuốc, ba biểu tượng ============================ */
const DAU_VAO = {x0: X6.phongKham - 560, ra: X6.phongKham - 60};
/** Phòng khám nhỏ: tường, mái che sọc, cửa mở ra, biển chữ thập xanh. Hạt đậu đi vào cửa (không chữ trên cửa) */
export const PhongKham = ({t}: {t: number}) => {
  const x = X6.phongKham;
  const k = pop(t, T6.c69 - 0.3);
  const mo = smooth((t - (T6.co9 + 1.3)) / 0.6);
  return (
    <g transform={`translate(${x} 800) scale(${Math.min(1, k)}) translate(${-x} -800)`}>
      <rect x={x - 180} y={500} width={360} height={300} fill="#e6f3ef" stroke={N} strokeWidth={5} />
      {Array.from({length: 6}, (_, i) => (
        <path key={i} d={`M ${x - 198 + i * 66} 500 L ${x - 192 + i * 66} 440 H ${x - 132 + i * 66} L ${x - 132 + i * 66} 500 Z`} fill={i % 2 ? '#fbf1e1' : MAU_D.xanhNgoc} stroke={N} strokeWidth={4} strokeLinejoin="round" />
      ))}
      <rect x={x - 198} y={496} width={396} height={14} rx={6} fill={MAU_D.goSang} stroke={N} strokeWidth={4.5} />
      {/* cửa */}
      <rect x={x - 50} y={620} width={100} height={180} rx={10} fill="#ffe9b8" stroke={N} strokeWidth={5} />
      <g transform={`translate(${x - 50} 0) scale(${1 - 0.86 * mo} 1)`}>
        <rect x={0} y={620} width={100} height={180} rx={10} fill="#d9b27a" stroke={N} strokeWidth={5} />
        <circle cx={82} cy={716} r={6} fill={N} />
      </g>
      {[-125, 125].map((dx) => (
        <rect key={dx} x={x + dx - 32} y={600} width={64} height={70} rx={8} fill="#fff3bd" stroke={N} strokeWidth={4.5} />
      ))}
      {/* biển chữ thập xanh */}
      <g transform={`translate(${x} 380)`}>
        <rect x={-48} y={-48} width={96} height={96} rx={22} fill="#fff" stroke={N} strokeWidth={5} />
        <path d="M -9 -30 H 9 V -9 H 30 V 9 H 9 V 30 H -9 V 9 H -30 V -9 H -9 Z" fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <path d={`M ${x} 428 V 440`} stroke={N} strokeWidth={5} />
    </g>
  );
};

/** Hạt đậu không mặt đi tới cửa phòng khám rồi bước vào (nhỏ dần, mờ dần) */
export const HatDauVaoKham = ({t}: {t: number}) => {
  const t0 = T6.c69 + 0.3;
  const t1 = T6.co9 + 1.6;
  const u = clamp01((t - t0) / (t1 - t0));
  const x = lerp(DAU_VAO.x0, DAU_VAO.ra, smooth(u) * 0.2 + u * 0.8);
  const vao = smooth((t - (t1 + 0.1)) / 0.7);
  if (t < t0 - 0.2 || vao >= 1) return null;
  return <Dau x={x + 60 * vao} y={800 - 6} s={1.45 * (1 - 0.35 * vao)} mau={mauDau(2)} t={t} di={u < 1} op={1 - vao} />;
};

/** Kệ ba tầng có hộp thuốc trơn (không tên, không chữ, không liều) */
export const KeThuocTron = ({t}: {t: number}) => {
  const x = X6.ke;
  const k = pop(t, T6.hien9 - 0.2);
  const mau = ['#E9DCC3', '#CFE3D9', '#F2E1B3'];
  return (
    <g transform={`translate(${x} 800) scale(${Math.min(1, k)}) translate(${-x} -800)`}>
      <rect x={x - 170} y={420} width={340} height={380} rx={12} fill="#f6e7c8" stroke={N} strokeWidth={5.5} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={x - 160} y={520 + r * 100} width={320} height={14} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={4} />
          {[0, 1, 2].map((c) => (
            <g key={c} transform={`translate(${x - 100 + c * 100} ${520 + r * 100})`}>
              <rect x={-36} y={-74} width={72} height={74} rx={7} fill={mau[(r + c) % 3]} stroke={N} strokeWidth={4} />
              <path d="M -36 -52 H 36" stroke={N} strokeWidth={3} opacity={0.6} />
              <rect x={-18} y={-40} width={36} height={14} rx={4} fill="#fff" fillOpacity={0.55} stroke={N} strokeWidth={2.5} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
};

/** Ba biểu tượng nền tảng: rau cá, đôi giày, đồng hồ kim; mờ rồi sáng lại lần lượt */
export const BaNenTang = ({t}: {t: number}) => {
  const it = [
    {x: X6.an9, tu: T6.an9},
    {x: X6.van9, tu: T6.van9},
    {x: X6.can9, tu: T6.nen9},
  ];
  return (
    <g>
      {it.map((m, i) => {
        const u = smooth((t - (m.tu - 0.1)) / 0.5);
        const k = pop(t, m.tu - 0.1);
        return (
          <g key={i} opacity={(0.62 + 0.38 * u) * Math.min(1, k)} transform={`translate(${m.x} 800) scale(${1 + 0.06 * Math.sin(Math.PI * clamp01((t - m.tu) / 0.5))}) translate(${-m.x} -800)`}>
            <circle cx={m.x} cy={660} r={118} fill="#FFF6DC" stroke={N} strokeWidth={4} opacity={0.94 * Math.min(1, k)} />
            <circle cx={m.x} cy={650} r={120} fill="url(#tg-gold)" opacity={0.75 * u * Math.min(1, k)} />
            <Be x={m.x} w={150} cao={52} />
            {i === 0 && <RauCa x={m.x} y={748} s={1.2} />}
            {i === 1 && <DoiGiay x={m.x} y={748} s={1.2} />}
            {i === 2 && <DongHoKim x={m.x} y={640} r={72} kim={0.35 + 0.3 * u} />}
          </g>
        );
      })}
    </g>
  );
};

/* ============================ c6-10: lọ thảo dược, biểu tượng bác sĩ, ba nhà sáng đèn ============================ */
/** Lọ thủy tinh chung chung có cây lá (không nhãn). Dấu chấm than nhẹ cam đất bên cạnh chuyển thành biểu tượng bác sĩ (chữ thập và ống nghe) tại "hãy hỏi bác sĩ"; dấu tích xanh */
export const LoThaoDuoc = ({t}: {t: number}) => {
  const x = X6.lo;
  const kLo = pop(t, T6.c610 - 0.3);
  const kCham = pop(t, T6.dung10 + 0.95) * (1 - smooth((t - T6.hay10) / 0.35));
  const kBs = pop(t, T6.hoi10 - 0.05);
  const tich = smooth((t - (T6.hoi10 + 0.5)) / 0.4);
  return (
    <g>
      <g transform={`translate(${x} 800) scale(${Math.min(1, kLo)}) translate(${-x} -800)`}>
        <Be x={x} w={210} cao={56} />
        <rect x={x - 70} y={560} width={140} height={184} rx={26} fill="#EAF6F8" fillOpacity={0.75} stroke={N} strokeWidth={5.5} />
        <rect x={x - 52} y={532} width={104} height={32} rx={10} fill="#d9b27a" stroke={N} strokeWidth={5} />
        <path d={`M ${x} 730 V 640`} stroke={N} strokeWidth={4.5} strokeLinecap="round" />
        {[
          [-42, 650, -28],
          [42, 644, 28],
          [-30, 690, -20],
          [34, 692, 22],
        ].map(([dx, dy, g], i) => (
          <path key={i} d={`M ${x} ${dy + 30} C ${x + dx * 0.4} ${dy + 6} ${x + dx} ${dy - 10} ${x + dx * 1.1} ${dy - 34} C ${x + dx * 0.3} ${dy - 28} ${x + dx * 0.1} ${dy - 6} ${x} ${dy + 30} Z`} fill="#8FCB9B" stroke={N} strokeWidth={3.5} strokeLinejoin="round" transform={`rotate(${g * 0.2} ${x} ${dy + 30})`} />
        ))}
        <path d={`M ${x - 52} 580 V 700`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
      {/* dấu chấm than nhẹ cam đất */}
      {kCham > 0.01 && (
        <g transform={`translate(${x + 140} ${470 + 5 * Math.sin(t * 2.5)}) scale(${kCham})`}>
          <circle r={44} fill="#F2C48B" stroke={N} strokeWidth={5} />
          <rect x={-5.5} y={-26} width={11} height={30} rx={5.5} fill={N} />
          <circle cx={0} cy={19} r={6.5} fill={N} />
        </g>
      )}
      {/* biểu tượng bác sĩ: chữ thập và ống nghe */}
      {kBs > 0.01 && (
        <g transform={`translate(${x + 140} 480) scale(${Math.min(1, kBs)})`}>
          <circle r={52} fill="#EAF6F8" stroke={N} strokeWidth={5.5} />
          <path d="M -9 -32 H 9 V -9 H 32 V 9 H 9 V 32 H -9 V 9 H -32 V -9 H -9 Z" fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={4} strokeLinejoin="round" />
          <path d="M -34 64 C -34 118 34 118 34 64" fill="none" stroke={N} strokeWidth={9} strokeLinecap="round" />
          <path d="M -34 64 C -34 118 34 118 34 64" fill="none" stroke="#9FB3C8" strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={0} cy={122} r={14} fill="#9FB3C8" stroke={N} strokeWidth={4.5} />
        </g>
      )}
      <DauTich x={x - 118} y={560} r={34} u={tich} />
    </g>
  );
};

/** Ba nhà (kho mỡ vơi gần hết) sáng đèn lần lượt: cửa sổ từ mờ thành sáng, quầng vàng nhạt */
export const BaNhaSang = ({t}: {t: number}) => {
  const tu = [T6.hoi10 + 1.0, T6.hoi10 + 1.5, T6.hoi10 + 2.0];
  return (
    <g>
      {X6.nhaCuoi.map((x, i) => {
        const u = smooth((t - tu[i]) / 0.55);
        return (
          <g key={i}>
            <circle cx={x} cy={640} r={230} fill="url(#tg-gold)" opacity={0.7 * u} />
            <NhaGan x={x} y={800} w={190} t={t} sang1={0.25 + 0.75 * u} sang2={0.25 + 0.75 * u} />
            <KhoMo x={x + 0.92 * 190} y={800} w={0.34 * 190} muc={0.1} t={t} />
            {u > 0.3 && [0, 1].map((j) => <HatMo key={j} x={x + 0.92 * 190 - 12 + j * 20} y={800 - 14 - j * 3} r={6} op={0.9} />)}
          </g>
        );
      })}
    </g>
  );
};
