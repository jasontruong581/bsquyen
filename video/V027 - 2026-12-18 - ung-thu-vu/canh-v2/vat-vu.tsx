/* Vật vẽ riêng của V027 "Ung thư vú": sơ đồ vú nhìn nghiêng (thuỳ, tiểu thuỳ, ống dẫn sữa, mô mỡ, hạch bạch huyết, khối u, nốt vôi hoá),
   sơ đồ thân trước kiểu tranh giáo dục (đường đi tay khi tự khám, hạch nách và trên xương đòn), ô phóng to vùng da và núm vú,
   gương với ba tư thế, máy chụp nhũ ảnh, đầu dò siêu âm, dao mổ, kim sinh thiết, ruy băng hồng, giày thể thao, mẹ bế con.
   Biểu tượng chung lấy lại từ vat-hp.tsx (V024), vat-dtt.tsx (V025) và vat-gn.tsx (V026).
   Hình kiểu sơ đồ y khoa: nét đơn, không ảnh thật, không chi tiết gợi cảm; không vẽ khuôn mặt đau đớn, không máu me.
   Chữ hiển thị luôn truyền từ chu-*.ts (kiem-nguon.test.mjs quét số). Toạ độ trên khung 1920x1080. */
import {FONT} from '../../src/common/overlays';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CAM, DO, KEM, NAVY, XANH_LA} from './ve-chung';

export {BacSi, ChuY, DiaCau, KinhLup, ThuocLa, ToLich, TraiTim} from '../../V024 - 2026-12-17 - hp-va-ung-thu-da-day/canh-v2/vat-hp';
export {CanSucKhoe, ChuoiADN, LyBia, NgoiNha, ThuocTuoi} from '../../V025 - 2026-12-17 - ung-thu-dai-truc-trang/canh-v2/vat-dtt';
export {BongBong, DongHo, LuoiNguoi, NhietKe} from '../../V026 - 2026-12-18 - cham-soc-giam-nhe-va-kiem-soat-dau/canh-v2/vat-gn';

