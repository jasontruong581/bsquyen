/* THẾ GIỚI "PHỐ TẾ BÀO" DÙNG LẠI ĐƯỢC (V022 bản đầy đủ): các phần của con phố đã duyệt (hướng hình v2) tách thành component có props rõ ràng,
   để các chương khác (cơ chế type 1/2 buổi chiều, "một ngày trên con phố", kết "phố về đêm") lắp CẢNH MỚI với máy quay riêng mà không sửa pho-te-bao.tsx.
   Toạ độ thế giới (px ở độ phóng 1): lòng mạch y 720-1040 (tâm 880), cửa nhà ở x = 2500 (DOOR_X), xưởng tuỵ tâm (1200, 300), máng trượt hở từ (1590, 418) xuống lỗ (1806, 700), HOME = (1500, 700).
   Năm lớp thị sai (Layer): trời 0,15 · xa 0,4 · giữa 0,7 · chủ thể 1,0 · tiền cảnh lá 1,3. Tất cả tính từ giây t (không giữ trạng thái giữa các khung); đặt trong <svg width=1920 height=1080> có <TheGioiDefs />.

   Dựng một cảnh phố mới (mẫu):
     <svg width={1920} height={1080} viewBox="0 0 1920 1080">
       <TheGioiDefs />
       <PhongCanhPho cam={cam} />                                   // trời, xa, giữa (các lớp nền)
       <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>               // lớp chủ thể: bờ đồi, dòng sông, xưởng, máng, nhà
         <BoDoi /> <MachMau t={t} x0={vr.x0} x1={vr.x1} ho={0} /> <XuongPho t={t} /> <MangTruot />
         <NhaPho t={t} sang1={1} sang2={1} gianSang={1} nhin={{x: 0, y: 0}} />
         <CuaVaOKhoa cuaMo={0} oMo={0} />
         <HangGlucoseCho t={t} so={14} />
       </Layer>
       <TienCanh t={t} cam={cam} home={HOME} /> <HatBuiSang t={t} cam={cam} home={HOME} />
     </svg>
   và máy quay riêng: makeCamera([...]) (src/dai/the-gioi). Nhân vật: nhà tế bào (mắt/ổ khoá), glucose, chìa insulin, xưởng tuỵ; người chỉ là hạt đậu không mặt (HangNguoi). */
import {
  bezierAngle,
  bezierAt,
  HatGlucose,
  Layer,
  MAU_TG,
  NhaTeBao,
  OKhoa,
  TamCua,
  THI_SAI,
  TheGioiDefs,
  tron,
  XuongTuy,
  type Bez,
  type Cam,
  type Pt,
} from '../../src/dai/the-gioi';
import {BepNen} from './bua-an';
import {DOOR_X, HAT_U, HANG, T_U, viTriHatU, xHang, yLan} from './hat-pho';
import {HOME} from './may-quay';

export {DOOR_X, HOME};
/* chuyển tiếp các khối đã dựng sẵn ở các tệp khác, để cảnh mới chỉ cần import từ một chỗ */
export {HatGlucose, NhaTeBao, OKhoa, TamCua, XuongTuy, ChiaKhoa, TheGioiDefs, TienCanh, HatBuiSang, DoDocSang} from '../../src/dai/the-gioi';
export {BepNen, BanAn, CuaMach, HoiNong, TAM_BAN} from './bua-an';
export {BienChiDuong, BienGo, BienGoTong, DAY_NHA, HangNguoi, NhaNho, Nguoi, RuyBang, TheSoLieu} from './bien-va-nha';
export {HANG, HAT_U, MAT_DAT, LO_VAO, R_HAT, xHang, yLan, viTriHat, viTriHatDau, viTriHatU, moHoPhach, T_U} from './hat-pho';

