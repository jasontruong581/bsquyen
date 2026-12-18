/* Bảng cảnh của khe D: Chương 5 "Tầm soát" (thước tuổi, FIT, nội soi, các cách khác) và Chương 6 "Nội soi đại tràng" (các bước, ống soi chạy trong ruột già). */
import type {ReactNode} from 'react';
import {CHU_D as C} from './chu-d';
import {BacSi, ChaiThuoc, ChuoiADN, DiaRau, LoMau, Ly, MayCatLop, NgoiNha, NguoiNgu, OngNoiSoi, Polyp, RuotGia, ThanhRuot, ThuocTuoi, ToLich, VongDay} from './vat-dtt';
import {CAM, Chu, CHU_PHU, DO, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, type Bang} from './ve-chung';

/** Hình SVG nhỏ đặt trong thẻ */
const Hinh = ({children, w = 260, h = 240}: {children: ReactNode; w?: number; h?: number}) => (
  <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} style={{overflow: 'visible'}}>
    {children}
  </svg>
);

/* ---------------- Chương 5 ---------------- */
const c51: Bang = ({t, b, k}) => {
  const tTim = k('tìm ra');
  const that = hien(t, tTim + 0.8, 0.8);
  const roi = hien(t, tTim + 1.8, 0.8);
  return (
    <>
      <The t={t} at={b + 0.1} x={360} y={180} w={1200} h={130}>
        <Chu text={C.d_dinhNghia} co={46} />
      </The>
      <Svg op={hien(t, tTim - 0.4)}>
        <ThanhRuot t={t} y0={760} />
        <g transform={`translate(1100 ${766 - 110 * roi})`}>
          <Polyp s={3} kieu="tuyen" />
        </g>
        <g transform={`translate(1100 ${734 - 110 * roi})`}>
          <VongDay t={t} that={that} dien={that * (1 - roi)} />
        </g>
      </Svg>
      <Nhan t={t} at={tTim} x={960} y={420} text={C.d_timCat} nen={XANH_LA} co={40} />
    </>
  );
};

const c52: Bang = ({t, b, k}) => {
  const t45 = k('45');
  const t76 = k('76');
  return (
    <>
      <Svg>
        <ThuocTuoi
          y={470}
          dai={[
            {tu: 45, den: 75, mau: XANH_LA, op: hien(t, t45, 1)},
            {tu: 76, den: 85, mau: '#e3b35a', op: hien(t, t76, 0.8)},
          ]}
          vach={[
            {tuoi: 45, text: C.d_tuoi45, op: hien(t, t45)},
            {tuoi: 75, text: C.d_tuoi75, op: hien(t, k('75'))},
            {tuoi: 85, text: C.d_tuoi85, op: hien(t, k('85'))},
          ]}
        />
      </Svg>
      <Nhan t={t} at={t45 + 0.6} x={260 + (1400 * 60) / 90} y={360} text={C.d_nenTamSoat} nen={XANH_LA} co={40} />
      <The t={t} at={t76 + 0.3} x={980} y={660} w={800} h={120} nen="#fbf0da" vien="#e3c98a">
        <Chu text={`${C.d_tuoi76}–${C.d_tuoi85}: ${C.d_tuyNguoi}`} co={36} mau="#8a5a1b" />
      </The>
      <Nguon t={t} at={b + 0.6} text={C.d_nguonUsp} y={220} />
    </>
  );
};

const c53: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={k('người thân')} cx={520} cy={500}>
        <Nguoi x={430} y={360} s={1.8} mau="#8fb3d9" />
        <Nguoi x={620} y={400} s={1.5} mau="#f3b07a" />
      </NhomNay>
      <NhomNay t={t} at={k('bác sĩ')} cx={1400} cy={520}>
        <g transform="translate(1400 480)"><BacSi s={1.4} /></g>
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.1} x={360} y={170} w={1200} h={130} nen="#fff3e6" vien="#f1c9a0">
      <Chu text={C.d_nguyCoCao} co={46} mau={CAM} />
    </The>
    <Nhan t={t} at={k('người thân') + 0.2} x={530} y={720} text={C.d_nguoiThan} nen={NAVY} co={34} />
    <Nhan t={t} at={k('bác sĩ') + 0.2} x={1400} y={720} text={C.d_tuVan} nen={XANH_LA} co={36} />
  </>
);

const c54: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.2} cx={520} cy={520}>
        <g transform="translate(520 520) scale(1.6)"><LoMau /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('FIT')} x={520} y={290} text={C.d_fit} nen={CAM} co={56} />
    <The t={t} at={b + 0.3} x={880} y={220} w={860} h={120}>
      <Chu text={C.d_fitTen} co={44} />
    </The>
    <The t={t} at={k('tại nhà')} x={880} y={380} w={410} h={360} tam="tren" nen="#fffaf2">
      <Hinh h={200}>
        <NgoiNha s={0.9} />
      </Hinh>
      <Chu text={C.d_taiNha} co={36} mt={12} />
    </The>
    <The t={t} at={k('mỗi năm')} x={1330} y={380} w={410} h={360} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.d_moiNam} co={44} mau={XANH_LA} />
    </The>
  </>
);

