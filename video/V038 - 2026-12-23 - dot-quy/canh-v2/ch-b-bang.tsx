/* Bảng cảnh của khe B: Chương 2 "BE-FAST: sáu dấu hiệu" (c2-1 … c2-9). Mỗi chữ cái một cảnh có bối cảnh thật (phòng khách, người đứng/ngồi) bên trái
   và thẻ thông tin bên phải; c2-1 là áp phích sáu thẻ, c2-8 là bảng so sánh FAST/BE-FAST kèm lưới 100 người.
   Dải theo dõi sáu chữ ở đỉnh vùng hình vẽ riêng trong ch-b.tsx (không chịu camera của bảng; chiếm x 560-1360, y 166-260). Chữ hiển thị ở chu-b.ts. */
import {CHU_B as C} from './chu-b';
import {BieuTuongChu, CHU_CAI, HuyHieuNho, MAU_CHU, VongPhanTram, XoayChongMat} from './vat-b';
import {
  BanBen, BinhHoa, BongThoai, ChauCay, CuaSoNhin, DienThoaiCam, DongHoBaoThuc, DongHoCat, Ghe, HuyHieuGoi, IconMat, LopSangDay, NguoiNho, Sao, Sofa, SongGoi, VetNghi, tayDen,
} from './vat-b2';
import {CAM, DO, FONT, NAVY, Nhan, Nguon, NhomNay, Svg, XANH_LA, DauTich, hien, ve, type Bang} from './ve-chung';
import {Bui, DauNguoi, NguoiDung, NhanMinhHoa, Phong, TheThongTin, viTriTay} from './ve-giau';

const TEN = [C.b_tenB, C.b_tenE, C.b_tenF, C.b_tenA, C.b_tenS, C.b_tenT];
const mix = (a: [number, number], b: [number, number], p: number): [number, number] => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
const NGHI: [number, number] = [8, 6];
const SAN = 872;

/** Tia đau quanh đầu (toạ độ cục bộ của NguoiDung, tâm đầu (0,-470)): vòng lan + tia + tia chớp nhỏ; gợi cảm giác đau, không ghê rợn */
const TiaDau = ({t, at}: {t: number; at: number}) => {
  const p = hien(t, at, 0.5);
  if (p <= 0) return null;
  return (
    <g transform="translate(0 -472)" opacity={p}>
      {[0, 1, 2].map((j) => {
        const ph = ((((t - at) * 0.7 + j / 3) % 1) + 1) % 1;
        return <circle key={j} r={84 + 74 * ph} fill="none" stroke="#e0623d" strokeWidth={9} opacity={0.5 * (1 - ph)} />;
      })}
      {Array.from({length: 10}, (_, j) => {
        const a = (j / 10) * 2 * Math.PI + 0.3;
        const d1 = 96 + 6 * Math.sin(t * 7 + j * 2);
        const d2 = 126 + 10 * Math.sin(t * 7 + j * 2);
        return <path key={j} d={`M ${d1 * Math.cos(a)} ${d1 * Math.sin(a)} L ${d2 * Math.cos(a)} ${d2 * Math.sin(a)}`} stroke="#e0623d" strokeWidth={9} strokeLinecap="round" opacity={0.85} />;
      })}
      {[0, 1].map((j) => (
        <path key={`z${j}`} transform={`translate(${j === 0 ? -150 : 150} ${-30 - 10 * j}) scale(${j === 0 ? 1 : -0.85} 1)`} d="M 0 -34 L -20 4 L -4 4 L -12 34 L 18 -8 L 2 -8 Z" fill="#f6c24a" stroke="#e0623d" strokeWidth={4} strokeLinejoin="round" opacity={0.6 + 0.4 * Math.sin(t * 10 + j * 3)} />
      ))}
    </g>
  );
};

/* ---------------- c2-1: áp phích sáu thẻ ---------------- */
const CW = 268;
const CH = 450;
const GAP = 22;
const X0 = 101;
const Y0 = 330;

const TheChu = ({i, t}: {i: number; t: number}) => {
  const mau = MAU_CHU[i];
  const bob = 4 * Math.sin(t * 1.6 + i);
  return (
    <g>
      <rect x={7} y={14} width={CW} height={CH} rx={30} fill="#3a2614" opacity={0.13} />
      <rect x={0} y={0} width={CW} height={CH} rx={30} fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} />
      <path d={`M 0 30 Q 0 0 30 0 H ${CW - 30} Q ${CW} 0 ${CW} 30 V 112 H 0 Z`} fill={mau} />
      <path d={`M 0 30 Q 0 0 30 0 H ${CW - 30} Q ${CW} 0 ${CW} 30 V 50 H 0 Z`} fill="url(#vg-sang)" opacity={0.5} />
      <text x={CW / 2} y={62} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={92} fill="#fff">
        {CHU_CAI[i]}
      </text>
      <circle cx={CW / 2} cy={236} r={104} fill={mau} opacity={0.12} />
      <circle cx={CW / 2} cy={236} r={104} fill="none" stroke={mau} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" opacity={0.45} />
      <g transform={`translate(${CW / 2} ${236 + bob})`}>
        {i === 0 && (
          <g>
            <g transform="translate(0 82)">
              <NguoiDung s={0.3} nghieng={9 * Math.sin(t * 1.8)} mat="lo" tayT={[75, 10]} tayP={[105, 8]} />
            </g>
            <g transform="translate(62 -62)">
              <XoayChongMat t={t} r={20} day={5} />
            </g>
            <g stroke={CAM} strokeWidth={5} strokeLinecap="round" fill="none">
              <path d="M -78 -10 Q -92 20 -78 50" />
              <path d="M 80 -10 Q 94 20 80 50" />
            </g>
          </g>
        )}
        {i === 1 && <IconMat r={82} mau={mau} />}
        {i === 2 && (
          <g transform="translate(0 8) scale(1.5)">
            <DauNguoi toc="ong" mat="binh" xe={1} />
          </g>
        )}
        {i === 3 && (
          <g transform="translate(0 82)">
            <NguoiDung s={0.3} mat="binh" tayT={[172, 0]} tayP={[62 + 4 * Math.sin(t * 2), 8]} />
          </g>
        )}
        {i === 4 && (
          <g>
            <g transform="translate(-20 30) scale(1.15)">
              <DauNguoi toc="nu" mat="noi" />
            </g>
            <g transform="translate(46 -52)">
              <path d="M -6 52 L -22 76 L 6 56 Z" fill="#fff" stroke={mau} strokeWidth={4} strokeLinejoin="round" />
              <rect x={-30} y={-6} width={92} height={60} rx={22} fill="#fff" stroke={mau} strokeWidth={5} />
              <path d="M -16 24 q 8 -14 16 0 t 16 0 t 16 0" stroke={mau} strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          </g>
        )}
        {i === 5 && (
          <g transform="translate(0 6)">
            <DongHoBaoThuc t={t} at={0} r={64} />
          </g>
        )}
      </g>
      <text x={CW / 2} y={408} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={NAVY}>
        {TEN[i]}
      </text>
    </g>
  );
};

