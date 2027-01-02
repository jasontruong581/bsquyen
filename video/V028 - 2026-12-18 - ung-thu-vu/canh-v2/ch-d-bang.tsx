/* Bảng cảnh của khe D: Chương 5 "Tự khám vú" và Chương 6 "Tầm soát".
   Tự khám vẽ bằng gương ba tư thế và sơ đồ thân trước (đường đi tay, phạm vi tới hố nách); tầm soát vẽ máy nhũ ảnh, thước tuổi, đầu dò siêu âm. */
import {CHU_D as C} from './chu-d';
import {BacSi, DauDo, DongHo, Guong, KinhLup, MayNhuAnh, ThanTruoc, ThuocTuoi, VuNghieng} from './vat-vu';
import {CAM, Chu, CHU_PHU, DauTich, MuiTen, NAVY, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, an, hien, type Bang} from './ve-chung';

/* ---------------- Chương 5 ---------------- */
const THAN = {x: 640, y: 560, s: 0.95};

const c51: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform={`translate(${THAN.x} ${THAN.y})`} opacity={hien(t, b, 0.6)}>
        <ThanTruoc s={THAN.s} />
      </g>
    </Svg>
    <The t={t} at={b + 0.1} x={1100} y={250} w={640} h={130} nen="#ffffff" vien="#d5d9de">
      <Chu text={C.d_khongChanDoan} co={38} mau={CHU_PHU} />
    </The>
    <Svg>{hien(t, b + 0.8, 0.3) > 0.5 && <DauTich x={1740} y={250} r={32} dung={false} />}</Svg>
    <The t={t} at={k('biết vú')} x={1060} y={440} w={760} h={150} nen="#fff3e6" vien="#f3cf9c">
      <Chu text={C.d_bietBinhThuong} co={42} mau={CAM} />
    </The>
    <Nhan t={t} at={k('khác đi')} x={1420} y={700} text={C.d_khacDi} nen={XANH_LA} co={34} />
  </>
);

/** Lịch tháng nhỏ: 4 hàng x 7 ô, ô `sang` được tô */
const LichThang = ({x, y, sang, p}: {x: number; y: number; sang: number; p: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-60} width={7 * 54 + 16} height={4 * 54 + 76} rx={18} fill="#ffffff" stroke={NAVY} strokeWidth={6} />
    <rect x={-10} y={-60} width={7 * 54 + 16} height={44} rx={18} fill="#e07a5f" />
    {Array.from({length: 28}, (_, i) => (
      <rect key={i} x={(i % 7) * 54} y={Math.floor(i / 7) * 54} width={46} height={46} rx={8} fill={i === sang ? CAM : '#f1ece2'} opacity={i === sang ? p : 1} />
    ))}
  </g>
);

const c52: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <NhomNay t={t} at={b + 0.1} cx={420} cy={520}>
        <LichThang x={230} y={420} sang={9} p={hien(t, k('sạch kinh'), 0.5)} />
      </NhomNay>
    </Svg>
    <The t={t} at={k('sau khi')} x={820} y={280} w={900} h={140}>
      <Chu text={C.d_conKinh} co={40} />
    </The>
    <The t={t} at={k('đã mãn')} x={820} y={470} w={900} h={140}>
      <Chu text={C.d_manKinh} co={40} />
    </The>
    <Nhan t={t} at={k('mỗi tháng')} x={1270} y={720} text={C.d_moiThang} nen={CAM} co={42} />
    <Nguon t={t} at={b + 0.4} text={C.d_nguonBytVu} y={850} />
  </>
);

const c53: Bang = ({t, b, k}) => {
  const tt = [
    {kieu: 'xuoi' as const, at: k('buông'), text: C.d_tt1},
    {kieu: 'hong' as const, at: k('chống hông'), text: C.d_tt2},
    {kieu: 'gio' as const, at: k('giơ cao'), text: C.d_tt3},
  ];
  return (
    <>
      <Svg>
        {tt.map((x, i) => (
          <NhomNay key={i} t={t} at={x.at} cx={420 + i * 540} cy={480}>
            <g transform={`translate(${420 + i * 540} 450)`}>
              <Guong s={0.95} tuThe={x.kieu} />
            </g>
          </NhomNay>
        ))}
      </Svg>
      {tt.map((x, i) => (
        <Nhan key={i} t={t} at={x.at + 0.2} x={420 + i * 540} y={790} text={x.text} nen={NAVY} co={34} />
      ))}
      <Nhan t={t} at={k('chú ý')} x={960} y={880} text={C.d_chuY} nen={CAM} co={34} />
    </>
  );
};

