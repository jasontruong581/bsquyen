/* Bảng cảnh của khe D: Chương 5 "Những điều đừng làm" và Chương 6 "Ai có nguy cơ, và phòng ngừa".
   Chương 5: mỗi cảnh một hình ẩn dụ lớn bị gạch chéo đỏ lớn; cảnh cuối là việc đúng (115). Chương 6: đồng hồ huyết áp, dàn chín biểu tượng, đường mạch tới não, vòng 82-90%, cầu thang việc làm được, người hỏi bác sĩ. */
import {CHU_D as D} from './chu-d';
import {BacSiDon, BanTay, AnHuyet, BatChao, ChichNgon, ChuGiua, CocNuoc, DauCheoLon, DienThoai, DongHoAp, DongHoCat, GiayNhau, IconBia, IconCan, IconDuong, IconGiay, IconMoMau, IconMuoi, IconNgoi, IconRauHat, IconThuocLa, IconTia, IconTim, KhungVideo, LoThuoc, OngCang, Tai, ViThuoc} from './vat-d';
import {CAM, CHU_PHU, DauTich, DO, FONT, MuiTen, NAVY, Nguoi, Nhan, NhomNay, Svg, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';
import {CucMau, MachVo, MAU_MAU, Nao} from './vat-nao';
import {diemTrenDuong} from './vat-nao';
import {clamp01, smooth} from '../../src/dai/the-gioi';

const COT = 1060; // cột chữ bên phải của Chương 5
const RONG_COT = 760;

/* ================= Chương 5 ================= */
const c51: Bang = ({t, b, e, k}) => {
  const u = clamp01((t - b) / (e - b)) * 0.85;
  const tBang = k('bằng chứng');
  const tQuy = k('quý nhất');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={520} cy={540}>
          <g transform={`translate(520 540) rotate(-4) scale(1.15)`}>
            <GiayNhau />
          </g>
        </NhomNay>
        {[[230, 270, 130, 12], [830, 300, 100, -14], [790, 800, 110, 8]].map(([x, y, s, r], i) => (
          <g key={i} opacity={hien(t, b + 0.6 + i * 0.25, 0.4)} transform={`translate(${x} ${y}) rotate(${r})`}>
            <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} fill={CAM}>?</text>
          </g>
        ))}
        <MuiTen t={t} at={k('làm mất')} x1={880} y1={540} x2={1150} y2={540} mau={DO} />
        <NhomNay t={t} at={b + 0.5} cx={1400} cy={540}>
          <g transform="translate(1400 540) scale(1.7)">
            <DongHoCat u={u} />
          </g>
        </NhomNay>
      </Svg>
      <ChuGiua t={t} at={b + 0.4} x={520} y={450} text={D.d_meo} co={52} w={500} />
      <ChuGiua t={t} at={tBang} x={520} y={540} text={D.d_khongBang} co={38} mau={CHU_PHU} w={500} />
      <Nhan t={t} at={tQuy} x={1400} y={870} text={D.d_thoiGianQuy} nen={CAM} co={38} />
    </>
  );
};

const c52: Bang = ({t, b, k}) => {
  const tTay = b + 0.2;
  const tChich = k('chích');
  const tTai = k('đầu tai');
  const tX = k('cho chảy');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tTay} cx={380} cy={560}>
          <g transform="translate(380 590) scale(1.3)">
            <ChichNgon p={hien(t, tChich, 0.5)} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tTai} cx={800} cy={560}>
          <g transform="translate(770 560) scale(1.3)">
            <Tai p={hien(t, tTai + 0.3, 0.5)} />
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tX} x={580} y={570} r={320} />
      </Svg>
      <ChuGiua t={t} at={tChich} x={COT} y={300} w={RONG_COT} canh="trai" text={D.d_chich} co={56} />
      <ChuGiua t={t} at={k('không giúp')} x={COT} y={470} w={RONG_COT} canh="trai" text={D.d_chichPhu} co={40} mau={DO} dam={700} />
      <ChuGiua t={t} at={k('theo bệnh')} x={COT} y={660} w={RONG_COT} canh="trai" text={D.d_nguonTamAnh} co={30} mau={CHU_PHU} dam={600} />
    </>
  );
};