const c21: Bang = ({t, k}) => {
  const tTit = k('BE-FAST');
  const tSau = k('sáu');
  const tDot = k('xuất hiện');
  const p = hien(t, tTit, 0.55);
  return (
    <>
      <Svg>
        <g opacity={p} transform={`translate(960 ${292 + 16 * (1 - p)})`}>
          <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={140} letterSpacing={8}>
            {C.b_beFast.split('').map((ch, i) => (
              <tspan key={i} fill={i === 2 ? NAVY : MAU_CHU[i < 2 ? i : i - 1]}>
                {ch}
              </tspan>
            ))}
          </text>
        </g>
        <g opacity={hien(t, tSau - 0.3, 0.6)}>
          <rect x={70} y={306} width={1780} height={500} rx={46} fill="#fff" opacity={0.5} stroke="#e7d6b8" strokeWidth={4} />
          <rect x={70} y={306} width={1780} height={500} rx={46} fill="url(#vg-sang)" opacity={0.4} />
        </g>
        {CHU_CAI.map((_, i) => (
          <NhomNay key={i} t={t} at={tSau + i * 0.3} cx={X0 + i * (CW + GAP) + CW / 2} cy={Y0 + CH / 2}>
            <g transform={`translate(${X0 + i * (CW + GAP)} ${Y0})`}>
              <TheChu i={i} t={t} />
            </g>
          </NhomNay>
        ))}
        {[560, 1360].map((x, j) => (
          <g key={x} transform={`translate(${x} 852) scale(${j === 0 ? 1 : -1} 1)`} opacity={hien(t, tDot, 0.3)}>
            <path d="M 0 -42 L -28 6 L -4 6 L -14 42 L 24 -10 L 0 -10 Z" fill="#f6c24a" stroke={CAM} strokeWidth={5} strokeLinejoin="round" />
          </g>
        ))}
        <Bui t={t} so={14} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.6} seed={21} toc={9} />
        <LopSangDay />
      </Svg>
      <Nhan t={t} at={tDot} x={960} y={852} text={C.b_dotNgot} nen={CAM} co={54} />
    </>
  );
};

/* ---------------- c2-2: B, thăng bằng ---------------- */
const c22: Bang = ({t, b, k}) => {
  const tChu = k('B');
  const tChong = k('chóng');
  const tLoang = k('loạng');
  const tDi = k('đi không');
  const tNga = k('ngã');
  const amp = 2.5 + 6 * hien(t, tChong, 1.6);
  const tilt = amp * Math.sin(2 * Math.PI * 0.55 * (t - b)) + 7 * hien(t, tNga - 0.2, 0.7);
  const xoay = hien(t, tChong, 0.4);
  const cung = hien(t, tChong, 0.5) * (0.45 + 0.4 * Math.sin(t * 5));
  const S = 1.1;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 700, y: 310, w: 280, h: 260}} den={null} tranh cay={false} mo={0.12} />
        <g transform={`translate(150 ${SAN + 6})`}>
          <ChauCay t={t} s={0.95} />
        </g>
        <g transform={`translate(790 ${SAN})`}>
          <Ghe s={1} />
        </g>
        <g opacity={cung}>
          <path d="M 300 560 Q 270 640 300 720" fill="none" stroke={CAM} strokeWidth={9} strokeLinecap="round" />
          <path d="M 262 540 Q 222 640 262 740" fill="none" stroke={CAM} strokeWidth={9} strokeLinecap="round" />
        </g>
        <NhomNay t={t} at={tChu} cx={500} cy={620}>
          <g transform={`translate(500 ${SAN})`}>
            <NguoiDung s={S} nghieng={tilt} mat={t > tChong ? 'lo' : 'binh'} ao="#7fa7d4" quan="#4f5d75" toc="ong" tayT={[62 + 14 * Math.sin(t * 3.2) * xoay, 12]} tayP={[96 + 6 * Math.sin(t * 2.7) * xoay, -4]} tho={Math.sin(t * 1.4)}>
              {xoay > 0 && (
                <g opacity={xoay}>
                  {[0, 1, 2].map((j) => {
                    const th = t * 3 + (j * 2 * Math.PI) / 3;
                    return (
                      <g key={j} transform={`translate(${96 * Math.cos(th)} ${-548 + 22 * Math.sin(th)})`}>
                        <Sao r={14} mau={j === 1 ? '#f08a7a' : '#f6c24a'} />
                      </g>
                    );
                  })}
                  <g transform="translate(150 -520)">
                    <XoayChongMat t={t} r={40} day={8} />
                  </g>
                </g>
              )}
            </NguoiDung>
          </g>
        </NhomNay>
        <Bui t={t} so={12} x0={120} x1={1000} y0={300} y1={860} mau="#fff3d0" r={3.5} op={0.6} seed={22} toc={8} />
        <LopSangDay />
      </Svg>
      <TheThongTin
        t={t}
        at={tChu}
        x={1030}
        y={300}
        w={830}
        tieuDe={C.b_tenB}
        mau={MAU_CHU[0]}
        bieuTuong={<BieuTuongChu i={0} />}
        coTieuDe={56}
        coDong={46}
        dong={[
          {text: C.b_chongMat, at: tChong},
          {text: C.b_loangChoang, at: tLoang},
          {text: C.b_diKhongVung, at: tDi},
          {text: C.b_nga, at: tNga, mau: DO},
        ]}
      />
    </>
  );
};

