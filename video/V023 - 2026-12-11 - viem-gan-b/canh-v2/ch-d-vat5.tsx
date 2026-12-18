/* Vật của Chương 5 "Chẩn đoán" (khe D): phòng xét nghiệm, ba trạm (HBsAg, anti-HBs, anti-HBc), cổng ba đèn, ba thiết bị, hai biển (tuổi, thai kỳ), ngã rẽ cuối chương.
   Cờ vàng = HBsAg, mảnh ghép xanh ngọc = anti-HBs, con dấu chàm = anti-HBc (đã gặp). Không đỏ báo động, không mặt, đầu dò siêu âm là khối tay cầm bo tròn (không ống dài, không cable). */
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {bezierAt, clamp01, lerp, smooth, tron, type Bez} from '../../src/dai/the-gioi';
import {CHU_D} from './chu-d';
import {X5, KHACH_CONG, T5, Y_SAN} from './ch-d-moc';
import {denCong, khachDangDi, xKhach} from './ch-d-khach';
import {
  ConDauTay,
  Dau,
  DauIn,
  DenTron,
  GianHang,
  GiaOng,
  MAU_D,
  mauDau,
  N,
  OngMau,
} from './ch-d-vat';
import {CoVang, GiotTim, LaGan, ManhGhep, NhaGan, Virus} from './vat-gan';

const pop = (t: number, tu: number) => Math.min(1.05, popScale(t - tu));
const MAU_DEN = [MAU_D.vang, MAU_D.xanhNgoc, MAU_D.dauLoi] as const;

