/* Bảng cảnh của khe B: Chương 2 "BE-FAST: sáu dấu hiệu" (c2-1 … c2-9). Mỗi chữ cái một hình ẩn dụ lớn bên trái, tên chữ và dòng gợi ý bên phải.
   Dải theo dõi sáu chữ ở đỉnh vùng hình vẽ riêng trong ch-b.tsx (không chịu camera của bảng). Chữ hiển thị ở chu-b.ts. */
import type {ReactNode} from 'react';
import {CHU_B as C} from './chu-b';
import {BieuTuong, CHU_CAI, ConMat, CuaSoNhin, DauDau, DienThoai, DongHo, Dong, HuyHieuLon, HuyHieuNho, MatDat, MatLon, MAU_CHU, NguoiDai, TieuChu, VongPhanTram, XoayChongMat, banTay} from './vat-b';
import {CAM, DO, FONT, NAVY, Nhan, Nguon, Svg, NhomNay, DauTich, XANH_LA, an, hien, ve, type Bang} from './ve-chung';

const VIEN = '#b9a37c';

/* ---------------- c2-1: sáu huy hiệu ---------------- */
const c21: Bang = ({t, k}) => {
  const tTit = k('BE-FAST');
  const tSau = k('sáu');
  const tDot = k('xuất hiện');
  const p = hien(t, tTit, 0.55);
  return (
    <>
      <Svg>
        <g opacity={p} transform={`translate(960 ${440 + 18 * (1 - p)})`}>
          <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={190} letterSpacing={8}>
            {C.b_beFast.split('').map((ch, i) => (
              <tspan key={i} fill={i === 2 ? NAVY : MAU_CHU[i < 2 ? i : i - 1]}>
                {ch}
              </tspan>
            ))}
          </text>
        </g>
        {CHU_CAI.map((_, i) => (
          <NhomNay key={i} t={t} at={tSau + i * 0.3} cx={960 + (i - 2.5) * 270} cy={650}>
            <HuyHieuLon x={960 + (i - 2.5) * 270} y={650} i={i} />
          </NhomNay>
        ))}
        {[610, 1310].map((x, j) => (
          <g key={x} transform={`translate(${x} 850) scale(${j === 0 ? 1 : -1} 1)`} opacity={hien(t, tDot, 0.3)}>
            <path d="M 0 -42 L -28 6 L -4 6 L -14 42 L 24 -10 L 0 -10 Z" fill={CAM} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
          </g>
        ))}
      </Svg>
      <Nhan t={t} at={tDot} x={960} y={850} text={C.b_dotNgot} nen={CAM} co={54} />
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
  const amp = 2.5 + 9 * hien(t, tChong, 1.6);
  const tilt = amp * Math.sin(2 * Math.PI * 0.55 * (t - b)) + 11 * hien(t, tNga - 0.2, 0.7);
  const xoay = hien(t, tChong, 0.4);
  const cung = hien(t, tChong, 0.5) * (0.45 + 0.4 * Math.sin(t * 5));
  return (
    <>
      <Svg>
        <MatDat x1={110} x2={1010} y={874} />
        <ellipse cx={540 + tilt * 5} cy={876} rx={180} ry={16} fill="#000" opacity={0.1} />
        <g stroke={CAM} strokeWidth={9} strokeLinecap="round" fill="none" opacity={cung}>
          <path d="M 270 560 Q 240 630 270 700" />
          <path d="M 230 540 Q 190 630 230 720" />
          <path d="M 810 560 Q 840 630 810 700" />
          <path d="M 850 540 Q 890 630 850 720" />
        </g>
        <NhomNay t={t} at={tChu} cx={540} cy={620}>
          <NguoiDai x={540} y={862} s={1.45} tilt={tilt} mat={t > tChong ? 'lo' : 'binh'}>
            {xoay > 0 && (
              <g transform="translate(150 -300)" opacity={xoay}>
                <XoayChongMat t={t} r={50} />
              </g>
            )}
          </NguoiDai>
        </NhomNay>
      </Svg>
      <TieuChu t={t} at={tChu} x={1120} y={285} i={0} ten={C.b_tenB} />
      <Dong t={t} at={tChong} x={1120} y={470} text={C.b_chongMat} dau={MAU_CHU[0]} />
      <Dong t={t} at={tLoang} x={1120} y={570} text={C.b_loangChoang} dau={MAU_CHU[0]} />
      <Dong t={t} at={tDi} x={1120} y={670} text={C.b_diKhongVung} dau={MAU_CHU[0]} />
      <Dong t={t} at={tNga} x={1120} y={770} text={C.b_nga} dau={DO} mau={DO} />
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
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tChu} cx={500} cy={650}>
          <g transform="translate(500 650)">
            <ConMat t={t} w={350} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={b + 0.9} cx={1580} cy={700}>
          <g transform="translate(1580 700)">
            <CuaSoNhin t={t} tMo={tMo} tDoi={tDoi} tMat={tMat} tHai={tHai} r={160} />
          </g>
        </NhomNay>
      </Svg>
      <TieuChu t={t} at={tChu} x={1000} y={285} i={1} ten={C.b_tenE} />
      <Dong t={t} at={tMo} x={1000} y={460} w={400} text={C.b_mo} dau={MAU_CHU[1]} />
      <Dong t={t} at={tDoi} x={1000} y={550} w={400} text={C.b_nhinDoi} dau={MAU_CHU[1]} />
      <Dong t={t} at={tMat} x={1000} y={640} w={400} text={C.b_matThiLuc} dau={MAU_CHU[1]} />
    </>
  );
};