const c55: Bang = ({t, b, k}) => {
  const tNS = k('nội soi');
  return (
    <>
      <The t={t} at={b + 0.1} x={200} y={230} w={440} h={300} tam="tren" xoay={-2}>
        <Hinh w={200} h={160}>
          <g transform="scale(0.7)"><LoMau /></g>
        </Hinh>
        <div style={{marginTop: 12, padding: '6px 24px', border: `5px solid ${CAM}`, borderRadius: 14, color: CAM, fontWeight: 900, fontSize: 44, transform: 'rotate(-5deg)'}}>{C.d_duongTinh}</div>
      </The>
      <Svg>
        <MuiTen t={t} at={tNS - 0.3} x1={670} y1={380} x2={830} y2={380} />
        <NhomNay t={t} at={tNS} cx={1050} cy={400}>
          <g transform="translate(1040 420) scale(0.85)"><OngNoiSoi /></g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tNS + 0.2} x={1400} y={250} text={C.d_hoanTat} nen={NAVY} co={30} />
      <The t={t} at={k('chưa có nghĩa')} x={360} y={600} w={1200} h={110}>
        <Chu text={C.d_chuaNghia} co={42} />
      </The>
      <Nhan t={t} at={k('đừng bỏ qua')} x={960} y={800} text={C.d_dungBoQua} nen={CAM} co={40} />
    </>
  );
};

const c56: Bang = ({t, b, k}) => {
  const tBT = k('bình thường');
  const soi = hien(t, b + 0.2, 2.4);
  return (
    <>
      <Svg op={1 - 0.6 * hien(t, tBT, 0.6)}>
        <g transform="translate(620 470) scale(0.7)">
          <RuotGia t={t} soi={soi * 0.75} polyp={[{u: 0.55, p: 1 - hien(t, b + 2.4, 0.5)}]} />
        </g>
      </Svg>
      <Nhan t={t} at={k('cắt')} x={620} y={160} text={C.d_vuaTimVuaCat} nen={XANH_LA} co={38} />
      <The t={t} at={tBT} x={1000} y={250} w={820} h={130}>
        <Chu text={C.d_binhThuong} co={38} />
      </The>
      <Svg>
        <NhomNay t={t} at={k('10')} cx={1400} cy={600}>
          <g transform="translate(1400 600) scale(1.1)"><ToLich so={C.d_so10} nhan={C.d_nam} /></g>
        </NhomNay>
      </Svg>
    </>
  );
};

const c57: Bang = ({t, b, k}) => {
  const tTN = k('cách tốt nhất');
  const lui = hien(t, tTN - 0.2, 0.6);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.5 * lui}}>
        <The t={t} at={k('ADN')} x={300} y={180} w={600} h={500} tam="tren">
          <Hinh h={220}>
            <ChuoiADN s={0.9} t={t} />
          </Hinh>
          <Chu text={C.d_adn} co={40} mt={8} />
          <Chu text={`${C.d_so3} ${C.d_nam}`} co={58} mau={CAM} mt={8} />
        </The>
        <The t={t} at={k('chụp')} x={1020} y={180} w={600} h={500} tam="tren">
          <Hinh h={220}>
            <MayCatLop s={0.85} />
          </Hinh>
          <Chu text={C.d_ctDaiTrang} co={40} mt={8} />
          <Chu text={`${C.d_so5} ${C.d_nam}`} co={58} mau={CAM} mt={8} />
        </The>
      </div>
      <The t={t} at={tTN} x={310} y={720} w={1300} h={120} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.d_totNhat} co={40} mau={XANH_LA} />
      </The>
      <Nguon t={t} at={b + 0.8} text={C.d_nguonCdc} y={130} an={tTN - 0.2} />
    </>
  );
};

/* ---------------- Chương 6 ---------------- */
const BUOC = [C.d_buoc1, C.d_buoc2, C.d_buoc3];
/** Dải ba bước ở trên, `sang` là bước đang nói */
const DaiBuoc = ({t, sang, at}: {t: number; sang: number; at: number}) => (
  <>
    {BUOC.map((x, i) => (
      <Nhan key={x} t={t} at={at + i * 0.15} x={560 + i * 400} y={190} text={x} nen={i === sang ? NAVY : '#c7cfd8'} mau={i === sang ? '#fbf1e1' : NAVY} co={34} />
    ))}
  </>
);

const c61: Bang = ({t, b}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.d_botLo} y={460} co={72} />
    <DaiBuoc t={t} sang={-1} at={b + 0.8} />
  </>
);

