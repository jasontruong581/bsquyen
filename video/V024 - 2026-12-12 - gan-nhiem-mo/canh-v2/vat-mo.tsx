/* BỘ VẬT "KHO MỠ" DÙNG CHUNG của V024 "Gan nhiễm mỡ" (SVG thuần, không 3D). Bốn khe chỉ ĐỌC từ đây; thiếu vật thì báo người dựng khung.
   Cùng quy ước vat-gan.tsx của V023: component nhận toạ độ/kích thước (px thế giới, độ phóng 1) và đặt trong <svg> hoặc <g>; chuyển động tính từ giây `t` hoặc từ props, không giữ trạng thái.
   Nét viền navy: vật chính 5 px, vật vừa 4 px, chi tiết 2,5-3,5 px. KHÔNG đỏ báo động (viêm = cam đất nhạt), KHÔNG vật nào có mắt hay nét mặt (hạt mỡ, sợi sẹo chỉ chuyển động).
   Tái dùng bằng import từ vat-gan.tsx của V023 (NhaGan, LaGan, MAU_GAN, HatDau*, Gach, TuongGach); không sửa tệp V023.
   Màu mỡ vàng bơ nhạt #F3DC97 viền nâu mật #B98F3A KHÔNG BAO GIỜ chung khung với đèn vàng cam đất của c7-3 (vàng da).

   Danh mục (kèm props chính; mọi `op` 0..1 là độ mờ):
     HatMo        {x, y, r=10, op=1}                                    hạt mỡ tròn pastel, không mắt, không bóng nhờn
     KhoMo        {x, y, w=70, muc=0.65, dac=0, tran=0, t=0, op=1}      bồn kính chứa hạt mỡ; (x, y) giữa đáy; muc 0..1 mực mỡ; dac 0..1 đục dần (mức 3, 4); tran 0..1 hạt trào lên trên miệng; cao = 1,25 w
     NhaMo        {x, y, w=220, t, muc=1, kho='phai', khoMuc?, op=1, co=1, nhin?}   NhaGan + kho mỡ bên hông + quầng cam, hơi ấm cam + chân tường gạch xám, theo `muc` 1..4 LIÊN TỤC (1 mỡ, 2 viêm, 3 xơ hoá, 4 xơ gan); (x, y) giữa đáy của nhà, kho lệch ~0,92 w
     SoiSeo       {x1, y1, x2, y2, hien=1, t=0, op=1, chung=0.12}        sợi chỉ xám mảnh chằng như dây phơi giữa hai điểm; hien 0..1 = độ dài đã chằng; chung = độ võng
     LaGanMo      {x, y, w=300, t=0, mo=0.6, muc=1, op=1}                lá gan (LaGan của V023) có hạt mỡ; muc 1..4: viêm nhạt ở mức 2, nhạt sắc và chấm sần phẳng ở mức 4
     ThanhBonMuc  {x, y, w=800, sang=0, t=0, op=1, nhan?, moc?, nguoc=0}  biển gỗ treo 4 ô; sang 0..4 = số ô đã sáng (lẻ = đang sáng dần); nhan = 4 chữ (thiếu thì chỉ số 1-4); moc = cột mốc nhỏ dưới biển (vị trí 0..4); nguoc 0..1 = mũi tên cong ngược từ ô 2 về ô 1
     HopHoSo      {x, y, w=320, h=190, mo=0, nhan=[], viem=0, op=1}      hộp hồ sơ nhãn dán chồng; mo 0..1 mở nắp (hai ngăn mẫu mô, ngăn phải có quầng cam theo `viem`); nhan = NhanDan[] dán lần lượt, nhãn sau đè nhãn trước và mép nhãn cũ vẫn lộ
                  NhanDan {chu, hien=1 (0..1 dán xuống), bong=0 (0..1 nhàu và bong ra), mau?, ox?, oy?, goc?}
     ChongHoSo    {x, y, w=260, so=4, op=1}                               chồng hồ sơ trống tên cao dần (so thực: nhãn cuối đang đặt)
   Bộ biểu tượng chuyển hoá, kính hiển vi, áo gile: bieu-tuong-gan-mo.tsx. Mẫu xem một lượt: composition V024-mau-vat (mau-vat-mo.tsx). */
