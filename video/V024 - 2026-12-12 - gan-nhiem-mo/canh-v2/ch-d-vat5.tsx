/* Vật của Chương 5 "Chẩn đoán" (khe D V024): dãy trạm xét nghiệm ven phố ban ngày. Mỗi trạm một cảnh, máy quay lia dọc.
   c5-1 phòng xét nghiệm (ống mẫu hạ xuống giá, đầu dò trên khay) · c5-2 hai đồng hồ men gan · c5-3 màn hình siêu âm (vùng sáng = mỡ, dấu hỏi ở vùng viêm/xơ hoá)
   c5-4 ống máu nối thẻ FIB-4, kính lúp trên lá gan nhỏ có sợi chỉ xám · c5-5 máy đo đặt lên áo gile, sóng nhẹ tới lá gan nhỏ (không thương hiệu, không kim)
   c5-6 hai biển ở lối vào trạm · c5-7 kính hiển vi với mẫu mô (không kim, không máu) · c5-8 hai bàn tay nét mực đỡ lá gan nhỏ có ánh vàng nhạt.
   Không hình cơ thể (áo gile không đầu), không đỏ báo động, ống mẫu hồng đào; chữ trên hình vẽ bằng NhanNoi ở ch-d-chuong5.tsx (nhãn ở ch-d-moc.ts). */
import {lerp, smooth} from '../../src/dai/the-gioi';
import {LaGan} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/vat-gan';
import {DongHoKim, GiotDuong, KinhHienVi, VongThiTruong, AoGile} from './bieu-tuong-gan-mo';
import {T5, X5, Y_SAN} from './ch-d-moc';
import {BanTayMuc, Chu, DauDoSA, DauHoi, DauTich, GianHang, GiaOng, MAU_D, N, OngMau, BienGoD, DenTron, KinhLup, ngatDong, pop} from './ch-d-vat';
import {HatMo, LaGanMo, SoiSeo} from './vat-mo';

/* ============================ c5-1: phòng xét nghiệm ============================ */
/** Gian hàng rộng: kệ ống mẫu trên tường, giá ba lỗ (ống giữa hạ xuống tại "xét nghiệm máu"), khay có đầu dò siêu âm (hiện tại "chẩn đoán hình ảnh") */
export const PhongMau = ({t}: {t: number}) => {
  const x = X5.phong;
  const t0 = T5.xet - 0.7;
  const u = smooth((t - t0) / (T5.mau + 0.35 - t0));
  const yOng = 646 - 36 - 330 * (1 - u);
  const sangOng = smooth((t - (T5.mau + 0.2)) / 0.5);
  const kDo = pop(t, T5.chan - 0.35);
  return (
    <g>
      <GianHang x={x} ngang={1100} bien={<OngMau x={0} y={4} s={0.3} muc={0.6} />} />
      {[0, 1].map((r) => (
        <g key={r}>
          <rect x={x - 340} y={480 + r * 104 + 40} width={680} height={14} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={4} />
          {Array.from({length: 9}, (_, i) => (
            <OngMau key={i} x={x - 310 + i * 77} y={480 + r * 104 + 8} s={0.3} muc={0.35 + 0.1 * ((i + r) % 4)} mau={i % 3 ? MAU_D.ongMau : '#f4d3a8'} />
          ))}
        </g>
      ))}
      <g transform={`translate(${x - 470} 560)`}>
        <rect x={-34} y={-34} width={68} height={68} rx={16} fill="#fff" stroke={N} strokeWidth={4.5} />
        <path d="M -8 -22 H 8 V -8 H 22 V 8 H 8 V 22 H -8 V 8 H -22 V -8 H -8 Z" fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
      <GiaOng x={x} y={646} n={3} co={[true, false, true]} t={t} />
      {u > 0.001 && <OngMau x={x} y={yOng} s={1} sang={sangOng} t={t} />}
      {u >= 0.999 && <circle cx={x} cy={600} r={90} fill="url(#tg-gold)" opacity={0.5 * sangOng} />}
      {/* khay có đầu dò siêu âm */}
      {kDo > 0.01 && (
        <g transform={`translate(${x + 400} 700) scale(${kDo}) translate(${-(x + 400)} -700)`}>
          <rect x={x + 290} y={682} width={220} height={22} rx={10} fill="#e7c38f" stroke={N} strokeWidth={5} />
          <DauDoSA x={x + 400} y={684} s={0.78} goc={4 * Math.sin(t * 1.3)} />
        </g>
      )}
    </g>
  );
};