const NET = {stroke: NAVY, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const DA = '#f4d2b4';
export const DA_TOI = '#dca983';
export const MO = '#fbe3b0';
export const HONG_U = '#d9756a';
export const XANH_HACH = '#7fb58a';
export const XANH_NHAT = '#8fb3d9';

/* ---------- sơ đồ vú nhìn nghiêng ---------- */
/** Đường bao vú nhìn nghiêng: thành ngực ở trái, núm vú ở (238, 0) */
const BAO = 'M -240 -280 C -60 -300, 170 -160, 226 -22 C 236 -8, 236 8, 226 22 C 170 160, -50 300, -240 290 Z';
/** Năm thuỳ: mỗi thuỳ một chùm tiểu thuỳ (tâm) và ống dẫn tới núm vú */
const THUY: [number, number][] = [
  [-110, -200],
  [-60, -100],
  [-120, 10],
  [-60, 110],
  [-100, 200],
];
const ongDuong = ([x, y]: [number, number]) => `M ${x + 24} ${y} C ${x + 120} ${y * 0.7}, ${150} ${y * 0.18}, 222 0`;
const chum = ([x, y]: [number, number]) => [
  [x, y],
  [x - 26, y - 22],
  [x - 30, y + 18],
  [x + 2, y + 30],
  [x + 4, y - 32],
];
/** Hạch bạch huyết: lên phía nách (trên trái) */
const HACH: [number, number][] = [
  [-210, -340],
  [-160, -395],
  [-96, -432],
  [-250, -400],
];

/**
 * Sơ đồ vú nhìn nghiêng, tâm (0,0) giữa vú, rộng ~560, cao ~760 (kể cả hạch nách ở trên).
 * p: vẽ đường bao (0..1) · thuy: hiện tiểu thuỳ · ong: hiện ống dẫn · mo: tô mô mỡ · hach: hiện hạch và mạch bạch huyết
 * nhanThuy/nhanOng: nhấn (viền cam) · u: khối u 0..1 (lớn dần) tại (uX, uY) · voiHoa: nốt vôi hoá nhỏ (0..1) · sua: giọt sữa chạy theo ống (0..1 pha)
 */
export const VuNghieng = ({s = 1, p = 1, thuy = 1, ong = 1, mo = 1, hach = 0, nhanThuy = 0, nhanOng = 0, u = 0, uX = -40, uY = -70, voiHoa = 0, sua = -1, t = 0}: {
  s?: number; p?: number; thuy?: number; ong?: number; mo?: number; hach?: number; nhanThuy?: number; nhanOng?: number; u?: number; uX?: number; uY?: number; voiHoa?: number; sua?: number; t?: number;
}) => {
  const L = 1900;
  return (
    <g transform={`scale(${s})`}>
      {/* thành ngực: xương sườn */}
      {[-230, -130, -30, 70, 170, 260].map((y, i) => (
        <path key={i} d={`M -330 ${y} C -300 ${y - 20}, -270 ${y - 20}, -250 ${y - 6}`} fill="none" stroke="#d8c7b0" strokeWidth={16} strokeLinecap="round" opacity={p} />
      ))}
      <path d="M -262 -330 V 340" stroke="#c9b294" strokeWidth={8} strokeLinecap="round" opacity={p} />
      <path d={BAO} fill={MO} opacity={0.95 * mo} />
      {/* mạch bạch huyết và hạch */}
      {hach > 0 && (
        <g opacity={hach}>
          <path d="M -150 -200 C -170 -260, -190 -300, -210 -340 M -100 -230 C -120 -320, -140 -360, -160 -395 M -60 -250 C -70 -330, -84 -400, -96 -432" fill="none" stroke={XANH_HACH} strokeWidth={5} strokeDasharray="10 10" />
          {HACH.map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={22} ry={15} fill="#cfe8d2" stroke={XANH_HACH} strokeWidth={6} transform={`rotate(-30 ${x} ${y})`} />
          ))}
        </g>
      )}
      {/* ống dẫn sữa */}
      {THUY.map((c, i) => (
        <path key={`o${i}`} d={ongDuong(c)} fill="none" stroke={nhanOng > 0 ? CAM : '#e59a86'} strokeWidth={10 + 4 * nhanOng} strokeLinecap="round" opacity={ong} />
      ))}
      {nhanOng > 0 && THUY.map((c, i) => <path key={`og${i}`} d={ongDuong(c)} fill="none" stroke="#ffd39a" strokeWidth={26} strokeLinecap="round" opacity={0.45 * nhanOng} />)}
      {/* tiểu thuỳ */}
      {THUY.map((c, i) => (
        <g key={`t${i}`} opacity={thuy}>
          {nhanThuy > 0 && <circle cx={c[0] - 12} cy={c[1]} r={62} fill="#ffd39a" opacity={0.5 * nhanThuy} />}
          {chum(c).map(([x, y], j) => (
            <circle key={j} cx={x} cy={y} r={17} fill="#f6b8a8" stroke={nhanThuy > 0 ? CAM : '#d98a78'} strokeWidth={5} />
          ))}
        </g>
      ))}
      {/* giọt sữa chạy theo ống */}
      {sua >= 0 &&
        THUY.map((c, i) => {
          const q = (sua + i * 0.17) % 1;
          const [x0, y0] = [c[0] + 24, c[1]];
          const x = x0 + (222 - x0) * q;
          const y = y0 + (0 - y0) * smooth(q);
          return <circle key={`s${i}`} cx={x} cy={y} r={7} fill="#ffffff" stroke="#e59a86" strokeWidth={3} />;
        })}
      {/* nốt vôi hoá */}
      {voiHoa > 0 && [[-30, 40], [-12, 58], [6, 46], [-20, 72], [-2, 30]].map(([x, y], i) => <circle key={`v${i}`} cx={x} cy={y} r={5.5} fill="#ffffff" stroke={NAVY} strokeWidth={2.5} opacity={voiHoa} />)}
      {/* khối u */}
      {u > 0 && (
        <g transform={`translate(${uX} ${uY}) scale(${0.3 + 0.7 * u}) rotate(${4 * Math.sin(t * 0.8)})`}>
          <path d="M -40 -6 C -42 -34, -10 -46, 14 -38 C 40 -32, 48 -6, 40 16 C 34 40, 4 46, -18 38 C -40 30, -38 14, -40 -6 Z" fill={HONG_U} stroke="#a8473d" strokeWidth={6} strokeLinejoin="round" />
          <circle cx={-10} cy={-8} r={6} fill="#a8473d" opacity={0.5} />
          <circle cx={14} cy={10} r={5} fill="#a8473d" opacity={0.5} />
        </g>
      )}
      {/* đường bao vẽ dần */}
      <path d={BAO} fill="none" {...NET} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
      <path d="M 226 -22 C 248 -18, 252 18, 226 22" fill="#e8a894" stroke={NAVY} strokeWidth={6} opacity={p} />
    </g>
  );
};

