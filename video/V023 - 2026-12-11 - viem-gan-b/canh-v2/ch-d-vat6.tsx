/* Vật của Chương 6 "Xử lý và phòng ngừa" (khe D): "Phố gan ban ngày". Trạm vắc-xin (mái che xanh lắp dần), nôi và đồng hồ 24 giờ, lịch bốn tuần, mẹ bế bé, hộp bảo vệ, kệ thuốc,
   hai biển tuổi và cửa phòng khám, hai nhà (một nhà nhận hộp thuốc), đồng hồ lượng virus, trạm theo dõi (lịch nửa năm, siêu âm, ống máu AFP), ba cổng nhóm, dấu tích xanh.
   Không kim, không cảnh tiêm vào da, không tên thuốc, không nhân vật bác sĩ; virus (không mắt) chỉ ở c6-3 (trượt khỏi mái che) và rất nhỏ ở c6-6; vắng ở c6-8, c6-9. */
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {clamp01, lerp, smooth, tron} from '../../src/dai/the-gioi';
import {T6, X6, Y_SAN} from './ch-d-moc';
import {BienGoD, Dau, DenTron, GianHang, KEM, MAU_D, mauDau, N, OngMau} from './ch-d-vat';
import {ManHinhSA} from './ch-d-vat5';
import {HatDauBe, MaiChe, MAU_GAN, NhaGan, TuongGach, Virus} from './vat-gan';

const pop = (t: number, tu: number) => Math.min(1.05, popScale(t - tu));
/** tiến độ nhiều mảnh: mỗi mảnh i rơi xuống tại giây ts[i] trong 0,35 s; trả số mảnh đã đặt (lẻ = đang rơi) */
const demManh = (t: number, ts: number[]) => ts.reduce((s, ti) => s + smooth((t - ti) / 0.35), 0);

/* ============================ c6-1: trạm vắc-xin ============================ */
/** Lọ vắc-xin: thân tròn trong suốt, nắp xanh ngọc, nhãn trơn (không chữ, không tên thuốc); không kim */
export const LoVacxin = ({x, y, s = 1, t = 0, tu = 0}: {x: number; y: number; s?: number; t?: number; tu?: number}) => {
  const k = tu ? pop(t, tu) : 1;
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + 3 * Math.sin(t * 1.7)}) scale(${s * k})`}>
      <rect x={-30} y={-132} width={60} height={26} rx={9} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5} />
      <path d="M -22 -108 H 22 V -90 C 52 -80 56 -56 56 -34 V -8 Q 56 6 42 6 H -42 Q -56 6 -56 -8 V -34 C -56 -56 -52 -80 -22 -90 Z" fill="#f4fbfd" fillOpacity={0.85} stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
      <path d="M -50 -50 H 50 V -8 Q 50 0 42 0 H -42 Q -50 0 -50 -8 Z" fill="#cdeee8" />
      <rect x={-38} y={-52} width={76} height={34} rx={8} fill={KEM} stroke={N} strokeWidth={3.5} />
      <path d="M -26 -35 H 14" stroke={MAU_D.xanhNgoc} strokeWidth={6} strokeLinecap="round" />
      <rect x={-36} y={-88} width={9} height={60} rx={4.5} fill="#fff" opacity={0.7} />
    </g>
  );
};

/** Trạm vắc-xin: gian hàng, lọ vắc-xin trên quầy, căn nhà nhỏ; mái che xanh được lắp từng mảnh theo "đủ các mũi" */
export const TramVacxin = ({t}: {t: number}) => {
  const x = X6.tiem;
  const hien = demManh(t, [T6.tiem1 + 0.15, T6.du, T6.du + 0.5, T6.mui + 0.6, T6.baoVe1 - 0.1, T6.dayDu]);
  const sang = smooth((t - T6.dayDu) / 0.6);
  return (
    <g>
      <GianHang x={x} bien={<LoVacxin x={0} y={26} s={0.38} />} />
      <LoVacxin x={x - 210} y={700} t={t} tu={T6.vacxin1 - 0.05} />
      <g transform={`translate(${x + 120} 700)`}>
        {sang > 0.01 && <ellipse cx={0} cy={-150} rx={210} ry={150} fill="url(#tg-warm)" opacity={0.5 * sang} />}
        <NhaGan x={0} y={0} w={180} t={t} sang1={1} sang2={1} maiChe={hien} soManhMai={6} />
      </g>
    </g>
  );
};

/* ============================ c6-2, c6-3: nôi, đồng hồ 24 giờ, lịch bốn tuần ============================ */
/** Nôi: máng gỗ bo tròn đu đưa nhẹ, hạt đậu nhỏ quấn chăn bên trong, khung mái che phía trên (`hien` mảnh mái che đã đặt, so = 6) */
export const Noi = ({x, t, hien = 0, mai = true, so = 6, y = Y_SAN + 4}: {x: number; t: number; hien?: number; mai?: boolean; so?: number; y?: number}) => {
  const lac = 2.2 * Math.sin(t * 1.4);
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${lac})`}>
        <ellipse cx={0} cy={4} rx={190} ry={14} fill={N} opacity={0.12} />
        <HatDauBe x={0} y={-52} s={1.35} t={t} />
        <path d="M -170 -92 C -170 -10 -120 6 -70 6 H 70 C 120 6 170 -10 170 -92 Z" fill="#e7c38f" stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
        <path d="M -150 -80 H 150" stroke="#f3dcb0" strokeWidth={7} strokeLinecap="round" />
        <path d="M -176 -92 H 176" stroke={N} strokeWidth={6} strokeLinecap="round" />
      </g>
      {mai && (
        <g>
          <path d={`M ${x - 150} ${y - 98} V ${y - 190} M ${x + 150} ${y - 98} V ${y - 190}`} stroke={N} strokeWidth={6} strokeLinecap="round" />
          <MaiChe x={x} y={y - 190} w={380} h={78} so={so} hien={hien} />
        </g>
      )}
    </g>
  );
};