const c62: Bang = ({t, b, k}) => {
  const o = [
    {x: 250, at: k('ít chất xơ'), text: C.d_itXo, ve: <DiaRau s={0.9} />},
    {x: 790, at: k('ngày cuối'), text: C.d_longTrong, ve: <Ly s={0.95} mau="#e9f6fc" />},
    {x: 1330, at: k('thuốc làm sạch'), text: C.d_lamSach, ve: <ChaiThuoc s={0.85} />},
  ];
  return (
    <>
      <DaiBuoc t={t} sang={0} at={b - 1} />
      {o.map((m, i) => (
        <The key={i} t={t} at={m.at} x={m.x} y={280} w={440} h={480} tam="tren">
          <Hinh>{m.ve}</Hinh>
          <Chu text={m.text} co={36} mt={24} />
        </The>
      ))}
    </>
  );
};

const c63: Bang = ({t, b, k}) => (
  <>
    <DaiBuoc t={t} sang={1} at={b - 1} />
    <Svg>
      <NhomNay t={t} at={b + 0.2} cx={620} cy={520}>
        <g transform="translate(620 540) scale(1.4)"><NguoiNgu t={t} /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('gây mê')} x={1400} y={420} text={C.d_gayMe} nen={NAVY} co={38} />
    <The t={t} at={k('không thấy đau')} x={1060} y={540} w={680} h={130} nen="#eef6ea" vien="#bcd9b4">
      <Chu text={C.d_khongDau} co={44} mau={XANH_LA} />
    </The>
  </>
);

const c64: Bang = ({t, b, k}) => {
  const tVao = k('đưa ống soi');
  const tRa = k('rút ra');
  const tCat = k('cắt luôn');
  const vao = hien(t, tVao, Math.max(1, tRa - tVao - 0.3));
  const ra = hien(t, tRa, 2.5);
  const soi = Math.max(0, 0.98 * vao - 0.98 * ra);
  return (
    <>
      <DaiBuoc t={t} sang={1} at={b - 1} />
      <Svg>
        <g transform="translate(620 500) scale(0.72)">
          <RuotGia t={t} soi={soi} polyp={[{u: 0.4, p: 1 - hien(t, tCat, 0.5)}]} />
        </g>
      </Svg>
      <Nhan t={t} at={tVao + 0.3} x={1400} y={330} text={C.d_vao15} nen={NAVY} co={40} />
      <Nhan t={t} at={tRa} x={1400} y={440} text={C.d_ra15} nen={NAVY} co={40} />
      <The t={t} at={tCat} x={1080} y={540} w={640} h={140} nen="#eef6ea" vien="#bcd9b4">
        <Chu text={C.d_guiXn} co={38} mau={XANH_LA} />
      </The>
      <Nguon t={t} at={tVao + 0.6} text={C.d_nguonCC} y={870} />
    </>
  );
};

const c65: Bang = ({t, b, k}) => (
  <>
    <DaiBuoc t={t} sang={1} at={b - 1} />
    <The t={t} at={k('hiếm')} x={260} y={280} w={1400} h={150}>
      <Chu text={C.d_hiem} co={44} />
    </The>
    <Svg>
      <NhomNay t={t} at={k('giải thích')} cx={560} cy={620}>
        <g transform="translate(560 590)"><BacSi s={1.2} /></g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('giải thích') + 0.2} x={1160} y={620} text={C.d_giaiThich} nen={NAVY} co={38} />
  </>
);

const c66: Bang = ({t, b, k}) => (
  <>
    <DaiBuoc t={t} sang={2} at={b - 1} />
    <Svg>
      <NhomNay t={t} at={b + 0.2} cx={560} cy={520}>
        <g transform="translate(560 520) scale(1.3)">
          <rect x={-110} y={-120} width={220} height={240} rx={22} fill="#fff" stroke={NAVY} strokeWidth={7} />
          <path d="M -110 -60 H 110 V -98 A 22 22 0 0 0 88 -120 H -88 A 22 22 0 0 0 -110 -98 Z" fill={DO} />
          <path d="M -40 20 L -8 52 L 50 -10" fill="none" stroke={XANH_LA} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={hien(t, k('giữ đúng'))} />
        </g>
      </NhomNay>
    </Svg>
    <The t={t} at={b + 0.4} x={900} y={340} w={820} h={200}>
      <Chu text={C.d_henTiep} co={52} />
      <Chu text={C.d_theoKetQua} co={36} dam={700} mau={CHU_PHU} mt={14} />
    </The>
    <Nhan t={t} at={k('giữ đúng')} x={1310} y={640} text={C.d_giuLich} nen={XANH_LA} co={44} />
  </>
);

export const BANG_D5: Record<string, Bang> = {'c5-1': c51, 'c5-2': c52, 'c5-3': c53, 'c5-4': c54, 'c5-5': c55, 'c5-6': c56, 'c5-7': c57};
export const BANG_D6: Record<string, Bang> = {'c6-1': c61, 'c6-2': c62, 'c6-3': c63, 'c6-4': c64, 'c6-5': c65, 'c6-6': c66};
