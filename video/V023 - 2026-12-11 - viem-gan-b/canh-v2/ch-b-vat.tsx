/* Vật vẽ của KHE B cho Chương 2 "Lịch sử" trên bàn giấy: tờ Phố gan, lịch năm, nhà khoa học nét mực, bản đồ nước Úc, ống máu, hình virus vẽ mực, ống xét nghiệm, phễu lọc, lọ vắc-xin, lọ huyết tương,
   bình ủ nấm men. Mọi thứ vẽ trong toạ độ thế giới (px ở độ phóng 1) hoặc toạ độ cục bộ của tờ giấy; chuyển động tính từ giây t, không giữ trạng thái giữa các khung.
   Nét mực MAU_GIAY.muc; không máu, không mặt người, không ảnh thật; Virus dùng vat-gan.tsx (không mắt, không biểu cảm). */
import type {ReactNode} from 'react';
import {smooth} from '../../src/dai/the-gioi';
import {ChuVietTay, MAU_GIAY, NetMuc, ToGiay, muot, thoiGianViet, tien} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-ban-giay';
import {CoVang, GiotTim, MAU_GAN, NhaGan, Virus} from './vat-gan';

export const MUC = MAU_GIAY.muc;

/** Nhãn chữ viết tay đứng trong thế giới: viết dần từ `tu`, mờ đi cuối khoảng sống `den` (giây tuyệt đối) */
export const NhanChu = ({t, x, y, text, tu, den, size = 60, anchor = 'middle', mau = MUC, seed = 1, gach = true}: {t: number; x: number; y: number; text: string; tu: number; den: number; size?: number; anchor?: 'start' | 'middle' | 'end'; mau?: string; seed?: number; gach?: boolean}) => {
  if (t < tu || t > den) return null;
  const dur = thoiGianViet(Array.from(text).length, 0.05, 0.5, 1.3);
  const o = 1 - muot(t, den - 0.3, 0.3);
  const rong = Array.from(text).length * size * 0.5;
  const x0 = anchor === 'middle' ? x - rong / 2 : anchor === 'start' ? x : x - rong;
  return (
    <g opacity={o}>
      <ChuVietTay x={x} y={y} text={text} p={tien(t, tu, dur)} size={size} mau={mau} seed={seed} anchor={anchor} />
      {gach && <NetMuc d={`M ${x0} ${y + 14} q ${rong * 0.5} 8 ${rong} -3`} p={tien(t, tu + dur, 0.35)} mau={mau} w={4} op={0.55} />}
    </g>
  );
};

/* ================= tờ giấy Phố gan (điểm nối từ Chương 1) ================= */
/** Tranh Phố gan thu nhỏ trên tờ giấy 1500x844 (toạ độ cục bộ của tờ): trời hồng đào, đồi, sông, ba ngôi nhà gan sáng đèn. Cùng hình học với tờ khe A co lại cuối Chương 1. */
export const TranhPhoGan = ({t = 1}: {t?: number}) => (
  <g>
    <defs>
      <linearGradient id="pg-troi" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe6cf" />
        <stop offset="0.6" stopColor="#fdf0df" />
        <stop offset="1" stopColor="#f9dccb" />
      </linearGradient>
    </defs>
    <rect width={1500} height={844} fill="url(#pg-troi)" />
    <path d="M 0 520 C 220 400 380 470 560 410 C 760 340 900 460 1100 400 C 1260 350 1400 430 1500 390 V 844 H 0 Z" fill="#f6d9a6" />
    <path d="M 0 600 C 260 540 520 600 760 560 C 1000 520 1260 590 1500 540 V 844 H 0 Z" fill="#ecc088" />
    <path d="M 0 700 C 300 660 520 740 800 690 C 1080 640 1300 730 1500 690 V 844 H 0 Z" fill="#ffe4dc" stroke={MUC} strokeWidth={3} opacity={0.9} />
    <NhaGan x={330} y={640} w={210} t={t} />
    <NhaGan x={760} y={600} w={250} t={t + 1} />
    <NhaGan x={1170} y={640} w={210} t={t + 2} />
    <circle cx={1280} cy={170} r={70} fill="#fff3bd" opacity={0.8} />
  </g>
);
export const ToPhoGan = ({x, y, w, h, t = 1}: {x: number; y: number; w: number; h: number; t?: number}) => (
  <ToGiay x={x} y={y} w={w} h={h} goc={0} van={false}>
    <g transform={`scale(${w / 1500} ${h / 844})`}>
      <TranhPhoGan t={t} />
    </g>
    <rect width={w} height={h} fill="none" stroke={MUC} strokeWidth={4} />
  </ToGiay>
);

