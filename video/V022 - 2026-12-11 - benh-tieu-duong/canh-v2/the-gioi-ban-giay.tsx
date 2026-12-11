/* THẾ GIỚI "BÀN GIẤY LỊCH SỬ" DÙNG LẠI ĐƯỢC (V022 bản đầy đủ): mọi thứ để dựng CẢNH MỚI trên bàn giấy (chương lịch sử, chương kết...) mà không sửa ban-giay-phan.tsx.
   Cả thế giới vẽ trong <svg width=1920 height=1080> theo máy quay (makeCamera ở src/dai/the-gioi); lớp thị sai: trời 0,15 (ánh đèn bàn) · xa 0,4 (đồ cuối bàn) · giữa 0,7 · chủ thể 1,0 · tiền cảnh 1,3 (bút, lọ mực, tờ lịch bay).
   Nguyên liệu (xem chú thích từng khối):
     - Mặt bàn: MAU_BAN, <BanGiayDefsTong />, <BanGiayNen cam />, DoDe/DO_XA/DO_GIUA, TroiBan, TienCanhBan.
     - Giấy và mực (src/dai/giay): ToGiay (tờ giấy nghiêng có bóng), LichXe/ToLichTrang (lịch xé), NetMuc/VongMuc/Khoanh (nét mực, vòng khoanh), ChuVietTay/NhanVietTay (chữ viết tay có đường dẫn),
       ButChi, DauTich, HinhMuc (hình vẽ mực tô dần), Lo (lọ nhỏ), AnhInBanting (ảnh in có ghi chú), ToPho (tờ giấy con phố, điểm nối).
     - Đồ đã duyệt của chương lịch sử (BienMacleod, BoLoc, LichTuong, GiuongBenh, Khay, LoTruot, BieuDo): hoạt hình theo mốc MO trong ban-giay-hang.ts, tức giây của BẢN THỬ (41,5 → 76,5); dùng lại nguyên cho s6-s8
       qua PhanBanGiay. Cảnh mới nên lắp từ ToGiay, HinhMuc, LichXe... chứ không gọi lại các đồ này (mốc cứng).
   Hình người bệnh: dáng hạt đậu không mặt; mọi hình minh hoạ kèm nhãn "Hình minh họa" (CHU.hinhMinhHoa). */
import {Layer, THI_SAI, inView, layerCam, type Cam, type Pt} from '../../src/dai/the-gioi';
import {TheGioiDefs} from '../../src/dai/the-gioi';
import {ButChi, GiayDefs, MAU_GIAY, NetMuc, VongMuc, dauVong, muot, ngauNhien, tien} from '../../src/dai/giay';
import {FONT} from '../../src/common/overlays';
import {GIAY_BAT_DAU, HOME} from './ban-giay-hang';
import {BanGiayDefs} from './ban-giay-vat';
import vanGiay from './ban-giay-van-giay.png';

export const MAU_BAN = '#e3cfa6';
export {HOME, GIAY_BAT_DAU};
export {ToGiay, LichXe, ToLichTrang, ChuVietTay, NhanVietTay, DauTich, TaiAnhTruoc, FONT_VIET, MAU_GIAY, NetMuc, VongMuc, ButChi, dauVong, muot, tien, ngauNhien, toLichBay, tiLeTrongKhung, nhanChongToiDa, cua, thoiGianViet, duongHuyet} from '../../src/dai/giay';
export {ANH_IN, BIEN_MACLEOD, BIEU_DO, BO_LOC, GIUONG, KHAY, LICH, LO_TRONG_O_KHAY, MO, NHAN, TO_PHO, TRONG_ANH} from './ban-giay-hang';
export {AnhInBanting, BanGiayDefs, BienMacleod, BieuDo, BoLoc, GiuongBenh, HinhMuc, Khay, LichTuong, Lo, LoTruot, ToPho} from './ban-giay-vat';

/** Định nghĩa dùng chung của mọi cảnh bàn giấy: gradient thế giới, mẫu vân giấy PNG, gradient bộ lọc và ánh đèn. Đặt đầu <svg>. */
export const BanGiayDefsTong = () => (
  <>
    <TheGioiDefs />
    <GiayDefs van={vanGiay} />
    <BanGiayDefs />
  </>
);

/** Nền bàn: mặt bàn phẳng MAU_BAN rồi ba lớp nền (trời, đồ lớp xa, đồ lớp giữa) theo máy quay. Lớp chủ thể (tờ giấy, ảnh, lịch...) do cảnh tự vẽ ngay sau. */
export const BanGiayNen = ({cam}: {cam: Cam}) => (
  <>
    <rect width={1920} height={1080} fill={MAU_BAN} />
    <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
      <TroiBan />
    </Layer>
    <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
      {DO_XA.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.xa, HOME, 100)).map((d, i) => (
        <DoDe key={i} d={d} muc={false} />
      ))}
    </Layer>
    <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
      {DO_GIUA.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.giua, HOME, 100)).map((d, i) => (
        <DoDe key={i} d={d} muc />
      ))}
    </Layer>
  </>
);

