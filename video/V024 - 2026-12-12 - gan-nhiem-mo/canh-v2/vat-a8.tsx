/* Bảng cảnh Chương 8 "Kết" của khe A (c8-1 … c8-5), nền bàn giấy ấm (#E3CFA6, cùng màu bàn của lúc tờ giấy co/mở ở khung ghép):
   dải thời gian 1980 → 2023 → phát hiện/theo dõi trên tờ giấy dài (c8-1), gan im lặng và bốn yếu tố nguy cơ (c8-2), ba bậc thang thay đổi nhỏ (c8-3),
   cảnh gia đình ấm áp (c8-4), thẻ tham khảo và nút Follow (c8-5; màn kết ManKetNgang do ch-a.tsx phủ ở 2,45 s cuối).
   SFX (giây kể từ đầu lời cảnh): c8-1 tick +6,01, tick +9,73, snap +10,29 · c8-2 tick +3,50, snap +4,00, tick +4,50, snap +5,25 · c8-3 tick +2,04, snap +3,13 · c8-4 chuông +4,55. */
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CHU_A as C} from './chu-a';
import {
  IconBeoBung, IconChuong, IconDiaAn, IconGiay, IconGiotMau, IconHuyetAp, IconKinhLup, IconLich, IconLyRuou, IconOngNghe, IconTieuDuong, IconTim, Sofa, Tham,
} from './vat-a';
import {GanVe} from './vat-gan-2d';
import {CAM, DO, FONT, NAVY, Nhan, NhomNay, Svg, The, hien, nay, type Bang, Chu} from './ve-chung';
import {Bui, HaoQuang, NguoiDung, Phong} from './ve-giau';

const tho = (t: number, i = 0) => Math.sin(t * 1.7 + i * 1.3);
export const MAU_BAN = '#E3CFA6';

/** Tờ giấy lớn đặt trên bàn: bóng, mặt giấy, vệt sáng, chấm giấy */
const TauGiay = () => (
  <g>
    <rect x={86} y={170} width={1748} height={730} rx={44} fill="#3a2614" opacity={0.16} />
    <rect x={80} y={150} width={1760} height={740} rx={44} fill="#fbf3e1" stroke="#ecdcb8" strokeWidth={5} />
    <rect x={80} y={150} width={1760} height={300} rx={44} fill="url(#vg-sang)" opacity={0.55} />
    {Array.from({length: 7}, (_, i) => (
      <line key={i} x1={130} y1={250 + i * 100} x2={1790} y2={250 + i * 100} stroke="#e9d9b6" strokeWidth={3} opacity={0.5} />
    ))}
  </g>
);

/* ---------------- c8-1: dải thời gian 1980 → 2023 → phát hiện, theo dõi ---------------- */
const N1 = 300;
const N2 = 800;
const N3 = 1290;
const N4 = 1640;
const Y_DAY = 640;

const TrangLich = ({t, at, cx, nam, phu, mauPhu}: {t: number; at: number; cx: number; nam: string; phu: string; mauPhu: string}) => {
  const p = hien(t, at, 0.4);
  if (p <= 0) return null;
  const s = nay(t, at, 0.55);
  return (
    <g transform={`translate(${cx} 196) rotate(${1.4 * Math.sin(t * 1.1 + cx)} 0 0) scale(${(0.8 + 0.2 * s) * 1.2})`} opacity={p}>
      <rect x={-136} y={18} width={280} height={320} rx={26} fill="#3a2614" opacity={0.14} />
      <rect x={-140} y={0} width={280} height={320} rx={26} fill="#fff" stroke="#e1d3b8" strokeWidth={5} />
      <path d="M -140 26 Q -140 0 -114 0 H 114 Q 140 0 140 26 V 82 H -140 Z" fill={DO} />
      <path d="M -140 26 Q -140 0 -114 0 H 114 Q 140 0 140 26 V 30 H -140 Z" fill="#fff" opacity={0.25} />
      {[-80, 0, 80].map((x) => (
        <rect key={x} x={x - 7} y={-16} width={14} height={36} rx={7} fill="#8a6a4a" />
      ))}
      <text x={0} y={198} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill={NAVY}>
        {nam}
      </text>
      <text x={0} y={284} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={phu === '?' ? 84 : 56} fill={mauPhu}>
        {phu}
      </text>
    </g>
  );
};

const NutMoc = ({t, at, x, mau}: {t: number; at: number; x: number; mau: string}) => {
  const p = hien(t, at, 0.3);
  if (p <= 0) return null;
  const s = nay(t, at, 0.5);
  return (
    <g transform={`translate(${x} ${Y_DAY}) scale(${s})`} opacity={p}>
      <circle r={30} fill="#fff" stroke={mau} strokeWidth={9} />
      <circle r={11} fill={mau} />
    </g>
  );
};