import {FONT} from '../../src/common/overlays';
import {MAU_TG, smooth, tron} from '../../src/dai/the-gioi';
import {LaGan, MAU_GAN, NhaGan} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/vat-gan';
import {MAU_MO, bam, clamp01, noiSuyMuc} from './vat-mo-chung';

export {MAU_MO, bam, noiSuyMuc};

const N = MAU_TG.navy;

/* ============================ Hạt mỡ ============================ */
export const HatMo = ({x, y, r = 10, op = 1, mau = MAU_MO.mo}: {x: number; y: number; r?: number; op?: number; mau?: string}) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill={mau} stroke={MAU_MO.moVien} strokeWidth={Math.max(2, r * 0.22)} />
    <path d={`M ${x - r * 0.55} ${y - r * 0.1} A ${r * 0.58} ${r * 0.58} 0 0 1 ${x - r * 0.1} ${y - r * 0.55}`} fill="none" stroke="#fff" strokeWidth={Math.max(1.6, r * 0.2)} strokeLinecap="round" opacity={0.6} />
  </g>
);

/* ============================ Kho mỡ (bồn kính) ============================ */
export const KhoMo = ({x, y, w = 70, muc = 0.65, dac = 0, tran = 0, t = 0, op = 1}: {x: number; y: number; w?: number; muc?: number; dac?: number; tran?: number; t?: number; op?: number}) => {
  const h = w * 1.25;
  const rx = w * 0.18;
  const pad = 5;
  const trong = h - 2 * pad; // cao phần chứa
  const m = clamp01(muc);
  const day = -pad; // mặt đáy trong
  const mat = day - trong * m; // mặt mỡ
  const r = w * 0.1;
  const song = Math.sin(t * 1.4 + x * 0.01) * 1.6;
  const mauMo = tron(MAU_MO.mo, MAU_MO.moDuc, dac);
  // mỡ đổ đầy từ đáy tới mặt; góc dưới bo theo bồn
  const rr = rx - 3;
  const xl = -w / 2 + pad;
  const xr = w / 2 - pad;
  const mo =
    m > 0.01
      ? `M ${xl} ${mat + song} Q ${(xl + xr) / 2} ${mat - song * 1.5} ${xr} ${mat + song} V ${day - rr} Q ${xr} ${day} ${xr - rr} ${day} H ${xl + rr} Q ${xl} ${day} ${xl} ${day - rr} Z`
      : '';
  // hạt trong mỡ: lưới 3 cột so le, bỏ vài ô theo hash cho tự nhiên, trôi chậm
  const hat: {x: number; y: number; k: number}[] = [];
  const buoc = r * 2.35;
  const nHang = Math.max(0, Math.floor((trong * m - r * 1.2) / buoc) + 1);
  for (let j = 0; j < nHang; j++) {
    for (let i = 0; i < 3; i++) {
      if (bam(i + 3, j + 7) < 0.22) continue;
      const hx = (i - 1) * (w * 0.27) + (j % 2 ? w * 0.07 : -w * 0.05) + Math.sin(t * 0.6 + i * 1.7 + j) * w * 0.035;
      const hy = day - r * 1.3 - j * buoc + Math.cos(t * 0.5 + i * 2.1 + j * 1.3) * w * 0.03;
      if (hy - r < mat + 2) continue;
      hat.push({x: hx, y: hy, k: i * 7 + j});
    }
  }
  const op_hat = 1 - 0.55 * clamp01(dac);
  const trao = clamp01(tran);
  const vach = [0.25, 0.5, 0.75];
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={rx} fill={MAU_MO.kinh} fillOpacity={0.85} stroke={N} strokeWidth={4} />
      {mo && <path d={mo} fill={mauMo} opacity={0.9} />}
      {hat.map((p) => (
        <HatMo key={p.k} x={p.x} y={p.y} r={r} op={op_hat} mau={tron(MAU_MO.mo, MAU_MO.moDuc, dac)} />
      ))}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={rx} fill="none" stroke={N} strokeWidth={4} />
      <path d={`M ${-w / 2 + 11} ${-h + 16} V ${-h * 0.62}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      {vach.map((v) => (
        <path key={v} d={`M ${w / 2 + 2} ${day - trong * v} h ${v === 0.5 ? 11 : 7}`} stroke={N} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      {/* hạt trào lên trên miệng bồn */}
      {trao > 0.02 &&
        [-0.2, 0.06, 0.24].map((u, i) => (
          <HatMo key={i} x={u * w} y={-h - r * (0.2 + i * 0.35) * trao - 2 + Math.sin(t * 1.1 + i * 2) * 1.5} r={r * (0.92 - i * 0.1)} op={smooth(clamp01(trao * 1.6 - i * 0.25))} />
        ))}
    </g>
  );
};

/* ============================ Nhà mỡ (nhà gan + kho + trạng thái theo mức) ============================ */
/** Nhà tế bào gan theo mức 1..4: kho đầy/trào/đục/nhỏ, quầng cam nhạt + hơi ấm (mức 2), nhà "mệt" và cửa sổ lung linh yếu dần, chân tường gạch xám (mức 3 vài viên, mức 4 phủ nhiều).
 *  Sợi chỉ xám giữa các nhà (mức 3, 4) vẽ riêng bằng SoiSeo. `kho`: 'phai' | 'trai' | 'khong'. `khoMuc` ghi đè mực kho (0..1). */
export const NhaMo = ({x, y, w = 220, t, muc = 1, kho = 'phai', khoMuc, op = 1, co = 1, nhin}: {x: number; y: number; w?: number; t: number; muc?: number; kho?: 'phai' | 'trai' | 'khong'; khoMuc?: number; op?: number; co?: number; nhin?: {x: number; y: number}}) => {
  const viem = noiSuyMuc(muc, [0, 1, 0.35, 0]);
  const ton = noiSuyMuc(muc, [0, 0.6, 0.8, 0.6]);
  const sang = noiSuyMuc(muc, [1, 0.85, 0.7, 0.45]);
  const xam = noiSuyMuc(muc, [0, 0, 0.18, 0.85]);
  const nhat = noiSuyMuc(muc, [0, 0, 0.15, 0.4]); // nhà nhạt màu dần ở mức 3, 4 (giảm sắc, không đen)
  const mucKho = khoMuc ?? noiSuyMuc(muc, [0.65, 0.95, 0.55, 0.3]);
  const dac = noiSuyMuc(muc, [0, 0.1, 0.55, 0.85]);
  const tran = noiSuyMuc(muc, [0, 1, 0, 0]);
  const dx = kho === 'trai' ? -0.92 * w : 0.92 * w;
  const hT = 0.7 * w;
  const apex = -1.15 * w;
  return (
    <g opacity={op}>
      {viem > 0.02 && (
        <g transform={`translate(${x} ${y})`}>
          {[0.95, 0.78, 0.6].map((k, i) => (
            <ellipse key={i} cx={0} cy={-0.6 * w} rx={k * w} ry={k * 0.82 * w} fill={MAU_MO.quang} opacity={0.075 * viem} />
          ))}
          {[-0.2, 0.05, 0.28].map((u, i) => {
            const ph = t * 1.1 + i * 2.1;
            const a = 0.35 * viem * (0.55 + 0.45 * Math.sin(ph));
            const x0 = u * w;
            return <path key={i} d={`M ${x0} ${apex - 0.04 * w} q ${-0.05 * w} ${-0.1 * w} 0 ${-0.18 * w} t 0 ${-0.18 * w}`} fill="none" stroke={MAU_MO.quang} strokeWidth={5} strokeLinecap="round" opacity={a} transform={`translate(${Math.sin(ph) * 3} ${-((t * 14 + i * 9) % 18)})`} />;
          })}
        </g>
      )}
      <g style={{filter: `saturate(${1 - nhat})`}}>
        <NhaGan x={x} y={y} w={w} t={t} sang1={sang} sang2={sang} ton={ton} xam={xam} nhin={nhin} co={co} />
      </g>
      {kho !== 'khong' && <KhoMo x={x + dx} y={y} w={0.34 * w} muc={mucKho} dac={dac} tran={tran} t={t} />}
    </g>
  );
};

/* ============================ Sợi sẹo (sợi chỉ xám mảnh) ============================ */
export const SoiSeo = ({x1, y1, x2, y2, hien = 1, t = 0, op = 1, chung = 0.12}: {x1: number; y1: number; x2: number; y2: number; hien?: number; t?: number; op?: number; chung?: number}) => {
  const h = clamp01(hien);
  if (h <= 0.001) return null;
  const dai = Math.hypot(x2 - x1, y2 - y1);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + chung * dai + Math.sin(t * 1.3 + x1 * 0.01) * 3;
  const d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  const q = (u: number) => ({x: (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x2, y: (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y2});
  return (
    <g opacity={op}>
      <path d={d} fill="none" stroke={N} strokeWidth={5.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${h} 2`} opacity={0.45} />
      <path d={d} fill="none" stroke={MAU_MO.seo} strokeWidth={3.2} strokeLinecap="round" pathLength={1} strokeDasharray={`${h} 2`} />
      {[0.3, 0.65].map((u) => h > u + 0.04 && <circle key={u} cx={q(u).x} cy={q(u).y} r={4.5} fill={MAU_MO.seo} stroke={MAU_MO.seoVien} strokeWidth={2.5} />)}
    </g>
  );
};

