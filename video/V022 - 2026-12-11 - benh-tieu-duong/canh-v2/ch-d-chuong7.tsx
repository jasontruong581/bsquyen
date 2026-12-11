/* Chương 7 "Hai tình huống cần biết" (khe D): NGOẠI LỆ CÓ CHỦ Ý, máy quay gần như đứng (trôi 1-2%), ít vật, chữ to, nền tông trầm hơn một chút nhưng sáng rõ.
   Hai khung bố cục trên một tấm bảng thông tin: "Đường huyết thấp" (c7-2…c7-6) và "Đường huyết cao kèm nôn, thở nhanh" (c7-7…c7-9). Biểu tượng phẳng (ch-d-ve.tsx),
   không nhân vật có mắt, không người bệnh, không SFX. Sau mỗi đoạn nặng luôn có việc cụ thể nên làm. Chỉ dùng `frame` tuyệt đối. */
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {Layer, MAU_TG, smooth, TheGioiDefs} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong, RuyBangChuong} from './day-du-chung';
import {canh} from './moc-day-du';
import {CHU_D as C} from './chu-d';
import {HOME7, may7, NHAN7, T7} from './ch-d-moc';
import {CAM_DAT, DauCam, DauTich, IconBonChon, IconChat, IconChau, IconCoc, IconDienThoai, IconDoi, IconDuong, IconGio, IconGiotRoi, IconHopGlucagon, IconLuLan, IconMatNham, IconMay, IconMoHoi, IconPhoMai, IconPhongCC, IconRun, IconTim, IconTo, IconTrung, O} from './ch-d-ve';

const N = MAU_TG.navy;
const KEM = '#fffdf6';
const pop = (t: number, tu: number) => Math.min(1.06, popScale(t - tu));
const L = (a: number, b: number, p: number) => a + (b - a) * p;
const batDau = (id: string) => canh.find((c) => c.id === id)!.batDau;
const S = {c71: batDau('c7-1'), c72: batDau('c7-2'), c73: batDau('c7-3'), c74: batDau('c7-4'), c75: batDau('c7-5'), c76: batDau('c7-6'), c77: batDau('c7-7'), c78: batDau('c7-8'), c79: batDau('c7-9')};
/** độ hiện của một vật trong khoảng [tu, den] (vào nảy, ra mờ 0,4 s); den = Infinity thì ở lại */
const cua = (t: number, tu: number, den = Infinity) => Math.min(1, pop(t, tu)) * (1 - smooth((t - (den - 0.4)) / 0.4));

/* ---------- đồng hồ đo đường huyết (nửa vòng) ---------- */
const pt = (deg: number, r: number) => `${(r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(-r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
const cung = (a: number, b: number, r: number) => `M ${pt(a, r)} A ${r} ${r} 0 0 1 ${pt(b, r)}`;
/** kim -1 (thấp) … 0 (bình thường) … +1 (cao) */
export const Dial = ({kim, s = 1}: {kim: number; s?: number}) => {
  const g = 180 - ((kim + 1) / 2) * 180;
  return (
    <g transform={`scale(${s})`}>
      <path d={cung(180, 0, 200)} stroke={N} strokeWidth={58} fill="none" strokeLinecap="round" />
      <path d={cung(176, 128, 200)} stroke={CAM_DAT} strokeWidth={42} fill="none" strokeLinecap="round" />
      <path d={cung(122, 58, 200)} stroke="#8fd0a8" strokeWidth={42} fill="none" />
      <path d={cung(52, 4, 200)} stroke="#f6c453" strokeWidth={42} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${90 - g})`}>
        <path d="M 0 0 V -158" stroke={N} strokeWidth={14} strokeLinecap="round" />
        <path d="M 0 0 V -150" stroke="#fffdf6" strokeWidth={5} strokeLinecap="round" />
      </g>
      <circle r={24} fill={N} />
      <circle r={9} fill="#fffdf6" />
    </g>
  );
};
/** vị trí đồng hồ theo giây: ô c7-1 → to bên trái c7-2 → ô thứ ba của chuỗi c7-3 → ẩn khi sang c7-4 */
export const poseDial = (t: number) => {
  const p1 = smooth((t - T7.thuNhat) / 0.9);
  const p2 = smooth((t - (S.c73 + 0.2)) / 1.0);
  const kim =
    -0.84 + 0.04 * Math.sin(t * 2.2) + 0.82 * smooth((t - (T7.doLai + 0.2)) / 0.7) - 0.78 * smooth((t - T7.vanDuoi) / 0.5);
  return {
    x: L(L(540, 470, p1), 1500, p2),
    y: L(L(520, 590, p1), 560, p2),
    s: L(L(0.8, 1.12, p1), 0.66, p2),
    kim,
    op: 1 - smooth((t - (T7.uuTien - 0.25)) / 0.4),
  };
};

