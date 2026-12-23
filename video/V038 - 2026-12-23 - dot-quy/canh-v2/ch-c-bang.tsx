/* Bảng cảnh của khe C (V038): Chương 3 "Thời gian là não" (c3-1…c3-9, nghiêm túc nhưng trấn an) và Chương 4 "Gọi 115 và chờ xe" (c4-1…c4-5).
   Mỗi cảnh một hình ẩn dụ lớn (não và mạch tắc, đồng hồ cát, trang lịch, thanh thời gian, ống thông, điện thoại, xe cấp cứu, người nằm nghỉ…).
   Chữ ở chu-c.ts (số phải có trong NGUON.md); vật vẽ riêng ở vat-c.tsx; não và mạch dùng chung ở vat-nao.tsx. */
import type {ReactNode} from 'react';
import {clamp01} from '../../src/dai/the-gioi';
import {CHU_C as C} from './chu-c';
import {
  BenhVien, DongHo, DongHoCat, DienThoai, GhimBanDo, ManHinhChup, MatNhin, MatTroi, NguoiNamNghieng, NguoiNamNgua, PhuXamNao, SongChuong, TeBaoNao, TrangLich, TrangLiem, XeCapCuu, XeHoi, XeMay,
  HatMauNgang, LungGhe, MatGhe,
} from './vat-c';
import {CucMau, MachNao, MAU_MAU, Nao, NHANH_MACH, diemTrenDuong} from './vat-nao';
import {CAM, Chu, CHU_PHU, DauTich, DO, FONT, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';

const IconTron = ({x, y, r = 76, children, op = 1}: {x: number; y: number; r?: number; children: ReactNode; op?: number}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <circle r={r} fill="#fffaf2" stroke="#e7d6b8" strokeWidth={5} />
    {children}
  </g>
);

/** Dòng chữ giữa khung, hiện dần */
const ChuGiua = ({t, at, y, text, co = 40, mau = CHU_PHU}: {t: number; at: number; y: number; text: string; co?: number; mau?: string}) => {
  const p = hien(t, at, 0.5);
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: co, color: mau, opacity: p}}>{text}</div>;
};

/** Mắt và miệng cười nhẹ cho <Nguoi/> (cùng toạ độ, cùng tỉ lệ) */
const Mat = ({x, y, s}: {x: number; y: number; s: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-10} cy={22} r={3.4} fill={NAVY} />
    <circle cx={10} cy={22} r={3.4} fill={NAVY} />
    <path d="M -9 33 Q 0 40 9 33" stroke={NAVY} strokeWidth={3} strokeLinecap="round" fill="none" />
  </g>
);

/* ---------------- Chương 3 ---------------- */
const c31: Bang = ({t, b, k}) => {
  const tTac = k('bị tắc');
  const tOxy = k('thiếu oxy');
  const tChet = k('chết dần');
  const [cx, cy] = diemTrenDuong(NHANH_MACH[1], 0.7);
  const p = 0.97 * hien(t, tTac + 0.3, 4.2);
  return (
    <>
      <Svg>
        <g transform="translate(720 470) scale(1.35)">
          <Nao xam={0.85 * hien(t, tTac + 0.6, 3.4)} />
          <TeBaoNao id="tb-c31" p={p} vung={{x0: 70, x1: 205, y0: -135, y1: 75}} op={hien(t, b + 0.1, 0.6)} />
          <MachNao t={t} tac={t > tTac ? 1 : -1} diemTac={0.7} />
          <g transform={`translate(${cx} ${cy})`}>
            <CucMau s={0.95} p={hien(t, tTac, 0.7)} />
          </g>
        </g>
      </Svg>
      <Nhan t={t} at={tTac} x={1420} y={330} text={C.c_tacMach} nen={DO} co={46} />
      <Nhan t={t} at={tOxy} x={1420} y={500} text={C.c_thieuOxy} nen={NAVY} co={46} />
      <Nhan t={t} at={tChet - 0.2} x={1420} y={670} text={C.c_tbYeu} nen="#7a6f62" co={42} />
    </>
  );
};