/* ---------------- c2-4: F, khuôn mặt ---------------- */
const c24: Bang = ({t, k}) => {
  const tChu = k('F');
  const tBen = k('bên');
  const tKho = k('khó');
  const tThu = k('cười thử');
  const tDeu = k('hai bên');
  const xe = hien(t, tBen, 1.1);
  const cuoi = hien(t, tThu, 0.6);
  const guide = hien(t, tDeu, 0.5);
  const yr = 112 + 74 * xe - 6 * cuoi;
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tChu} cx={500} cy={590}>
          <g transform="translate(500 590)">
            <MatLon xe={xe} cuoi={cuoi} />
            <g opacity={guide} stroke={VIEN} strokeWidth={7} strokeLinecap="round" strokeDasharray="4 16">
              <path d="M 0 -300 V 300" />
              <path d="M -330 112 H 330" />
              <path d="M -330 -40 H 330" />
            </g>
            <g opacity={guide} stroke={DO} strokeWidth={9} strokeLinecap="round" fill="none">
              <path d={`M 150 112 V ${yr - 10}`} />
              <path d={`M 138 ${yr - 24} L 150 ${yr - 8} L 162 ${yr - 24}`} />
            </g>
          </g>
        </NhomNay>
        <g opacity={guide}>
          <DauTich x={1150} y={760} r={36} dung={false} />
        </g>
      </Svg>
      <TieuChu t={t} at={tChu} x={1100} y={285} i={2} ten={C.b_tenF} />
      <Dong t={t} at={tBen} x={1100} y={460} w={720} text={C.b_xeMat} dau={MAU_CHU[2]} />
      <Dong t={t} at={tKho} x={1100} y={560} w={720} text={C.b_khoCuoi} dau={MAU_CHU[2]} />
      <Dong t={t} at={tDeu} x={1210} y={725} w={620} text={C.b_khongDeu} dau={null} mau={DO} />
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
  const dung = 168;
  const angP = dung * hien(t, tGio, 0.9);
  const lac = hien(t, tSa, 0.4) * (1 - hien(t, tSa + 1.8, 0.4)) * 2.5 * Math.sin(t * 18);
  const angT = dung * hien(t, tGio + 0.15, 0.9) - 112 * hien(t, tSa, 1.9) + lac;
  const yeu = hien(t, tYeu, 0.3) * (1 - hien(t, tGio - 0.1, 0.3));
  const batHo = banTay(-1, 0);
  const caoT = banTay(-1, dung);
  const caoP = banTay(1, dung);
  const sa = hien(t, tSa, 0.4);
  const tayRoi = banTay(-1, angT);
  return (
    <>
      <Svg>
        <MatDat x1={110} x2={1010} y={874} />
        <ellipse cx={540} cy={876} rx={170} ry={16} fill="#000" opacity={0.1} />
        <NhomNay t={t} at={tChu} cx={520} cy={620}>
          <NguoiDai x={520} y={862} s={1.45} tayT={angT} tayP={angP}>
            {yeu > 0 && (
              <g opacity={yeu * (0.65 + 0.35 * Math.sin(t * 14))}>
                <circle cx={batHo.x} cy={batHo.y} r={36} fill="none" stroke={CAM} strokeWidth={7} strokeDasharray="3 12" strokeLinecap="round" />
                <path d={`M ${batHo.x - 56} ${batHo.y - 34} l 14 14 l -18 10 l 14 16`} fill="none" stroke={CAM} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
                <path d={`M ${batHo.x - 86} ${batHo.y - 4} l 14 14 l -18 10 l 14 16`} fill="none" stroke={CAM} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {sa > 0 && (
              <g opacity={sa}>
                <circle cx={caoT.x} cy={caoT.y} r={34} fill="none" stroke={XANH_LA} strokeWidth={6} strokeDasharray="3 11" strokeLinecap="round" />
                <DauTich x={caoP.x + 92} y={caoP.y + 6} r={24} dung />
                <DauTich x={tayRoi.x} y={tayRoi.y + 66} r={24} dung={false} />
              </g>
            )}
          </NguoiDai>
        </NhomNay>
      </Svg>
      <TieuChu t={t} at={tChu} x={1100} y={285} i={3} ten={C.b_tenA} />
      <Dong t={t} at={tYeu} x={1100} y={460} w={800} text={C.b_tayYeu} co={50} dau={MAU_CHU[3]} />
      <Dong t={t} at={tGio} x={1100} y={550} w={800} text={C.b_gioHaiTay} co={50} dau={MAU_CHU[3]} />
      <Dong t={t} at={tNeu} x={1100} y={705} w={800} text={C.b_tayTut} co={50} dau={DO} mau={DO} />
    </>
  );
};

/* ---------------- c2-6: S, lời nói ---------------- */
/** Bong bóng thoại: chữ nhật bo + đuôi hướng về đầu người */
const Bong = ({x, y, w, h, duoi, vien = '#8aa0b8', children}: {x: number; y: number; w: number; h: number; duoi: [number, number]; vien?: string; children?: ReactNode}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={54} fill="#fff" stroke={vien} strokeWidth={8} />
    <path d={`M ${x + 4} ${y + h / 2 - 34} L ${duoi[0]} ${duoi[1]} L ${x + 4} ${y + h / 2 + 30} Z`} fill="#fff" stroke={vien} strokeWidth={8} strokeLinejoin="round" />
    <path d={`M ${x + 2} ${y + h / 2 - 28} V ${y + h / 2 + 24}`} stroke="#fff" strokeWidth={14} />
    {children}
  </g>
);

const c26: Bang = ({t, k}) => {
  const tChu = k('S');
  const tNgong = k('nói ngọng');
  const tLiu = k('nói líu');
  const tKho = k('khó');
  const tLu = k('lú');
  const dim = 1 - 0.65 * hien(t, tNgong, 0.5);
  const vong = ve(t, tLiu, 1.2);
  const song = (y0: number, ph: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 440; x += 10) pts.push(`${x === 0 ? 'M' : 'L'} ${600 + x} ${(y0 + 20 * Math.sin(x / 26 + ph + t * 3)).toFixed(1)}`);
    return pts.join(' ');
  };
  return (
    <>
      <Svg>
        <MatDat x1={110} x2={1100} y={874} />
        <ellipse cx={330} cy={876} rx={150} ry={14} fill="#000" opacity={0.1} />
        <NhomNay t={t} at={tChu} cx={330} cy={650}>
          <NguoiDai x={330} y={862} s={1.25} mat="noi">
            {hien(t, tLu, 0.4) > 0 && (
              <g transform="translate(-95 -372)" opacity={hien(t, tLu, 0.4)}>
                <XoayChongMat t={t} r={46} mau={MAU_CHU[4]} />
              </g>
            )}
          </NguoiDai>
        </NhomNay>
        <g opacity={dim * hien(t, tChu + 0.3, 0.4)}>
          <Bong x={520} y={290} w={560} h={190} duoi={[405, 450]}>
            <text x={800} y={398} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={82} fill={NAVY}>
              {C.b_loiRo}
            </text>
          </Bong>
          <DauTich x={1110} y={310} r={30} dung />
        </g>
        <g opacity={hien(t, tNgong, 0.4)}>
          <Bong x={560} y={560} w={540} h={250} duoi={[400, 510]} vien={MAU_CHU[4]}>
            <g fill="none" stroke={MAU_CHU[4]} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="520 520" strokeDashoffset={520 * (1 - vong)}>
              <path d={song(640, 0)} />
              <path d={song(690, 1.7)} />
              <path d={song(740, 3.1)} />
            </g>
          </Bong>
          <DauTich x={1130} y={585} r={30} dung={false} />
        </g>
        {[0, 1].map((j) => (
          <text key={j} x={j === 0 ? 1040 : 640} y={j === 0 ? 560 : 546} fontFamily={FONT} fontWeight={900} fontSize={j === 0 ? 92 : 70} fill={CAM} opacity={hien(t, tKho + j * 0.25, 0.3)} transform={`rotate(${j === 0 ? 14 : -12} ${j === 0 ? 1040 : 640} 560)`}>
            {C.b_hoi}
          </text>
        ))}
      </Svg>
      <TieuChu t={t} at={tChu} x={1190} y={285} i={4} ten={C.b_tenS} />
      <Dong t={t} at={tNgong} x={1190} y={470} w={650} text={C.b_noiNgong} dau={MAU_CHU[4]} />
      <Dong t={t} at={tKho} x={1190} y={570} w={650} text={C.b_loiKhoHieu} dau={MAU_CHU[4]} />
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
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tChu} cx={450} cy={590}>
          <g transform="translate(450 590)">
            <DongHo t={t} at={b} rung={rung} r={240} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tGoi - 0.2} cx={1010} cy={600}>
          <g transform="translate(1010 600)">
            <DienThoai t={t} at={tGoi - 0.2} so={C.b_so115} s={0.95} />
          </g>
        </NhomNay>
      </Svg>
      <TieuChu t={t} at={tChu} x={1280} y={285} i={5} ten={C.b_tenT} />
      <Dong t={t} at={tGoi} x={1280} y={470} w={570} text={C.b_goiCapCuu} dau={MAU_CHU[5]} mau={DO} />
      <Dong t={t} at={tDung} x={1280} y={565} w={570} text={C.b_dungCho} dau={MAU_CHU[5]} />
    </>
  );
};

