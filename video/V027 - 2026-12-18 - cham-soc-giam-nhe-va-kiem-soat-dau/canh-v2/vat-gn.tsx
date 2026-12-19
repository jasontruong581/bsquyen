/* Vật vẽ riêng của V027 "Chăm sóc giảm nhẹ và kiểm soát đau": hai bàn tay nắm nhau, thang ba bậc, thước điểm đau 0-10, đồng hồ, sổ theo dõi,
   nhiệt kế, cột sống, ngôi nhà hospice, dải "điều trị / chăm sóc giảm nhẹ" song song, lưới người (tỉ lệ được nhận), mặt trăng, bong bóng lời.
   Biểu tượng chung (điện thoại 115, chú ý, bác sĩ, viên thuốc, trái tim, tờ lịch, địa cầu, ngôi nhà...) lấy lại từ vat-hp.tsx (V025) và vat-dtt.tsx (V026).
   Không vẽ khuôn mặt đau đớn, không máu me; chữ hiển thị luôn truyền từ chu-*.ts (kiem-nguon.test.mjs quét số). Toạ độ trên khung 1920x1080. */
import {FONT} from '../../src/common/overlays';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CAM, DO, KEM, NAVY, XANH_LA} from './ve-chung';

export {BacSi, ChuY, DienThoai, DiaCau, DongHoCat, ToLich, TraiTim, VienNen, VienThuoc} from '../../V025 - 2026-12-17 - hp-va-ung-thu-da-day/canh-v2/vat-hp';
export {BungDau, ChaiThuoc, GhimViTri, NgoiNha, NguoiNgu, PinYeu} from '../../V026 - 2026-12-17 - ung-thu-dai-truc-trang/canh-v2/vat-dtt';