/* ============================ dải ba đèn trên máy ============================ */
/** Máy đọc: thân bo tròn, màn nhỏ, dải ba đèn (HBsAg vàng, anti-HBs xanh ngọc, anti-HBc chàm). (x, y) = giữa đáy; hien 0..1 là độ nảy của dải đèn; sang = độ sáng ba đèn */
export const MayDoc = ({x, y, t, hien = 1, sang = [0, 0, 0]}: {x: number; y: number; t: number; hien?: number; sang?: number[]}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-125} y={-210} width={250} height={210} rx={30} fill="#dfe8ee" stroke={N} strokeWidth={5.5} />
    <rect x={-108} y={-196} width={216} height={22} rx={11} fill="#fff" opacity={0.7} />
    <rect x={-92} y={-168} width={184} height={74} rx={14} fill="#2f5d62" stroke={N} strokeWidth={4.5} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${-76} ${-148 + i * 14} H ${-76 + 40 + 90 * Math.abs(Math.sin(t * 0.9 + i * 1.3))}`} stroke="#8ed0c6" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    ))}
    <rect x={-70} y={-24} width={140} height={14} rx={7} fill={N} opacity={0.25} />
    {hien > 0.01 && (
      <g transform={`translate(0 -58) scale(${hien})`}>
        <rect x={-104} y={-30} width={208} height={60} rx={30} fill="#fffaf0" stroke={N} strokeWidth={4.5} />
        {[0, 1, 2].map((i) => (
          <DenTron key={i} x={-64 + i * 64} y={0} r={18} mau={MAU_DEN[i]} sang={sang[i] ?? 0} vien={4} />
        ))}
      </g>
    )}
  </g>
);

/* ============================ c5-1: phòng xét nghiệm ============================ */
/** Biển trạm: biểu tượng của dấu ấn (cờ vàng / mảnh ghép / con dấu); đặt trong GianHang.bien (tâm bảng (0,0)) */
export const BienDau = ({loai}: {loai: 'co' | 'ghep' | 'dau' | 'ong'}) => (
  <g>
    {loai === 'co' && <CoVang x={-26} y={30} cao={64} t={0.4} />}
    {loai === 'ghep' && <ManhGhep x={0} y={0} s={0.9} />}
    {loai === 'dau' && <DauIn x={0} y={0} r={30} />}
    {loai === 'ong' && <OngMau x={0} y={8} s={0.42} muc={0.6} />}
  </g>
);

/** Phòng xét nghiệm sáng: gian hàng rộng, giá ba ống (ống giữa hạ xuống tại "xét nghiệm máu"), kệ ống, chữ thập xanh */
export const PhongXetNghiem = ({t}: {t: number}) => {
  const x = X5.phong;
  const u = smooth((t - (T5.xet - 0.1)) / (T5.mau + 0.45 - (T5.xet - 0.1)));
  const yOng = 646 - 36 - 330 * (1 - u);
  const sangOng = smooth((t - (T5.mau + 0.2)) / 0.5);
  return (
    <g>
      <GianHang x={x} ngang={1000} bien={<BienDau loai="ong" />} />
      {/* kệ ống mẫu trên tường */}
      {[0, 1].map((r) => (
        <g key={r}>
          <rect x={x - 340} y={480 + r * 104 + 40} width={680} height={14} rx={6} fill={MAU_D.go} stroke={N} strokeWidth={4} />
          {Array.from({length: 9}, (_, i) => (
            <OngMau key={i} x={x - 310 + i * 77} y={480 + r * 104 + 8} s={0.3} muc={0.35 + 0.1 * ((i + r) % 4)} mau={i % 3 ? MAU_D.ongMau : '#f4d3a8'} />
          ))}
        </g>
      ))}
      {/* chữ thập xanh nhỏ ở góc tường */}
      <g transform={`translate(${x + 420} 540)`}>
        <rect x={-34} y={-34} width={68} height={68} rx={16} fill="#fff" stroke={N} strokeWidth={4.5} />
        <path d="M -8 -22 H 8 V -8 H 22 V 8 H 8 V 22 H -8 V 8 H -22 V -8 H -8 Z" fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
      {/* giá ba lỗ: hai ống có sẵn (lỗ trái, lỗ phải), ống giữa hạ từ trên xuống */}
      <GiaOng x={x} y={646} n={3} co={[true, false, true]} t={t} />
      {u > 0.001 && <OngMau x={x} y={yOng} s={1} sang={sangOng} t={t} />}
      {u >= 0.999 && <circle cx={x} cy={600} r={90} fill="url(#tg-gold)" opacity={0.5 * sangOng} />}
    </g>
  );
};

/* ============================ c5-2: HBsAg ============================ */
/** Trạm 1: ô phản ứng kính có cờ vàng mọc lên (HBsAg), virus nhỏ vào ô khi nói "đang có virus", máy đọc với dải ba đèn */
export const Tram1 = ({t}: {t: number}) => {
  const x = X5.tram1;
  const coLen = smooth((t - T5.hbsag) / 0.8);
  const virus = smooth((t - T5.dangCo) / 0.5);
  const sang1 = smooth((t - (T5.hbsag + 0.45)) / 0.4);
  return (
    <g>
      <GianHang x={x} bien={<BienDau loai="co" />} />
      {/* ô phản ứng (kính) */}
      <g transform={`translate(${x - 200} 700)`}>
        <rect x={-72} y={-210} width={144} height={210} rx={20} fill="#f4fbfd" fillOpacity={0.75} stroke={N} strokeWidth={5.5} />
        <path d={`M -64 -90 H 64 V -12 Q 64 -4 56 -4 H -56 Q -64 -4 -64 -12 Z`} fill="#dff0ee" />
        <rect x={-58} y={-196} width={12} height={150} rx={6} fill="#fff" opacity={0.6} />
        {coLen > 0.01 && <CoVang x={-18} y={-6 - (1 - coLen) * 20} cao={150 * coLen} t={t} op={coLen} />}
        {virus > 0.01 && <Virus x={30 + 6 * Math.sin(t * 1.4)} y={-58} r={20} goc={t * 38} co={virus} soCo={0} t={t} />}
      </g>
      <MayDoc x={x + 130} y={700} t={t} hien={pop(t, T5.ba)} sang={[sang1, 0, 0]} />
      <ellipse cx={x + 130} cy={Y_SAN} rx={0} ry={0} />
    </g>
  );
};

/* ============================ c5-3: anti-HBs ============================ */
/** Mảnh ghép xanh ngọc trượt vào khớp lá cờ (anti-HBs); căn nhà nhỏ dưới mái che xanh hiện khi nói "bảo vệ nhờ tiêm vắc-xin" */
export const Tram2 = ({t}: {t: number}) => {
  const x = X5.tram2;
  const truot = smooth((t - (T5.antiHbs - 0.1)) / 1.0);
  const khop = smooth((t - (T5.antiHbs + 0.95)) / 0.2);
  const batDauCo = pop(t, T5.c53 - 0.4);
  const sang2 = smooth((t - (T5.antiHbs + 1.0)) / 0.35);
  const xCo = x - 280;
  const xDich = xCo + 108; // chỗ khớp mép phải lá cờ
  const xManh = lerp(x - 40, xDich, truot);
  const nhay = 1 + 0.18 * Math.sin(Math.PI * clamp01((t - (T5.antiHbs + 0.95)) / 0.4)) * (t > T5.antiHbs + 0.95 ? 1 : 0);
  const maiHien = smooth((t - (T5.baoVe - 0.2)) / 0.3);
  return (
    <g>
      <GianHang x={x} bien={<BienDau loai="ghep" />} />
      {/* cờ vàng trên đế */}
      <g transform={`scale(${batDauCo > 0 ? 1 : 0})`}>
        <rect x={xCo - 38} y={686} width={76} height={16} rx={8} fill="#e7c38f" stroke={N} strokeWidth={4.5} />
        <CoVang x={xCo} y={688} cao={150} t={t * 0.7} />
      </g>
      <ManhGhep x={xManh} y={572 - 26 * (1 - truot) * Math.sin(Math.PI * truot)} s={1.25 * nhay} goc={(1 - truot) * 14} op={clamp01(truot * 3)} />
      {khop > 0.01 && <circle cx={xDich} cy={572} r={64 * khop} fill="url(#tg-gold)" opacity={0.6 * (1 - khop * 0.5)} />}
      <MayDoc x={x + 110} y={700} t={t} hien={1} sang={[0, sang2, 0]} />
      {/* nhà nhỏ dưới mái che xanh: vắc-xin dạy cơ thể nhận cờ */}
      {maiHien > 0.01 && (
        <g transform={`translate(${x + 305} 700) scale(${maiHien})`}>
          <NhaGan x={0} y={0} w={110} t={t} sang1={1} sang2={1} maiChe={Math.max(0, Math.min(3, (t - T5.baoVe) * 3.3))} soManhMai={3} />
        </g>
      )}
    </g>
  );
};

/* ============================ c5-4: anti-HBc ============================ */
/** Thẻ giấy với dòng kẻ, đặt trên quầy; (x, y) tâm thẻ */
const The = ({x, y, op = 1, goc = 0}: {x: number; y: number; op?: number; goc?: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc})`} opacity={op}>
    <rect x={-115} y={-75} width={230} height={150} rx={14} fill="#fffaf0" stroke={N} strokeWidth={5} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M -88 ${-44 + i * 22} H ${i === 0 ? 20 : 60}`} stroke="#c9d3d6" strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

/** Trạm 3: con dấu chàm "đã gặp" đóng lên thẻ; thẻ thứ hai (chỉ tiêm vắc-xin) để trống ô dấu, con dấu chỉ lơ lửng rồi nhấc lên */
export const Tram3 = ({t}: {t: number}) => {
  const x = X5.tram3;
  const dongXuong = smooth((t - (T5.duong4 - 0.1)) / (T5.tung - 0.05 - (T5.duong4 - 0.1))); // 0..1 hạ xuống
  const nhacLen = smooth((t - (T5.tung + 0.35)) / 0.5);
  const hanh = t < T5.nguoiChi ? 1 : 0;
  const caoCauDau = 170 * (1 - dongXuong) + 170 * nhacLen * (t < T5.nguoiChi ? 1 : 0);
  const sang3 = smooth((t - (T5.tung + 0.05)) / 0.35) * (1 - smooth((t - (T5.vacxin4 - 0.1)) / 0.35));
  const the1Tra = smooth((t - T5.nguoiChi) / 0.7); // thẻ 1 trượt sang phải và mờ
  const the2Vao = smooth((t - (T5.nguoiChi + 0.1)) / 0.8);
  const xThe = x - 170;
  // phase 2: con dấu lơ lửng trên thẻ 2, hạ nửa chừng rồi nhấc lên (không đóng được)
  const thu = Math.sin(Math.PI * clamp01((t - (T5.khongCo - 0.2)) / 1.2));
  const caoThu = 170 - 95 * thu;
  const maiHien = smooth((t - (T5.vacxin4 - 0.1)) / 0.35);
  return (
    <g>
      <GianHang x={x} bien={<BienDau loai="dau" />} />
      <The x={xThe + 260 * the1Tra} y={655} op={1 - the1Tra} />
      {t < T5.nguoiChi + 0.8 && <DauIn x={xThe + 260 * the1Tra} y={650} r={50} u={smooth((t - T5.tung) / 0.3) * (1 - the1Tra)} />}
      {/* thẻ 2: ô dấu trống (nét đứt) và nhà nhỏ có mái che xanh ở trên */}
      {the2Vao > 0.01 && (
        <g opacity={the2Vao}>
          <The x={xThe - 260 * (1 - the2Vao)} y={655} />
          <circle cx={xThe - 260 * (1 - the2Vao) + 0} cy={650} r={50} fill="none" stroke={MAU_D.dauLoi} strokeWidth={5} strokeDasharray="12 12" opacity={0.65} />
        </g>
      )}
      {maiHien > 0.01 && (
        <g transform={`translate(${xThe} 566) scale(${maiHien * 0.55})`} opacity={0.95}>
          <NhaGan x={0} y={0} w={170} t={t} sang1={1} sang2={1} maiChe={6} soManhMai={6} />
        </g>
      )}
      <ConDauTay x={xThe} y={655} r={50} cao={t < T5.nguoiChi + 0.4 ? caoCauDau : caoThu} op={hanh > 0 || t > T5.nguoiChi ? 1 : 1} />
      <MayDoc x={x + 200} y={700} t={t} hien={1} sang={[0, 0, sang3]} />
    </g>
  );
};

/* ============================ c5-5: cổng ba đèn ============================ */
/** Cổng: hai trụ, thanh ngang, ba đèn (HBsAg, anti-HBs, anti-HBc) có biểu tượng phía trên; "?" hiện lần lượt lúc "mỗi xét nghiệm trả lời một câu hỏi khác nhau" */
export const CongBaDen = ({t}: {t: number}) => {
  const x = X5.cong;
  const sang = denCong(t);
  const vao = pop(t, T5.c55 - 0.2);
  const hoi = (i: number) => pop(t, T5.moi + 0.35 + i * 0.55) * (1 - smooth((t - (T5.xemCung - 0.1)) / 0.4));
  const nhay = (i: number) => smooth((t - (T5.khacNhau + 0.1 + i * 0.12)) / 0.2) * (1 - smooth((t - (T5.khacNhau + 0.4 + i * 0.12)) / 0.3));
  const dauTon = (i: number) => Math.max(sang[i], 0.55 * nhay(i));
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${vao}) translate(${-x} ${-Y_SAN})`}>
      <rect x={x - 250} y={310} width={26} height={Y_SAN - 310} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x + 224} y={310} width={26} height={Y_SAN - 310} rx={8} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x - 288} y={286} width={576} height={84} rx={42} fill="#fffaf0" stroke={N} strokeWidth={5.5} />
      <path d={`M ${x - 250} ${Y_SAN + 3} H ${x + 250}`} stroke={N} strokeWidth={5} />
      {[0, 1, 2].map((i) => {
        const cx = x - 130 + i * 130;
        return (
          <g key={i}>
            <DenTron x={cx} y={328} r={30} mau={MAU_DEN[i]} sang={dauTon(i)} vien={5} />
            {/* biểu tượng của dấu ấn phía trên đèn */}
            <g opacity={0.4 + 0.6 * dauTon(i)} transform={`translate(${cx} 226)`}>
              {i === 0 && <CoVang x={-16} y={30} cao={62} t={t} />}
              {i === 1 && <ManhGhep x={0} y={0} s={0.8} />}
              {i === 2 && <DauIn x={0} y={0} r={30} />}
            </g>
            {hoi(i) > 0.02 && (
              <text x={cx} y={200 - 6 * Math.sin(t * 5 + i)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64 * hoi(i)} fill={MAU_DEN[i]} stroke={N} strokeWidth={3} paintOrder="stroke">
                ?
              </text>
            )}
          </g>
        );
      })}
      {/* chấm ánh sáng trên mặt đường dưới cổng, sáng theo đèn */}
      <ellipse cx={x} cy={Y_SAN + 12} rx={210} ry={22} fill="url(#tg-gold)" opacity={0.25 + 0.3 * Math.max(...sang)} />
    </g>
  );
};

