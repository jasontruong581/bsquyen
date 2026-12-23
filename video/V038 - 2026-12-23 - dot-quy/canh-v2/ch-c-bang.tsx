/* Bảng cảnh của khe C (V038): Chương 3 "Thời gian là não" (c3-1…c3-9, nghiêm túc nhưng trấn an) và Chương 4 "Gọi 115 và chờ xe" (c4-1…c4-5).
   Mỗi cảnh một bối cảnh/infographic đủ lớp (nền, giữa, trước), chuyển động phụ (thở, nghiêng đầu, hạt bay, đèn nháy). Mốc theo lời bằng k('cụm').
   Chữ ở chu-c.ts (số phải có trong NGUON.md); vật vẽ riêng ở vat-c.tsx và vat-c2.tsx; não, mạch, cục máu ở vat-nao.tsx; người, phòng, phố, thẻ ở ve-giau.tsx. */
import type {ReactNode} from 'react';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CHU_C as C} from './chu-c';
import {GhimBanDo, MatTroi, PhuXamNao, TrangLiem} from './vat-c';
import {
  BenhVien2, CoAoCanh, DaySang, DefsC, DienThoai2, DienThoaiCamTay, DongHo2, GheSofa, HatThuoc, HongCau, ManHinhCT, MatNhin2, NoronChiTiet, OngThongLuoi, Panel, SoTay, SongNho,
  ThanhMach, TrangLich2, TrucDep, TuiTruyen, XeCapCuu2, XeHoi2, XeMay2, tayDenDiem,
} from './vat-c2';
import {CucMau, MachNao, MAU_MAU, Nao, NHANH_MACH, diemTrenDuong} from './vat-nao';
import {CAM, Chu, CHU_PHU, DauTich, DO, FONT, KEM, MuiTen, NAVY, Nguon, Nhan, NhomNay, Svg, The, TieuDe, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';
import {Bong, Bui, Giuong, HaoQuang, NguoiDung, NguoiNam, NhanMinhHoa, Phong, PhongBenh, PhoXa, TheThongTin, ngau, viTriTay} from './ve-giau';

/** Dòng chữ giữa khung, hiện dần */
const ChuGiua = ({t, at, y, text, co = 40, mau = CHU_PHU}: {t: number; at: number; y: number; text: string; co?: number; mau?: string}) => {
  const p = hien(t, at, 0.5);
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: co, color: mau, opacity: p}}>{text}</div>;
};

/** Mũi tên nhỏ kiểu chevron giữa hai khối, hiện từ `at` */
const Chev = ({t, at, x, y, mau = '#c9b48c'}: {t: number; at: number; x: number; y: number; mau?: string}) => {
  const p = hien(t, at, 0.4);
  if (p <= 0) return null;
  return <path d={`M ${x - 14} ${y - 26} L ${x + 16} ${y} L ${x - 14} ${y + 26}`} stroke={mau} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={p} transform={`translate(${8 * (1 - p)} 0)`} />;
};

/** Huy hiệu tròn có bóng, chứa biểu tượng quanh gốc */
const HuyHieuTron = ({x, y, r = 46, children, op = 1}: {x: number; y: number; r?: number; children: ReactNode; op?: number}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <circle cy={8} r={r} fill="#5a3d22" opacity={0.12} />
    <circle r={r} fill="#fffdf8" stroke="#e7d6b8" strokeWidth={5} />
    {children}
  </g>
);

