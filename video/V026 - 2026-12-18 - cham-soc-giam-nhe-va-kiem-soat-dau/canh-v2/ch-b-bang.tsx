/* Bảng cảnh của khe B: Chương 2 "Lịch sử" (giấy cũ, trục 1967 · 1986 · 2010 ở trên) và Chương 4 "Kiểm soát đau".
   Không chân dung thật của Cicely Saunders hay Balfour Mount: chỉ hình người đơn giản. Thang ba bậc ghi Nhẹ/Vừa/Nặng (không đánh số). */
import {CHU_B as C} from './chu-b';
import {BacSi, DiaCau, DongHo, GhimViTri, LuoiNguoi, NhaHospice, ThangBa, ThuocDiem, VienThuoc} from './vat-gn';
import {CAM, Chu, CHU_PHU, DauTich, DO, FONT, MuiTen, NAVY, Nguoi, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, hien, nay, ve, type Bang} from './ve-chung';

/* ---------- trục năm của Chương 2 ---------- */
const NAM = [C.b_nam1967, C.b_nam1986, C.b_nam2010];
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
  const buoc = [
    {text: C.b_buoc1, at: k('điều dưỡng'), x: 760, y: 610},
    {text: C.b_buoc2, at: k('nhân viên'), x: 1080, y: 460},
    {text: C.b_buoc3, at: k('trở thành'), x: 1400, y: 310},
  ];
  return (
    <>
      <TrucNam t={t} sang={-1} tu={0} />
      <Svg>
        <NhomNay t={t} at={b + 0.2} cx={420} cy={560}>
          <Nguoi x={420} y={460} s={1.6} mau="#7f9cc0" />
        </NhomNay>
        <MuiTen t={t} at={buoc[1].at - 0.3} x1={1000} y1={640} x2={1080} y2={560} cong={-20} mau="#b9a37c" w={6} />
        <MuiTen t={t} at={buoc[2].at - 0.3} x1={1320} y1={490} x2={1400} y2={410} cong={-20} mau="#b9a37c" w={6} />
      </Svg>
      <Nhan t={t} at={k('Cicely')} x={420} y={720} text={C.b_ten} nen={NAVY} co={38} />
      <Nhan t={t} at={k('Anh')} x={420} y={800} text={C.b_anh} nen="#b5654a" co={30} />
      {buoc.map((x, i) => (
        <The key={i} t={t} at={x.at} x={x.x} y={x.y} w={360} h={130} nen={GIAY} vien={VIEN_GIAY}>
          <Chu text={x.text} co={i === 1 ? 34 : 42} mau={i === 2 ? CAM : NAVY} />
        </The>
      ))}
    </>
  );
};

const c22: Bang = ({t, b, k}) => {
  const canh = [
    {text: C.b_thanThe, at: k('thân thể'), x: 560, y: 340},
    {text: C.b_tamLy, at: k('lo âu'), x: 1360, y: 340},
    {text: C.b_xaHoi, at: k('gánh nặng'), x: 560, y: 600},
    {text: C.b_tinhThan, at: k('ý nghĩa'), x: 1360, y: 600},
  ];
  const tToan = k('nỗi đau toàn');
  return (
    <>
      <TrucNam t={t} sang={-1} tu={0} />
      <Svg>
        {canh.map((c, i) => (
          <path key={i} d={`M 960 470 L ${c.x} ${c.y}`} stroke="#c9b38a" strokeWidth={5} strokeDasharray="6 12" strokeLinecap="round" opacity={hien(t, c.at, 0.4)} />
        ))}
        <circle cx={960} cy={470} r={150} fill="#ffe2b8" opacity={0.6 * hien(t, tToan, 0.8)} />
        <NhomNay t={t} at={b + 0.1} cx={960} cy={470}>
          <Nguoi x={960} y={380} s={1.3} mau="#8fb3d9" />
        </NhomNay>
      </Svg>
      {canh.map((c, i) => (
        <Nhan key={i} t={t} at={c.at} x={c.x} y={c.y} text={c.text} nen={i === 0 ? NAVY : '#8a5a3c'} co={40} />
      ))}
      <Nhan t={t} at={tToan} x={960} y={770} text={C.b_toanDien} nen={CAM} co={48} />
      <Nguon t={t} at={tToan + 0.4} text={C.b_totalPain} y={830} />
    </>
  );
};