/* ============================ c5-2: men gan ============================ */
/** Hai đồng hồ kim: một cao (men gan tăng, mũi tên lên cam nhạt), một bình thường kèm dấu hỏi nhỏ (bình thường chưa chắc là ổn) */
export const TramMenGan = ({t}: {t: number}) => {
  const x = X5.men;
  const vao = pop(t, T5.c52 + 0.05);
  const kim1 = 0.32 + 0.56 * smooth((t - (T5.men + 0.15)) / 0.9) + 0.01 * Math.sin(t * 5) * smooth((t - T5.tang) / 0.4);
  const kim2 = 0.36 + 0.012 * Math.sin(t * 2.1);
  const mui = pop(t, T5.tang - 0.15);
  return (
    <g>
      <GianHang x={x} ngang={700} bien={<LaGan x={0} y={4} w={84} />} />
      <g transform={`translate(${x} 700) scale(${Math.min(1, vao)}) translate(${-x} -700)`}>
        <circle cx={x - 150} cy={606} r={118} fill="url(#tg-gold)" opacity={0.5 * smooth((t - T5.men) / 0.7)} />
        <DongHoKim x={x - 150} y={606} r={86} kim={kim1} />
        <DongHoKim x={x + 150} y={606} r={86} kim={kim2} />
      </g>
      {mui > 0.01 && (
        <g transform={`translate(${x - 150} ${478 - 6 * Math.sin(t * 3)}) scale(${mui})`}>
          <path d="M 0 -34 L 30 8 H 12 V 34 H -12 V 8 H -30 Z" fill="#E8A877" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        </g>
      )}
      <DauHoi x={x + 150} y={478} r={34} k={pop(t, T5.chuaChac - 0.1)} t={t} />
    </g>
  );
};

/* ============================ c5-3: siêu âm ============================ */
/** Màn hình siêu âm vẽ phẳng: trong khung quạt có bóng lá gan, vùng sáng (mỡ) hiện dần; vùng "viêm, xơ hoá" chỉ là dấu hỏi. Đầu dò khối tay cầm bo tròn, không ống */
export const TramSieuAm = ({t}: {t: number}) => {
  const x = X5.sieuAm;
  const vao = pop(t, T5.c53 + 0.05);
  const quet = smooth((t - (T5.c53 + 0.25)) / 0.5);
  const goc = (-28 + 56 * (0.5 + 0.5 * Math.sin((t - T5.c53) * 2.2))) * quet;
  const sangMo = smooth((t - T5.mo3) / 0.7);
  const hoi = smooth((t - T5.viem3) / 0.5);
  const R = 150;
  const rad = (d: number) => (d * Math.PI) / 180;
  const sx = (a: number, r: number) => (r * Math.sin(rad(a))).toFixed(1);
  const sy = (a: number, r: number) => (-r * Math.cos(rad(a))).toFixed(1);
  return (
    <g>
      <GianHang x={x} ngang={760} bien={<path d="M -40 14 q 13 -34 26 0 t 26 0 t 26 0 t 26 0" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />} />
      <g transform={`translate(${x - 190} 700) scale(${0.85 * Math.min(1, vao)})`}>
        <rect x={-150} y={-300} width={300} height={238} rx={26} fill="#27474f" stroke={N} strokeWidth={6} />
        <rect x={-132} y={-282} width={264} height={202} rx={14} fill="#16343a" />
        <rect x={-34} y={-62} width={68} height={62} rx={10} fill="#d6dde0" stroke={N} strokeWidth={5.5} />
        <rect x={-70} y={-12} width={140} height={14} rx={7} fill="#d6dde0" stroke={N} strokeWidth={5} />
        <g transform="translate(0 -88)">
          <path d={`M 0 0 L ${sx(-40, R)} ${sy(-40, R * 1.05)} A ${R} ${R * 1.05} 0 0 1 ${sx(40, R)} ${sy(40, R * 1.05)} Z`} fill="#25535a" stroke="#6fb7ad" strokeWidth={3} />
          {[0.3, 0.55, 0.8].map((k, i) => (
            <path key={i} d={`M ${sx(-40, R * k)} ${sy(-40, R * 1.05 * k)} A ${R * k} ${R * 1.05 * k} 0 0 1 ${sx(40, R * k)} ${sy(40, R * 1.05 * k)}`} fill="none" stroke="#6fb7ad" strokeWidth={2} opacity={0.35} />
          ))}
          {/* bóng lá gan */}
          <ellipse cx={0} cy={-98} rx={92} ry={52} fill="#2f6a70" stroke="#6fb7ad" strokeWidth={3} />
          {/* vùng sáng = mỡ */}
          <ellipse cx={-18} cy={-104} rx={58} ry={30} fill="#cfeee7" opacity={0.78 * sangMo} />
          {Array.from({length: 12}, (_, i) => (
            <circle key={i} cx={-60 + ((i * 37) % 86) + 4 * Math.sin(t * 1.4 + i)} cy={-122 + ((i * 23) % 36)} r={3 + (i % 3)} fill="#f4fffb" opacity={0.85 * sangMo} />
          ))}
          {/* vùng viêm, xơ hoá: chỉ là dấu hỏi */}
          <ellipse cx={46} cy={-82} rx={34} ry={22} fill="none" stroke="#e8f6f2" strokeWidth={3.5} strokeDasharray="8 7" opacity={hoi} />
          <text x={46} y={-70} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={42} fill="#e8f6f2" opacity={hoi}>
            ?
          </text>
          <path d={`M 0 0 L ${(R * 1.05 * Math.sin(rad(goc))).toFixed(1)} ${(-R * 1.05 * Math.cos(rad(goc))).toFixed(1)}`} stroke="#bfeee5" strokeWidth={5} strokeLinecap="round" opacity={0.85 * quet} />
        </g>
      </g>
      <g transform={`translate(${x + 250} 700) scale(${Math.min(1, vao)}) translate(${-(x + 250)} -700)`}>
        <DauDoSA x={x + 250} y={700} s={0.9} goc={-6 * Math.sin(t * 1.6) * quet} />
      </g>
    </g>
  );
};