const c53: Bang = ({t, b, k}) => {
  const tAn = k('ăn');
  const tUong = k('uống');
  const tX = k('kể cả');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tUong} cx={300} cy={580}>
          <g transform="translate(320 590) scale(2)">
            <CocNuoc />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tAn} cx={770} cy={640}>
          <g transform="translate(770 640) scale(1.9)">
            <BatChao t={t} />
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tX} x={590} y={560} r={330} />
      </Svg>
      <ChuGiua t={t} at={b + 0.3} x={COT} y={300} w={RONG_COT} canh="trai" text={D.d_anUong} co={56} />
      <ChuGiua t={t} at={k('rất dễ')} x={COT} y={500} w={RONG_COT} canh="trai" text={D.d_anUongPhu} co={50} mau={DO} />
    </>
  );
};

const c54: Bang = ({t, b, k}) => {
  const tThuoc = b + 0.3;
  const tX = k('uống');
  const tTac = k('tắc mạch');
  const tChay = k('chảy máu');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tThuoc} cx={330} cy={520}>
          <g transform="translate(330 520) scale(1.6) rotate(-8)">
            <ViThuoc />
          </g>
        </NhomNay>
        <NhomNay t={t} at={k('thuốc có')} cx={790} cy={560}>
          <g transform="translate(790 560) scale(1.7)">
            <LoThuoc />
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tX} x={590} y={560} r={330} />
        <NhomNay t={t} at={tTac} cx={1230} cy={640}>
          <g transform="translate(1230 640)">
            <line x1={-100} y1={0} x2={100} y2={0} stroke="#f0a59b" strokeWidth={30} strokeLinecap="round" />
            <CucMau s={0.9} p={1} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tChay} cx={1650} cy={640}>
          <g transform="translate(1650 600) scale(0.75)">
            <MachVo p={hien(t, tChay + 0.2, 0.8)} dai={300} />
          </g>
        </NhomNay>
        {hien(t, tChay, 0.3) > 0 && (
          <text x={1440} y={672} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill={CAM} opacity={hien(t, tTac + 0.4, 0.4)}>?</text>
        )}
      </Svg>
      <ChuGiua t={t} at={b + 0.3} x={COT} y={300} w={RONG_COT} canh="trai" text={D.d_thuoc} co={56} />
      <Nhan t={t} at={tTac + 0.2} x={1230} y={790} text={D.d_machTac} nen={NAVY} co={34} />
      <Nhan t={t} at={tChay + 0.2} x={1650} y={790} text={D.d_chayMau} nen={DO} co={34} />
    </>
  );
};

const c55: Bang = ({t, b, k}) => {
  const tAn = k('xoa bóp');
  const tX = k('ngồi chờ');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tAn} cx={560} cy={560}>
          <g transform="translate(560 660) scale(1.3)">
            <AnHuyet t={t} />
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tX} x={560} y={560} r={320} />
      </Svg>
      <ChuGiua t={t} at={tAn} x={COT} y={290} w={RONG_COT} canh="trai" text={D.d_xoaBop} co={56} />
      <ChuGiua t={t} at={k('cứu người')} x={COT} y={470} w={RONG_COT} canh="trai" text={D.d_trichDan} co={42} nghieng mau={NAVY} dam={700} />
      <ChuGiua t={t} at={k('các bác')} x={COT} y={680} w={RONG_COT} canh="trai" text={D.d_trichNguon} co={30} mau={CHU_PHU} dam={600} />
    </>
  );
};