/* ---------------- c2-3: E, mắt ---------------- */
const c23: Bang = ({t, b, k}) => {
  const tChu = k('E');
  const tMo = k('mờ');
  const tDoi = k('nhìn đôi');
  const tMat = k('mất thị');
  const tHai = k('cả hai');
  const cham = hien(t, tMo - 0.2, 0.5);
  const dich = tayDen(1, 30 + 3 * Math.sin(t * 3), -452);
  const tayP = mix(NGHI, dich, cham);
  const S = 1.1;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh cay={false} mo={0.12} />
        <g transform={`translate(110 ${SAN + 6})`}>
          <ChauCay t={t} s={0.95} />
        </g>
        <g transform={`translate(590 ${SAN})`}>
          <BanBen s={0.9} rong={190}>
            <BinhHoa t={t} />
          </BanBen>
        </g>
        <NhomNay t={t} at={tChu} cx={340} cy={620}>
          <g transform={`translate(340 ${SAN})`}>
            <NguoiDung s={S} mat={cham > 0.5 ? 'lo' : 'binh'} ao="#e9a48e" quan="#5b6478" toc="nu" tayT={NGHI} tayP={tayP} dauNghieng={4 * cham * Math.sin(t * 2)} tho={Math.sin(t * 1.4)} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={b + 0.8} cx={880} cy={590}>
          <VetNghi x1={420} y1={372} x2={680} y2={500} />
          <g transform="translate(880 590)">
            <CuaSoNhin t={t} tMo={tMo} tDoi={tDoi} tMat={tMat} tHai={tHai} r={200} />
          </g>
          <g transform="translate(880 372)">
            <circle r={42} fill="#fff" stroke="#c9b894" strokeWidth={4} />
            <g transform="scale(0.55)">
              <IconMat r={52} mau={MAU_CHU[1]} />
            </g>
          </g>
        </NhomNay>
        <Bui t={t} so={12} x0={120} x1={1100} y0={300} y1={860} mau="#fff3d0" r={3.5} op={0.6} seed={23} toc={8} />
        <LopSangDay />
      </Svg>
      <NhanMinhHoa t={t} at={tMo} x={715} y={822} />
      <TheThongTin
        t={t}
        at={tChu}
        x={1190}
        y={300}
        w={670}
        tieuDe={C.b_tenE}
        mau={MAU_CHU[1]}
        bieuTuong={<BieuTuongChu i={1} />}
        coTieuDe={56}
        coDong={46}
        dong={[
          {text: C.b_mo, at: tMo},
          {text: C.b_nhinDoi, at: tDoi},
          {text: C.b_matThiLuc, at: tMat},
        ]}
      />
    </>
  );
};

/* ---------------- c2-4: F, khuôn mặt ---------------- */
const MAU_AO = '#7fa7d4';
const DA = '#f4cfae';