/** Bốn khách (hạt đậu không mặt, cỡ khác nhau, không tô màu hay dấu theo trạng thái): đi qua cổng lần lượt; nhãn kết quả gắn trên đầu mỗi khách ở tầng nhãn */
export const KhachQuaCong = ({t}: {t: number}) => {
  const cs = [1.9, 1.5, 2.1, 1.3];
  return (
    <g>
      {KHACH_CONG.map((_, k) => {
        const x = xKhach(k, t);
        const roi = x > X5.cong + 700;
        if (roi || x < X5.cong - 1700) return null;
        return <Dau key={k} x={x} y={Y_SAN + 26} s={cs[k]} mau={mauDau(k)} t={t} di={khachDangDi(k, t)} />;
      })}
    </g>
  );
};
/** vị trí đầu khách k (để gắn nhãn) */
export const dauKhach = (k: number, t: number) => ({x: xKhach(k, t), y: Y_SAN + 26 - [1.9, 1.5, 2.1, 1.3][k] * 82});

/* ============================ c5-6: ba thiết bị ============================ */
/** Bình đo lượng virus: ống chia vạch (không số), nước tím nhạt dâng rồi dập dềnh, vài bọt nhỏ */
export const BinhDo = ({t}: {t: number}) => {
  const x = X5.binh;
  const dang = pop(t, T5.doLuong - 0.3);
  const muc = lerp(0.12, 0.52, smooth((t - T5.doLuong) / 1.4)) + 0.035 * Math.sin(t * 1.9) * smooth((t - T5.hbv) / 0.5);
  return (
    <g>
      <GianHang x={x} ngang={640} bien={<GiotTim x={0} y={14} r={22} />} />
      <g transform={`translate(${x} 700) scale(${Math.min(1, dang)} ${0.74 * Math.min(1, dang)})`}>
        <path d="M -60 -330 H 60 V -26 Q 60 0 34 0 H -34 Q -60 0 -60 -26 Z" fill="#f4fbfd" fillOpacity={0.8} stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
        <path d={`M -54 ${-6 - 300 * muc} H 54 V -26 Q 54 -6 32 -6 H -32 Q -54 -6 -54 -26 Z`} fill="#cdbfe9" />
        <path d={`M -54 ${-6 - 300 * muc} q 27 -${8 + 3 * Math.sin(t * 3)} 54 0 t 54 0`} fill="none" stroke="#a592d6" strokeWidth={4} />
        {Array.from({length: 8}, (_, i) => (
          <path key={i} d={`M 60 ${-30 - i * 36} h ${i % 2 ? 22 : 34}`} stroke={N} strokeWidth={4} strokeLinecap="round" />
        ))}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={-24 + i * 22} cy={-20 - ((t * 60 + i * 70) % (300 * muc))} r={5 + i} fill="#fff" opacity={0.7} />
        ))}
        <rect x={-48} y={-318} width={10} height={280} rx={5} fill="#fff" opacity={0.55} />
      </g>
    </g>
  );
};