/** Cây xanh nhỏ trong chậu (trang trí phòng khách) */
const CayChau = ({x, y, t, s = 1}: {x: number; y: number; t: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Bong x={0} y={6} rx={70} ry={12} />
    <path d="M -40 -70 L 40 -70 L 30 6 L -30 6 Z" fill="#c4704f" />
    <rect x={-46} y={-80} width={92} height={16} rx={6} fill="#d98463" />
    {[-40, -18, 0, 20, 42].map((g, i) => (
      <g key={i}>
        <path d={`M 0 -80 Q ${g * 1.2} ${-170 - 30 * ngau(i)} ${g * 2.4 + 4 * Math.sin(t * 0.9 + i)} ${-210 - 40 * ngau(i + 2)}`} stroke="#5f9a5a" strokeWidth={10} fill="none" strokeLinecap="round" />
        <ellipse cx={g * 2.4 + 4 * Math.sin(t * 0.9 + i)} cy={-214 - 40 * ngau(i + 2)} rx={30} ry={14} fill={i % 2 ? '#7fb36f' : '#6aa35f'} transform={`rotate(${g} ${g * 2.4} ${-214 - 40 * ngau(i + 2)})`} />
      </g>
    ))}
  </g>
);

/** Thảm tròn dưới ghế */
const Tham = ({x, y, rx = 520, ry = 58}: {x: number; y: number; rx?: number; ry?: number}) => (
  <g>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#c9876a" opacity={0.85} />
    <ellipse cx={x} cy={y} rx={rx * 0.86} ry={ry * 0.8} fill="none" stroke="#fbe3cf" strokeWidth={5} opacity={0.7} />
    <ellipse cx={x} cy={y} rx={rx * 0.66} ry={ry * 0.58} fill="none" stroke="#e8b194" strokeWidth={4} opacity={0.8} />
  </g>
);

/* ---------------- Chương 3 ---------------- */
const c31: Bang = ({t, b, k}) => {
  const tTac = k('bị tắc');
  const tOxy = k('thiếu oxy');
  const tChet = k('chết dần');
  const BX = 590;
  const BY = 430;
  const BS = 1.1;
  const [cx, cy] = diemTrenDuong(NHANH_MACH[1], 0.7);
  const xam = 0.92 * hien(t, tTac + 0.6, 3.4);
  const LX = 1340;
  const LY = 450;
  const LR = 215;
  const vx = BX + BS * 130;
  const vy = BY + BS * -45;
  const bat = [2.1, 2.6, 3.1, 3.6, 4.1, 4.6];
  const noron = [
    {x: -98, y: -82, s: 1.0},
    {x: 78, y: -96, s: 0.95},
    {x: -118, y: 52, s: 0.95},
    {x: 18, y: 8, s: 1.05},
    {x: 128, y: 36, s: 0.9},
    {x: -20, y: -150, s: 0.8},
  ];
  const mo = hien(t, b + 0.7, 0.7);
  return (
    <>
      <Svg>
        <DefsC />
        <HaoQuang x={BX + 20} y={BY + 20} r={380} op={0.5} />
        <g transform={`translate(${BX} ${BY}) scale(${BS})`}>
          <Nao xam={xam} />
          <MachNao t={t} tac={t > tTac ? 1 : -1} diemTac={0.7} />
          <g transform={`translate(${cx} ${cy})`}>
            <CucMau s={0.95} p={hien(t, tTac, 0.7)} />
          </g>
        </g>
        {/* vòng nhấn trên vùng thiếu máu + chóp phóng to */}
        <g opacity={mo}>
          <path d={`M ${vx + 40} ${vy - 62} L ${LX - 186} ${LY - 107} L ${LX - 186} ${LY + 107} L ${vx + 40} ${vy + 62} Z`} fill="#fff" opacity={0.32} />
          <circle cx={vx} cy={vy} r={78} fill="none" stroke={CAM} strokeWidth={6} strokeDasharray="16 10" />
        </g>
        {/* kính lúp: tế bào thần kinh */}
        <g opacity={mo} transform={`translate(${LX} ${LY}) scale(${0.92 + 0.08 * mo})`}>
          <circle r={LR + 16} fill="#5a3d22" opacity={0.1} transform="translate(0 12)" />
          <clipPath id="c31-kinh">
            <circle r={LR - 8} />
          </clipPath>
          <circle r={LR} fill="#c39b6c" />
          <circle r={LR - 8} fill="#fdeee6" />
          <g clipPath="url(#c31-kinh)">
            <circle r={LR} fill="url(#vg-hao-quang)" opacity={0.7} />
            {/* mao mạch + hạt oxy trôi vào rồi dừng khi mạch tắc */}
            <path d="M -240 150 C -120 120 -40 160 60 130 C 140 110 190 150 240 120" stroke="#f0a59b" strokeWidth={22} fill="none" opacity={0.55} />
            {Array.from({length: 7}, (_, i) => {
              const f = ((i / 7 + t * 0.12) % 1 + 1) % 1;
              const y = 140 + 14 * Math.sin(f * 9 + i);
              return <circle key={i} cx={-230 + 460 * f} cy={y} r={7} fill="#7fb8e0" stroke="#fff" strokeWidth={2} opacity={0.9 * (1 - hien(t, tTac + 0.5 + i * 0.1, 0.6))} />;
            })}

            {noron.map((n, i) => (
              <g key={i} transform={`translate(${n.x} ${n.y})`}>
                <NoronChiTiet s={n.s} p={t > tTac ? clamp01((t - (b + bat[i])) / 1.8) : 0} t={t} seed={i + 1} />
              </g>
            ))}
            <path d={`M -160 -150 Q -60 -230 60 -190`} stroke="#fff" strokeOpacity={0.4} strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
          <circle r={LR - 8} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
          <path d={`M ${LR * 0.7} ${LR * 0.7} L ${LR * 1.12} ${LR * 1.12}`} stroke="#8a6a4a" strokeWidth={26} strokeLinecap="round" />
          <path d={`M ${LR * 0.7} ${LR * 0.7} L ${LR * 1.12} ${LR * 1.12}`} stroke="#b88a5a" strokeWidth={12} strokeLinecap="round" />
        </g>
        {/* ba bước nối nhau */}
        <Chev t={t} at={tOxy} x={612} y={850} />
        <Chev t={t} at={tChet - 0.3} x={1026} y={850} />
        <Bui t={t} so={14} x0={300} x1={900} y0={250} y1={700} mau="#fff3d6" r={4} op={0.6} seed={2} toc={10} />
      </Svg>
      <Nhan t={t} at={tTac} x={420} y={850} text={C.c_tacMach} nen={DO} co={44} />
      <Nhan t={t} at={tOxy} x={815} y={850} text={C.c_thieuOxy} nen={NAVY} co={44} />
      <Nhan t={t} at={tChet - 0.3} x={1340} y={850} text={C.c_tbYeu} nen="#7a6f62" co={42} />
      <NhanMinhHoa t={t} at={b + 0.8} x={70} y={880} />
    </>
  );
};

const c32: Bang = ({t, b, k}) => {
  const tMoi = k('mỗi');
  const t19 = k('1,9');
  const v = 1.9 * hien(t, tMoi + 0.3, 1.5);
  const so = hien(t, tMoi + 0.3, 0.4);
  const nayBeat = nay(t, t19, 0.6);
  const xam = 0.95 * hien(t, b + 2.5, 8);
  const COT = 14;
  return (
    <>
      <Svg>
        <DefsC />
        <HaoQuang x={470} y={480} r={360} op={0.5} />
        <g transform="translate(470 470) scale(1.1)">
          <Nao xam={xam} />
        </g>
        <Bui t={t} so={16} x0={330} x1={700} y0={250} y1={700} mau="#8a8378" r={4.5} op={0.6} seed={9} toc={16} />
        <Panel x={860} y={180} w={950} h={390} op={hien(t, b + 0.3, 0.5)} />
        {/* tạp chí Stroke 2006: hiện trước khi con số xuất hiện */}
        <g opacity={hien(t, b + 0.5, 0.5) * an(t, tMoi + 0.1, 0.4)} transform="translate(1000 380)">
          <rect x={-70} y={-110} width={150} height={210} rx={12} fill="#5a3d22" opacity={0.15} transform="translate(6 10)" />
          <rect x={-76} y={-120} width={150} height={210} rx={12} fill="#2f6fb3" />
          <rect x={-76} y={-120} width={22} height={210} rx={10} fill="#1f4f86" />
          <rect x={-34} y={-98} width={92} height={14} rx={7} fill="#fff" opacity={0.9} />
          <rect x={-34} y={-74} width={60} height={9} rx={4.5} fill="#cfe3f4" />
          <g transform="translate(0 -10) scale(0.2)">
            <Nao />
          </g>
          <rect x={-34} y={44} width={92} height={9} rx={4.5} fill="#cfe3f4" />
          <rect x={-34} y={62} width={70} height={9} rx={4.5} fill="#cfe3f4" />
        </g>
        <NhomNay t={t} at={b + 0.5} cx={1700} cy={300}>
          <g transform="translate(1690 310)">
            <DongHo2 r={78} goc={((t - b) * 18) % 360} giay={((t - b) * 90) % 360} />
          </g>
        </NhomNay>
        <Panel x={860} y={600} w={950} h={230} op={hien(t, tMoi - 0.3, 0.5)} fill="#fffaf0" />
        {Array.from({length: 3 * COT}, (_, i) => {
          const col = i % COT;
          const hang = Math.floor(i / COT);
          const p = clamp01((t - (tMoi + 0.4 + col * 0.2 + hang * 0.1)) / 0.9);
          return (
            <g key={i} transform={`translate(${906 + col * 62} ${622 + hang * 64})`} opacity={hien(t, tMoi - 0.2 + col * 0.02, 0.4)}>
              <NoronChiTiet s={0.25} p={p} t={t} seed={i % 5} />
            </g>
          );
        })}
      </Svg>
      <div style={{position: 'absolute', left: 1120, top: 250, width: 560, fontFamily: FONT, opacity: hien(t, b + 0.7, 0.5) * an(t, tMoi + 0.1, 0.4)}}>
        <div style={{fontSize: 54, fontWeight: 900, color: NAVY, lineHeight: 1.15}}>{C.c_saverStroke}</div>
        <div style={{fontSize: 36, fontWeight: 700, color: CHU_PHU, lineHeight: 1.25, marginTop: 14, opacity: hien(t, k('ước'), 0.5)}}>{C.c_uocTinh}</div>
      </div>
      <div style={{position: 'absolute', left: 890, top: 215, width: 740, textAlign: 'center', fontFamily: FONT, opacity: so, transform: `scale(${0.92 + 0.08 * nayBeat})`, transformOrigin: '50% 50%'}}>
        <div style={{fontSize: 210, fontWeight: 900, color: CAM, lineHeight: 1.05}}>
          {v.toFixed(1).replace('.', ',')}
          <span style={{fontSize: 84, color: NAVY}}> {C.c_trieu}</span>
        </div>
        <div style={{fontSize: 46, fontWeight: 800, color: NAVY, marginTop: 8}}>{C.c_tbMoiPhut}</div>
      </div>
      <Nguon t={t} at={k('Saver')} text={C.c_nguonSaver} y={852} />
    </>
  );
};

const c33: Bang = ({t, b, k}) => {
  const t36 = k('3,6');
  const tGio = k('mỗi giờ');
  const tGia = k('già');
  const goc = 360 * ve(t, tGio - 0.3, 2.4);
  const pA = hien(t, b + 0.1, 0.5);
  return (
    <>
      <Svg>
        <DefsC />
        {/* ba thẻ: não, đồng hồ, lịch */}
        <Panel x={110} y={170} w={500} h={410} op={pA} />
        <Panel x={710} y={170} w={500} h={410} op={hien(t, tGia, 0.5)} />
        <Panel x={1310} y={170} w={500} h={410} op={hien(t, t36 - 0.2, 0.5)} />
        <g opacity={pA}>
          <HaoQuang x={360} y={370} r={190} op={0.5} />
          <g transform="translate(350 346) scale(0.68)">
            <Nao />
            <PhuXamNao p={hien(t, tGia, 3.0)} />
          </g>
        </g>
        <NhomNay t={t} at={tGia} cx={960} cy={346}>
          <g transform="translate(960 346)">
            <DongHo2 r={116} goc={goc} giay={goc * 4} />
          </g>
        </NhomNay>
        <g opacity={hien(t, t36 - 0.2, 0.5)}>
          <g transform="translate(1560 345)">
            {[4, 3, 2, 1, 0].map((j) => {
              const u = j < 4 ? clamp01((t - (tGio + 0.2 + 0.4 * (3 - j))) / 0.5) : 0;
              return (
                <g key={j} transform={`translate(${7 * j} ${7 * j}) translate(0 -134) rotate(${-8 * u}) scale(1 ${Math.max(0.001, 1 - u)}) translate(0 134)`} opacity={1 - u * u}>
                  <g transform="scale(1.12)">
                    <TrangLich2 />
                  </g>
                </g>
              );
            })}
          </g>
        </g>
        <Chev t={t} at={tGia + 0.2} x={660} y={350} />
        <Chev t={t} at={t36} x={1260} y={350} />
      </Svg>
      {[
        {x: 110, at: b + 0.2, text: C.c_naoThieuMau},
        {x: 710, at: tGia, text: C.c_motGio},
        {x: 1310, at: t36, text: C.c_laoHoa},
      ].map((c, i) => (
        <div key={i} style={{position: 'absolute', left: c.x, width: 500, top: 522, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 36, color: NAVY, opacity: hien(t, c.at + 0.3, 0.5)}}>
          {c.text}
        </div>
      ))}
      <div style={{position: 'absolute', left: 260, width: 1400, top: 625, textAlign: 'center', fontFamily: FONT, opacity: hien(t, t36, 0.4), transform: `scale(${0.92 + 0.08 * nay(t, t36, 0.6)})`}}>
        <span style={{fontSize: 140, fontWeight: 900, color: CAM}}>{C.c_so36}</span>
        <span style={{fontSize: 62, fontWeight: 800, color: NAVY}}> {C.c_namMoiGio}</span>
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
  const pts: [number, number][] = Array.from({length: 41}, (_, i) => [800 + (i / 40) * 320, 375 + 24 * Math.sin(i * 0.5)]);
  const dd = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  const noi = ve(t, tTg + 0.7, 1.2);
  const the = (cx: number, at: number, mau: string, bieu: ReactNode, text: string, nen: string) => (
    <g key={text}>
      <NhomNay t={t} at={at} cx={cx} cy={700}>
        <Panel x={cx - 250} y={560} w={500} h={300} />
        <rect x={cx - 250} y={560} width={500} height={20} rx={10} fill={mau} />
        <circle cx={cx} cy={668} r={84} fill={mau} opacity={0.14} />
        <circle cx={cx} cy={668} r={72} fill="#fffdf8" stroke={mau} strokeWidth={5} />
        <g transform={`translate(${cx} 668)`}>{bieu}</g>
      </NhomNay>
    </g>
  );
  return (
    <>
      <TieuDe t={t} at={tTg} text={C.c_thoiGianLaNao} y={250} co={72} />
      <Svg>
        <DefsC />
        <HaoQuang x={960} y={375} r={420} op={0.45} />
        <NhomNay t={t} at={tTg + 0.2} cx={680} cy={375}>
          <g transform="translate(680 375)">
            <DongHo2 r={78} goc={360 * ve(t, tTg + 0.3, 8)} giay={360 * ve(t, tTg + 0.3, 3) * 3} />
          </g>
        </NhomNay>
        <path d={dd} fill="none" stroke="#f0a59b" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - noi)} />
        {noi > 0.98 &&
          [0, 1, 2, 3, 4].map((i) => {
            const [x, y] = diemTrenDuong(pts, (((t * 0.25 + i / 5) % 1) + 1) % 1);
            return <circle key={i} cx={x} cy={y} r={7} fill={MAU_MAU} />;
          })}
        <NhomNay t={t} at={tTg + 0.4} cx={1250} cy={375}>
          <g transform="translate(1250 380) scale(0.5)">
            <Nao />
          </g>
        </NhomNay>
        {the(390, tNhan, XANH_LA, <MatNhin2 s={0.62} />, C.c_nhanRa, NAVY)}
        {the(960, tGoi, CAM, <g transform="translate(0 -2)"><DienThoai2 s={0.36} /></g>, C.c_goi115, CAM)}
        {the(1530, tDen, '#3d8b4f', <g transform="translate(0 28) scale(0.2)"><BenhVien2 /></g>, C.c_denDung, XANH_LA)}
        <Chev t={t} at={tGoi} x={675} y={700} />
        <Chev t={t} at={tDen} x={1245} y={700} />
      </Svg>
      <ChuGiua t={t} at={k('không phải')} y={488} text={C.c_khongDoa} co={40} mau={XANH_LA} />
      <Nhan t={t} at={tNhan + 0.2} x={390} y={800} text={C.c_nhanRa} nen={XANH_LA} co={38} />
      <Nhan t={t} at={tGoi + 0.2} x={960} y={800} text={C.c_goi115} nen={CAM} co={38} />
      <Nhan t={t} at={tDen + 0.2} x={1530} y={800} text={C.c_denDung} nen="#3d8b4f" co={36} />
    </>
  );
};