/** Đồng hồ 24 giờ: mặt tròn 24 vạch (không số), vệt vàng quét đủ một vòng trong "vòng 24 giờ" */
export const DongHo24 = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.soSinh);
  if (k <= 0.01) return null;
  const quet = smooth((t - T6.trongVong) / (T6.so24 + 0.9 - T6.trongVong));
  const a = quet * 359.5;
  const R = 112;
  const p = (ang: number, r: number) => ({x: r * Math.sin((ang * Math.PI) / 180), y: -r * Math.cos((ang * Math.PI) / 180)});
  const e = p(a, R * 0.84);
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <ellipse cx={x} cy={Y_SAN} rx={70} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 12} y={Y_SAN - 330} width={24} height={330} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <g transform={`translate(${x} ${Y_SAN - 400})`}>
        <circle r={R + 14} fill="#fffaf0" stroke={N} strokeWidth={6} />
        {a > 0.5 && <path d={`M 0 0 L 0 ${-R * 0.84} A ${R * 0.84} ${R * 0.84} 0 ${a > 180 ? 1 : 0} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)} Z`} fill="#ffd68a" opacity={0.8} />}
        {Array.from({length: 24}, (_, i) => {
          const u = p(i * 15, R * 0.98);
          const v = p(i * 15, R * (i % 6 === 0 ? 0.8 : 0.88));
          return <line key={i} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke={N} strokeWidth={i % 6 === 0 ? 5 : 3} strokeLinecap="round" />;
        })}
        <line x1={0} y1={0} x2={e.x} y2={e.y} stroke={N} strokeWidth={6} strokeLinecap="round" />
        <circle r={8} fill={N} />
      </g>
    </g>
  );
};

/** Lịch bốn tờ: bốn tờ giấy chồng lên nhau, lật lần lượt (không số) */
export const LichBonTuan = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.cachNhau - 0.3);
  if (k <= 0.01) return null;
  const lat = [0, 1, 2, 3].map((i) => smooth((t - (T6.cachNhau + 0.15 + i * 0.36)) / 0.32));
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <rect x={x - 8} y={Y_SAN - 300} width={16} height={300} rx={5} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x - 36} y={Y_SAN - 12} width={72} height={12} rx={5} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <g transform={`translate(${x} ${Y_SAN - 400})`}>
        <rect x={-110} y={-100} width={220} height={200} rx={14} fill="#fbe9c4" stroke={N} strokeWidth={5.5} />
        <rect x={-110} y={-100} width={220} height={36} rx={12} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5} />
        {[-60, 0, 60].map((dx) => (
          <circle key={dx} cx={dx} cy={-100} r={7} fill="#fff4dc" stroke={N} strokeWidth={3.5} />
        ))}
        {[3, 2, 1, 0].map((i) => {
          const sc = Math.max(0.02, 1 - lat[i]);
          return (
            <g key={i} transform={`translate(0 ${-58 + i * 4}) scale(1 ${sc}) translate(0 ${58 - i * 4})`} opacity={sc > 0.03 ? 1 : 0}>
              <rect x={-98 + i * 3} y={-58 + i * 4} width={196} height={140 - i * 4} rx={8} fill={['#fffaf0', '#fff1d6', '#fdecc8', '#f8e3c0'][i]} stroke={N} strokeWidth={3.5} />
              {[0, 1].map((r) => (
                <path key={r} d={`M ${-70 + i * 3} ${-24 + r * 38 + i * 4} H ${60 - i * 3}`} stroke="#d8c8a6" strokeWidth={8} strokeLinecap="round" />
              ))}
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** Virus nhỏ lăn tới mái che của nôi rồi trượt đi (c6-3): lăn bằng góc, trượt bằng vị trí, biến mất bằng độ mờ; không mắt, không bị đánh */
export const VirusTruotMai = ({t}: {t: number}) => {
  const x0 = X6.noi + 700;
  const uDen = smooth((t - T6.lieuDau3) / (T6.ngan - T6.lieuDau3 + 0.1));
  const uTruot = smooth((t - (T6.ngan + 0.05)) / (T6.layTu + 1.1 - (T6.ngan + 0.05)));
  if (t < T6.lieuDau3 - 0.1 || t > T6.layTu + 1.5) return null;
  const xCham = X6.noi + 205;
  const yMai = Y_SAN - 238;
  const x = lerp(x0, xCham, uDen) + 280 * uTruot;
  const y = lerp(yMai - 110, yMai - 20, uDen) + 300 * uTruot * uTruot;
  const op = smooth((t - (T6.lieuDau3 - 0.1)) / 0.3) * (1 - smooth((t - (T6.layTu + 0.55)) / 0.7));
  return <Virus x={x} y={y} r={30} goc={-(uDen * 700 + uTruot * 360)} op={op} co={1 - 0.3 * uTruot} t={t} />;
};

/* ============================ c6-4: mẹ bế bé, hộp bảo vệ, kệ thuốc ============================ */
/** Hạt đậu lớn bế hạt đậu nhỏ quấn chăn (tượng trưng, không mặt, không tô dấu riêng) */
export const MeBeBe = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.c64);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <Dau x={x} y={Y_SAN + 22} s={2.1} mau={mauDau(0)} t={t} />
      <HatDauBe x={x + 24} y={Y_SAN - 30} s={0.62} t={t} />
    </g>
  );
};

/** Hộp "bảo vệ ngay sau sinh": hộp xanh ngọc có hình mái che nhỏ, trượt tới nôi rồi đặt lên (không chữ trong hộp, không tên chế phẩm) */
export const HopBaoVe = ({x, y, t}: {x: number; y: number; t: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-86} width={140} height={86} rx={14} fill="#cfeee8" stroke={N} strokeWidth={5.5} />
    <rect x={-70} y={-86} width={140} height={22} rx={11} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5} />
    <g transform="translate(0 -32) scale(0.7)">
      <path d="M -50 8 L 0 -36 L 50 8 Z" fill={MAU_GAN.ghep} stroke={N} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -26 8 V 34 H 26 V 8" fill="#fffaf0" stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
    </g>
    <circle cx={50} cy={-76} r={4 + 1.5 * Math.sin(t * 5)} fill="#fff" opacity={0.0} />
  </g>
);

