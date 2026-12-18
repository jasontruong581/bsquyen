/* Chương 7 "Khi nào cần đi khám hoặc cấp cứu" (c7-1 … c7-6) của V023: bảng thông tin nền kem trầm (chủ kênh chấp nhận hơi giống slide), máy quay gần đứng (trôi 1-2%), KHÔNG SFX cả chương.
   Cải thiện so với slide: biểu tượng hiện lần lượt đúng chữ khoá, đồng hồ 24 giờ có kim chạy, đèn cảnh báo cam đất nhạt nhấp nháy mềm, xe cấp cứu trượt vào, nền ấm hơn ở c7-6.
   Không hình cơ thể, không virus, không nhân vật; "ra máu" chỉ bằng chữ và một giọt cam đất nhỏ. Khung 1 (c7-2, c7-3): chưa tiêm vắc-xin → đi khám trong 24 giờ.
   Khung 2 (c7-4, c7-5): đã mang virus hoặc xơ gan, bốn dấu hiệu hiện riêng từng cái → đến cơ sở y tế ngay, nặng thì gọi 115. c7-6: hỏi bác sĩ. Mọi mốc ở ch-c-moc.ts (tuKhoa). */
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {Layer, MAU_TG, smooth, TheGioiDefs, tron} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {DauTich, IconChat, IconLuLan, IconPhongCC, IconXetNghiem, O} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-d-ve';
import {khungBatDauChuong, RuyBangChuong, nhanChuong, type KheProps} from './day-du-chung';
import {CHU_C} from './chu-c';
import {cam7, gianHien, HOME7, NHAN7, nhipDen, T7} from './ch-c-moc';
import {CAM_NHAT, DenCanhBao, IconBongChuong, IconDenVang, IconGiotCam, IconGiotTim, IconHaiTim, IconLich, IconLo, IconOngTiem, IconXeCC} from './ch-c-ve';
import {IconPhaoGan} from './ch-c-vat';

const N = MAU_TG.navy;
const KEM = '#fffdf6';
const pop = (t: number, tu: number) => Math.min(1.06, popScale(t - tu));
const L = (a: number, b: number, p: number) => a + (b - a) * p;
const nhan = (id: string) => NHAN7.find((n) => n.id === id)!;
const hienNhan = (t: number, id: string) => gianHien(t, nhan(id).tu, nhan(id).den) * Math.min(1, pop(t, nhan(id).tu));

/* ---------- chữ ---------- */
const Chu = ({x, y, size, text, mau = N, anchor = 'middle'}: {x: number; y: number; size: number; text: string; mau?: string; anchor?: 'start' | 'middle' | 'end'}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={size} fill={mau} stroke={KEM} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">
    {text}
  </text>
);
/** nhãn trong một khe cố định: nảy lên khi tới giờ, mờ khi hết */
const NhanKhe = ({t, id, x, y, size = 66, mau = N}: {t: number; id: string; x: number; y: number; size?: number; mau?: string}) => {
  const a = hienNhan(t, id);
  if (a <= 0.01) return null;
  return (
    <g opacity={Math.min(1, a)} transform={`translate(0 ${(1 - Math.min(1, a)) * 14})`}>
      <Chu x={x} y={y} size={size} text={CHU_C[`c_${id}` as keyof typeof CHU_C] ?? ''} mau={mau} />
    </g>
  );
};
const O2 = ({x, y, w = 250, s = 1, op = 1, sang = 0, children}: {x: number; y: number; w?: number; s?: number; op?: number; sang?: number; children: ReactNode}) => {
  if (op <= 0.01 || s <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, op)}>
      <O w={w} h={w} sang={sang}>
        {children}
      </O>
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
const Chip = ({a, so, text, mau, w}: {a: number; so: string; text: string; mau: string; w: number}) => {
  if (a <= 0.01) return null;
  return (
    <g transform={`translate(190 268) scale(${Math.min(1.04, a)})`} opacity={Math.min(1, a)}>
      <rect x={0} y={-48} width={w} height={96} rx={48} fill={mau} stroke={N} strokeWidth={5.5} />
      <circle cx={48} cy={0} r={34} fill={N} />
      <text x={48} y={19} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={KEM}>
        {so}
      </text>
      <text x={104} y={20} fontFamily={FONT} fontWeight={800} fontSize={52} fill={N}>
        {text}
      </text>
    </g>
  );
};