/* ---------- sơ đồ thân trước (tranh giáo dục) ---------- */
/** Vòng tròn đồng tâm từ ngoài vào núm vú (đường đi tay khi tự khám) cho vú phải của người (bên trái khung) */
const VONG_KHAM = (cx: number, cy: number) =>
  [128, 98, 68, 38].map((r, i) => `M ${cx + r} ${cy} A ${r} ${r * 0.92} 0 1 1 ${cx + r - 0.1} ${cy - 1}`).join(' ');

/**
 * Thân trước kiểu sơ đồ y khoa, tâm (0,0) giữa ngực, rộng ~760, cao ~700. Hai vú là hai vòng tròn nét, núm vú chấm nhỏ.
 * vong: tiến độ đường đi tay (0..1) trên vú trái khung · ngon: hiện ba ngón tay ở đầu đường đi · vungNach: tô vùng mô vú kéo lên nách
 * hach: hạch nách và trên xương đòn (0..1) · lech: một bên vú to hơn (0..1) · khoi: chấm khối ở vú phải khung (0..1)
 */
export const ThanTruoc = ({s = 1, vong = 0, ngon = 0, vungNach = 0, hach = 0, lech = 0, khoi = 0, phamVi = 0}: {s?: number; vong?: number; ngon?: number; vungNach?: number; hach?: number; lech?: number; khoi?: number; phamVi?: number}) => {
  const L = 2600;
  const rP = 132 * (1 + 0.14 * lech);
  // vị trí ngón tay trên đường xoắn: đi trên vòng thứ floor(vong*4)
  const q = clamp01(vong) * 4;
  const vongI = Math.min(3, Math.floor(q));
  const r = [128, 98, 68, 38][vongI];
  const goc = (q - vongI) * Math.PI * 2;
  const fx = -180 + r * Math.cos(goc);
  const fy = 60 - r * 0.92 * Math.sin(goc);
  return (
    <g transform={`scale(${s})`}>
      {/* thân */}
      <path d="M -330 -300 C -250 -330, -120 -330, -80 -350 L 80 -350 C 120 -330, 250 -330, 330 -300 C 380 -200, 370 -60, 340 90 C 320 220, 300 330, 290 380 L -290 380 C -300 330, -320 220, -340 90 C -370 -60, -380 -200, -330 -300 Z" fill={DA} {...NET} />
      <path d="M -80 -350 C -60 -300, 60 -300, 80 -350" fill="none" stroke={DA_TOI} strokeWidth={6} />
      {/* xương đòn */}
      <path d="M -300 -270 C -220 -250, -120 -250, -40 -268 M 300 -270 C 220 -250, 120 -250, 40 -268" fill="none" stroke={DA_TOI} strokeWidth={6} strokeLinecap="round" />
      {/* phạm vi tự khám: từ xương đòn tới nếp dưới vú, từ giữa ngực sang nách */}
      {phamVi > 0 && <path d="M -20 -250 C -150 -260, -290 -250, -350 -150 C -360 -30, -340 120, -300 240 C -200 280, -80 270, -20 230 Z" fill="#ffd39a" stroke={CAM} strokeWidth={6} strokeDasharray="14 12" opacity={0.55 * phamVi} />}
      {vungNach > 0 && <path d="M -300 -60 C -330 -140, -330 -200, -290 -230 C -250 -210, -230 -150, -240 -80 Z" fill="#ffd39a" stroke={CAM} strokeWidth={6} opacity={0.75 * vungNach} />}
      {/* hai vú */}
      <ellipse cx={-180} cy={60} rx={rP} ry={rP * 0.92} fill="#f7dcc4" {...NET} />
      <ellipse cx={180} cy={60} rx={132} ry={122} fill="#f7dcc4" {...NET} />
      <circle cx={-180} cy={60} r={15} fill="#e8a894" stroke={NAVY} strokeWidth={5} />
      <circle cx={180} cy={60} r={15} fill="#e8a894" stroke={NAVY} strokeWidth={5} />
      {khoi > 0 && <circle cx={235} cy={15} r={18} fill={HONG_U} stroke="#a8473d" strokeWidth={5} opacity={khoi} />}
      {/* hạch nách và trên xương đòn */}
      {hach > 0 && (
        <g opacity={hach}>
          {[
            [-330, -150],
            [-305, -110],
            [330, -150],
            [305, -110],
            [-200, -300],
            [200, -300],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={18} ry={13} fill="#cfe8d2" stroke={XANH_HACH} strokeWidth={5} />
          ))}
        </g>
      )}
      {/* đường đi tay */}
      {vong > 0 && <path d={VONG_KHAM(-180, 60)} fill="none" stroke={CAM} strokeWidth={6} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - clamp01(vong))} opacity={0.85} />}
      {ngon > 0 && (
        <g transform={`translate(${fx} ${fy})`} opacity={ngon}>
          {[-26, 0, 26].map((dx, i) => (
            <ellipse key={i} cx={dx} cy={i === 1 ? -6 : 0} rx={14} ry={22} fill="#e8b88c" stroke={NAVY} strokeWidth={5} />
          ))}
        </g>
      )}
    </g>
  );
};