/* ================= lịch năm (tờ lịch xé) ================= */
/** Tờ lịch có năm viết tay; tâm (x, y). `p` tiến độ viết năm; `bay` 0..1 tờ bị xé bay đi (lên phải, xoay, mờ); `hien` độ hiện cả tờ (nảy vào) */
export const LichNam = ({x, y, nam, p, bay = 0, hien = 1, w = 400, h = 480}: {x: number; y: number; nam: string; p: number; bay?: number; hien?: number; w?: number; h?: number}) => {
  if (hien <= 0.01) return null;
  const dx = 640 * bay;
  const dy = -420 * bay + 60 * bay * bay;
  const rot = 34 * bay;
  const op = hien * (1 - smooth((bay - 0.55) / 0.45));
  if (op <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={hien}>
        <rect x={-w / 2} y={-h / 2 + 14} width={w} height={h} fill={MUC} opacity={0.17} />
        {[3, 2, 1].map((k) => (
          <rect key={k} x={-w / 2 + k * 0.8} y={-h / 2 + k * 3} width={w - k * 1.6} height={h} fill={k % 2 ? '#efe2c4' : '#f6ecd3'} stroke={MUC} strokeWidth={2.6} />
        ))}
      </g>
      <g transform={`translate(${dx} ${dy}) rotate(${rot})`} opacity={op}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={MAU_GIAY.giay} stroke={MUC} strokeWidth={4} />
        <rect x={-w / 2} y={-h / 2} width={w} height={96} fill="#d9825b" stroke={MUC} strokeWidth={4} />
        {[-90, 90].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={-h / 2 + 22} r={11} fill="#fbf3e0" stroke={MUC} strokeWidth={3.5} />
            <circle cx={cx} cy={-h / 2 + 22} r={4} fill={MUC} />
          </g>
        ))}
        <path d={`M ${-w / 2 + 40} ${-h / 2 + 150} H ${w / 2 - 40} M ${-w / 2 + 40} ${h / 2 - 70} H ${w / 2 - 40}`} stroke={MUC} strokeWidth={3} opacity={0.22} />
        <ChuVietTay x={0} y={30} text={nam} p={p} size={140} anchor="middle" seed={nam.length + 3} vien={null} />
      </g>
    </g>
  );
};

