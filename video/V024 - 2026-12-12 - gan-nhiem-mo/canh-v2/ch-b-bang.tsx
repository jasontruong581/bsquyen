/* Bảng cảnh của khe B (Chương 2 "Lịch sử tên gọi", Chương 4 "Nguyên nhân và yếu tố nguy cơ"). Mỗi cảnh lời một bảng (ve-chung.tsx: ChuongBang);
   mốc theo lời bằng k('cụm'), mốc SFX đã chốt (ch-b-sfx.ts) tính từ đầu cảnh `b + giây`. Chữ ở chu-b.ts; vật ở vat-b.tsx (Chương 2) và vat-b2.tsx (Chương 4).
   Chương 2: tư liệu phòng xét nghiệm 1980 (sepia) rồi chuyển sang hiện đại ở 2023. Chương 4: phòng khám ấm, người nhiều vóc dáng, không đổ lỗi. */
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CHU_B as C} from './chu-b';
import {
  BienCam, Bust, Ch, ChongHoSo, CoHieu, DauDongThuan, HoSo, KinhHienVi, LopSepia, LyRuou, MatBan, MoGanTB, NhanGiay, PhongLab, ToGiay, But, lerp,
} from './vat-b';
import {
  BieuTuong, ChuPill, ChuoiXoan, CuaSoRem, Den, HinhCan, HinhDuong, HinhHuyetAp, HinhMoMau, MAU_YT, TiaNang, Token, type LoaiYeuTo,
} from './vat-b2';
import {CAM, CHU_PHU, DO, FONT, NAVY, MuiTen, NenGiay, Nguoi, NhomNay, Nhan, Svg, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';
import {Bong, Bui, DA_NGUOI, DA_TOI, DauNguoi, NguoiDung, Phong, ngau, viTriTay} from './ve-giau';
import {GanVe} from './vat-gan-2d';

const dong = (s: string, n: number) => {
  const tu = s.split(' ');
  const out: string[] = [];
  let cur = '';
  for (const w of tu) {
    if ((cur + ' ' + w).trim().length > n && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + ' ' + w).trim();
  }
  if (cur) out.push(cur);
  return out;
};

/** Nhiều dòng chữ căn giữa */
const NhieuDong = ({x, y, text, n, co = 36, lh = 1.25, mau = NAVY, dam = 800, op = 1}: {x: number; y: number; text: string; n: number; co?: number; lh?: number; mau?: string; dam?: number; op?: number}) => (
  <g>
    {dong(text, n).map((l, i) => (
      <Ch key={i} x={x} y={y + i * co * lh} co={co} mau={mau} dam={dam} op={op}>
        {l}
      </Ch>
    ))}
  </g>
);

/** Thẻ trắng bo góc có bóng (SVG) */
const TheSvg = ({x, y, w, h, vien = '#efe2cb', nen = '#fffdf8', r = 30}: {x: number; y: number; w: number; h: number; vien?: string; nen?: string; r?: number}) => (
  <g>
    <rect x={x + 4} y={y + 14} width={w} height={h} rx={r} fill="#3a2614" opacity={0.14} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={nen} stroke={vien} strokeWidth={4} />
    <rect x={x} y={y} width={w} height={h * 0.45} rx={r} fill="url(#vg-sang)" opacity={0.35} />
  </g>
);

/* ======================== CHƯƠNG 2 ======================== */

/** Tờ lịch treo tường: dải đỏ có lỗ gáy, số lớn ở giữa */
const TLich = ({x, y, w = 220, h = 250, text, tho = 0}: {x: number; y: number; w?: number; h?: number; text: string; tho?: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${1.5 * tho})`}>
    <rect x={-w / 2 + 5} y={8} width={w} height={h} rx={10} fill="#3a2614" opacity={0.18} />
    <rect x={-w / 2} y={0} width={w} height={h} rx={10} fill="#fffaf0" stroke="#d9c7a0" strokeWidth={4} />
    <path d={`M ${-w / 2} 10 Q ${-w / 2} 0 ${-w / 2 + 10} 0 H ${w / 2 - 10} Q ${w / 2} 0 ${w / 2} 10 V 56 H ${-w / 2} Z`} fill="#b8452f" />
    {[-60, 0, 60].map((dx) => (
      <circle key={dx} cx={dx} cy={16} r={7} fill="#fffaf0" />
    ))}
    <Ch x={0} y={h * 0.64} co={78} mau={NAVY} dam={900}>
      {text}
    </Ch>
    <path d={`M ${-w / 2 + 26} ${h - 40} H ${w / 2 - 26} M ${-w / 2 + 26} ${h - 24} H ${w / 2 - 70}`} stroke="#d9c7a0" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/* ---- c2-1: phòng xét nghiệm 1980 ---- */
const c21: Bang = ({t, b}) => {
  const T = (d: number) => b + d;
  const tho = Math.sin(t * 1.7);
  const nHoSo = (t > T(3.2) ? 2 : 0) + Math.floor(12 * smooth(clamp01((t - T(6.02)) / 0.8)));
  const tay = viTriTay(1, [38, 82]);
  const lens = nay(t, T(8.02), 0.55);
  const lensOp = hien(t, T(8.02), 0.3);
  return (
    <>
      <Svg>
        <PhongLab t={t} />
        <Bui t={t} so={16} x0={80} x1={1840} y0={200} y1={860} mau="#fff2d0" r={4} op={0.55} seed={31} toc={8} />
        <NhomNay t={t} at={T(0.29)} cx={1110} cy={360}>
          <TLich x={1110} y={250} text={C.b_nam1980} tho={tho} />
        </NhomNay>
        {/* kính hiển vi */}
        <g transform="translate(800 716)">
          <KinhHienVi s={1.15} />
        </g>
        {/* bác sĩ nghiên cứu: áo blouse, cầm hồ sơ */}
        <g transform={`translate(390 874) scale(0.95)`} opacity={hien(t, b, 0.5)}>
          <NguoiDung ao="#fbfbf4" quan="#5d6f86" toc="nam" mat="binh" kinh tho={tho} tayT={[10, 8]} tayP={[38, 82]}>
            <g transform={`translate(${tay.hx} ${tay.hy}) rotate(-12)`}>
              <g transform="translate(-58 -44)">
                <HoSo w={116} h={84} />
              </g>
            </g>
            <path d="M -66 -300 L -50 -232 M 66 -300 L 50 -232" stroke="#d6d6cc" strokeWidth={3} />
          </NguoiDung>
        </g>
        {/* chồng 20 hồ sơ */}
        <g transform="translate(1190 716)">
          <ChongHoSo n={nHoSo} w={210} t={t} />
        </g>
        {/* thẻ Mayo Clinic */}
        <NhomNay t={t} at={T(1.8)} cx={1480} cy={190}>
          <path d="M 1330 112 L 1380 150 M 1630 112 L 1580 150" stroke="#8a6a4a" strokeWidth={4} />
          <rect x={1262} y={154} width={436} height={88} rx={20} fill="#3a2614" opacity={0.18} transform="translate(5 8)" />
          <rect x={1260} y={150} width={440} height={88} rx={20} fill={NAVY} />
          <rect x={1260} y={150} width={440} height={30} rx={15} fill="#fff" opacity={0.12} />
          <Ch x={1480} y={212} co={52} mau="#fbf1e1" dam={900}>
            {C.b_mayo}
          </Ch>
        </NhomNay>
        <ChuPill x={1480} y={276} text={C.b_hoaKy} co={34} at={T(3.71)} t={t} />
        {/* chùm sáng từ kính tới vòng soi */}
        <g opacity={lensOp * 0.9}>
          <path d="M 842 556 L 1296 392 L 1296 608 Z" fill="#fff6d6" opacity={0.28} />
          <path d="M 842 556 L 1296 392 M 842 556 L 1296 608" stroke="#fff" strokeWidth={3} strokeDasharray="6 12" opacity={0.7} />
        </g>
        {lensOp > 0 && (
          <g transform={`translate(1486 500) scale(${0.6 + 0.4 * lens})`} opacity={lensOp}>
            <MoGanTB r={190} mo={0.85} t={t} />
          </g>
        )}
        <LopSepia />
      </Svg>
      <Nhan t={t} at={T(6.02)} x={1190} y={546} text={C.b_hoSo20} nen={CAM} co={44} />
      <Nhan t={t} at={T(8.5)} x={1486} y={760} text={C.b_duoiKinh} co={34} />
      <Nhan t={t} at={T(9.4)} x={1700} y={420} text={C.b_giotMo} nen="#fffdf8" mau={NAVY} co={32} />
    </>
  );
};

/* ---- c2-2: những người này không uống rượu thường xuyên; chưa có tên ---- */
const c22: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const bay = nay(t, T(2.95), 0.6);
  const lac = 6 * Math.sin(t * 5) * Math.exp(-(t - T(2.95)) * 1.2) * hien(t, T(2.95), 0.1);
  const ng = [
    {x: 330, ao: '#8fb3d9', toc: 'nam' as const, at: 0.2, da: DA_NGUOI},
    {x: 590, ao: '#e9a98a', toc: 'nu' as const, at: 0.45, da: DA_TOI},
    {x: 850, ao: '#a9cfa4', toc: 'ong' as const, at: 0.7, da: DA_NGUOI},
  ];
  return (
    <>
      <Svg>
        <PhongLab t={t} kheCuaSo ke={false} />
        <Bui t={t} so={14} x0={80} x1={1840} y0={200} y1={860} mau="#fff2d0" r={4} op={0.5} seed={32} toc={8} />
        {ng.map((p, i) => (
          <g key={i} transform={`translate(${p.x} 878) scale(0.82)`} opacity={hien(t, T(p.at), 0.5)}>
            <NguoiDung ao={p.ao} toc={p.toc} da={p.da} mat="binh" tho={Math.sin(t * 1.6 + i)} tayT={[8, 6]} tayP={[8, 6]} />
          </g>
        ))}
        <NhomNay t={t} at={T(1.0)} cx={590} cy={280}>
          <g transform="translate(590 282)">
            <BienCam r={92}>
              <g transform="translate(0 48) scale(0.5)">
                <LyRuou />
              </g>
            </BienCam>
          </g>
        </NhomNay>
        {/* hồ sơ chưa có tên, dấu hỏi lớn */}
        <g transform={`translate(1090 ${416 + 4 * Math.sin(t * 1.3)})`} opacity={hien(t, T(2.3), 0.5)}>
          <HoSo w={430} h={310} />
        </g>
        <g transform={`translate(1305 ${600 - 18 * bay}) rotate(${lac}) scale(${0.5 + 0.5 * bay})`} opacity={hien(t, T(2.95), 0.2)}>
          <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={300} fill={CAM} stroke="#fff" strokeWidth={10} paintOrder="stroke">
            ?
          </text>
        </g>
        <LopSepia />
      </Svg>
      <Nhan t={t} at={T(1.1)} x={590} y={420} text={C.b_khongRuouThuongXuyen} co={32} />
      <Nhan t={t} at={k('chưa')} x={1305} y={810} text={C.b_chuaCoTen} nen={CAM} co={50} />
    </>
  );
};

/* ---- c2-3: đặt tên NASH ---- */
const c23: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const tViet = T(1.4);
  const p = smooth(clamp01((t - tViet) / 1.8));
  const W = 780;
  const nash = nay(t, T(3.62), 0.5);
  const sock = clamp01((t - T(3.62)) / 0.5);
  const dong3 = t > tViet - 0.2 && t < tViet + 2.0;
  return (
    <>
      <Svg>
        <defs>
          <linearGradient id="go-ban" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c9a273" />
            <stop offset="100%" stopColor="#b08556" />
          </linearGradient>
          <clipPath id="viet-clip">
            <rect x={0} y={0} width={W * p} height={120} />
          </clipPath>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#go-ban)" />
        {Array.from({length: 14}, (_, i) => (
          <path key={i} d={`M 0 ${80 + i * 80} Q 480 ${60 + i * 80 + 10 * ngau(i)} 960 ${80 + i * 80} T 1920 ${84 + i * 80}`} stroke="#8a6642" strokeWidth={3} fill="none" opacity={0.25} />
        ))}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#vg-toi)" opacity={0.35} />
        <Bui t={t} so={14} mau="#fff2d0" r={4} op={0.5} seed={33} toc={8} />
        {/* các tờ giấy rải trên bàn */}
        <g transform="translate(260 300)"><ToGiay w={220} h={160} xoay={-9} /></g>
        <g transform="translate(1660 300)"><ToGiay w={220} h={160} xoay={7} /></g>
        {/* hồ sơ lớn */}
        <g transform="translate(470 300)" opacity={hien(t, b, 0.4)}>
          <HoSo w={1000} h={560} giay />
        </g>
        {/* nhãn tên viết tay */}
        <g transform={`translate(520 ${400 + 2 * Math.sin(t * 1.2)})`} opacity={hien(t, T(0.7), 0.4)}>
          <NhanGiay w={W + 20} h={110} xoay={-3}>
            <g transform="translate(46 0)" clipPath="url(#viet-clip)">
              <text x={0} y={72} fontFamily={FONT} fontWeight={800} fontStyle="italic" fontSize={40} fill="#1f3b63">
                {C.b_tenNash}
              </text>
            </g>
          </NhanGiay>
        </g>
        {dong3 && (
          <g transform={`translate(${566 + W * p} ${470 + 8 * Math.sin(t * 14)})`}>
            <But />
          </g>
        )}
        {/* NASH đóng dấu */}
        {t >= T(3.62) && (
          <g transform={`translate(1220 690) rotate(-7) scale(${0.6 + 0.4 * nash})`} opacity={hien(t, T(3.62), 0.2)}>
            <circle r={150 * (0.6 + 0.8 * sock)} fill="none" stroke={CAM} strokeWidth={6 * (1 - sock)} opacity={0.6 * (1 - sock)} />
            <rect x={-170} y={-64} width={340} height={128} rx={30} fill={NAVY} />
            <rect x={-170} y={-64} width={340} height={44} rx={22} fill="#fff" opacity={0.14} />
            <Ch x={0} y={32} co={92} mau="#fbf1e1" dam={900} ls={6}>
              {C.b_nash}
            </Ch>
          </g>
        )}
        <g transform="translate(250 760)">
          <ellipse cx={4} cy={12} rx={104} ry={34} fill="#3a2614" opacity={0.18} />
          <ellipse rx={96} ry={30} fill="#f6efe2" stroke="#d9c7a0" strokeWidth={4} />
          <ellipse cy={-12} rx={62} ry={20} fill="#fffaf0" stroke="#d9c7a0" strokeWidth={3} />
          <ellipse cy={-12} rx={50} ry={14} fill="#6b4a30" />
          <path d="M 62 -16 Q 98 -16 90 6 Q 84 20 62 10" fill="none" stroke="#e3d6bd" strokeWidth={9} strokeLinecap="round" />
          <path d={`M -14 ${-42 - 6 * Math.sin(t * 2)} q 8 -16 0 -30 M 12 ${-40 - 6 * Math.sin(t * 2 + 1)} q 8 -16 0 -30`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.45} />
        </g>
        <g transform="translate(1700 450) rotate(14)">
          <ToGiay w={230} h={170} />
        </g>
        <g transform="translate(1640 700) rotate(-30)" opacity={0.9}>
          <circle r={64} fill="none" stroke="#6b5440" strokeWidth={12} />
          <circle r={56} fill="#e9f3f7" opacity={0.5} />
          <rect x={58} y={-10} width={110} height={22} rx={10} fill="#6b5440" />
        </g>
        <LopSepia />
      </Svg>
    </>
  );
};

/* ---- c2-4: ghi nhận ngày càng nhiều; chiếc ô NAFLD ---- */
const FILA = [330, 480, 630, 780];
const SPINE = ['#e3bd72', '#d8a85e', '#e9c98a', '#cf9f58', '#c9d6a0', '#a9c4de'];
const KeHoSo = ({t, tu, dai}: {t: number; tu: number; dai: number}) => {
  const N = Math.floor(smooth(clamp01((t - tu) / dai)) * 288);
  return (
    <g>
      <rect x={60} y={170} width={1800} height={680} rx={20} fill="#efe1c4" opacity={0.6} />
      {FILA.map((y, r) => (
        <g key={r}>
          {Array.from({length: 72}, (_, i) => {
            const rank = ((r * 72 + i) * 97) % 288;
            if (rank >= N) return null;
            const h = 64 + 44 * ngau(r * 72 + i);
            const nap = 0.9 + 0.1 * Math.sin(t * 2 + i);
            return (
              <g key={i} opacity={nap}>
                <rect x={96 + i * 24} y={y - h} width={20} height={h} rx={3} fill={SPINE[(i + r) % SPINE.length]} />
                <rect x={96 + i * 24} y={y - h} width={20} height={6} rx={3} fill="#fff" opacity={0.3} />
                <rect x={100 + i * 24} y={y - h + 16} width={12} height={16} rx={2} fill="#fffaf0" opacity={0.85} />
              </g>
            );
          })}
          <rect x={80} y={y} width={1780} height={14} rx={5} fill="#8b6a45" />
          <rect x={80} y={y} width={1780} height={4} rx={2} fill="#fff" opacity={0.25} />
        </g>
      ))}
    </g>
  );
};

const c24: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const tuan = T(5.72);
  const op = hien(t, tuan - 0.05, 0.3);
  const s = nay(t, tuan, 0.6);
  const nap = 0.35 * Math.sin(t * 3);
  const veMo = hien(t, tuan, 0.8);
  return (
    <>
      <Svg>
        <KeHoSo t={t} tu={T(0.7)} dai={4.8} />
        <rect x={0} y={0} width={1920} height={1080} fill="#fbf1e1" opacity={0.55 * veMo} />
        {/* chiếc ô NAFLD */}
        {op > 0 && (
          <g opacity={op} transform={`translate(960 410) scale(${0.65 + 0.35 * s}) translate(-960 -410)`}>
            <path d="M 340 420 C 340 230, 600 150, 960 150 C 1320 150, 1580 230, 1580 420 Q 1430 490 1280 420 Q 1120 490 960 420 Q 800 490 640 420 Q 490 490 340 420 Z" fill="#3a2614" opacity={0.18} transform="translate(8 14)" />
            <path d="M 340 420 C 340 230, 600 150, 960 150 C 1320 150, 1580 230, 1580 420 Q 1430 490 1280 420 Q 1120 490 960 420 Q 800 490 640 420 Q 490 490 340 420 Z" fill="#2f6fb0" />
            <path d="M 960 150 C 820 190, 700 300, 640 420 Q 800 490 960 420 C 960 330, 960 240, 960 150 Z" fill="#3f84c9" opacity={0.65} />
            <path d="M 960 150 C 1100 190, 1220 300, 1280 420 Q 1120 490 960 420 C 960 330, 960 240, 960 150 Z" fill="#3f84c9" opacity={0.65} />
            <path d="M 960 150 C 640 170, 400 290, 340 420 M 960 150 C 1280 170, 1520 290, 1580 420 M 960 150 C 820 220, 700 320, 640 420 M 960 150 C 1100 220, 1220 320, 1280 420 M 960 150 V 420" stroke="#fff" strokeWidth={5} fill="none" opacity={0.28} />
            <path d="M 440 250 C 560 190, 760 160, 900 160" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.35} />
            <circle cx={960} cy={140} r={12} fill="#d9a441" />
            <Ch x={960} y={352} co={124} mau="#fffaf2" dam={900} ls={6}>
              {C.b_nafld}
            </Ch>
            <path d="M 640 440 L 550 484 M 1280 440 L 1370 484" stroke="#2f6fb0" strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" />
          </g>
        )}
        {/* hai nhánh */}
        <NhomNay t={t} at={k('dạng nhẹ')} cx={550} cy={660}>
          <TheSvg x={250} y={490} w={600} h={360} />
          <g transform={`translate(550 ${640 + 4 * Math.sin(t * 1.4)})`}>
            <GanVe s={0.8} mo={0.45} sang={0.2} />
          </g>
        </NhomNay>
        <NhomNay t={t} at={k('dạng có')} cx={1370} cy={660}>
          <TheSvg x={1070} y={490} w={600} h={360} vien="#f0b7ae" />
          <g transform={`translate(1370 ${640 + 4 * Math.sin(t * 1.4 + 1)})`}>
            <circle r={180} fill="#e0623d" opacity={0.12 + 0.05 * Math.sin(t * 3)} />
            <GanVe s={0.8} mo={0.7} />
            {[0, 1, 2].map((j) => {
              const ph = (((t - k('dạng có')) * 0.8 + j / 3) % 1 + 1) % 1;
              return <circle key={j} r={150 + 50 * ph} cx={0} cy={0} fill="none" stroke="#e0623d" strokeWidth={5} opacity={0.5 * (1 - ph)} />;
            })}
            {[-120, 0, 120].map((dx, j) => (
              <path key={j} transform={`translate(${dx} ${-120 - 8 * Math.sin(t * 6 + j)})`} d="M 0 -26 L -12 2 L -2 2 L -8 22 L 12 -6 L 2 -6 Z" fill="#f6c24a" stroke="#e0623d" strokeWidth={3} strokeLinejoin="round" />
            ))}
          </g>
        </NhomNay>
        <Bui t={t} so={12} x0={80} x1={1840} y0={160} y1={880} mau="#fff6dc" r={4} op={0.5} seed={34} toc={9} />
      </Svg>
      <Nhan t={t} at={T(1.5)} x={960} y={218} text={C.b_ngayNhieu} nen={CAM} co={40} an={T(5.5)} />
      <Nhan t={t} at={k('dạng nhẹ')} x={550} y={800} text={C.b_dangNhe} co={34} />
      <Nhan t={t} at={k('dạng có')} x={1370} y={800} text={C.b_dangViem} nen={DO} co={34} />
    </>
  );
};

/* ---- c2-5: hai điểm vướng ---- */
const NGUOI_KS = [
  {mau: '#8fb3d9', da: '#f2c9a0'},
  {mau: '#e9a98a', da: '#e2b08a'},
  {mau: '#a9cfa4', da: '#f2c9a0'},
  {mau: '#c9a6d8', da: '#e8bf98'},
  {mau: '#f0d28a', da: '#e2b08a'},
];

const c25: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const tKhongDo2 = T(7.3);
  const tFatty = T(8.43);
  const tKy = T(10.39);
  const pBien = nay(t, T(4.35), 0.5);
  return (
    <>
      <Svg>
        <TheSvg x={110} y={290} w={790} h={580} />
        <NhomNay t={t} at={T(3.9)} cx={1415} cy={580}>
          <TheSvg x={1020} y={290} w={790} h={580} />
        </NhomNay>
        {/* thẻ 1 */}
        <g opacity={hien(t, T(1.3), 0.4)}>
          <circle cx={170} cy={348} r={36} fill={CAM} />
          <Ch x={170} y={364} co={46} mau="#fff" dam={900}>
            1
          </Ch>
          <NhieuDong x={520} y={352} text={C.b_phuDinh} n={21} co={38} />
        </g>
        <NhomNay t={t} at={T(2.2)} cx={330} cy={640}>
          <g transform={`translate(330 ${650 + 4 * Math.sin(t * 1.5)})`}>
            <GanVe s={0.62} mo={0.5} />
          </g>
        </NhomNay>
        {t >= T(4.35) && (
          <g transform={`translate(640 650) scale(${0.5 + 0.5 * pBien})`} opacity={hien(t, T(4.35), 0.25)}>
            <BienCam r={100}>
              <g transform="translate(0 52) scale(0.58)">
                <LyRuou />
              </g>
            </BienCam>
          </g>
        )}
        {/* thẻ 2 */}
        <g opacity={hien(t, T(4.6), 0.4)}>
          <circle cx={1080} cy={348} r={36} fill={CAM} />
          <Ch x={1080} y={364} co={46} mau="#fff" dam={900}>
            2
          </Ch>
          <NhieuDong x={1450} y={352} text={C.b_honMotNua} n={18} co={38} />
        </g>
        {NGUOI_KS.concat(NGUOI_KS).map((p, i) => {
          const hang = i < 5 ? 0 : 1;
          const cot = i % 5;
          const x = 1110 + cot * 142;
          const y = 450 + hang * 128;
          const noi = i < 6; // hơn một nửa: 6 trên 10
          const at = T(5.0 + 0.1 * i);
          const nhan = noi && t >= tKy;
          return (
            <g key={i} opacity={hien(t, at, 0.35)} transform={`translate(${x} ${y + 3 * Math.sin(t * 1.5 + i)})`}>
              <Nguoi x={0} y={0} s={0.62} mau={noi && t >= tKhongDo2 ? CAM : p.mau} da={p.da} />
              {nhan && (
                <g transform="translate(14 56) rotate(-12)" opacity={hien(t, tKy + 0.12 * i, 0.3)}>
                  <rect x={-20} y={-11} width={40} height={22} rx={5} fill="#fff6dc" stroke="#d9c08a" strokeWidth={2.5} />
                  <path d="M -12 -2 H 12 M -12 5 H 6" stroke="#b9a37a" strokeWidth={2.5} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
      </Svg>
      <Nhan t={t} at={T(0.2)} x={960} y={218} text={C.b_diemVuong} nen={NAVY} co={48} />
      <Nhan t={t} at={T(4.35)} x={640} y={800} text={C.b_khongDoRuou} nen={DO} co={38} />
      <Nhan t={t} at={tKhongDo2} x={1230} y={716} text={C.b_khongDoRuou} nen={DO} co={34} />
      <Nhan t={t} at={tFatty} x={1520} y={716} text={C.b_fatty} nen={CAM} co={34} />
      <Nhan t={t} at={T(9.2)} x={1520} y={768} text={C.b_nghiaLaMo} nen="#fffdf8" mau={NAVY} co={30} />
      <Nhan t={t} at={tKy} x={1415} y={834} text={C.b_keThi} nen="#8a3b6a" co={34} />
    </>
  );
};

/* ---- c2-6: hội nghị tháng 6 năm 2023 ---- */
const c26: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const co = [
    {x: 720, mau: '#2f6fb0', bieu: 'vong' as const, chu: C.b_hoaKy, at: T(2.3), atChu: k('Hoa'), tem: T(2.5), ph: 0},
    {x: 1060, mau: '#2f8aa8', bieu: 'sao' as const, chu: C.b_chauAu, at: T(2.4), atChu: k('châu'), tem: T(3.04), ph: 1.3},
    {x: 1400, mau: '#e0763a', bieu: 'tamgiac' as const, chu: C.b_myLatinh, at: T(2.5), atChu: k('Mỹ'), tem: T(3.73), ph: 2.4},
  ];
  const nguoi = [
    {x: 520, ao: '#7f9fc4', toc: 'nu' as const, da: DA_NGUOI, at: 0.3},
    {x: 740, ao: '#c78a74', toc: 'nam' as const, da: DA_TOI, at: 0.45},
    {x: 960, ao: '#8aa78f', toc: 'ba' as const, da: DA_NGUOI, at: 0.6},
    {x: 1180, ao: '#9a8fbd', toc: 'nam' as const, da: DA_NGUOI, at: 0.75},
    {x: 1400, ao: '#d8a15a', toc: 'nu' as const, da: DA_TOI, at: 0.9},
  ];
  return (
    <>
      <Svg>
        <defs>
          <linearGradient id="hop-tuong" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eef3f6" />
            <stop offset="100%" stopColor="#dbe4ea" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#hop-tuong)" />
        {Array.from({length: 16}, (_, i) => (
          <rect key={i} x={i * 130 + 10} y={120} width={44} height={620} rx={8} fill="#cfdae2" opacity={0.55} />
        ))}
        <rect x={0} y={640} width={1920} height={440} fill="#c8b394" />
        <rect x={0} y={640} width={1920} height={10} fill="#a89476" />
        <rect x={0} y={640} width={1920} height={440} fill="url(#vg-toi)" opacity={0.45} />
        <Bui t={t} so={14} mau="#fff" r={4} op={0.6} seed={35} toc={8} />
        {/* lịch tháng 6 năm 2023 */}
        <NhomNay t={t} at={T(0.1)} cx={330} cy={400}>
          <g transform="translate(330 250)">
            <rect x={-150} y={0} width={300} height={290} rx={16} fill="#3a2614" opacity={0.16} transform="translate(6 10)" />
            <rect x={-150} y={0} width={300} height={290} rx={16} fill="#fffdf8" stroke="#cfd8de" strokeWidth={4} />
            <path d="M -150 16 Q -150 0 -134 0 H 134 Q 150 0 150 16 V 70 H -150 Z" fill="#2f6fb0" />
            {[-80, 0, 80].map((dx) => (
              <circle key={dx} cx={dx} cy={20} r={8} fill="#fffdf8" />
            ))}
            <Ch x={0} y={142} co={60} mau={NAVY} dam={900}>
              Tháng 6
            </Ch>
            <Ch x={0} y={224} co={74} mau={CAM} dam={900}>
              2023
            </Ch>
          </g>
        </NhomNay>
        {/* ba lá cờ phía sau */}
        {co.map((c, i) => (
          <NhomNay key={i} t={t} at={c.at} cx={c.x + 100} cy={420}>
            <g transform={`translate(${c.x} 650)`}>
              <CoHieu t={t} h={380} mau={c.mau} bieu={c.bieu} ph={c.ph} />
            </g>
          </NhomNay>
        ))}
        {/* người họp (bán thân) sau bàn */}
        {nguoi.map((p, i) => (
          <g key={i} transform={`translate(${p.x} 724)`} opacity={hien(t, T(p.at), 0.5)}>
            <Bust s={0.9} ao={p.ao} toc={p.toc} da={p.da} mat={i === 2 ? 'vui' : 'binh'} kinh={i % 2 === 0} tho={Math.sin(t * 1.5 + i)} nghieng={2 * Math.sin(t * 0.7 + i)} />
          </g>
        ))}
        {/* bàn tròn */}
        <g transform="translate(960 770)">
          <MatBan rx={790} ry={96} />
        </g>
        {/* ba văn bản + dấu đồng thuận */}
        {co.map((c, i) => (
          <g key={i} transform={`translate(${c.x + 40} 776)`} opacity={hien(t, T(2.2), 0.4)}>
            <ToGiay w={200} h={120} xoay={i === 1 ? 3 : -4 + 6 * i} />
            <g transform="translate(0 -6)">
              <DauDongThuan t={t} at={c.tem} r={92} goc={-14 + 12 * i} chu={C.b_dongThuan} />
            </g>
          </g>
        ))}
      </Svg>
      {co.map((c, i) => (
        <Nhan key={i} t={t} at={c.atChu} x={c.x + 110} y={238} text={c.chu} co={34} nen={c.mau} />
      ))}
      <Nhan t={t} at={T(1.3)} x={960} y={170} text={C.b_hiepHoiGan} nen={NAVY} co={38} an={T(4.3)} />
      <Nhan t={t} at={T(4.4)} x={960} y={872} text={C.b_tenMoi} nen={XANH_LA} co={46} />
    </>
  );
};

/* ---- c2-7: đổi tên, 98% ---- */
const MauTen = ({x, y, text, nen, at, t, gach, co = 66}: {x: number; y: number; text: string; nen: string; at: number; t: number; gach?: number; co?: number}) => {
  const p = hien(t, at, 0.35);
  if (p <= 0) return null;
  const s = nay(t, at, 0.45);
  const w = text.length * co * 0.62 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * s})`} opacity={p}>
      <rect x={-w / 2 + 4} y={-co * 0.9 + 10} width={w} height={co * 1.8} rx={co * 0.9} fill="#3a2614" opacity={0.14} />
      <rect x={-w / 2} y={-co * 0.9} width={w} height={co * 1.8} rx={co * 0.9} fill={nen} />
      <rect x={-w / 2} y={-co * 0.9} width={w} height={co * 0.8} rx={co * 0.4} fill="#fff" opacity={0.16} />
      <Ch x={0} y={co * 0.36} co={co} mau="#fffaf2" dam={900} ls={3}>
        {text}
      </Ch>
      {gach !== undefined && hien(t, gach, 0.3) > 0 && <path d={`M ${-w / 2 + 20} 0 L ${-w / 2 + 20 + (w - 40) * hien(t, gach, 0.3)} 0`} stroke={DO} strokeWidth={8} strokeLinecap="round" />}
    </g>
  );
};