/* ============================ c5-4: FIB-4 ============================ */
/** Ống máu nối thẻ điểm (không số, thanh nhỏ); kính lúp hướng vào lá gan nhỏ có sợi chỉ xám mảnh (xơ hoá). Chữ "FIB-4" là nhãn nổi */
export const TramFib4 = ({t}: {t: number}) => {
  const x = X5.fib;
  const kGan = pop(t, T5.xo4 - 0.3);
  const luot = smooth((t - (T5.xo4 + 0.1)) / 0.9);
  const kOng = pop(t, T5.xetNghiem4 - 0.2);
  const kThe = pop(t, T5.diemSo - 0.1);
  const day = smooth((t - (T5.xetNghiem4 + 0.5)) / 0.9);
  const thanh = 0.3 + 0.28 * smooth((t - (T5.goi - 0.2)) / 0.7);
  const lx = lerp(x + 420, x + 235, luot) + 5 * Math.sin(t * 1.1) * luot;
  const ly = lerp(520, 590, luot) + 4 * Math.cos(t * 1.3) * luot;
  return (
    <g>
      <GianHang x={x} ngang={820} bien={<OngMau x={0} y={4} s={0.3} muc={0.6} />} />
      {/* ống máu */}
      {kOng > 0.01 && (
        <g transform={`translate(${x - 270} 614) scale(${kOng})`}>
          <OngMau x={0} y={0} s={0.85} t={t} muc={0.62} />
        </g>
      )}
      {/* dây nối ống máu sang thẻ */}
      {day > 0.01 && (
        <g>
          <path d={`M ${x - 250} 534 Q ${x - 190} 470 ${x - 120} 540`} fill="none" stroke={N} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${day} 2`} opacity={0.35} />
          <path d={`M ${x - 250} 534 Q ${x - 190} 470 ${x - 120} 540`} fill="none" stroke="#5FB5AA" strokeWidth={5.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${day} 2`} />
        </g>
      )}
      {/* thẻ điểm */}
      {kThe > 0.01 && (
        <g transform={`translate(${x - 10} 620) scale(${kThe})`}>
          <rect x={-115} y={-75} width={230} height={150} rx={14} fill="#fffaf0" stroke={N} strokeWidth={5} />
          {[0, 1].map((i) => (
            <path key={i} d={`M -88 ${-44 + i * 22} H ${i === 0 ? 20 : 60}`} stroke="#c9d3d6" strokeWidth={6} strokeLinecap="round" />
          ))}
          <rect x={-88} y={22} width={176} height={20} rx={10} fill="#eadfc8" stroke={N} strokeWidth={3.5} />
          <rect x={-88} y={22} width={176 * thanh} height={20} rx={10} fill="#8ED0C6" stroke={N} strokeWidth={3.5} />
        </g>
      )}
      {/* lá gan nhỏ có sợi chỉ xám + kính lúp */}
      {kGan > 0.01 && (
        <g transform={`translate(${x + 235} 590) scale(${kGan}) translate(${-(x + 235)} -590)`}>
          <LaGan x={x + 235} y={590} w={200} t={t} />
          <SoiSeo x1={x + 160} y1={560} x2={x + 312} y2={612} hien={smooth((t - T5.xo4) / 0.9)} t={t} chung={0.04} />
          <SoiSeo x1={x + 170} y1={622} x2={x + 304} y2={566} hien={smooth((t - T5.xo4 - 0.4) / 0.9)} t={t + 1} chung={0.05} />
        </g>
      )}
      {kGan > 0.01 && <KinhLup x={lx} y={ly} r={82} goc={42} />}
    </g>
  );
};