const c81: Bang = ({t, b, k}) => {
  const tNam = k('năm');
  const tChua = k('chưa');
  const tDa = b + 6.01; // tick "đã"
  const tPhat = b + 9.73; // tick "phát hiện"
  const tTheo = b + 10.29; // snap "theo dõi"
  const s1 = hien(t, b + 4.3, 1.6);
  const s2 = hien(t, b + 9.1, 0.6);
  const s3 = hien(t, b + 10.0, 0.5);
  const xDot = N1 + (N2 - N1) * s1 + (N3 - N2) * s2 + (N4 - N3) * s3;
  const lo = (x: number) => x;
  return (
    <>
      <Svg>
        <TauGiay />
        <Bui t={t} so={14} x0={140} x1={1780} y0={190} y1={860} mau="#fff" r={4} op={0.6} seed={31} toc={8} />
        {/* trục thời gian */}
        <path d={`M 150 ${Y_DAY} H 1800`} stroke="#d9c9a6" strokeWidth={10} strokeLinecap="round" strokeDasharray="2 22" />
        <path d={`M ${lo(150)} ${Y_DAY} H ${xDot}`} stroke={CAM} strokeWidth={12} strokeLinecap="round" opacity={hien(t, tNam, 0.4)} />
        <path d={`M 1790 ${Y_DAY - 22} L 1822 ${Y_DAY} L 1790 ${Y_DAY + 22}`} stroke="#d9c9a6" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <NutMoc t={t} at={tNam} x={N1} mau={DO} />
        <NutMoc t={t} at={tDa} x={N2} mau="#3d8b4f" />
        <NutMoc t={t} at={tPhat} x={N3} mau="#2f6fa8" />
        <NutMoc t={t} at={tTheo} x={N4} mau={CAM} />
        <TrangLich t={t} at={tNam} cx={N1} nam={C.a_nam1980} phu="?" mauPhu={CAM} />
        <TrangLich t={t} at={tDa} cx={N2} nam={C.a_nam2023} phu={C.a_masld} mauPhu="#3d8b4f" />
        {/* điểm đang chạy dọc trục */}
        <g transform={`translate(${xDot} ${Y_DAY})`} opacity={hien(t, tNam, 0.4)}>
          <circle r={26} fill="url(#vg-hao-quang)" />
          <circle r={9} fill="#fff" stroke={CAM} strokeWidth={5} />
        </g>
        {/* hai biểu tượng cuối trục */}
        <NhomNay t={t} at={tPhat} cx={N3} cy={400}>
          <circle cx={N3} cy={408} r={88} fill="#3a2614" opacity={0.14} />
          <circle cx={N3} cy={400} r={88} fill="#fffdf8" stroke="#2f6fa8" strokeWidth={9} />
          <g transform={`translate(${N3 - 14} ${406}) scale(0.7)`}>
            <GanVe s={0.42} mo={0.7} />
          </g>
          <g transform={`translate(${N3 + 16} ${422}) scale(1.4)`}>
            <IconKinhLup />
          </g>
        </NhomNay>
        <NhomNay t={t} at={tTheo} cx={N4} cy={400}>
          <circle cx={N4} cy={408} r={88} fill="#3a2614" opacity={0.14} />
          <circle cx={N4} cy={400} r={88} fill="#fffdf8" stroke={CAM} strokeWidth={9} />
          <g transform={`translate(${N4} ${400}) scale(1.6)`}>
            <IconLich />
          </g>
        </NhomNay>
        {/* thẻ "chưa có tên" */}
        <g opacity={hien(t, tChua, 0.4)} transform={`translate(${N1} 735)`}>
          <rect x={-150} y={-34} width={300} height={68} rx={20} fill="#fffdf8" stroke="#a9b4c0" strokeWidth={5} strokeDasharray="12 9" />
        </g>
      </Svg>
      <Nhan t={t} at={tChua} x={N1} y={735} text={C.a_chuaCoTen} co={40} nen="#fffdf8" mau={NAVY} />
      <Nhan t={t} at={k('chính xác')} x={N2} y={718} text={C.a_chinhXacHon} co={38} nen="#3d8b4f" />
      <Nhan t={t} at={k('bớt')} x={N2} y={790} text={C.a_botKyThi} co={38} nen="#3d8b4f" />
      <Nhan t={t} at={tPhat} x={N3} y={718} text={C.a_phatHien} co={42} nen="#2f6fa8" />
      <Nhan t={t} at={tTheo} x={N4} y={718} text={C.a_theoDoi} co={42} nen={CAM} />
    </>
  );
};