/* ================= nhà khoa học nét mực (áo choàng, thẻ tên viết tay, không mặt) ================= */
/** Gốc ở giữa bàn chân (mặt bàn). Dáng nhận ra nhờ áo choàng và thẻ tên; đầu để trống, không chân dung. `pThe` tiến độ viết thẻ tên. */
export const NhaKhoaHoc = ({x, y, s = 1, pThe, text, t = 0, op = 1}: {x: number; y: number; s?: number; pThe: number; text: string; t?: number; op?: number}) => {
  const nho = 1.2 * Math.sin(t * 1.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={6} cy={8} rx={120} ry={12} fill={MUC} opacity={0.16} />
      {/* chân và giày */}
      <path d="M -34 -150 V -14 M 34 -150 V -14" stroke={MUC} strokeWidth={26} strokeLinecap="round" />
      <path d="M -34 -150 V -14 M 34 -150 V -14" stroke="#7d8da1" strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={-44} cy={-4} rx={34} ry={14} fill="#4a3a2c" stroke={MUC} strokeWidth={4} />
      <ellipse cx={44} cy={-4} rx={34} ry={14} fill="#4a3a2c" stroke={MUC} strokeWidth={4} />
      {/* áo choàng */}
      <path d="M -78 -318 C -96 -250 -104 -150 -112 -56 L 112 -56 C 104 -150 96 -250 78 -318 Z" fill="#fbf3e0" stroke={MUC} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -112 -56 C -40 -42 40 -42 112 -56" fill="none" stroke={MUC} strokeWidth={3.5} opacity={0.5} />
      {/* tay áo: trái buông, phải gập cầm bảng ghi chép */}
      <path d="M -78 -310 C -112 -250 -118 -170 -116 -110" fill="none" stroke={MUC} strokeWidth={5} strokeLinecap="round" />
      <path d="M -74 -296 C -104 -250 -110 -170 -108 -118" fill="none" stroke="#efe2c4" strokeWidth={22} strokeLinecap="round" opacity={0.8} />
      <g transform={`rotate(${nho} 92 -170)`}>
        <path d="M 78 -310 C 118 -250 126 -200 112 -160" fill="none" stroke={MUC} strokeWidth={5} strokeLinecap="round" />
        <rect x={82} y={-218} width={84} height={112} rx={8} fill="#c9a06a" stroke={MUC} strokeWidth={4} transform="rotate(10 124 -162)" />
        <rect x={94} y={-204} width={60} height={84} fill="#fbf3e0" stroke={MUC} strokeWidth={2.6} transform="rotate(10 124 -162)" />
        {[-190, -172, -154, -136].map((yy) => (
          <path key={yy} d={`M 100 ${yy} h 44`} stroke={MUC} strokeWidth={2.6} opacity={0.5} transform="rotate(10 124 -162)" />
        ))}
      </g>
      {/* ve áo, cúc, túi */}
      <path d="M -26 -318 L 0 -236 L 26 -318" fill="none" stroke={MUC} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 0 -236 V -66" stroke={MUC} strokeWidth={3.5} opacity={0.6} />
      {[-190, -140, -90].map((yy) => (
        <circle key={yy} cx={0} cy={yy} r={5} fill={MUC} opacity={0.7} />
      ))}
      <rect x={42} y={-130} width={54} height={46} rx={5} fill="none" stroke={MUC} strokeWidth={3.5} />
      {/* cổ và đầu trống (không mặt) */}
      <path d="M -14 -334 V -316 M 14 -334 V -316" stroke={MUC} strokeWidth={5} />
      <circle cx={0} cy={-366} r={44} fill="#f1d9c0" stroke={MUC} strokeWidth={5} />
      <path d="M -42 -374 C -40 -414 40 -414 42 -374 C 26 -392 -26 -392 -42 -374 Z" fill="#4a3a2c" stroke={MUC} strokeWidth={4} strokeLinejoin="round" />
      {/* thẻ tên ghim trên ngực */}
      <g transform="translate(-6 -262) rotate(-3)">
        <rect x={-158} y={-38} width={316} height={78} rx={8} fill="#fffdf6" stroke={MUC} strokeWidth={4} />
        <path d="M -20 -38 V -62 M 20 -38 V -62" stroke={MUC} strokeWidth={3} />
        <ChuVietTay x={0} y={14} text={text} p={pThe} size={36} anchor="middle" seed={7} vien={null} />
      </g>
    </g>
  );
};

/* ================= bản đồ nước Úc vẽ mực (không người, không tô vùng) ================= */
/** Hình nước Úc đơn giản trong khung 0..100 */
const UC: [number, number][] = [
  [10, 36], [16, 30], [26, 28], [34, 24], [42, 14], [50, 20], [56, 14], [58, 28], [64, 34], [68, 22], [72, 8], [78, 20], [80, 38], [88, 50], [93, 62], [88, 78], [82, 88], [72, 94], [64, 88], [56, 84], [46, 86], [34, 90], [22, 86], [12, 76], [6, 62], [8, 48],
];
const duongUc = (x0: number, y0: number, kx: number, ky: number) => `${UC.map(([a, b], i) => `${i ? 'L' : 'M'} ${(x0 + a * kx).toFixed(1)} ${(y0 + b * ky).toFixed(1)}`).join(' ')} Z`;
/** Nội dung của tờ bản đồ (toạ độ cục bộ 820x640): nước Úc, đảo nhỏ phía nam, vòng đánh dấu nơi lấy mẫu; `p` tiến độ vẽ */
export const BanDoUc = ({p, t = 0}: {p: number; t?: number}) => {
  const d = duongUc(110, 96, 6.0, 4.5);
  const vong = tien(p, 0.85, 0.15);
  return (
    <g>
      <path d="M 40 66 H 780 M 40 590 H 780" stroke={MUC} strokeWidth={3} opacity={0.18} />
      {[160, 300, 440, 580, 720].map((x) => (
        <path key={x} d={`M ${x} 66 V 590`} stroke={MUC} strokeWidth={2} strokeDasharray="4 16" opacity={0.18} />
      ))}
      <path d={d} fill="#ecc88e" opacity={0.85 * smooth((p - 0.55) / 0.45)} />
      <NetMuc d={d} p={Math.min(1, p / 0.8)} w={6} />
      <ellipse cx={560} cy={540} rx={34} ry={16} fill="#ecc88e" stroke={MUC} strokeWidth={4} opacity={smooth((p - 0.6) / 0.3)} />
      {/* dấu tròn đánh dấu nơi lấy mẫu: một vòng rỗng, không phải dấu X */}
      <g opacity={vong}>
        <circle cx={420} cy={290} r={26 + 2 * Math.sin(t * 3)} fill="none" stroke={MUC} strokeWidth={5} strokeDasharray="10 8" />
        <circle cx={420} cy={290} r={7} fill={MUC} />
      </g>
    </g>
  );
};