const c32: Bang = ({t, b, k}) => {
  const tMoi = k('mỗi');
  const t19 = k('1,9');
  const p = 0.97 * ve(t, b + 0.4, 9.6);
  const v = 1.9 * hien(t, tMoi + 0.3, 1.5);
  const so = hien(t, tMoi + 0.3, 0.4);
  const nayBeat = nay(t, t19, 0.6);
  return (
    <>
      <Svg>
        <g transform="translate(470 500)">
          <Nao s={0.95} />
          <TeBaoNao id="tb-c32" s={0.95} p={p} />
        </g>
        <NhomNay t={t} at={b + 0.2} cx={900} cy={520}>
          <g transform="translate(900 520)">
            <DongHoCat s={1.25} p={ve(t, b + 0.3, 9.8)} />
          </g>
        </NhomNay>
      </Svg>
      <div style={{position: 'absolute', left: 1090, top: 330, width: 740, textAlign: 'center', fontFamily: FONT, opacity: so, transform: `scale(${0.9 + 0.1 * nayBeat})`, transformOrigin: '50% 50%'}}>
        <div style={{fontSize: 220, fontWeight: 900, color: CAM, lineHeight: 1}}>
          {v.toFixed(1).replace('.', ',')}
          <span style={{fontSize: 84}}> {C.c_trieu}</span>
        </div>
        <div style={{fontSize: 46, fontWeight: 800, color: NAVY, marginTop: 14}}>{C.c_tbMoiPhut}</div>
      </div>
      <Nguon t={t} at={k('Saver')} text={C.c_nguonSaver} y={850} />
    </>
  );
};

const c33: Bang = ({t, b, k}) => {
  const t36 = k('3,6');
  const tGio = k('mỗi giờ');
  const goc = 360 * ve(t, tGio - 0.3, 2.2);
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={560} cy={470}>
          <g transform="translate(560 470)">
            <Nao s={1.0} />
            <PhuXamNao s={1.0} p={hien(t, k('già'), 3.2)} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={k('già')} cx={1050} cy={400}>
          <g transform="translate(1050 400)">
            <DongHo r={120} goc={goc} />
          </g>
        </NhomNay>
        <MuiTen t={t} at={t36 - 0.2} x1={1200} y1={410} x2={1370} y2={420} mau={CAM} />
        <g transform="translate(1500 430)" opacity={hien(t, t36 - 0.2, 0.4)}>
          {[4, 3, 2, 1, 0].map((j) => {
            const u = j < 4 ? clamp01((t - (t36 + 0.45 * j)) / 0.4) : 0;
            return (
              <g key={j} transform={`translate(${8 * j} ${8 * j}) translate(0 -120) scale(1 ${Math.max(0.001, 1 - u)}) translate(0 120)`} opacity={1 - u}>
                <TrangLich />
              </g>
            );
          })}
        </g>
      </Svg>
      <div style={{position: 'absolute', left: 880, width: 800, top: 625, textAlign: 'center', fontFamily: FONT, opacity: hien(t, t36, 0.4)}}>
        <span style={{fontSize: 130, fontWeight: 900, color: CAM}}>{C.c_so36}</span>
        <span style={{fontSize: 58, fontWeight: 800, color: NAVY}}> {C.c_namMoiGio}</span>
      </div>
      <Nhan t={t} at={k('Đây')} x={960} y={850} text={C.c_dienHinh} nen={NAVY} co={36} />
    </>
  );
};

