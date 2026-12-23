/* Tám cảnh Chương 5 "Chẩn đoán" của khe D (c5-1 … c5-8). Mỗi cảnh một bảng (ve-chung.tsx: Bang): phòng khám/phòng xét nghiệm/phòng siêu âm có bác sĩ và người bệnh hoàn chỉnh,
   vật hiện đúng lúc có SFX (tick/snap) theo k('cụm'). Hai cảnh mềm c5-7 (sinh thiết) và c5-8 (không phải dấu chấm hết) không có SFX vui: hình nhẹ nhàng. Chữ ở chu-d.ts. */
import {GanVe} from './vat-gan-2d';
import {CHU_D as C} from './chu-d';
import {
  BacSi, BangKep, BanLamViec, Bung, DauDo, GheDon, GiaOng, GiuongKham, IcDo, IcGiotMau, IcKeHoach, IcKinhHV, IcSongAm, KinhHienVi, ManDoXo, ManSieuAm, MayYTe, NGHI, OngMau, Phieu, SongLan,
  ThuocDay, VongKinh, VongLup, XANH_YTE, tayToi, tron,
} from './vat-d';
import {CAM, DO, NAVY, XANH_LA, Nhan, NhomNay, MuiTen, Svg, The, hien, nay, type Bang} from './ve-chung';
import {Bui, NguoiDung, NguoiNam, NhanMinhHoa, Phong, TheThongTin, viTriTay} from './ve-giau';

const SAN = 872;
const tho = (t: number) => Math.sin(t * 1.4);
const lac = (t: number, p = 0.9, bien = 2.5) => bien * Math.sin(t * p);

/* ---------------- c5-1: thường không triệu chứng; phát hiện qua xét nghiệm máu và chẩn đoán hình ảnh ---------------- */
const c51: Bang = ({t, k}) => {
  const tXn = k('xét nghiệm');
  const tHa = k('chẩn đoán');
  const tKhong = k('không có');
  const nang = hien(t, tXn, 0.7);
  const man = hien(t, tHa, 0.6);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} dongHo mo={0.1} />
        {/* người bệnh trông khoẻ, mỉm cười */}
        <NhomNay t={t} at={tKhong} cx={330} cy={620}>
          <g transform={`translate(330 ${SAN})`}>
            <NguoiDung s={1.05} ao="#e9a48e" quan="#5b6478" toc="nu" mat="vui" tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
          </g>
        </NhomNay>
        {/* bàn xét nghiệm + giá ống */}
        <g transform={`translate(950 ${SAN})`}>
          <BanLamViec rong={470} cao={230} />
        </g>
        <g transform={`translate(1030 ${SAN - 226})`}>
          <BangKep w={110} h={140} xoay={8} />
        </g>
        <g transform={`translate(930 ${SAN - 226}) scale(1.25)`}>
          <GiaOng n={5} nang={2} nangDo={nang} t={t} />
        </g>
        {/* máy siêu âm */}
        <g transform={`translate(1530 ${SAN}) scale(0.85)`}>
          <MayYTe man={<g opacity={0.25 + 0.75 * man}><ManSieuAm t={t} mo={0.5} hien={man} /></g>} />
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.55} seed={41} toc={8} />
      </Svg>
      <Nhan t={t} at={tKhong} x={330} y={285} text={C.d_khongTrieuChung} nen={XANH_LA} co={34} />
      <TheThongTin t={t} at={tXn} x={730} y={226} w={470} tieuDe={C.d_xetNghiemMau} mau="#c9392e" bieuTuong={<IcGiotMau />} coTieuDe={42} />
      <TheThongTin t={t} at={tHa} x={1290} y={236} w={500} tieuDe={C.d_chanDoanHinhAnh} mau={NAVY} bieuTuong={<IcSongAm />} coTieuDe={42} />
    </>
  );
};