/* ---------- ô phóng to ---------- */
/** Ô tròn phóng to một vùng da: thuong · lom (chỗ lõm như bị kéo) · vocam (sần như vỏ cam) · do (đỏ). Tâm (0,0), bán kính r. */
export const OPhongDa = ({r = 170, kieu}: {r?: number; kieu: 'thuong' | 'lom' | 'vocam' | 'do'}) => {
  const id = `odpd-${kieu}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={kieu === 'do' ? '#f0a596' : DA} />
        {kieu === 'do' && <circle r={r * 0.7} fill="#e98877" opacity={0.6} />}
        {kieu === 'lom' && (
          <g>
            <path d={`M ${-r} -10 C -60 -20, -30 10, 0 30 C 30 10, 60 -20, ${r} -10`} fill="none" stroke={DA_TOI} strokeWidth={8} strokeLinecap="round" />
            <ellipse cx={0} cy={30} rx={34} ry={20} fill={DA_TOI} opacity={0.75} />
            <path d="M -70 -60 C -30 -10, -10 10, 0 26 M 70 -60 C 30 -10, 10 10, 0 26" fill="none" stroke={DA_TOI} strokeWidth={5} opacity={0.6} />
          </g>
        )}
        {kieu === 'vocam' &&
          Array.from({length: 60}, (_, i) => {
            const x = ((i * 53) % (2 * r)) - r + 12;
            const y = ((i * 97) % (2 * r)) - r + 12;
            return <circle key={i} cx={x} cy={y} r={6} fill={DA_TOI} opacity={0.8} />;
          })}
      </g>
      <circle r={r} fill="none" stroke={NAVY} strokeWidth={8} />
    </g>
  );
};

/** Ô tròn phóng to núm vú: thuong · tut (tụt vào) · vay (đóng vảy, trợt) · dich (có giọt dịch). Tâm (0,0). */
export const OPhongNum = ({r = 170, kieu, giot = 1}: {r?: number; kieu: 'thuong' | 'tut' | 'vay' | 'dich'; giot?: number}) => {
  const id = `opn-${kieu}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={DA} />
        <circle r={78} fill="#e8b39c" />
        {kieu === 'tut' ? (
          <g>
            <ellipse rx={30} ry={12} fill="#b9786a" />
            <path d="M -30 0 C -14 12, 14 12, 30 0" fill="none" stroke={NAVY} strokeWidth={5} />
          </g>
        ) : (
          <circle r={30} fill="#d9917e" stroke="#b9786a" strokeWidth={5} />
        )}
        {kieu === 'vay' &&
          [
            [-20, -16],
            [12, -22],
            [22, 8],
            [-6, 18],
            [40, -40],
          ].map(([x, y], i) => <path key={i} d={`M ${x - 12} ${y} L ${x} ${y - 9} L ${x + 12} ${y + 2} L ${x} ${y + 8} Z`} fill="#c9a27e" stroke="#9b7650" strokeWidth={3} />)}
        {kieu === 'dich' && <path d={`M 0 34 C 10 ${50 + 30 * giot}, 18 ${66 + 40 * giot}, 0 ${78 + 46 * giot} C -18 ${66 + 40 * giot}, -10 ${50 + 30 * giot}, 0 34 Z`} fill="#c9655a" stroke="#8f3c33" strokeWidth={4} opacity={giot} />}
      </g>
      <circle r={r} fill="none" stroke={NAVY} strokeWidth={8} />
    </g>
  );
};