/** Nôi thứ hai ở c6-4: hộp bảo vệ trượt vào đặt lên nôi lúc "ngay sau sinh" */
export const NoiVaHop = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.c64 + 0.3);
  if (k <= 0.01) return null;
  const truot = smooth((t - (T6.baoVeBe + 0.3)) / (T6.ngaySau + 0.4 - (T6.baoVeBe + 0.3)));
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <Noi x={x} t={t} mai={false} />
      <HopBaoVe x={lerp(x + 330, x, truot)} y={lerp(Y_SAN - 100, Y_SAN - 84, truot) - 40 * Math.sin(Math.PI * truot)} t={t} />
    </g>
  );
};

/** Lọ thuốc (trơn, không tên) cho mẹ trên kệ gỗ; kệ sáng lên khi nói "thuốc kháng virus ... khi cần" */
export const KeThuoc = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.c64 + 0.5);
  if (k <= 0.01) return null;
  const sang = smooth((t - T6.thuocMe) / 0.5);
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <rect x={x - 11} y={Y_SAN - 330} width={22} height={330} rx={5} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x - 130} y={Y_SAN - 330} width={260} height={18} rx={8} fill={MAU_D.goSang} stroke={N} strokeWidth={5} />
      <rect x={x - 130} y={Y_SAN - 460} width={260} height={18} rx={8} fill={MAU_D.goSang} stroke={N} strokeWidth={5} />
      {sang > 0.01 && <ellipse cx={x} cy={Y_SAN - 420} rx={170} ry={110} fill="url(#tg-gold)" opacity={0.6 * sang} />}
      <g transform={`translate(${x - 40} ${Y_SAN - 330})`}>
        <path d="M -30 0 V -66 Q -30 -76 -20 -76 H 20 Q 30 -76 30 -66 V 0 Z" fill="#fffaf0" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-26} y={-96} width={52} height={22} rx={8} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5} />
        <rect x={-20} y={-56} width={40} height={30} rx={8} fill="#d8f0ec" stroke={N} strokeWidth={3} />
      </g>
      <g transform={`translate(${x + 44} ${Y_SAN - 330})`}>
        <path d="M -26 0 V -58 Q -26 -66 -18 -66 H 18 Q 26 -66 26 -58 V 0 Z" fill="#fffaf0" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-22} y={-84} width={44} height={20} rx={8} fill={MAU_D.vang} stroke={N} strokeWidth={5} />
      </g>
      <g transform={`translate(${x} ${Y_SAN - 460})`}>
        <OngMau x={-70} y={-24} s={0.34} muc={0.5} />
        <OngMau x={0} y={-24} s={0.34} muc={0.4} />
        <OngMau x={70} y={-24} s={0.34} muc={0.55} />
      </g>
    </g>
  );
};