/* ba biểu tượng nhỏ ở hàng "tất cả dấu chéo mờ đi" của c5-6 */
const c56: Bang = ({t, b, k}) => {
  const mo = 1 - 0.78 * hien(t, b + 0.15, 1.3);
  const tGoi = k('gọi');
  const tTich = k('115') + 0.5;
  const tTuHet = k('tự hết');
  const hang = [
    {x: 640, ve: <g transform="scale(0.28) translate(0 40)"><ChichNgon p={1} /></g>},
    {x: 900, ve: <g transform="scale(0.5)"><CocNuoc /></g>},
    {x: 1160, ve: <g transform="scale(0.55) rotate(-8)"><ViThuoc /></g>},
    {x: 1420, ve: <g transform="scale(0.3) translate(0 30)"><AnHuyet t={0} /></g>},
  ];
  return (
    <>
      <Svg>
        {hang.map((h, i) => (
          <g key={i} opacity={mo} transform={`translate(${h.x} 270)`}>
            {h.ve}
          </g>
        ))}
        {hang.map((h, i) => <DauCheoLon key={i} t={t} at={-1} x={h.x} y={270} r={74} op={mo} />)}
        <NhomNay t={t} at={tGoi} cx={560} cy={600}>
          <g transform="translate(560 600) scale(1.1)">
            <DienThoai t={t} />
          </g>
        </NhomNay>
        {hien(t, tTich, 0.3) > 0.5 && (
          <g transform={`translate(700 380) scale(${nay(t, tTich, 0.45)})`}>
            <DauTich x={0} y={0} r={78} />
          </g>
        )}
      </Svg>
      <ChuGiua t={t} at={b + 0.4} x={COT} y={380} w={800} canh="trai" text={D.d_viecDung} co={52} mau={CHU_PHU} />
      <ChuGiua t={t} at={tGoi} x={COT} y={450} w={800} canh="trai" text={D.d_goi} co={120} mau={XANH_LA} dam={900} />
      <ChuGiua t={t} at={tTuHet} x={COT} y={650} w={760} canh="trai" text={D.d_tuHet} co={44} mau={NAVY} />
    </>
  );
};

export const BANG_D5: Record<string, Bang> = {'c5-1': c51, 'c5-2': c52, 'c5-3': c53, 'c5-4': c54, 'c5-5': c55, 'c5-6': c56};

/* ================= Chương 6 ================= */
const c61: Bang = ({t, b, k}) => {
  const tCao = k('huyết áp cao');
  const u0 = smooth(clamp01((t - b - 0.2) / 3));
  const u = Math.min(0.97, 0.16 + 0.74 * u0 + (u0 > 0.95 ? 0.012 * Math.sin(t * 18) : 0));
  const tKenh = k('kênh đã');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={540} cy={470}>
          <g transform="translate(540 470)">
            <DongHoAp u={u} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tCao + 0.4} cx={540} cy={790}>
          <g transform="translate(540 800)">
            <OngCang t={t} u={u} />
          </g>
        </NhomNay>
        <g opacity={hien(t, tKenh, 0.5)} transform={`translate(${COT} 650)`}>
          <KhungVideo w={400} nhan={D.d_videoHa} tieuDe={D.d_videoHaTen} />
        </g>
      </Svg>
      <ChuGiua t={t} at={k('nguyên nhân')} x={COT} y={250} w={RONG_COT} canh="trai" text={D.d_huyetAp} co={58} />
      <ChuGiua t={t} at={k('thường không')} x={COT} y={440} w={RONG_COT} canh="trai" text={D.d_khongTrieuChung} co={42} mau={CAM} />
      <ChuGiua t={t} at={k('cdc')} x={COT} y={580} w={RONG_COT} canh="trai" text={D.d_nguonCdc} co={30} mau={CHU_PHU} dam={600} />
    </>
  );
};

