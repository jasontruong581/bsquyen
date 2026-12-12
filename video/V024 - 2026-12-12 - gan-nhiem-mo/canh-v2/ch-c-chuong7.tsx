/* Chương 7 "Khi nào cần đi khám hoặc cấp cứu" (c7-1 … c7-6) của V024: CHƯƠNG NGHIÊM. Bảng thông tin nền kem trầm (chủ kênh đã chấp nhận hơi giống slide), máy quay gần đứng (trôi 1-2%), KHÔNG SFX cả chương, nhạc đã hạ trong bảng nhạc.
   Hai tình huống. 1: đã chẩn đoán xơ gan (c7-2 lá gan + kính lúp + đường chỉ "theo dõi định kỳ" qua bốn mốc hẹn; thẻ nhỏ "Tầm soát ung thư gan", không hình tế bào lạ; c7-3 đèn cảnh báo cam đất nhấp nháy mềm và bốn dấu hiệu hiện riêng từng cái,
   "ra máu" chỉ bằng chữ và một giọt cam đất nhỏ, không biểu tượng phân; "đừng chờ hẹn tái khám" bằng mũi tên đi ngay) rồi c7-4 hành động: cơ sở y tế và "115" cùng xe cấp cứu trượt vào. 2: chưa từng kiểm tra gan (c7-5 bốn biểu tượng nhỏ, ba chấm tới "Hỏi bác sĩ"); c7-6 mệt, tức bụng trên bên phải, nền ấm hơn.
   Mỗi đoạn nặng có tin tốt hoặc hành động liền sau: "phát hiện sớm" (dấu tích xanh) sau xơ gan; mũi tên đi ngay rồi "115" sau dấu hiệu cấp cứu. Không hình cơ thể thật (áo gile nét mực), không virus, không nhân vật, không đỏ báo động. Mọi mốc ở ch-c-moc.ts (tuKhoa). */
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {Layer, MAU_TG, smooth, TheGioiDefs, tron} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {DauTich, IconChat, IconLuLan, IconPhongCC, IconXetNghiem, O} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-d-ve';
import {CAM_NHAT, DenCanhBao, IconBongChuong, IconDenVang, IconGiotCam, IconLich, IconXeCC} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/ch-c-ve';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {AoGile, DongHoHuyetAp, DongHoKim, GiotDuong, OngMoMau} from './bieu-tuong-gan-mo';
import {cam7, gianHien, HOME7, NHAN7, nhipDen, T7} from './ch-c-moc';
import {IconPinYeu, KinhLup} from './ch-c-vat';
import {CHU_C} from './chu-c';
import {LaGanMo} from './vat-mo';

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
const NhanKhe = ({t, id, x, y, size = 66, text}: {t: number; id: string; x: number; y: number; size?: number; text: string}) => {
  const a = hienNhan(t, id);
  if (a <= 0.01) return null;
  return (
    <g opacity={Math.min(1, a)} transform={`translate(0 ${(1 - Math.min(1, a)) * 14})`}>
      <Chu x={x} y={y} size={size} text={text} />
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
      <linearGradient id="c7k-tuong" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={tron('#efddc5', '#f7e2c6', am)} />
        <stop offset="1" stopColor={tron('#e3caad', '#f0cfa6', am)} />
      </linearGradient>
    </defs>
    <rect x={-500} y={-400} width={2920} height={1900} fill="url(#c7k-tuong)" />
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

export const Chuong7 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  const cam = cam7(t);
  const am = smooth((t - (T7.c76 - 0.3)) / 1.2);
  const fade = (tu: number, den = Infinity) => Math.min(1, pop(t, tu)) * (1 - smooth((t - (den - 0.4)) / 0.4));

  /* c7-1: hai tình huống */
  const aT1 = fade(T7.c71 + 0.3, T7.c72 - 0.1);
  const aT2 = fade(T7.hai + 0.15, T7.c72 - 0.1);

  /* c7-2: đã chẩn đoán xơ gan, theo dõi định kỳ */
  const f2 = 1 - smooth((t - (T7.c73 - 0.45)) / 0.4);
  const aChip1 = fade(T7.thuNhat, T7.c74 - 0.15);
  const aGan = fade(T7.xoGan - 0.5) * f2;
  const kinh = smooth((t - (T7.theoDoi - 0.15)) / 0.9);
  const soiVe = smooth((t - (T7.theoDoi - 0.05)) / 1.9);
  const lich = [0, 1, 2, 3].map((i) => fade(T7.theoDoi + 0.1 + i * 0.4) * f2);
  const aTich = fade(T7.som - 0.1) * f2;

  /* c7-3: bốn dấu hiệu cấp cứu, đừng chờ hẹn */
  const f3 = smooth((t - (T7.c73 - 0.15)) / 0.5) * (1 - smooth((t - (T7.c74 - 0.45)) / 0.4));
  const lampOn = smooth((t - T7.neu) / 0.5) * f3;
  const dauHieu: {id: string; tu: number; x: number; icon: ReactNode; text: string}[] = [
    {id: 'vangDa', tu: T7.vangDa, x: 700, icon: <IconDenVang />, text: CHU_C.c_vangDa},
    {id: 'bungChuong', tu: T7.bung, x: 970, icon: <IconBongChuong />, text: CHU_C.c_bungChuong},
    {id: 'luLan', tu: T7.lu, x: 1240, icon: <IconLuLan />, text: CHU_C.c_luLan},
    {id: 'raMau', tu: T7.non, x: 1510, icon: <IconGiotCam />, text: CHU_C.c_raMau},
  ];
  const lichMo = 1 - 0.65 * smooth((t - T7.dung) / 0.5);
  const muiLich = smooth((t - (T7.dung + 0.1)) / 0.6);
  const aLich3 = fade(T7.neu + 0.2) * f3;
  const dim = 1 - 0.45 * smooth((t - (T7.dung + 0.1)) / 0.5);

  /* c7-4: đến cơ sở y tế, 115 */
  const aCoSo = fade(T7.den - 0.1, T7.c75 - 0.2);
  const aXe = smooth((t - T7.neuNang) / 0.9);
  const xeX = L(2150, 1260, aXe);
  const a115 = fade(T7.goi, T7.c75 - 0.2);
  const muiVao = smooth((t - (T7.den + 0.05)) / 0.5) * (1 - smooth((t - (T7.c75 - 0.5)) / 0.3));

  /* c7-5: chưa từng kiểm tra gan */
  const aChip2 = fade(T7.thuHai, T7.c76 - 0.3);
  const cell5 = [
    {tu: T7.tieuDuong, x: 400},
    {tu: T7.beoBung, x: 700},
    {tu: T7.moMau, x: 1000},
    {tu: T7.menGan, x: 1300},
  ];
  const f5 = 1 - smooth((t - (T7.c76 - 0.35)) / 0.35);
  const cham = [0, 1, 2].map((i) => fade(T7.hoi5 - 0.55 + i * 0.16, T7.c76 - 0.2));

  /* c7-6: mệt, tức bụng, hỏi bác sĩ */
  const lui = smooth((t - (T7.hay - 0.1)) / 0.7);
  const aChat = fade(T7.hoi6 - 0.1);
  const aTich6 = fade(T7.hoi6 + 0.9);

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
              <LaGanMo x={10} y={30} w={290} t={t} mo={0} muc={4} />
              <KinhLup x={110} y={-10} r={70} />
            </g>
          )}
          {aT2 > 0.01 && (
            <g transform={`translate(1380 600) scale(${aT2})`} opacity={Math.min(1, aT2)}>
              <rect x={-330} y={-220} width={660} height={440} rx={34} fill={KEM} stroke={N} strokeWidth={5.5} />
              <circle cx={-250} cy={-150} r={40} fill={N} />
              <text x={-250} y={-132} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={KEM}>
                {CHU_C.c_so2}
              </text>
              <GiotDuong x={-95} y={70} s={1.5} t={t} />
              <DongHoHuyetAp x={95} y={0} r={66} kim={0.75} />
            </g>
          )}
          <NhanKhe t={t} id="haiTinhHuong" x={960} y={310} size={84} text={CHU_C.c_haiTinhHuong} />

          {/* chip 1 (c7-2 đến c7-3) */}
          <Chip a={aChip1} so={CHU_C.c_so1} text={CHU_C.c_daXoGan} mau="#f3e3c6" w={900} />

          {/* c7-2: lá gan, kính lúp, đường chỉ theo dõi định kỳ, thẻ tầm soát */}
          {f2 > 0.01 && aGan > 0.01 && (
            <g opacity={f2}>
              <LaGanMo x={520} y={640} w={400} t={t} mo={0} muc={4} op={Math.min(1, aGan)} />
              <KinhLup x={L(1010, 560, kinh)} y={L(560, 610, kinh)} r={86} op={kinh} />
              {soiVe > 0.01 && (
                <g>
                  <path d="M 780 700 H 1700" stroke="#5FB5AA" strokeWidth={7} strokeLinecap="round" strokeDasharray="2 18" pathLength={1} opacity={0.9} style={{strokeDashoffset: 0}} />
                  <path d={`M 780 700 H ${L(780, 1700, soiVe)}`} stroke="#5FB5AA" strokeWidth={9} strokeLinecap="round" />
                </g>
              )}
              {lich.map((a, i) => (
                <g key={i} transform={`translate(${960 + i * 230} 700) scale(${1.15 * a})`} opacity={Math.min(1, a)}>
                  <IconLich />
                </g>
              ))}
              {aTich > 0.01 && (
                <g transform={`translate(1690 560) scale(${aTich})`}>
                  <DauTich k={1.6} />
                </g>
              )}
            </g>
          )}
          {hienNhan(t, 'theoDoi') > 0.01 && <NhanKhe t={t} id="theoDoi" x={1240} y={838} size={64} text={CHU_C.c_theoDoi} />}
          {hienNhan(t, 'tamSoat') > 0.01 && (
            <g opacity={Math.min(1, hienNhan(t, 'tamSoat'))} transform={`translate(0 ${(1 - Math.min(1, hienNhan(t, 'tamSoat'))) * 14})`}>
              <rect x={895} y={772} width={690} height={92} rx={46} fill="#fffaf0" stroke={N} strokeWidth={5} />
              <Chu x={1240} y={836} size={54} text={CHU_C.c_tamSoat} />
            </g>
          )}

          {/* c7-3: đèn cảnh báo cam đất nhạt và bốn dấu hiệu hiện từng cái */}
          {f3 > 0.01 && t >= T7.c73 - 0.1 && (
            <g opacity={f3}>
              <g transform="translate(360 600) scale(2.3)">
                <DenCanhBao on={lampOn} pha={nhipDen(t)} />
              </g>
              {dauHieu.map((d) => {
                const a = fade(d.tu - 0.1);
                const noi = t >= nhan(d.id).tu && t < nhan(d.id).den;
                return (
                  <O2 key={d.id} x={d.x} y={600} w={240} s={a * (noi ? 1.06 : 1)} op={a * (noi ? 1 : dim)} sang={noi ? 1 : 0}>
                    <g transform="scale(2.1)">{d.icon}</g>
                  </O2>
                );
              })}
              {dauHieu.map((d) => (
                <NhanKhe key={d.id} t={t} id={d.id} x={1105} y={832} size={d.id === 'luLan' ? 58 : 66} text={d.text} />
              ))}
              {aLich3 > 0.01 && (
                <g>
                  <g transform={`translate(360 790) scale(${1.15 * aLich3})`} opacity={lichMo * Math.min(1, aLich3)}>
                    <IconLich />
                  </g>
                  <Mui x0={215} y0={755} x1={485} y1={755} ve={muiLich} mau="#5FB5AA" />
                </g>
              )}
            </g>
          )}

          {/* c7-4: đến cơ sở y tế ngay, nặng thì gọi 115 */}
          {aCoSo > 0.01 && (
            <g>
              <g transform={`translate(640 560) scale(${aCoSo * 3.8})`} opacity={Math.min(1, aCoSo)}>
                <IconPhongCC />
              </g>
              <Mui x0={215} y0={560} x1={360} y1={560} ve={muiVao} mau="#5FB5AA" />
            </g>
          )}
          {a115 > 0.01 && (
            <g opacity={Math.min(1, a115)} transform={`translate(0 ${(1 - Math.min(1, a115)) * 20})`}>
              <text x={1260} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={290} fill={CAM_NHAT} stroke={KEM} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">
                {CHU_C.c_115}
              </text>
            </g>
          )}
          {aXe > 0.01 && t < T7.c75 - 0.1 && (
            <g transform={`translate(${xeX} 740) scale(2.5)`} opacity={1 - smooth((t - (T7.c75 - 0.5)) / 0.4)}>
              <IconXeCC sang={nhipDen(t)} />
            </g>
          )}

          {/* c7-5: chưa từng kiểm tra gan: bốn biểu tượng, ba chấm tới "Hỏi bác sĩ" */}
          <Chip a={aChip2} so={CHU_C.c_so2} text={CHU_C.c_chuaKiemTra} mau="#e9e1cc" w={920} />
          {f5 > 0.01 && t >= T7.c75 - 0.1 && (
            <g opacity={f5}>
              {cell5.map((c, i) => {
                const a = fade(c.tu - 0.1);
                const noi = t >= c.tu && t < (cell5[i + 1]?.tu ?? T7.hoi5 - 0.3);
                return (
                  <O2 key={i} x={c.x} y={540} w={230} s={a} op={a} sang={noi ? 1 : 0}>
                    {i === 0 && <GiotDuong x={0} y={28} s={1.45} t={t} />}
                    {i === 1 && <DongHoKim x={0} y={0} r={66} kim={0.85} />}
                    {i === 2 && (
                      <g>
                        <OngMoMau x={-38} y={70} s={0.95} t={t} />
                        <DongHoHuyetAp x={38} y={-22} r={36} kim={0.8} />
                      </g>
                    )}
                    {i === 3 && (
                      <g transform="scale(2.0)">
                        <IconXetNghiem />
                      </g>
                    )}
                  </O2>
                );
              })}
              {cham.map((a, i) => (
                <circle key={i} cx={700 + i * 48} cy={806} r={11 * Math.min(1, a)} fill={N} opacity={Math.min(1, a)} />
              ))}
              <NhanKhe t={t} id="hoiBacSi5" x={1090} y={830} size={72} text={CHU_C.c_hoiBacSi} />
            </g>
          )}

          {/* c7-6: mệt và tức bụng trên bên phải: hai biểu tượng nhỏ mờ hiện rồi lùi; hỏi bác sĩ */}
          {t >= T7.c76 - 0.1 &&
            [
              {tu: T7.met, x: 780, icon: <IconPinYeu />, ghi: 'pin'},
              {tu: T7.tuc, x: 1140, icon: <AoGile x={0} y={92} s={0.62} diem={1} />, ghi: 'gile'},
            ].map((m, i) => {
              const a = fade(m.tu - 0.1);
              const y = L(470, 380, lui);
              const s = a * L(1, 0.62, lui);
              return (
                <O2 key={i} x={m.x} y={y} w={230} s={s} op={L(0.6, 0.35, lui) * a}>
                  {m.ghi === 'pin' ? <g transform="scale(1.8)">{m.icon}</g> : m.icon}
                </O2>
              );
            })}
          {aChat > 0.01 && (
            <g>
              <g transform={`translate(960 620) scale(${aChat * 3.1})`} opacity={Math.min(1, aChat)}>
                <IconChat />
              </g>
              {aTich6 > 0.01 && (
                <g transform={`translate(1130 500) scale(${aTich6})`}>
                  <DauTich k={1.6} />
                </g>
              )}
            </g>
          )}
          <NhanKhe t={t} id="hoiBacSi" x={960} y={838} size={72} text={CHU_C.c_hoiBacSi} />
        </Layer>
      </svg>
      <RuyBangChuong frame={frame} ten={nhanChuong(7)} batDau={khungBatDauChuong(7)} />
    </AbsoluteFill>
  );
};
