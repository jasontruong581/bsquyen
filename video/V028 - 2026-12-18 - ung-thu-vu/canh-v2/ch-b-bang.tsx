/* Bảng cảnh của khe B: Chương 2 "Lịch sử" (giấy cũ, trục 1894 · 1963 · 1976 ở trên) và Chương 4 "Dấu hiệu".
   Không chân dung thật của Halsted: chỉ biểu tượng dao mổ và hình người đơn giản. Dấu hiệu vẽ bằng ô phóng to kiểu sơ đồ, không ảnh thật. */
import {CHU_B as C} from './chu-b';
import {BacSi, DaoMo, LuoiNguoi, OPhongDa, OPhongNum, ThanTruoc, VuNghieng} from './vat-vu';
import {CAM, Chu, CHU_PHU, DauTich, FONT, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';

/* ---------- trục năm của Chương 2 ---------- */
const NAM = [C.b_nam1894, C.b_nam1963, C.b_nam1976];
const XN = [560, 960, 1360];
/** Trục ba mốc ở trên; `sang` là chỉ số mốc đang nói (-1: chưa mốc nào), `tu` giây mốc đó sáng lên */
const TrucNam = ({t, sang, tu}: {t: number; sang: number; tu: number}) => (
  <Svg>
    <path d="M 420 190 H 1500" stroke="#b9a37c" strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" />
    {NAM.map((n, i) => {
      const on = i < sang ? 1 : i === sang ? hien(t, tu, 0.5) : 0;
      const s = i === sang ? nay(t, tu, 0.5) : 1;
      return (
        <g key={n} transform={`translate(${XN[i]} 190) scale(${0.9 + 0.1 * s})`}>
          <circle r={18} fill={on > 0.5 ? CAM : '#e8dcc4'} stroke="#8a6f45" strokeWidth={4} />
          <text y={-34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={i === sang ? 46 : 36} fill={on > 0.5 ? NAVY : '#a8957a'}>
            {n}
          </text>
        </g>
      );
    })}
  </Svg>
);

const GIAY = '#fbf4e4';
const VIEN_GIAY = '#d9c49b';

/* ---------------- Chương 2 ---------------- */
const c21: Bang = ({t, b, k}) => {
  const phan = [
    {text: C.b_catVu, at: k('cả vú')},
    {text: C.b_catHach, at: k('hạch nách')},
    {text: C.b_catCo, at: k('hai lớp')},
  ];
  return (
    <>
      <TrucNam t={t} sang={0} tu={k('1894')} />
      <Svg>
        <NhomNay t={t} at={b + 0.2} cx={440} cy={560}>
          <Nguoi x={440} y={430} s={1.6} mau="#7f9cc0" />
          <g transform="translate(600 620)">
            <DaoMo s={0.8} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('William')} x={440} y={760} text={C.b_halsted} nen={NAVY} co={36} />
      <The t={t} at={k('đoạn nhũ')} x={860} y={300} w={760} h={140} nen={GIAY} vien={VIEN_GIAY}>
        <Chu text={C.b_doanNhu} co={52} />
      </The>
      {phan.map((x, i) => (
        <The key={i} t={t} at={x.at} x={860 + i * 260} y={510} w={240} h={150} nen={GIAY} vien={VIEN_GIAY}>
          <Chu text={x.text} co={34} mau={i === 2 ? CAM : NAVY} />
        </The>
      ))}
    </>
  );
};

const c22: Bang = ({t, b, k}) => {
  const tKy = k('thế kỷ');
  const p = ve(t, k('được dùng'), 2.2);
  return (
    <>
      <TrucNam t={t} sang={0} tu={-10} />
      <Svg>
        <rect x={560} y={176} width={Math.max(0, 1300 - 560) * p} height={28} rx={14} fill={CAM} opacity={0.35} />
      </Svg>
      <Nhan t={t} at={tKy} x={960} y={290} text={C.b_theKy} nen={CAM} co={40} />
      <The t={t} at={k('người ta')} x={460} y={420} w={1000} h={200} nen={GIAY} vien={VIEN_GIAY} xoay={-1.5}>
        <Chu text={C.b_niemTin} co={56} />
      </The>
      <Svg>
        <NhomNay t={t} at={k('người ta') + 0.3} cx={960} cy={780}>
          <g transform="translate(960 760)">
            <DaoMo s={0.7} />
          </g>
        </NhomNay>
      </Svg>
    </>
  );
};

const c23: Bang = ({t, b, k}) => {
  const tNhom = k('hai nhóm');
  return (
    <>
      <TrucNam t={t} sang={1} tu={k('1963')} />
      <Nhan t={t} at={k('New York')} x={960} y={280} text={C.b_newYork} nen="#b5654a" co={32} />
      <The t={t} at={k('thử nghiệm')} x={460} y={330} w={1000} h={110} nen={GIAY} vien={VIEN_GIAY}>
        <Chu text={C.b_hip} co={40} />
      </The>
      <Nhan t={t} at={k('62.000')} x={960} y={520} text={C.b_so62} nen={NAVY} co={42} />
      <Svg>
        <g transform="translate(330 640)">
          <LuoiNguoi cot={8} hang={2} buoc={62} sang={16} op={hien(t, tNhom, 0.5)} vao={hien(t, tNhom, 1)} />
        </g>
        <g transform="translate(1160 640)">
          <LuoiNguoi cot={8} hang={2} buoc={62} sang={0} vao={hien(t, tNhom + 0.3, 1)} />
        </g>
      </Svg>
      <Nhan t={t} at={k('có và')} x={545} y={800} text={C.b_coTs} nen={CAM} co={32} />
      <Nhan t={t} at={k('không có')} x={1375} y={800} text={C.b_khongTs} nen="#8a8f96" co={32} />
      <Nhan t={t} at={k('đầu tiên')} x={960} y={880} text={C.b_dauTien} nen={XANH_LA} co={32} />
    </>
  );
};

/** Ba thẻ nhóm của thử nghiệm 1976 (dùng ở c2-4, c2-5) */
const BaNhom = ({t, at, op = 1}: {t: number; at: number[]; op?: number}) => (
  <>
    {[C.b_nhom1, C.b_nhom2, C.b_nhom3].map((text, i) => (
      <The key={i} t={t} at={at[i]} x={180 + i * 540} y={340} w={480} h={170} nen={i === 2 ? '#fff3e6' : GIAY} vien={VIEN_GIAY}>
        <div style={{opacity: op}}>
          <Chu text={text} co={40} mau={i === 2 ? CAM : NAVY} />
        </div>
      </The>
    ))}
  </>
);

const c24: Bang = ({t, b, k}) => (
  <>
    <TrucNam t={t} sang={2} tu={k('1976')} />
    <BaNhom t={t} at={[k('cắt toàn'), k('chỉ cắt'), k('xạ trị')]} />
    <Svg>
      <NhomNay t={t} at={k('so sánh')} cx={960} cy={700}>
        <g transform="translate(960 700)">
          <DaoMo s={0.6} />
        </g>
      </NhomNay>
    </Svg>
  </>
);

const c25: Bang = ({t, b, k}) => {
  const tKhac = k('không khác');
  const tPhu = k('vẫn là');
  return (
    <>
      <TrucNam t={t} sang={2} tu={-10} />
      <Nhan t={t} at={k('20')} x={960} y={280} text={C.b_theoDoi} nen={NAVY} co={36} />
      <BaNhom t={t} at={[b - 5, b - 5, b - 5]} />
      <Svg>
        {[690, 1230].map((x, i) => (
          <g key={x} opacity={hien(t, tKhac + 0.2 * i, 0.4)}>
            <path d={`M ${x - 26} 410 H ${x + 26} M ${x - 26} 440 H ${x + 26}`} stroke={XANH_LA} strokeWidth={10} strokeLinecap="round" />
          </g>
        ))}
      </Svg>
      <Nhan t={t} at={tKhac} x={960} y={580} text={C.b_khongKhac} nen={XANH_LA} co={38} />
      <The t={t} at={tPhu} x={360} y={650} w={1200} h={160} nen="#fff3e6" vien="#f3cf9c">
        <Chu text={C.b_phuHop} co={38} mau={CAM} />
        <Chu text={C.b_boSach} co={30} dam={700} mau={CHU_PHU} mt={6} />
      </The>
      <Nguon t={t} at={b + 0.6} text={C.b_nguonFisher} y={840} />
    </>
  );
};

const c26: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.b_ngayNay} y={240} co={64} mau={CAM} />
    <The t={t} at={k('bảo tồn')} x={330} y={330} w={580} h={170} nen="#f3faf2" vien="#bfe0c4">
      <Chu text={C.b_baoTon} co={44} mau={XANH_LA} />
    </The>
    <The t={t} at={k('cắt toàn')} x={1010} y={330} w={580} h={170}>
      <Chu text={C.b_toanBo} co={44} />
    </The>
    <Svg>
      <NhomNay t={t} at={k('giai đoạn')} cx={460} cy={700}>
        <g transform="translate(460 640)">
          <BacSi s={0.85} />
        </g>
      </NhomNay>
    </Svg>
    <The t={t} at={k('giai đoạn') + 0.2} x={600} y={600} w={1140} h={150} nen="#fff3e6" vien="#f3cf9c">
      <Chu text={C.b_giaiDoan} co={36} mau={CAM} />
    </The>
  </>
);