/* ============================ c6-5: hai biển tuổi, phòng khám ============================ */
/** Mặt tiền phòng khám: tường kem, chữ thập xanh, cửa xanh ngọc mở ra khi hạt đậu bước vào (mo 0..1) */
export const PhongKhamCua = ({x, mo, t}: {x: number; mo: number; t: number}) => (
  <g>
    <rect x={x - 250} y={330} width={500} height={Y_SAN - 330} fill="#fff4dc" stroke={N} strokeWidth={5.5} />
    <rect x={x - 270} y={280} width={540} height={60} rx={14} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5.5} />
    <g transform={`translate(${x} 310)`}>
      <circle r={36} fill="#fff" stroke={N} strokeWidth={4.5} />
      <path d="M -8 -22 H 8 V -8 H 22 V 8 H 8 V 22 H -8 V 8 H -22 V -8 H -8 Z" fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
    </g>
    <rect x={x - 80} y={470} width={160} height={Y_SAN - 470} rx={10} fill="#3d6b6e" stroke={N} strokeWidth={5.5} />
    <rect x={x - 80 + 160 * (1 - mo)} y={470} width={160 * mo + 0.01} height={Y_SAN - 470} rx={10} fill="#25474a" opacity={0.001} />
    <g transform={`translate(${x - 80} 470)`}>
      <path d={`M 0 0 H ${160 * (1 - 0.8 * mo)} V ${Y_SAN - 470} H 0 Z`} fill="#8cc9c0" stroke={N} strokeWidth={5.5} opacity={1} />
      <circle cx={160 * (1 - 0.8 * mo) - 18} cy={170} r={7} fill={N} />
    </g>
    {[-170, 170].map((dx) => (
      <g key={dx}>
        <rect x={x + dx - 36} y={430} width={72} height={90} rx={10} fill={tron('#9fb3c8', '#fff3bd', 0.9)} stroke={N} strokeWidth={5} />
        <path d={`M ${x + dx - 36} 475 H ${x + dx + 36} M ${x + dx} 430 V 520`} stroke={N} strokeWidth={3.5} />
      </g>
    ))}
    {mo > 0.05 && <ellipse cx={x} cy={Y_SAN - 10} rx={120} ry={40} fill="url(#tg-warm)" opacity={0.5 * mo} />}
    <ellipse cx={x} cy={Y_SAN + 4} rx={0} ry={0} opacity={t * 0} />
  </g>
);

/** Biển tuổi: bảng gỗ có chữ; kèm một hạt đậu đứng cạnh (cỡ khác nhau) */
export const BienTuoiChich = ({x, t, tu, text, co = 50, k = 0}: {x: number; t: number; tu: number; text: string; co?: number; k?: number}) => (
  <BienGoD x={x} t={t} tu={tu} ngang={Math.max(480, text.length * co * 0.56 + 60)} cao={130} cotCao={300}>
    <text x={0} y={co * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={co} fill={N}>
      {text}
    </text>
    <circle r={0.001} cx={k} />
  </BienGoD>
);

/** hạt đậu đi vào cửa phòng khám: tiến độ 0..1 tới cửa; mờ dần khi vào */
export const NguoiVaoPhongKham = ({t}: {t: number}) => {
  const cuaX = X6.phongKham;
  const cs = [1.9, 1.5, 1.7];
  return (
    <g>
      {cs.map((s, i) => {
        const tDen = T6.nguyCo + 0.2 + i * 0.5;
        const x0 = cuaX - 1000 - i * 230;
        const u = clamp01((t - T6.so60) / (tDen - T6.so60));
        const x = lerp(x0, cuaX - 6, u);
        const op = 1 - smooth((t - tDen) / 0.35);
        if (op <= 0.01 || t < T6.so60) return null;
        return <Dau key={i} x={x} y={Y_SAN + 22} s={s} mau={mauDau(i + 1)} t={t} di={u < 1} op={op} />;
      })}
    </g>
  );
};
/** hạt đậu đứng cạnh hai biển tuổi (xuất hiện cùng biển) */
export const NguoiCanhBien = ({t}: {t: number}) => (
  <g>
    {t > T6.tu19 - 0.1 && <Dau x={X6.bien19 - 250} y={Y_SAN + 22} s={1.9} mau={mauDau(2)} t={t} op={smooth((t - (T6.tu19 - 0.1)) / 0.3)} />}
    {t > T6.so60 - 0.1 && <Dau x={X6.bien60 - 250} y={Y_SAN + 22} s={2.2} mau={mauDau(4)} t={t} op={smooth((t - (T6.so60 - 0.1)) / 0.3)} />}
  </g>
);

/* ============================ c6-6, c6-7: phòng khám, hai nhà, hộp thuốc, đồng hồ lượng virus ============================ */
/** Hộp thuốc: hộp kem có dải xanh ngọc và biểu tượng viên con nhộng; không chữ, không tên thuốc. (x, y) giữa đáy. `nhan` = tờ dán (c6-7) */
export const HopThuoc = ({x, y, s = 1, nhan = 0}: {x: number; y: number; s?: number; nhan?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-62} y={-92} width={124} height={92} rx={14} fill="#fffaf0" stroke={N} strokeWidth={5.5} />
    <rect x={-62} y={-92} width={124} height={24} rx={11} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5} />
    <g transform="translate(0 -36) rotate(-28)">
      <rect x={-26} y={-11} width={52} height={22} rx={11} fill="#fff" stroke={N} strokeWidth={4} />
      <path d="M 0 -11 H 15 A 11 11 0 0 1 15 11 H 0 Z" fill={MAU_D.vang} stroke={N} strokeWidth={4} strokeLinejoin="round" />
    </g>
    {nhan > 0.01 && (
      <g transform={`translate(44 -18) rotate(6) scale(${Math.min(1.05, nhan)})`}>
        <rect x={-34} y={-24} width={68} height={48} rx={8} fill="#fff0b8" stroke={N} strokeWidth={4} />
        <path d="M -22 -10 H 22 M -22 2 H 14 M -22 14 H 8" stroke={N} strokeWidth={4} strokeLinecap="round" opacity={0.65} />
      </g>
    )}
  </g>
);