/* ============================ c5-5: đo độ xơ cứng gan ============================ */
/** Áo gile nét mực (thay hình cơ thể), máy đo đặt lên áo (khối tay cầm bo tròn, không thương hiệu, không kim), sóng nhẹ chạy tới lá gan nhỏ trong bong bóng */
export const TramXoCung = ({t}: {t: number}) => {
  const x = X5.xoCung;
  const kAo = pop(t, T5.c55 + 0.1);
  const diem = smooth((t - (T5.do5 + 0.1)) / 0.6);
  const kMay = pop(t, T5.do5 - 0.25);
  const kBong = pop(t, T5.xoCung5 - 0.1);
  const song = smooth((t - T5.xoCung5) / 0.5);
  const tich = pop(t, T5.ky5 + 0.45);
  const P = {x: x - 102, y: 633};
  const B = {x: x - 285, y: 480};
  const a = Math.atan2(B.y - P.y, B.x - P.x);
  const R2 = 105;
  return (
    <g>
      <GianHang x={x} ngang={820} bien={<path d="M -40 14 q 13 -34 26 0 t 26 0 t 26 0 t 26 0" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />} />
      <g transform={`translate(${x - 60} ${Y_SAN}) scale(${Math.min(1, kAo)}) translate(${-(x - 60)} ${-Y_SAN})`}>
        <AoGile x={x - 60} y={Y_SAN} s={0.95} diem={diem} />
      </g>
      {/* màn hình máy */}
      {kMay > 0.01 && (
        <g transform={`translate(${x + 270} 700) scale(${kMay}) translate(${-(x + 270)} -700)`}>
          <rect x={x + 170} y={560} width={200} height={140} rx={24} fill="#dfe8ee" stroke={N} strokeWidth={5.5} />
          <rect x={x + 188} y={578} width={164} height={80} rx={12} fill="#2f5d62" stroke={N} strokeWidth={4} />
          <path d={`M ${x + 200} 620 ${Array.from({length: 10}, (_, i) => `L ${x + 200 + i * 15} ${620 - 16 * Math.sin(i * 0.9 + t * 3) * song}`).join(' ')}`} fill="none" stroke="#bfeee5" strokeWidth={4} strokeLinecap="round" opacity={0.4 + 0.5 * song} />
        </g>
      )}
      {/* đầu dò đặt lên áo gile */}
      {kMay > 0.01 && <DauDoSA x={x + 3} y={721} s={0.72} goc={-50 + 1.5 * Math.sin(t * 2)} op={Math.min(1, kMay)} />}
      {/* sóng nhẹ từ đầu dò tới bong bóng lá gan */}
      {song > 0.02 &&
        [0, 1, 2].map((k) => {
          const r = 34 + ((t * 46 + k * 42) % 126);
          const o = (1 - (r - 34) / 126) * song;
          const sp = 0.42;
          const p0 = {x: P.x + r * Math.cos(a - sp), y: P.y + r * Math.sin(a - sp)};
          const p1 = {x: P.x + r * Math.cos(a + sp), y: P.y + r * Math.sin(a + sp)};
          return <path key={k} d={`M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`} fill="none" stroke="#5FB5AA" strokeWidth={6} strokeLinecap="round" opacity={0.8 * o} />;
        })}
      {kBong > 0.01 && (
        <g>
          {[0.3, 0.52, 0.72].map((u, i) => (
            <circle key={i} cx={lerp(P.x, B.x, u) - 0} cy={lerp(P.y, B.y, u)} r={7 + i * 4} fill="#fff6dc" stroke={N} strokeWidth={3.5} opacity={Math.min(1, kBong)} />
          ))}
          <g transform={`translate(${B.x} ${B.y}) scale(${kBong})`}>
            <circle r={R2} fill="#fff6dc" stroke={N} strokeWidth={5.5} />
            <circle r={R2 + 12 * song * (0.5 + 0.5 * Math.sin(t * 4))} fill="none" stroke="#8ED0C6" strokeWidth={4} opacity={0.6 * song} />
            <LaGan x={0} y={4} w={140} t={t} />
          </g>
        </g>
      )}
      <DauTich x={x + 300} y={500} r={30} u={tich} />
    </g>
  );
};