const c62: Bang = ({t, b, k}) => {
  const ds = [
    {nhan: D.d_duong, at: k('đái tháo'), ve: <IconDuong />},
    {nhan: D.d_moMau, at: k('mỡ máu'), ve: <IconMoMau />},
    {nhan: D.d_benhTim, at: k('bệnh tim'), ve: <IconTim />},
    {nhan: D.d_thuocLa, at: k('hút thuốc'), ve: <IconThuocLa t={t} />},
    {nhan: D.d_thuaCan, at: k('thừa cân'), ve: <IconCan />},
    {nhan: D.d_itVanDong, at: k('ít vận'), ve: <IconNgoi />},
    {nhan: D.d_muoi, at: k('muối'), ve: <IconMuoi />},
    {nhan: D.d_biaRuou, at: k('rượu'), ve: <IconBia />},
  ];
  const tTia = k('cơn thiếu');
  return (
    <>
      <ChuGiua t={t} at={b + 0.2} x={480} y={205} w={760} text={D.d_yeuTo} co={50} />
      <Svg>
        {ds.map((x, i) => {
          const cx = 300 + (i % 4) * 440;
          const cy = i < 4 ? 390 : 690;
          return (
            <NhomNay key={i} t={t} at={x.at} cx={cx} cy={cy}>
              <g transform={`translate(${cx} ${cy}) scale(1.1)`}>{x.ve}</g>
            </NhomNay>
          );
        })}
        <NhomNay t={t} at={tTia} cx={900} cy={232}>
          <g transform="translate(900 236) scale(0.6)">
            <IconTia />
          </g>
        </NhomNay>
      </Svg>
      {ds.map((x, i) => (
        <Nhan key={i} t={t} at={x.at + 0.2} x={300 + (i % 4) * 440} y={i < 4 ? 535 : 860} text={x.nhan} nen={NAVY} co={34} />
      ))}
      <Nhan t={t} at={tTia + 0.2} x={1330} y={232} text={D.d_tia} nen={CAM} co={30} />
    </>
  );
};

const DUONG_MACH: [number, number][] = [[430, 680], [700, 680], [880, 600], [1090, 545], [1290, 520]];

const c63: Bang = ({t, b, k}) => {
  const tHep = k('bị hẹp');
  const tTim = k('bệnh tim');
  const tTroi = k('cục máu', 1);
  const dTroi = 3;
  const uA = smooth(clamp01((t - tTroi) / dTroi));
  const uB = smooth(clamp01((t - tTroi - 0.4) / dTroi));
  const [ax, ay] = diemTrenDuong(DUONG_MACH, 0.5 + 0.5 * uA);
  const [bx, by] = diemTrenDuong(DUONG_MACH, uB);
  const toi = smooth(clamp01((t - tTroi - dTroi * 0.7) / 1.2));
  const hat = [0, 1, 2, 3, 4, 5].map((i) => {
    const u = (((t * 0.2 + i / 6) % 1) + 1) % 1;
    return diemTrenDuong(DUONG_MACH, u);
  });
  const dd = DUONG_MACH.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={1500} cy={520}>
          <g transform="translate(1500 520) scale(1)">
            <Nao s={1} xam={toi * 0.8} />
          </g>
        </NhomNay>
        <g opacity={hien(t, b + 0.2, 0.6)}>
          <path d={dd} fill="none" stroke="#e58f84" strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
          <path d={dd} fill="none" stroke="#f0a59b" strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
          {hat.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={MAU_MAU} />)}
        </g>
        <NhomNay t={t} at={tHep} cx={880} cy={600}>
          <path d="M 800 590 C 840 548 920 548 960 584 L 940 600 C 900 572 860 572 826 604 Z" fill="#f2c14e" stroke="#d9a02e" strokeWidth={4} strokeLinejoin="round" />
          <path d="M 810 650 C 850 690 930 690 972 650 L 946 634 C 904 660 864 660 836 632 Z" fill="#f2c14e" stroke="#d9a02e" strokeWidth={4} strokeLinejoin="round" />
        </NhomNay>
        <NhomNay t={t} at={tTim} cx={330} cy={650}>
          <g transform="translate(330 650) scale(1.6)">
            <path d="M 0 66 C -104 -4 -72 -80 0 -36 C 72 -80 104 -4 0 66 Z" fill="#e58f84" stroke="#a8322b" strokeWidth={5} strokeLinejoin="round" />
          </g>
        </NhomNay>
        {hien(t, tHep + 0.3, 0.4) > 0 && uA < 1 && (
          <g transform={`translate(${ax} ${ay})`} opacity={1 - toi}>
            <CucMau s={0.75} p={hien(t, tHep + 0.3, 0.5)} />
          </g>
        )}
        {hien(t, tTim + 0.3, 0.4) > 0 && uB < 1 && (
          <g transform={`translate(${uB === 0 ? 330 : bx} ${uB === 0 ? 640 : by})`} opacity={1 - toi}>
            <CucMau s={0.85} p={hien(t, tTim + 0.3, 0.5)} />
          </g>
        )}
      </Svg>
      <ChuGiua t={t} at={b + 0.2} x={960} y={200} w={1500} text={D.d_tuMachHep} co={52} />
      <Nhan t={t} at={tHep + 0.4} x={880} y={760} text={D.d_machHep} nen={CAM} co={32} />
      <Nhan t={t} at={tTim + 0.4} x={330} y={820} text={D.d_tim} nen={NAVY} co={32} />
      <Nhan t={t} at={k('video ngắn')} x={1330} y={820} text={D.d_chipCuc} nen={NAVY} co={30} />
    </>
  );
};