const c23: Bang = ({t, b, k}) => {
  const chip = [
    {text: C.b_ketHop1, at: k('kiểm soát')},
    {text: C.b_ketHop2, at: k('chăm sóc')},
    {text: C.b_ketHop3, at: k('giảng')},
    {text: C.b_ketHop4, at: k('nghiên')},
  ];
  return (
    <>
      <TrucNam t={t} sang={0} tu={k('1967')} />
      <Svg>
        <NhomNay t={t} at={k('1967') + 0.2} cx={520} cy={540}>
          <g transform="translate(520 560)">
            <NhaHospice s={0.72} sang={hien(t, k('lập'), 1)} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('St')} x={520} y={780} text={C.b_stc} nen={NAVY} co={36} />
      <div style={{position: 'absolute', left: 1020, width: 640, top: 270, textAlign: 'center', fontSize: 38, fontWeight: 800, color: CHU_PHU, opacity: hien(t, k('đầu tiên'), 0.5)}}>{C.b_dauTien}</div>
      {chip.map((c, i) => (
        <The key={i} t={t} at={c.at} x={1020} y={340 + i * 125} w={640} h={105} nen={GIAY} vien={VIEN_GIAY}>
          <Chu text={c.text} co={38} />
        </The>
      ))}
    </>
  );
};

const c24: Bang = ({t, b, k}) => (
  <>
    <TrucNam t={t} sang={0} tu={b - 5} />
    <TieuDe t={t} at={k('sáng lập')} text={C.b_sangLap} y={340} co={56} />
    <Svg>
      <NhomNay t={t} at={k('Canada')} cx={520} cy={620}>
        <g transform="translate(520 600)">
          <GhimViTri s={1.1} />
        </g>
      </NhomNay>
    </Svg>
    <Nhan t={t} at={k('Canada') + 0.1} x={520} y={760} text={C.b_canada} nen="#b5654a" co={36} />
    <The t={t} at={k('Balfour')} x={780} y={520} w={940} h={230} nen={GIAY} vien={VIEN_GIAY}>
      <Chu text={C.b_mount} co={48} />
      <div style={{opacity: hien(t, k('palliative'), 0.5)}}>
        <Chu text={C.b_tenGoi} co={38} dam={700} mau={CAM} mt={18} />
      </div>
    </The>
  </>
);

const c25: Bang = ({t, b, k}) => {
  const tBac = k('ba bậc');
  return (
    <>
      <TrucNam t={t} sang={1} tu={k('1986')} />
      <The t={t} at={k('công bố')} x={180} y={270} w={1000} h={120} nen={GIAY} vien={VIEN_GIAY}>
        <Chu text={C.b_huongDan} co={36} />
      </The>
      <Svg>
        <g transform="translate(300 790)">
          <ThangBa w={250} h={110} buoc={[hien(t, tBac, 0.4), hien(t, tBac + 0.3, 0.4), hien(t, tBac + 0.6, 0.4)]} nhan={[C.b_nhe, C.b_vua, C.b_nang]} />
        </g>
        <NhomNay t={t} at={k('khắp')} cx={1420} cy={540}>
          <g transform="translate(1420 540)">
            <DiaCau t={t} r={170} />
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={k('khắp') + 0.2} x={1420} y={770} text={C.b_khapTG} nen={XANH_LA} co={36} />
      <Nguon t={t} at={k('1986') + 0.5} text={C.b_nguon1986} y={860} />
    </>
  );
};

const c26: Bang = ({t, b, k}) => {
  const tNhom = k('nhóm');
  return (
    <>
      <TrucNam t={t} sang={2} tu={k('2010')} />
      <Nhan t={t} at={k('151')} x={960} y={300} text={C.b_thuNghiem} nen={NAVY} co={34} />
      <The t={t} at={tNhom} x={250} y={380} w={680} h={400} tam="tren" nen="#fff6ea" vien="#f3cf9c">
        <Chu text={C.b_som} co={44} mau={CAM} />
        <div style={{marginTop: 26, opacity: hien(t, k('chất lượng'), 0.4), display: 'flex', alignItems: 'center', gap: 16}}>
          <svg width={60} height={60} viewBox="-30 -30 60 60"><DauTich x={0} y={0} r={26} /></svg>
          <Chu text={C.b_kq1} co={38} dam={700} />
        </div>
        <div style={{marginTop: 22, opacity: hien(t, k('trầm cảm'), 0.4), display: 'flex', alignItems: 'center', gap: 16}}>
          <svg width={60} height={60} viewBox="-30 -30 60 60"><DauTich x={0} y={0} r={26} /></svg>
          <Chu text={C.b_kq2} co={38} dam={700} />
        </div>
      </The>
      <The t={t} at={tNhom + 0.3} x={990} y={380} w={680} h={400} nen="#f3efe6" vien="#d8d0c0">
        <Chu text={C.b_thuong} co={44} mau={CHU_PHU} />
      </The>
      <Nguon t={t} at={k('2010') + 0.5} text={C.b_nguonTemel} y={850} />
    </>
  );
};