/* ---------------- c8-2: gan im lặng, bốn yếu tố, hỏi bác sĩ ---------------- */
const YEU_TO = [
  {at: 3.5, nhan: C.a_tieuDuong, mau: '#2f6fa8', icon: (_t: number) => <IconTieuDuong s={1.6} />},
  {at: 4.0, nhan: C.a_beoBung, mau: '#e9863a', icon: (_t: number) => <IconBeoBung s={1.6} />},
  {at: 4.5, nhan: C.a_moMau, mau: '#c9a22c', icon: (_t: number) => <IconGiotMau s={1.6} mo />},
  {at: 5.25, nhan: C.a_huyetAp, mau: DO, icon: (t: number) => <IconHuyetAp s={1.6} t={t} />},
];

const c82: Bang = ({t, b, k}) => {
  const tIm = k('im');
  const tHoi = k('hỏi');
  const pHoi = hien(t, tHoi, 0.6);
  const zs = [0, 1, 2].map((i) => {
    const ph = ((((t - tIm) * 0.5 + i / 3) % 1) + 1) % 1;
    return {i, ph};
  });
  return (
    <>
      <Svg>
        <TauGiay />
        <Bui t={t} so={12} x0={140} x1={1780} y0={190} y1={860} mau="#fff" r={4} op={0.6} seed={37} toc={7} />
        {/* gan im lặng */}
        <g transform={`translate(420 345) scale(${1 + 0.012 * Math.sin(t * 1.2)})`}>
          <ellipse cx={0} cy={120} rx={190} ry={20} fill="url(#vg-bong)" />
          <GanVe s={0.78} mo={0.55} sang={0.2} />
        </g>
        {t >= tIm &&
          zs.map(({i, ph}) => (
            <text key={i} x={560 + i * 36 + 14 * Math.sin(t * 2 + i)} y={270 - ph * 120 - i * 28} fontFamily={FONT} fontWeight={900} fontSize={40 + i * 14} fill="#2f6fa8" opacity={hien(t, tIm, 0.4) * (1 - ph) * 0.9}>
              z
            </text>
          ))}
        {/* người hỏi và bác sĩ */}
        <g opacity={pHoi} transform={`translate(0 ${12 * (1 - pHoi)})`}>
          <g transform="translate(1160 518)">
            <NguoiDung s={0.56} toc="nu" vay ao="#e9a08f" quan="#8a6a8f" mat="vui" tho={tho(t)} tayT={[12, 8]} tayP={[40 + 6 * tho(t, 2), 40]} />
          </g>
          <g transform="translate(1520 518)">
            <NguoiDung s={0.56} toc="nam" ao="#ffffff" quan="#5b6b7f" mat="vui" tho={tho(t, 3)} tayT={[10, 8]} tayP={[10, 8]}>
              <g transform="translate(0 -330) scale(1.1)">
                <IconOngNghe />
              </g>
            </NguoiDung>
          </g>
        </g>
      </Svg>
      <Nhan t={t} at={tIm} x={420} y={520} text={C.a_imLang} co={40} nen="#7f8fa3" />
      <Nhan t={t} at={tHoi} x={1160} y={188} text={C.a_hoiVeGan} co={42} nen={CAM} />
      {YEU_TO.map((y, i) => (
        <The key={i} t={t} at={b + y.at} x={160 + i * 410} y={560} w={370} h={290} vien={y.mau}>
          <svg width={190} height={150} viewBox="-95 -75 190 150" style={{display: 'block'}}>
            {y.icon(t)}
          </svg>
          <Chu text={y.nhan} co={40} dam={900} mau={y.mau} mt={10} />
        </The>
      ))}
    </>
  );
};

/* ---------------- c8-3: ba bậc thang thay đổi nhỏ đều đặn ---------------- */
const BAC = [
  {x0: 170, x1: 700, top: 760, nhan: C.a_anUongCanBang, mau: '#d6a26b', icon: <IconDiaAn s={2.3} />},
  {x0: 700, x1: 1230, top: 640, nhan: C.a_vanDongMoiTuan, mau: '#c98f57', icon: <IconGiay s={2.2} />},
  {x0: 1230, x1: 1760, top: 520, nhan: C.a_hanCheRuouBia, mau: '#b9834f', icon: <IconLyRuou s={2.2} />},
];

