/* Bảng cảnh Chương 1 "Gan nhiễm mỡ là gì" của khe A (c1-1 … c1-5). Phòng khách có người đứng (c1-2), thẻ tên treo dây MASLD / NAFLD (c1-3),
   lưới 40 người (c1-4), ba trạm lối sống quanh gan 2D (c1-5); c1-1 là gan 3D có mỡ tích dần kèm khung phóng to tế bào gan.
   SFX (giây kể từ đầu lời cảnh): c1-2 tick +2,44 · c1-3 snap +0,85, tick +7,72 · c1-4 tick +2,04 · c1-5 snap +0,39, tick +1,33, snap +2,51. */
import type {ReactNode} from 'react';
import {CanhBaChieu} from '../../src/dai/ba-chieu';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CHU_A as C} from './chu-a';
import {CanhGan, GAN_KHOE, MUC_GAN, tronTrangThai} from './gan-3d';
import {IconDiaAn, IconDiaCau, IconGiay, IconLyRuou, OLuoi, NguoiKyHieu, TeBaoMo, TheTenTreo} from './vat-a';
import {GanVe} from './vat-gan-2d';
import {CAM, CHU_PHU, FONT, MuiTen, NAVY, Nguon, Nhan, NhomNay, Svg, The, XANH_LA, hien, type Bang, Chu} from './ve-chung';
import {Be, Bui, HaoQuang, NguoiDung, NhanMinhHoa, Phong, TheThongTin} from './ve-giau';

const tho = (t: number, i = 0) => Math.sin(t * 1.7 + i * 1.3);