/* ---------- hình học ---------- */
export const LUMEN_Y = 880;
export const KEY_Y = 840; // làn của chìa, nằm trên hai làn glucose
/** đường tâm của máng: sàn phẳng dưới hộc, dốc đứng ở giữa, cuối vẩy lên rồi mở ra lỗ ở thành mạch */
export const BEZ_MANG: Bez = [
  {x: 1590, y: 418},
  {x: 1685, y: 430},
  {x: 1722, y: 675},
  {x: 1792, y: 642},
];
export const LO_MACH = {x: 1806, y: 700}; // lỗ mở trên thành mạch, chìa rơi qua đây
export const XUONG = {x: 1200, y: 300};
export const O_KHOA = {x: 2433, y: KEY_Y}; // ổ khoá (tâm)
export const MUI_CHIA = 77; // tâm chìa → đầu răng
export const TAM_NHA = {x: DOOR_X, y: LUMEN_Y};
export const CUA_SO = [
  {x: DOOR_X + 200, y: LUMEN_Y - 300},
  {x: DOOR_X + 430, y: LUMEN_Y - 300},
];
export const nhinToi = (from: Pt, to: Pt): Pt => ({x: Math.max(-1, Math.min(1, (to.x - from.x) / 500)), y: Math.max(-1, Math.min(1, (to.y - from.y) / 350))});


/* ---------- phong cảnh tĩnh ---------- */
/** Căn nhà xa (lớp trời/xa): tâm đáy (x, y), k = tỉ lệ, sang = độ sáng cửa sổ */
export const NhaXa = ({x, y, k = 1, sang = 0.7}: {x: number; y: number; k?: number; sang?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-60} y={-80} width={120} height={80} fill="#f4deba" />
    <polygon points="-74,-80 0,-136 74,-80" fill="#edb58a" />
    <rect x={-36} y={-58} width={22} height={26} rx={5} fill="#ffe29a" opacity={sang} />
    <rect x={14} y={-58} width={22} height={26} rx={5} fill="#ffe29a" opacity={sang} />
  </g>
);
/** Cây tròn tán: tâm gốc (x, y), k = tỉ lệ, mau = màu tán */
export const Cay = ({x, y, k = 1, mau = '#bccf93'}: {x: number; y: number; k?: number; mau?: string}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-9} y={-96} width={18} height={96} rx={6} fill="#c99a63" />
    <circle cx={0} cy={-128} r={66} fill={mau} />
    <circle cx={-20} cy={-148} r={28} fill="#fff" opacity={0.16} />
  </g>
);
/** Bụi lá: các phiến lá nhọn xoè từ một gốc, dài ngắn và nghiêng khác nhau (không dùng cặp hai hình tròn) */
const LA_BUI = [
  {goc: -58, dai: 0.95, rong: 0.34, mau: '#a6c27f'},
  {goc: -27, dai: 1.7, rong: 0.4, mau: '#b6cd8e'},
  {goc: 4, dai: 2.3, rong: 0.44, mau: '#a6c27f'},
  {goc: 31, dai: 1.35, rong: 0.38, mau: '#b6cd8e'},
  {goc: 64, dai: 0.8, rong: 0.3, mau: '#a6c27f'},
];
export const BUI_CAY = (x: number, y: number, r: number, key: string) => (
  <g key={key} transform={`translate(${x} ${y + r * 0.8})`}>
    {LA_BUI.map((l, i) => {
      const h = l.dai * r;
      const w = l.rong * r;
      return <path key={i} d={`M 0 0 C ${-w} ${-h * 0.3} ${-w * 0.5} ${-h * 0.8} 0 ${-h} C ${w * 0.5} ${-h * 0.8} ${w} ${-h * 0.3} 0 0 Z`} transform={`rotate(${l.goc})`} fill={l.mau} stroke={MAU_TG.navy} strokeWidth={4.5} strokeLinejoin="round" />;
    })}
  </g>
);