/* ============================ c5-6: hai biển ở lối vào trạm ============================ */
/** Cổng trạm có đèn; hai biển gỗ hai bên nảy lên lần lượt, mỗi biển có biểu tượng phía trên (giọt đường; đồng hồ kim). Không đánh dấu người */
export const CongBien = ({t}: {t: number}) => {
  const x = X5.bien;
  const kCong = pop(t, T5.c56 + 0.1);
  const dong = (s: string, co: number, rong: number) => {
    const ds = ngatDong(s, co, rong);
    return ds.map((d, i) => <Chu key={i} x={0} y={(i - (ds.length - 1) / 2) * co * 1.15 + co * 0.35} s={d} co={co} vien={false} />);
  };
  return (
    <g>
      {/* cổng */}
      <g transform={`translate(${x} ${Y_SAN}) scale(${Math.min(1, kCong)}) translate(${-x} ${-Y_SAN})`}>
        <rect x={x - 120 - 14} y={330} width={28} height={Y_SAN - 330} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
        <rect x={x + 120 - 14} y={330} width={28} height={Y_SAN - 330} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
        <rect x={x - 190} y={300} width={380} height={64} rx={32} fill="#fffaf0" stroke={N} strokeWidth={5.5} />
        <DenTron x={x} y={332} r={22} mau={MAU_D.vang} sang={0.9} vien={5} />
        <path d={`M ${x - 120} ${Y_SAN + 3} H ${x + 120}`} stroke={N} strokeWidth={5} />
      </g>
      {/* biển trái */}
      <BienGoD x={x - 510} t={t} tu={T5.tieuDuong6 - 0.3} ngang={560} cao={170} cotCao={330}>
        {dong('Tiểu đường type 2', 46, 500)}
      </BienGoD>
      {t > T5.tieuDuong6 - 0.2 && (
        <g transform={`translate(${x - 510} 236) scale(${pop(t, T5.tieuDuong6 - 0.2)})`}>
          <GiotDuong x={0} y={20} s={0.95} t={t} />
        </g>
      )}
      {/* biển phải */}
      <BienGoD x={x + 510} t={t} tu={T5.beoBung6 - 0.3} ngang={640} cao={200} cotCao={330}>
        {dong('Béo bụng kèm yếu tố nguy cơ chuyển hoá', 40, 560)}
      </BienGoD>
      {t > T5.beoBung6 - 0.2 && (
        <g transform={`translate(${x + 510} 212) scale(${pop(t, T5.beoBung6 - 0.2)})`}>
          <DongHoKim x={0} y={0} r={38} kim={0.78} />
        </g>
      )}
    </g>
  );
};