/* ---------------- c2-8: FAST và BE-FAST, 14,1% ---------------- */
const X8 = (j: number) => 700 + 150 * j; // cột B E F A S T
const Y1 = 335;
const Y2 = 525;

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
  // thời điểm hiện của F A S T ở hàng FAST
  const h1 = [tMat, tTay, tLoi, tLoi + 0.35];
  const pop = (at: number) => 0.55 + 0.45 * hien(t, at, 0.3);
  return (
    <>
      <div style={{position: 'absolute', left: 170, top: Y1 - 62, opacity: hien(t, tAnh, 0.4), fontFamily: FONT, color: NAVY}}>
        <div style={{fontWeight: 900, fontSize: 84, lineHeight: 1.05}}>{C.b_fast}</div>
        <div style={{fontWeight: 700, fontSize: 36, color: '#4a5b6e', marginTop: 4}}>{C.b_oAnh}</div>
      </div>
      <div style={{position: 'absolute', left: 170, top: Y2 - 44, opacity: hien(t, tBeFast, 0.4), fontFamily: FONT, color: NAVY, fontWeight: 900, fontSize: 84, lineHeight: 1.05}}>{C.b_beFast}</div>
      <Svg>
        {[0, 1].map((j) => (
          <circle key={j} cx={X8(j)} cy={Y1} r={54} fill="none" stroke="#cdbf9f" strokeWidth={6} strokeDasharray="3 14" strokeLinecap="round" opacity={0.7 * hien(t, tAnh, 0.4)} />
        ))}
        {[2, 3, 4, 5].map((j, n) => (
          <g key={j} transform={`translate(${X8(j)} ${Y1}) scale(${0.7 + 0.3 * pop(h1[n])}) translate(${-X8(j)} ${-Y1})`} opacity={hien(t, h1[n], 0.3)}>
            <HuyHieuNho x={X8(j)} y={Y1} i={j} />
          </g>
        ))}
        {[2, 3, 4, 5].map((j, n) => (
          <g key={j} opacity={hien(t, tBeFast + 0.1 * n, 0.3)}>
            <HuyHieuNho x={X8(j)} y={Y2} i={j} />
          </g>
        ))}
        {[0, 1].map((j) => {
          const at = j === 0 ? tB : tE;
          return (
            <g key={j} transform={`translate(${X8(j)} ${Y2}) scale(${0.6 + 0.4 * pop(at) + 0.12 * (1 - hien(t, at + 0.5, 0.4)) * hien(t, at, 0.2)}) translate(${-X8(j)} ${-Y2})`} opacity={hien(t, at, 0.3)}>
              <HuyHieuNho x={X8(j)} y={Y2} i={j} vien={CAM} />
            </g>
          );
        })}
      </Svg>
      <Nhan t={t} at={tB} x={X8(0)} y={Y2 - 84} text={C.b_them} nen={CAM} co={30} />
      <Nhan t={t} at={tE} x={X8(1)} y={Y2 - 84} text={C.b_them} nen={CAM} co={30} />
      <Svg>
        <g opacity={hien(t, tNc, 0.5)} transform="translate(330 770)">
          <VongPhanTram phan={0.141 * ve(t, tSo, 1.2)} r={90} rong={34} />
        </g>
      </Svg>
      <div style={{position: 'absolute', left: 500, top: 648, opacity: hien(t, tSo, 0.4), fontFamily: FONT, fontWeight: 900, fontSize: 96, lineHeight: 1.05, color: CAM}}>{C.b_so141}</div>
      <div style={{position: 'absolute', left: 500, top: 772, width: 1250, opacity: hien(t, tBn, 0.4), fontFamily: FONT, fontWeight: 800, fontSize: 36, lineHeight: 1.22, color: NAVY}}>{C.b_khongFast}</div>
      <Nguon t={t} at={tNam} text={C.b_nguonAroor} y={874} />
    </>
  );
};