const c54: Bang = ({t, b, k}) => {
  const tDi = k('di theo');
  const tKhap = k('đi khắp');
  return (
    <>
      <Svg>
        <g transform={`translate(${THAN.x} ${THAN.y})`}>
          <ThanTruoc s={THAN.s} vong={hien(t, tDi, Math.max(1, tKhap - tDi))} ngon={hien(t, k('bụng'), 0.4)} phamVi={hien(t, tKhap, 0.8)} vungNach={hien(t, k('hố nách'), 0.6)} />
        </g>
      </Svg>
      <Nhan t={t} at={b + 0.1} x={1400} y={260} text={C.d_nam} nen={NAVY} co={38} />
      <Nhan t={t} at={k('bụng')} x={1400} y={370} text={C.d_baNgon} nen={NAVY} co={36} />
      <Nhan t={t} at={k('nhẹ')} x={1240} y={490} text={C.d_nhe} nen="#a6c48a" co={36} />
      <Nhan t={t} at={k('vừa')} x={1400} y={490} text={C.d_vua} nen="#e9a07a" co={36} />
      <Nhan t={t} at={k('mạnh')} x={1570} y={490} text={C.d_manh} nen="#c0392b" co={36} />
      <The t={t} at={tKhap} x={1100} y={590} w={680} h={150} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.d_phamVi} co={34} mau={CAM} />
      </The>
    </>
  );
};

const c55: Bang = ({t, b, k}) => {
  const tKhong = k('không thay');
  return (
    <>
      <The t={t} at={b + 0.1} x={260} y={280} w={560} h={220} nen="#f2f6fa" vien="#c7dcee">
        <Chu text={C.d_tuKham} co={58} />
      </The>
      <The t={t} at={k('tầm soát')} x={1100} y={280} w={560} h={220} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.d_tamSoat} co={58} mau={CAM} />
      </The>
      <Svg>
        <g opacity={hien(t, tKhong, 0.4)}>
          <path d="M 900 360 H 1020 M 900 420 H 1020" stroke={NAVY} strokeWidth={12} strokeLinecap="round" />
          <path d="M 990 320 L 930 460" stroke="#c0392b" strokeWidth={12} strokeLinecap="round" />
        </g>
      </Svg>
      <Nhan t={t} at={tKhong + 0.2} x={960} y={570} text={C.d_khongThay} nen="#c0392b" co={40} />
      <The t={t} at={k('các hướng')} x={260} y={660} w={1400} h={130}>
        <Chu text={C.d_motMinh} co={36} />
      </The>
    </>
  );
};

/* ---------------- Chương 6 ---------------- */
const c61: Bang = ({t, b, k}) => {
  const tNho = k('nhỏ hơn');
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.d_chuaTrieuChung} y={230} co={52} />
      <Svg>
        <g transform="translate(700 580)">
          <VuNghieng s={0.72} u={0.12} uX={-20} uY={-20} t={t} />
          <g opacity={hien(t, k('ngưỡng'), 0.5)}>
            <circle cx={-20} cy={-20} r={70} fill="none" stroke="#8a8f96" strokeWidth={6} strokeDasharray="14 12" />
          </g>
          <g opacity={hien(t, tNho, 0.5)}>
            <circle cx={-20} cy={-20} r={22 + 4 * Math.sin(t * 3)} fill="none" stroke={CAM} strokeWidth={6} />
          </g>
        </g>
      </Svg>
      <Nhan t={t} at={k('ngưỡng')} x={1380} y={420} text={C.d_nguong} nen="#8a8f96" co={36} />
      <Nhan t={t} at={tNho} x={1380} y={560} text={C.d_nhoHon} nen={CAM} co={36} />
    </>
  );
};

const c62: Bang = ({t, b, k}) => {
  const tVoi = k('vôi hoá');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={520} cy={520}>
          <g transform="translate(520 560)">
            <MayNhuAnh s={0.95} ep={hien(t, k('X-quang'), 1)} tia={hien(t, k('liều'), 0.6) * an(t, tVoi, 0.6)} />
          </g>
        </NhomNay>
        <g opacity={hien(t, tVoi, 0.6)} transform="translate(1260 600)">
          <VuNghieng s={0.6} voiHoa={1} thuy={0.5} ong={0.5} t={t} />
          <g transform="translate(-20 50)">
            <KinhLup s={0.7} />
          </g>
        </g>
      </Svg>
      <Nhan t={t} at={b + 0.2} x={520} y={165} text={C.d_nhuAnh} nen={NAVY} co={44} />
      <Nhan t={t} at={k('X-quang')} x={520} y={860} text={C.d_xquang} nen={NAVY} co={34} />
      <Nhan t={t} at={tVoi} x={1300} y={250} text={C.d_voiHoa} nen={CAM} co={36} />
    </>
  );
};