const NET = {stroke: NAVY, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const DA = '#f2c9a0';
export const DA_TOI = '#d9a578';
export const XANH_NHAT = '#8fb3d9';
export const XAM = '#c7d3df';

/* ---------- bàn tay ---------- */
/** Một bàn tay nhìn nghiêng (ngón khép), mu tay hướng lên; gốc ở cổ tay (0,0), ngón chỉ về +x */
const BanTay = ({mau = DA, ao = XANH_NHAT}: {mau?: string; ao?: string}) => (
  <g>
    <rect x={-200} y={-46} width={150} height={92} rx={20} fill={ao} {...NET} />
    <path d="M -60 -40 C -20 -52, 40 -56, 90 -46 C 130 -40, 150 -24, 150 -6 C 150 10, 132 16, 110 14 L 60 12 C 70 22, 72 40, 56 48 C 30 58, -20 52, -60 40 Z" fill={mau} {...NET} />
    <path d="M 40 -24 C 70 -26, 100 -24, 124 -18 M 46 -6 C 76 -6, 104 -4, 128 0" fill="none" stroke={DA_TOI} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Hai bàn tay tiến lại rồi nắm lấy nhau. p: 0 xa nhau → 1 nắm; chat: 0..1 nắm chặt hơn (hai tay khép sát, có vòng sáng) */
export const HaiBanTay = ({s = 1, p = 1, chat = 0, t = 0}: {s?: number; p?: number; chat?: number; t?: number}) => {
  const d = 260 * (1 - smooth(clamp01(p))) - 18 * chat;
  return (
    <g transform={`scale(${s})`}>
      {chat > 0 && <circle r={190 + 6 * Math.sin(t * 2)} fill="#ffe2b8" opacity={0.55 * chat} />}
      <g transform={`translate(${-120 - d} 10)`}>
        <BanTay mau={DA} ao="#8fb3d9" />
      </g>
      <g transform={`translate(${120 + d} -10) scale(-1 1)`}>
        <BanTay mau="#e8b88c" ao="#e9a07a" />
      </g>
      {p > 0.95 && (
        <path d="M -40 -30 C -10 -60, 30 -60, 50 -30 C 30 -10, -20 -6, -40 -30 Z" fill="#e8b88c" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" opacity={smooth(clamp01((p - 0.95) / 0.05))} />
      )}
    </g>
  );
};

/* ---------- thang ba bậc ---------- */
/**
 * Thang ba bậc (bậc thấp bên trái). Mỗi bậc có độ hiện riêng `buoc[i]` và nhãn hai dòng (chữ từ chu-*.ts).
 * Gốc (0,0) ở chân trái thang; rộng 3*w, cao 3*h. `noi` là chỉ số bậc được nhấn (viền cam), -1: không.
 */
export const ThangBa = ({w = 360, h = 130, buoc, nhan, phu, noi = -1}: {w?: number; h?: number; buoc: number[]; nhan: string[]; phu?: string[]; noi?: number}) => {
  const mau = ['#cfe6c7', '#f7dfa8', '#f6c0ad'];
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const op = buoc[i];
        if (op <= 0) return null;
        const x = i * w;
        const cao = (i + 1) * h;
        return (
          <g key={i} opacity={op} transform={`translate(0 ${30 * (1 - op)})`}>
            <rect x={x} y={-cao} width={w} height={cao} rx={14} fill={mau[i]} stroke={i === noi ? CAM : NAVY} strokeWidth={i === noi ? 12 : 7} />
            <text x={x + w / 2} y={-cao + 62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={NAVY}>
              {nhan[i]}
            </text>
            {phu && (
              <text x={x + w / 2} y={-cao + 106} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#4a5b6e">
                {phu[i]}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ---------- thước điểm đau ---------- */
/** Thước 0-10 nằm ngang (gốc ở giữa thước), dải màu xanh → vàng → đỏ, kim chỉ ở `diem` (0..10). `dau`/`cuoi`: chữ hai đầu (từ chu-*.ts) */
export const ThuocDiem = ({w = 1100, diem, dau, cuoi, kim = 1}: {w?: number; diem: number; dau: string; cuoi: string; kim?: number}) => {
  const x = -w / 2 + (w * Math.max(0, Math.min(10, diem))) / 10;
  return (
    <g>
      <defs>
        <linearGradient id="thuoc-diem" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#8cc66a" />
          <stop offset="50%" stopColor="#f4c44e" />
          <stop offset="100%" stopColor="#e0614f" />
        </linearGradient>
      </defs>
      <rect x={-w / 2} y={-34} width={w} height={68} rx={34} fill="url(#thuoc-diem)" {...NET} />
      {Array.from({length: 11}, (_, i) => (
        <path key={i} d={`M ${-w / 2 + (w * i) / 10} 40 v 18`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
      ))}
      <text x={-w / 2} y={112} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill={NAVY}>
        {dau}
      </text>
      <text x={w / 2} y={112} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill={NAVY}>
        {cuoi}
      </text>
      {kim > 0 && (
        <g transform={`translate(${x} -40)`} opacity={kim}>
          <path d="M -30 -60 H 30 L 0 -6 Z" fill={NAVY} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

/* ---------- đồng hồ ---------- */
/** Mặt đồng hồ; `gio` 0..12 (kim giờ), kim phút quay theo phần lẻ */
export const DongHo = ({s = 1, gio = 8}: {s?: number; gio?: number}) => {
  const aG = (gio / 12) * Math.PI * 2;
  const aP = (gio % 1) * Math.PI * 2;
  return (
    <g transform={`scale(${s})`}>
      <circle r={120} fill="#fff" {...NET} strokeWidth={10} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M ${96 * Math.sin(a)} ${-96 * Math.cos(a)} L ${108 * Math.sin(a)} ${-108 * Math.cos(a)}`} stroke={NAVY} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" />;
      })}
      <path d={`M 0 0 L ${56 * Math.sin(aG)} ${-56 * Math.cos(aG)}`} stroke={NAVY} strokeWidth={12} strokeLinecap="round" />
      <path d={`M 0 0 L ${84 * Math.sin(aP)} ${-84 * Math.cos(aP)}`} stroke={CAM} strokeWidth={7} strokeLinecap="round" />
      <circle r={10} fill={NAVY} />
    </g>
  );
};

/* ---------- sổ theo dõi ---------- */
/** Cuốn sổ gáy lò xo, mở; `dong` là các dòng chữ (từ chu-*.ts) với độ hiện riêng */
export const SoTay = ({dong}: {dong: {text: string; op: number}[]}) => (
  <g>
    <rect x={-330} y={-250} width={660} height={500} rx={24} fill="#fffdf6" {...NET} />
    <rect x={-330} y={-250} width={70} height={500} rx={20} fill="#f3b4a8" {...NET} />
    {Array.from({length: 7}, (_, i) => (
      <circle key={i} cx={-295} cy={-210 + i * 70} r={10} fill={KEM} stroke={NAVY} strokeWidth={5} />
    ))}
    {Array.from({length: 6}, (_, i) => (
      <path key={i} d={`M -230 ${-150 + i * 76} H 300`} stroke="#d8e4ef" strokeWidth={4} />
    ))}
    {dong.map((d, i) =>
      d.op > 0 ? (
        <g key={i} opacity={d.op} transform={`translate(${-14 * (1 - d.op)} 0)`}>
          <circle cx={-205} cy={-168 + i * 76} r={9} fill={CAM} />
          <text x={-180} y={-156 + i * 76} fontFamily={FONT} fontWeight={800} fontSize={40} fill={NAVY}>
            {d.text}
          </text>
        </g>
      ) : null,
    )}
  </g>
);

/* ---------- nhiệt kế ---------- */
/** Nhiệt kế đứng; `muc` 0..1 mức thuỷ ngân */
export const NhietKe = ({s = 1, muc = 0.5}: {s?: number; muc?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-30} y={-200} width={60} height={260} rx={30} fill="#fff" {...NET} />
    <circle cy={100} r={56} fill={DO} {...NET} />
    <rect x={-14} y={-180 + 230 * (1 - muc)} width={28} height={230 * muc + 40} rx={14} fill={DO} />
    {Array.from({length: 6}, (_, i) => (
      <path key={i} d={`M 30 ${-170 + i * 40} h 22`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
    ))}
  </g>
);

/* ---------- cột sống ---------- */
/** Cột sống nhìn nghiêng: chuỗi đốt sống cong nhẹ; `nhan` 0..1 làm nổi một đoạn ở thắt lưng (vòng cam, không đỏ máu) */
export const CotSong = ({s = 1, nhan = 0, t = 0}: {s?: number; nhan?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    {Array.from({length: 12}, (_, i) => {
      const y = -280 + i * 50;
      const x = 26 * Math.sin((i / 11) * Math.PI * 1.4 - 0.4);
      return <rect key={i} x={x - 46} y={y} width={92} height={38} rx={14} fill={i >= 7 && i <= 8 && nhan > 0 ? '#f6c0ad' : '#f4ead8'} {...NET} />;
    })}
    {nhan > 0 && <ellipse cx={10} cy={115} rx={110 + 6 * Math.sin(t * 3)} ry={70} fill="none" stroke={CAM} strokeWidth={9} opacity={nhan} strokeDasharray="22 14" />}
  </g>
);

/* ---------- ngôi nhà hospice ---------- */
/** Toà nhà thấp nhiều cửa sổ, có vườn; không biển hiệu chữ (tên viết bằng thẻ ở ngoài) */
export const NhaHospice = ({s = 1, sang = 1}: {s?: number; sang?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-300} y={-120} width={600} height={220} rx={10} fill="#e9d7bd" {...NET} />
    <path d="M -330 -116 L 0 -230 L 330 -116 Z" fill="#b5654a" {...NET} />
    {[-220, -110, 110, 220].map((x) => (
      <g key={x}>
        <rect x={x - 36} y={-80} width={72} height={70} rx={8} fill={`rgba(255, 214, 130, ${0.35 + 0.65 * sang})`} stroke={NAVY} strokeWidth={6} />
        <path d={`M ${x} -80 V -10 M ${x - 36} -45 H ${x + 36}`} stroke={NAVY} strokeWidth={4} />
      </g>
    ))}
    <rect x={-46} y={-10} width={92} height={110} rx={10} fill="#8a5a3c" {...NET} />
    <circle cx={30} cy={50} r={6} fill="#f4c44e" />
    {[-380, -340, 350, 390].map((x, i) => (
      <g key={x} transform={`translate(${x} 70)`}>
        <rect x={-6} y={0} width={12} height={34} fill="#7a5a3a" />
        <circle cy={-20} r={i % 2 ? 34 : 42} fill={i % 2 ? '#8cc66a' : '#6aa84f'} stroke="#3d6b2b" strokeWidth={5} />
      </g>
    ))}
    <path d="M -420 104 H 420" stroke="#6aa84f" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/* ---------- hai dải song song ---------- */
/**
 * Hai dải theo thời gian bắt đầu từ mốc chẩn đoán (x0): dải trên `dieuTri`, dải dưới `csgn`.
 * `pTren`, `pDuoi` 0..1: độ dài đã kéo; `batDauDuoi` 0..1: vị trí bắt đầu của dải dưới (0 = cùng lúc chẩn đoán, gần 1 = chỉ ở đoạn cuối).
 */
export const HaiDai = ({x0 = 300, x1 = 1640, y = 520, pTren, pDuoi, batDauDuoi = 0, dieuTri, csgn, mocChanDoan, opMoc = 1}: {x0?: number; x1?: number; y?: number; pTren: number; pDuoi: number; batDauDuoi?: number; dieuTri: string; csgn: string; mocChanDoan: string; opMoc?: number}) => {
  const W = x1 - x0;
  const xd = x0 + W * batDauDuoi;
  const wTren = W * pTren;
  const wDuoi = (x1 - xd) * pDuoi;
  return (
    <g>
      <g opacity={opMoc}>
        <path d={`M ${x0} ${y - 150} V ${y + 170}`} stroke={NAVY} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
        <circle cx={x0} cy={y - 150} r={14} fill={CAM} />
        <text x={x0} y={y - 180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={NAVY}>
          {mocChanDoan}
        </text>
      </g>
      {wTren > 4 && (
        <g>
          <rect x={x0} y={y - 110} width={wTren} height={96} rx={48} fill="#c7dcee" stroke={NAVY} strokeWidth={6} />
          <text x={x0 + 40} y={y - 48} fontFamily={FONT} fontWeight={800} fontSize={40} fill={NAVY} opacity={clamp01((wTren - 300) / 200)}>
            {dieuTri}
          </text>
        </g>
      )}
      {wDuoi > 4 && (
        <g>
          <rect x={xd} y={y + 20} width={wDuoi} height={96} rx={48} fill="#fbd9a8" stroke={CAM} strokeWidth={6} />
          <text x={xd + 40} y={y + 82} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#8a4a12" opacity={clamp01((wDuoi - 300) / 200)}>
            {csgn}
          </text>
        </g>
      )}
    </g>
  );
};

/* ---------- lưới người ---------- */
/** Lưới `hang` x `cot` hình người nhỏ; `sang` người đầu tiên (đếm từ trái trên) tô cam với độ `op` */
export const LuoiNguoi = ({cot = 10, hang = 5, buoc = 70, sang = 0, op = 1, vao = 1}: {cot?: number; hang?: number; buoc?: number; sang?: number; op?: number; vao?: number}) => (
  <g>
    {Array.from({length: cot * hang}, (_, i) => {
      const x = (i % cot) * buoc;
      const y = Math.floor(i / cot) * (buoc * 1.25);
      const on = i < sang;
      const v = clamp01(vao * (cot * hang) - i * 0.5);
      if (v <= 0) return null;
      return (
        <g key={i} transform={`translate(${x} ${y})`} opacity={v}>
          <circle cy={-30} r={14} fill={on ? CAM : XAM} opacity={on ? 0.35 + 0.65 * op : 1} />
          <path d="M -22 18 C -22 -12, 22 -12, 22 18 Z" fill={on ? CAM : XAM} opacity={on ? 0.35 + 0.65 * op : 1} />
        </g>
      );
    })}
  </g>
);

/* ---------- bong bóng lời ---------- */
/** Bong bóng lời bo tròn có đuôi; tâm (0,0); `duoi`: hướng đuôi ('trai' | 'phai' | 'duoi') */
export const BongBong = ({w, h, duoi = 'duoi', nen = '#fff'}: {w: number; h: number; duoi?: 'trai' | 'phai' | 'duoi'; nen?: string}) => {
  const tail =
    duoi === 'duoi' ? `M -30 ${h / 2 - 4} L -60 ${h / 2 + 60} L 30 ${h / 2 - 4} Z` : duoi === 'trai' ? `M ${-w / 2 + 40} ${h / 2 - 4} L ${-w / 2 - 20} ${h / 2 + 50} L ${-w / 2 + 110} ${h / 2 - 4} Z` : `M ${w / 2 - 40} ${h / 2 - 4} L ${w / 2 + 20} ${h / 2 + 50} L ${w / 2 - 110} ${h / 2 - 4} Z`;
  return (
    <g>
      <path d={tail} fill={nen} {...NET} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(60, h / 2)} fill={nen} {...NET} />
      <path d={tail} fill={nen} stroke="none" transform="translate(0 -8)" />
    </g>
  );
};

/* ---------- mặt trăng đêm ---------- */
export const TrangDem = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 40 -110 A 120 120 0 1 0 110 60 A 96 96 0 1 1 40 -110 Z" fill="#f7e3a6" stroke="#c9a24a" strokeWidth={6} />
    {[
      [-170, -60],
      [150, -120],
      [190, 40],
    ].map(([x, y], i) => (
      <path key={i} d={`M ${x} ${y - 16} L ${x + 5} ${y - 5} L ${x + 16} ${y} L ${x + 5} ${y + 5} L ${x} ${y + 16} L ${x - 5} ${y + 5} L ${x - 16} ${y} L ${x - 5} ${y - 5} Z`} fill="#f7e3a6" opacity={0.6 + 0.4 * Math.sin(t * 2 + i * 2)} />
    ))}
  </g>
);

/* ---------- mũi tên lên (bệnh tiến triển, liều tăng) ---------- */
export const CotTang = ({s = 1, p = 1, mau = CAM}: {s?: number; p?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <rect x={-40} y={120 - 240 * p} width={80} height={240 * p} rx={14} fill={mau} opacity={0.85} {...NET} />
    {p > 0.9 && <path d="M -60 -110 L 0 -170 L 60 -110 Z" fill={mau} {...NET} />}
  </g>
);

export const MAU_VAT_GN = {xanhLa: XANH_LA, kem: KEM};