/** Đồng hồ men gan: bán nguyệt ba vùng (xanh lá, vàng, cam đất nhạt; không đỏ), kim dao động; trên bàn có lá gan phẳng nhỏ */
export const DongHoMen = ({t}: {t: number}) => {
  const x = X5.dongHo;
  const dang = pop(t, T5.thuMen - 0.3);
  const kim = lerp(0.12, 0.4, smooth((t - T5.thuMen) / 1.2)) + 0.012 * Math.sin(t * 2.3) + 0.01 * Math.sin(t * 5.1 + 1);
  const goc = (k: number) => Math.PI * (1 - k);
  const dm = (r: number, k: number) => ({x: r * Math.cos(goc(k)), y: -r * Math.sin(goc(k))});
  const cung = (r: number, k0: number, k1: number) => {
    const a = dm(r, k0);
    const b = dm(r, k1);
    return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
  };
  const r = 135;
  const tip = dm(r * 0.8, kim);
  const tail = dm(-r * 0.12, kim);
  return (
    <g>
      <GianHang x={x} ngang={640} bien={<LaGan x={0} y={4} w={84} />} />
      <g transform={`translate(${x} 640) scale(${Math.min(1, dang)})`}>
        <rect x={-r - 26} y={-r - 20} width={2 * (r + 26)} height={r + 20 + 78} rx={34} fill="#fffaf0" stroke={N} strokeWidth={6} />
        <path d={cung(r, 0, 0.4)} fill="none" stroke={MAU_D.xanhLa} strokeWidth={r * 0.2} />
        <path d={cung(r, 0.4, 0.7)} fill="none" stroke="#ffd68a" strokeWidth={r * 0.2} />
        <path d={cung(r, 0.7, 1)} fill="none" stroke={MAU_D.nuocCam} strokeWidth={r * 0.2} />
        <path d={cung(r * 1.1, 0, 1)} fill="none" stroke={N} strokeWidth={4} opacity={0.35} />
        <line x1={tail.x} y1={tail.y} x2={tip.x} y2={tip.y} stroke={N} strokeWidth={r * 0.06} strokeLinecap="round" />
        <circle r={r * 0.1} fill={N} />
        <circle r={r * 0.045} fill="#fffaf0" />
      </g>
    </g>
  );
};