const c34: Bang = ({t, b, k}) => {
  const tTg = k('thời gian');
  const tNhan = k('nhận ra');
  const tGoi = k('gọi');
  const tDen = k('đến');
  const pts: [number, number][] = Array.from({length: 41}, (_, i) => [680 + (i / 40) * 380, 530 + 26 * Math.sin(i * 0.5)]);
  const dd = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  const noi = ve(t, tTg + 0.7, 1.2);
  return (
    <>
      <TieuDe t={t} at={tTg} text={C.c_thoiGianLaNao} y={250} co={70} />
      <ChuGiua t={t} at={k('không phải')} y={290} text={C.c_khongDoa} co={40} mau={XANH_LA} />
      <Svg>
        <NhomNay t={t} at={tTg + 0.2} cx={560} cy={530}>
          <g transform="translate(560 530)">
            <DongHo r={110} goc={360 * ve(t, tTg + 0.3, 8)} />
          </g>
        </NhomNay>
        <path d={dd} fill="none" stroke="#f0a59b" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - noi)} />
        {noi > 0.98 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const [x, y] = diemTrenDuong(pts, (((t * 0.25 + i / 6) % 1) + 1) % 1);
            return <circle key={i} cx={x} cy={y} r={8} fill={MAU_MAU} />;
          })}
        <NhomNay t={t} at={tTg + 0.4} cx={1240} cy={530}>
          <g transform="translate(1240 530)">
            <Nao s={0.78} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tNhan} cx={380} cy={760}>
          <IconTron x={380} y={760}>
            <MatNhin s={0.85} />
          </IconTron>
        </NhomNay>
        <NhomNay t={t} at={tGoi} cx={960} cy={760}>
          <IconTron x={960} y={760}>
            <DienThoai s={0.24} />
          </IconTron>
        </NhomNay>
        <NhomNay t={t} at={tDen} cx={1540} cy={760}>
          <IconTron x={1540} y={760}>
            <g transform="translate(0 46)">
              <BenhVien s={0.25} />
            </g>
          </IconTron>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tNhan} x={380} y={872} text={C.c_nhanRa} nen={NAVY} co={36} />
      <Nhan t={t} at={tGoi} x={960} y={872} text={C.c_goi115} nen={CAM} co={36} />
      <Nhan t={t} at={tDen} x={1540} y={872} text={C.c_denDung} nen={XANH_LA} co={36} />
    </>
  );
};

/* trục thời gian dùng chung c3-5…c3-7: 0 → 24 giờ, 57,5 px mỗi giờ (tỉ lệ thật, 4,5 giờ ở X45) */
const X0 = 240;
const X45 = X0 + 4.5 * 57.5;
const X24 = X0 + 24 * 57.5;
const YB = 620;

const Truc = ({t, at, d45 = 1, d24 = 0}: {t: number; at: number; d45?: number; d24?: number}) => (
  <g>
    <rect x={X0} y={YB - 28} width={X24 - X0} height={56} rx={28} fill="#ecd9bd" opacity={hien(t, at, 0.5)} />
    {d24 > 0 && <rect x={X45 - 28} y={YB - 28} width={28 + (X24 - X45) * d24} height={56} rx={28} fill={XANH_LA} />}
    {d45 > 0 && <rect x={X0} y={YB - 28} width={Math.max(0, (X45 - X0) * d45)} height={56} rx={28} fill={CAM} />}
    <line x1={X0} y1={YB - 64} x2={X0} y2={YB + 64} stroke={NAVY} strokeWidth={6} strokeLinecap="round" opacity={hien(t, at + 0.2, 0.4)} />
  </g>
);

const c35: Bang = ({t, b, k}) => {
  const tKhoang = k('khoảng');
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_nhieuCach} y={262} co={46} />
      <Svg>
        <NhomNay t={t} at={b + 0.3} cx={960} cy={480}>
          <g transform="translate(960 462)">
            <DongHo r={105} goc={360 * ve(t, b + 0.4, 5.4)} />
          </g>
        </NhomNay>
        <Truc t={t} at={b + 0.4} d45={hien(t, tKhoang, 1.8)} />
        <MuiTen t={t} at={k('tính từ')} x1={1650} y1={YB} x2={1800} y2={YB} mau={NAVY} />
      </Svg>
      <Nhan t={t} at={b + 0.6} x={X0} y={YB + 106} text={C.c_khoiPhat} nen={NAVY} co={34} />
      <ChuGiua t={t} at={k('tính từ')} y={YB + 160} text={C.c_tinhTu} co={40} />
    </>
  );
};