/* ---------- đồ trang trí trên bàn (các lớp xa, giữa) ---------- */
export type KieuDo = 'giay' | 'phongbi' | 'sach' | 'coc' | 'tay' | 'thuoc';
export type Do = {k: KieuDo; x: number; y: number; goc: number; s: number};
const KIEU: KieuDo[] = ['giay', 'phongbi', 'sach', 'coc', 'tay', 'thuoc', 'giay', 'sach'];
export const taoDo = (seed: number, x0: number, buoc: number, n: number, y0: number, y1: number, moiCot = 2): Do[] => {
  const r = ngauNhien(seed);
  const out: Do[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < moiCot; j++) out.push({k: KIEU[Math.floor(r() * KIEU.length)], x: x0 + i * buoc + r() * buoc * 0.45, y: y0 + ((j + r() * 0.8) / moiCot) * (y1 - y0), goc: (r() - 0.5) * 36, s: 0.8 + r() * 0.5});
  return out;
};
// toàn bộ nằm bên phải x ≥ 2300: ở khung đầu (máy quay tại HOME) chỉ thấy mặt bàn phẳng và tờ giấy con phố
/** Đồ trang trí lớp xa (thị sai 0,4); toàn bộ nằm bên phải x ≥ 2300 nên khung đầu (máy quay ở HOME) chỉ thấy mặt bàn trơn */
export const DO_XA = taoDo(11, 2300, 560, 6, -150, 1500);
/** Đồ trang trí lớp giữa (thị sai 0,7), có viền mực */
export const DO_GIUA = taoDo(23, 2300, 640, 10, -150, 1600);

export const VienDo = ({muc, w = 3.4}: {muc: boolean; w?: number}) => ({stroke: muc ? MAU_GIAY.muc : 'none', strokeWidth: muc ? w : 0, strokeLinejoin: 'round' as const});

/** Một đồ vật trang trí trên bàn (giấy, phong bì, sách, cốc, tẩy, thước); muc = true: có nét mực viền (lớp giữa), false: chỉ khối màu mờ (lớp xa) */
export const DoDe = ({d, muc}: {d: Do; muc: boolean}) => {
  const v = VienDo({muc});
  const tone = (a: string, b: string) => (muc ? a : b);
  const op = muc ? 0.6 : 0.55;
  return (
    <g transform={`translate(${d.x} ${d.y}) rotate(${d.goc}) scale(${d.s})`} opacity={op}>
      {d.k === 'giay' && (
        <g>
          <rect x={-130} y={-96 + 10} width={260} height={192} fill={MAU_GIAY.muc} opacity={0.14} />
          <rect x={-130} y={-96} width={260} height={192} fill={tone('#f6ecd3', '#d4bd8c')} {...v} />
          {muc && [-50, -14, 22, 58].map((yy) => <line key={yy} x1={-104} y1={yy} x2={104} y2={yy} stroke={MAU_GIAY.muc} strokeWidth={2.4} opacity={0.22} />)}
        </g>
      )}
      {d.k === 'phongbi' && (
        <g>
          <rect x={-150} y={-90 + 10} width={300} height={180} fill={MAU_GIAY.muc} opacity={0.14} />
          <rect x={-150} y={-90} width={300} height={180} fill={tone('#efe0bb', '#d0b985')} {...v} />
          {muc && <path d="M -150 -90 L 0 14 L 150 -90 M -150 90 L -30 -2 M 150 90 L 30 -2" fill="none" stroke={MAU_GIAY.muc} strokeWidth={3} opacity={0.7} />}
        </g>
      )}
      {d.k === 'sach' && (
        <g>
          <rect x={-170} y={-116 + 10} width={340} height={232} rx={8} fill={MAU_GIAY.muc} opacity={0.14} />
          <rect x={-170} y={-116} width={340} height={232} rx={8} fill={tone('#a98b64', '#c3a874')} {...v} />
          <rect x={-170} y={-116} width={34} height={232} rx={6} fill={tone('#8d7050', '#b99d6a')} {...v} />
          {muc && <rect x={-90} y={-60} width={190} height={70} rx={6} fill="#f1e4c4" stroke={MAU_GIAY.muc} strokeWidth={3} />}
        </g>
      )}
      {d.k === 'coc' && (
        <g fill="none">
          <circle r={96} stroke={tone('#b79a6b', '#c9ae7a')} strokeWidth={14} opacity={0.8} />
          <circle r={70} stroke={tone('#c4a876', '#d2b985')} strokeWidth={5} opacity={0.7} />
        </g>
      )}
      {d.k === 'tay' && (
        <g>
          <rect x={-70} y={-28} width={140} height={56} rx={6} fill={tone('#e9a9a0', '#d9b39a')} {...v} />
          <rect x={-70} y={-28} width={52} height={56} rx={6} fill={tone('#6c8aa6', '#bba577')} {...v} />
        </g>
      )}
      {d.k === 'thuoc' && (
        <g>
          <rect x={-260} y={-30} width={520} height={60} fill={tone('#e8d6a8', '#d3bd8d')} {...v} />
          {muc && Array.from({length: 26}, (_, i) => <line key={i} x1={-246 + i * 19} y1={-30} x2={-246 + i * 19} y2={i % 5 === 0 ? -8 : -17} stroke={MAU_GIAY.muc} strokeWidth={2} />)}
        </g>
      )}
    </g>
  );
};