/* ---------------- Chương 4 ---------------- */
const c41: Bang = ({t, b, k}) => {
  const t80 = k('80%');
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.b_thuongGap} y={250} co={56} />
      <The t={t} at={t80} x={170} y={330} w={800} h={400} nen="#ffffff" vien="#c7dcee">
        <div style={{fontSize: 130, fontWeight: 900, color: CAM, lineHeight: 1}}>{C.b_so80}</div>
        <Chu text={C.b_so80Nhan} co={40} dam={700} mau={CHU_PHU} mt={20} />
        <Chu text={C.b_so80Nhan2} co={40} mt={8} />
      </The>
      <Svg>
        <g transform="translate(1110 400)">
          <LuoiNguoi sang={40} op={hien(t, t80 + 0.3, 0.8)} vao={hien(t, k('Theo'), 1.4)} />
        </g>
      </Svg>
      <Nguon t={t} at={k('Theo') + 0.3} text={C.b_nguonNci} y={860} />
    </>
  );
};

const c42: Bang = ({t, b, k}) => {
  const tKs = k('kiểm soát');
  const diem = 8 - 6 * hien(t, k('phần lớn'), Math.max(1.2, tKs - k('phần lớn') + 0.8));
  return (
    <>
      <TieuDe t={t} at={k('phần lớn')} text={C.b_tinTot} y={300} co={58} />
      <Svg>
        <g transform="translate(960 560)">
          <ThuocDiem diem={diem} dau={C.b_0} cuoi={C.b_10} kim={hien(t, b + 0.2, 0.4)} />
        </g>
      </Svg>
      <Nguon t={t} at={b + 0.6} text={C.b_nguonNci} y={800} />
    </>
  );
};

const THANG = {x: 390, y: 820, w: 380, h: 150};
const NHAN_THANG = [C.b_dauNhe, C.b_dauVua, C.b_dauNang];
const PHU_THANG = [C.b_thuocNhe, C.b_thuocVua, C.b_thuocNang];

const c43: Bang = ({t, b, k}) => (
  <>
    <TieuDe t={t} at={b + 0.1} text={C.b_theoMuc} y={250} co={60} />
    <Svg>
      <g transform={`translate(${THANG.x} ${THANG.y})`}>
        <ThangBa w={THANG.w} h={THANG.h} buoc={[hien(t, k('Đau nhẹ'), 0.5), hien(t, k('Đau vừa'), 0.5), hien(t, k('Đau nặng'), 0.5)]} nhan={NHAN_THANG} phu={PHU_THANG} />
      </g>
    </Svg>
  </>
);

const c44: Bang = ({t, b, k}) => {
  const tChon = k('chọn ngay');
  const tBac1 = k('bậc một');
  const dinh = {x: THANG.x + THANG.w * 2.5, y: THANG.y - THANG.h * 3 - 30};
  return (
    <>
      <Nhan t={t} at={k('không phải')} x={640} y={250} text={C.b_khongLeo} nen={NAVY} co={38} />
      <Svg>
        <g transform={`translate(${THANG.x} ${THANG.y})`}>
          <ThangBa w={THANG.w} h={THANG.h} buoc={[1, 1, 1]} nhan={NHAN_THANG} phu={PHU_THANG} noi={t >= tChon ? 2 : -1} />
        </g>
        <MuiTen t={t} at={tBac1} x1={250} y1={800} x2={THANG.x + THANG.w * 0.5} y2={THANG.y - THANG.h - 20} cong={-60} mau="#9fb4c9" w={7} net />
        {t > tBac1 + 0.6 && (
          <g opacity={hien(t, tBac1 + 0.6, 0.3)}>
            <DauTich x={THANG.x + THANG.w * 0.5} y={THANG.y - THANG.h - 70} r={30} dung={false} />
          </g>
        )}
        <MuiTen t={t} at={tChon} x1={250} y1={800} x2={dinh.x} y2={dinh.y} cong={-260} mau={CAM} w={10} d={1} />
      </Svg>
      <Nhan t={t} at={tChon + 0.6} x={dinh.x} y={dinh.y - 60} text={C.b_phuHop} nen={CAM} co={36} />
    </>
  );
};