/* ============================ Lá gan có hạt mỡ ============================ */
export const LaGanMo = ({x, y, w = 300, t = 0, mo = 0.6, muc = 1, op = 1}: {x: number; y: number; w?: number; t?: number; mo?: number; muc?: number; op?: number}) => {
  const sat = noiSuyMuc(muc, [0, 0.05, 0.35, 0.6]);
  const viem = noiSuyMuc(muc, [0, 0.7, 0.3, 0]);
  const n = Math.round(clamp01(mo) * 16 * noiSuyMuc(muc, [1, 1, 0.7, 0.2]));
  const san = Math.round(26 * clamp01(muc - 3));
  const th = 1 + 0.015 * Math.sin(t * 1.6);
  const cx = 0.05 * w;
  return (
    <g opacity={op}>
      <g style={{filter: `saturate(${1 - sat}) brightness(${1 + 0.05 * sat})`}}>
        <LaGan x={x} y={y} w={w} t={t} viem={viem} />
      </g>
      <g transform={`translate(${x} ${y}) scale(${th})`}>
        {Array.from({length: n}, (_, i) => {
          const rr = Math.sqrt((i + 0.5) / Math.max(1, n));
          const th2 = i * 2.39996;
          return <HatMo key={i} x={cx + 0.3 * w * rr * Math.cos(th2) + Math.sin(t * 0.7 + i) * 2.5} y={0.18 * w * rr * Math.sin(th2) + Math.cos(t * 0.6 + i * 1.3) * 2.5} r={0.026 * w} />;
        })}
        {Array.from({length: san}, (_, i) => {
          const a = bam(i, 3) * 6.283;
          const rr = Math.sqrt(bam(i, 9));
          return <circle key={i} cx={cx + 0.33 * w * rr * Math.cos(a)} cy={0.19 * w * rr * Math.sin(a)} r={0.011 * w} fill={MAU_MO.be} stroke={MAU_MO.seoVien} strokeWidth={1.5} opacity={0.8} />;
        })}
      </g>
    </g>
  );
};