/* trục thời gian dùng chung c3-5…c3-7: 0 → 24 giờ, 57,5 px mỗi giờ (tỉ lệ thật, 4,5 giờ ở X45) */
const X0 = 240;
const X45 = X0 + 4.5 * 57.5;
const X24 = X0 + 24 * 57.5;
const YB = 620;

const c35: Bang = ({t, b, k}) => {
  const tKhoang = k('khoảng');
  const tTinh = k('tính từ');
  const d45 = hien(t, tKhoang, 1.8);
  return (
    <>
      <TieuDe t={t} at={b + 0.1} text={C.c_nhieuCach} y={250} co={46} />
      <Svg>
        <DefsC />
        <HaoQuang x={960} y={440} r={330} op={0.5} />
        <NhomNay t={t} at={b + 0.3} cx={960} cy={430}>
          <g transform="translate(960 420)">
            <DongHo2 r={112} goc={360 * ve(t, b + 0.4, 5.4)} giay={360 * ve(t, b + 0.4, 1.8) * 3} />
          </g>
        </NhomNay>
        <TrucDep t={t} at={b + 0.4} d45={d45} X0={X0} YB={YB} />
        {/* biểu tượng điều trị trên cửa sổ thời gian */}
        <HuyHieuTron x={X0 + 124} y={YB - 132} r={46} op={hien(t, tKhoang + 0.8, 0.5)}>
          <g transform="translate(0 -2) scale(0.26)">
            <TuiTruyen cot={false} dy={0} t={t} />
          </g>
        </HuyHieuTron>
        <HuyHieuTron x={X45 + 24} y={YB - 132} r={46} op={hien(t, tKhoang + 1.3, 0.5)}>
          <g transform="translate(0 38) scale(0.2)">
            <BenhVien2 />
          </g>
        </HuyHieuTron>
        <path d={`M ${X24 + 22} ${YB - 22} L ${X24 + 52} ${YB} L ${X24 + 22} ${YB + 22}`} stroke={NAVY} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={hien(t, b + 0.8, 0.5)} />
      </Svg>
      <Nhan t={t} at={b + 0.6} x={X0} y={YB + 96} text={C.c_khoiPhat} nen={NAVY} co={34} />
      <ChuGiua t={t} at={tTinh} y={YB + 150} text={C.c_tinhTu} co={42} />
    </>
  );
};