/* ================= ống nghiệm (ống máu hổ phách, ống xét nghiệm, ống huyết tương) ================= */
/** Ống nghiệm đứng; (x, y) giữa đáy; `goc` nghiêng (độ, quanh đáy); `nuoc` màu dung dịch; `muc` mức 0..1; `co` có lá cờ nhỏ bên trong */
export const OngNghiem = ({x, y, s = 1, goc = 0, nuoc, muc = 0.7, co = false, t = 0, op = 1, id}: {x: number; y: number; s?: number; goc?: number; nuoc: string; muc?: number; co?: boolean; t?: number; op?: number; id: string}) => {
  if (op <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`} opacity={op}>
      <ellipse cx={6} cy={4} rx={52} ry={10} fill={MUC} opacity={0.16} />
      <clipPath id={id}>
        <path d="M -28 -190 V -30 Q -28 8 0 8 Q 28 8 28 -30 V -190 Z" />
      </clipPath>
      <path d="M -28 -190 V -30 Q -28 8 0 8 Q 28 8 28 -30 V -190 Z" fill="#f1f7f8" fillOpacity={0.9} />
      <g clipPath={`url(#${id})`}>
        <rect x={-30} y={8 - muc * 190} width={60} height={muc * 190 + 4} fill={nuoc} />
        <rect x={-30} y={8 - muc * 190} width={60} height={5} fill="#fff" opacity={0.35} />
        {co && <CoVang x={-4} y={-14} cao={Math.min(100, muc * 130)} t={t} />}
      </g>
      <path d="M -20 -150 V -50" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <path d="M -28 -190 V -30 Q -28 8 0 8 Q 28 8 28 -30 V -190" fill="none" stroke={MUC} strokeWidth={4.5} strokeLinejoin="round" />
      <rect x={-34} y={-202} width={68} height={16} rx={5} fill="#f1f7f8" stroke={MUC} strokeWidth={4.5} />
      {[-120, -92, -64].map((yy) => (
        <path key={yy} d={`M 14 ${yy} h 14`} stroke={MUC} strokeWidth={2.6} opacity={0.6} />
      ))}
    </g>
  );
};
export const MAU_AM_PHACH = '#e0a84a';
export const MAU_HUYET_TUONG = '#f0e2a6';

/* ================= phễu lọc trên giá ================= */
/** Giá đỡ có vòng kẹp và phễu có giấy lọc; (x, y) = tâm miệng phễu. `chay` 0..1: giấy lọc đang làm việc (đổi sang vàng nhạt) */
export const PheuLoc = ({x, y, chay = 0}: {x: number; y: number; chay?: number}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* giá */}
    <path d="M -180 380 H -80" stroke={MUC} strokeWidth={12} strokeLinecap="round" />
    <path d="M -130 380 V -40" stroke={MUC} strokeWidth={14} strokeLinecap="round" />
    <path d="M -130 380 V -40" stroke="#b8a888" strokeWidth={6} strokeLinecap="round" />
    <path d="M -130 40 H -60" stroke={MUC} strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={0} cy={50} rx={74} ry={12} fill="none" stroke={MUC} strokeWidth={8} />
    {/* phễu */}
    <path d="M -110 -80 H 110 L 24 70 V 150 H -24 V 70 Z" fill="#dbeef0" fillOpacity={0.75} stroke={MUC} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -86 -62 L -34 40 M 86 -62 L 34 40" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
    <path d="M -88 -66 L 0 60 L 88 -66" fill={chay > 0.02 ? '#f1e3b0' : '#fbf3e0'} fillOpacity={0.85} stroke={MUC} strokeWidth={3.5} strokeLinejoin="round" />
    <ellipse cx={0} cy={-80} rx={110} ry={14} fill="none" stroke={MUC} strokeWidth={5} />
  </g>
);