const c63: Bang = ({t, b, k}) => {
  const t25 = k('25');
  const t39 = k('39');
  return (
    <>
      <Nhan t={t} at={b + 0.2} x={960} y={270} text={C.d_khongCao} nen={NAVY} co={40} />
      <Svg>
        <ThuocTuoi
          x0={300}
          x1={1620}
          y={460}
          max={90}
          dai={[{tu: 25, den: 39, mau: '#fbe3c4', op: hien(t, t39, 1)}]}
          vach={[
            {tuoi: 25, text: C.d_tu25, op: hien(t, t25, 0.4)},
            {tuoi: 39, text: C.d_den39, op: hien(t, t39, 0.4)},
          ]}
          op={hien(t, b, 0.6)}
        />
        <NhomNay t={t} at={k('khám vú')} cx={620} cy={720}>
          <g transform="translate(560 720)">
            <BacSi s={0.6} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('khám vú')} x={1160} y={720} text={C.d_kham13} nen={CAM} co={42} />
      <Nguon t={t} at={b + 0.4} text={C.d_nguonBytVu} y={850} />
    </>
  );
};

const c64: Bang = ({t, b, k}) => {
  const t40 = k('40');
  const t70 = k('70');
  return (
    <>
      <Svg>
        <ThuocTuoi
          x0={300}
          x1={1620}
          y={420}
          max={90}
          dai={[
            {tu: 25, den: 39, mau: '#fbe3c4', op: 1},
            {tu: 40, den: 70, mau: '#bfe0c4', op: hien(t, t70, 1)},
          ]}
          vach={[
            {tuoi: 40, text: C.d_tu40, op: hien(t, t40, 0.4)},
            {tuoi: 70, text: C.d_den70, op: hien(t, t70, 0.4)},
          ]}
          op={hien(t, b, 0.6)}
        />
      </Svg>
      <Nhan t={t} at={k('chụp')} x={960} y={640} text={C.d_moiNam} nen={CAM} co={44} />
      <Nhan t={t} at={k('trên')} x={960} y={755} text={C.d_tren70} nen={NAVY} co={36} />
      <Nguon t={t} at={b + 0.4} text={C.d_nguonBytVu} y={850} />
    </>
  );
};

const c65: Bang = ({t, b, k}) => {
  const tEp = k('ép nhẹ');
  return (
    <>
      <Svg>
        <g transform="translate(560 560)">
          <MayNhuAnh s={1} ep={hien(t, tEp, 1.2) * an(t, k('vài giây') + 1.2, 0.8)} />
        </g>
        <NhomNay t={t} at={k('vài giây')} cx={1080} cy={420}>
          <g transform="translate(1080 400)">
            <DongHo s={0.45} gio={0.1} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={tEp} x={1400} y={400} text={C.d_epNhe} nen={NAVY} co={42} />
      <The t={t} at={k('nếu còn')} x={980} y={560} w={780} h={140} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.d_sauKinh} co={38} mau={CAM} />
      </The>
    </>
  );
};

const c66: Bang = ({t, b, k}) => {
  const tNhung = k('nhưng');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={420} cy={460}>
          <g transform="translate(420 420)">
            <DauDo s={1.1} t={t} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={b + 0.2} x={420} y={760} text={C.d_sieuAm} nen={NAVY} co={44} />
      <Nhan t={t} at={k('không dùng')} x={1180} y={260} text={C.d_khongTia} nen={XANH_LA} co={36} />
      <Nhan t={t} at={k('vú đặc')} x={1180} y={380} text={C.d_vuDac} nen={XANH_LA} co={32} />
      <Nhan t={t} at={tNhung + 0.3} x={1180} y={520} text={C.d_khongVoiHoa} nen="#c0392b" co={34} />
      <The t={t} at={k('bổ sung')} x={820} y={630} w={760} h={140} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.d_boSung} co={42} mau={CAM} />
      </The>
    </>
  );
};

const c67: Bang = ({t, b, k}) => {
  const ds = [
    {text: C.d_ng1, at: k('mẹ')},
    {text: C.d_ng2, at: k('BRCA')},
    {text: C.d_ng3, at: k('xạ trị')},
  ];
  return (
    <>
      {ds.map((x, i) => (
        <The key={i} t={t} at={x.at} x={140} y={240 + i * 190} w={760} h={150}>
          <Chu text={x.text} co={38} />
        </The>
      ))}
      <Svg>
        <MuiTen t={t} at={k('khuyên')} x1={940} y1={530} x2={1180} y2={530} mau={CAM} />
        <NhomNay t={t} at={k('khuyên') + 0.3} cx={1440} cy={500}>
          <g transform="translate(1440 430)">
            <BacSi s={1} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('tầm soát')} x={1440} y={760} text={C.d_lichRieng} nen={CAM} co={34} />
      <Nguon t={t} at={k('tầm soát')} text={C.d_tuoiChup} y={825} />
      <Nguon t={t} at={k('khuyên')} text={C.d_nguonBytVu} y={880} />
    </>
  );
};

export const BANG_D5: Record<string, Bang> = {'c5-1': c51, 'c5-2': c52, 'c5-3': c53, 'c5-4': c54, 'c5-5': c55};
export const BANG_D6: Record<string, Bang> = {'c6-1': c61, 'c6-2': c62, 'c6-3': c63, 'c6-4': c64, 'c6-5': c65, 'c6-6': c66, 'c6-7': c67};