const c36: Bang = ({t, b, k}) => {
  const tTan = k('tan');
  const tV = k('trong vòng');
  const tMo = k('một số');
  const tan = hien(t, tTan, 1.8);
  const pClot = hien(t, b + 0.3, 0.5) * (1 - tan);
  return (
    <>
      <Svg>
        <line x1={200} y1={360} x2={760} y2={360} stroke="#f0a59b" strokeWidth={56} strokeLinecap="round" opacity={hien(t, b + 0.2, 0.5)} />
        <line x1={200} y1={360} x2={760} y2={360} stroke="#f7c9c1" strokeWidth={34} strokeLinecap="round" opacity={hien(t, b + 0.2, 0.5)} />
        <g transform="translate(480 360)">
          <CucMau s={1.25} p={pClot} />
        </g>
        <HatMauNgang t={t} x0={230} x1={730} y={360} so={5} op={hien(t, tTan + 1.4, 0.6)} />
        <Truc t={t} at={b + 0.2} d45={hien(t, tV, 1.6)} />
        <g opacity={hien(t, tMo, 0.5)}>
          <rect x={X45 + 6} y={YB - 28} width={460} height={56} rx={28} fill="none" stroke={CAM} strokeWidth={5} strokeDasharray="14 12" />
        </g>
        <g transform="translate(1250 410)" opacity={hien(t, k('nhờ hình'), 0.5)}>
          <ManHinhChup s={0.55} quet={(t * 0.35) % 1} />
        </g>
      </Svg>
      <Nhan t={t} at={k('thuốc')} x={480} y={475} text={C.c_thuoc} nen={NAVY} co={38} />
      <Nhan t={t} at={b + 0.5} x={X0} y={YB + 106} text={C.c_khoiPhat} nen="#6f86a8" co={32} />
      <Nhan t={t} at={k('4,5')} x={X45} y={YB + 106} text={C.c_moc45} nen={CAM} co={44} />
      <The t={t} at={tMo} x={650} y={YB + 116} w={1000} h={96} nen="#fffaf2" vien={CAM}>
        <Chu text={C.c_moMuc} co={36} />
      </The>
      <Nguon t={t} at={k('hướng dẫn')} text={C.c_nguonAha} y={868} />
    </>
  );
};

const c37: Bang = ({t, b, k}) => {
  const tAd = k('lấy');
  const tKeo = k('Cũng');
  const VX0 = 640;
  const VX1 = 1560;
  const VY = 350;
  const tipTruoc = 560 + (1130 - 560) * ve(t, tAd, 1.8);
  const tip = t < tKeo ? tipTruoc : 1130 - (1130 - 420) * ve(t, tKeo, 2.2);
  const keo = t >= tKeo;
  const clotX = keo ? tip + 52 : 1180;
  const clotP = keo ? 1 - hien(t, tKeo + 1.6, 0.5) : hien(t, b + 0.2, 0.5);
  const thong = hien(t, b + 0.6, 0.4);
  return (
    <>
      <Svg>
        <line x1={VX0} y1={VY} x2={VX1} y2={VY} stroke="#f0a59b" strokeWidth={70} strokeLinecap="round" opacity={hien(t, b + 0.1, 0.5)} />
        <line x1={VX0} y1={VY} x2={VX1} y2={VY} stroke="#f7c9c1" strokeWidth={46} strokeLinecap="round" opacity={hien(t, b + 0.1, 0.5)} />
        <HatMauNgang t={t} x0={VX0 + 20} x1={VX1 - 20} y={VY} so={6} op={keo ? hien(t, tKeo + 1.8, 0.6) : 0} />
        <g transform={`translate(${clotX} ${VY})`}>
          <CucMau s={1.1} p={clotP} />
        </g>
        <g opacity={thong}>
          <line x1={300} y1={VY} x2={tip} y2={VY} stroke={NAVY} strokeWidth={11} strokeLinecap="round" />
          <circle cx={tip} cy={VY} r={13} fill="#fffaf2" stroke={NAVY} strokeWidth={6} />
        </g>
        <Truc t={t} at={b + 0.1} d45={1} d24={hien(t, k('khuyến'), 1.7)} />
      </Svg>
      <Nhan t={t} at={k('ống')} x={1060} y={468} text={C.c_ongThong} nen={NAVY} co={40} />
      <Nhan t={t} at={b + 0.2} x={X0} y={YB + 106} text={C.c_khoiPhat} nen="#6f86a8" co={32} />
      <Nhan t={t} at={b + 0.2} x={X45} y={YB + 106} text={C.c_moc45} nen={CAM} co={40} />
      <Nhan t={t} at={k('24')} x={X24} y={YB + 106} text={C.c_moc24} nen={XANH_LA} co={44} />
      <Nhan t={t} at={k('chọn lọc')} x={1060} y={YB + 190} text={C.c_chonLoc} nen={XANH_LA} co={38} />
      <Nguon t={t} at={k('hướng dẫn')} text={C.c_nguonAha} y={868} />
    </>
  );
};