/* ---------- nền: tường tông trầm, ấm dần ở c7-6; bảng gỗ ở lớp chủ thể ---------- */
const NenTuong = ({am}: {am: number}) => (
  <g>
    <defs>
      <linearGradient id="c7-tuong" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={tron('#efddc5', '#f7e2c6', am)} />
        <stop offset="1" stopColor={tron('#e3caad', '#f0cfa6', am)} />
      </linearGradient>
    </defs>
    <rect x={-500} y={-400} width={2920} height={1900} fill="url(#c7-tuong)" />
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
    <rect x={132} y={176} width={1684} height={740} rx={46} fill="#3b2a1e" opacity={0.16} />
    <rect x={118} y={158} width={1684} height={740} rx={46} fill="#d9b27a" stroke={N} strokeWidth={6.5} />
    <rect x={142} y={182} width={1636} height={692} rx={32} fill="#fff8ea" stroke={N} strokeWidth={4} />
    <circle cx={960} cy={158} r={13} fill="#b98a4e" stroke={N} strokeWidth={4.5} />
  </g>
);

/* ---------- đồng hồ 24 giờ có kim chạy ---------- */
const DongHo24 = ({quet}: {quet: number}) => {
  const goc = quet * 360;
  const x = 170 * Math.sin((goc * Math.PI) / 180);
  const y = -170 * Math.cos((goc * Math.PI) / 180);
  return (
    <g>
      <circle r={206} fill={KEM} stroke={N} strokeWidth={6.5} />
      {Array.from({length: 24}, (_, i) => (
        <path key={i} d="M 0 -186 V -166" transform={`rotate(${i * 15})`} stroke={N} strokeWidth={i % 6 ? 3.5 : 8} strokeLinecap="round" />
      ))}
      {quet > 0.003 && (quet >= 0.995 ? <circle r={170} fill="#8fd0a8" opacity={0.7} /> : <path d={`M 0 0 L 0 -170 A 170 170 0 ${quet > 0.5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`} fill="#8fd0a8" opacity={0.7} />)}
      <g transform={`rotate(${goc})`}>
        <path d="M 0 0 V -166" stroke={N} strokeWidth={11} strokeLinecap="round" />
      </g>
      <circle r={16} fill={N} />
    </g>
  );
};