const c36: Bang = ({t, b, k}) => {
  const tTan = k('tan');
  const tV = k('trong vòng');
  const tMo = k('một số');
  const tCt = k('nhờ hình');
  const tan = hien(t, tTan, 1.8);
  const VX0 = 380;
  const VX1 = 1040;
  const VY = 360;
  const CX = 690;
  const VH = 220;
  const VT = 42;
  const mo = hien(t, tMo, 0.8);
  return (
    <>
      <Svg>
        <DefsC />
        <defs>
          <linearGradient id="c36-mo" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={CAM} stopOpacity={0.95} />
            <stop offset="1" stopColor={CAM} stopOpacity={0} />
          </linearGradient>
        </defs>
        {/* mạch máu bị tắc + thuốc truyền */}
        <g opacity={hien(t, b + 0.2, 0.6)}>
          <ThanhMach id="c36-m" x0={VX0} x1={VX1} y={VY} h={VH} thanh={VT} />
        </g>
        <HongCau t={t} x0={VX0} x1={VX1} y={VY} h={VH} thanh={VT} xDung={CX} op={hien(t, b + 0.4, 0.5) * (1 - tan)} />
        <HongCau t={t} x0={VX0} x1={VX1} y={VY} h={VH} thanh={VT} op={hien(t, b + 0.4, 0.5) * tan} seed={4} />
        <g transform={`translate(${CX} ${VY})`}>
          <CucMau s={1.4} p={hien(t, b + 0.3, 0.5) * (1 - tan)} />
        </g>
        {tan > 0 &&
          [0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={CX + 20 + 120 * tan * (0.5 + ngau(i)) + 10 * i} cy={VY + (ngau(i + 4) - 0.5) * 60} r={9 * (1 - tan) + 2} fill="#a8322b" opacity={0.9 * (1 - tan)} />
          ))}
        <HatThuoc t={t} xa={500} xb={CX - 40} y={VY} op={hien(t, k('thuốc'), 0.5) * (1 - tan)} />
        <g transform="translate(500 22) scale(0.7)" opacity={hien(t, k('thuốc') - 0.5, 0.6)}>
          <TuiTruyen cot={false} t={t} dx={0} dy={34} />
        </g>
        {/* tài liệu hướng dẫn */}
        <NhomNay t={t} at={b + 0.5} cx={1190} cy={350}>
          <g transform="translate(1190 350)">
            <Panel x={-96} y={-130} w={192} h={260} r={20} />
            <rect x={-96} y={-130} width={192} height={56} rx={20} fill={NAVY} />
            <rect x={-96} y={-96} width={192} height={22} fill={NAVY} />
            <circle cx={-52} cy={-102} r={18} fill="#fffaf2" />
            <path d="M -60 -102 H -44 M -52 -110 V -94" stroke={DO} strokeWidth={6} strokeLinecap="round" />
            <rect x={-20} y={-110} width={96} height={10} rx={5} fill="#cfdceb" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={-70} y={-52 + i * 30} width={i === 3 ? 90 : 140} height={10} rx={5} fill="#dde6ee" />
            ))}
            <circle cx={50} cy={78} r={26} fill={XANH_LA} />
            <path d="M 38 78 L 47 88 L 64 66" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </NhomNay>
        {/* màn hình chụp hình ảnh não */}
        <NhomNay t={t} at={tCt} cx={1530} cy={340}>
          <g transform="translate(1530 330) scale(0.72)">
            <ManHinhCT quet={((t - tCt) * 0.4) % 1} vung={0.85} />
          </g>
        </NhomNay>
        <TrucDep t={t} at={b + 0.2} d45={hien(t, tV, 1.6)} X0={X0} YB={YB} />
        <g opacity={mo}>
          <path d={`M ${X45 + 22} ${YB} H ${X45 + 470}`} stroke="url(#c36-mo)" strokeWidth={9} strokeLinecap="round" strokeDasharray="4 18" />
        </g>
      </Svg>
      <Nhan t={t} at={k('thuốc') + 0.2} x={CX} y={524} text={C.c_thuoc} nen={NAVY} co={38} />
      <Nhan t={t} at={b + 0.5} x={X0} y={YB + 96} text={C.c_khoiPhat} nen="#6f86a8" co={32} />
      <Nhan t={t} at={k('4,5')} x={X45 + 20} y={YB + 96} text={C.c_moc45} nen={CAM} co={44} />
      <The t={t} at={tMo} x={650} y={YB + 110} w={1000} h={92} nen="#fffaf2" vien={CAM}>
        <Chu text={C.c_moMuc} co={36} />
      </The>
      <Nguon t={t} at={k('hướng dẫn')} text={C.c_nguonAha} y={868} />
    </>
  );
};

const c37: Bang = ({t, b, k}) => {
  const tAd = k('lấy');
  const tKeo = k('Cũng');
  const VX0 = 420;
  const VX1 = 1500;
  const VY = 320;
  const CLOT = 1110;
  const tien = ve(t, tAd, 1.9);
  const xmTruoc = 470 + (CLOT - 470) * tien;
  const keo = t >= tKeo;
  const xm = keo ? CLOT - (CLOT - 470) * ve(t, tKeo, 2.6) : xmTruoc;
  const clotX = keo ? xm : CLOT;
  const thoat = keo ? clamp01((xm - 470) / 70) : 1;
  const luoi = hien(t, tAd + 1.7, 0.6);
  const thong = hien(t, b + 0.6, 0.5);
  const rel = hien(t, tKeo + 0.9, 0.7);
  return (
    <>
      <Svg>
        <DefsC />
        <g opacity={hien(t, b + 0.1, 0.5)}>
          <ThanhMach id="c37-m" x0={VX0} x1={VX1} y={VY} h={230} thanh={44} />
        </g>
        <HongCau t={t} x0={VX0} x1={VX1} y={VY} h={230} thanh={44} xDung={CLOT} op={(1 - rel) * hien(t, b + 0.3, 0.5)} />
        <HongCau t={t} x0={VX0} x1={VX1} y={VY} h={230} thanh={44} op={rel} seed={3} />
        <g transform={`translate(${clotX} ${VY})`}>
          <CucMau s={1.5} p={hien(t, b + 0.2, 0.5) * thoat} />
        </g>
        <g opacity={thong}>
          <OngThongLuoi x0={300} xm={xm} y={VY} luoi={luoi} kich={1.3} w={14} />
          <rect x={282} y={VY - 18} width={34} height={36} rx={10} fill="#2f6fb3" stroke={NAVY} strokeWidth={4} />
        </g>
        <TrucDep t={t} at={b + 0.1} d45={1} d24={hien(t, k('chọn lọc'), 2.2)} X0={X0} YB={YB} />
      </Svg>
      <Nhan t={t} at={k('ống')} x={900} y={505} text={C.c_ongThong} nen={NAVY} co={40} />
      <Nhan t={t} at={b + 0.2} x={X0} y={YB + 96} text={C.c_khoiPhat} nen="#6f86a8" co={32} />
      <Nhan t={t} at={b + 0.2} x={X45 + 20} y={YB + 96} text={C.c_moc45} nen={CAM} co={40} />
      <Nhan t={t} at={k('24')} x={X24} y={YB + 96} text={C.c_moc24} nen={XANH_LA} co={44} />
      <Nhan t={t} at={k('chọn lọc')} x={1060} y={YB + 186} text={C.c_chonLoc} nen={XANH_LA} co={38} />
      <Nguon t={t} at={k('hướng dẫn')} text={C.c_nguonAha} y={868} />
    </>
  );
};