/* ---------------- c5-2: men gan tăng; men gan bình thường chưa chắc là gan không sao ---------------- */
const c52: Bang = ({t, k}) => {
  const tMen = k('men gan');
  const tChua = k('chưa chắc');
  const tNhung = k('nhưng');
  const cao = hien(t, tMen + 0.1, 0.5);
  const ve = hien(t, tNhung + 0.5, 0.9); // marker chuyển về vùng bình thường
  const pos = 0.84 + (0.42 - 0.84) * ve;
  const dau = ve > 0.6;
  const tPhieu = tMen - 0.6;
  const W = 428;
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} tuong="#e6f1ed" mo={0.1} />
        {/* kệ bình thí nghiệm trên tường */}
        <g transform="translate(110 300)">
          <rect x={0} y={90} width={460} height={12} rx={5} fill="#b9834f" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${60 + i * 110} 90)`}>
              <path d="M -26 0 L -10 -56 L 10 -56 L 26 0 Z" fill={['#bfe0f2', '#f6d9a8', '#d6ecc8', '#f2c1b8'][i]} stroke="#9fb6c7" strokeWidth={3} />
              <rect x={-12} y={-72} width={24} height={18} rx={4} fill="#cfd8de" />
            </g>
          ))}
        </g>
        {/* bàn + giá ống */}
        <g transform={`translate(880 ${SAN})`}>
          <BanLamViec rong={500} cao={230} />
        </g>
        <g transform={`translate(930 ${SAN - 226}) scale(1.2)`}>
          <GiaOng n={5} t={t} />
        </g>
        <g transform={`translate(760 ${SAN - 226})`}>
          <rect x={-40} y={-24} width={80} height={24} rx={6} fill="#dfe6ea" stroke="#b6c2ca" strokeWidth={3} />
          <rect x={-30} y={-70} width={60} height={46} rx={8} fill="#fffdf8" stroke="#b6c2ca" strokeWidth={3} />
          <rect x={-20} y={-60} width={40} height={10} rx={4} fill="#bfe0f2" />
        </g>
        {/* kỹ thuật viên */}
        <g transform={`translate(430 ${SAN})`}>
          <BacSi s={1.05} toc="nam" mat="binh" tayT={NGHI} tayP={tron(NGHI, tayToi(1, 430, SAN, 1.05, 640, 575), hien(t, tMen - 0.4, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        <g transform={`translate(652 ${590 + 3 * Math.sin(t * 2)}) rotate(-12) scale(0.9)`} opacity={hien(t, tMen - 0.4, 0.5)}>
          <OngMau muc={0.7} />
        </g>
        {/* phiếu kết quả */}
        <g transform="translate(1250 210)" opacity={hien(t, tPhieu, 0.5)}>
          <Phieu w={500} h={520} xoay={-1.2}>
            <text x={26} y={96} fontSize={36} fontWeight={900} fill={NAVY} fontFamily="inherit">
              {C.d_phieuKq}
            </text>
            <text x={26} y={170} fontSize={44} fontWeight={900} fill={DO} fontFamily="inherit" opacity={hien(t, tMen, 0.3)}>
              {C.d_menGan}
            </text>
            <g transform="translate(36 206)">
              <rect width={W} height={38} rx={19} fill="#e8e1d2" />
              <rect x={W * 0.25} width={W * 0.37} height={38} fill="#bfe3b4" />
              <rect x={W * 0.62} width={W * 0.38} height={38} rx={19} fill="#f4b8aa" />
              <rect x={W * 0.62} width={W * 0.2} height={38} fill="#f4b8aa" />
              <g transform={`translate(${W * pos} ${19 - 6 * Math.sin(t * 3) * (1 - ve)})`} opacity={cao}>
                <circle r={26} fill={dau ? XANH_LA : DO} stroke="#fff" strokeWidth={6} />
                <path d="M 0 -50 L 0 -34" stroke={dau ? XANH_LA : DO} strokeWidth={0} />
              </g>
            </g>
            <text x={26} y={340} fontSize={40} fontWeight={900} fill={DO} fontFamily="inherit" opacity={cao * (1 - ve)}>
              {C.d_menTang}
            </text>
            <text x={26} y={340} fontSize={40} fontWeight={900} fill={XANH_LA} fontFamily="inherit" opacity={ve}>
              {C.d_menBinhThuong}
            </text>
            {[400, 440, 480].map((y, i) => (
              <rect key={y} x={26} y={y} width={300 - i * 60} height={10} rx={5} fill="#e3d6bf" opacity={0.7} />
            ))}
          </Phieu>
        </g>
        {/* dấu hỏi lớn */}
        <NhomNay t={t} at={tChua} cx={1730} cy={270}>
          <g transform="translate(1730 270)">
            <circle r={58} fill={CAM} stroke="#fff" strokeWidth={8} />
            <text textAnchor="middle" dominantBaseline="central" y={4} fontSize={84} fontWeight={900} fill="#fff" fontFamily="inherit">
              ?
            </text>
          </g>
        </NhomNay>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={42} toc={8} />
      </Svg>
      <Nhan t={t} at={tChua} x={1500} y={800} text={C.d_chuaChac} nen={CAM} co={38} />
    </>
  );
};

/* ---------------- c5-3: siêu âm thấy mỡ trong gan; thường không cho biết viêm hay xơ hoá ---------------- */
const c53: Bang = ({t, k}) => {
  const tMo = k('mỡ');
  const tKhong = k('không cho');
  const tViem = k('viêm');
  const tXo = k('xơ hoá');
  const px = 450 + 16 * Math.sin(t * 0.9);
  const mo = 0.25 + 0.65 * hien(t, tMo, 0.8);
  const vong = hien(t, tMo, 0.5) * (1 - hien(t, tMo + 1.6, 0.6));
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} dongHo tuong="#dfece9" mo={0.1} />
        {/* giường + người bệnh nằm */}
        <g transform="translate(150 700)">
          <GiuongKham />
          <NguoiNam t={t} tuThe="ngua" ao="#cfe3d0" chan="#cfe3d0" toc="nam" mat="binh" dauCao={0.7} />
        </g>
        {/* dây đầu dò (sau bác sĩ) */}
        <path d={`M ${px + 8} 548 C 560 420 900 780 1186 654`} fill="none" stroke="#4b4f58" strokeWidth={7} strokeLinecap="round" />
        <g transform={`translate(${px} ${628 + 3 * Math.sin(t * 1.6)})`}>
          <DauDo goc={-8} cap={false} />
        </g>
        {/* bác sĩ siêu âm */}
        <g transform={`translate(620 ${SAN})`}>
          <BacSi s={0.95} toc="nu" mat="binh" tayT={tayToi(-1, 620, SAN, 0.95, px + 4, 566 + 3 * Math.sin(t * 1.6))} tayP={[28, 40]} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        {/* máy siêu âm + màn hình */}
        <g transform={`translate(1030 ${SAN}) scale(1.15)`}>
          <MayYTe man={<ManSieuAm t={t} mo={mo} />} />
        </g>
        {/* vòng nháy quanh vùng gan trên màn hình */}
        <g transform={`translate(1030 ${SAN - 430 * 1.15}) scale(1.15)`} opacity={vong}>
          <ellipse cx={-30} cy={-6} rx={118 + 8 * Math.sin(t * 5)} ry={72 + 5 * Math.sin(t * 5)} fill="none" stroke="#f6c24a" strokeWidth={5} strokeDasharray="10 8" />
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={43} toc={8} />
      </Svg>
      <TheThongTin
        t={t}
        at={k('siêu âm')}
        x={1290}
        y={236}
        w={560}
        tieuDe={C.d_sieuAmGan}
        mau={NAVY}
        bieuTuong={<IcSongAm />}
        coTieuDe={46}
        coDong={36}
        dong={[
          {text: C.d_thayMo, at: tMo, mau: XANH_LA},
          {text: C.d_khongBiet, at: tKhong, mau: '#6f7480'},
          {text: C.d_viemHoi, at: tViem, mau: '#6f7480'},
          {text: C.d_xoHoaHoi, at: tXo, mau: '#6f7480'},
        ]}
      />
      <NhanMinhHoa t={t} at={tMo} x={1290} y={840} />
    </>
  );
};

/* ---------------- c5-4: điểm số FIB-4 tính từ xét nghiệm máu thường quy ---------------- */
const c54: Bang = ({t, k}) => {
  const tXo = k('xơ hoá');
  const tDiem = k('điểm số');
  const tXn = k('xét nghiệm');
  const tGoi = k('gọi là');
  const kim = -64 + 86 * hien(t, tDiem + 0.2, 1.4) + 5 * Math.sin(t * 3) * hien(t, tDiem + 1.4, 0.3);
  const clip = viTriTay(-1, [26, 60]);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} dongHo tuong="#f1ead8" mo={0.08} />
        {/* ghế + người bệnh ngồi */}
        <g transform={`translate(1700 ${SAN})`}>
          <GheDon s={1.25} />
        </g>
        <g transform={`translate(1700 ${SAN})`}>
          <NguoiDung s={0.95} ngoi ao="#9fc79a" quan="#6b5b73" toc="ong" mat="binh" tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.7, 2)} />
        </g>
        {/* bác sĩ cầm bảng kẹp, chỉ về phía thẻ */}
        <g transform={`translate(300 ${SAN})`}>
          <BacSi s={1.05} toc="nu" mat="binh" tayT={[26, 60]} tayP={tron(NGHI, [88, 6], hien(t, tDiem - 0.4, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)}>
            <g transform={`translate(${clip.hx} ${clip.hy + 6}) rotate(-10) scale(0.85)`}>
              <BangKep w={110} h={140} />
            </g>
          </BacSi>
        </g>
        <MuiTen t={t} at={tDiem + 0.6} x1={990} y1={520} x2={1076} y2={520} mau={CAM} w={9} d={0.5} />
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={44} toc={8} />
      </Svg>
      {/* thẻ trái: gan có xơ hoá hay chưa */}
      <The t={t} at={tXo} x={1090} y={310} w={420} h={400} tam="tren" xoay={0.6}>
        <div style={{fontSize: 40, fontWeight: 900, color: NAVY}}>{C.d_xoHoaHoi}</div>
        <svg width={360} height={230} viewBox="-180 -115 360 230" style={{marginTop: 4}}>
          <g transform={`translate(0 ${2 * Math.sin(t * 1.5)})`}>
            <GanVe s={0.8} mo={0.15} xo={0.85} />
          </g>
        </svg>
        <div style={{fontSize: 33, fontWeight: 800, color: NAVY, lineHeight: 1.2}}>{C.d_danhGiaXoHoa}</div>
      </The>
      {/* thẻ phải: điểm số từ xét nghiệm máu */}
      <The t={t} at={tDiem} x={520} y={310} w={470} h={400} tam="tren" xoay={-0.6}>
        <div style={{fontSize: 40, fontWeight: 900, color: NAVY, opacity: 1 - hien(t, tGoi, 0.3)}}>{C.d_diemSo}</div>
        <div style={{position: 'absolute', top: 18, left: 0, right: 0, fontSize: 64, fontWeight: 900, color: CAM, opacity: hien(t, tGoi, 0.4), transform: `scale(${0.8 + 0.2 * nay(t, tGoi, 0.5)})`}}>{C.d_fib4}</div>
        <svg width={410} height={200} viewBox="-205 -100 410 200" style={{marginTop: 10}}>
          <g transform="translate(-130 40)" opacity={hien(t, tXn, 0.5)}>
            {[-34, 0, 34].map((x, i) => (
              <g key={x} transform={`translate(${x} ${-4 * Math.sin(t * 2 + i)})`}>
                <OngMau muc={0.55 + 0.1 * i} />
              </g>
            ))}
          </g>
          <path d="M -70 -10 H -10" stroke={CAM} strokeWidth={9} strokeLinecap="round" opacity={hien(t, tDiem + 0.4, 0.4)} />
          <path d="M -26 -28 L -6 -10 L -26 8" fill="none" stroke={CAM} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={hien(t, tDiem + 0.4, 0.4)} />
          <g transform="translate(110 30)">
            <path d="M -80 0 A 80 80 0 0 1 80 0" fill="none" stroke="#e3d6bf" strokeWidth={22} strokeLinecap="round" />
            <path d="M -80 0 A 80 80 0 0 1 -27 -75" fill="none" stroke="#7fc06f" strokeWidth={22} strokeLinecap="round" />
            <path d="M -27 -75 A 80 80 0 0 1 27 -75" fill="none" stroke="#f6c24a" strokeWidth={22} />
            <path d="M 27 -75 A 80 80 0 0 1 80 0" fill="none" stroke="#e0623d" strokeWidth={22} strokeLinecap="round" />
            <g transform={`rotate(${kim})`}>
              <path d="M 0 0 L 0 -66" stroke={NAVY} strokeWidth={9} strokeLinecap="round" />
            </g>
            <circle r={13} fill={NAVY} />
          </g>
        </svg>
        <div style={{fontSize: 32, fontWeight: 800, color: NAVY, lineHeight: 1.2, opacity: hien(t, tXn, 0.4)}}>{C.d_tuXetNghiem}</div>
      </The>
      <NhanMinhHoa t={t} at={tXo} x={1090} y={740} />
    </>
  );
};

/* ---------------- c5-5: đo độ xơ cứng gan bằng siêu âm đặc biệt, không cần mổ ---------------- */
const c55: Bang = ({t, k}) => {
  const tXem = k('xem kỹ');
  const tDo = k('đo độ');
  const tXo = k('xơ cứng');
  const tDacBiet = k('đặc biệt');
  const tMo = k('không cần');
  const px = 1440 - 12 * Math.sin(t * 0.8);
  const song = hien(t, tDo, 0.5);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh={false} cay={false} tuong="#e6f0f5" mo={0.1} />
        {/* máy đo độ xơ cứng */}
        <g transform={`translate(400 ${SAN}) scale(0.95)`}>
          <MayYTe man={<ManDoXo t={t} muc={0.4 + 0.12 * hien(t, tDo + 0.6, 1)} />} />
        </g>
        {/* giường (lật gương: đầu giường bên phải) + người nằm */}
        <g transform="translate(1740 700) scale(-1 1)">
          <GiuongKham />
          <NguoiNam t={t} tuThe="ngua" ao="#f2d9a8" chan="#f2d9a8" toc="ba" mat="binh" dauCao={0.7} />
        </g>
        {/* dây đầu dò */}
        <path d={`M ${px + 6} 548 C 1420 440 980 500 720 640 C 640 690 580 700 529 691`} fill="none" stroke="#4b4f58" strokeWidth={7} strokeLinecap="round" />
        <g transform={`translate(${px} ${628 + 2 * Math.sin(t * 1.6)})`}>
          <DauDo goc={8} kieu="xo" cap={false} />
        </g>
        <g transform={`translate(${px} 630)`} opacity={song}>
          <SongLan t={t} n={3} r0={16} r1={110} mau="#f0a24a" w={6} toc={0.9} cung={130} huong={90} />
        </g>
        {/* bác sĩ */}
        <g transform={`translate(1270 ${SAN})`}>
          <BacSi s={0.95} toc="nam" mat="binh" tayT={[24, 44]} tayP={tron([24, 44], tayToi(1, 1270, SAN, 0.95, px + 4, 566), hien(t, tXem, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        {/* kính lúp: sóng cắt lan trong gan */}
        <path d={`M ${px - 40} 600 C ${px - 140} 560 1250 520 1160 470`} fill="none" stroke="#c9b894" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" opacity={hien(t, tXo, 0.5)} />
        <g transform="translate(1010 410)" opacity={hien(t, tXo - 0.2, 0.5)}>
          <VongLup r={140}>
            <g transform={`translate(0 ${2 * Math.sin(t * 1.4)})`}>
              <GanVe s={0.62} mo={0.2} xo={0.55} />
            </g>
            <g transform="translate(-120 -4)">
              <SongLan t={t} n={4} r0={10} r1={190} mau="#f0a24a" w={6} toc={0.5} />
            </g>
          </VongLup>
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={45} toc={8} />
      </Svg>
      <TheThongTin t={t} at={tDo - 0.3} x={80} y={196} w={610} tieuDe={C.d_doXoCung} mau={NAVY} bieuTuong={<IcDo />} coTieuDe={44} />
      <Nhan t={t} at={tDacBiet} x={1010} y={215} text={C.d_sieuAmDacBiet} nen={NAVY} co={34} />
      <Svg>
        <NhomNay t={t} at={tMo} cx={1560} cy={320} d={0.6}>
          <g transform="translate(1560 320)">
            <rect x={-190} y={-40} width={380} height={80} rx={40} fill={XANH_LA} />
            <g transform="translate(-140 0) scale(0.55)">
              <path d="M -30 24 L 24 -30 L 34 -20 L -20 34 Z" fill="#e9edf1" stroke="#fff" strokeWidth={4} />
              <circle r={44} fill="none" stroke="#fff" strokeWidth={9} />
              <path d="M -32 -32 L 32 32" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
            </g>
            <text x={42} y={2} textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill="#fff" fontFamily="inherit">
              {C.d_khongCanMo}
            </text>
          </g>
        </NhomNay>
      </Svg>
      <NhanMinhHoa t={t} at={tXo} x={760} y={740} />
    </>
  );
};

/* ---------------- c5-6: không phải ai cũng cần đo; cân nhắc nếu tiểu đường type 2, béo bụng kèm yếu tố nguy cơ ---------------- */
const c56: Bang = ({t, k}) => {
  const tKhong = k('không phải');
  const tCanNhac = k('cân nhắc');
  const tTieu = k('tiểu đường');
  const tBeo = k('béo bụng');
  const tThem = k('thêm yếu tố');
  const dang = hien(t, tCanNhac, 0.8);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 90, y: 210, w: 260, h: 220}} den={null} tranh={false} cay={false} tuong="#f5e8cf" mo={0.1} />
        {/* bác sĩ + người bệnh */}
        <g transform={`translate(470 ${SAN})`}>
          <BacSi s={1} toc="nu" mat="binh" tayT={NGHI} tayP={tron(NGHI, [70 + 8 * Math.sin(t * 1.6), 28], dang)} tho={tho(t)} dauNghieng={lac(t, 0.8, 2)} />
        </g>
        <g transform={`translate(900 ${SAN})`}>
          <NguoiDung s={1} ao="#7fa7d4" quan="#4f5d75" toc="nam" mat="lo" tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.7, 2)}>
            <Bung ao="#7fa7d4" co={1.08} />
            <g opacity={hien(t, tBeo, 0.5)} transform={`translate(0 -246) scale(1.05)`}>
              <ThuocDay r={92} />
            </g>
          </NguoiDung>
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={46} toc={8} />
      </Svg>
      <Nhan t={t} at={tKhong} x={690} y={196} text={C.d_khongPhaiAiCung} nen={NAVY} co={44} />
      <Nhan t={t} at={tCanNhac} x={470} y={296} text={C.d_bacSiCanNhac} nen={XANH_LA} co={32} />
      <TheThongTin t={t} at={tTieu} x={1250} y={250} w={590} tieuDe={C.d_tieuDuong} mau="#2c6fb0" bieuTuong={<IcDuong2 />} coTieuDe={46} />
      <TheThongTin
        t={t}
        at={tBeo}
        x={1250}
        y={480}
        w={590}
        tieuDe={C.d_beoBung}
        mau={CAM}
        bieuTuong={
          <g transform="scale(0.5) translate(0 20)">
            <ThuocDay r={70} />
          </g>
        }
        coTieuDe={46}
        coDong={34}
        dong={[{text: C.d_themYeuTo, at: tThem}]}
      />
    </>
  );
};
const IcDuong2 = () => (
  <g>
    <rect x={-24} y={-36} width={48} height={72} rx={10} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <rect x={-16} y={-28} width={32} height={22} rx={4} fill="#cfe8f0" />
    <circle cx={0} cy={14} r={9} fill={CAM} />
  </g>
);

/* ---------------- c5-7: sinh thiết gan, chỉ một số trường hợp (cảnh mềm, không SFX vui) ---------------- */
const c57: Bang = ({t, k}) => {
  const tSinh = k('sinh thiết');
  const tCachDuyNhat = k('cách duy nhất');
  const tChungMinh = k('chứng minh');
  const tMuc = k('mức độ');
  const tCan = k('thấy cần');
  const nhin = hien(t, tCachDuyNhat, 0.8);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 120, y: 190, w: 240, h: 200}} den={null} tranh={false} cay={false} tuong="#f3e4c9" mo={0.1} />
        {/* bác sĩ nói chuyện nhẹ nhàng */}
        <g transform={`translate(330 ${SAN})`}>
          <BacSi s={1.02} toc="nam" mat="binh" tayT={NGHI} tayP={tron(NGHI, [52, 40], hien(t, tCan - 0.4, 1))} tho={tho(t)} dauNghieng={lac(t, 0.7, 3)} />
        </g>
        {/* người bệnh ngồi ghế */}
        <g transform={`translate(760 ${SAN})`}>
          <GheDon s={1.2} />
        </g>
        <g transform={`translate(760 ${SAN})`}>
          <NguoiDung s={0.95} ngoi ao="#e9a48e" quan="#5b6478" toc="nu" mat="binh" tayT={NGHI} tayP={NGHI} tho={tho(t)} dauNghieng={lac(t, 0.6, 2)} />
        </g>
        {/* bàn + kính hiển vi + tiêu bản */}
        <g transform={`translate(1690 ${SAN})`}>
          <BanLamViec rong={360} cao={230} />
        </g>
        <g transform={`translate(1700 ${SAN - 228})`}>
          <KinhHienVi s={1} />
        </g>
        <g transform={`translate(1580 ${SAN - 228})`}>
          <rect x={-34} y={-6} width={68} height={12} rx={3} fill="#e9f5fb" stroke="#9bb7c7" strokeWidth={3} />
          <rect x={-18} y={-4} width={28} height={8} rx={2} fill="#f3c6c0" />
        </g>
        {/* nối kính hiển vi với vòng kính */}
        <path d="M 1668 400 C 1580 380 1520 420 1440 456" fill="none" stroke="#c9b894" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" opacity={nhin} />
        <g transform="translate(1300 450)" opacity={nhin}>
          <VongKinh r={128} t={t} mo={0.55} viem={0.5 * hien(t, tChungMinh, 0.8)} />
        </g>
        <Bui t={t} so={12} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4} op={0.5} seed={47} toc={5} />
      </Svg>
      <TheThongTin t={t} at={tSinh} x={520} y={190} w={590} tieuDe={C.d_sinhThiet} mau={NAVY} bieuTuong={<IcKinhHV />} coTieuDe={46} coDong={34} dong={[{text: C.d_motSoTruongHop, at: tSinh + 0.6}]} />
      <Nhan t={t} at={tChungMinh} x={1260} y={650} text={C.d_chungMinh} nen={NAVY} co={32} />
      <Nhan t={t} at={tMuc} x={1260} y={718} text={C.d_mucDoNang} nen={XANH_YTE} co={32} />
      <NhanMinhHoa t={t} at={tCachDuyNhat} x={1000} y={800} />
    </>
  );
};

/* ---------------- c5-8: không phải dấu chấm hết; bắt đầu chăm sóc gan cùng bác sĩ (cảnh mềm) ---------------- */
const c58: Bang = ({t, k}) => {
  const tKhong = k('không phải');
  const tLuc = k('lúc');
  const tDau = k('đầu');
  const tCham = k('chăm sóc');
  const song = hien(t, tLuc, 0.8);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 130, y: 180, w: 280, h: 230}} den={null} tranh={false} cay={false} tuong="#f6e6cc" mo={0.1} />
        {/* hai người ngồi cạnh nhau */}
        <g transform={`translate(520 ${SAN})`}>
          <GheDon s={1.35} />
        </g>
        <g transform={`translate(860 ${SAN})`}>
          <GheDon s={1.35} mau="#b9834f" dem="#8fb3a2" />
        </g>
        <g transform={`translate(520 ${SAN})`}>
          <BacSi s={1.12} ngoi toc="nu" mat={song > 0.5 ? 'vui' : 'binh'} tayT={NGHI} tayP={tron(NGHI, tayToi(1, 520, SAN, 1.12, 690, 690, 70), hien(t, tDau - 0.5, 0.8))} tho={tho(t)} dauNghieng={lac(t, 0.7, 3)} />
        </g>
        <g transform={`translate(860 ${SAN})`}>
          <NguoiDung s={1.12} ngoi ao="#9fc79a" quan="#6b5b73" toc="ong" mat={song > 0.5 ? 'vui' : 'binh'} tayT={NGHI} tayP={NGHI} tho={tho(t + 1)} dauNghieng={lac(t, 0.6, 2)} />
        </g>
        {/* bàn thấp + máy tính bảng */}
        <g transform={`translate(690 ${SAN})`}>
          <BanLamViec rong={600} cao={190} mau="#c99560" />
        </g>
        <g transform={`translate(690 ${SAN - 192}) rotate(-6) scale(1.2)`}>
          <rect x={-64} y={-12} width={128} height={12} rx={4} fill="#3a3f48" />
          <path d="M -50 -12 L -40 -52 L 40 -52 L 50 -12 Z" fill="#fffdf8" stroke="#3a3f48" strokeWidth={5} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={-28} y={-42 + i * 10} width={56 - i * 8} height={5} rx={2.5} fill="#cfd8de" />
          ))}
        </g>
        <Bui t={t} so={16} x0={80} x1={1840} y0={200} y1={880} mau="#fff6dc" r={4.5} op={0.6} seed={48} toc={5} />
      </Svg>
      <TheThongTin t={t} at={tKhong} an={tDau - 0.2} x={1040} y={250} w={780} tieuDe={C.d_khongChamHet} mau="#5f7fa6" bieuTuong={<DauChamHet />} coTieuDe={52} />
      <TheThongTin
        t={t}
        at={tDau}
        x={1040}
        y={230}
        w={780}
        tieuDe={C.d_keHoach}
        mau={XANH_LA}
        bieuTuong={<IcKeHoach />}
        coTieuDe={50}
        coDong={42}
        dong={[
          {text: C.d_anUong, at: tDau + 0.5},
          {text: C.d_vanDong, at: tDau + 1.0},
          {text: C.d_canNang, at: tDau + 1.5},
          {text: C.d_cungBacSi, at: tDau + 2.0, mau: XANH_LA},
        ]}
      />
      <Nhan t={t} at={tCham} x={1430} y={800} text={C.d_batDauCham} nen={XANH_LA} co={36} />
    </>
  );
};
const DauChamHet = () => (
  <g>
    <circle cx={-4} cy={14} r={11} fill={NAVY} />
    <path d="M -34 -22 L 30 -22" stroke={NAVY} strokeWidth={5} strokeLinecap="round" opacity={0} />
    <circle r={36} fill="none" stroke="#d9c9a8" strokeWidth={5} opacity={0} />
    <path d="M -30 -30 L 30 30" stroke={DO} strokeWidth={8} strokeLinecap="round" />
    <path d="M 30 -30 L -30 30" stroke={DO} strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const BANG_C5: Record<string, Bang> = {'c5-1': c51, 'c5-2': c52, 'c5-3': c53, 'c5-4': c54, 'c5-5': c55, 'c5-6': c56, 'c5-7': c57, 'c5-8': c58};