const c27: Bang = ({t, b, k}) => {
  const tGiam = k('giảm');
  const p = ve(t, tGiam, 1.6);
  const t21 = k('2021');
  return (
    <>
      <The t={t} at={b + 0.2} x={360} y={170} w={1200} h={100} nen={GIAY} vien={VIEN_GIAY}>
        <Chu text={C.b_nuocCao} co={36} />
      </The>
      <Svg op={an(t, t21 - 0.2, 0.5) * 0.75 + 0.25}>
        <path d="M 520 330 V 650 H 1400" fill="none" stroke="#8a6f45" strokeWidth={6} strokeLinecap="round" />
        <path d={`M 560 360 C 800 380, 1000 470, 1340 550`} fill="none" stroke={XANH_LA} strokeWidth={12} strokeLinecap="round" strokeDasharray="900 900" strokeDashoffset={900 * (1 - p)} />
        <circle cx={560} cy={360} r={12} fill={XANH_LA} opacity={hien(t, tGiam, 0.3)} />
        {p > 0.95 && <circle cx={1340} cy={550} r={14} fill={XANH_LA} />}
        <text x={560} y={700} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={NAVY} opacity={hien(t, k('1980'), 0.4)}>
          {C.b_tu1980}
        </text>
        <text x={1340} y={700} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={NAVY} opacity={hien(t, k('2020'), 0.4)}>
          {C.b_den2020}
        </text>
      </Svg>
      <Nhan t={t} at={k('40%')} x={1480} y={430} text={C.b_giam40} nen={XANH_LA} co={56} />
      <Nhan t={t} at={t21} x={960} y={790} text={C.b_muc2021} nen={CAM} co={36} />
      <Nguon t={t} at={b + 0.6} text={C.b_nguonWho} y={860} />
    </>
  );
};