/** Sao lấp lánh bốn cánh */
const Sao = ({x, y, r = 18, t, at}: {x: number; y: number; r?: number; t: number; at: number}) => {
  const p = hien(t, at, 0.3);
  if (p <= 0) return null;
  const nhay = 0.75 + 0.25 * Math.sin(t * 6 + x);
  return (
    <g transform={`translate(${x} ${y}) scale(${p * nhay * r / 18})`} opacity={p}>
      <path d="M 0 -18 L 5 -5 L 18 0 L 5 5 L 0 18 L -5 5 L -18 0 L -5 -5 Z" fill="#f6d06a" stroke="#e9a45a" strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
};

/* ---------------- c1-1: gan 3D, mỡ tích dần + tế bào gan phóng to ---------------- */
const c11: Bang = ({t, b, k}) => {
  const tMo = k('mỡ tích');
  const u = smooth(clamp01((t - (tMo - 0.1)) / 1.5));
  const tt = tronTrangThai(GAN_KHOE, MUC_GAN[1], u);
  const uCell = smooth(clamp01((t - (b + 1.2)) / 1.7));
  const pVao = hien(t, b, 0.5);
  return (
    <>
      <Svg>
        <HaoQuang x={700} y={470} r={400} op={0.85} />
        <ellipse cx={700} cy={768} rx={300} ry={32} fill="url(#vg-bong)" />
        <ellipse cx={700} cy={762} rx={250} ry={24} fill="#fff3df" />
        <Bui t={t} so={18} x0={200} x1={1000} y0={180} y1={800} mau="#fff6dc" r={5} op={0.8} seed={11} toc={10} />
      </Svg>
      <div style={{position: 'absolute', inset: 0, opacity: pVao}}>
        <CanhBaChieu>
          <CanhGan t={t} tt={tt} cam={{d: 62, y: 6}} xoay={0.5 + t * 0.2} viTri={[-9, 2, 0]} s={1.0} />
        </CanhBaChieu>
      </div>
      <Svg>
        {/* tia phóng to từ gan sang khung tế bào */}
        <g opacity={hien(t, tMo, 0.6)}>
          <path d="M 930 420 L 1205 320 M 930 540 L 1205 640" stroke={NAVY} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" />
          <circle cx={1400} cy={480} r={240} fill="#fff8ec" stroke={NAVY} strokeWidth={8} />
          <circle cx={1400} cy={480} r={226} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
          <clipPath id="a-cat-te-bao">
            <circle cx={1400} cy={480} r={228} />
          </clipPath>
          <g clipPath="url(#a-cat-te-bao)">
            <g transform="translate(1400 480) scale(1.2)">
              <TeBaoMo u={uCell} t={t} />
            </g>
          </g>
        </g>
      </Svg>
      <Nhan t={t} at={tMo} x={700} y={162} text={C.a_moTichTu} co={46} nen={CAM} />
      <Nhan t={t} at={tMo + 0.3} x={1400} y={790} text={C.a_mo} co={40} nen="#d9a62c" mau="#3a2614" />
      <NhanMinhHoa t={t} at={b + 0.6} x={70} y={850} />
    </>
  );
};

/* ---------------- c1-2: người đứng, gan sáng ở bụng trên bên phải của người (bên trái màn hình) ---------------- */
const c12: Bang = ({t, b, k}) => {
  const tTC = k('phần lớn');
  const tNeu = b + 2.44; // tick "Nếu có"
  const tMet = k('mệt');
  const tKho = k('khó chịu');
  const pNguoi = hien(t, b + 0.1, 0.6);
  const met = t >= tMet;
  const kho = hien(t, tKho, 0.5);
  const pul = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" tuong="#f6e6cc" cuaSo={{x: 1540, y: 190, w: 280, h: 300}} cay tranh={false} den={1230} />
        <g transform="translate(1230 892)">
          <ellipse cx={0} cy={0} rx={300} ry={46} fill="#e9b8a0" />
          <ellipse cx={0} cy={0} rx={270} ry={36} fill="none" stroke="#d99a80" strokeWidth={4} strokeDasharray="14 10" />
        </g>
        <g transform={`translate(1230 ${880 + 16 * (1 - pNguoi)}) scale(1)`} opacity={pNguoi}>
          <NguoiDung s={1.1} toc="nam" ao="#7fa7d4" quan="#4f5d75" mat={met ? 'met' : 'binh'} tho={tho(t)} tayT={[26, 12]} tayP={[10, 8]}>
            {/* gan ở bụng trên bên phải của người = bên trái màn hình */}
            <g transform="translate(-22 -300)">
              <circle r={92} fill="url(#vg-hao-quang)" opacity={0.55 + 0.25 * pul + 0.2 * kho * pul} />
              <g transform={`scale(${1 + 0.03 * pul})`}>
                <GanVe s={0.27} mo={0.2} sang={0.7} />
              </g>
              <circle r={64 + 8 * pul} fill="none" stroke={CAM} strokeWidth={5} opacity={kho * (0.9 - 0.4 * pul)} />
            </g>
          </NguoiDung>
        </g>
        {/* chú thích Gan ngay bên cạnh vị trí gan */}
        <Bui t={t} so={14} x0={120} x1={1000} y0={160} y1={860} mau="#fff" r={4} op={0.6} seed={13} toc={8} />
        <MuiTen t={t} at={tKho + 0.2} x1={880} y1={600} x2={1136} y2={558} cong={26} mau={CAM} w={9} d={0.6} />
      </Svg>
      <TheThongTin t={t} at={tTC} x={130} y={200} w={760} tieuDe={C.a_phanLonKhongTC} mau="#3d8b4f" coTieuDe={40} bieuTuong={<g><circle r={30} fill="#dff0d8" /><path d="M -16 0 L -4 12 L 18 -12" fill="none" stroke="#3d8b4f" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>} />
      <TheThongTin
        t={t} at={tNeu} x={130} y={380} w={760} tieuDe={C.a_neuCoTC} mau="#e9863a" coTieuDe={42}
        bieuTuong={<g><circle r={30} fill="#ffe8cf" /><path d="M -12 -14 V 8 M 0 -18 V 8 M 12 -14 V 8" stroke="#e9863a" strokeWidth={7} strokeLinecap="round" /></g>}
        dong={[
          {text: C.a_met, at: tMet},
          {text: C.a_khoChiu, at: tKho},
        ]}
      />
      <NhanMinhHoa t={t} at={b + 0.8} x={70} y={850} />
    </>
  );
};

/* ---------------- c1-3: hai thẻ tên MASLD (mới) và NAFLD (cũ) ---------------- */
const NoiDungThe = ({t, atDong1, atDong2, atChu, d1, d2, chu, mau, mo}: {t: number; atDong1: number; atDong2: number; atChu: number; d1: string; d2: string; chu: string; mau: string; mo: number}) => (
  <g>
    <text x={0} y={232} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={132} fill={mau} opacity={hien(t, atChu, 0.4)} transform={`translate(0 ${10 * (1 - hien(t, atChu, 0.4))})`} letterSpacing={2}>
      {chu}
    </text>
    <text x={0} y={314} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={NAVY} opacity={hien(t, atDong1, 0.4)}>
      {d1}
    </text>
    <text x={0} y={362} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={NAVY} opacity={hien(t, atDong2, 0.4)}>
      {d2}
    </text>
    <g transform="translate(0 462)">
      <GanVe s={0.3} mo={mo} sang={0.2} />
    </g>
  </g>
);