const c38: Bang = ({t, b, k}) => {
  const tBs = k('bác sĩ');
  const tChup = k('chụp');
  const tSom = k('đến sớm');
  const tNhieu = k('nhiều');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.2} cx={560} cy={440}>
          <g transform="translate(560 440)">
            <ManHinhChup s={1.1} quet={hien(t, tChup, 0.1) > 0 ? ((t - tChup) * 0.4) % 1 : 0.5} />
          </g>
        </NhomNay>
        {Array.from({length: 6}, (_, i) => {
          const col = i % 3;
          const hang = Math.floor(i / 3);
          const x = 1020 + col * 240;
          const y = 440 + hang * 190;
          const sang = hien(t, tNhieu + 0.3 * i, 0.4);
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect width={210} height={150} rx={26} fill={sang > 0.5 ? '#f3faf2' : 'none'} stroke={sang > 0.5 ? '#bfe0c4' : '#cdbf9f'} strokeWidth={5} strokeDasharray={sang > 0.5 ? undefined : '12 10'} opacity={hien(t, tSom, 0.5)} />
              <g opacity={sang}>
                <DauTich x={105} y={58} r={34} />
                <rect x={50} y={110} width={110} height={12} rx={6} fill="#bfe0c4" />
              </g>
            </g>
          );
        })}
      </Svg>
      <The t={t} at={tBs} x={240} y={655} w={640} h={150} nen="#fffaf2">
        <Chu text={C.c_bsQuyet} co={38} />
      </The>
      <Nhan t={t} at={tSom} x={1260} y={345} text={C.c_denSom} nen={XANH_LA} co={44} />
    </>
  );
};

const c39: Bang = ({t, b, k}) => {
  const tGhi = k('ghi lại');
  const tNeu = k('Nếu');
  const tDay = k('dậy');
  const sun = hien(t, tDay, 2.2);
  const trang = hien(t, tNeu, 0.6) * an(t, tDay, 0.8);
  return (
    <>
      <Svg>
        <defs>
          <clipPath id="troi-c39">
            <rect x={1400} y={300} width={420} height={340} />
          </clipPath>
        </defs>
        <NhomNay t={t} at={tGhi} cx={480} cy={470}>
          <g transform="translate(480 470)">
            <DongHo r={150} goc={200} />
          </g>
        </NhomNay>
        {hien(t, tGhi + 0.7, 0.3) > 0.5 && <DauTich x={610} y={345} r={42} />}
        <NhomNay t={t} at={tNeu} cx={1180} cy={620}>
          <g transform="translate(1180 620)">
            <NguoiNamNgua s={0.75} />
          </g>
        </NhomNay>
        <g opacity={trang}>
          <g transform="translate(1060 380)">
            <TrangLiem s={1.3} />
          </g>
          {[[1190, 330, 7], [1250, 400, 5], [1130, 300, 5]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#f2dc86" />
          ))}
        </g>
        <g clipPath="url(#troi-c39)">
          <g transform={`translate(1610 ${700 - 110 * sun})`} opacity={sun}>
            <MatTroi s={1.1} />
          </g>
        </g>
        <line x1={1440} y1={640} x2={1820} y2={640} stroke="#b9a37c" strokeWidth={8} strokeLinecap="round" opacity={sun} />
        <MuiTen t={t} at={k('tính từ')} x1={1540} y1={470} x2={1260} y2={480} cong={-90} mau={CAM} />
      </Svg>
      <The t={t} at={tGhi} x={160} y={690} w={640} h={150} nen="#fffaf2">
        <Chu text={C.c_ghiGio} co={38} />
      </The>
      <Nhan t={t} at={k('tính từ')} x={1360} y={800} text={C.c_nguDay} nen={NAVY} co={36} />
    </>
  );
};