/** Màn hình siêu âm: viền navy, khung quạt quét sóng; đầu dò = khối tay cầm bo tròn (không ống dài) đặt cạnh */
export const ManHinhSA = ({x, t, tu, hang = true, dang: dangNgoai}: {x: number; t: number; tu: number; hang?: boolean; dang?: number}) => {
  const dang = dangNgoai ?? pop(t, tu - 0.5);
  const quet = smooth((t - tu) / 0.5);
  const goc = (-28 + 56 * (0.5 + 0.5 * Math.sin((t - tu) * 2.2))) * quet;
  const R = 150;
  const rad = (d: number) => (d * Math.PI) / 180;
  return (
    <g>
      {hang && <GianHang x={x} ngang={640} bien={<g><path d="M -40 14 q 13 -34 26 0 t 26 0 t 26 0 t 26 0" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" /></g>} />}
      <g transform={`translate(${x - 70} 700) scale(${0.82 * Math.min(1, dang)})`}>
        <rect x={-150} y={-300} width={300} height={238} rx={26} fill="#27474f" stroke={N} strokeWidth={6} />
        <rect x={-132} y={-282} width={264} height={202} rx={14} fill="#16343a" />
        <rect x={-34} y={-62} width={68} height={62} rx={10} fill="#d6dde0" stroke={N} strokeWidth={5.5} />
        <rect x={-70} y={-12} width={140} height={14} rx={7} fill="#d6dde0" stroke={N} strokeWidth={5} />
        {/* khung quạt */}
        <g transform={`translate(0 -78)`}>
          <path d={`M 0 0 L ${(-R * Math.sin(rad(40))).toFixed(1)} ${(-R * 1.05 * Math.cos(rad(40))).toFixed(1)} A ${R} ${R * 1.05} 0 0 1 ${(R * Math.sin(rad(40))).toFixed(1)} ${(-R * 1.05 * Math.cos(rad(40))).toFixed(1)} Z`} fill="#25535a" stroke="#6fb7ad" strokeWidth={3} />
          {[0.3, 0.55, 0.8].map((k, i) => (
            <path key={i} d={`M ${(-R * k * Math.sin(rad(40))).toFixed(1)} ${(-R * 1.05 * k * Math.cos(rad(40))).toFixed(1)} A ${R * k} ${R * 1.05 * k} 0 0 1 ${(R * k * Math.sin(rad(40))).toFixed(1)} ${(-R * 1.05 * k * Math.cos(rad(40))).toFixed(1)}`} fill="none" stroke="#6fb7ad" strokeWidth={2} opacity={0.35} />
          ))}
          {/* tia quét */}
          <path d={`M 0 0 L ${(R * 1.05 * Math.sin(rad(goc))).toFixed(1)} ${(-R * 1.05 * Math.cos(rad(goc))).toFixed(1)}`} stroke="#bfeee5" strokeWidth={5} strokeLinecap="round" opacity={0.9 * quet} />
          {/* sóng trong khung */}
          <path d={`M ${-90} ${-70} ${Array.from({length: 14}, (_, i) => `L ${-90 + i * 14} ${-70 - 18 * Math.sin(i * 0.9 + t * 3) * quet}`).join(' ')}`} fill="none" stroke="#e8f6f2" strokeWidth={4} strokeLinecap="round" opacity={0.85 * quet} />
        </g>
      </g>
      {/* đầu dò: khối tay cầm bo tròn, không ống, không dây */}
      <g transform={`translate(${x + 190} 700) rotate(${-6 * Math.sin(t * 1.6) * quet}) scale(${Math.min(1, dang)})`}>
        <path d="M -46 0 C -52 -90 -44 -150 -26 -176 C -10 -192 10 -192 26 -176 C 44 -150 52 -90 46 0 Z" fill="#e7eef0" stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
        <path d="M -46 0 H 46 V -34 Q 0 -22 -46 -34 Z" fill="#9fc7c1" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-22} y={-132} width={12} height={74} rx={6} fill="#fff" opacity={0.7} />
        <path d="M 12 -120 V -70" stroke={N} strokeWidth={6} strokeLinecap="round" opacity={0.35} />
      </g>
    </g>
  );
};

export const ManHinhSieuAm = ({t}: {t: number}) => <ManHinhSA x={X5.sieuAm} t={t} tu={T5.sieuAm} />;

/* ============================ c5-7: hai biển ============================ */
const Tim = ({x, y, k = 1, mau = MAU_D.vang}: {x: number; y: number; k?: number; mau?: string}) => (
  <path transform={`translate(${x} ${y}) scale(${k})`} d="M 0 26 C -44 -4 -34 -40 -12 -38 C -4 -38 0 -30 0 -26 C 0 -30 4 -38 12 -38 C 34 -40 44 -4 0 26 Z" fill={mau} stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
);
/** bàn tay đặt lên trái tim: vẽ phẳng, bo tròn, không hình cơ thể */
const BanTay = ({x, y, k = 1}: {x: number; y: number; k?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-26} y={-6} width={52} height={36} rx={14} fill="#f5dcc0" stroke={N} strokeWidth={4} />
    {[-19, -7, 5, 17].map((dx, i) => (
      <rect key={i} x={dx - 5.5} y={-30 + (i === 1 || i === 2 ? -6 : 0)} width={11} height={34} rx={5.5} fill="#f5dcc0" stroke={N} strokeWidth={3.5} />
    ))}
    <rect x={-40} y={6} width={26} height={11} rx={5.5} transform="rotate(-24 -26 12)" fill="#f5dcc0" stroke={N} strokeWidth={3.5} />
  </g>
);

export const BienTuoi = ({t}: {t: number}) => {
  const x = X5.bien18;
  const k = pop(t, T5.tu18 - 0.1);
  const tich = pop(t, T5.motLan);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <ellipse cx={x} cy={Y_SAN} rx={64} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 11} y={Y_SAN - 330} width={22} height={330} rx={5} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x - 280} y={Y_SAN - 500} width={560} height={170} rx={18} fill="#fff0c8" stroke={N} strokeWidth={5.5} />
      <text x={x} y={Y_SAN - 392} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={72} fill={N}>
        {CHU_D.d_tu18Tuoi}
      </text>
      {tich > 0.01 && (
        <g transform={`translate(${x + 250} ${Y_SAN - 508}) scale(${Math.min(1.05, tich)})`}>
          <circle r={44} fill={MAU_D.xanhNgoc} stroke={N} strokeWidth={5.5} />
          <path d="M -20 2 L -6 18 L 22 -14" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

export const BienThai = ({t}: {t: number}) => {
  const x = X5.bienThai;
  const k = pop(t, T5.thai - 0.2);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${k}) translate(${-x} ${-Y_SAN})`}>
      <ellipse cx={x} cy={Y_SAN} rx={64} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 11} y={Y_SAN - 330} width={22} height={330} rx={5} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x - 280} y={Y_SAN - 500} width={560} height={170} rx={18} fill="#fff0c8" stroke={N} strokeWidth={5.5} />
      <Tim x={x - 150} y={Y_SAN - 416} k={1.9} mau="#f7c9d8" />
      <BanTay x={x - 142} y={Y_SAN - 404} k={1.15} />
      <text x={x + 70} y={Y_SAN - 392} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={72} fill={N}>
        {CHU_D.d_thaiKy}
      </text>
    </g>
  );
};

/** ba hạt đậu đi ngang qua hai biển (c5-7) */
export const NguoiDiQuaBien = ({t}: {t: number}) => {
  const hs = [1.9, 1.55, 1.3];
  return (
    <g>
      {hs.map((s, i) => {
        const x = 7600 + (t - T5.c57) * 140 + i * 230;
        return <Dau key={i} x={x} y={Y_SAN + 26} s={s} mau={mauDau(i + 1)} t={t} di />;
      })}
    </g>
  );
};

/* ============================ c5-8: ngã rẽ ============================ */
const BEZ_A: Bez = [
  {x: X5.nga, y: Y_SAN + 26},
  {x: X5.nga + 300, y: Y_SAN + 26},
  {x: X5.nga + 380, y: Y_SAN - 44},
  {x: X5.nga + 900, y: Y_SAN - 44},
];
const BEZ_B: Bez = [
  {x: X5.nga, y: Y_SAN + 26},
  {x: X5.nga + 300, y: Y_SAN + 26},
  {x: X5.nga + 380, y: Y_SAN + 120},
  {x: X5.nga + 1500, y: Y_SAN + 120},
];
const duong = (b: Bez) => `M ${b[0].x} ${b[0].y} C ${b[1].x} ${b[1].y} ${b[2].x} ${b[2].y} ${b[3].x} ${b[3].y}`;
/** vị trí hạt đậu A (chưa miễn dịch) và B (đang nhiễm) theo giây: tới ngã rẽ, rồi mỗi hạt đi theo một nhánh */
export const viTriNga = (t: number) => {
  const vaoA = smooth((t - (T5.c58 - 0.1)) / 1.5);
  const vaoB = smooth((t - (T5.c58 + 0.05)) / 1.5);
  const diA = smooth((t - (T5.tuVan - 0.2)) / 1.5);
  const diB = smooth((t - (T5.luc - 0.1)) / 1.5);
  const a = diA > 0 ? bezierAt(BEZ_A, diA) : {x: lerp(X5.nga - 560, X5.nga - 40, vaoA), y: Y_SAN + 26};
  const b = diB > 0 ? bezierAt(BEZ_B, diB) : {x: lerp(X5.nga - 780, X5.nga - 190, vaoB), y: Y_SAN + 26};
  return {a, b, dangDiA: diA > 0 && diA < 1, dangDiB: diB > 0 && diB < 1, vaoA, vaoB};
};

export const NgaRe = ({t}: {t: number}) => {
  const x = X5.nga;
  const sangA = smooth((t - T5.tiem8) / 0.4);
  const sangB = smooth((t - T5.theoDoi8) / 0.4);
  const veB = smooth((t - T5.khongPhai) / 1.6); // đoạn đường nhánh B sáng dần: con đường tiếp tục
  const mai = Math.min(6, Math.max(0, (t - (T5.tiem8 + 0.1)) * 4.4));
  return (
    <g>
      {/* hai nhánh đường */}
      <path d={duong(BEZ_A)} fill="none" stroke={tron('#c9d8b6', '#9ad0a6', sangA)} strokeWidth={44} strokeLinecap="round" />
      <path d={duong(BEZ_B)} fill="none" stroke={tron('#c9d8b6', '#f3d9a0', veB)} strokeWidth={44} strokeLinecap="round" />
      <path d={duong(BEZ_A)} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="26 22" opacity={0.7} />
      <path d={duong(BEZ_B)} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="26 22" opacity={0.7} strokeDashoffset={-t * 30} />
      {/* trạm vắc-xin (nhánh trên): mái che xanh được đặt lên căn nhà nhỏ */}
      <g transform={`translate(${x + 900} -44)`}>
        <GianHang x={0} ngang={560} bien={<BienDau loai="ghep" />} base={Y_SAN} />
        <DenTron x={0} y={226} r={22} mau={MAU_D.xanhNgoc} sang={sangA} />
        <g transform="translate(150 700)">
          <NhaGan x={0} y={0} w={130} t={t} sang1={1} sang2={1} maiChe={mai} soManhMai={6} />
        </g>
      </g>
      {/* trạm theo dõi (nhánh dưới): lịch nhỏ và đèn ấm */}
      <g transform={`translate(${x + 1500} 120)`}>
        <GianHang x={0} ngang={560} bien={<LichNho tich={sangB} />} base={Y_SAN} mau={MAU_D.vang} />
        <DenTron x={0} y={226} r={22} mau="#ffd68a" sang={sangB} />
        <g transform="translate(-140 700)">
          <NhaGan x={0} y={0} w={130} t={t} sang1={1} sang2={1} />
        </g>
      </g>
      {/* ánh sáng của hai trạm lan ra đường */}
      <ellipse cx={x + 900} cy={Y_SAN - 30} rx={300} ry={60} fill="url(#tg-warm)" opacity={0.4 * sangA} />
      <ellipse cx={x + 1500} cy={Y_SAN + 140} rx={320} ry={60} fill="url(#tg-warm)" opacity={0.4 * sangB} />
      {/* biển chỉ hướng ở ngã rẽ: hai mũi tên (không X, không cổng chắn) */}
      <g transform={`translate(${x + 40} ${Y_SAN + 6})`}>
        <rect x={-9} y={-250} width={18} height={250} rx={5} fill={MAU_D.go} stroke={N} strokeWidth={5} />
        <path d="M 9 -246 H 120 L 150 -222 L 120 -198 H 9 Z" fill="#cfe9dc" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M 9 -176 H 120 L 150 -152 L 120 -128 H 9 Z" fill="#fde3a8" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

const LichNho = ({tich}: {tich: number}) => (
  <g>
    <rect x={-30} y={-26} width={60} height={52} rx={8} fill="#fff" stroke={N} strokeWidth={4.5} />
    <rect x={-30} y={-26} width={60} height={14} rx={7} fill={MAU_D.vang} stroke={N} strokeWidth={4} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-22 + c * 17} y={-6 + r * 12} width={11} height={7} rx={2} fill={tich > 0.5 && r * 3 + c <= Math.floor(tich * 9) ? MAU_D.xanhNgoc : '#d8dfe2'} />))}
  </g>
);

/** hai hạt đậu ở ngã rẽ: A (chưa miễn dịch) rẽ lên trạm vắc-xin, B (đang nhiễm) rẽ xuống trạm theo dõi; không màu riêng cho trạng thái */
export const HaiHatNga = ({t}: {t: number}) => {
  const p = viTriNga(t);
  return (
    <g>
      <Dau x={p.b.x} y={p.b.y} s={1.9} mau={mauDau(0)} t={t} di={p.dangDiB || (p.vaoB > 0 && p.vaoB < 1)} />
      <Dau x={p.a.x} y={p.a.y} s={1.3} mau={mauDau(3)} t={t} di={p.dangDiA || (p.vaoA > 0 && p.vaoA < 1)} />
    </g>
  );
};