const c38: Bang = ({t, b, k}) => {
  const tBs = k('bác sĩ');
  const tChup = k('chụp');
  const tSom = k('đến sớm');
  const tNhieu = k('nhiều');
  const quet = hien(t, tChup, 0.1) > 0 ? ((t - tChup) * 0.4) % 1 : 0.5;
  const tayCT = tayDenDiem(-1, -270, -480);
  const chip = [
    {x: 990, bieu: <g transform="translate(0 -6) scale(0.2)"><TuiTruyen cot={false} dy={0} t={t} /></g>},
    {x: 1120, bieu: <g transform="translate(-28 0) scale(0.7)"><OngThongLuoi x0={0} xm={46} y={0} luoi={1} w={8} /></g>},
    {x: 1250, bieu: <g transform="scale(0.2)"><LatCatNaoIcon /></g>},
  ];
  return (
    <>
      <Svg>
        <DefsC />
        <PhongBenh t={t} san={800} manHinhX={-500} mo={0.12} />
        <rect x={1440} y={40} width={480} height={50} fill="#e4efe9" />
        {/* máy chụp: vòng lớn nhìn thẳng, bàn đẩy ra phía người xem */}
        <g opacity={hien(t, b + 0.2, 0.6)}>
          <ellipse cx={430} cy={742} rx={250} ry={24} fill="url(#vg-bong)" />
          <rect x={280} y={246} width={300} height={320} rx={70} fill="url(#vc-trang)" stroke="#aebfce" strokeWidth={5} />
          <rect x={300} y={266} width={260} height={280} rx={54} fill="none" stroke="#dbe9f4" strokeWidth={6} />
          <circle cx={430} cy={405} r={112} fill="#c3d5e4" />
          <circle cx={430} cy={405} r={100} fill="#1b2a3a" />
          <circle cx={430} cy={405} r={100} fill="none" stroke="#9fe0b8" strokeWidth={5} opacity={0.5 + 0.4 * Math.sin(t * 3)} />
          <circle cx={430} cy={405} r={74} fill="#2c4258" />
          <circle cx={430} cy={405} r={74} fill="url(#vg-hao-quang)" opacity={0.18} />
          <circle cx={540} cy={282} r={7} fill="#5fe08f" />
          <rect x={300} y={534} width={90} height={12} rx={6} fill="#cfd8e0" />
          {/* bàn */}
          <path d="M 392 470 L 468 470 L 548 690 L 312 690 Z" fill="#dfe7ee" stroke="#aebfce" strokeWidth={4} strokeLinejoin="round" />
          <path d="M 404 496 L 456 496 L 506 640 L 354 640 Z" fill="#8fb3d9" />
          <path d="M 414 540 Q 430 548 446 540 M 392 590 Q 430 600 468 590" stroke="#000" strokeOpacity={0.14} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M 404 496 L 456 496 L 468 530 L 392 530 Z" fill="#fff" opacity={0.2} />
          <rect x={366} y={690} width={128} height={26} rx={10} fill="#9aa8b6" />
        </g>
        {/* bàn máy tính + màn hình */}
        <g opacity={hien(t, b + 0.3, 0.6)}>
          <rect x={800} y={560} width={650} height={240} rx={14} fill="#d9c3a2" stroke="#c4a97f" strokeWidth={4} />
          <rect x={780} y={540} width={690} height={26} rx={10} fill="#ecdcc0" stroke="#c4a97f" strokeWidth={4} />
          <path d="M 1125 566 V 800 M 800 680 H 1450" stroke="#c4a97f" strokeWidth={3} />
          <g transform="translate(1125 330) scale(0.88)">
            <ManHinhCT quet={quet} vung={hien(t, tChup, 0.6) * 0.9} />
          </g>
        </g>
        {/* bác sĩ nhìn phim */}
        <g transform="translate(1630 900) scale(0.86)">
          <NguoiDung s={1} ao="#f6f9fc" quan="#5b6478" toc="nu" mat="binh" tayT={tayCT} tayP={[10, 8]} dauNghieng={-6 * hien(t, tBs, 0.6) + 2 * Math.sin(t * 0.8)} tho={Math.sin(t * 1.3)}>
            <path d="M -20 -386 C -30 -330 -24 -300 0 -296 C 24 -300 30 -330 20 -386" stroke="#3c5878" strokeWidth={5} fill="none" strokeLinecap="round" />
            <circle cx={0} cy={-292} r={10} fill="#cfd8e0" stroke="#3c5878" strokeWidth={4} />
          </NguoiDung>
        </g>
        {/* các lựa chọn */}
        {chip.map((c, i) => {
          const sang = hien(t, tNhieu + 0.3 * i, 0.4);
          return (
            <g key={i} opacity={0.35 + 0.65 * sang}>
              <HuyHieuTron x={c.x} y={720} r={50}>
                {c.bieu}
              </HuyHieuTron>
              <g opacity={sang}>
                <DauTich x={c.x + 38} y={680} r={20} />
              </g>
            </g>
          );
        })}
        <Bui t={t} so={10} x0={700} x1={1500} y0={200} y1={640} mau="#fff" r={3} op={0.4} seed={11} toc={8} />
        <DaySang tu={910} />
      </Svg>
      <The t={t} at={tBs} x={90} y={760} w={660} h={130} nen="#fffaf2">
        <Chu text={C.c_bsQuyet} co={36} />
      </The>
      <Nhan t={t} at={tSom} x={1120} y={622} text={C.c_denSom} nen={XANH_LA} co={42} />
    </>
  );
};

/** Biểu tượng nhỏ lát cắt não dùng trong huy hiệu */
const LatCatNaoIcon = () => (
  <g>
    <ellipse rx={134} ry={114} fill="#dfe3e8" />
    <ellipse rx={116} ry={96} fill="#6e747c" />
    <path d="M -6 -30 C -34 -40 -40 -4 -22 14 C -14 24 -8 8 -6 -2 Z M 6 -30 C 34 -40 40 -4 22 14 C 14 24 8 8 6 -2 Z" fill="#2f343a" />
    <path d="M 0 -94 L 0 94" stroke="#a2a8af" strokeWidth={4} />
  </g>
);