/** Lớp trời (thị sai 0,15): nền gradient, quầng sáng, mây tròn */
export const TroiXa = () => (
  <>
    <rect x={-1500} y={-300} width={6000} height={1900} fill="url(#tg-troi)" />
    <circle cx={900} cy={140} r={520} fill="url(#tg-bokeh)" opacity={0.6} />
    <circle cx={2300} cy={60} r={420} fill="url(#tg-bokeh)" opacity={0.5} />
    {[
      [300, 420, 130],
      [1400, 300, 190],
      [2000, 520, 110],
      [2900, 360, 170],
      [3600, 480, 120],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.22} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} />
    ))}
  </>
);
/** Lớp xa (thị sai 0,4): đồi xa và dãy nhà xa */
export const NenXa = () => (
  <>
    <path d="M -1200 790 C -700 600 -300 640 100 700 S 800 560 1300 640 S 2200 540 2800 650 S 3800 560 4600 720 V 1500 H -1200 Z" fill="#f1d8b4" />
    {[300, 1000, 1850, 2650, 3350].map((x, i) => (
      <NhaXa key={x} x={x} y={730 + (i % 2) * 14} k={1.5} />
    ))}
    <path d="M -1200 880 C -600 760 -100 800 400 840 S 1400 720 2000 800 S 3000 720 3800 820 S 4400 800 4600 840 V 1500 H -1200 Z" fill="#ebcba0" />
  </>
);
/** Lớp giữa (thị sai 0,7): đồi giữa, cây và nhà trung cảnh */
export const NenGiua = () => (
  <>
    <path d="M -1200 920 C -500 780 100 760 600 820 S 1500 700 2200 780 S 3100 720 3800 800 S 4300 820 4600 800 V 1600 H -1200 Z" fill="#e6bf86" />
    {[
      [250, 800, 1.1],
      [540, 820, 0.9],
      [1750, 760, 1.2],
      [2080, 790, 0.95],
      [2480, 770, 1.05],
      [3100, 760, 1.2],
      [3420, 790, 0.9],
    ].map(([x, y, k], i) => (
      <Cay key={i} x={x} y={y} k={k} mau={i % 3 === 1 ? '#d6cb8d' : '#bccf93'} />
    ))}
    <NhaXa x={2850} y={780} k={1.9} sang={0.55} />
  </>
);

/* ---------- cảnh chính ---------- */
/** Dòng sông mạch máu (lớp chủ thể): đất dưới sông, thành mạch, lòng mạch, vệt chảy. x0..x1 = đoạn thế giới đang trong khung (để chỉ vẽ phần cần). */
export const MachMau = ({t, x0, x1, ho}: {t: number; x0: number; x1: number; /** 0..1: máu đặc lại vì ứ đường (lòng mạch ngả hổ phách, dòng chảy chậm dần) */ ho: number}) => {
  const L = -2700;
  return (
    <g>
      <defs>
        <linearGradient id="pho-lumen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tron('#ffeee8', '#fdd9a0', ho)} />
          <stop offset="1" stopColor={tron('#f7c9c0', '#eeae52', ho)} />
        </linearGradient>
      </defs>
      {/* đất dưới sông */}
      <rect x={L} y={1060} width={7000} height={700} fill="url(#tg-dat)" />
      {[
        [200, 1180, 34],
        [820, 1260, 26],
        [1500, 1190, 38],
        [2150, 1280, 28],
        [2900, 1200, 36],
        [-300, 1230, 30],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r * 1.5} ry={r} fill="#e1c196" stroke="#cda878" strokeWidth={4} />
      ))}
      {/* thành mạch */}
      <rect x={L} y={680} width={2512 - L} height={400} fill={MAU_TG.thanhMach} stroke={MAU_TG.navy} strokeWidth={5} />
      {Array.from({length: 56}, (_, i) => {
        const x = -2600 + i * 92;
        return x > x0 - 100 && x < x1 + 100 ? (
          <g key={i}>
            <ellipse cx={x} cy={700} rx={30} ry={7} fill="#d98c84" />
            <ellipse cx={x + 40} cy={1060} rx={30} ry={7} fill="#d98c84" />
          </g>
        ) : null;
      })}
      <rect x={L} y={720} width={2500 - L} height={320} fill="url(#pho-lumen)" stroke={MAU_TG.navy} strokeWidth={4} />
      <rect x={L} y={720} width={2500 - L} height={34} fill="#b8514b" opacity={0.18} />
      {ho > 0.01 && <rect x={L} y={724} width={2500 - L} height={312} fill="#e8902a" opacity={0.2 * ho} />}
      {/* vệt dòng chảy */}
      {[760, 880, 985].map((y, i) => (
        <path key={y} d={`M ${L} ${y} H 2490`} stroke="#fff" strokeOpacity={0.55 * (1 - 0.5 * ho)} strokeWidth={5} strokeLinecap="round" strokeDasharray="70 180" strokeDashoffset={-(t * (150 + i * 30) * (1 - 0.8 * ho))} />
      ))}
    </g>
  );
};