const c64: Bang = ({t, b, k}) => {
  const R = 270;
  const tKs = k('kiểm soát');
  const t82 = k('82');
  const t90 = k('90');
  const p1 = ve(t, tKs, 1.6);
  const p2 = ve(t, t90 - 0.4, 0.8);
  const goc = (f: number) => `rotate(${-90 + 360 * f})`;
  return (
    <>
      <Svg>
        <NhomNay t={t} at={b + 0.1} cx={560} cy={540}>
          <g transform="translate(560 540)">
            <circle r={R} fill="none" stroke="#e8dfcf" strokeWidth={72} />
            <circle r={R} fill="none" stroke="#9fd0a7" strokeWidth={72} pathLength={1} strokeDasharray={`${0.82 * p1} 2`} transform={goc(0)} />
            <circle r={R} fill="none" stroke={XANH_LA} strokeWidth={72} pathLength={1} strokeDasharray={`${0.08 * p2} 2`} transform={goc(0.82)} />
          </g>
        </NhomNay>
      </Svg>
      <div style={{position: 'absolute', left: 560 - 230, top: 540 - 58, width: 460, whiteSpace: 'nowrap', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 92, lineHeight: 1.2, color: XANH_LA, opacity: hien(t, t82, 0.5)}}>{D.d_so8290}</div>
      <ChuGiua t={t} at={tKs} x={COT + 40} y={300} w={RONG_COT} canh="trai" text={D.d_kiemSoat} co={56} />
      <ChuGiua t={t} at={k('rất nhiều')} x={COT + 40} y={480} w={RONG_COT} canh="trai" text={D.d_phongNgua} co={46} mau={XANH_LA} />
      <ChuGiua t={t} at={k('theo viện')} x={COT + 40} y={620} w={RONG_COT} canh="trai" text={D.d_nguonNhlbi} co={30} mau={CHU_PHU} dam={600} />
    </>
  );
};