/* ---------- chữ ---------- */
const Chu = ({x, y, size, text, mau = N, anchor = 'middle', w = 800}: {x: number; y: number; size: number; text: string; mau?: string; anchor?: 'start' | 'middle' | 'end'; w?: number}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={w} fontSize={size} fill={mau} stroke={KEM} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">
    {text}
  </text>
);
const Khung = ({x, y, w, h, op = 1, sang = false, children}: {x: number; y: number; w: number; h: number; op?: number; sang?: boolean; children?: ReactNode}) => {
  if (op <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${op})`} opacity={Math.min(1, op)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={sang ? '#fff0c4' : KEM} stroke={N} strokeWidth={5.5} />
      {children}
    </g>
  );
};
const Mui = ({x0, y0, x1, y1, ve = 1, mau = N}: {x0: number; y0: number; x1: number; y1: number; ve?: number; mau?: string}) => {
  if (ve <= 0.01) return null;
  const x = L(x0, x1, ve);
  const y = L(y0, y1, ve);
  const g = Math.atan2(y1 - y0, x1 - x0);
  const d = (a: number) => `${(x - 30 * Math.cos(g + a)).toFixed(1)} ${(y - 30 * Math.sin(g + a)).toFixed(1)}`;
  return (
    <g stroke={mau} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M ${x0} ${y0} L ${x} ${y}`} />
      <path d={`M ${d(0.5)} L ${x} ${y} L ${d(-0.5)}`} />
    </g>
  );
};

/** Nhãn một ô trống (khe chữ cố định): hiện đúng khoảng của nhãn trong NHAN7 */
const nhanTrong = (id: string) => NHAN7.find((n) => n.id === id)!;
const NhanCo = ({id, t, x, y, size = 62, mau = N, anchor = 'middle', fin = Infinity}: {id: string; t: number; x: number; y: number; size?: number; mau?: string; anchor?: 'start' | 'middle' | 'end'; fin?: number}) => {
  const n = nhanTrong(id);
  const a = cua(t, n.tu, Math.min(n.den, fin));
  if (a <= 0.01) return null;
  return (
    <g opacity={Math.min(1, a)} transform={`translate(0 ${(1 - Math.min(1, a)) * 14})`}>
      <Chu x={x} y={y} size={size} text={n.text} mau={mau} anchor={anchor} />
    </g>
  );
};

/** hết hạn của nhãn thứ i trong một chuỗi: ngay lúc nhãn kế tiếp bắt đầu, nhãn cuối thì tới `cuoi` */
const ke = (ids: string[], i: number, cuoi: number) => (i + 1 < ids.length ? nhanTrong(ids[i + 1]).tu - 0.05 : cuoi);

/* ---------- dải tiêu đề (chip) ---------- */
const Chip = ({t, so, text, tu, den, mau}: {t: number; so: string; text: string; tu: number; den: number; mau: string}) => {
  const a = cua(t, tu, den);
  if (a <= 0.01) return null;
  const w = text.length * 31 + (so ? 150 : 90);
  return (
    <g transform={`translate(190 208) scale(${a})`} opacity={Math.min(1, a)}>
      <rect x={0} y={-48} width={w} height={96} rx={48} fill={mau} stroke={N} strokeWidth={5.5} />
      {so && (
        <g>
          <circle cx={48} cy={0} r={34} fill={N} />
          <text x={48} y={19} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={KEM}>
            {so}
          </text>
        </g>
      )}
      <text x={so ? 104 : 42} y={20} fontFamily={FONT} fontWeight={800} fontSize={56} fill={N}>
        {text}
      </text>
    </g>
  );
};