/** Phiếu xét nghiệm trên bảng: các dòng kẻ hiện dần và ba dấu tích xanh (kết quả xét nghiệm do bác sĩ xem) */
export const PhieuXetNghiem = ({x, y, t, s = 1}: {x: number; y: number; t: number; s?: number}) => {
  const k = pop(t, T6.bacSi6) * s;
  if (k <= 0.01) return null;
  const dong = (i: number) => smooth((t - (T6.bacSi6 + 0.5 + i * 0.35)) / 0.35);
  const tich = (i: number) => pop(t, T6.xetNghiem6 + 0.1 + i * 0.28);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-125} y={-165} width={250} height={330} rx={16} fill="#fffaf0" stroke={N} strokeWidth={5.5} />
      <rect x={-45} y={-185} width={90} height={34} rx={12} fill="#cfe3d9" stroke={N} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${-82 + i * 78})`}>
          <path d={`M -90 0 H ${-90 + 120 * dong(i)}`} stroke="#c9d3d6" strokeWidth={9} strokeLinecap="round" />
          <circle cx={78} cy={0} r={22} fill="#fff" stroke={N} strokeWidth={4} />
          {tich(i) > 0.02 && <path d={`M 68 0 L 76 9 L 90 -9`} fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" transform={`scale(${Math.min(1.1, tich(i))})`} />}
        </g>
      ))}
    </g>
  );
};

/** Hai nhà ở phòng khám: một nhà nhận hộp thuốc (hộp trượt tới "khi cần"), một nhà không cần; virus rất nhỏ cạnh nhà A co lại rồi biến mất (c6-6, chỉ ở đây) */
export const HaiNhaKham = ({t}: {t: number}) => {
  const x = (X6.nhaA + X6.nhaB) / 2;
  const hopHien = pop(t, T6.khongPhaiAi + 1.2);
  const truot = smooth((t - T6.khiCan6) / 0.9);
  const hopX = lerp(x, X6.nhaA + 150, truot);
  const hopY = lerp(Y_SAN - 12, Y_SAN - 6, truot) - 36 * Math.sin(Math.PI * truot);
  const viR = 14 * (1 - smooth((t - T6.giamLuong) / 0.7));
  const viOp = smooth((t - (T6.thuocKv + 0.2)) / 0.3) * (viR > 0.5 ? 1 : 0);
  return (
    <g>
      <rect x={5850} y={330} width={1100} height={Y_SAN - 330} rx={18} fill="#e6f3ef" stroke={N} strokeWidth={5} />
      <rect x={5872} y={352} width={1056} height={Y_SAN - 392} rx={12} fill="#f1faf6" stroke="#bcd9d0" strokeWidth={4} />
      <NhaGan x={X6.nhaA} y={Y_SAN - 6} w={230} t={t} sang1={1} sang2={1} />
      <NhaGan x={X6.nhaB} y={Y_SAN - 6} w={230} t={t} sang1={1} sang2={1} />
      <PhieuXetNghiem x={x} y={560} t={t} s={0.78} />
      {hopHien > 0.01 && (
        <g opacity={clamp01(hopHien)}>
          <HopThuoc x={hopX} y={hopY} s={Math.min(1, hopHien)} />
        </g>
      )}
      {viOp > 0.01 && viR > 0.5 && <Virus x={X6.nhaA - 170} y={Y_SAN - 60} r={viR} goc={t * 20} op={viOp} t={t} />}
    </g>
  );
};

/** Đồng hồ lượng virus (c6-7): bán nguyệt tím nhạt, kim xuống thấp nhưng dừng trên vạch 0 (có vạch gạch ở đáy, không số) */
export const DongHoLuongVirus = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.c67);
  if (k <= 0.01) return null;
  const kim = lerp(0.82, 0.16, smooth((t - T6.kiemSoat) / (T6.chuaChua + 0.8 - T6.kiemSoat))) + 0.012 * Math.sin(t * 2.1);
  const r = 160;
  const goc = (v: number) => Math.PI * (1 - v);
  const dm = (rr: number, v: number) => ({x: rr * Math.cos(goc(v)), y: -rr * Math.sin(goc(v))});
  const cung = (rr: number, a: number, b: number) => {
    const p = dm(rr, a);
    const q = dm(rr, b);
    return `M ${p.x.toFixed(2)} ${p.y.toFixed(2)} A ${rr} ${rr} 0 0 1 ${q.x.toFixed(2)} ${q.y.toFixed(2)}`;
  };
  const tip = dm(r * 0.8, kim);
  const tail = dm(-r * 0.12, kim);
  const v0 = dm(r * 1.12, 0);
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <ellipse cx={x} cy={Y_SAN} rx={90} ry={14} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 14} y={Y_SAN - 250} width={28} height={250} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <g transform={`translate(${x} ${Y_SAN - 270})`}>
        <rect x={-r - 30} y={-r - 24} width={2 * (r + 30)} height={r + 24 + 86} rx={38} fill="#fffaf0" stroke={N} strokeWidth={6} />
        <path d={cung(r, 0, 0.34)} fill="none" stroke="#efe8fb" strokeWidth={r * 0.2} />
        <path d={cung(r, 0.34, 0.67)} fill="none" stroke="#cdbfe9" strokeWidth={r * 0.2} />
        <path d={cung(r, 0.67, 1)} fill="none" stroke="#a592d6" strokeWidth={r * 0.2} />
        <line x1={v0.x} y1={v0.y - 22} x2={v0.x} y2={v0.y + 22} stroke={N} strokeWidth={7} strokeLinecap="round" />
        <line x1={tail.x} y1={tail.y} x2={tip.x} y2={tip.y} stroke={N} strokeWidth={r * 0.06} strokeLinecap="round" />
        <circle r={r * 0.1} fill={N} />
        <circle r={r * 0.045} fill="#fffaf0" />
      </g>
    </g>
  );
};

/** Bàn nhỏ có hộp thuốc và tờ dán "hỏi bác sĩ trước khi ngừng" (tờ dán hiện lúc "không nên tự ý ngừng") */
export const BanHopThuoc = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.c67 + 0.2);
  if (k <= 0.01) return null;
  const nhan = pop(t, T6.khongNen);
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <rect x={x - 150} y={Y_SAN - 140} width={300} height={22} rx={9} fill={MAU_D.goSang} stroke={N} strokeWidth={5.5} />
      <rect x={x - 130} y={Y_SAN - 118} width={22} height={118} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x + 108} y={Y_SAN - 118} width={22} height={118} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <HopThuoc x={x} y={Y_SAN - 140} s={1.5} nhan={nhan} />
    </g>
  );
};

/* ============================ c6-8: trạm theo dõi ============================ */
/** Lịch treo tường theo nửa năm: hai hàng sáu ô (nửa năm đầu, nửa năm sau); ô tô dần theo từng nhịp, mũi tên vòng lặp hiện khi nói "khoảng 6 tháng một lần" */
export const LichNuaNam = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.c68 + 0.1);
  if (k <= 0.01) return null;
  const nhip1 = (i: number) => smooth((t - (T6.dinhKy + 0.1 + i * 0.16)) / 0.25);
  const nhip2 = (i: number) => smooth((t - (T6.khoang + 0.05 + i * 0.16)) / 0.25);
  const lap = smooth((t - (T6.motLan8 - 0.2)) / 0.6);
  return (
    <g transform={`translate(${x} 560) scale(${k}) translate(${-x} -560)`}>
      <g transform={`translate(${x} 560)`}>
        <rect x={-210} y={-150} width={420} height={300} rx={18} fill="#fbe9c4" stroke={N} strokeWidth={5.5} />
        <rect x={-210} y={-150} width={420} height={46} rx={14} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5} />
        {[-110, 0, 110].map((dx) => (
          <circle key={dx} cx={dx} cy={-150} r={8} fill="#fff4dc" stroke={N} strokeWidth={3.5} />
        ))}
        <path d="M -190 20 H 190" stroke={N} strokeWidth={3.5} strokeDasharray="10 10" opacity={0.45} />
        {[0, 1].map((r) =>
          [0, 1, 2, 3, 4, 5].map((c) => {
            const v = r === 0 ? nhip1(c) : nhip2(c);
            return <rect key={`${r}${c}`} x={-180 + c * 62} y={-86 + r * 118} width={50} height={50} rx={9} fill={tron('#ffffff', MAU_D.xanhNgoc, v)} stroke={N} strokeWidth={3.5} />;
          }),
        )}
        {lap > 0.01 && (
          <g transform={`translate(240 -30) rotate(${(1 - lap) * -160})`} opacity={lap}>
            <path d="M 0 60 A 60 60 0 1 1 52 -28" fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={13} strokeLinecap="round" />
            <path d="M 36 -52 L 56 -26 L 24 -22" fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
    </g>
  );
};

/** Hộp thuốc nhỏ cạnh lịch (c6-8: theo dõi kể cả khi đang dùng thuốc) */
export const HopThuocNhoCanhLich = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.keCa);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <HopThuoc x={x} y={Y_SAN - 6} s={1.1} />
    </g>
  );
};

/** Ống máu AFP trên giá nhỏ cạnh màn hình siêu âm (nảy cùng lúc với màn hình ở "xét nghiệm máu AFP") */
export const OngAfp = ({x, t}: {x: number; t: number}) => {
  const k = pop(t, T6.xnMau8);
  const nhay = 1 + 0.07 * Math.sin(Math.PI * clamp01((t - T6.afp) / 0.5)) * (t > T6.afp ? 1 : 0);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} 700) scale(${Math.min(1.05, k) * nhay})`}>
      <rect x={-72} y={-30} width={144} height={30} rx={10} fill="#d9a56a" stroke={N} strokeWidth={5} />
      <OngMau x={-28} y={-34} s={1.25} muc={0.6} t={t} />
      <OngMau x={30} y={-34} s={1.0} muc={0.45} t={t + 1} />
    </g>
  );
};