const c13: Bang = ({t, b, k}) => {
  const tMoi = b + 0.85; // snap "là"
  const tCu = k('tên cũ');
  const tNafld = b + 7.72; // tick "viết tắt" lần hai
  const tHai = k('hai tên');
  const tCung = k('phần lớn');
  const pBang = hien(t, tHai, 0.5);
  return (
    <>
      <Svg>
        <Bui t={t} so={22} x0={100} x1={1820} y0={140} y1={880} mau="#fff6dc" r={5} op={0.75} seed={17} toc={9} />
        <HaoQuang x={960} y={520} r={560} op={0.6} />
        <g opacity={1 - hien(t, tCu, 0.4)} transform="translate(1400 250)">
          <rect x={-310} y={10} width={620} height={540} rx={40} fill="none" stroke="#c9b48c" strokeWidth={6} strokeDasharray="16 14" opacity={hien(t, b + 1.5, 0.8)} />
        </g>
        <g transform="translate(520 250)">
          <TheTenTreo t={t} at={tMoi} band="#3d8b4f" bandChu={C.a_tenMoi}>
            <NoiDungThe t={t} atDong1={k('bệnh')} atDong2={k('liên quan')} atChu={k('MASLD') - 0.05} d1={C.a_masldDong1} d2={C.a_masldDong2} chu={C.a_masld} mau={NAVY} mo={0.8} />
          </TheTenTreo>
        </g>
        <g transform="translate(1400 250)">
          <TheTenTreo t={t} at={tCu} band="#7f8fa3" bandChu={C.a_tenCu}>
            <NoiDungThe t={t} atDong1={k('gan nhiễm mỡ không')} atDong2={k('không do')} atChu={tNafld} d1={C.a_nafldDong1} d2={C.a_nafldDong2} chu={C.a_nafld} mau="#6f7f90" mo={0.8} />
          </TheTenTreo>
        </g>
        <NhomNay t={t} at={tHai} cx={960} cy={520}>
          <circle cx={960} cy={528} r={86} fill="#3a2614" opacity={0.14} />
          <circle cx={960} cy={520} r={86} fill={CAM} stroke="#fff" strokeWidth={6} />
          <text x={960} y={522} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={120} fill="#fff">
            ≈
          </text>
        </NhomNay>
        {pBang > 0 && (
          <g opacity={pBang}>
            <path d="M 560 842 Q 960 900 1360 842" stroke={CAM} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="10 16" opacity={0.8} />
          </g>
        )}
      </Svg>
      <Nhan t={t} at={tCung} x={960} y={850} text={C.a_cungMotBenh} co={44} nen={NAVY} />
    </>
  );
};

/* ---------------- c1-4: lưới 40 người, 25 đến trên 30% được tô ---------------- */
const SANG_10 = [2, 7, 11, 16, 20, 25, 28, 33, 36, 39];
const SANG_THEM = [5, 23];

const c14: Bang = ({t, b, k}) => {
  const tSo = b + 2.04; // tick "25"
  const t30 = k('30%');
  const tPhoBien = k('phổ biến nhất') - 0.1;
  const o = OLuoi({cot: 10, hang: 4, x0: 200, y0: 360, bx: 86, by: 140});
  return (
    <>
      <Svg>
        <Bui t={t} so={16} x0={100} x1={1820} y0={150} y1={880} mau="#fff6dc" r={4} op={0.6} seed={19} toc={8} />
        <g opacity={hien(t, b + 0.1, 0.5)}>
          <rect x={120} y={215} width={940} height={620} rx={44} fill="#fff" opacity={0.55} stroke="#e7d6b8" strokeWidth={4} />
          <rect x={120} y={215} width={940} height={620} rx={44} fill="url(#vg-sang)" opacity={0.4} />
        </g>
        {o.map(({i, x, y}) => {
          const p = hien(t, b + 0.25 + i * 0.03, 0.4);
          const idx10 = SANG_10.indexOf(i);
          const idx2 = SANG_THEM.indexOf(i);
          const s10 = idx10 >= 0 ? hien(t, tSo + idx10 * 0.07, 0.35) : 0;
          const s2 = idx2 >= 0 ? hien(t, t30 + idx2 * 0.1, 0.35) : 0;
          const on = Math.max(s10, s2);
          return (
            <g key={i} transform={`translate(${x} ${y + 14 * (1 - p)}) scale(${1 + 0.18 * on})`} opacity={p}>
              <NguoiKyHieu s={0.95} mau={s10 > 0.01 ? CAM : s2 > 0.01 ? '#f6b27a' : '#9fb4cc'} vien={s10 > 0.01 ? '#c9531a' : s2 > 0.01 ? '#d98c4a' : '#7f95b0'} sang={0.6 * on} />
              {idx2 >= 0 && s2 > 0.3 && <circle cy={-52} r={52} fill="none" stroke={CAM} strokeWidth={3} strokeDasharray="5 7" opacity={s2} />}
            </g>
          );
        })}
      </Svg>
      <The t={t} at={tSo - 0.1} x={1090} y={260} w={730} h={250}>
        <Chu text={C.a_so25} co={72} dam={900} mau={CAM} />
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18}}>
          <svg width={68} height={68} viewBox="-50 -50 100 100">
            <IconDiaCau t={t} />
          </svg>
          <Chu text={C.a_nguoiLon} co={40} dam={800} />
        </div>
      </The>
      <Nhan t={t} at={tPhoBien} x={1455} y={640} text={C.a_phoBienNhat} co={40} nen={NAVY} />
      <Nguon t={t} at={tSo + 0.5} text={`${C.a_nguon1} ${C.a_nguon2}`} y={858} />
    </>
  );
};