const c39: Bang = ({t, b, k}) => {
  const tGhi = k('ghi lại');
  const tNeu = k('Nếu');
  const tDay = k('dậy');
  const tTinh = k('tính từ');
  const sang = hien(t, tDay, 2.2);
  const trang = hien(t, tNeu, 0.6);
  const BX = 790;
  const BY = 650;
  const xe = hien(t, tDay + 0.5, 1.0) * 0.9;
  return (
    <>
      <Svg>
        <DefsC />
        <Phong t={t} buoi="toi" san={760} cuaSo={{x: 1500, y: 160, w: 320, h: 290}} den={BX + 300} tranh={false} cay={false} dongHo />
        <g opacity={sang}>
          <Phong t={t} buoi="ngay" san={760} cuaSo={{x: 1500, y: 160, w: 320, h: 290}} den={null} tranh={false} cay={false} dongHo />
        </g>
        <rect x={0} y={0} width={1920} height={760} fill="#1d2f55" opacity={0.12 * (1 - sang)} />
        {/* bàn đầu giường */}
        <g transform="translate(1560 760)">
          <Bong x={0} y={10} rx={120} ry={16} />
          <rect x={-100} y={-170} width={200} height={26} rx={8} fill="#c89a62" />
          <rect x={-90} y={-144} width={180} height={150} rx={8} fill="#d6a86f" stroke="#b9834f" strokeWidth={4} />
          <rect x={-70} y={-120} width={140} height={44} rx={6} fill="#c89a62" />
          <circle cx={0} cy={-98} r={6} fill="#8a6a4a" />
          <g transform="translate(-40 -170)">
            <DongHo2 r={36} goc={30} giay={(t * 6) % 360} bong={false} />
          </g>
          <g transform="translate(46 -170)">
            <ellipse cx={0} cy={0} rx={26} ry={7} fill="#8a6a4a" />
            <rect x={-4} y={-50} width={8} height={50} fill="#8a6a4a" />
            <path d="M -30 -50 C -26 -88 26 -88 30 -50 Z" fill="#f2c27a" />
            <ellipse cx={0} cy={-48} rx={30} ry={6} fill="#fff2c4" opacity={0.9 * (1 - sang) + 0.2} />
          </g>
        </g>
        {/* giường + người nằm */}
        <g transform={`translate(${BX} ${BY})`}>
          <Giuong />
          <NguoiNam t={t} tuThe="ngua" mat={t < tDay + 0.4 ? 'nham' : 'lo'} xe={xe} />
        </g>
        {/* trăng và sao: giấc ngủ */}
        <g opacity={trang * (1 - 0.35 * sang)}>
          <g transform="translate(900 330)">
            <circle cx={-20} cy={78} r={10} fill="#fffaf2" stroke="#e7d6b8" strokeWidth={4} />
            <circle cx={-48} cy={108} r={6} fill="#fffaf2" stroke="#e7d6b8" strokeWidth={4} />
            <ellipse cx={30} cy={0} rx={96} ry={70} fill="#fffaf2" stroke="#e7d6b8" strokeWidth={5} />
            <g transform="translate(26 0) scale(0.9)">
              <TrangLiem s={1.1} />
            </g>
            {[[-56, -30, 7], [84, 22, 5], [60, -42, 6]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#f2dc86" />
            ))}
          </g>
        </g>
        {/* sổ ghi giờ */}
        <NhomNay t={t} at={tGhi} cx={340} cy={400}>
          <g transform="translate(340 420)">
            <SoTay xoay={-4}>
              <g transform="translate(0 -30)">
                <DongHo2 r={68} goc={150} bong={false} />
              </g>
              <g opacity={hien(t, tGhi + 0.8, 0.3)}>
                <DauTich x={86} y={-96} r={30} />
              </g>
            </SoTay>
          </g>
        </NhomNay>
        <MuiTen t={t} at={tTinh} x1={1620} y1={360} x2={1060} y2={330} cong={-110} mau={CAM} />
        <DaySang tu={900} />
      </Svg>
      <The t={t} at={tGhi} x={90} y={650} w={620} h={150} nen="#fffaf2">
        <Chu text={C.c_ghiGio} co={36} />
      </The>
      <Nhan t={t} at={k('đi ngủ')} x={900} y={250} text={C.c_gioDiNgu} nen={NAVY} co={34} />
      <Nhan t={t} at={tDay + 0.5} x={1660} y={520} text={C.c_thayDauHieu} nen={DO} co={32} />
      <Nhan t={t} at={tTinh} x={1230} y={860} text={C.c_nguDay} nen={NAVY} co={36} />
    </>
  );
};

/* ---------------- Chương 4 ---------------- */
const c41: Bang = ({t, b, k}) => {
  const tGoi = k('gọi');
  const tDung = k('Đừng');
  const tNgay = k('Ngay cả');
  const SAN = 905;
  const tai = tayDenDiem(1, 70, -452);
  const nguoi = viTriTay(1, tai);
  const noi = Math.sin(t * 9) > 0;
  const bat = hien(t, b + 0.2, 0.8);
  return (
    <>
      <Svg>
        <DefsC />
        <Phong t={t} buoi="ngay" san={790} cuaSo={{x: 140, y: 230, w: 340, h: 290}} den={null} tranh={false} cay={false} dongHo={false} />
        <Tham x={700} y={SAN - 10} />
        <g transform={`translate(700 ${SAN})`}>
          <GheSofa />
        </g>
        <CayChau x={1260} y={SAN - 30} t={t} s={0.9} />
        {/* người bệnh ngồi sofa */}
        <g transform={`translate(630 ${SAN})`} opacity={bat}>
          <NguoiDung s={1} ngoi ao="#f0c777" quan="#6b5a4a" toc="ong" kinh mat="met" xe={0.9} tayT={[10, 36]} tayP={[8, 6]} dauNghieng={-5 + 1.5 * Math.sin(t * 0.9)} tho={Math.sin(t * 1.1)} />
        </g>
        {/* người nhà gọi điện */}
        <g transform={`translate(1130 ${SAN})`} opacity={hien(t, b + 0.3, 0.7)}>
          <NguoiDung s={0.96} ao="#e9a48e" quan="#5b6478" toc="nu" mat={noi && t > tGoi ? 'noi' : 'lo'} tayT={[10, 10]} tayP={tai} dauNghieng={5 + 2 * Math.sin(t * 1.2)} tho={Math.sin(t * 1.4)}>
            <DienThoaiCamTay x={nguoi.hx + 6} y={nguoi.hy - 8} g={-8} />
            <g transform={`translate(${nguoi.hx + 36} ${nguoi.hy - 20})`}>
              <SongNho t={t} />
            </g>
          </NguoiDung>
        </g>
        <Bui t={t} so={14} x0={300} x1={1300} y0={200} y1={780} mau="#fff2c4" r={3.5} op={0.6} seed={3} toc={9} />
        <DaySang tu={925} />
      </Svg>
      <TheThongTin
        t={t}
        at={tGoi}
        x={1340}
        y={190}
        w={500}
        tieuDe={C.c_goiNgay}
        mau={CAM}
        coTieuDe={50}
        bieuTuong={<g transform="scale(0.26)"><DienThoai2 cuocGoi={false} /></g>}
      />
      <TheThongTin
        t={t}
        at={tDung}
        x={1340}
        y={372}
        w={500}
        tieuDe={C.c_dungCho}
        cam
        coTieuDe={36}
        coDong={32}
        bieuTuong={<g transform="scale(0.4)"><DongHo2 r={110} goc={t * 40} bong={false} /></g>}
        dong={[{text: C.c_giamVan, at: tNgay, mau: NAVY}]}
      />
    </>
  );
};