/* ============================ c6-9: ba cổng nhóm ============================ */
type Cong = {x: number; tc: number; loai: 'xo' | 'tuoi' | 'than'};
export const CONG6: Cong[] = [
  {x: X6.cong1, tc: T6.xoGan + 0.35, loai: 'xo'},
  {x: X6.cong2, tc: T6.nam + 0.9, loai: 'tuoi'},
  {x: X6.cong3, tc: T6.nguoiThan + 0.65, loai: 'than'},
];
const V_BUOC = 200;
/** vị trí ngang của hạt đậu trong nhóm i của cổng c tại giây t (đi đều, qua giữa cổng tại tc) */
const xNhom = (c: Cong, t: number, i: number) => c.x + (t - c.tc) * V_BUOC - i * 150;

const IconCong = ({loai, sang}: {loai: Cong['loai']; sang: number}) => (
  <g opacity={0.55 + 0.45 * sang}>
    {loai === 'xo' && <TuongGach x={-72} y={-30} cot={4} hang={2} o={36} c={30} xam={1} seed={3} />}
    {loai === 'tuoi' && (
      <g>
        <circle cx={-26} cy={-24} r={11} fill="#c8bddb" stroke={N} strokeWidth={3.5} />
        <path d="M -42 22 C -44 -2 -38 -12 -26 -12 C -14 -12 -8 -2 -10 22 Z" fill="#c8bddb" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={28} cy={-18} r={11} fill="#dcbfa3" stroke={N} strokeWidth={3.5} />
        <path d="M 14 22 C 12 -2 18 -8 28 -8 C 38 -8 44 -2 42 22 Z" fill="#dcbfa3" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
    )}
    {loai === 'than' && (
      <g>
        <circle cx={-34} cy={-10} r={10} fill="#a9cfc7" stroke={N} strokeWidth={3.5} />
        <path d="M -48 26 C -50 4 -44 -2 -34 -2 C -24 -2 -18 4 -20 26 Z" fill="#a9cfc7" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={34} cy={-10} r={10} fill="#b9cfa6" stroke={N} strokeWidth={3.5} />
        <path d="M 20 26 C 18 4 24 -2 34 -2 C 44 -2 50 4 48 26 Z" fill="#b9cfa6" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M -20 10 Q 0 -6 20 10" fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={5} strokeLinecap="round" />
        <path d="M 0 -4 c -6 -9 -16 -2 -9 6 l 9 8 l 9 -8 c 7 -8 -3 -15 -9 -6 Z" fill="#f7c9d8" stroke={N} strokeWidth={3} strokeLinejoin="round" />
      </g>
    )}
  </g>
);