/* ---------- gương ---------- */
/** Gương đứng với người (bóng) ở một trong ba tư thế tay. Tâm (0,0), cao ~520. */
export const Guong = ({s = 1, tuThe}: {s?: number; tuThe: 'xuoi' | 'hong' | 'gio'}) => {
  const tay =
    tuThe === 'xuoi'
      ? 'M -62 -40 C -80 20, -84 80, -80 140 M 62 -40 C 80 20, 84 80, 80 140'
      : tuThe === 'hong'
        ? 'M -62 -40 C -120 0, -110 60, -60 80 M 62 -40 C 120 0, 110 60, 60 80'
        : 'M -60 -50 C -90 -110, -80 -170, -40 -210 M 60 -50 C 90 -110, 80 -170, 40 -210';
  return (
    <g transform={`scale(${s})`}>
      <ellipse rx={190} ry={260} fill="#e4f0fa" stroke="#b08a5a" strokeWidth={16} />
      <ellipse rx={170} ry={240} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.6} />
      <path d="M -150 -150 L -60 -230 M -150 -90 L -30 -200" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      <g transform="translate(0 20)">
        <path d={tay} fill="none" stroke={DA_TOI} strokeWidth={26} strokeLinecap="round" />
        <path d="M -66 -50 C -80 40, -70 140, -60 200 L 60 200 C 70 140, 80 40, 66 -50 C 40 -66, -40 -66, -66 -50 Z" fill={DA} stroke={NAVY} strokeWidth={6} />
        <circle cy={-110} r={44} fill={DA} stroke={NAVY} strokeWidth={6} />
        <path d="M -44 -116 C -40 -170, 40 -170, 44 -116 C 20 -136, -20 -136, -44 -116 Z" fill="#5b3a29" />
        <path d="M -40 10 A 22 20 0 0 0 -4 10 M 4 10 A 22 20 0 0 0 40 10" fill="none" stroke={DA_TOI} strokeWidth={5} />
      </g>
      <path d="M -60 250 L -90 330 M 60 250 L 90 330" stroke="#b08a5a" strokeWidth={14} strokeLinecap="round" />
    </g>
  );
};