export const Chuong7 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  const cam = cam7(t);
  const am = smooth((t - (T7.c76 - 0.3)) / 1.2);
  const fade = (tu: number, den = Infinity) => Math.min(1, pop(t, tu)) * (1 - smooth((t - (den - 0.4)) / 0.4));

  /* c7-1: hai tình huống */
  const aT1 = fade(T7.c71 + 0.3, T7.c72 - 0.1);
  const aT2 = fade(T7.hai + 0.15, T7.c72 - 0.1);

  /* khung 1 (c7-2, c7-3) */
  const f1 = 1 - smooth((t - (T7.c74 - 0.45)) / 0.4);
  const aChip1 = fade(T7.thuNhat, T7.c74 - 0.15);
  const p3 = smooth((t - (T7.c73 + 0.1)) / 0.7);
  const cellT = [T7.mau, T7.kim, T7.quanHe, T7.chuaTiem];
  const cell0 = [495, 805, 1115, 1425];
  const cell1 = [[300, 470], [440, 470], [300, 610], [440, 610]];
  const quet = smooth((t - (T7.gio24 - 1.05)) / 1.5);
  const aDongHo = fade(T7.c73 + 0.9);
  const aToa = fade(T7.kham - 0.1);
  const aLo1 = fade(T7.tiem - 0.05);
  const aLo2 = fade(T7.khangThe - 0.05);
  const aTick = fade(T7.ngan + 0.2);

  /* khung 2 (c7-4, c7-5) */
  const aChip2 = fade(T7.daMang - 0.05, T7.c75 - 0.3);
  const f2 = 1 - smooth((t - (T7.c75 - 0.35)) / 0.35);
  const lampOn = smooth((t - T7.neu) / 0.5) * f2;
  const dauHieu: {id: string; tu: number; x: number; icon: ReactNode}[] = [
    {id: 'vangDa', tu: T7.vang, x: 700, icon: <IconDenVang />},
    {id: 'bungChuong', tu: T7.bung, x: 970, icon: <IconBongChuong />},
    {id: 'luLan', tu: T7.lu, x: 1240, icon: <IconLuLan />},
    {id: 'raMau', tu: T7.non, x: 1510, icon: <IconGiotCam />},
  ];
  const aLich = fade(T7.neu + 0.2, T7.c75 - 0.3);
  const lichMo = 1 - 0.65 * smooth((t - T7.dung) / 0.5);
  const muiLich = smooth((t - (T7.dung + 0.1)) / 0.6);

  /* c7-5 */
  const aCoSo = fade(T7.den - 0.2, T7.c76 - 0.2);
  const aXe = smooth((t - T7.goi) / 0.8);
  const xeX = L(2150, 1230, aXe);
  const a115 = fade(T7.so115 - 0.1, T7.c76 - 0.2);

  /* c7-6 */
  const mo6: {tu: number; icon: ReactNode}[] = [
    {tu: T7.xetNghiem, icon: <IconXetNghiem />},
    {tu: T7.tiem6, icon: <IconLo net />},
    {tu: T7.met, icon: <IconPhaoGan loai="met" />},
    {tu: T7.chan, icon: <IconPhaoGan loai="chan" />},
    {tu: T7.vang6, icon: <IconDenVang />},
    {tu: T7.nuoc, icon: <IconPhaoGan loai="nuoc" />},
  ];
  const lui = smooth((t - (T7.hay - 0.1)) / 0.7);
  const aChat = fade(T7.hoi - 0.1);
  const aTich6 = fade(T7.hoi + 0.9);

  return (
    <AbsoluteFill style={{background: '#e9d4b8'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <Layer cam={cam} f={0.15} home={HOME7}>
          <NenTuong am={am} />
        </Layer>
        <Layer cam={cam} f={0.4} home={HOME7}>
          <NenXa7 />
        </Layer>
        <Layer cam={cam} f={1} home={HOME7}>
          <Bang />

          {/* c7-1: hai tình huống */}
          {aT1 > 0.01 && (
            <g transform={`translate(540 600) scale(${aT1})`} opacity={Math.min(1, aT1)}>
              <rect x={-330} y={-220} width={660} height={440} rx={34} fill={KEM} stroke={N} strokeWidth={5.5} />
              <circle cx={-250} cy={-150} r={40} fill={N} />
              <text x={-250} y={-132} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={KEM}>
                {CHU_C.c_so1}
              </text>
              <g transform="translate(20 10) scale(3.2)">
                <IconLo net />
              </g>
            </g>
          )}
          {aT2 > 0.01 && (
            <g transform={`translate(1380 600) scale(${aT2})`} opacity={Math.min(1, aT2)}>
              <rect x={-330} y={-220} width={660} height={440} rx={34} fill={KEM} stroke={N} strokeWidth={5.5} />
              <circle cx={-250} cy={-150} r={40} fill={N} />
              <text x={-250} y={-132} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={KEM}>
                {CHU_C.c_so2}
              </text>
              <g transform="translate(20 22) scale(2.7)">
                <DenCanhBao on={0.35} pha={0.5 + 0.5 * Math.sin(t * 3)} />
              </g>
            </g>
          )}
          <NhanKhe t={t} id="haiTinhHuong" x={960} y={310} size={84} />

          {/* khung 1: chưa tiêm vắc-xin → đi khám trong 24 giờ */}
          {f1 > 0.01 && (
            <g opacity={f1}>
              <Chip a={aChip1} so={CHU_C.c_so1} text={CHU_C.c_chuaTiem} mau="#ffe3a8" w={760} />
              {cellT.map((tu, i) => {
                const a = fade(tu - 0.1);
                const x = L(cell0[i], cell1[i][0], p3);
                const y = L(560, cell1[i][1], p3);
                const s = L(1, 0.46, p3);
                return (
                  <O2 key={i} x={x} y={y} s={a * s} op={a} sang={t >= tu && t < (cellT[i + 1] ?? T7.c73) ? 1 : 0}>
                    <g transform="scale(2.0)">{[<IconGiotTim key="a" />, <IconOngTiem key="b" />, <IconHaiTim key="c" />, <IconLo key="d" net />][i]}</g>
                  </O2>
                );
              })}
              <Mui x0={560} y0={540} x1={690} y1={540} ve={smooth((t - (T7.c73 + 0.5)) / 0.4)} />
              {aDongHo > 0.01 && (
                <g transform={`translate(985 560) scale(${aDongHo})`} opacity={Math.min(1, aDongHo)}>
                  <DongHo24 quet={quet} />
                </g>
              )}
              <NhanKhe t={t} id="gio24" x={985} y={850} size={78} mau={CAM_NHAT} />
              {aToa > 0.01 && (
                <g transform={`translate(1470 440) scale(${aToa * 3.2})`} opacity={Math.min(1, aToa)}>
                  <IconPhongCC />
                </g>
              )}
              <O2 x={1370} y={730} w={190} s={aLo1} op={aLo1}>
                <g transform="scale(1.7)">
                  <IconLo />
                </g>
              </O2>
              <O2 x={1580} y={730} w={190} s={aLo2} op={aLo2}>
                <g transform="scale(1.7)">
                  <IconLo mau="#8ED0C6" manh />
                </g>
              </O2>
              {aTick > 0.01 && (
                <g transform={`translate(1640 420) scale(${aTick})`}>
                  <DauTich k={1.7} />
                </g>
              )}
            </g>
          )}

          {/* khung 2: bốn dấu hiệu */}
          {f2 > 0.01 && t >= T7.c74 - 0.1 && (
            <g opacity={f2}>
              <Chip a={aChip2} so={CHU_C.c_so2} text={CHU_C.c_daMangVirus} mau="#f7d3b4" w={960} />
              <g transform="translate(340 600) scale(2.5)">
                <DenCanhBao on={lampOn} pha={nhipDen(t)} />
              </g>
              {dauHieu.map((d) => {
                const a = fade(d.tu - 0.1);
                const noi = t >= nhan(d.id).tu && t < nhan(d.id).den;
                return (
                  <O2 key={d.id} x={d.x} y={600} w={240} s={a * (noi ? 1.06 : 1)} op={a} sang={noi ? 1 : 0}>
                    <g transform="scale(2.1)">{d.icon}</g>
                  </O2>
                );
              })}
              {dauHieu.map((d) => (
                <NhanKhe key={d.id} t={t} id={d.id} x={1105} y={850} size={68} />
              ))}
              {aLich > 0.01 && (
                <g>
                  <g transform={`translate(340 800) scale(${1.25 * aLich})`} opacity={lichMo * Math.min(1, aLich)}>
                    <IconLich />
                  </g>
                  <Mui x0={200} y0={765} x1={470} y1={765} ve={muiLich} mau="#5FB5AA" />
                </g>
              )}
            </g>
          )}

          {/* c7-5: đến cơ sở y tế ngay, nặng thì gọi 115 */}
          {aCoSo > 0.01 && (
            <g transform={`translate(560 540) scale(${aCoSo * 3.8})`} opacity={Math.min(1, aCoSo)}>
              <IconPhongCC />
            </g>
          )}
          <NhanKhe t={t} id="denCoSo" x={560} y={840} size={62} />
          {a115 > 0.01 && (
            <g opacity={Math.min(1, a115)} transform={`translate(0 ${(1 - Math.min(1, a115)) * 20})`}>
              <text x={1230} y={580} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={290} fill={CAM_NHAT} stroke={KEM} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">
                {CHU_C.c_115}
              </text>
            </g>
          )}
          {aXe > 0.01 && t < T7.c76 - 0.1 && (
            <g transform={`translate(${xeX} 730) scale(2.5)`} opacity={1 - smooth((t - (T7.c76 - 0.5)) / 0.4)}>
              <IconXeCC sang={nhipDen(t)} />
            </g>
          )}

          {/* c7-6: chưa xét nghiệm hay tiêm, hoặc triệu chứng nhẹ: mờ hiện rồi lùi; hỏi bác sĩ */}
          {t >= T7.c76 - 0.1 &&
            mo6.map((m, i) => {
              const a = fade(m.tu - 0.1);
              const x = L(360 + i * 240, 360 + i * 240, lui);
              const y = L(470, 400, lui);
              const s = a * L(1, 0.62, lui);
              return (
                <O2 key={i} x={x} y={y} w={190} s={s} op={L(0.6, 0.35, lui) * a}>
                  <g transform="scale(1.65)">{m.icon}</g>
                </O2>
              );
            })}
          {aChat > 0.01 && (
            <g>
              <g transform={`translate(960 600) scale(${aChat * 3.3})`} opacity={Math.min(1, aChat)}>
                <IconChat />
              </g>
              {aTich6 > 0.01 && (
                <g transform={`translate(1130 500) scale(${aTich6})`}>
                  <DauTich k={1.6} />
                </g>
              )}
            </g>
          )}
          <NhanKhe t={t} id="hoiBacSi" x={960} y={850} size={72} />
        </Layer>
      </svg>
      <RuyBangChuong frame={frame} ten={nhanChuong(7)} batDau={khungBatDauChuong(7)} />
    </AbsoluteFill>
  );
};