/* ================= lọ (huyết tương, vắc-xin) và bình ủ nấm men ================= */
/** Lọ thuỷ tinh có nắp; (x, y) giữa đáy; `muc` 0..1 mức dịch; `nuoc` màu; `nhan` nội dung nhãn dán (ReactNode vẽ quanh (0,-62)); `sang` 0..1 vầng sáng */
export const LoThuyTinh = ({x, y, s = 1, muc, nuoc, nhan, sang = 0, op = 1, nap = 1, id}: {x: number; y: number; s?: number; muc: number; nuoc: string; nhan?: ReactNode; sang?: number; op?: number; /** 0..1: nắp đã đậy (0 = nắp nhấc cao khỏi miệng lọ) */ nap?: number; id: string}) => {
  if (op <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      {sang > 0.01 && <circle cx={0} cy={-90} r={260 * (0.7 + 0.3 * sang)} fill="url(#bg-den)" opacity={0.95 * sang} />}
      <ellipse cx={6} cy={4} rx={86} ry={12} fill={MUC} opacity={0.16} />
      <clipPath id={id}>
        <rect x={-62} y={-176} width={124} height={176} rx={22} />
      </clipPath>
      <rect x={-62} y={-176} width={124} height={176} rx={22} fill="#f1f7f8" fillOpacity={0.9} />
      <g clipPath={`url(#${id})`}>
        <rect x={-64} y={-muc * 168 - 2} width={128} height={muc * 168 + 4} fill={nuoc} />
        <rect x={-64} y={-muc * 168 - 2} width={128} height={5} fill="#fff" opacity={0.4} />
      </g>
      <path d="M -44 -150 V -30" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} />
      <rect x={-62} y={-176} width={124} height={176} rx={22} fill="none" stroke={MUC} strokeWidth={5} />
      <g transform={`translate(0 ${-(1 - nap) * 150})`} opacity={nap}>
        <rect x={-46} y={-206} width={92} height={36} rx={8} fill="#9aa6ad" stroke={MUC} strokeWidth={5} />
        <path d="M -30 -196 H 30" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} />
      </g>
      <g transform="translate(0 -92)">
        <rect x={-50} y={-44} width={100} height={88} rx={6} fill="#fbf3e0" stroke={MUC} strokeWidth={3.2} />
        {nhan}
      </g>
    </g>
  );
};