/* ---------- máy móc, dụng cụ ---------- */
/** Máy chụp nhũ ảnh: cột máy, đầu phát tia, hai bản ép. ep: 0 mở → 1 ép nhẹ. Gốc (0,0) ở giữa hai bản ép. */
export const MayNhuAnh = ({s = 1, ep = 0, tia = 0}: {s?: number; ep?: number; tia?: number}) => {
  const d = 70 - 36 * smooth(clamp01(ep));
  return (
    <g transform={`scale(${s})`}>
      <rect x={140} y={-330} width={90} height={640} rx={20} fill="#dfe7ef" {...NET} />
      <rect x={-200} y={-330} width={430} height={120} rx={30} fill="#ffffff" {...NET} />
      {tia > 0 && <path d={`M -80 -210 L -170 ${-d} L 90 ${-d} L 10 -210 Z`} fill="#ffe7a8" opacity={0.5 * tia} />}
      <rect x={-240} y={-d - 18} width={380} height={18} rx={8} fill="#cfe3f3" {...NET} />
      <rect x={-240} y={d} width={380} height={26} rx={8} fill="#ffffff" {...NET} />
      <rect x={-200} y={d + 26} width={330} height={90} rx={16} fill="#eef2f6" {...NET} />
      <path d={`M 140 ${-d - 9} H 120 M 140 ${d + 13} H 120`} stroke={NAVY} strokeWidth={7} />
    </g>
  );
};

/** Đầu dò siêu âm và sóng âm. Gốc ở mặt đầu dò, sóng toả xuống. */
export const DauDo = ({s = 1, t = 0, song = 1}: {s?: number; t?: number; song?: number}) => (
  <g transform={`scale(${s})`}>
    {song > 0 &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.8 + i / 3) % 1;
        return <path key={i} d={`M ${-50 - 70 * q} ${30 + 120 * q} Q 0 ${60 + 150 * q} ${50 + 70 * q} ${30 + 120 * q}`} fill="none" stroke={XANH_NHAT} strokeWidth={7} strokeLinecap="round" opacity={song * (1 - q)} />;
      })}
    <path d="M -60 0 L -46 -120 C -40 -160, 40 -160, 46 -120 L 60 0 Z" fill="#ffffff" {...NET} />
    <rect x={-66} y={-6} width={132} height={22} rx={10} fill="#cfe3f3" {...NET} />
    <path d="M 0 -150 C 10 -230, 80 -250, 130 -300" fill="none" stroke={NAVY} strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** Dao mổ (biểu tượng lịch sử phẫu thuật) */
export const DaoMo = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s}) rotate(-30)`}>
    <rect x={-170} y={-16} width={190} height={32} rx={12} fill="#c7d3df" {...NET} />
    <path d="M 20 -16 L 120 -16 C 160 -16, 180 10, 170 16 L 20 16 Z" fill="#ffffff" {...NET} />
  </g>
);

/** Kim sinh thiết nhỏ */
export const KimSinhThiet = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s}) rotate(35)`}>
    <rect x={-150} y={-30} width={120} height={60} rx={18} fill="#ffffff" {...NET} />
    <rect x={-30} y={-9} width={190} height={18} rx={6} fill="#dfe7ef" {...NET} />
    <path d="M 160 -9 L 196 0 L 160 9" fill="#dfe7ef" {...NET} />
  </g>
);

/** Ruy băng hồng (biểu tượng nâng cao nhận thức ung thư vú) */
export const RuyBangHong = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -10 -30 C -60 -100, -40 -160, 0 -160 C 40 -160, 60 -100, 10 -30 L 80 100 L 40 120 L 0 30 L -40 120 L -80 100 Z" fill="#f29bb0" stroke="#b9506a" strokeWidth={7} strokeLinejoin="round" />
    <path d="M -18 -60 C -30 -100, -20 -130, 0 -130 C 20 -130, 30 -100, 18 -60" fill={KEM} stroke="#b9506a" strokeWidth={5} />
  </g>
);