/* ============================ Thanh bốn mức (biển gỗ 4 ô) ============================ */
const MAU_O_SANG = ['#F3DC97', '#F2C48B', '#D9D2C2', '#C4B9A6'];
export const ThanhBonMuc = ({x, y, w = 800, sang = 0, t = 0, op = 1, nhan, moc, nguoc = 0}: {x: number; y: number; w?: number; sang?: number; t?: number; op?: number; nhan?: string[]; moc?: number; nguoc?: number}) => {
  const h = 112;
  const ow = w / 4;
  const ng = clamp01(nguoc);
  const c = (i: number) => x - w / 2 + (i + 0.5) * ow;
  const yTren = y - h / 2 - 22;
  const mui = `M ${c(1)} ${yTren} Q ${(c(0) + c(1)) / 2} ${yTren - 78} ${c(0)} ${yTren}`;
  return (
    <g opacity={op}>
      {[-0.4, 0.4].map((u) => (
        <path key={u} d={`M ${x + u * w} ${y - h / 2} V ${y - h / 2 - 70}`} stroke={N} strokeWidth={4} strokeLinecap="round" />
      ))}
      <rect x={x - w / 2 - 8} y={y - h / 2 - 8} width={w + 16} height={h + 16} rx={16} fill={MAU_MO.goDam} stroke={N} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => {
        const u = smooth(clamp01(sang - i));
        return (
          <g key={i}>
            <rect x={x - w / 2 + i * ow + 4} y={y - h / 2 + 2} width={ow - 8} height={h - 4} rx={10} fill={tron('#E6D3B1', MAU_O_SANG[i], u)} stroke={N} strokeWidth={3.5} />
            <text x={c(i)} y={y + (nhan ? 12 : 16)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={nhan ? Math.min(34, ow / (Math.max(...nhan.map((s) => s.length)) * 0.6 + 1.6)) : 50} fill={N} opacity={0.55 + 0.45 * u}>
              {nhan ? nhan[i] : String(i + 1)}
            </text>
          </g>
        );
      })}
      {moc !== undefined && (
        <g transform={`translate(${x - w / 2 + (moc + 0.5) * ow} ${y + h / 2 + 12})`}>
          <path d="M 0 0 L 13 20 H -13 Z" fill="#fff" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
        </g>
      )}
      {ng > 0.01 && (
        <g>
          <path d={mui} fill="none" stroke={N} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${ng} 2`} opacity={0.5} />
          <path d={mui} fill="none" stroke="#5FB5AA" strokeWidth={5.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${ng} 2`} />
          {ng > 0.92 && <path d={`M ${c(0) + 20} ${yTren - 17} L ${c(0)} ${yTren} L ${c(0) + 24} ${yTren + 8}`} fill="none" stroke="#5FB5AA" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      )}
    </g>
  );
};