/** Bình ủ nấm men (bình tam giác); (x, y) giữa đáy; bong bóng nổi lên từ giây `tBot`, tế bào nấm men hiện từ giây `tMen` */
export const BinhNam = ({x, y, t, tBot, tMen, s = 1, op = 1}: {x: number; y: number; t: number; tBot: number; tMen: number; s?: number; op?: number}) => {
  const bot = smooth((t - tBot) / 0.8);
  const men = smooth((t - tMen) / 0.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <ellipse cx={6} cy={6} rx={130} ry={14} fill={MUC} opacity={0.16} />
      <clipPath id="bn-clip">
        <path d="M -34 -230 H 34 V -130 L 118 -6 Q 130 20 98 20 H -98 Q -130 20 -118 -6 L -34 -130 Z" />
      </clipPath>
      <path d="M -34 -230 H 34 V -130 L 118 -6 Q 130 20 98 20 H -98 Q -130 20 -118 -6 L -34 -130 Z" fill="#f1f7f8" fillOpacity={0.9} />
      <g clipPath="url(#bn-clip)">
        <rect x={-130} y={-96} width={260} height={130} fill="#f3e8c2" />
        <rect x={-130} y={-96} width={260} height={5} fill="#fff" opacity={0.45} />
        {bot > 0.01 &&
          Array.from({length: 9}, (_, i) => {
            const a = (t * 0.5 + i / 9) % 1;
            return <circle key={i} cx={-66 + ((i * 37) % 11) * 12 + 6 * Math.sin(a * 6 + i)} cy={10 - a * 100} r={4 + (i % 3) * 2.2} fill="#fff" stroke={MUC} strokeWidth={2} opacity={bot * Math.sin(Math.PI * a) * 0.95} />;
          })}
        {men > 0.01 &&
          Array.from({length: 11}, (_, i) => {
            const cx = -78 + ((i * 53) % 13) * 12;
            const cy = -62 + ((i * 29) % 7) * 12 + 4 * Math.sin(t * 1.2 + i);
            return (
              <g key={i} transform={`translate(${cx} ${cy}) rotate(${(i * 47) % 90})`} opacity={men}>
                <ellipse rx={11} ry={8} fill="#e8d398" stroke={MUC} strokeWidth={2.4} />
                <circle cx={11} cy={-3} r={4.6} fill="#e8d398" stroke={MUC} strokeWidth={2.2} />
              </g>
            );
          })}
      </g>
      <path d="M -20 -200 V -140" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <path d="M -34 -230 V -130 L -118 -6 Q -130 20 -98 20 H 98 Q 130 20 118 -6 L 34 -130 V -230" fill="none" stroke={MUC} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-44} y={-244} width={88} height={16} rx={5} fill="#f1f7f8" stroke={MUC} strokeWidth={5} />
    </g>
  );
};

/* ================= hình virus vẽ mực (bản vẽ khoa học), rồi tô màu thành Virus ================= */
/** Virus vẽ mực: viền tròn và 12 gai vẽ dần theo p; `to` 0..1 tô màu (Virus của vat-gan.tsx hiện dần). Không mắt, không biểu cảm. */
export const VirusMuc = ({x, y, r, p, to = 0, soCo = 0, t = 0, goc = 0}: {x: number; y: number; r: number; p: number; to?: number; soCo?: number; t?: number; goc?: number}) => {
  const dai = r * 1.26;
  const gai = Array.from({length: 12}, (_, i) => (i * 30 * Math.PI) / 180);
  const dGai = gai.map((a) => `M ${(r * 0.82 * Math.cos(a)).toFixed(1)} ${(r * 0.82 * Math.sin(a)).toFixed(1)} L ${(dai * Math.cos(a)).toFixed(1)} ${(dai * Math.sin(a)).toFixed(1)}`).join(' ');
  const dVong = `M ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0`;
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${goc})`} opacity={1 - 0.6 * to}>
        <NetMuc d={dVong} p={Math.min(1, p / 0.5)} w={6} />
        <NetMuc d={dGai} p={Math.max(0, Math.min(1, (p - 0.4) / 0.6))} w={6} />
        {gai.map((a, i) => (
          <circle key={i} cx={dai * Math.cos(a)} cy={dai * Math.sin(a)} r={r * 0.13} fill="#fbf3e0" stroke={MUC} strokeWidth={4} opacity={smooth((p - 0.5 - i * 0.035) / 0.2)} />
        ))}
      </g>
      <Virus x={x} y={y} r={r} goc={goc} op={to} soCo={soCo} t={t} />
    </g>
  );
};

/** Vòng "lớp vỏ ngoài" sáng viền quanh virus: vàng nhạt, nhịp thở chậm; a 0..1 */
export const VongVo = ({x, y, r, a, t}: {x: number; y: number; r: number; a: number; t: number}) => {
  if (a <= 0.01) return null;
  const k = 1 + 0.02 * Math.sin(t * 3);
  return (
    <g transform={`translate(${x} ${y})`} opacity={a}>
      <circle r={r * 1.12 * k} fill="none" stroke="#fff3bd" strokeWidth={26} opacity={0.55} />
      <circle r={r * 1.04 * k} fill="none" stroke="#f2b33d" strokeWidth={7} strokeDasharray={`${r * 0.5} ${r * 0.22}`} strokeLinecap="round" />
    </g>
  );
};

export {CoVang, GiotTim, MAU_GAN};