const c65: Bang = ({t, b, k}) => {
  const buoc = [
    {nhan: D.d_v1, at: k('đo huyết'), ve: <g transform="scale(0.36)"><DongHoAp u={0.3} /></g>, cheo: false},
    {nhan: D.d_v2, at: k('không hút'), ve: <IconThuocLa t={t} />, cheo: true},
    {nhan: D.d_v3, at: k('rau'), ve: <IconRauHat />, cheo: false},
    {nhan: D.d_v4, at: k('vận động'), ve: <IconGiay />, cheo: false},
    {nhan: D.d_v5, at: k('hạn chế'), ve: <IconBia />, cheo: true},
  ];
  const x0 = (i: number) => 170 + i * 340;
  const top = (i: number) => 820 - i * 100;
  return (
    <>
      <ChuGiua t={t} at={b + 0.2} x={470} y={290} w={640} text={D.d_chuDong} co={60} mau={XANH_LA} />
      <Svg>
        {buoc.map((s, i) => {
          const p = nay(t, s.at - 0.15, 0.45);
          const op = hien(t, s.at - 0.15, 0.25);
          if (op <= 0) return null;
          return (
            <g key={i} opacity={op} transform={`translate(0 ${(1 - Math.min(1, p)) * 40})`}>
              <rect x={x0(i)} y={top(i)} width={330} height={900 - top(i) + 40} rx={18} fill={i === 4 ? '#bfe0c4' : '#e3d3b3'} stroke="#b9a37c" strokeWidth={5} />
              <rect x={x0(i)} y={top(i)} width={330} height={20} rx={10} fill="#c9b48a" />
              <g transform={`translate(${x0(i) + 165} ${top(i) - 104}) scale(0.95)`}>{s.ve}</g>
              {s.cheo && <DauTich x={x0(i) + 255} y={top(i) - 150} r={34} dung={false} />}
            </g>
          );
        })}
        {buoc.slice(0, 4).map((_, i) => (
          <MuiTen key={i} t={t} at={buoc[i + 1].at - 0.3} x1={x0(i) + 250} y1={top(i) - 190} x2={x0(i + 1) + 80} y2={top(i + 1) - 200} cong={-30} mau="#b9a37c" w={6} d={0.3} />
        ))}
      </Svg>
      {buoc.map((s, i) => (
        <ChuGiua key={i} t={t} at={s.at} x={x0(i) + 165} y={top(i) + 42} w={320} text={s.nhan} co={32} mau={NAVY} />
      ))}
    </>
  );
};

const c66: Bang = ({t, b, k}) => {
  const tDung = k('dùng');
  const tNgung = k('đừng tự');
  const tHoi = k('hãy hỏi');
  const tBs = k('bác sĩ');
  return (
    <>
      <Svg>
        <NhomNay t={t} at={tDung} cx={500} cy={540}>
          <Nguoi x={480} y={420} s={2.4} mau="#8fb3d9" />
          <line x1={540} y1={540} x2={600} y2={620} stroke="#8fb3d9" strokeWidth={34} strokeLinecap="round" />
          <circle cx={604} cy={626} r={22} fill="#f2c9a0" />
          <g transform="translate(606 560) scale(0.8)">
            <LoThuoc />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tNgung} cx={960} cy={500}>
          <g transform="translate(960 500) scale(1.05)">
            <BanTay />
          </g>
        </NhomNay>
        <DauCheoLon t={t} at={tNgung + 0.3} x={960} y={490} r={200} />
        <NhomNay t={t} at={tHoi} cx={1440} cy={540}>
          <BacSiDon x={1440} y={420} s={2.4} />
        </NhomNay>
        {hien(t, tBs, 0.3) > 0.5 && <DauTich x={1590} y={420} r={44} />}
      </Svg>
      <Nhan t={t} at={tNgung + 0.5} x={960} y={720} text={D.d_tuNgung} nen={DO} co={34} />
      <ChuGiua t={t} at={tNgung} x={960} y={768} w={1400} text={D.d_dungNgung} co={56} mau={DO} />
      <ChuGiua t={t} at={tHoi} x={960} y={840} w={1400} text={D.d_hoiBacSi} co={56} mau={XANH_LA} />
    </>
  );
};

export const BANG_D6: Record<string, Bang> = {'c6-1': c61, 'c6-2': c62, 'c6-3': c63, 'c6-4': c64, 'c6-5': c65, 'c6-6': c66};