/** Bờ đồi trái-trên chứa xưởng tuỵ, bụi cây, hàng rào bên nhà, bệ xưởng (lớp chủ thể) */
export const BoDoi = () => (
  <g>
    <path d="M -700 700 C -300 640 100 560 600 500 C 900 455 1000 448 1200 448 L 1500 448 C 1760 470 1900 600 2010 680 L 2512 680 V 720 L -700 720 Z" fill="url(#tg-doi)" stroke={MAU_TG.navy} strokeWidth={5} strokeLinejoin="round" />
    {BUI_CAY(760, 520, 46, 'b1')}
    {BUI_CAY(1820, 570, 50, 'b2')}
    {BUI_CAY(300, 560, 40, 'b3')}
    {BUI_CAY(2330, 640, 38, 'b4')}
    {/* hàng rào trên bờ gần nhà */}
    {Array.from({length: 8}, (_, i) => (
      <g key={i}>
        <rect x={2130 + i * 44} y={612} width={16} height={68} rx={4} fill="#fdf0d4" stroke={MAU_TG.navy} strokeWidth={4} />
      </g>
    ))}
    <rect x={2120} y={634} width={352} height={12} rx={4} fill="#fdf0d4" stroke={MAU_TG.navy} strokeWidth={4} />
    {/* bệ xưởng */}
    <rect x={840} y={424} width={580} height={34} rx={10} fill="#d9b27a" stroke={MAU_TG.navy} strokeWidth={4.5} />
  </g>
);