/* ---------------- Chương 4 ---------------- */
const c41: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform="translate(600 560)">
        <VuNghieng s={0.78} u={0.3} uX={-60} uY={-40} t={t} />
      </g>
    </Svg>
    <Nhan t={t} at={k('không đau')} x={1330} y={330} text={C.b_khongDau} nen={NAVY} co={38} />
    <The t={t} at={k('tôi vẫn')} x={1000} y={450} w={680} h={170} nen="#ffffff" vien="#d5d9de" xoay={-1.5}>
      <Chu text={C.b_vanKhoe} co={42} />
    </The>
  </>
);

const THAN = {x: 640, y: 560, s: 0.95};
const c42: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform={`translate(${THAN.x} ${THAN.y})`}>
        <ThanTruoc s={THAN.s} khoi={hien(t, k('một khối'), 0.5)} vungNach={hien(t, k('hố nách'), 0.6)} />
      </g>
    </Svg>
    <Nhan t={t} at={k('một khối')} x={1400} y={330} text={C.b_khoi} nen="#a8473d" co={40} />
    <Nhan t={t} at={k('vùng dày')} x={1400} y={450} text={C.b_vungDay} nen={NAVY} co={40} />
    <Nhan t={t} at={k('hố nách')} x={1400} y={570} text={C.b_hoNach} nen={CAM} co={40} />
  </>
);