const c42: Bang = ({t, b, k}) => {
  const tMay = k('xe máy');
  const tNha = k('xe nhà');
  const tCc = k('xe cấp');
  const tDi = k('đưa thẳng');
  const vao = ve(t, tCc, 1.2);
  const ax = t < tDi ? -300 + 860 * vao : 560 + 600 * ve(t, tDi, 3.4);
  const GY = 905;
  const duong = 700;
  return (
    <>
      <Svg>
        <DefsC />
        <PhoXa t={t - b} toc={t < tCc ? 40 : 70} duong={duong} buoi="ngay" />
        {/* bệnh viện */}
        <NhomNay t={t} at={tDi} cx={1650} cy={560}>
          <g transform="translate(1660 712) scale(0.7)">
            <BenhVien2 den={0.5 + 0.5 * Math.sin(t * 2)} />
          </g>
        </NhomNay>
        {/* hai thẻ xe bị gạch */}
        <NhomNay t={t} at={tMay} cx={320} cy={300}>
          <Panel x={110} y={160} w={400} h={290} />
          <g transform="translate(310 400)">
            <XeMay2 s={1.1} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tNha} cx={730} cy={300}>
          <Panel x={540} y={160} w={400} h={290} />
          <g transform="translate(740 405)">
            <XeHoi2 s={0.98} />
          </g>
        </NhomNay>
        {hien(t, tMay + 0.5, 0.3) > 0.5 && <DauTich x={470} y={205} r={34} dung={false} />}
        {hien(t, tNha + 0.5, 0.3) > 0.5 && <DauTich x={900} y={205} r={34} dung={false} />}
        {/* xe cấp cứu chạy vào */}
        {hien(t, tCc, 0.3) > 0 && (
          <g transform={`translate(${ax} ${GY})`} opacity={hien(t, tCc, 0.3)}>
            <XeCapCuu2 s={1.4} t={t} chay={t < tDi + 3.2} />
          </g>
        )}
        {hien(t, tCc + 1.2, 0.3) > 0.5 && <DauTich x={ax + 20} y={595} r={30} />}
        <DaySang tu={946} />
      </Svg>
      <Nhan t={t} at={tMay + 0.3} x={525} y={480} text={C.c_xeNha} nen="#7a6f62" co={36} />
      <Nhan t={t} at={tCc + 0.6} x={ax - 20} y={604} text={C.c_xeCapCuu} nen={XANH_LA} co={36} />
      <Nhan t={t} at={k('nơi')} x={1660} y={410} text={C.c_noiDieuTri} nen={CAM} co={34} />
      <The t={t} at={tDi} x={990} y={170} w={470} h={250} nen="#fffaf2" vien={XANH_LA}>
        <Chu text={C.c_thang} co={36} />
        <Chu text={C.c_nguonCdc} co={26} dam={600} mau={CHU_PHU} mt={14} />
      </The>
    </>
  );
};