/* ============================ c5-7: sinh thiết ============================ */
/** Kính hiển vi (cùng vật với Chương 2) và vòng thị trường mẫu mô (vẽ phẳng); lam kính trên quầy. Không kim, không máu */
export const TramSinhThiet = ({t}: {t: number}) => {
  const x = X5.sinhThiet;
  const kMic = pop(t, T5.c57 + 0.1);
  const kVong = pop(t, T5.sinh7 + 0.1);
  const viem = 0.85 * smooth((t - T5.viem7) / 0.9);
  return (
    <g>
      <GianHang x={x} ngang={820} bien={<KinhHienVi x={0} y={34} s={0.26} />} />
      <g transform={`translate(${x - 190} 700) scale(${Math.min(1, kMic)}) translate(${-(x - 190)} -700)`}>
        <KinhHienVi x={x - 190} y={700} s={1} />
      </g>
      {/* lam kính trên quầy */}
      <g transform={`translate(${x + 340} 692)`} opacity={Math.min(1, kMic)}>
        <rect x={-66} y={-14} width={132} height={22} rx={5} fill="#EAF6F8" fillOpacity={0.8} stroke={N} strokeWidth={4} />
        <ellipse cx={-6} cy={-3} rx={22} ry={5} fill="#F0D6CF" stroke="#C98C80" strokeWidth={2} />
      </g>
      {kVong > 0.01 && (
        <g>
          <path d={`M ${x - 175} 498 L ${x + 40} 470`} stroke={N} strokeWidth={4} strokeDasharray="10 9" strokeLinecap="round" opacity={0.45 * Math.min(1, kVong)} />
          <path d={`M ${x - 175} 498 L ${x + 40} 650`} stroke={N} strokeWidth={4} strokeDasharray="10 9" strokeLinecap="round" opacity={0.45 * Math.min(1, kVong)} />
          <g transform={`translate(${x + 190} 560) scale(${kVong}) translate(${-(x + 190)} -560)`}>
            <VongThiTruong x={x + 190} y={560} r={148} mo={0.55} viem={viem} t={t} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ============================ c5-8: bắt đầu chăm sóc ============================ */
/** Phòng sáng ấm: hai bàn tay nét mực (không mặt) cùng đỡ một lá gan nhỏ có ánh vàng nhạt */
export const HaiBanTay = ({t}: {t: number}) => {
  const x = X5.cuoi;
  const kGan = pop(t, T5.gan8 - 0.1);
  const len = smooth((t - (T5.luc8 - 0.2)) / 1.1);
  const sang = smooth((t - (T5.luc8 + 0.4)) / 1.2);
  const kWall = pop(t, T5.c58 - 0.2);
  const dy = 150 * (1 - len);
  return (
    <g>
      <g opacity={Math.min(1, kWall)}>
        <rect x={x - 590} y={290} width={1180} height={Y_SAN - 290} rx={30} fill="#fff1d4" stroke={N} strokeWidth={5.5} />
        <rect x={x - 590} y={700} width={1180} height={Y_SAN - 700} fill="#ecd0a0" stroke={N} strokeWidth={5.5} />
        {[-420, -140, 140, 420].map((dx) => (
          <path key={dx} d={`M ${x + dx} 300 V 690`} stroke="#f0dcb0" strokeWidth={14} opacity={0.5} />
        ))}
        <circle cx={x} cy={520} r={440} fill="url(#tg-gold)" opacity={0.55 + 0.3 * sang} />
      </g>
      {kGan > 0.01 && (
        <g transform={`translate(${x} 505) scale(${kGan}) translate(${-x} -505)`}>
          <circle cx={x} cy={505} r={200} fill="#FFE9A8" opacity={0.5 * sang} />
          <LaGanMo x={x} y={505 - 36 * len} w={240} t={t} mo={0.45 * (1 - 0.6 * sang)} muc={1} />
        </g>
      )}
      {t > T5.c58 - 0.3 && <BanTayMuc x={x - 330} y={700 + dy} s={1.05} goc={-24} />}
      {t > T5.c58 - 0.3 && <BanTayMuc x={x + 330} y={700 + dy} s={1.05} goc={24} lat={-1} />}
      {sang > 0.05 &&
        [0, 1, 2, 3, 4].map((i) => (
          <HatMo key={i} x={x - 130 + i * 66 + 6 * Math.sin(t * 1.3 + i)} y={430 - ((t * 18 + i * 31) % 90)} r={6} op={0.5 * sang * (1 - ((t * 18 + i * 31) % 90) / 90)} mau="#FFE9A8" />
        ))}
    </g>
  );
};