/* ---------------- Chương 4 ---------------- */
const c41: Bang = ({t, b, k}) => {
  const tGoi = k('gọi');
  const tDung = k('Đừng');
  const rung = Math.pow(Math.max(0, Math.sin(t * 2.6)), 2) * 2.2 * Math.sin(t * 24);
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.2} cx={640} cy={540}>
          <g transform="translate(640 540)">
            <DienThoai s={1} xoay={rung} />
            <SongChuong t={t} x={150} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tDung} cx={1360} cy={720}>
          <g transform="translate(1360 700)">
            <DongHo r={70} goc={t * 40} />
          </g>
          <DauTich x={1440} y={640} r={32} dung={false} />
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tGoi} x={1360} y={360} text={C.c_goiNgay} nen={CAM} co={76} />
      <Nhan t={t} at={tDung} x={1360} y={520} text={C.c_dungCho} nen={NAVY} co={42} />
    </>
  );
};

const c42: Bang = ({t, b, k}) => {
  const tMay = k('xe máy');
  const tNha = k('xe nhà');
  const tCc = k('xe cấp');
  const tDi = k('đưa thẳng');
  const vao = ve(t, tCc, 1.2);
  const ax = t < tDi ? -260 + 820 * vao : 560 + 680 * ve(t, tDi, 2.6);
  const GY = 690;
  return (
    <>
      <Svg>
        <rect x={100} y={650} width={1380} height={60} rx={12} fill="#d9cdb6" />
        <line x1={120} y1={680} x2={1460} y2={680} stroke="#fffaf2" strokeWidth={6} strokeDasharray="40 30" />
        <NhomNay t={t} at={tMay} cx={400} cy={350}>
          <g transform="translate(400 420)">
            <XeMay s={0.95} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tNha} cx={800} cy={350}>
          <g transform="translate(800 420)">
            <XeHoi s={0.95} />
          </g>
        </NhomNay>
        {hien(t, tMay + 0.5, 0.3) > 0.5 && <DauTich x={510} y={300} r={42} dung={false} />}
        {hien(t, tNha + 0.5, 0.3) > 0.5 && <DauTich x={910} y={300} r={42} dung={false} />}
        {hien(t, tCc, 0.3) > 0 && (
          <g transform={`translate(${ax} ${GY})`}>
            <XeCapCuu s={1.25} den={Math.sin(t * 3) > 0 ? 1 : 0} />
          </g>
        )}
        {hien(t, tCc + 1.2, 0.3) > 0.5 && <DauTich x={ax + 190} y={540} r={38} />}
        <NhomNay t={t} at={tDi} cx={1650} cy={560}>
          <g transform="translate(1650 706)">
            <BenhVien s={0.8} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tMay + 0.3} x={600} y={476} text={C.c_xeNha} nen="#7a6f62" co={36} />
      <Nhan t={t} at={tCc + 0.6} x={ax} y={762} text={C.c_xeCapCuu} nen={XANH_LA} co={36} />
      <Nhan t={t} at={k('nơi')} x={1650} y={352} text={C.c_noiDieuTri} nen={CAM} co={34} />
      <ChuGiua t={t} at={tDi} y={822} text={C.c_thang} co={40} mau={NAVY} />
    </>
  );
};

const c43: Bang = ({t, b, k}) => {
  const hang = [
    {at: k('nghi'), text: C.c_h1, icon: <Nao s={0.2} />},
    {at: k('thấy'), text: C.c_h2, icon: <MatNhin s={0.62} />},
    {at: k('bắt đầu'), text: C.c_h3, icon: <DongHo r={38} goc={120} />},
    {at: k('địa chỉ'), text: C.c_h4, icon: <GhimBanDo s={0.85} />},
  ];
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.2} cx={380} cy={540}>
          <g transform="translate(380 540)">
            <DienThoai s={0.85} />
            <SongChuong t={t} x={128} />
          </g>
        </NhomNay>
      </Svg>
      {hang.map((h, i) => (
        <The key={i} t={t} at={h.at} x={680} y={250 + i * 140} w={1080} h={120} nen="#fffaf2">
          <div style={{display: 'flex', alignItems: 'center', gap: 32}}>
            <svg width={90} height={90} viewBox="-45 -45 90 90" style={{overflow: 'visible'}}>
              {h.icon}
            </svg>
            <Chu text={h.text} co={46} />
          </div>
        </The>
      ))}
    </>
  );
};