/* ---------------- c1-5: tin tốt, ba trạm lối sống quanh gan 2D ---------------- */
const TRAM: {x: number; y: number; r: number; at: number; mau: string; nhan: string; icon: ReactNode; yNhan: number}[] = [
  {x: 360, y: 520, r: 96, at: 0.39, mau: '#e9863a', nhan: C.a_anUong, icon: <IconDiaAn s={1.5} />, yNhan: 660},
  {x: 1560, y: 520, r: 96, at: 1.33, mau: '#2f6fa8', nhan: C.a_vanDong, icon: <IconGiay s={1.4} />, yNhan: 660},
  {x: 960, y: 770, r: 84, at: 2.51, mau: '#3d8b4f', nhan: C.a_hanCheRuouBia, icon: <IconLyRuou s={1.3} />, yNhan: 770},
];

const c15: Bang = ({t, b, k}) => {
  const m = 1 - 0.18 * hien(t, b + 0.5, 0.9) - 0.18 * hien(t, b + 1.45, 0.9) - 0.16 * hien(t, b + 2.6, 1.0);
  const tTot = k('tin');
  const tThien = k('thiện');
  const phap = 1 + 0.012 * Math.sin(t * 1.6);
  return (
    <>
      <Svg>
        <HaoQuang x={960} y={470} r={520} op={0.5 + 0.35 * hien(t, b + 2.6, 1.2)} />
        <Bui t={t} so={22} x0={120} x1={1800} y0={150} y1={880} mau="#fff6dc" r={5} op={0.75} seed={23} toc={10} />
        <Be x={960} y={655} r={300} op={0.9} />
        <g transform={`translate(960 490) scale(${phap})`}>
          <GanVe s={1.05} mo={m} sang={0.3 + 0.5 * hien(t, b + 2.6, 1.2)} />
        </g>
        {TRAM.map((s, i) => {
          const at = b + s.at;
          const pop = hien(t, at, 0.45);
          return (
            <g key={i}>
              {i < 2 && <MuiTen t={t} at={at + 0.15} x1={i === 0 ? s.x + 110 : s.x - 110} y1={s.y} x2={i === 0 ? 700 : 1220} y2={s.y - 30} cong={i === 0 ? -24 : 24} mau={s.mau} w={9} d={0.55} />}
              {i === 2 && <path d="M 960 686 V 652" stroke={s.mau} strokeWidth={9} strokeLinecap="round" opacity={pop} />}
              <NhomNay t={t} at={at} cx={s.x} cy={s.y}>
                <circle cx={s.x} cy={s.y + 8} r={s.r} fill="#3a2614" opacity={0.14} />
                <circle cx={s.x} cy={s.y} r={s.r} fill="#fffdf8" stroke={s.mau} strokeWidth={9} />
                <circle cx={s.x} cy={s.y} r={s.r - 14} fill="none" stroke={s.mau} strokeWidth={3} strokeDasharray="4 11" opacity={0.5} />
                <g transform={`translate(${s.x} ${s.y})`}>{s.icon}</g>
              </NhomNay>
            </g>
          );
        })}
        <Sao x={760} y={350} t={t} at={b + 0.6} />
        <Sao x={1170} y={380} t={t} at={b + 1.6} r={22} />
        <Sao x={960} y={310} t={t} at={b + 2.75} r={26} />
      </Svg>
      {TRAM.map((s, i) => (
        <Nhan key={i} t={t} at={b + s.at + 0.1} x={i === 2 ? s.x + 290 : s.x} y={s.yNhan} text={s.nhan} co={40} nen={s.mau} />
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 76, color: XANH_LA, opacity: hien(t, tTot, 0.5)}}>{C.a_tinTot}</div>
      <Nhan t={t} at={tThien} x={960} y={284} text={C.a_coTheCaiThien} co={42} nen={XANH_LA} />
    </>
  );
};

export const BANG_A1: Record<string, Bang> = {
  'c1-1': c11,
  'c1-2': c12,
  'c1-3': c13,
  'c1-4': c14,
  'c1-5': c15,
};