/** Ba cổng nhóm ở ngã ba: hai trụ và thanh ngang, biểu tượng ở trên, đèn xanh ngọc sáng khi hạt đậu đi qua; nảy lên khi tới lượt */
export const BaCongNhom = ({t}: {t: number}) => (
  <g>
    {CONG6.map((c, idx) => {
      const k = pop(t, c.tc - 1.2);
      if (k <= 0.01) return null;
      const sang = Math.max(0, 1 - Math.abs(t - c.tc) / 0.9);
      return (
        <g key={idx} transform={`translate(${c.x} ${Y_SAN}) scale(${k}) translate(${-c.x} ${-Y_SAN})`}>
          <rect x={c.x - 210} y={330} width={24} height={Y_SAN - 330} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
          <rect x={c.x + 186} y={330} width={24} height={Y_SAN - 330} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
          <rect x={c.x - 246} y={304} width={492} height={78} rx={39} fill="#fffaf0" stroke={N} strokeWidth={5.5} />
          <DenTron x={c.x} y={343} r={24} mau={MAU_D.xanhNgoc} sang={smooth(sang)} vien={5} />
          <g transform={`translate(${c.x} 240)`}>
            <IconCong loai={c.loai} sang={smooth(sang)} />
          </g>
        </g>
      );
    })}
  </g>
);