const c43: Bang = ({t, b, k}) => {
  const hang = [
    {at: k('nghi'), text: C.c_h1, icon: <g transform="scale(0.2)"><Nao /></g>},
    {at: k('thấy'), text: C.c_h2, icon: <g transform="scale(0.5)"><MatNhin2 /></g>},
    {at: k('bắt đầu'), text: C.c_h3, icon: <DongHo2 r={34} goc={120} bong={false} />},
    {at: k('địa chỉ'), text: C.c_h4, icon: <GhimBanDo s={0.85} />},
  ];
  const SAN = 885;
  const tai = tayDenDiem(1, 70, -452);
  const nguoi = viTriTay(1, tai);
  const noi = Math.sin(t * 9) > 0 && t > b + 0.3 && t < b + 5.3;
  return (
    <>
      <Svg>
        <DefsC />
        <Phong t={t} buoi="ngay" san={760} cuaSo={null} den={null} tranh cay={false} dongHo={false} mo={0.25} />
        <Tham x={380} y={SAN - 6} rx={330} ry={44} />
        <CayChau x={140} y={SAN - 40} t={t} s={0.8} />
        <g transform={`translate(380 ${SAN})`} opacity={hien(t, b + 0.1, 0.6)}>
          <NguoiDung s={0.88} ao="#8fb3d9" quan="#5b6478" toc="nu" mat={noi ? 'noi' : 'binh'} tayT={[10, 10]} tayP={tai} dauNghieng={4 + 2 * Math.sin(t * 1.3)} tho={Math.sin(t * 1.4)}>
            <DienThoaiCamTay x={nguoi.hx + 6} y={nguoi.hy - 8} g={-8} />
            <g transform={`translate(${nguoi.hx + 36} ${nguoi.hy - 20})`}>
              <SongNho t={t} />
            </g>
          </NguoiDung>
        </g>
        {/* giao diện cuộc gọi */}
        <g opacity={hien(t, b + 0.2, 0.5)}>
          <Panel x={690} y={160} w={1140} h={690} r={44} fill="#f9f4e8" />
          <rect x={714} y={184} width={1092} height={128} rx={30} fill="#2f6fb3" />
          <rect x={714} y={184} width={1092} height={128} rx={30} fill="url(#vc-kinh)" opacity={0.35} />
          <circle cx={800} cy={248} r={42} fill="#fff" />
          <path d="M 784 244 C 780 262 796 276 816 270" stroke="#2f6fb3" strokeWidth={9} strokeLinecap="round" fill="none" transform="translate(2 -2)" />
          <circle cx={1730} cy={248} r={20} fill="#5fe08f" opacity={0.6 + 0.4 * Math.sin(t * 4)} />
        </g>
        {hang.map((h, i) => {
          const p = hien(t, h.at + 0.4, 0.3);
          return (
            <g key={i} opacity={hien(t, h.at, 0.4)}>
              <rect x={730} y={338 + i * 122} width={1060} height={104} rx={26} fill="#fffdf8" stroke="#e7d6b8" strokeWidth={4} />
              <circle cx={800} cy={390 + i * 122} r={40} fill="#f3ecdc" />
              <g transform={`translate(800 ${390 + i * 122})`}>{h.icon}</g>
              <g opacity={p}>
                <DauTich x={1730} y={390 + i * 122} r={28} />
              </g>
            </g>
          );
        })}
        <DaySang tu={920} />
      </Svg>
      <div style={{position: 'absolute', left: 870, top: 210, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: '#fff', opacity: hien(t, b + 0.3, 0.5)}}>
        {C.c_so115}
        <span style={{fontSize: 40, fontWeight: 800, marginLeft: 26}}>{C.c_cuocGoi}</span>
      </div>
      {hang.map((h, i) => (
        <div key={i} style={{position: 'absolute', left: 870, top: 352 + i * 122, fontFamily: FONT, fontWeight: 800, fontSize: 46, color: NAVY, opacity: hien(t, h.at + 0.1, 0.4), transform: `translateX(${14 * (1 - hien(t, h.at + 0.1, 0.4))}px)`}}>
          {h.text}
        </div>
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
        <DefsC />
        <Phong t={t} buoi="ngay" san={770} cuaSo={null} den={null} tranh cay={false} dongHo={false} />
        {/* đồng hồ treo tường + sổ ghi giờ */}
        <NhomNay t={t} at={tGhi} cx={1360} cy={270}>
          <g transform="translate(1360 270)">
            <DongHo2 r={100} goc={(t * 6 * 3) % 360} giay={(t * 90) % 360} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tGhi + 0.3} cx={1640} cy={300}>
          <g transform="translate(1650 310)">
            <SoTay s={0.5} xoay={6}>
              <g opacity={hien(t, tGhi + 1.2, 0.3)}>
                <DauTich x={60} y={-90} r={36} />
              </g>
              <g transform="translate(0 -30)">
                <DongHo2 r={64} goc={200} bong={false} />
              </g>
            </SoTay>
          </g>
        </NhomNay>
        {/* người bệnh nằm ngửa, đầu hơi cao */}
        <g transform="translate(110 660) scale(0.9)" opacity={hien(t, b + 0.2, 0.6)}>
          <Giuong />
          <NguoiNam t={t} tuThe="ngua" mat="met" xe={0.6} dauCao={1} />
        </g>
        {/* cận cảnh cổ áo nới lỏng */}
        <g opacity={hien(t, tNoi - 0.3, 0.5)}>
          <path d="M 200 540 L 560 360" stroke={CAM} strokeWidth={5} strokeDasharray="10 12" fill="none" />
          <circle cx={640} cy={300} r={112} fill="#5a3d22" opacity={0.1} transform="translate(0 10)" />
          <clipPath id="c44-co">
            <circle cx={640} cy={300} r={100} />
          </clipPath>
          <circle cx={640} cy={300} r={108} fill="#c39b6c" />
          <circle cx={640} cy={300} r={100} fill="#fdeee6" />
          <g clipPath="url(#c44-co)">
            <g transform="translate(640 290) scale(0.78)">
              <CoAoCanh mo={hien(t, tNoi + 0.2, 1.0)} />
            </g>
          </g>
        </g>
        {/* tư thế nằm nghiêng khi buồn nôn */}
        <MuiTen t={t} at={tBuon} x1={790} y1={600} x2={1080} y2={600} cong={-80} mau={CAM} />
        <g transform="translate(1130 660) scale(0.9)" opacity={hien(t, tNg - 0.3, 0.6)}>
          <Giuong />
          <NguoiNam t={t} tuThe="nghieng" mat="nham" xe={0.6} dauCao={0.6} />
        </g>
        <DaySang tu={915} />
      </Svg>
      <Nhan t={t} at={tGhi + 0.2} x={1360} y={420} text={C.c_ghiKhoiPhat} nen={NAVY} co={38} />
      <Nhan t={t} at={tNam} x={420} y={858} text={C.c_namNghi} nen={XANH_LA} co={38} />
      <Nhan t={t} at={tNoi} x={640} y={440} text={C.c_noiLong} nen={NAVY} co={34} />
      <Nhan t={t} at={tBuon} x={1420} y={858} text={C.c_namNghieng} nen={CAM} co={38} />
    </>
  );
};

const c45: Bang = ({t, b, k}) => {
  const tNoi = k('nói chuyện');
  const tTho = k('hơi thở');
  const SAN = 905;
  const di = ve(t, b + 1, 6.6);
  const axe = 760 - 560 * di;
  const cham = [0, 1, 2].map((i) => hien(t, tNoi + 0.25 * i, 0.3) * (1 - an(t, tNoi + 0.25 * i + 2.6, 0.3)));
  const taiTay = tayDenDiem(1, 138, -330);
  const bTay = tayDenDiem(-1, -140, -330);
  const noi = t > tNoi && t < tNoi + 3 && Math.sin(t * 7) > 0;
  const tho = Math.sin(t * 1.6);
  const nhip = 0.5 + 0.5 * tho;
  return (
    <>
      <Svg>
        <DefsC />
        <defs>
          <clipPath id="c45-cua">
            <rect x={1280} y={240} width={470} height={330} rx={14} />
          </clipPath>
        </defs>
        <Phong t={t} buoi="ngay" san={790} cuaSo={null} den={null} tranh={false} cay={false} dongHo={false} />
        {/* cửa sổ nhìn ra phố: xe cấp cứu tới */}
        <g opacity={hien(t, b + 0.3, 0.6)}>
          <rect x={1250} y={210} width={530} height={390} rx={26} fill="#fff8ec" stroke="#c39b6c" strokeWidth={14} />
          <g clipPath="url(#c45-cua)">
            <rect x={1280} y={240} width={470} height={330} fill="url(#vg-troi-ngay)" />
            <g fill="#c9d6e3">
              <rect x={1290} y={360} width={90} height={150} />
              <rect x={1400} y={320} width={110} height={190} />
              <rect x={1540} y={380} width={90} height={130} />
              <rect x={1650} y={340} width={110} height={170} />
            </g>
            <rect x={1280} y={500} width={470} height={80} fill="#7d838e" />
            <line x1={1280} y1={545} x2={1750} y2={545} stroke="#fffaf2" strokeWidth={6} strokeDasharray="34 26" />
            <g transform={`translate(${1280 + axe * 0.8 + 140} 560) scale(-0.42 0.42)`}>
              <XeCapCuu2 t={t} chay={false} />
            </g>
          </g>
          <rect x={1505} y={240} width={10} height={330} fill="#fff8ec" />
          <rect x={1280} y={395} width={470} height={10} fill="#fff8ec" />
          <rect x={1230} y={590} width={570} height={20} rx={8} fill="#f2e3c9" stroke="#d9c4a2" strokeWidth={3} />
        </g>
        <Tham x={640} y={SAN - 10} />
        <g transform={`translate(640 ${SAN})`}>
          <GheSofa />
        </g>
        <CayChau x={1100} y={SAN - 30} t={t} s={0.85} />
        {/* người bệnh (phải) thở nhẹ; người nhà (trái) nắm tay */}
        <g transform={`translate(790 ${SAN})`}>
          <circle cx={0} cy={-270} r={70 + 10 * nhip} fill="none" stroke="#7fb8e0" strokeWidth={5} opacity={0.5 * hien(t, tTho - 0.3, 0.5) * (0.4 + 0.6 * nhip)} />
          <NguoiDung s={1} ngoi ao="#f0c777" quan="#6b5a4a" toc="ong" kinh mat="binh" xe={0.6} tayT={bTay} tayP={[8, 6]} dauNghieng={-3 * Math.sin(t * 0.7)} tho={tho} />
        </g>
        <g transform={`translate(510 ${SAN})`}>
          <NguoiDung s={1} ngoi ao="#e9a48e" quan="#5b6478" toc="nu" mat={noi ? 'noi' : 'vui'} tayT={[10, 10]} tayP={taiTay} dauNghieng={7 + 2 * Math.sin(t * 0.9)} tho={Math.sin(t * 1.3)} />
        </g>
        {/* bong bóng lời nói */}
        <g opacity={hien(t, tNoi, 0.4)}>
          <path d="M 470 420 L 500 452 L 520 416 Z" fill="#fffaf2" stroke="#e7d6b8" strokeWidth={5} strokeLinejoin="round" />
          <rect x={380} y={330} width={200} height={90} rx={40} fill="#fffaf2" stroke="#e7d6b8" strokeWidth={5} />
          {cham.map((o, i) => (
            <circle key={i} cx={440 + i * 40} cy={375} r={10} fill={CAM} opacity={o} />
          ))}
        </g>
        <Bui t={t} so={14} x0={250} x1={1050} y0={200} y1={800} mau="#fff2c4" r={3.5} op={0.6} seed={6} toc={9} />
        <DaySang tu={925} />
      </Svg>
      <Nhan t={t} at={b + 0.8} x={640} y={252} text={C.c_oCanh} nen={XANH_LA} co={38} />
      <Nhan t={t} at={tTho} x={1500} y={672} text={C.c_hoiTho} nen={NAVY} co={34} />
    </>
  );
};

export const BANG_C3: Record<string, Bang> = {'c3-1': c31, 'c3-2': c32, 'c3-3': c33, 'c3-4': c34, 'c3-5': c35, 'c3-6': c36, 'c3-7': c37, 'c3-8': c38, 'c3-9': c39};
export const BANG_C4: Record<string, Bang> = {'c4-1': c41, 'c4-2': c42, 'c4-3': c43, 'c4-4': c44, 'c4-5': c45};