const c44: Bang = ({t, b, k}) => {
  const tGhi = k('ghi lại');
  const tNam = k('nằm nghỉ');
  const tNoi = k('nới');
  const tBuon = k('buồn nôn');
  const tNg = k('nằm nghiêng');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tGhi} cx={740} cy={330}>
          <g transform="translate(740 330)">
            <DongHo r={86} goc={150} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tNam} cx={520} cy={650}>
          <g transform="translate(520 650)">
            <NguoiNamNgua s={0.92} />
          </g>
        </NhomNay>
        <MuiTen t={t} at={tBuon} x1={860} y1={610} x2={1110} y2={610} cong={-70} mau={CAM} />
        <NhomNay t={t} at={tNg - 0.3} cx={1420} cy={650}>
          <g transform="translate(1420 650)">
            <NguoiNamNghieng s={0.92} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tGhi + 0.2} x={1120} y={330} text={C.c_ghiKhoiPhat} nen={NAVY} co={42} />
      <Nhan t={t} at={tNam} x={520} y={790} text={C.c_namNghi} nen={XANH_LA} co={38} />
      <Nhan t={t} at={tNoi} x={520} y={866} text={C.c_noiLong} nen={NAVY} co={36} />
      <Nhan t={t} at={tBuon} x={1420} y={790} text={C.c_namNghieng} nen={CAM} co={38} />
    </>
  );
};

const c45: Bang = ({t, b, k}) => {
  const tNoi = k('nói chuyện');
  const di = ve(t, b + 1, 8.4);
  const axe = 1850 - 520 * di;
  const cham = [0, 1, 2].map((i) => hien(t, tNoi + 0.25 * i, 0.3) * (1 - an(t, tNoi + 0.25 * i + 2.4, 0.3)));
  return (
    <>
      <Svg>
        <defs>
          <clipPath id="cua-so-c45">
            <rect x={1190} y={270} width={560} height={360} rx={16} />
          </clipPath>
        </defs>
        <rect x={1170} y={250} width={600} height={400} rx={30} fill="#cfe6f5" stroke="#c39b6c" strokeWidth={14} opacity={hien(t, b + 0.4, 0.6)} />
        <g clipPath="url(#cua-so-c45)" opacity={hien(t, b + 0.4, 0.6)}>
          <rect x={1190} y={540} width={560} height={100} fill="#d9cdb6" />
          <line x1={1190} y1={590} x2={1750} y2={590} stroke="#fffaf2" strokeWidth={6} strokeDasharray="36 26" />
          <g transform={`translate(${axe} 600)`}>
            <XeCapCuu s={0.6} den={Math.sin(t * 3) > 0 ? 1 : 0} />
          </g>
        </g>
        <g transform="translate(700 480)">
          <LungGhe />
        </g>
        <NhomNay t={t} at={b + 0.2} cx={620} cy={500}>
          <Nguoi x={620} y={400} s={1.7} mau="#8fb3d9" />
          <Mat x={620} y={400} s={1.7} />
        </NhomNay>
        <NhomNay t={t} at={b + 0.5} cx={860} cy={500}>
          <Nguoi x={860} y={400} s={1.7} mau="#e9a07a" />
          <Mat x={860} y={400} s={1.7} />
          <path d="M 806 548 C 776 556 750 556 704 548" stroke="#e9a07a" strokeWidth={26} strokeLinecap="round" fill="none" />
          <circle cx={698} cy={548} r={15} fill="#f2c9a0" />
        </NhomNay>
        <g transform="translate(700 580)">
          <MatGhe />
        </g>
        <g opacity={hien(t, tNoi, 0.4)}>
          <rect x={960} y={290} width={160} height={80} rx={34} fill="#fffaf2" stroke="#e7d6b8" strokeWidth={5} />
          {cham.map((o, i) => (
            <circle key={i} cx={1000 + i * 40} cy={330} r={9} fill={CAM} opacity={o} />
          ))}
        </g>
      </Svg>
      <Nhan t={t} at={b + 0.8} x={700} y={830} text={C.c_oCanh} nen={XANH_LA} co={40} />
    </>
  );
};

export const BANG_C3: Record<string, Bang> = {'c3-1': c31, 'c3-2': c32, 'c3-3': c33, 'c3-4': c34, 'c3-5': c35, 'c3-6': c36, 'c3-7': c37, 'c3-8': c38, 'c3-9': c39};
export const BANG_C4: Record<string, Bang> = {'c4-1': c41, 'c4-2': c42, 'c4-3': c43, 'c4-4': c44, 'c4-5': c45};