/** Các nhóm hạt đậu đi qua từng cổng (cỡ khác nhau, không tô màu hay dấu); qua cổng rồi mờ dần */
export const NguoiQuaCong = ({t}: {t: number}) => {
  const nhom: {cong: number; s: number[]}[] = [
    {cong: 0, s: [1.9]},
    {cong: 1, s: [2.1, 1.7]},
    {cong: 2, s: [2.0, 1.45]},
  ];
  return (
    <g>
      {nhom.map((n) =>
        n.s.map((s, i) => {
          const c = CONG6[n.cong];
          const x = xNhom(c, t, i);
          const den = c.x + 330;
          const op = smooth((t - (c.tc - 2.6)) / 0.4) * (1 - smooth((x - den) / 140));
          if (op <= 0.01 || x < c.x - 800) return null;
          return <Dau key={`${n.cong}-${i}`} x={x} y={Y_SAN + 22} s={s} mau={mauDau(n.cong * 2 + i + 1)} t={t} di op={op} />;
        }),
      )}
      {/* hai hạt đậu của cổng "người thân bậc một" nối nhau bằng một sợi dây mảnh */}
      {(() => {
        const c = CONG6[2];
        const a = xNhom(c, t, 0);
        const b = xNhom(c, t, 1);
        const op = smooth((t - (c.tc - 2.6)) / 0.4) * (1 - smooth((a - (c.x + 330)) / 140));
        if (op <= 0.01 || a < c.x - 800) return null;
        return <path d={`M ${b} ${Y_SAN - 80} Q ${(a + b) / 2} ${Y_SAN - 40} ${a} ${Y_SAN - 80}`} fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={5} strokeLinecap="round" opacity={op} />;
      })()}
    </g>
  );
};

/* ============================ c6-10: siêu âm + ống máu hợp thành dấu tích ============================ */
/** Dấu tích xanh lớn vẽ dần: nét ngắn rồi nét dài (hợp từ màn hình siêu âm và ống máu) */
export const DauTichXanh = ({x, y, u, r = 120}: {x: number; y: number; u: number; r?: number}) => {
  if (u <= 0.01) return null;
  const k = clamp01(u);
  const a = clamp01(k / 0.4);
  const b = clamp01((k - 0.4) / 0.6);
  const p0 = {x: -r * 0.55, y: r * 0.02};
  const p1 = {x: -r * 0.12, y: r * 0.46};
  const p2 = {x: r * 0.7, y: -r * 0.5};
  const q1 = {x: lerp(p0.x, p1.x, a), y: lerp(p0.y, p1.y, a)};
  const q2 = {x: lerp(p1.x, p2.x, b), y: lerp(p1.y, p2.y, b)};
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.55} fill="url(#tg-gold)" opacity={0.45 * smooth(k)} />
      <path d={`M ${p0.x} ${p0.y} L ${q1.x} ${q1.y} ${b > 0 ? `L ${q2.x} ${q2.y}` : ''}`} fill="none" stroke={N} strokeWidth={r * 0.34} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${p0.x} ${p0.y} L ${q1.x} ${q1.y} ${b > 0 ? `L ${q2.x} ${q2.y}` : ''}`} fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Trạm theo dõi (c6-10): màn hình siêu âm đứng một mình (có chỗ trống nét đứt), ống máu trượt tới lấp chỗ trống, rồi cả hai hợp thành dấu tích xanh; ba nhà cùng sáng đèn */
export const TramTheoDoiKet = ({t}: {t: number}) => {
  const x = X6.ketThuc;
  const truot = smooth((t - (T6.kem - 0.2)) / (T6.mau10 + 0.1 - (T6.kem - 0.2)));
  const hop = smooth((t - (T6.mau10 + 0.55)) / 0.9); // 0..1: hai vật co vào thành dấu tích
  const tich = smooth((t - (T6.mau10 + 0.7)) / 1.0);
  const sangDen = smooth((t - T6.aiThuoc) / 0.8);
  const xOng = lerp(x + 330, x + 175, truot);
  const siu = 1 - hop;
  return (
    <g>
      <GianHang x={x} ngang={900} bien={<g><path d="M -40 14 q 13 -34 26 0 t 26 0 t 26 0 t 26 0" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" /><path d="M 92 18 l 14 14 l 28 -34" fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>} mau={MAU_D.xanhNgoc} />
      <DenTron x={x} y={228} r={24} mau="#ffd68a" sang={sangDen} />
      {siu > 0.02 && (
        <g opacity={siu} transform={`translate(${x - 50} 700) scale(${siu}) translate(${-(x - 50)} -700)`}>
          <ManHinhSA x={x - 130} t={t} tu={T6.c610 - 8} hang={false} dang={1} />
          <circle cx={x + 175} cy={620} r={1} fill="none" />
          <path d={`M ${x + 100} 700 V 520 H ${x + 250} V 700`} fill="none" stroke={MAU_D.xanhNgoc} strokeWidth={5} strokeDasharray="12 12" opacity={0.65 * (1 - truot)} />
          <g transform={`translate(${xOng - 175} 0)`}>
            <OngMau x={x + 175} y={668} s={1.4} muc={0.62} t={t} />
          </g>
        </g>
      )}
      <DauTichXanh x={x} y={560} u={tich} />
      {[x - 640, x + 640].map((hx, i) => (
        <g key={hx} transform={`translate(${hx} ${Y_SAN - 6})`}>
          {sangDen > 0.01 && <ellipse cx={0} cy={-140} rx={190} ry={140} fill="url(#tg-warm)" opacity={0.5 * sangDen} />}
          <NhaGan x={0} y={0} w={200} t={t} sang1={0.25 + 0.75 * sangDen} sang2={0.2 + 0.8 * sangDen} />
          <circle r={0.1} cx={i} />
        </g>
      ))}
    </g>
  );
};