const c83: Bang = ({t, b, k}) => {
  const tB = [b + 2.04, b + 3.13, k('hạn chế')]; // tick "ăn", snap "vận", "hạn chế"
  const tTit = k('thay đổi');
  // người đi lên từng bậc
  const u2 = smooth(clamp01((t - (tB[1] + 0.25)) / 0.8));
  const u3 = smooth(clamp01((t - (tB[2] + 0.25)) / 0.8));
  const xs = [BAC[0].x0 + 110, BAC[1].x0 + 110, BAC[2].x0 + 110];
  const x = xs[0] + (xs[1] - xs[0]) * u2 + (xs[2] - xs[1]) * u3;
  const yBase = BAC[0].top + (BAC[1].top - BAC[0].top) * u2 + (BAC[2].top - BAC[1].top) * u3;
  const hop = 36 * Math.sin(Math.PI * u2) * (1 - u3) + 36 * Math.sin(Math.PI * u3) * (u3 > 0 ? 1 : 0) * (u2 >= 1 ? 1 : 0);
  const pNg = hien(t, tB[0] + 0.1, 0.5);
  return (
    <>
      <Svg>
        <TauGiay />
        <HaoQuang x={1500} y={330} r={340} op={0.9 * hien(t, tB[2], 0.8)} />
        <Bui t={t} so={12} x0={140} x1={1780} y0={190} y1={860} mau="#fff" r={4} op={0.6} seed={41} toc={7} />
        {BAC.map((s, i) => {
          const at = tB[i];
          const p = hien(t, at, 0.4);
          if (p <= 0) return null;
          const dn = nay(t, at, 0.5);
          return (
            <g key={i} opacity={p} transform={`translate(0 ${24 * (1 - dn)})`}>
              <rect x={s.x0} y={s.top} width={s.x1 - s.x0} height={870 - s.top} fill={s.mau} />
              <rect x={s.x0} y={s.top} width={s.x1 - s.x0} height={16} fill="#fff" opacity={0.3} />
              <path d={`M ${s.x0 + 10} ${s.top + 40} H ${s.x1 - 10}`} stroke="#000" strokeOpacity={0.1} strokeWidth={3} />
              <text x={(s.x0 + s.x1) / 2} y={s.top + 78} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#4a2f14">
                {s.nhan}
              </text>
              <g transform={`translate(${s.x0 + 400} ${s.top - 110})`}>
                <circle r={88} fill="#fffdf8" stroke={s.mau} strokeWidth={7} />
                {s.icon}
              </g>
            </g>
          );
        })}
        <g transform={`translate(${x} ${yBase - hop})`} opacity={pNg}>
          <NguoiDung s={0.56} toc="nam" ao="#7fa7d4" quan="#4f5d75" mat="vui" tho={tho(t)} tayT={[30 + 10 * tho(t * 2), 10]} tayP={[30 - 10 * tho(t * 2), 10]} />
        </g>
      </Svg>
      <div style={{position: 'absolute', left: 0, width: 1500, top: 178, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 62, color: NAVY, opacity: hien(t, tTit, 0.5)}}>{C.a_thayDoiNho}</div>
    </>
  );
};