const c27: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const tVong = T(4.8);
  const pv = smooth(clamp01((t - tVong) / 1.56)); // tới 98% lúc stamp (6.36)
  const R = 186;
  const L = 2 * Math.PI * R;
  const stamp = nay(t, T(6.36), 0.5);
  const vong = clamp01((t - T(6.36)) / 0.6);
  return (
    <>
      <Svg>
        <g opacity={an(t, T(4.2), 0.4)}>
          <g transform={`translate(1415 ${540 + 5 * Math.sin(t * 1.4)})`} opacity={hien(t, T(0.3), 0.5)}>
            <circle r={300} fill="url(#vg-hao-quang)" opacity={0.9} />
            <GanVe s={1.25} mo={0.5} sang={0.2} />
          </g>
        </g>
        <NhomNay t={t} at={T(4.2)} cx={1415} cy={530}>
          <TheSvg x={1000} y={190} w={830} h={680} />
        </NhomNay>
        {/* hàng đổi tên */}
        <g>
          <MauTen x={270} y={290} text={C.b_nafld} nen="#8d99a6" at={T(0.15)} t={t} gach={T(1.0)} />
          <MuiTen2 t={t} at={T(0.6)} x1={440} x2={540} y={290} />
          <MauTen x={760} y={290} text={C.b_masld} nen={XANH_LA} at={T(0.69)} t={t} />
          <MauTen x={270} y={440} text={C.b_nash} nen="#8d99a6" at={T(2.12)} t={t} gach={T(3.2)} />
          <MuiTen2 t={t} at={T(2.15)} x1={420} x2={520} y={440} />
          <MauTen x={760} y={440} text={C.b_mash} nen={XANH_LA} at={T(2.12)} t={t} />
        </g>
        {/* nhóm bệnh nhân được đối chiếu: 50 người, 49 phù hợp tên mới */}
        <g opacity={an(t, T(10.2), 0.4)}>
          {Array.from({length: 50}, (_, i) => {
            const col = i % 10;
            const row = Math.floor(i / 10);
            const xanh = t >= T(6.36) && i !== 37;
            return (
              <g key={i} opacity={hien(t, T(4.5 + i * 0.035), 0.25)} transform={`translate(${160 + col * 76} ${590 + row * 58 + 2 * Math.sin(t * 1.4 + i)})`}>
                <Nguoi x={0} y={0} s={0.3} mau={xanh ? XANH_LA : '#8d99a6'} da="#f2c9a0" />
              </g>
            );
          })}
        </g>
        {/* hồ sơ cũ còn tên cũ */}
        <g transform={`translate(120 ${590 + 3 * Math.sin(t * 1.3)})`} opacity={hien(t, T(10.7), 0.5)}>
          <HoSo w={390} h={270} />
          <rect x={60} y={146} width={270} height={64} rx={12} fill="#fffaf0" stroke="#c9b48a" strokeWidth={3} />
          <Ch x={195} y={194} co={46} mau="#6b5440" dam={900} ls={3}>
            {C.b_nafld}
          </Ch>
        </g>
        <NhomNay t={t} at={T(10.9)} cx={700} cy={700}>
          <g transform="translate(560 640)">
            <rect x={0} y={0} width={340} height={170} rx={26} fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} />
            <path d="M 0 90 L -26 118 L 12 112 Z" fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} strokeLinejoin="round" />
            <NhieuDong x={170} y={62} text={C.b_gapTenCu} n={20} co={32} />
          </g>
        </NhomNay>
        {/* khung kết quả đối chiếu */}
        <g opacity={hien(t, T(4.4), 0.4)}>
          <NhieuDong x={1415} y={262} text={C.b_nhomDoiChieu} n={30} co={38} />
        </g>
        {t >= tVong && (
          <g transform="translate(1415 560)">
            <circle r={R} fill="none" stroke="#e8dcc6" strokeWidth={56} />
            <circle r={R} fill="none" stroke={XANH_LA} strokeWidth={56} strokeLinecap="butt" strokeDasharray={`${L * 0.98 * pv} ${L}`} transform="rotate(-90)" />
            <circle r={R} fill="none" stroke="#fff" strokeWidth={6} opacity={0.3} strokeDasharray={`${L * 0.98 * pv} ${L}`} transform="rotate(-90) scale(1.07)" />
            {t >= T(6.36) && <circle r={R + 30 + 60 * vong} fill="none" stroke={XANH_LA} strokeWidth={6 * (1 - vong)} opacity={0.6 * (1 - vong)} />}
            <g transform={`scale(${0.6 + 0.4 * stamp})`} opacity={hien(t, T(6.36), 0.2)}>
              <Ch x={0} y={44} co={128} mau={NAVY} dam={900}>
                {C.b_tiLe98}
              </Ch>
            </g>
          </g>
        )}
        <g opacity={hien(t, T(7.4), 0.4)}>
          <NhieuDong x={1415} y={826} text={C.b_phuHop} n={44} co={30} />
        </g>
      </Svg>
    </>
  );
};

