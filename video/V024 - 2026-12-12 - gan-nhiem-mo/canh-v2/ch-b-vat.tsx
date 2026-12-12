/* Vật vẽ của KHE B V024 cho Chương 2 "Lịch sử tên gọi" trên bàn giấy: tờ Phố gan có kho mỡ (nối từ Chương 1), hai hàng 20 lam kính, dấu hỏi, tem dán trên hộp hồ sơ, phiếu khảo sát 10 ô, con dấu tròn.
   Dùng lại không chép: NhanChu, LichNam, NhaKhoaHoc (V023 ch-b-vat.tsx, chỉ là hình vẽ, không mốc), HopHoSo/KinhHienVi/VongThiTruong (bộ vật V024). Mọi thứ vẽ trong toạ độ thế giới (px ở độ phóng 1) hoặc toạ độ cục bộ của tờ giấy;
   chuyển động tính từ giây t hoặc từ props, không giữ trạng thái giữa các khung. Nét mực MAU_GIAY.muc; không máu, không mặt người, không ảnh thật, không logo. */
import {FONT} from '../../src/common/overlays';
import {smooth} from '../../src/dai/the-gioi';
import {ChuVietTay, DauTich, MAU_GIAY, ToGiay, muot} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-ban-giay';
import {LichNam, NhaKhoaHoc, NhanChu, MUC} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/ch-b-vat';
import {NhaMo, MAU_MO} from './vat-mo';
import {hienAn, nay} from './ch-b-toan';

export {LichNam, NhaKhoaHoc, NhanChu, MUC};

/* ================= tờ giấy Phố gan có kho mỡ (điểm nối từ Chương 1) ================= */
/** Tranh Phố gan thu nhỏ trên tờ giấy 1500x844 (toạ độ cục bộ của tờ): trời hồng đào, đồi, sông, ba ngôi nhà gan sáng đèn, mỗi nhà có kho mỡ bên hông. Cùng hình học với tờ khe A co lại cuối Chương 1. */
export const TranhPhoGanMo = ({t = 1}: {t?: number}) => (
  <g>
    <defs>
      <linearGradient id="pgm-troi" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe6cf" />
        <stop offset="0.6" stopColor="#fdf0df" />
        <stop offset="1" stopColor="#f9dccb" />
      </linearGradient>
    </defs>
    <rect width={1500} height={844} fill="url(#pgm-troi)" />
    <path d="M 0 520 C 220 400 380 470 560 410 C 760 340 900 460 1100 400 C 1260 350 1400 430 1500 390 V 844 H 0 Z" fill="#f6d9a6" />
    <path d="M 0 600 C 260 540 520 600 760 560 C 1000 520 1260 590 1500 540 V 844 H 0 Z" fill="#ecc088" />
    <path d="M 0 700 C 300 660 520 740 800 690 C 1080 640 1300 730 1500 690 V 844 H 0 Z" fill="#ffe4dc" stroke={MUC} strokeWidth={3} opacity={0.9} />
    <NhaMo x={300} y={650} w={190} t={t} muc={1} />
    <NhaMo x={760} y={610} w={230} t={t + 1} muc={1} />
    <NhaMo x={1170} y={650} w={190} t={t + 2} muc={1} />
    <circle cx={1280} cy={170} r={70} fill="#fff3bd" opacity={0.8} />
  </g>
);
export const ToPhoGanMo = ({x, y, w, h, t = 1}: {x: number; y: number; w: number; h: number; t?: number}) => (
  <ToGiay x={x} y={y} w={w} h={h} goc={0} van={false}>
    <g transform={`scale(${w / 1500} ${h / 844})`}>
      <TranhPhoGanMo t={t} />
    </g>
    <rect width={w} height={h} fill="none" stroke={MUC} strokeWidth={4} />
  </ToGiay>
);

/* ================= hai hàng lam kính ================= */
/** Hai hàng lam kính (20 cái) đặt nằm trên bàn; (x, y) = tâm cả khối; `p` 0..1 = số lam đã hiện (nảy lần lượt từ trái qua phải, hàng trên rồi hàng dưới).
 *  Mỗi lam là tấm kính chữ nhật có một vết mô hồng nhạt và dải nhãn trắng, không chữ, không tên. */