/* ---------- nền: tường tông trầm, bảng thông tin ở lớp chủ thể ---------- */
const NenTuong = () => (
  <g>
    <defs>
      <linearGradient id="d7-tuong" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#efddc5" />
        <stop offset="1" stopColor="#e3caad" />
      </linearGradient>
    </defs>
    <rect x={-500} y={-400} width={2920} height={1900} fill="url(#d7-tuong)" />
    <circle cx={300} cy={160} r={420} fill="url(#tg-bokeh)" opacity={0.45} />
    <circle cx={1700} cy={900} r={380} fill="url(#tg-bokeh)" opacity={0.35} />
  </g>
);
const NenXa7 = () => (
  <g fill="#e6d0b3">
    <rect x={-120} y={760} width={700} height={500} rx={60} />
    <rect x={1420} y={-160} width={760} height={420} rx={60} />
    <rect x={640} y={900} width={500} height={400} rx={60} opacity={0.7} />
  </g>
);
const Bang = () => (
  <g>
    <rect x={142} y={148} width={1660} height={750} rx={40} fill="#3b2a1e" opacity={0.16} />
    <rect x={130} y={132} width={1660} height={750} rx={40} fill="#fff8ea" stroke={N} strokeWidth={6.5} />
    <circle cx={960} cy={132} r={13} fill="#d9605a" stroke={N} strokeWidth={4.5} />
  </g>
);

/* ---------- ô dấu hiệu ---------- */
const DAU_HIEU_THAP = [
  {tu: () => T7.run, icon: <IconRun />},
  {tu: () => T7.voMoHoi, icon: <IconMoHoi />},
  {tu: () => T7.doi, icon: <IconDoi />},
  {tu: () => T7.bonChon, icon: <IconBonChon />},
  {tu: () => T7.luLan, icon: <IconLuLan />},
  {tu: () => T7.tim, icon: <IconTim />},
];
const ID_THAP = ['run', 'voMoHoi', 'doi', 'luLan', 'tim'];
const DAU_HIEU_CAO = [
  {tu: () => T7.khat, icon: <IconCoc />, id: 'khat'},
  {tu: () => T7.tieu, icon: <IconGiotRoi />, id: 'tieu'},
  {tu: () => T7.buonNon, icon: <IconChau />, id: 'non'},
  {tu: () => T7.tho, icon: <IconGio />, id: 'tho'},
];
const ID_NANG = ['luLanNang', 'khongUong', 'batTinh'];
const ID_CAO = DAU_HIEU_CAO.map((d) => d.id);
const ID_OM = ['doDuong', 'uongNuoc', 'hoiBacSi'];
const dangNoi = (t: number, id: string) => {
  const n = nhanTrong(id);
  return t >= n.tu - 0.05 && t < n.den;
};