/** Mũi tên ngang ngắn vẽ dần */
const MuiTen2 = ({t, at, x1, x2, y}: {t: number; at: number; x1: number; x2: number; y: number}) => {
  const p = ve(t, at, 0.4);
  if (p <= 0) return null;
  const x = lerp(x1, x2, p);
  return (
    <g>
      <path d={`M ${x1} ${y} L ${x} ${y}`} stroke={CAM} strokeWidth={9} strokeLinecap="round" />
      {p > 0.9 && <path d={`M ${x2 - 20} ${y - 18} L ${x2} ${y} L ${x2 - 20} ${y + 18}`} stroke={CAM} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
    </g>
  );
};

export const BANG_B2: Record<string, Bang> = {
  'c2-1': c21,
  'c2-2': c22,
  'c2-3': c23,
  'c2-4': c24,
  'c2-5': c25,
  'c2-6': c26,
  'c2-7': c27,
};

/* ======================== CHƯƠNG 4 ======================== */
const Chau = ({x, y, t = 0}: {x: number; y: number; t?: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <Bong x={0} y={10} rx={70} ry={12} />
    <path d="M -40 -70 L 40 -70 L 30 6 L -30 6 Z" fill="#c4704f" />
    <rect x={-46} y={-80} width={92} height={16} rx={6} fill="#d98463" />
    {[-40, -18, 0, 20, 42].map((g, i) => (
      <path key={i} d={`M 0 -80 Q ${g * 1.2} ${-170 - 30 * ngau(i)} ${g * 2.4 + 4 * Math.sin(t * 0.9 + i)} ${-210 - 40 * ngau(i + 2)}`} stroke="#5f9a5a" strokeWidth={10} fill="none" strokeLinecap="round" />
    ))}
    {[-40, -18, 0, 20, 42].map((g, i) => (
      <ellipse key={`l${i}`} cx={g * 2.4 + 4 * Math.sin(t * 0.9 + i)} cy={-214 - 40 * ngau(i + 2)} rx={30} ry={14} fill={i % 2 ? '#7fb36f' : '#6aa35f'} transform={`rotate(${g} ${g * 2.4} ${-214 - 40 * ngau(i + 2)})`} />
    ))}
  </g>
);

/** Phòng khám ấm: tường kem, sàn gỗ, tranh, chậu cây ở mép trái; cửa sổ tuỳ chọn */
const PhongKham = ({t, cuaSo = null, tranh = true}: {t: number; cuaSo?: {x: number; y: number; w: number; h: number} | null; tranh?: boolean}) => (
  <g>
    <Phong t={t} buoi="ngay" tuong="#f7e6c9" san={780} cuaSo={cuaSo} den={null} tranh={tranh} cay={false} />
    <Chau x={90} y={800} t={t} />
  </g>
);

/** Đường cong nối vẽ dần (pathLength 1) */
const NoiCong = ({t, at, d, mau, w = 6, dur = 0.7}: {t: number; at: number; d: string; mau: string; w?: number; dur?: number}) => {
  const p = ve(t, at, dur);
  if (p <= 0) return null;
  return <path d={d} pathLength={1} fill="none" stroke={mau} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${p} 1`} opacity={0.85} />;
};

/* ---- c4-1: nhiều yếu tố, không có thủ phạm duy nhất ---- */
const TOK41: {l: LoaiYeuTo; x: number; y: number}[] = [
  {l: 'can', x: 430, y: 430},
  {l: 'duong', x: 700, y: 330},
  {l: 'mo', x: 1220, y: 330},
  {l: 'ap', x: 1490, y: 430},
  {l: 'gen', x: 1500, y: 690},
  {l: 'ruou', x: 420, y: 690},
];

const c41: Bang = ({t, b}) => {
  const T = (d: number) => b + d;
  return (
    <>
      <Svg>
        <PhongKham t={t} />
        <Bui t={t} so={14} mau="#fff6dc" r={4} op={0.55} seed={41} toc={9} />
        <circle cx={960} cy={580} r={260} fill="url(#vg-hao-quang)" opacity={0.9} />
        <g transform="translate(0 0)">
          <ellipse cx={960} cy={738} rx={270} ry={50} fill="#3a2614" opacity={0.16} />
          <ellipse cx={960} cy={724} rx={250} ry={40} fill="#f3dfc0" stroke="#e1c99f" strokeWidth={5} />
          <ellipse cx={960} cy={716} rx={210} ry={28} fill="#fff6e4" opacity={0.7} />
        </g>
        <g transform={`translate(960 ${572 + 5 * Math.sin(t * 1.3)})`} opacity={hien(t, T(0.3), 0.5)}>
          <GanVe s={1.05} mo={0.5} sang={0.25} />
        </g>
        {TOK41.map((o, i) => {
          const at = T(1.3 + 0.22 * i);
          const ex = lerp(o.x, 960, 0.6);
          const ey = lerp(o.y, 575, 0.6);
          return (
            <g key={i}>
              <MuiTen t={t} at={at + 0.25} x1={lerp(o.x, 960, 0.2)} y1={lerp(o.y, 575, 0.2)} x2={ex} y2={ey} mau={MAU_YT[o.l]} w={7} d={0.6} cong={i % 2 ? 24 : -24} />
              <NhomNay t={t} at={at} cx={o.x} cy={o.y}>
                <g transform={`translate(${o.x} ${o.y})`}>
                  <Token loai={o.l} r={66} bob={5 * Math.sin(t * 1.6 + i)} />
                </g>
              </NhomNay>
            </g>
          );
        })}
        <NhomNay t={t} at={T(2.8)} cx={520} cy={846}>
          <g transform="translate(520 846)">
            <BienCam r={42}>
              <path d="M -22 18 L 22 -18 M 22 -18 H 2 M 22 -18 V 2" stroke={NAVY} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </BienCam>
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={T(0.1)} x={960} y={216} text={C.b_nhieuYeuTo} nen={NAVY} co={46} />
      <Nhan t={t} at={T(2.8)} x={1010} y={846} text={C.b_khongThuPham} nen={DO} co={40} />
    </>
  );
};

/* ---- c4-2: bốn yếu tố thường gặp ---- */
const THE42: {l: LoaiYeuTo; at: number; text: string; H: (p: {t: number}) => JSX.Element}[] = [
  {l: 'can', at: 1.33, text: C.b_thuaCan, H: HinhCan},
  {l: 'duong', at: 2.87, text: C.b_khangInsulin, H: HinhDuong},
  {l: 'mo', at: 5.0, text: C.b_moMau, H: HinhMoMau},
  {l: 'ap', at: 6.26, text: C.b_huyetApCao, H: HinhHuyetAp},
];

const c42: Bang = ({t, b}) => {
  const T = (d: number) => b + d;
  return (
    <>
      <Svg>
        <PhongKham t={t} tranh={false} />
        <Bui t={t} so={12} mau="#fff6dc" r={4} op={0.5} seed={42} toc={9} />
        <g transform={`translate(960 ${232 + 4 * Math.sin(t * 1.3)})`}>
          <circle r={140} fill="url(#vg-hao-quang)" opacity={0.8} />
          <GanVe s={0.5} mo={0.5} />
        </g>
        {THE42.map((c, i) => {
          const x = 155 + i * 410;
          const m = MAU_YT[c.l];
          const at = T(c.at);
          return (
            <g key={i}>
              <NoiCong t={t} at={at - 0.1} d={`M 960 312 Q ${lerp(960, x + 190, 0.5)} 330 ${x + 190} 360`} mau={m} />
              <NhomNay t={t} at={at} cx={x + 190} cy={600}>
                <TheSvg x={x} y={360} w={380} h={480} />
                <rect x={x + 30} y={360} width={320} height={12} rx={6} fill={m} />
                <g transform={`translate(${x + 56} 418)`}>
                  <circle r={40} fill="#fffdf8" stroke={m} strokeWidth={5} />
                  <g transform="scale(0.62)">
                    <BieuTuong loai={c.l} />
                  </g>
                </g>
                <g transform={`translate(${x + 200} 546) scale(1.08)`}>
                  <c.H t={t} />
                </g>
                <NhieuDong x={x + 190} y={722} text={c.text} n={i === 0 ? 14 : 17} co={36} />
              </NhomNay>
            </g>
          );
        })}
      </Svg>
    </>
  );
};

/* ---- c4-3: hội chứng chuyển hoá ---- */
const c43: Bang = ({t, b}) => {
  const T = (d: number) => b + d;
  const loai: LoaiYeuTo[] = ['can', 'duong', 'mo', 'ap'];
  const xa = [320, 700, 1220, 1600];
  const xb = [708, 876, 1044, 1212];
  const g = smooth(clamp01((t - T(0.89)) / 0.8));
  const x1 = 626;
  const x2 = 1294;
  const xm = 960;
  const y0 = 416;
  const rui = hien(t, T(3.3), 0.5);
  const cao = smooth(clamp01((t - T(3.4)) / 1.7));
  const MAUC = ['#6fb27a', '#a7c35a', '#e9b44c', '#e0763a', '#d8654f'];
  return (
    <>
      <Svg>
        <PhongKham t={t} tranh={false} />
        <Bui t={t} so={12} mau="#fff6dc" r={4} op={0.5} seed={43} toc={9} />
        <g transform="translate(270 876) scale(0.66)" opacity={hien(t, T(0.2), 0.5)}>
          <NguoiDung ao="#8fb3d9" toc="nam" mat="binh" tho={Math.sin(t * 1.5)} tayT={[8, 6]} tayP={[8, 6]} />
        </g>
        {loai.map((l, i) => (
          <g key={i} transform={`translate(${lerp(xa[i], xb[i], g)} 322)`} opacity={hien(t, T(0.1 + 0.1 * i), 0.4)}>
            <Token loai={l} r={78} bob={4 * Math.sin(t * 1.6 + i)} />
          </g>
        ))}
        {t >= T(2.0) && (
          <path
            d={`M ${x1} ${y0} Q ${x1} ${y0 + 40} ${x1 + 60} ${y0 + 40} H ${xm - 60} Q ${xm} ${y0 + 40} ${xm} ${y0 + 84} Q ${xm} ${y0 + 40} ${xm + 60} ${y0 + 40} H ${x2 - 60} Q ${x2} ${y0 + 40} ${x2} ${y0}`}
            pathLength={1}
            fill="none"
            stroke={NAVY}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={`${ve(t, T(2.0), 0.6)} 1`}
          />
        )}
        {/* mức nguy cơ */}
        <g opacity={rui}>
          <TheSvg x={480} y={650} w={1290} h={230} />
          <g transform={`translate(640 ${770 + 3 * Math.sin(t * 1.4)})`}>
            <circle r={150} fill="#e0623d" opacity={0.08 + 0.16 * cao} />
            <GanVe s={0.6} mo={lerp(0.25, 0.95, cao)} sang={0.2} />
          </g>
          {MAUC.map((m, i) => {
            const h = 50 + 36 * i;
            const u = smooth(clamp01((cao - i * 0.14) / 0.3));
            return (
              <g key={i}>
                <rect x={870 + i * 86} y={850 - 190} width={66} height={190} rx={12} fill="#efe6d6" />
                <rect x={870 + i * 86} y={850 - h * u} width={66} height={h * u} rx={12} fill={m} />
              </g>
            );
          })}
          <g transform={`translate(1360 ${700 - 6 * Math.sin(t * 2)})`}>
            <path d="M 0 -30 L 36 14 H 14 V 36 H -14 V 14 H -36 Z" fill={DO} opacity={0.9} />
          </g>
        </g>
      </Svg>
      <Nhan t={t} at={T(2.19)} x={960} y={568} text={C.b_hoiChung} nen={NAVY} co={56} />
      <Nhan t={t} at={T(3.4)} x={1580} y={780} text={C.b_nguyCoCao} nen={DO} co={40} />
    </>
  );
};

/* ---- c4-4: năm tiêu chí và BMI ---- */
const DEN: {l: LoaiYeuTo; text: string; at: number}[] = [
  {l: 'can', text: C.b_canNang, at: 6.48},
  {l: 'duong', text: C.b_duongHuyet, at: 7.51},
  {l: 'ap', text: C.b_huyetAp, at: 8.37},
  {l: 'mo', text: C.b_moMau1, at: 9.1},
  {l: 'mo', text: C.b_moMau2, at: 9.48},
];

const c44: Bang = ({t, b}) => {
  const T = (d: number) => b + d;
  const bmiT = T(12.64);
  const fill = smooth(clamp01((t - T(10.9)) / 1.7));
  const BX0 = 900;
  const BX1 = 1700;
  const mark = BX0 + (BX1 - BX0) * 0.55;
  const sBmi = nay(t, bmiT, 0.5);
  return (
    <>
      <Svg>
        <PhongKham t={t} tranh={false} />
        <Bui t={t} so={12} mau="#fff6dc" r={4} op={0.5} seed={44} toc={9} />
        {/* thẻ gan nhiễm mỡ */}
        <NhomNay t={t} at={T(0.3)} cx={325} cy={440}>
          <TheSvg x={110} y={250} w={430} h={390} />
          <g transform={`translate(325 ${430 + 4 * Math.sin(t * 1.4)})`}>
            <GanVe s={0.8} mo={0.8} />
          </g>
        </NhomNay>
        <g opacity={hien(t, T(4.2), 0.4)} transform={`translate(600 ${450 - 4 * Math.sin(t * 2)})`}>
          <circle r={36} fill={CAM} />
          <path d="M -18 0 H 18 M 0 -18 V 18" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
        </g>
        {/* bảng năm đèn */}
        <NhomNay t={t} at={T(0.9)} cx={1235} cy={455}>
          <TheSvg x={660} y={235} w={1150} h={440} />
        </NhomNay>
        {DEN.map((d, i) => {
          const x = 775 + i * 230;
          const sang = hien(t, T(d.at), 0.25);
          return (
            <g key={i} opacity={hien(t, T(1.1 + 0.1 * i), 0.4)}>
              <g transform={`translate(${x} 480)`}>
                <Den sang={sang} r={50} mau="#f2b53a">
                  <g transform="scale(0.72)">
                    <BieuTuong loai={d.l} />
                  </g>
                </Den>
              </g>
              <g opacity={hien(t, T(5.2 + 0.1 * i), 0.4)}>
                <NhieuDong x={x} y={596} text={d.text} n={12} co={29} />
              </g>
            </g>
          );
        })}
        <g opacity={hien(t, T(5.2), 0.4)}>
          <Ch x={1235} y={372} co={36} mau={CHU_PHU} dam={800}>
            {C.b_trongNam}
          </Ch>
        </g>
        {/* người châu Á và BMI */}
        <NhomNay t={t} at={T(10.4)} cx={960} cy={796}>
          <TheSvg x={110} y={700} w={1700} h={190} />
          <g transform="translate(250 876)">
            <Bust s={0.5} ao="#e9a98a" toc="nu" mat="binh" tho={Math.sin(t * 1.5)} />
          </g>
          <g transform="translate(370 876)">
            <Bust s={0.5} ao="#8fb3d9" toc="nam" mat="binh" da={DA_TOI} tho={Math.sin(t * 1.5 + 1)} />
          </g>
          <rect x={BX0} y={790} width={BX1 - BX0} height={40} rx={20} fill="#efe6d6" />
          <rect x={BX0} y={790} width={(BX1 - BX0) * fill * 0.55 + 0.001} height={40} rx={20} fill="#9bc7a6" />
          <path d={`M ${mark} 790 H ${BX1 - 20} Q ${BX1} 790 ${BX1} 810 Q ${BX1} 830 ${BX1 - 20} 830 H ${mark} Z`} fill="#e0763a" opacity={fill > 0.99 ? 0.9 : 0} />
          {[0.2, 0.4, 0.55, 0.75, 0.9].map((u, i) => (
            <line key={i} x1={BX0 + (BX1 - BX0) * u} y1={800} x2={BX0 + (BX1 - BX0) * u} y2={820} stroke="#fff" strokeWidth={4} opacity={0.6} />
          ))}
          {t >= bmiT && (
            <g transform={`translate(${mark} 790)`} opacity={hien(t, bmiT, 0.2)}>
              <rect x={-4} y={-30} width={8} height={90} rx={4} fill={NAVY} />
              <path d="M 4 -30 L 70 -18 L 4 -6 Z" fill={DO} transform={`scale(${sBmi})`} />
            </g>
          )}
        </NhomNay>
        <g />
      </Svg>
      <Nhan t={t} at={T(0.1)} x={960} y={216} text={C.b_chanDoanMasld} nen={NAVY} co={46} />
      <Nhan t={t} at={T(3.2)} x={325} y={586} text={C.b_ganNhiemMo} nen={CAM} co={36} />
      <Nhan t={t} at={T(4.2)} x={1235} y={296} text={C.b_itNhatMot} nen={NAVY} co={40} />
      <Nhan t={t} at={T(10.5)} x={660} y={760} text={C.b_chauA} nen="#8a3b6a" co={34} />
      <Nhan t={t} at={bmiT} x={mark + 150} y={748} text={C.b_bmi} nen={DO} co={42} />
    </>
  );
};

/* ---- c4-5: gen ---- */
const c45: Bang = ({t, b}) => {
  const T = (d: number) => b + d;
  const sang = {3: hien(t, T(1.5), 0.3), 4: hien(t, T(1.7), 0.3), 9: hien(t, T(1.9), 0.3)};
  const fam = [
    {x: 1070, s: 0.86, toc: 'ong' as const, ao: '#a9cfa4', vay: false, at: 0.5},
    {x: 1270, s: 0.86, toc: 'nu' as const, ao: '#e9a98a', vay: false, at: 0.65},
    {x: 1470, s: 0.9, toc: 'nam' as const, ao: '#8fb3d9', vay: false, at: 0.8},
    {x: 1650, s: 0.6, toc: 'tre' as const, ao: '#f0d28a', vay: false, at: 0.95},
  ];
  return (
    <>
      <Svg>
        <PhongKham t={t} tranh={false} />
        <Bui t={t} so={12} mau="#fff6dc" r={4} op={0.5} seed={45} toc={9} />
        <ellipse cx={520} cy={520} rx={210} ry={330} fill="url(#vg-hao-quang)" opacity={0.7} />
        <g transform="translate(520 530)" opacity={hien(t, T(0.2), 0.5)}>
          <ChuoiXoan t={t} h={560} w={150} sang={sang} />
        </g>
        <MuiTen t={t} at={T(1.5)} x1={690} y1={500} x2={612} y2={470} mau={CAM} w={7} d={0.4} />
        {fam.map((p, i) => (
          <g key={i} transform={`translate(${p.x} 874) scale(${p.s})`} opacity={hien(t, T(p.at), 0.5)}>
            <NguoiDung ao={p.ao} toc={p.toc} mat="binh" tho={Math.sin(t * 1.6 + i)} tayT={[8, 6]} tayP={[8, 6]} />
          </g>
        ))}
        {/* hạt gen truyền từ chuỗi xoắn sang gia đình */}
        {hien(t, T(0.9), 0.4) > 0 &&
          Array.from({length: 6}, (_, i) => {
            const u = (((t - b) * 0.22 + i / 6) % 1 + 1) % 1;
            const x = lerp(620, 1300, u);
            const y = 440 - 120 * Math.sin(Math.PI * u) + 30 * u;
            return <circle key={i} cx={x} cy={y} r={9} fill={i % 2 ? '#e0763a' : '#2f8aa8'} opacity={0.85 * Math.sin(Math.PI * u) * hien(t, T(0.9), 0.4)} />;
          })}
        <NhomNay t={t} at={T(3.2)} cx={1010} cy={300}>
          <g transform="translate(1040 292)">
            <circle r={52} fill="#fffdf8" stroke="#efe2cb" strokeWidth={5} />
            <g transform="scale(0.2)">
              <GanVe s={1} mo={0.6} />
            </g>
          </g>
        </NhomNay>
      </Svg>
      <Nhan t={t} at={T(0.1)} x={960} y={216} text={C.b_genVaiTro} nen={NAVY} co={46} />
      <Nhan t={t} at={T(1.5)} x={800} y={560} text={C.b_motSoGen} nen={CAM} co={38} />
      <Nhan t={t} at={T(3.2)} x={1390} y={292} text={C.b_deBiHon} nen={DO} co={36} />
    </>
  );
};

/* ---- c4-6: không chỉ người béo ---- */
const BODY = [
  {x: 400, sx: 0.86, sy: 1.04, toc: 'nu' as const, ao: '#c9a6d8', da: DA_NGUOI},
  {x: 680, sx: 1.0, sy: 1.0, toc: 'nam' as const, ao: '#8fb3d9', da: DA_TOI},
  {x: 960, sx: 1.3, sy: 0.97, toc: 'nam' as const, ao: '#e9a98a', da: DA_NGUOI},
  {x: 1240, sx: 1.06, sy: 0.98, toc: 'ba' as const, ao: '#a9cfa4', da: DA_NGUOI},
  {x: 1520, sx: 0.92, sy: 0.9, toc: 'nu' as const, ao: '#f0d28a', da: DA_TOI},
];

const c46: Bang = ({t, b}) => {
  const T = (d: number) => b + d;
  return (
    <>
      <Svg>
        <PhongKham t={t} tranh={false} />
        <Bui t={t} so={12} mau="#fff6dc" r={4} op={0.5} seed={46} toc={9} />
        {BODY.map((p, i) => (
          <g key={i} transform={`translate(${p.x} 874) scale(${p.sx * 0.78} ${p.sy * 0.78})`} opacity={hien(t, T(0.1 + 0.15 * i), 0.5)}>
            <NguoiDung ao={p.ao} toc={p.toc} da={p.da} vay={p.toc === 'ba'} mat={t >= T(2.57) ? 'binh' : 'binh'} tho={Math.sin(t * 1.5 + i)} tayT={[8, 6]} tayP={[8, 6]} />
          </g>
        ))}
        {BODY.map((p, i) => {
          const at = i === 2 ? T(1.0) : T(2.57 + 0.15 * (i > 2 ? i - 1 : i));
          return (
            <NhomNay key={i} t={t} at={at} cx={p.x} cy={400}>
              <g transform={`translate(${p.x} ${396 + 5 * Math.sin(t * 1.8 + i)})`}>
                <circle r={62} fill="#fffdf8" stroke="#efe2cb" strokeWidth={5} />
                <path d="M -10 56 L 0 82 L 14 56 Z" fill="#fffdf8" stroke="#efe2cb" strokeWidth={5} strokeLinejoin="round" />
                <circle r={58} fill="#fffdf8" />
                <g transform="scale(0.24)">
                  <GanVe s={1} mo={0.6} />
                </g>
              </g>
            </NhomNay>
          );
        })}
      </Svg>
      <Nhan t={t} at={T(0.9)} x={960} y={216} text={C.b_khongChiBeo} nen={NAVY} co={46} />
      <Nhan t={t} at={T(2.57)} x={960} y={296} text={C.b_canBinhThuong} nen={XANH_LA} co={38} />
    </>
  );
};

/* ---- c4-7: thanh trượt rượu ---- */
const LyMuc = ({i, muc, s = 0.4}: {i: number; muc: number; s?: number}) => (
  <g transform={`scale(${s})`}>
    <defs>
      <clipPath id={`ly-muc-${i}`}>
        <path d="M -50 -178 C -52 -118 -28 -90 0 -90 C 28 -90 52 -118 50 -178 Z" />
      </clipPath>
    </defs>
    <ellipse cx={0} cy={4} rx={42} ry={7} fill="#3a2614" opacity={0.18} />
    <path d="M -34 0 Q 0 -10 34 0 Z" fill="#cfd8e0" />
    <rect x={-4} y={-92} width={8} height={90} rx={3} fill="#dfe8ee" />
    <path d="M -50 -178 C -52 -118 -28 -90 0 -90 C 28 -90 52 -118 50 -178 Z" fill="#eef6fa" opacity={0.85} />
    <rect x={-60} y={-92 - 86 * muc} width={120} height={90} fill="#a8324a" opacity={0.9} clipPath={`url(#ly-muc-${i})`} />
    <path d="M -50 -178 C -52 -118 -28 -90 0 -90 C 28 -90 52 -118 50 -178 Z" fill="none" stroke="#b7c6d0" strokeWidth={3} />
    <path d="M -36 -170 C -38 -140 -30 -118 -20 -104" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);

const c47: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const fi = an(t, T(2.5), 0.4);
  const sl = hien(t, T(2.6), 0.5);
  const X = [485, 960, 1435];
  const tMet = T(5.0);
  const tAld = T(7.1);
  const hx = t < T(4.2) ? X[0] : t < T(5.0) ? lerp(X[0], X[1], smooth((t - T(4.2)) / 0.8)) : t < T(6.3) ? X[1] : lerp(X[1], X[2], smooth((t - T(6.3)) / 0.8));
  const TOK7: LoaiYeuTo[] = ['can', 'duong', 'mo', 'ap', 'gen', 'ruou'];
  const venn = hien(t, T(8.3), 0.6);
  const lenLen = smooth(clamp01((t - T(8.1)) / 0.6));
  const dy = -150 * lenLen;
  const sv = nay(t, T(8.3), 0.6);
  return (
    <>
      <Svg>
        <PhongKham t={t} tranh={false} />
        <Bui t={t} so={12} mau="#fff6dc" r={4} op={0.5} seed={47} toc={9} />
        {/* giai đoạn mở: rượu trong các yếu tố */}
        {fi > 0 &&
          TOK7.map((l, i) => {
            const la = l === 'ruou';
            const pulse = la ? 1 + 0.06 * Math.sin(t * 4) : 1;
            return (
              <g key={i} transform={`translate(${420 + i * 216} ${440}) scale(${pulse})`} opacity={fi * hien(t, T(0.1 + 0.1 * i), 0.4) * (la ? 1 : 0.55)}>
                <Token loai={l} r={la ? 96 : 66} bob={4 * Math.sin(t * 1.6 + i)} sang={la ? 0.9 : 0} />
              </g>
            );
          })}
        {/* thanh trượt */}
        <g opacity={sl} transform={`translate(0 ${dy})`}>
          <defs>
            <linearGradient id="truot-ruou" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6fb27a" />
              <stop offset="50%" stopColor="#e9b44c" />
              <stop offset="100%" stopColor="#d8654f" />
            </linearGradient>
          </defs>
          <rect x={250} y={440} width={1420} height={40} rx={20} fill="#3a2614" opacity={0.14} transform="translate(3 8)" />
          <rect x={250} y={440} width={1420} height={40} rx={20} fill="url(#truot-ruou)" />
          <rect x={250} y={440} width={1420} height={12} rx={6} fill="#fff" opacity={0.3} />
          {[723, 1197].map((x) => (
            <line key={x} x1={x} y1={436} x2={x} y2={484} stroke="#fff" strokeWidth={5} opacity={0.85} />
          ))}
          {X.map((x, i) => (
            <g key={i} transform={`translate(${x} 414)`}>
              <LyMuc i={i} muc={[0.15, 0.5, 0.95][i]} s={0.62} />
            </g>
          ))}
          <g transform={`translate(${hx} 460)`}>
            <circle r={36} fill="#3a2614" opacity={0.2} transform="translate(2 6)" />
            <circle r={34} fill={NAVY} />
            <circle r={34} fill="none" stroke="#fff" strokeWidth={6} />
            <circle r={10} fill="#fff" />
          </g>
        </g>
        {/* hai vòng tròn chồng nhau */}
        {venn > 0 && (
          <g opacity={venn} transform={`translate(890 665) scale(${0.7 + 0.3 * sv}) translate(-890 -665)`}>
            <circle cx={790} cy={665} r={150} fill={XANH_LA} opacity={0.5} />
            <circle cx={990} cy={665} r={150} fill="#d8654f" opacity={0.5} />
            <circle cx={790} cy={665} r={150} fill="none" stroke={XANH_LA} strokeWidth={6} />
            <circle cx={990} cy={665} r={150} fill="none" stroke="#d8654f" strokeWidth={6} />
            <Ch x={718} y={675} co={38} mau={NAVY} dam={900}>
              {C.b_masld}
            </Ch>
            <NhieuDong x={1070} y={659} text={C.b_ganDoRuou} n={9} co={32} />
            <path d="M 890 826 V 842" stroke={NAVY} strokeWidth={5} strokeLinecap="round" opacity={hien(t, T(8.73), 0.3)} />
          </g>
        )}
      </Svg>
      <Nhan t={t} at={T(0.1)} x={960} y={216} text={C.b_ruouVaiTro} nen={NAVY} co={46} an={T(2.5)} />
      <Nhan t={t} at={k('không')} x={960} y={640} text={C.b_khongDuyNhat} nen={DO} co={46} an={T(2.5)} />
      <Nhan t={t} at={T(2.8)} x={X[0]} y={538 + dy} text={C.b_masld} nen={XANH_LA} co={38} />
      <Nhan t={t} at={tMet} x={X[1]} y={538 + dy} text={C.b_metald} nen="#c98a1f" co={38} />
      <Nhan t={t} at={tAld} x={X[2]} y={538 + dy} text={C.b_ganDoRuou} nen="#d8654f" co={38} />
      <Nhan t={t} at={k('uống rượu')} x={X[1]} y={604 + dy} text={C.b_ruouVua} nen="#fffdf8" mau={NAVY} co={30} />
      <Nhan t={t} at={k('uống nhiều')} x={X[2]} y={604 + dy} text={C.b_ruouNhieu} nen="#fffdf8" mau={NAVY} co={30} />
      <Nhan t={t} at={T(8.73)} x={890} y={872} text={C.b_caHai} nen={NAVY} co={36} />
    </>
  );
};

/* ---- c4-8: trấn an, mở rèm ---- */
const c48: Bang = ({t, b, k}) => {
  const T = (d: number) => b + d;
  const mo = smooth(clamp01((t - T(4.9)) / 1.4));
  const cao = smooth(clamp01((t - T(4.3)) / 0.7));
  const vui = t >= T(2.9);
  const bay = smooth(clamp01((t - T(2.0)) / 0.9));
  const chime = hien(t, T(1.1), 0.2) * an(t, T(1.3), 0.7);
  return (
    <>
      <Svg>
        <PhongKham t={t} tranh={false} />
        <g transform="translate(1180 230)">
          <CuaSoRem w={460} h={380} mo={mo} t={t} />
        </g>
        <TiaNang x={1180} y={300} w={460} h={560} op={mo} t={t} />
        <Bui t={t} so={16} mau="#fff6dc" r={4} op={0.6} seed={48} toc={9} />
        {/* bác sĩ không nêu tên: hai người thân đứng cạnh nhau */}
        <g transform="translate(560 876) scale(0.8)">
          <NguoiDung ao="#e9a98a" toc="nu" mat={vui ? 'vui' : 'binh'} tho={Math.sin(t * 1.5)} tayT={[8, 6]} tayP={[8, 6]} />
        </g>
        <g transform="translate(800 876) scale(0.76)">
          <NguoiDung ao="#a9cfa4" toc="ba" vay mat={vui ? 'vui' : 'binh'} tho={Math.sin(t * 1.5 + 1)} tayT={[8, 6]} tayP={[8, 6]} />
        </g>
        <g transform="translate(1790 876) scale(0.88)">
          <NguoiDung ao="#8fb3d9" toc="nam" da={DA_TOI} mat={vui ? 'vui' : 'binh'} tho={Math.sin(t * 1.5 + 2)} tayT={[lerp(8, 152, cao), lerp(6, 14, cao)]} tayP={[8, 6]} />
        </g>
        {/* gen và bệnh nền rời khỏi vai */}
        {bay < 1 &&
          (['gen', 'nen'] as LoaiYeuTo[]).map((l, i) => (
            <g key={l} transform={`translate(${560 + 240 * i} ${320 - 130 * bay})`} opacity={hien(t, T(0.2 + 0.2 * i), 0.4) * (1 - bay)}>
              <Token loai={l} r={62} bob={5 * Math.sin(t * 1.7 + i)} sang={chime} />
            </g>
          ))}
        {/* trái tim nhỏ bay lên khi trấn an */}
        {vui &&
          Array.from({length: 4}, (_, i) => {
            const u = (((t - T(2.9)) * 0.3 + i / 4) % 1 + 1) % 1;
            return (
              <path
                key={i}
                transform={`translate(${620 + 90 * i + 14 * Math.sin(u * 6 + i)} ${420 - 140 * u}) scale(${0.6 + 0.3 * (i % 2)})`}
                d="M 0 14 C -26 -4 -16 -26 0 -12 C 16 -26 26 -4 0 14 Z"
                fill="#e88a8a"
                opacity={0.8 * Math.sin(Math.PI * u)}
              />
            );
          })}
      </Svg>
      <Nhan t={t} at={T(0.2)} x={560} y={420} text={C.b_gen} nen={MAU_YT.gen} co={32} an={T(2.0)} />
      <Nhan t={t} at={T(0.4)} x={800} y={420} text={C.b_benhNen} nen={MAU_YT.nen} co={32} an={T(2.0)} />
      <Nhan t={t} at={k('không')} x={960} y={216} text={C.b_khongDoBanChon} nen={NAVY} co={46} an={T(2.8)} />
      <Nhan t={t} at={T(2.9)} x={960} y={216} text={C.b_khongLoi} nen={XANH_LA} co={56} />
    </>
  );
};

export const BANG_B4: Record<string, Bang> = {
  'c4-1': c41,
  'c4-2': c42,
  'c4-3': c43,
  'c4-4': c44,
  'c4-5': c45,
  'c4-6': c46,
  'c4-7': c47,
  'c4-8': c48,
};