export const LamKinh = ({x, y, cot = 10, hang = 2, p, t = 0}: {x: number; y: number; cot?: number; hang?: number; p: number; t?: number}) => {
  const w = 46;
  const h = 112;
  const dx = 54;
  const dy = 150;
  const tong = cot * hang;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={hang * dy * 0.5 - 6} rx={cot * dx * 0.55} ry={22} fill={MUC} opacity={0.12} />
      {Array.from({length: tong}, (_, k) => {
        const r = Math.floor(k / cot);
        const c = k % cot;
        const a = nay(p * tong - k, 6, 10);
        if (a <= 0.01) return null;
        const cx = (c - (cot - 1) / 2) * dx;
        const cy = (r - (hang - 1) / 2) * dy;
        const nho = Math.sin(t * 1.3 + k) * 0.8;
        return (
          <g key={k} transform={`translate(${cx} ${cy + nho}) scale(${Math.min(1.12, a)})`} opacity={Math.min(1, a * 3)}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill="#eaf4f5" fillOpacity={0.92} stroke={MUC} strokeWidth={3.4} />
            <rect x={-w / 2 + 3} y={-h / 2 + 3} width={w - 6} height={24} rx={3} fill="#fffdf3" stroke={MUC} strokeWidth={1.8} />
            <ellipse cx={1} cy={6 + ((k * 7) % 5) * 3} rx={13} ry={17} fill="#f0d6cf" stroke="#c98c80" strokeWidth={2.2} />
            <circle cx={5} cy={10 + ((k * 7) % 5) * 3} r={3.2} fill="#c98c80" opacity={0.75} />
            <path d={`M ${-w / 2 + 8} ${h / 2 - 16} V ${h / 2 - 34}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
          </g>
        );
      })}
    </g>
  );
};

/* ================= dấu hỏi nhỏ bay lên (bệnh chưa có tên) ================= */
/** Dấu hỏi trong bong bóng tròn nhạt bay lên từ gốc (x, y) khi giây t trong [t0, t0 + dur]; i = số thứ tự để lệch nhịp */
export const DauHoi = ({x, y, t, t0, dur = 2.6, i = 0}: {x: number; y: number; t: number; t0: number; dur?: number; i?: number}) => {
  const u = (t - t0) / dur;
  if (u <= 0 || u >= 1) return null;
  const lech = [-1, 1, -0.4, 0.7][i % 4];
  const a = smooth(u / 0.18) * (1 - smooth((u - 0.7) / 0.3));
  return (
    <g transform={`translate(${x + lech * 70 * u + 8 * Math.sin(u * 7 + i)} ${y - 280 * u}) scale(${0.8 + 0.3 * smooth(u / 0.3)})`} opacity={a}>
      <circle r={34} fill="#fffaf0" stroke={MUC} strokeWidth={4} />
      <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={MUC}>
        ?
      </text>
    </g>
  );
};

/* ================= tem dán trên hộp (nhàu và bong ra) ================= */
/** Tem giấy dán lên mặt hộp: tâm (x, y), nghiêng `goc` độ; `hien` 0..1 dán xuống; `bong` 0..1 nhàu mép, mờ dần rồi rơi xuống mép phải. Chữ in đậm, không đỏ. */
export const TemDan = ({x, y, w, h = 66, goc = 0, chu, hien = 1, bong = 0, size = 34, mau = MAU_MO.giay}: {x: number; y: number; w: number; h?: number; goc?: number; chu: string; hien?: number; bong?: number; size?: number; mau?: string}) => {
  const a = smooth(hien) * (1 - smooth(bong));
  if (a <= 0.01) return null;
  const b = smooth(bong);
  return (
    <g transform={`translate(${x + b * 70} ${y - (1 - smooth(hien)) * 40 + b * 60}) rotate(${goc + b * 34}) scale(${1 + 0.15 * (1 - smooth(hien))} ${1 - 0.35 * b})`} opacity={a}>
      <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} rx={6} fill={MUC} opacity={0.14} />
      <path d={`M ${-w / 2} ${-h / 2} H ${w / 2} V ${h / 2 - 12 * b} L ${w / 2 - 20} ${h / 2} H ${-w / 2 + 14 * b} Z`} fill={mau} stroke="#8a7a5a" strokeWidth={2.6} strokeLinejoin="round" />
      <path d={`M ${-w / 2 + 6} ${-h / 2 + 6} H ${w / 2 - 6}`} stroke="#fff" strokeWidth={3} opacity={0.6} />
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={MUC} opacity={1 - 0.3 * b}>
        {chu}
      </text>
    </g>
  );
};

/* ================= phiếu khảo sát 10 ô ================= */
/** Phiếu khảo sát: tờ giấy có 10 ô vuông (2 cột x 5 hàng) kèm dòng gạch; `soTich` 0..10 = số ô đã tích (tích lần lượt, dấu tích vẽ dần). Không chữ, không số: chỉ minh hoạ "hơn một nửa". */
export const PhieuKhaoSat = ({x, y, w = 400, h = 540, soTich, hien = 1, goc = 1.2}: {x: number; y: number; w?: number; h?: number; soTich: number; hien?: number; goc?: number}) => {
  if (hien <= 0.01) return null;
  return (
    <g opacity={hien}>
      <ToGiay x={x} y={y} w={w} h={h} goc={goc}>
        <rect x={34} y={34} width={w - 68} height={46} rx={6} fill="#efe2c4" stroke={MUC} strokeWidth={3} />
        {Array.from({length: 10}, (_, k) => {
          const c = Math.floor(k / 5);
          const r = k % 5;
          const bx = 54 + c * ((w - 108) / 2);
          const by = 126 + r * 76;
          const dai = (w - 108) / 2 - 78;
          const p = Math.max(0, Math.min(1, soTich - k));
          return (
            <g key={k}>
              <rect x={bx} y={by} width={44} height={44} rx={6} fill="#fffdf3" stroke={MUC} strokeWidth={3.6} />
              <path d={`M ${bx + 60} ${by + 24} h ${dai}`} stroke={MUC} strokeWidth={3.4} strokeLinecap="round" opacity={0.35} />
              <path d={`M ${bx + 60} ${by + 38} h ${dai * 0.6}`} stroke={MUC} strokeWidth={3} strokeLinecap="round" opacity={0.2} />
              {p > 0 && <DauTich x={bx + 6} y={by + 32} s={0.85} p={p} w={7} />}
            </g>
          );
        })}
      </ToGiay>
    </g>
  );
};

/* ================= con dấu tròn (đóng lên tờ đồng thuận) ================= */
/** Con dấu tròn hai vành, chữ hai dòng giữa (vùng địa lý hoặc số); tâm (x, y); hạ xuống giấy từ 0,35 s trước giây `t0`, chạm tại `t0` (nảy nhẹ, vành mực loang ra). Không logo, không viết tắt. */
export const ConDau = ({x, y, r = 100, dong1, dong2, t, t0, mau = '#3f7f86', co = 40}: {x: number; y: number; r?: number; dong1: string; dong2?: string; t: number; t0: number; mau?: string; co?: number}) => {
  if (t < t0 - 0.35) return null;
  const ha = muot(t, t0 - 0.35, 0.35); // hạ xuống giấy trước khi chạm
  const sau = Math.min(1, Math.max(0, (t - t0) / 0.5));
  const k = t < t0 ? 1.5 - 0.5 * ha : 1 + 0.1 * Math.exp(-8 * (t - t0));
  const op = t < t0 ? 0.6 * ha : 0.92;
  return (
    <g transform={`translate(${x} ${y}) rotate(-6) scale(${k})`} opacity={op}>
      <circle r={r} fill="none" stroke={mau} strokeWidth={9} />
      <circle r={r - 14} fill="none" stroke={mau} strokeWidth={3.4} strokeDasharray="4 7" />
      {t >= t0 && sau < 1 && <circle r={r * (1 + 0.28 * sau)} fill="none" stroke={mau} strokeWidth={4} opacity={0.4 * (1 - sau)} />}
      <text y={dong2 ? -6 : co * 0.3} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={co} fill={mau}>
        {dong1}
      </text>
      {dong2 && (
        <text y={co * 0.95} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={co} fill={mau}>
          {dong2}
        </text>
      )}
    </g>
  );
};

/** Dòng chữ viết tay đặt thẳng trên một vật (không có gạch chân): dùng để viết "NASH" lên nhãn hộp hồ sơ. `p` 0..1 tiến độ viết */
export const ChuTrenNhan = ({x, y, chu, p, size = 70, seed = 4}: {x: number; y: number; chu: string; p: number; size?: number; seed?: number}) => <ChuVietTay x={x} y={y} text={chu} p={p} size={size} mau={MUC} seed={seed} anchor="middle" vien={null} />;

/** Dòng nguồn cố định phía trên phụ đề, 30 px */
export const DongNguon = ({t, tu, den, chu}: {t: number; tu: number; den: number; chu: string}) => {
  const a = hienAn(t, tu, den, 0.35);
  if (a <= 0.01) return null;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}} opacity={a}>
      <text x={150} y={918} fontFamily={FONT} fontWeight={600} fontSize={30} fill="#4a5b6e" stroke="#fbf1e1" strokeWidth={8} strokeLinejoin="round" paintOrder="stroke">
        {chu}
      </text>
    </svg>
  );
};

void MAU_GIAY;