/* Máng trượt hở: hai thanh ray mảnh + lòng máng nông + thanh ngang + chân chống, nhìn từ trên xuống dọc đường BEZ_MANG. Bề ngang tổng cộng dưới 40 px. */
export const W_MANG = 13; // nửa khoảng cách giữa hai tâm ray
const mauMang = (() => {
  const N = 72;
  const diem = Array.from({length: N + 1}, (_, i) => {
    const u = i / N;
    const c = bezierAt(BEZ_MANG, u);
    const a = (bezierAngle(BEZ_MANG, u) * Math.PI) / 180;
    return {c, n: {x: -Math.sin(a), y: Math.cos(a)}};
  });
  const bien = (dau: number) => diem.map(({c, n}) => ({x: c.x + dau * W_MANG * n.x, y: c.y + dau * W_MANG * n.y}));
  const duong = (p: Pt[]) => p.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
  const xa = bien(-1); // ray phía xa (bên trên/phải)
  const gan = bien(1); // ray phía gần (bên dưới/trái)
  // thanh ngang cách đều theo độ dài cung
  const ngang: [Pt, Pt][] = [];
  let dai = 0;
  for (let i = 1; i <= N; i++) {
    dai += Math.hypot(diem[i].c.x - diem[i - 1].c.x, diem[i].c.y - diem[i - 1].c.y);
    if (dai >= 30) {
      ngang.push([xa[i], gan[i]]);
      dai = 0;
    }
  }
  return {xa: duong(xa), gan: duong(gan), san: `${duong(xa)} ${duong(gan.slice().reverse()).replace('M', 'L')} Z`, ngang};
})();
/** chân chống: u trên đường BEZ_MANG, y chạm đất (sườn đồi hoặc mép thành mạch) */
const CHAN_MANG = [
  {u: 0.1, dat: 462},
  {u: 0.5, dat: 680},
  {u: 0.86, dat: 680},
];
/** Máng trượt hở từ hộc dưới bụng xưởng tuỵ tới lỗ ở thành mạch (đã duyệt), kèm hộc ra chìa; chìa chạy dọc BEZ_MANG */
export const MangTruot = () => (
  <g>
    {/* chân chống (phía sau máng) */}
    {CHAN_MANG.map(({u, dat}) => {
      const c = bezierAt(BEZ_MANG, u);
      return (
        <g key={u}>
          <rect x={c.x - 6} y={c.y} width={12} height={dat - c.y} rx={3} fill="#e3b783" stroke={MAU_TG.navy} strokeWidth={4.5} />
          <rect x={c.x - 20} y={dat - 9} width={40} height={9} rx={4} fill="#e3b783" stroke={MAU_TG.navy} strokeWidth={4.5} />
        </g>
      );
    })}
    {/* ray xa */}
    <path d={mauMang.xa} fill="none" stroke={MAU_TG.navy} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    <path d={mauMang.xa} fill="none" stroke="#f4d3ae" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    {/* lòng máng */}
    <path d={mauMang.san} fill="#b9d6ee" stroke="none" />
    {mauMang.ngang.map(([p, q], i) => (
      <path key={i} d={`M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${q.x.toFixed(1)} ${q.y.toFixed(1)}`} stroke={MAU_TG.navy} strokeWidth={4.5} strokeLinecap="round" opacity={0.55} />
    ))}
    {/* ray gần */}
    <path d={mauMang.gan} fill="none" stroke={MAU_TG.navy} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    <path d={mauMang.gan} fill="none" stroke="#f4d3ae" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    {/* lỗ mở trên thành mạch: chìa rơi qua đây */}
    <ellipse cx={LO_MACH.x} cy={LO_MACH.y} rx={52} ry={11} fill="#a8453f" stroke={MAU_TG.navy} strokeWidth={4.5} />
    {/* hộc ra chìa dưới bụng xưởng: chìa hiện ra ở miệng hộc rồi mới trượt */}
    <rect x={1470} y={340} width={148} height={100} rx={18} fill="#c98f2b" stroke={MAU_TG.navy} strokeWidth={5} />
    <rect x={1486} y={356} width={116} height={68} rx={12} fill="#7a5320" />
    <path d="M 1490 348 H 1590" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} strokeLinecap="round" />
  </g>
);


/* ---------- ghép sẵn: lớp nền ---------- */
/** Các lớp nền (trời 0,15 · xa 0,4 · giữa 0,7). `bep`: thêm bếp phía sau bàn ăn của cảnh bữa ăn (chỉ cần khi máy quay nhìn sang trái x < 300). */
export const PhongCanhPho = ({cam, bep = true}: {cam: Cam; bep?: boolean}) => (
  <>
    <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
      <TroiXa />
    </Layer>
    <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
      <NenXa />
    </Layer>
    <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
      <NenGiua />
    </Layer>
    {bep && (
      <Layer cam={cam} f={THI_SAI.giua} home={HOME} hop={{x0: -2100, y0: -260, x1: 150, y1: 1140}}>
        <BepNen />
      </Layer>
    )}
  </>
);