export const Chuong7 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = may7(t);
  const dial = poseDial(t);
  const rong = (tu: number, den: number) => smooth((t - tu) / 0.5) * (1 - smooth((t - (den - 0.4)) / 0.4)); // 0..1 cho nhóm vật cả cảnh

  /* c7-1: hai ô tình huống */
  const aT1 = cua(t, S.c71 + 0.25, T7.thuNhat + 0.1);
  const aT2 = cua(t, T7.haiTinhHuong + 0.4, T7.thuNhat + 0.1);

  /* c7-2 */
  const gridTu = T7.dauHieu - 0.3;
  const aGrid = rong(gridTu, S.c73 - 0.1);
  const aDuoi70 = cua(t, T7.duoi70 - 0.4, S.c73 - 0.1);

  /* c7-3: chuỗi 15 gam → đồng hồ 15 phút → đo lại */
  const a3 = rong(S.c73 - 0.2, S.c74 - 0.1);
  const aDuong = cua(t, S.c73 + 0.5, S.c74 - 0.1);
  const aDongHo = cua(t, T7.cho15 - 0.5, S.c74 - 0.1);
  const aDoLai = cua(t, T7.doLai - 0.3, S.c74 - 0.1);
  const quet = smooth((t - T7.cho15) / 1.1); // kim quét 15 phút (tua nhanh), cung xanh dần
  const lap = smooth((t - T7.lapLai) / 0.8);

  /* c7-4 */
  const aGlu = cua(t, T7.uuTien, S.c75 - 0.1);
  const aBeo = cua(t, T7.tranh, S.c75 - 0.1);

  /* c7-5, c7-6 */
  const a5 = [cua(t, T7.luLanNang, S.c76 - 0.1), cua(t, T7.khongUong, S.c76 - 0.1), cua(t, T7.batTinh, S.c76 - 0.1)];
  const a6Dt = cua(t, T7.goiCapCuu, S.c77 - 0.1);
  const a115 = cua(t, T7.so115 - 0.1, S.c77 - 0.1);
  const aHop = cua(t, T7.glucagon - 0.1, S.c77 - 0.1);
  const aTo = cua(t, T7.huongDan, S.c77 - 0.1);

  /* c7-7 */
  const aCeton = cua(t, T7.toanCeton - 0.2, S.c78 + 0.1);
  const aDialCao = cua(t, T7.toanCeton, T7.khat - 0.1);
  const kimCao = 0.2 + 0.7 * smooth((t - (T7.toanCeton + 0.3)) / 1.2);

  /* c7-8 */
  const aCC = cua(t, T7.denCapCuu - 0.1, S.c79 - 0.1);
  const aA = cua(t, T7.so300 - 0.15, S.c79 - 0.1);
  const aB = cua(t, T7.nonNhieu - 0.15, S.c79 - 0.1);

  /* c7-9 */
  const a9 = [cua(t, T7.theoDoi - 0.1), cua(t, T7.uong - 0.1), cua(t, T7.hoi - 0.1)];
  const tich9 = [pop(t, T7.theoDoi + 0.8), pop(t, T7.uong + 0.6), pop(t, T7.hoi + 1.0)];

  const nang = t >= T7.daLa;
  const mauChipThap = nang ? '#f5c6a0' : '#ffe3a8';

  return (
    <AbsoluteFill style={{background: '#e9d4b8'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <Layer cam={cam} f={0.15} home={HOME7}>
          <NenTuong />
        </Layer>
        <Layer cam={cam} f={0.4} home={HOME7}>
          <NenXa7 />
        </Layer>
        <Layer cam={cam} f={1} home={HOME7}>
          <Bang />

          {/* tiêu đề khung 1 và khung 2 */}
          <Chip t={t} so={C.dau1} text={nang ? C.thapNang : C.thap} tu={T7.thuNhat + 0.2} den={S.c77 - 0.1} mau={mauChipThap} />
          <Chip t={t} so={C.dau2} text={C.caoNonMot} tu={S.c77 + 0.1} den={S.c79 + 0.2} mau="#f5c6a0" />
          <Chip t={t} so="" text={C.khiOm} tu={T7.khiOm - 0.2} den={1e9} mau="#cdeadb" />

          {/* c7-1: hai tình huống */}
          <Khung x={540} y={520} w={700} h={560} op={aT1}>
            <Chu x={0} y={236} size={56} text={nhanTrong('tieuDe1').text} />
            <circle cx={-290} cy={-230} r={34} fill={N} />
            <text x={-290} y={-211} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={KEM}>
              {C.dau1}
            </text>
          </Khung>
          <Khung x={1380} y={520} w={700} h={560} op={aT2}>
            <g transform="translate(0 20)">
              <Dial kim={0.84 + 0.04 * Math.sin(t * 2.2)} s={0.8} />
            </g>
            <Chu x={0} y={188} size={52} text={C.caoNon.dong1} />
            <Chu x={0} y={246} size={52} text={C.caoNon.dong2} />
            <circle cx={-290} cy={-230} r={34} fill={N} />
            <text x={-290} y={-211} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={KEM}>
              {C.dau2}
            </text>
          </Khung>

          {/* đồng hồ đường huyết: một vật đi qua c7-1 → c7-3 */}
          {dial.op > 0.01 && t < S.c74 + 0.2 && (
            <g transform={`translate(${dial.x} ${dial.y})`} opacity={dial.op * (t < T7.thuNhat ? Math.min(1, aT1) : 1)}>
              <Dial kim={dial.kim} s={dial.s} />
            </g>
          )}
          {aDuoi70 > 0.01 && (
            <g opacity={Math.min(1, aDuoi70)}>
              <Chu x={470} y={792} size={104} text={C.duoi70} mau={CAM_DAT} />
              <Chu x={470} y={856} size={58} text={C.donVi} />
            </g>
          )}

          {/* c7-2: sáu dấu hiệu */}
          {aGrid > 0.01 &&
            DAU_HIEU_THAP.map((d, i) => {
              const x = 1130 + (i % 3) * 250;
              const y = 410 + Math.floor(i / 3) * 240;
              const noi = t >= d.tu() - 0.05 && t < (i + 1 < DAU_HIEU_THAP.length ? DAU_HIEU_THAP[i + 1].tu() - 0.05 : d.tu() + 1.8);
              const a = cua(t, gridTu + 0.12 * i, S.c73 - 0.1);
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${a * (noi ? 1.07 : 1)})`} opacity={Math.min(1, a)}>
                  <O w={218} h={218} sang={noi ? 1 : 0}>
                    <g transform="scale(1.45)">{d.icon}</g>
                  </O>
                </g>
              );
            })}
          {ID_THAP.map((id, i) => (
            <NhanCo key={id} id={id} t={t} x={1380} y={838} size={64} fin={ke(ID_THAP, i, S.c73 - 0.1)} />
          ))}

          {/* c7-3: 15 gam đường → đồng hồ 15 phút → đo lại; vẫn dưới 70 thì lặp lại */}
          {a3 > 0.01 && (
            <g>
              <Khung x={420} y={560} w={420} h={440} op={aDuong}>
                <g transform="translate(0 -40) scale(2.0)">
                  <IconDuong />
                </g>
                <g opacity={Math.min(1, pop(t, T7.dung15 - 0.1))}>
                  <Chu x={0} y={150} size={76} text={C.duong15g.so} mau={CAM_DAT} />
                  <Chu x={0} y={204} size={58} text={C.duong15g.don} />
                </g>
              </Khung>
              <Mui x0={640} y0={560} x1={760} y1={560} ve={smooth((t - (T7.cho15 - 0.7)) / 0.4)} />
              <g transform={`translate(960 560) scale(${aDongHo})`} opacity={Math.min(1, aDongHo)}>
                <circle r={206} fill={KEM} stroke={N} strokeWidth={6.5} />
                {Array.from({length: 12}, (_, i) => (
                  <path key={i} d="M 0 -184 V -164" transform={`rotate(${i * 30})`} stroke={N} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />
                ))}
                <path d={`M 0 0 L 0 -176 A 176 176 0 0 1 ${(176 * Math.sin((quet * Math.PI) / 2)).toFixed(1)} ${(-176 * Math.cos((quet * Math.PI) / 2)).toFixed(1)} Z`} fill="#8fd0a8" opacity={0.75} />
                <g transform={`rotate(${quet * 90})`}>
                  <path d="M 0 0 V -160" stroke={N} strokeWidth={11} strokeLinecap="round" />
                </g>
                <circle r={16} fill={N} />
                <Chu x={0} y={-60} size={92} text={C.dongHo15.so} mau={CAM_DAT} />
                <Chu x={0} y={88} size={52} text={C.dongHo15.don} />
              </g>
              <Mui x0={1180} y0={560} x1={1260} y1={560} ve={smooth((t - (T7.doLai - 0.6)) / 0.4)} />
              {aDoLai > 0.01 && (
                <g opacity={Math.min(1, aDoLai)}>
                  <Chu x={1500} y={760} size={58} text={C.doLai} />
                </g>
              )}
              {lap > 0.01 && (
                <g>
                  <path d="M 1500 700 C 1500 840 420 840 420 800" fill="none" stroke={CAM_DAT} strokeWidth={10} strokeLinecap="round" strokeDasharray="2000" strokeDashoffset={2000 * (1 - lap)} opacity={0.95} />
                  <g opacity={lap}>
                    <Chu x={960} y={868} size={52} text={C.lapLai} mau={CAM_DAT} />
                  </g>
                </g>
              )}
            </g>
          )}

          {/* c7-4: ưu tiên glucose, tránh nhiều béo/đạm */}
          <Khung x={560} y={520} w={640} h={450} op={aGlu}>
            <g transform="translate(0 -10) scale(2.4)">
              <IconDuong />
            </g>
            <g transform="translate(238 -180)">
              <DauTich k={1.8} />
            </g>
          </Khung>
          <Khung x={1360} y={520} w={640} h={450} op={aBeo}>
            <g transform="translate(-110 -40) scale(1.9)">
              <IconPhoMai />
            </g>
            <g transform="translate(120 -20) scale(1.8)">
              <IconTrung />
            </g>
            <g transform="translate(0 -30) scale(2.8)" opacity={0.9}>
              <DauCam r={50} />
            </g>
          </Khung>
          <NhanCo id="glucose" t={t} x={560} y={838} size={62} fin={S.c75 - 0.1} />
          <NhanCo id="beoDam" t={t} x={1360} y={838} size={58} fin={S.c75 - 0.1} />

          {/* c7-5: lú lẫn nặng, không tự uống được, bất tỉnh */}
          {[
            {x: 440, icon: <IconLuLan />, id: 'luLanNang'},
            {x: 960, icon: <><IconCoc day={0.5} /><g transform="scale(1.9)"><DauCam r={40} /></g></>, id: 'khongUong'},
            {x: 1480, icon: <IconMatNham />, id: 'batTinh'},
          ].map((m, i) => (
            <Khung key={m.id} x={m.x} y={540} w={420} h={400} op={a5[i]} sang={dangNoi(t, m.id)}>
              <g transform="scale(2.5)">{m.icon}</g>
            </Khung>
          ))}
          {ID_NANG.map((id, i) => (
            <NhanCo key={id} id={id} t={t} x={960} y={840} size={62} fin={ke(ID_NANG, i, S.c76 - 0.1)} />
          ))}

          {/* c7-6: gọi 115, glucagon kê sẵn, hướng dẫn cho người nhà */}
          {a6Dt > 0.01 && (
            <g>
              <g transform={`translate(330 470) scale(${a6Dt})`}>
                <g transform="scale(3.6)">
                  <IconDienThoai />
                </g>
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M ${130 + i * 30} -${50 + i * 24} Q ${190 + i * 30} 0 ${130 + i * 30} ${50 + i * 24}`} fill="none" stroke={CAM_DAT} strokeWidth={9} strokeLinecap="round" opacity={0.35 + 0.65 * Math.max(0, Math.sin(t * 5 - i * 0.9))} />
                ))}
              </g>
              <g opacity={Math.min(1, a115)} transform={`translate(0 ${(1 - Math.min(1, a115)) * 20})`}>
                <text x={560} y={580} fontFamily={FONT} fontWeight={900} fontSize={280} fill={CAM_DAT} stroke={KEM} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">
                  {C.so115}
                </text>
              </g>
              <NhanCo id="goiCapCuu" t={t} x={520} y={730} size={58} fin={S.c77 - 0.1} />
              <Khung x={1390} y={440} w={300} h={280} op={aHop}>
                <g transform="scale(2.2)">
                  <IconHopGlucagon />
                </g>
              </Khung>
              <Khung x={1670} y={440} w={220} h={280} op={aTo}>
                <g transform="scale(2.0)">
                  <IconTo />
                </g>
                <g transform={`translate(58 78) scale(${pop(t, T7.huongDan + 0.6)})`}>
                  <DauTich k={1.3} />
                </g>
              </Khung>
              <NhanCo id="glucagon" t={t} x={1390} y={660} size={58} fin={S.c77 - 0.1} />
              <NhanCo id="huongDan" t={t} x={1440} y={754} size={58} fin={S.c77 - 0.1} />
            </g>
          )}

          {/* c7-7: nhiễm toan ceton và bốn dấu hiệu */}
          {aCeton > 0.01 && (
            <g transform={`translate(960 330) scale(${aCeton})`} opacity={Math.min(1, aCeton)}>
              <rect x={-330} y={-52} width={660} height={104} rx={52} fill="#f5c6a0" stroke={N} strokeWidth={5.5} />
              <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={N}>
                {C.toanCeton}
              </text>
            </g>
          )}
          {aDialCao > 0.01 && (
            <g transform={`translate(960 700) scale(${aDialCao})`} opacity={Math.min(1, aDialCao)}>
              <Dial kim={kimCao} s={0.9} />
            </g>
          )}
          {DAU_HIEU_CAO.map((d, i) => {
            const a = cua(t, d.tu() - 0.1, S.c78 + 0.1);
            const noi = dangNoi(t, d.id);
            return (
              <g key={d.id} transform={`translate(${960 + (i - 1.5) * 380} 570) scale(${a * (noi ? 1.06 : 1)})`} opacity={Math.min(1, a)}>
                <O w={320} h={320} sang={noi ? 1 : 0}>
                  <g transform="scale(2.0)">{d.icon}</g>
                </O>
              </g>
            );
          })}
          {DAU_HIEU_CAO.map((d, i) => (
            <NhanCo key={d.id} id={d.id} t={t} x={960} y={840} size={62} fin={ke(ID_CAO, i, S.c78 + 0.1)} />
          ))}

          {/* c7-8: 300 trở lên hoặc nôn nhiều, không giữ được nước thì đến phòng cấp cứu ngay */}
          {aCC > 0.01 && (
            <g>
              <g transform={`translate(1430 560) scale(${aCC})`} opacity={Math.min(1, aCC)}>
                <g transform="scale(3.8)">
                  <IconPhongCC />
                </g>
              </g>
              <NhanCo id="phongCapCuu" t={t} x={1430} y={792} size={58} fin={S.c79 - 0.1} />
              <Khung x={500} y={405} w={640} h={250} op={aA}>
                <Chu x={-110} y={44} size={170} text={C.so300} mau={CAM_DAT} />
                <Chu x={200} y={-20} size={58} text={C.donVi} />
                <Chu x={200} y={44} size={58} text={C.troLen} />
              </Khung>
              <Khung x={500} y={670} w={640} h={210} op={aB}>
                <g transform="translate(-110 -6) scale(1.8)">
                  <IconChau />
                </g>
                <g transform="translate(90 -6) scale(1.8)">
                  <IconCoc day={0.5} />
                  <g transform="scale(1.1)">
                    <DauCam r={40} />
                  </g>
                </g>
              </Khung>
              <NhanCo id="nonNhieu" t={t} x={655} y={834} size={58} fin={S.c79 - 0.1} />
              <Mui x0={850} y0={420} x1={1080} y1={500} ve={smooth((t - (T7.so300 + 0.3)) / 0.5)} mau={CAM_DAT} />
              <Mui x0={850} y0={670} x1={1080} y1={610} ve={smooth((t - (T7.nonNhieu + 0.3)) / 0.5)} mau={CAM_DAT} />
            </g>
          )}

          {/* c7-9: khi ốm: đo, uống nước, hỏi bác sĩ */}
          {[
            {x: 440, icon: <IconMay />, id: 'doDuong'},
            {x: 960, icon: <IconCoc day={0.75} />, id: 'uongNuoc'},
            {x: 1480, icon: <IconChat />, id: 'hoiBacSi'},
          ].map((m, i) => (
            <Khung key={m.id} x={m.x} y={540} w={420} h={400} op={a9[i]} sang={dangNoi(t, m.id)}>
              <g transform="scale(2.5)">{m.icon}</g>
              <g transform={`translate(150 -150) scale(${tich9[i]})`}>
                <DauTich k={1.6} />
              </g>
            </Khung>
          ))}
          {ID_OM.map((id, i) => (
            <NhanCo key={id} id={id} t={t} x={960} y={840} size={62} fin={ke(ID_OM, i, Infinity)} />
          ))}
        </Layer>
      </svg>
      <RuyBangChuong frame={frame} ten={C.ruyBang7} batDau={khungBatDauChuong(7)} />
    </AbsoluteFill>
  );
};