const c45: Bang = ({t, b, k}) => {
  const x0 = 720;
  const x1 = 1700;
  const yTb = 470;
  const tOn = k('ổn định');
  const tCho = k('chờ đau');
  const pOn = ve(t, tOn, 1.4);
  const pCho = ve(t, tCho, 1.4);
  const N = 60;
  const diemOn = Array.from({length: N + 1}, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / N;
    return `${i ? 'L' : 'M'} ${x} ${yTb + 14 * Math.sin((i / N) * Math.PI * 8)}`;
  }).join(' ');
  const diemCho = Array.from({length: N + 1}, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / N;
    const u = ((i / N) * 3) % 1;
    return `${i ? 'L' : 'M'} ${x} ${640 - 300 * Math.exp(-6 * u) * (u > 0.08 ? 1 : u / 0.08)}`;
  }).join(' ');
  const L = 2600;
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={380} cy={480}>
          <g transform="translate(380 480)">
            <DongHo s={1.2} gio={8 + (t - b) * 0.6} />
          </g>
        </NhomNay>
        <g opacity={hien(t, b + 0.4, 0.5)}>
          <path d={`M ${x0} 300 V 700 H ${x1}`} fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
        </g>
        <path d={diemOn} fill="none" stroke={XANH_LA} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - pOn)} />
        <path d={diemCho} fill="none" stroke={DO} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - pCho)} opacity={0.75} />
      </Svg>
      <div style={{position: 'absolute', left: x0, top: 250, fontSize: 32, fontWeight: 700, color: CHU_PHU, opacity: hien(t, b + 0.4, 0.5)}}>{C.b_luongThuoc}</div>
      <Nhan t={t} at={tOn + 0.6} x={1210} y={400} text={C.b_theoGio} nen={XANH_LA} co={34} />
      <Nhan t={t} at={tCho + 0.6} x={1210} y={770} text={C.b_choDau} nen={DO} co={34} />
    </>
  );
};

const c46: Bang = ({t, b, k}) => {
  const tCham = k('chấm');
  const diem = 6 * hien(t, tCham, 1.4) + 3 * hien(t, k('Số càng'), 1.2);
  return (
    <>
      <Svg>
        <g transform="translate(960 480)">
          <ThuocDiem diem={diem} dau={C.b_0} cuoi={C.b_10} kim={hien(t, tCham, 0.4)} />
        </g>
      </Svg>
      <Nhan t={t} at={k('Số càng')} x={960} y={740} text={C.b_soCang} nen={NAVY} co={40} />
    </>
  );
};

const c47: Bang = ({t, b, k}) => {
  const tBung = k('bùng');
  const pBung = hien(t, tBung, 0.6);
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={330} cy={560}>
          <Nguoi x={330} y={470} s={1.4} mau="#8fb3d9" />
        </NhomNay>
        <g opacity={hien(t, tBung - 0.6, 0.5)}>
          <path d="M 700 620 H 1380" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
          <g transform="translate(740 620)">
            <VienThuoc s={0.8} />
          </g>
          <g transform="translate(1340 620)">
            <VienThuoc s={0.8} />
          </g>
          <path d={`M 900 620 L 980 ${620 - 200 * pBung} L 1060 620`} fill="#f6c0ad" stroke={DO} strokeWidth={7} strokeLinejoin="round" opacity={pBung} />
        </g>
        <NhomNay t={t} at={k('chỉnh')} cx={1640} cy={560}>
          <g transform="translate(1640 520)">
            <BacSi s={0.8} />
          </g>
        </NhomNay>
      </Svg>
      <The t={t} at={k('nói đúng')} x={520} y={240} w={760} h={140} nen="#ffffff" vien="#f3cf9c">
        <Chu text={C.b_noiDung} co={50} mau={CAM} />
      </The>
      <Nhan t={t} at={tBung + 0.3} x={1040} y={720} text={C.b_bungLen} nen={NAVY} co={34} />
      <Nhan t={t} at={k('chỉnh') + 0.2} x={1640} y={760} text={C.b_chinhLieu} nen={XANH_LA} co={32} />
    </>
  );
};

export const BANG_B2: Record<string, Bang> = {'c2-1': c21, 'c2-2': c22, 'c2-3': c23, 'c2-4': c24, 'c2-5': c25, 'c2-6': c26};
export const BANG_B4: Record<string, Bang> = {'c4-1': c41, 'c4-2': c42, 'c4-3': c43, 'c4-4': c44, 'c4-5': c45, 'c4-6': c46, 'c4-7': c47};