/* ---------------- c2-9: đau đầu dữ dội ---------------- */
const c29: Bang = ({t, k}) => {
  const tDau = k('đau đầu');
  const tKhong = k('không có');
  const tCap = k('cấp cứu');
  return (
    <>
      <Svg>
        <MatDat x1={110} x2={1000} y={874} />
        <ellipse cx={520} cy={876} rx={170} ry={16} fill="#000" opacity={0.1} />
        <NhomNay t={t} at={tDau - 1.2} cx={520} cy={620}>
          <NguoiDai x={520} y={862} s={1.4} oDau mat="dau">
            <DauDau t={t} at={tDau} />
          </NguoiDai>
        </NhomNay>
        <NhomNay t={t} at={tCap} cx={1130} cy={745}>
          <g transform="translate(1130 745)">
            <DienThoai t={t} at={tCap} so={C.b_so115} s={0.6} />
          </g>
        </NhomNay>
      </Svg>
      <div style={{position: 'absolute', left: 1000, top: 270, width: 830, opacity: hien(t, tDau, 0.5), transform: `translateY(${20 * (1 - hien(t, tDau, 0.5))}px)`, fontFamily: FONT, fontWeight: 900, fontSize: 84, lineHeight: 1.15, color: NAVY}}>{C.b_dauDau}</div>
      <Dong t={t} at={tKhong} x={1000} y={520} w={830} text={C.b_khongLyDo} co={50} dau="#e0623d" />
      <Dong t={t} at={tCap} x={1330} y={700} w={500} text={C.b_diCapCuu} co={56} dau={DO} mau={DO} />
    </>
  );
};

export const BANG_B2: Record<string, Bang> = {'c2-1': c21, 'c2-2': c22, 'c2-3': c23, 'c2-4': c24, 'c2-5': c25, 'c2-6': c26, 'c2-7': c27, 'c2-8': c28, 'c2-9': c29};