const c24: Bang = ({t, k}) => {
  const tChu = k('F');
  const tBen = k('bên');
  const tKho = k('khó');
  const tThu = k('cười thử');
  const tDeu = k('hai bên');
  const xe = hien(t, tBen, 1.1);
  const cuoi = t >= tThu;
  const guide = hien(t, tDeu, 0.5);
  const so = hien(t, tThu, 0.5);
  const KS = 3.8;
  const oY = 10;
  // y khoé miệng (toạ độ đầu, trước khi phóng) theo nét mặt hiện tại
  const yL = cuoi ? 33 + 14 * xe : 36 + 13 * xe;
  const yR = cuoi ? 33 - 2 * xe : 35 - 3 * xe;
  const LY = oY + KS * yL;
  const RY = oY + KS * yR;
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tChu} cx={470} cy={590}>
          <g transform="translate(470 590)">
            <defs>
              <clipPath id="b2-lens">
                <circle r={310} />
              </clipPath>
            </defs>
            <circle r={332} fill="#000" opacity={0.08} cy={12} />
            <circle r={326} fill="#fff" />
            <g clipPath="url(#b2-lens)">
              <rect x={-320} y={-320} width={640} height={640} fill="#e6efe7" />
              <circle cx={-120} cy={-170} r={260} fill="url(#vg-hao-quang)" opacity={0.8} />
              <path d="M -330 80 Q -160 20 0 70 Q 170 20 330 80 V 330 H -330 Z" fill="#d6e6da" />
              {/* cổ, vai, cổ áo */}
              <rect x={-66} y={170} width={132} height={130} fill={DA} />
              <path d="M -66 240 Q 0 262 66 240 V 300 H -66 Z" fill="#000" opacity={0.1} />
              <path d="M -340 340 L -340 300 Q -250 250 -110 238 L 0 300 L 110 238 Q 250 250 340 300 L 340 340 Z" fill={MAU_AO} />
              <path d="M -110 238 L 0 306 L -40 336 L -150 260 Z M 110 238 L 0 306 L 40 336 L 150 260 Z" fill="#fff" opacity={0.9} />
              <path d="M -60 240 L 0 306 L 60 240 Z" fill={DA} />
              <g transform={`translate(0 ${oY}) scale(${KS}) rotate(${0.8 * Math.sin(t * 0.8)} 0 40)`}>
                <DauNguoi toc="ong" mat={cuoi ? 'vui' : 'binh'} xe={xe} />
              </g>
              {/* đường dóng giữa mặt và ngang hai khoé miệng */}
              <g opacity={guide}>
                <path d="M 0 -300 V 300" stroke="#6f7f94" strokeWidth={5} strokeLinecap="round" strokeDasharray="4 16" />
                <path d={`M -210 ${RY} H 210`} stroke="#6f7f94" strokeWidth={5} strokeLinecap="round" strokeDasharray="4 16" />
                <g stroke={DO} strokeWidth={9} strokeLinecap="round" fill="none">
                  <path d={`M -150 ${RY} V ${LY - 12}`} />
                  <path d={`M -164 ${LY - 28} L -150 ${LY - 10} L -136 ${LY - 28}`} />
                </g>
                <circle cx={-KS * 15} cy={LY} r={9} fill={DO} />
                <circle cx={KS * 15} cy={RY} r={9} fill={XANH_LA} />
              </g>
            </g>
            <circle r={318} fill="none" stroke="#fff" strokeWidth={14} />
            <circle r={326} fill="none" stroke={MAU_CHU[2]} strokeWidth={8} />
            <path d="M -230 -190 A 290 290 0 0 1 -80 -280" stroke="#fff" strokeOpacity={0.75} strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
        </NhomNay>
        <Bui t={t} so={10} x0={60} x1={900} y0={300} y1={880} mau="#fff3d0" r={3.5} op={0.55} seed={24} toc={8} />
      </Svg>
      <TheThongTin
        t={t}
        at={tChu}
        x={1020}
        y={290}
        w={840}
        tieuDe={C.b_tenF}
        mau={MAU_CHU[2]}
        bieuTuong={<BieuTuongChu i={2} />}
        coTieuDe={56}
        coDong={46}
        dong={[
          {text: C.b_xeMat, at: tBen},
          {text: C.b_khoCuoi, at: tKho},
        ]}
      />
      <Svg>
        {[0, 1].map((j) => {
          const p = hien(t, j === 0 ? tThu + 0.2 : tThu + 0.5, 0.4);
          const sai = j === 1;
          const lat = sai ? guide : 0;
          const x = 1020 + j * 430;
          return (
            <g key={j} opacity={p} transform={`translate(${x} ${612 + 14 * (1 - p)})`}>
              <rect x={5} y={10} width={410} height={268} rx={28} fill="#3a2614" opacity={0.1} />
              <rect x={0} y={0} width={410} height={268} rx={28} fill="#fffdf8" stroke={sai && lat > 0.2 ? '#f0b7ae' : '#efe2cb'} strokeWidth={4} />
              <circle cx={205} cy={104} r={86} fill={sai ? '#f8d6cf' : '#d8ecd6'} opacity={0.55} />
              <g transform={`translate(205 108) scale(1.28)`}>
                <DauNguoi toc="ong" mat="vui" xe={sai ? 1 : 0} />
              </g>
              <text x={205} y={236} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={sai ? DO : NAVY} opacity={sai ? 0.4 + 0.6 * lat : 1}>
                {sai ? C.b_khongDeu : C.b_deuNhau}
              </text>
              <DauTich x={366} y={44} r={28} dung={!sai} />
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ---------------- c2-5: A, cánh tay ---------------- */
const c25: Bang = ({t, k}) => {
  const tChu = k('A');
  const tYeu = k('một tay');
  const tGio = k('giơ cả');
  const tNeu = k('nếu');
  const tSa = tNeu + 0.9;
  const dung = 172;
  const nang = hien(t, tGio, 0.9);
  const nangT = hien(t, tGio + 0.15, 0.9);
  const lac = hien(t, tSa, 0.4) * (1 - hien(t, tSa + 1.8, 0.4)) * 2.5 * Math.sin(t * 18);
  const aT = 8 + (dung - 8) * nangT - 112 * hien(t, tSa, 1.9) + lac;
  const aP = 8 + (dung - 8) * nang;
  const yeu = hien(t, tYeu, 0.3) * (1 - hien(t, tGio - 0.1, 0.3));
  const batHo = viTriTay(-1, NGHI);
  const tayRoi = viTriTay(-1, [aT, 0]);
  const caoP = viTriTay(1, [aP, 0]);
  const sa = hien(t, tSa, 0.4);
  const S = 0.95;
  const giu = ve(t, tGio + 0.9, Math.max(0.5, tSa - tGio - 0.9));
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh cay={false} mo={0.12} />
        <g transform={`translate(960 ${SAN + 6})`}>
          <ChauCay t={t} s={0.9} />
        </g>
        {/* người thân đứng cạnh, đưa tay mời */}
        <g transform={`translate(185 ${SAN})`}>
          <NguoiDung s={0.85} mat={t > tSa ? 'lo' : 'binh'} ao="#e9a48e" quan="#5b6478" toc="nu" tayT={NGHI} tayP={[60 + 6 * Math.sin(t * 2), 40]} dauNghieng={4} tho={Math.sin(t * 1.2 + 2)} />
        </g>
        <NhomNay t={t} at={tChu} cx={640} cy={620}>
          <g transform={`translate(640 ${SAN})`}>
            <NguoiDung s={S} mat={t > tSa ? 'lo' : 'binh'} ao="#7fa7d4" quan="#4f5d75" toc="ong" tayT={[aT, 6 * (1 - nangT)]} tayP={[aP, 6 * (1 - nang)]} tho={Math.sin(t * 1.4)}>
              {yeu > 0 && (
                <g opacity={yeu * (0.65 + 0.35 * Math.sin(t * 14))}>
                  <circle cx={batHo.hx} cy={batHo.hy + 10} r={40} fill="none" stroke={CAM} strokeWidth={7} strokeDasharray="3 12" strokeLinecap="round" />
                  <path d={`M ${batHo.hx - 62} ${batHo.hy - 24} l 14 14 l -18 10 l 14 16`} fill="none" stroke={CAM} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
                  <path d={`M ${batHo.hx - 94} ${batHo.hy + 6} l 14 14 l -18 10 l 14 16`} fill="none" stroke={CAM} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
              {sa > 0 && (
                <g opacity={sa}>
                  <DauTich x={caoP.hx + 70} y={caoP.hy + 10} r={30} dung />
                  <DauTich x={tayRoi.hx} y={tayRoi.hy + 66} r={30} dung={false} />
                </g>
              )}
            </NguoiDung>
          </g>
        </NhomNay>
        {/* đồng hồ bấm giờ: giữ nguyên */}
        <g opacity={hien(t, tGio + 0.5, 0.5)} transform="translate(905 480)">
          <circle r={74} fill="#000" opacity={0.09} cy={8} />
          <circle r={70} fill="#fffaf2" stroke={NAVY} strokeWidth={9} />
          <rect x={-12} y={-92} width={24} height={16} rx={6} fill={NAVY} />
          <path d={`M 0 0 L 0 -52 A 52 52 0 ${giu > 0.5 ? 1 : 0} 1 ${52 * Math.sin(2 * Math.PI * giu)} ${-52 * Math.cos(2 * Math.PI * giu)} Z`} fill={MAU_CHU[3]} opacity={0.3} />
          <path d={`M 0 0 V -48`} stroke={DO} strokeWidth={7} strokeLinecap="round" transform={`rotate(${360 * giu})`} />
          <circle r={7} fill={NAVY} />
          {Array.from({length: 12}, (_, j) => (
            <path key={j} d="M 0 -62 V -54" stroke={NAVY} strokeWidth={4} strokeLinecap="round" transform={`rotate(${j * 30})`} />
          ))}
        </g>
        <Bui t={t} so={12} x0={120} x1={1000} y0={300} y1={860} mau="#fff3d0" r={3.5} op={0.6} seed={25} toc={8} />
        <LopSangDay />
      </Svg>
      <TheThongTin
        t={t}
        at={tChu}
        x={1030}
        y={290}
        w={830}
        tieuDe={C.b_tenA}
        mau={MAU_CHU[3]}
        bieuTuong={<BieuTuongChu i={3} />}
        coTieuDe={56}
        coDong={44}
        dong={[
          {text: C.b_tayYeu, at: tYeu},
          {text: C.b_gioHaiTay, at: tGio},
          {text: C.b_tayTut, at: tNeu, mau: DO},
        ]}
      />
    </>
  );
};

/* ---------------- c2-6: S, lời nói ---------------- */
const c26: Bang = ({t, k}) => {
  const tChu = k('S');
  const tNgong = k('nói ngọng');
  const tLiu = k('nói líu');
  const tKho = k('khó');
  const tLu = k('lú');
  const dim = 1 - 0.6 * hien(t, tNgong, 0.5);
  const vong = ve(t, tLiu, 1.2);
  const nghe = hien(t, tNgong, 0.5);
  const song = (y0: number, ph: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 200; x += 8) pts.push(`${x === 0 ? 'M' : 'L'} ${580 + x} ${(y0 + 14 * Math.sin(x / 20 + ph + t * 3)).toFixed(1)}`);
    return pts.join(' ');
  };
  const S = 1.05;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 1010, y: 330, w: 150, h: 230}} den={null} tranh={false} cay={false} mo={0.12} />
        <g transform={`translate(95 ${SAN + 6})`}>
          <ChauCay t={t} s={0.9} />
        </g>
        <g transform={`translate(300 ${SAN})`}>
          <NguoiDung s={S} mat={nghe > 0.5 ? 'lo' : 'binh'} ao="#e9a48e" quan="#5b6478" toc="nu" tayT={NGHI} tayP={[50, 36]} dauNghieng={5 * nghe} tho={Math.sin(t * 1.3)} />
        </g>
        <NhomNay t={t} at={tChu} cx={880} cy={620}>
          <g transform={`translate(880 ${SAN})`}>
            <NguoiDung s={S} mat="noi" ao="#f0c777" quan="#6b5a4a" toc="ong" tayT={NGHI} tayP={NGHI} dauNghieng={-4 * nghe} tho={Math.sin(t * 1.1)}>
              {hien(t, tLu, 0.4) > 0 && (
                <g transform="translate(128 -515)" opacity={hien(t, tLu, 0.4)}>
                  <XoayChongMat t={t} r={42} mau={MAU_CHU[4]} day={8} />
                </g>
              )}
            </NguoiDung>
          </g>
        </NhomNay>
        <g opacity={dim * hien(t, tChu + 0.3, 0.4)}>
          <BongThoai x={110} y={136} w={370} h={112} tip={[300, 262]} canh="d" g={300}>
            <text x={295} y={210} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill={NAVY}>
              {C.b_loiRo}
            </text>
          </BongThoai>
          <DauTich x={470} y={152} r={26} dung />
        </g>
        <g opacity={hien(t, tNgong, 0.4)}>
          <BongThoai x={520} y={330} w={290} h={150} tip={[836, 424]} canh="p" g={400} vien={MAU_CHU[4]}>
            <g fill="none" stroke={MAU_CHU[4]} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="260 260" strokeDashoffset={260 * (1 - vong)} transform="translate(-30 0)">
              <path d={song(372, 0)} />
              <path d={song(405, 1.7)} />
              <path d={song(438, 3.1)} />
            </g>
          </BongThoai>
          <DauTich x={532} y={342} r={26} dung={false} />
        </g>
        {[0, 1].map((j) => (
          <text key={j} x={j === 0 ? 1010 : 745} y={j === 0 ? 470 : 560} fontFamily={FONT} fontWeight={900} fontSize={j === 0 ? 84 : 62} fill={CAM} opacity={hien(t, tKho + j * 0.25, 0.3) * (0.7 + 0.3 * Math.sin(t * 5 + j))} transform={`rotate(${j === 0 ? 14 : -12} ${j === 0 ? 1010 : 745} ${j === 0 ? 470 : 560})`}>
            {C.b_hoi}
          </text>
        ))}
        <Bui t={t} so={12} x0={120} x1={1100} y0={300} y1={860} mau="#fff3d0" r={3.5} op={0.6} seed={26} toc={8} />
        <LopSangDay />
      </Svg>
      <TheThongTin
        t={t}
        at={tChu}
        x={1190}
        y={340}
        w={670}
        tieuDe={C.b_tenS}
        mau={MAU_CHU[4]}
        bieuTuong={<BieuTuongChu i={4} />}
        coTieuDe={56}
        coDong={44}
        dong={[
          {text: C.b_noiNgong, at: tNgong},
          {text: C.b_loiKhoHieu, at: tKho},
        ]}
      />
    </>
  );
};

/* ---------------- c2-7: T, thời gian ---------------- */
const c27: Bang = ({t, b, k}) => {
  const tChu = k('T');
  const tNhac = k('lời nhắc');
  const tGoi = k('gọi cấp');
  const tDung = k('đừng');
  const rung = hien(t, tNhac, 0.4);
  const ai = hien(t, tGoi - 0.3, 0.6);
  const dich = tayDen(1, 62, -468);
  const tayP = mix(NGHI, dich, ai);
  const hand = viTriTay(1, tayP);
  const S = 1.05;
  const px = 650;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 1010, y: 340, w: 90, h: 220}} den={null} tranh={false} cay={false} mo={0.12} />
        <g transform={`translate(270 ${SAN})`}>
          <BanBen s={1} rong={300} />
        </g>
        <NhomNay t={t} at={tChu} cx={270} cy={450}>
          <g transform="translate(270 452)">
            <DongHoBaoThuc t={t} at={b} rung={rung} r={150} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tChu + 0.2} cx={px} cy={620}>
          <g transform={`translate(${px} ${SAN})`}>
            <NguoiDung s={S} mat={ai > 0.5 ? 'lo' : 'binh'} ao="#e9a48e" quan="#5b6478" toc="nu" tayT={NGHI} tayP={tayP} dauNghieng={-5 * ai} tho={Math.sin(t * 1.4)}>
              {ai > 0.1 && (
                <g transform={`translate(${hand.hx + 14} ${hand.hy - 18})`} opacity={ai}>
                  <DienThoaiCam goc={14} s={1.1} />
                </g>
              )}
            </NguoiDung>
          </g>
        </NhomNay>
        <g transform={`translate(${px + S * (hand.hx + 24)} ${SAN - S * (-hand.hy) - 20})`}>
          <SongGoi t={t} at={tGoi} r={34} nua={1} />
        </g>
        <NhomNay t={t} at={tGoi} cx={960} cy={345}>
          <g transform="translate(960 345)">
            <HuyHieuGoi so={C.b_so115} t={t} at={tGoi} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tDung} cx={925} cy={660}>
          <g transform="translate(925 660)">
            <DongHoCat t={t} h={100} />
            <g opacity={hien(t, tDung + 0.3, 0.3)}>
              <circle r={112} fill="none" stroke={DO} strokeWidth={14} />
              <path d="M -80 -80 L 80 80" stroke={DO} strokeWidth={14} strokeLinecap="round" />
            </g>
          </g>
        </NhomNay>
        <Bui t={t} so={12} x0={120} x1={1050} y0={300} y1={860} mau="#fff3d0" r={3.5} op={0.6} seed={27} toc={8} />
        <LopSangDay />
      </Svg>
      <TheThongTin
        t={t}
        at={tChu}
        x={1140}
        y={300}
        w={720}
        tieuDe={C.b_tenT}
        mau={MAU_CHU[5]}
        bieuTuong={<BieuTuongChu i={5} />}
        coTieuDe={56}
        coDong={44}
        dong={[
          {text: C.b_goiCapCuu, at: tGoi, mau: DO},
          {text: C.b_dungCho, at: tDung},
        ]}
      />
    </>
  );
};