/** Ba ô phóng to xếp ngang, nhãn dưới mỗi ô */
const BaO = ({t, at, nhan, ve: veO}: {t: number; at: number[]; nhan: string[]; ve: ((i: number) => JSX.Element)[]}) => (
  <>
    <Svg>
      {[400, 960, 1520].map((x, i) => (
        <NhomNay key={i} t={t} at={at[i]} cx={x} cy={470}>
          <g transform={`translate(${x} 470)`}>{veO[i](i)}</g>
        </NhomNay>
      ))}
    </Svg>
    {[400, 960, 1520].map((x, i) => (
      <Nhan key={i} t={t} at={at[i] + 0.2} x={x} y={720} text={nhan[i]} nen={i === 2 ? CAM : NAVY} co={34} />
    ))}
  </>
);

const c43: Bang = ({t, b, k}) => (
  <BaO
    t={t}
    at={[k('lõm'), k('dày'), k('đỏ')]}
    nhan={[C.b_daLom, C.b_daVoCam, C.b_daDo]}
    ve={[() => <OPhongDa kieu="lom" />, () => <OPhongDa kieu="vocam" />, () => <OPhongDa kieu="do" />]}
  />
);

const c44: Bang = ({t, b, k}) => {
  const tDich = k('dịch tự');
  return (
    <BaO
      t={t}
      at={[k('tụt'), k('đóng vảy'), tDich]}
      nhan={[C.b_numTut, C.b_numVay, C.b_numDich]}
      ve={[() => <OPhongNum kieu="tut" />, () => <OPhongNum kieu="vay" />, () => <OPhongNum kieu="dich" giot={hien(t, tDich + 0.3, 1.2)} />]}
    />
  );
};

const c45: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <g transform={`translate(${THAN.x} ${THAN.y})`}>
        <ThanTruoc s={THAN.s} lech={hien(t, k('kích thước'), 1)} hach={hien(t, k('hạch'), 0.6)} />
      </g>
    </Svg>
    <Nhan t={t} at={k('kích thước')} x={1400} y={380} text={C.b_kichThuoc} nen={NAVY} co={34} />
    <Nhan t={t} at={k('hạch')} x={1400} y={520} text={C.b_hachSung} nen="#3d8b4f" co={34} />
  </>
);

const c46: Bang = ({t, b, k}) => {
  const tTay = k('chỉ bằng');
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.b_khongDongNghia} y={250} co={58} />
      {[C.b_uNang, C.b_uSoi].map((x, i) => (
        <The key={i} t={t} at={i === 0 ? k('u nang') : k('u sợi')} x={260 + i * 420} y={360} w={380} h={150} nen="#f3faf2" vien="#bfe0c4">
          <Chu text={x} co={42} mau={XANH_LA} />
        </The>
      ))}
      <Nhan t={t} at={k('lành tính')} x={660} y={580} text={C.b_lanhTinh} nen={XANH_LA} co={36} />
      <The t={t} at={tTay} x={1140} y={360} w={560} h={150}>
        <Chu text={C.b_bangTay} co={36} />
      </The>
      <Svg>
        <NhomNay t={t} at={k('cần đi')} cx={1420} cy={680}>
          <g transform="translate(1300 650)">
            <BacSi s={0.7} />
          </g>
        </NhomNay>
        {hien(t, tTay + 0.4, 0.3) > 0.5 && <DauTich x={1700} y={360} r={30} dung={false} />}
      </Svg>
      <Nhan t={t} at={k('cần đi') + 0.2} x={1520} y={700} text={C.b_canKham} nen={CAM} co={40} />
    </>
  );
};

export const BANG_B2: Record<string, Bang> = {'c2-1': c21, 'c2-2': c22, 'c2-3': c23, 'c2-4': c24, 'c2-5': c25, 'c2-6': c26, 'c2-7': c27};
export const BANG_B4: Record<string, Bang> = {'c4-1': c41, 'c4-2': c42, 'c4-3': c43, 'c4-4': c44, 'c4-5': c45, 'c4-6': c46};