/** Lớp "trời" của bàn (thị sai 0,15): hai quầng ánh đèn bàn */
export const TroiBan = () => (
  <>
    <circle cx={3100} cy={260} r={900} fill="url(#bg-den-ban)" opacity={0.55} />
    <circle cx={2950} cy={1000} r={700} fill="url(#bg-den-ban)" opacity={0.4} />
  </>
);

/* ---------- tiền cảnh: bút, lọ mực lướt qua mép trên màn hình (lớp 1,3) ---------- */
const wrap = (v: number, m: number) => ((v % m) + m) % m;
export const TienCanhBan = ({t, cam, tu = GIAY_BAT_DAU}: {t: number; cam: Cam; /** giây hiện dần (mặc định GIAY_BAT_DAU + 0,5) */ tu?: number}) => {
  const c = layerCam(cam, THI_SAI.tien, HOME);
  const hien = muot(t, tu + 0.5, 0.9);
  if (hien <= 0) return null;
  const x = (bx: number) => wrap(bx - c.x * 1.0, 4200) - 700;
  return (
    <g opacity={hien}>
      {/* lọ mực (đáy tròn, cổ ngắn) mép trên */}
      <g transform={`translate(${x(1500)} ${-62 + (cam.y - 540) * -0.08})`}>
        <ellipse cx={8} cy={92} rx={92} ry={14} fill={MAU_GIAY.muc} opacity={0.14} />
        <rect x={-78} y={-10} width={156} height={104} rx={26} fill="#2d3f54" stroke={MAU_GIAY.muc} strokeWidth={5} />
        <rect x={-30} y={-42} width={60} height={34} rx={6} fill="#cfd6dc" stroke={MAU_GIAY.muc} strokeWidth={5} />
        <rect x={-62} y={24} width={124} height={42} rx={6} fill="#f1e4c4" stroke={MAU_GIAY.muc} strokeWidth={3} />
      </g>
      {/* bút máy */}
      <g transform={`translate(${x(3100)} ${30 + (cam.y - 540) * -0.06}) rotate(-24)`}>
        <ellipse cx={30} cy={26} rx={190} ry={9} fill={MAU_GIAY.muc} opacity={0.14} />
        <path d="M -120 -15 H 140 L 190 0 L 140 15 H -120 Z" fill="#2d3f54" stroke={MAU_GIAY.muc} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 190 0 L 250 0" stroke={MAU_GIAY.muc} strokeWidth={5} strokeLinecap="round" />
        <rect x={-60} y={-15} width={22} height={30} fill="#c9b27a" stroke={MAU_GIAY.muc} strokeWidth={4} />
      </g>
    </g>
  );
};

/* ---------- khoanh bằng bút chì đỏ ---------- */
/** Vòng khoanh bằng bút chì đỏ vẽ dần từ giây `tu` (dur giây), tuỳ chọn biến mất lúc `ra`; (cx, cy) tâm, rx/ry bán kính, seed đổi dáng vòng */
export const Khoanh = ({t, cx, cy, rx, ry, seed, tu, dur = 0.85, ra}: {t: number; cx: number; cy: number; rx: number; ry: number; seed: number; tu: number; dur?: number; ra?: number}) => {
  const p = tien(t, tu, dur);
  if (p <= 0) return null;
  const op = ra === undefined ? 1 : 1 - muot(t, ra, 0.2);
  if (op <= 0) return null;
  const tip = dauVong(cx, cy, rx, ry, seed, p);
  const but = p < 1 ? 1 : 1 - muot(t, tu + dur + 0.15, 0.35);
  return (
    <g opacity={op}>
      <VongMuc cx={cx} cy={cy} rx={rx} ry={ry} seed={seed} p={p} />
      {but > 0 && <ButChi x={tip.x} y={tip.y} goc={-38} s={0.9} op={but} />}
    </g>
  );
};

/** Ruy băng chương kiểu bàn giấy (dải đỏ giấy, góc trên trái, trượt vào rồi ra): hiện từ giây `tu` tới `den` (khoảng 2,5 s) */
export const RuyBangGiay = ({t, tu, den, text}: {t: number; tu: number; den: number; text: string}) => {
  if (t < tu || t > den) return null;
  const vao = muot(t, tu, 0.45);
  const ra = muot(t, den - 0.45, 0.45);
  const dx = -620 * (1 - vao) - 620 * ra;
  return (
    <div style={{position: 'absolute', left: dx, top: 72, padding: '16px 70px 16px 42px', background: MAU_GIAY.son, color: MAU_GIAY.kem, fontFamily: FONT, fontWeight: 800, fontSize: 44, letterSpacing: 0.5, clipPath: 'polygon(0 0, 100% 0, calc(100% - 30px) 50%, 100% 100%, 0 100%)', boxShadow: '0 10px 0 rgba(59,42,30,0.18)'}}>
      {text}
    </div>
  );
};