/** Giày thể thao (vận động) */
export const GiayTheThao = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -120 30 C -120 -20, -100 -60, -70 -60 C -40 -30, 0 -20, 40 -10 C 90 0, 130 10, 130 40 L 130 50 L -120 50 Z" fill={XANH_NHAT} {...NET} />
    <rect x={-128} y={44} width={266} height={22} rx={10} fill="#ffffff" {...NET} />
    <path d="M -40 -26 L -20 -6 M -20 -34 L 0 -14 M 0 -40 L 20 -20" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Mẹ bế con (cho con bú, biểu tượng) */
export const MeBeCon = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -70 130 C -70 40, 70 40, 70 130 Z" fill="#e9a07a" {...NET} />
    <circle cy={0} r={40} fill={DA} {...NET} />
    <path d="M -40 -6 C -36 -60, 36 -60, 40 -6 C 20 -24, -20 -24, -40 -6 Z" fill="#5b3a29" />
    <ellipse cx={10} cy={80} rx={46} ry={28} fill="#fff3e6" {...NET} />
    <circle cx={-22} cy={76} r={22} fill={DA} {...NET} />
    <path d="M -50 70 C -20 110, 40 110, 60 70" fill="none" stroke={DA_TOI} strokeWidth={14} strokeLinecap="round" />
  </g>
);

/** Dấu cấm (vòng đỏ gạch chéo) phủ lên biểu tượng; tâm (0,0) */
export const DauCam = ({r = 110, op = 1}: {r?: number; op?: number}) => (
  <g opacity={op}>
    <circle r={r} fill="none" stroke={DO} strokeWidth={14} />
    <path d={`M ${-r * 0.7} ${r * 0.7} L ${r * 0.7} ${-r * 0.7}`} stroke={DO} strokeWidth={14} strokeLinecap="round" />
  </g>
);

/** Cây gia đình ba thế hệ phụ nữ (tròn), `sang` là chỉ số người được tô (-1: không ai) */
export const CayGiaDinh = ({sang = -1, p = 1}: {sang?: number; p?: number}) => {
  const NUT: [number, number, string][] = [
    [0, -170, '#c9a27e'],
    [-170, 10, '#8fb3d9'],
    [170, 10, '#e9a07a'],
    [0, 190, '#a6c48a'],
  ];
  return (
    <g opacity={p}>
      <path d="M 0 -120 V -60 M -170 -60 H 170 M -170 -60 V -40 M 170 -60 V -40 M -170 60 V 120 H 0 V 140" fill="none" stroke="#b9a37c" strokeWidth={6} strokeLinecap="round" />
      {NUT.map(([x, y, m], i) => (
        <g key={i}>
          {i === sang && <circle cx={x} cy={y} r={72} fill="#ffd39a" opacity={0.7} />}
          <circle cx={x} cy={y} r={52} fill={m} stroke={i === sang ? CAM : NAVY} strokeWidth={i === sang ? 9 : 6} />
          <circle cx={x} cy={y - 12} r={18} fill={DA} />
          <path d={`M ${x - 26} ${y + 30} C ${x - 26} ${y + 8}, ${x + 26} ${y + 8}, ${x + 26} ${y + 30}`} fill={DA} />
        </g>
      ))}
    </g>
  );
};

/** Nhãn chữ SVG nhỏ (dùng trong sơ đồ) */
export const ChuSvg = ({x, y, text, co = 34, mau = NAVY, op = 1, neo = 'middle'}: {x: number; y: number; text: string; co?: number; mau?: string; op?: number; neo?: 'start' | 'middle' | 'end'}) =>
  op > 0 ? (
    <text x={x} y={y} textAnchor={neo} fontFamily={FONT} fontWeight={800} fontSize={co} fill={mau} opacity={op} paintOrder="stroke" stroke={KEM} strokeWidth={8} strokeLinejoin="round">
      {text}
    </text>
  ) : null;

export const MAU_VAT_VU = {xanhLa: XANH_LA, kem: KEM};