/* ---------------- c2-8: FAST và BE-FAST, 14,1% ---------------- */
const X8 = (j: number) => 700 + 190 * j; // cột B E F A S T
const Y1 = 245; // tâm huy hiệu hàng FAST
const Y2 = 470; // tâm huy hiệu hàng BE-FAST

const c28: Bang = ({t, k}) => {
  const tAnh = k('Anh');
  const tMat = k('mặt');
  const tTay = k('tay');
  const tLoi = k('lời');
  const tBeFast = k('BE-FAST');
  const tB = k('thăng');
  const tE = k('mắt');
  const tNc = k('nghiên');
  const tNam = k('2017');
  const tSo = k('14,1');
  const tBn = k('bệnh nhân');
  const h1 = [tMat, tTay, tLoi, tLoi + 0.35];
  const pop = (at: number) => 0.55 + 0.45 * hien(t, at, 0.3);
  return (
    <>
      <Svg>
        {/* hàng FAST */}
        <g opacity={hien(t, tAnh, 0.4)}>
          <rect x={95} y={186} width={1740} height={176} rx={34} fill="#3a2614" opacity={0.1} />
          <rect x={90} y={178} width={1740} height={176} rx={34} fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} />
          <rect x={90} y={178} width={380} height={176} rx={34} fill="#f1e8d6" />
          <rect x={440} y={178} width={30} height={176} fill="#f1e8d6" />
          {[0, 1].map((j) => (
            <g key={j}>
              <circle cx={X8(j)} cy={Y1} r={50} fill="none" stroke="#cdbf9f" strokeWidth={6} strokeDasharray="3 14" strokeLinecap="round" opacity={0.7} />
              <text x={X8(j)} y={Y1 + 86} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#b9a98a">
                {TEN[j]}
              </text>
            </g>
          ))}
        </g>
        {[2, 3, 4, 5].map((j, n) => (
          <g key={j} opacity={hien(t, h1[n], 0.3)}>
            <g transform={`translate(${X8(j)} ${Y1}) scale(${0.7 + 0.3 * pop(h1[n])}) translate(${-X8(j)} ${-Y1})`}>
              <HuyHieuNho x={X8(j)} y={Y1} r={50} i={j} />
            </g>
            <text x={X8(j)} y={Y1 + 86} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={NAVY}>
              {TEN[j]}
            </text>
          </g>
        ))}
        {/* hàng BE-FAST */}
        <g opacity={hien(t, tBeFast, 0.4)}>
          <rect x={95} y={392} width={1740} height={196} rx={34} fill="#3a2614" opacity={0.1} />
          <rect x={90} y={384} width={1740} height={196} rx={34} fill="#fffdf8" stroke={CAM} strokeWidth={6} />
          <rect x={90} y={384} width={380} height={196} rx={34} fill="#fbe3d6" />
          <rect x={440} y={384} width={30} height={196} fill="#fbe3d6" />
        </g>
        {[2, 3, 4, 5].map((j, n) => (
          <g key={j} opacity={hien(t, tBeFast + 0.1 * n, 0.3)}>
            <HuyHieuNho x={X8(j)} y={Y2} r={50} i={j} />
            <text x={X8(j)} y={Y2 + 92} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={NAVY}>
              {TEN[j]}
            </text>
          </g>
        ))}
        {[0, 1].map((j) => {
          const at = j === 0 ? tB : tE;
          return (
            <g key={j} opacity={hien(t, at, 0.3)}>
              <g transform={`translate(${X8(j)} ${Y2}) scale(${0.6 + 0.4 * pop(at) + 0.12 * (1 - hien(t, at + 0.5, 0.4)) * hien(t, at, 0.2)}) translate(${-X8(j)} ${-Y2})`}>
                <HuyHieuNho x={X8(j)} y={Y2} r={50} i={j} vien={CAM} />
              </g>
              <text x={X8(j)} y={Y2 + 92} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={NAVY}>
                {TEN[j]}
              </text>
            </g>
          );
        })}
        {/* thẻ số liệu */}
        <g opacity={hien(t, tNc, 0.5)} transform={`translate(0 ${14 * (1 - hien(t, tNc, 0.5))})`}>
          <rect x={95} y={620} width={1740} height={236} rx={34} fill="#3a2614" opacity={0.1} />
          <rect x={90} y={612} width={1740} height={236} rx={34} fill="#fffdf8" stroke="#f0b7ae" strokeWidth={5} />
          <rect x={90} y={612} width={26} height={236} rx={13} fill={CAM} />
        </g>
        <g opacity={hien(t, tNc, 0.5)} transform="translate(250 730)">
          <VongPhanTram phan={0.141 * ve(t, tSo, 1.2)} r={78} rong={32} mau={CAM} />
        </g>
        {/* lưới 100 người, 14 người tô màu */}
        <g opacity={hien(t, tNc, 0.5)}>
          {Array.from({length: 100}, (_, i) => {
            const c = i % 20;
            const r = Math.floor(i / 20);
            const nhan = i < 14;
            const p = nhan ? hien(t, tSo + 0.15 + i * 0.05, 0.3) : 0;
            return (
              <g key={i} opacity={nhan ? 0.35 + 0.65 * p : 1}>
                <NguoiNho x={1190 + c * 31} y={668 + r * 38} mau={nhan && p > 0.5 ? CAM : '#d6caae'} />
              </g>
            );
          })}
        </g>
      </Svg>
      <div style={{position: 'absolute', left: 150, top: 212, opacity: hien(t, tAnh, 0.4), fontFamily: FONT, color: NAVY}}>
        <div style={{fontWeight: 900, fontSize: 84, lineHeight: 1.05}}>{C.b_fast}</div>
        <div style={{fontWeight: 700, fontSize: 34, color: '#4a5b6e', marginTop: 6}}>{C.b_oAnh}</div>
      </div>
      <div style={{position: 'absolute', left: 150, top: 450, opacity: hien(t, tBeFast, 0.4), fontFamily: FONT, color: NAVY, fontWeight: 900, fontSize: 84, lineHeight: 1.05}}>{C.b_beFast}</div>
      <Nhan t={t} at={tB} x={X8(0)} y={Y2 - 78} text={C.b_them} nen={CAM} co={28} />
      <Nhan t={t} at={tE} x={X8(1)} y={Y2 - 78} text={C.b_them} nen={CAM} co={28} />
      <div style={{position: 'absolute', left: 360, top: 676, opacity: hien(t, tSo, 0.4), fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1.05, color: CAM}}>{C.b_so141}</div>
      <div style={{position: 'absolute', left: 740, top: 668, width: 400, opacity: hien(t, tBn, 0.4), fontFamily: FONT, fontWeight: 800, fontSize: 32, lineHeight: 1.25, color: NAVY}}>{C.b_khongFast}</div>
      <Nguon t={t} at={tNam} text={C.b_nguonAroor} y={872} />
    </>
  );
};