/* ---------- ghép sẵn: vật chính (đặt trong Layer chủ thể) ---------- */
/** Xưởng tuỵ trên đồi, tâm XUONG. nhip 0..1: mức làm việc (khói, bánh răng, chìa trong cửa sổ); thấp = xưởng ì ạch. Hộc ra chìa do MangTruot vẽ. */
export const XuongPho = ({t, nhip = 1}: {t: number; nhip?: number}) => (
  <g transform={`translate(${XUONG.x} ${XUONG.y})`}>
    <XuongTuy t={t} nhip={nhip} mieng={false} />
  </g>
);

/** Ngôi nhà tế bào ở cuối sông (có mắt trái/phải là hai cửa sổ), tâm TAM_NHA.
 *  sang1/sang2: 0..1 đèn cửa sổ trái/phải (cũng là mắt); gianSang: 0..1 gian trong nhà sáng; nhin: hướng mắt (-1..1); ton: 0..1 vẻ mệt (mi sụp, không dùng nét vui). */
export const NhaPho = ({t, sang1, sang2, gianSang, nhin, ton = 0}: {t: number; sang1: number; sang2: number; gianSang: number; nhin: Pt; ton?: number}) => (
  <g transform={`translate(${TAM_NHA.x} ${TAM_NHA.y})`}>
    <NhaTeBao t={t} sang1={sang1} sang2={sang2} gianSang={gianSang} nhin={nhin} ton={ton} />
  </g>
);

/** Cửa nhà tế bào và ổ khoá insulin (tâm O_KHOA, cạnh cửa). cuaMo 0..1; oMo 0..1 (ổ bật mở); oOp độ hiện của ổ; ri 0..1 ổ rỉ sét (kháng insulin / thiếu insulin); rung px lắc ngang. */
export const CuaVaOKhoa = ({cuaMo, oMo, oOp = 1, ri = 0, rung = 0}: {cuaMo: number; oMo: number; oOp?: number; ri?: number; rung?: number}) => (
  <>
    <TamCua x={DOOR_X} y={LUMEN_Y} mo={cuaMo} />
    <g opacity={oOp}>
      <OKhoa x={O_KHOA.x} y={O_KHOA.y} mo={oMo} rung={rung} ri={ri} />
    </g>
  </>
);

/** Hàng glucose đứng chờ trước cửa nhà (hai làn, tối đa 14 hạt, hạt 0 ở sát cửa nhất), hạt đầu hàng gõ cửa nhẹ. `so` hạt đầu tiên được vẽ; op độ hiện; nhin hướng mắt. */
export const HangGlucoseCho = ({t, so = 14, nhin = {x: 1, y: -0.25}, op = 1}: {t: number; so?: number; nhin?: Pt; op?: number}) => (
  <>
    {HANG.slice(0, so).map((g) => {
      const knock = g.col === 0 ? 7 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * (t * 0.7 + g.lane * 0.31))), 6) : 0;
      const y = yLan(g.lane) + 2.5 * Math.sin((2 * Math.PI * t) / 2.6 + g.i);
      return <HatGlucose key={g.i} x={xHang(g.col) + knock} y={y} t={t} seed={g.i} nhin={nhin} op={op} />;
    })}
  </>
);

/** Đường ứ kín sông (150 hạt dồn từ cửa nhà ngược về sau, ba làn so le). `tu` = giây bắt đầu dồn (hạt đầu vào sau tu - 2 s). `ok` (tuỳ chọn): hộp có trong khung không, để bỏ hạt ngoài khung. */
export const DuongUKinSong = ({t, tu = T_U.tu, ok}: {t: number; tu?: number; ok?: (x0: number, y0: number, x1: number, y1: number) => boolean}) => (
  <>
    {HAT_U.map((h) => {
      const p = viTriHatU(h, t - tu + T_U.tu);
      if (!p || (ok && !ok(p.x - 50, p.y - 50, p.x + 50, p.y + 50))) return null;
      return <HatGlucose key={h.n} x={p.x} y={p.y} t={t} seed={h.n + 40} nhin={{x: 0.7, y: 0.1}} op={p.op} />;
    })}
  </>
);