/* ============================ Hộp hồ sơ nhãn dán chồng ============================ */
export type NhanDan = {chu: string; hien?: number; bong?: number; mau?: string; ox?: number; oy?: number; goc?: number};
const GOC_NHAN = [-2.5, 2, -1.5, 3];
const OX_NHAN = [0, 6, -5, 4];
const OY_NHAN = [0, 4, -3, 5];

export const HopHoSo = ({x, y, w = 320, h = 190, mo = 0, nhan = [], viem = 0, op = 1}: {x: number; y: number; w?: number; h?: number; mo?: number; nhan?: NhanDan[]; viem?: number; op?: number}) => {
  const m = smooth(clamp01(mo));
  const sau = 34; // chiều sâu mặt trên
  const lw0 = 0.68 * w;
  const lh = 0.36 * h;
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      {/* nắp mở: tấm bản lề ở mép sau */}
      {m > 0.02 && <path d={`M ${-w / 2 + 24} ${-h - sau} L ${w / 2 - 24} ${-h - sau} L ${w / 2 - 14} ${-h - sau - 78 * m} L ${-w / 2 + 14} ${-h - sau - 78 * m} Z`} fill={MAU_MO.go} stroke={N} strokeWidth={4} strokeLinejoin="round" />}
      {/* mặt trên: đóng = gỗ sáng, mở = lòng hộp hai ngăn */}
      <path d={`M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w / 2 - 24} ${-h - sau} L ${-w / 2 + 24} ${-h - sau} Z`} fill={m > 0.5 ? '#8F6E40' : '#E6CDA0'} stroke={N} strokeWidth={4} strokeLinejoin="round" />
      {m > 0.5 && (
        <g opacity={smooth(clamp01((m - 0.5) * 2))}>
          <path d={`M 0 ${-h} L 0 ${-h - sau}`} stroke={N} strokeWidth={3.5} />
          <ellipse cx={-w * 0.22} cy={-h - sau * 0.5} rx={w * 0.11} ry={sau * 0.3} fill="#F0D6CF" stroke="#C98C80" strokeWidth={2.5} />
          <HatMo x={-w * 0.22} y={-h - sau * 0.5} r={5} />
          <ellipse cx={w * 0.22} cy={-h - sau * 0.5} rx={w * 0.13} ry={sau * 0.34} fill={MAU_MO.quang} opacity={0.35 * clamp01(0.25 + viem)} />
          <ellipse cx={w * 0.22} cy={-h - sau * 0.5} rx={w * 0.11} ry={sau * 0.3} fill="#F0D6CF" stroke="#C98C80" strokeWidth={2.5} />
          <HatMo x={w * 0.2} y={-h - sau * 0.5} r={5} />
          <HatMo x={w * 0.25} y={-h - sau * 0.45} r={4} />
        </g>
      )}
      {/* thân hộp */}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={MAU_MO.go} stroke={N} strokeWidth={5} />
      <rect x={-w * 0.12} y={-h + 14} width={w * 0.24} height={14} rx={7} fill={MAU_MO.goDam} stroke={N} strokeWidth={3} />
      <path d={`M ${-w / 2 + 14} ${-14} H ${w / 2 - 14}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.3} />
      {/* nhãn dán: nhãn sau đè nhãn trước; nhãn trước nhỉnh hơn nên mép lộ */}
      {nhan.map((n, i) => {
        const hien = smooth(clamp01(n.hien ?? 1));
        const bong = smooth(clamp01(n.bong ?? 0));
        const a = hien * (1 - bong);
        if (a <= 0.01) return null;
        const lw = lw0 - i * 0.03 * w;
        const goc = n.goc ?? GOC_NHAN[i % 4];
        const ox = n.ox ?? OX_NHAN[i % 4];
        const oy = n.oy ?? OY_NHAN[i % 4];
        const fs = Math.max(14, Math.min(34, (lw - 20) / Math.max(4, n.chu.length * 0.6)));
        return (
          <g key={i} opacity={a} transform={`translate(${ox + bong * lw * 0.28} ${-0.46 * h + oy - (1 - hien) * 36 - bong * 26}) rotate(${goc + bong * 22}) scale(${1 + 0.14 * (1 - hien)} ${1 - 0.3 * bong})`}>
            <rect x={-lw / 2} y={-lh / 2} width={lw} height={lh} rx={6} fill={n.mau ?? MAU_MO.giay} stroke="#8A7A5A" strokeWidth={2.5} />
            <text x={0} y={fs * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={N}>
              {n.chu}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ============================ Chồng hồ sơ trống tên ============================ */
export const ChongHoSo = ({x, y, w = 260, so = 4, op = 1}: {x: number; y: number; w?: number; so?: number; op?: number}) => {
  const n = Math.ceil(Math.max(0, so));
  const dh = 26;
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      {Array.from({length: n}, (_, i) => {
        const k = smooth(clamp01(so - i));
        const dx = [0, 5, -4, 3, -2][i % 5];
        return (
          <g key={i} opacity={k} transform={`translate(${dx} ${-i * dh - (1 - k) * 30})`}>
            <rect x={-w / 2} y={-dh} width={w} height={dh - 2} rx={5} fill={i % 2 ? '#F1E3C2' : '#E6D3A8'} stroke={N} strokeWidth={3} />
            <path d={`M ${-w / 2 + 8 + (i % 3) * 44} ${-dh} v -8 h 40 v 8`} fill={i % 2 ? '#F1E3C2' : '#E6D3A8'} stroke={N} strokeWidth={3} strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
};

export {MAU_GAN};