/* ---------------- c2-9: đau đầu dữ dội ---------------- */
const c29: Bang = ({t, b, k}) => {
  const tDau = k('đau đầu');
  const tKhong = k('không có');
  const tCap = k('cấp cứu');
  const o = hien(t, tDau - 0.5, 0.5);
  const goiTay = hien(t, b + 0.3, 0.6);
  const earT = tayDen(-1, -62, -474);
  const tayOng = mix(NGHI, earT, o);
  const tayOngP = mix(NGHI, tayDen(1, 62, -474), o);
  const tayGoi = mix(NGHI, tayDen(1, 62, -468), goiTay);
  const handG = viTriTay(1, tayGoi);
  const S = 1.1;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 1000, y: 330, w: 100, h: 230}} den={null} tranh={false} cay={false} mo={0.12} />
        <g transform={`translate(190 ${SAN - 24})`}>
          <Sofa w={640} />
        </g>
        <g transform={`translate(95 ${SAN + 6})`}>
          <ChauCay t={t} s={0.85} />
        </g>
        <NhomNay t={t} at={b + 0.1} cx={500} cy={620}>
          <g transform={`translate(500 ${SAN})`}>
            <NguoiDung s={S} mat={o > 0.4 ? 'dau' : 'binh'} ao="#7fa7d4" quan="#4f5d75" toc="ong" tayT={tayOng} tayP={tayOngP} dauNghieng={-3 * o} tho={Math.sin(t * 1.9)}>
              <TiaDau t={t} at={tDau} />
            </NguoiDung>
          </g>
        </NhomNay>
        <NhomNay t={t} at={b + 0.2} cx={900} cy={620}>
          <g transform={`translate(900 ${SAN})`}>
            <NguoiDung s={S} mat="lo" ao="#8fc7a0" quan="#5b6478" toc="nam" tayT={NGHI} tayP={tayGoi} dauNghieng={-4 * goiTay} tho={Math.sin(t * 1.2 + 1)}>
              {goiTay > 0.1 && (
                <g transform={`translate(${handG.hx + 14} ${handG.hy - 18})`} opacity={goiTay}>
                  <DienThoaiCam goc={14} s={1.1} />
                </g>
              )}
            </NguoiDung>
          </g>
        </NhomNay>
        <g transform={`translate(${900 + S * (handG.hx + 26)} ${SAN + S * handG.hy - 22})`}>
          <SongGoi t={t} at={b + 0.3} r={34} nua={1} />
        </g>
        <Bui t={t} so={12} x0={120} x1={1050} y0={300} y1={860} mau="#fff3d0" r={3.5} op={0.6} seed={29} toc={8} />
        <LopSangDay />
      </Svg>
      <TheThongTin
        t={t}
        at={tDau}
        x={1130}
        y={270}
        w={730}
        tieuDe={C.b_dauDau}
        mau="#e0623d"
        coTieuDe={46}
        coDong={44}
        bieuTuong={
          <g>
            <circle r={46} fill="#e0623d" />
            <path d="M 4 -34 L -18 4 L -2 4 L -10 34 L 20 -10 L 2 -10 Z" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
          </g>
        }
        dong={[{text: C.b_khongLyDo, at: tKhong}]}
      />
      <Svg>
        <NhomNay t={t} at={tCap} cx={1495} cy={780}>
          <g transform="translate(1495 790)">
            <HuyHieuGoi so={C.b_so115} t={t} at={tCap} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tCap} x={1495} y={655} text={C.b_diCapCuu} nen={DO} co={50} />
    </>
  );
};
export const BANG_B2: Record<string, Bang> = {'c2-1': c21, 'c2-2': c22, 'c2-3': c23, 'c2-4': c24, 'c2-5': c25, 'c2-6': c26, 'c2-7': c27, 'c2-8': c28, 'c2-9': c29};