/* ---------------- c8-4: gia đình ấm áp, "không có lỗi, không đơn độc" ---------------- */
const c84: Bang = ({t, b, k}) => {
  const tLoi = k('không có lỗi');
  const tDon = k('đơn');
  const pAll = hien(t, b + 0.1, 0.6);
  const hl = hien(t, tLoi, 0.8);
  const FY = 872;
  const khung = (i: number) => hien(t, b + 0.15 + i * 0.18, 0.5);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" tuong="#f7e6c9" cuaSo={{x: 1530, y: 250, w: 260, h: 250}} den={null} cay tranh />
        <g transform="translate(940 130)" />
        <g transform="translate(1020 770)">
          <Sofa w={760} mau="#a9bfa0" />
        </g>
        <g transform="translate(880 892)">
          <Tham w={1100} h={96} mau="#e9b8a0" vien="#d99a80" />
        </g>
        <HaoQuang x={880} y={640} r={560} op={0.8 * pAll} />
        <g transform={`translate(790 ${FY + 18 * (1 - khung(1))})`} opacity={khung(1)}>
          <NguoiDung s={0.84} toc="nu" vay ao="#e8878a" quan="#8a6a8f" mat="vui" tho={tho(t, 1)} tayT={[14, 8]} tayP={[14, 8]} />
        </g>
        <g transform={`translate(570 ${FY + 18 * (1 - khung(0))})`} opacity={khung(0)}>
          <NguoiDung s={0.74} toc="ba" ao="#c9a2d6" quan="#5b6b7f" mat="vui" tho={tho(t, 0)} tayT={[12, 8]} tayP={[76, 10]} />
        </g>
        <g transform={`translate(1010 ${FY + 18 * (1 - khung(2))})`} opacity={khung(2)}>
          <NguoiDung s={0.88} toc="nam" ao="#7fa7d4" quan="#4f5d75" mat="vui" tho={tho(t, 2)} tayT={[76, 10]} tayP={[12, 8]} />
        </g>
        <g transform={`translate(1210 ${FY + 18 * (1 - khung(3))})`} opacity={khung(3)}>
          <NguoiDung s={0.56} toc="tre" ao="#f0c777" quan="#6b7fa0" mat="vui" tho={tho(t, 3)} tayT={[10, 8]} tayP={[150 + 12 * tho(t * 2), 10]} />
        </g>
        {/* tim bay lên từ cả nhóm */}
        {hl > 0 &&
          [0, 1, 2, 3, 4].map((i) => {
            const ph = (((t - tLoi) * 0.32 + i / 5) % 1 + 1) % 1;
            return (
              <g key={i} transform={`translate(${620 + i * 150 + 20 * Math.sin(t * 1.6 + i)} ${520 - 190 * ph}) scale(${0.55 + 0.35 * (1 - ph)})`} opacity={hl * (1 - ph)}>
                <IconTim mau={i % 2 ? '#e8878a' : DO} />
              </g>
            );
          })}
        <Bui t={t} so={22} x0={300} x1={1500} y0={200} y1={860} mau="#fff6dc" r={5} op={0.8} seed={43} toc={9} />
      </Svg>
      <Nhan t={t} at={tLoi} x={960} y={236} text={C.a_khongCoLoi} co={64} nen={NAVY} />
      <Nhan t={t} at={tDon} x={960} y={338} text={C.a_khongDonDoc} co={64} nen={CAM} />
    </>
  );
};

/* ---------------- c8-5: thẻ tham khảo + nút Follow (màn kết do ch-a.tsx phủ sau) ---------------- */
const c85: Bang = ({t, b, k}) => {
  const tTin = k('thông tin');
  const tFol = k('follow');
  const pF = hien(t, tFol, 0.45);
  const nhip = 1 + 0.04 * Math.sin(t * 5) * pF;
  return (
    <>
      <Svg>
        <TauGiay />
        <Bui t={t} so={16} x0={140} x1={1780} y0={190} y1={860} mau="#fff" r={4} op={0.7} seed={47} toc={8} />
        <g transform={`translate(440 500) scale(${1 + 0.012 * Math.sin(t * 1.3)})`} opacity={hien(t, b + 0.3, 0.6)}>
          <HaoQuang r={300} op={0.85} />
          <GanVe s={0.8} mo={0.1} sang={0.5} />
          <g transform={`translate(150 ${-120 + 6 * Math.sin(t * 2)}) scale(1.5)`}>
            <IconTim />
          </g>
        </g>
        <g transform="translate(1655 765)" opacity={hien(t, tFol, 0.5)}>
          <g transform={`rotate(${14 * Math.sin(t * 7) * pF})`}>
            <circle r={72} fill="#3a2614" opacity={0.15} transform="translate(0 8)" />
            <circle r={72} fill={DO} stroke="#fff" strokeWidth={7} />
            <g transform="scale(1.3) translate(0 2)">
              <IconChuong />
            </g>
          </g>
        </g>
        <g transform={`translate(1290 770) scale(${nhip})`} opacity={pF}>
          <rect x={-224} y={-52} width={448} height={112} rx={56} fill="#3a2614" opacity={0.18} />
          <rect x={-224} y={-62} width={448} height={112} rx={56} fill={DO} stroke="#fff" strokeWidth={6} />
          <rect x={-200} y={-58} width={400} height={30} rx={15} fill="#fff" opacity={0.2} />
          <g transform="translate(-130 -6) scale(0.9)">
            <IconTim mau="#fff" />
          </g>
          <text x={30} y={-6} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={62} fill="#fff">
            {C.a_follow}
          </text>
        </g>
      </Svg>
      <The t={t} at={tTin} x={800} y={270} w={980} h={340}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <svg width={120} height={120} viewBox="-50 -50 100 100" style={{flex: 'none'}}>
            <IconOngNghe s={1.1} />
          </svg>
          <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, color: NAVY, lineHeight: 1.28, textAlign: 'left'}}>{C.a_thamKhao}</div>
        </div>
      </The>
    </>
  );
};

export const BANG_A8: Record<string, Bang> = {
  'c8-1': c81,
  'c8-2': c82,
  'c8-3': c83,
  'c8-4': c84,
  'c8-5': c85,
};

