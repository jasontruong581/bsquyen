/* Bảng cảnh của khe A (Chương 0, 1, 8). Mỗi cảnh lời một bảng (ve-chung.tsx: ChuongBang), mốc theo lời bằng k('cụm'). Chữ ở chu-a.ts.
   Chương 0 (mở đầu) dựng ở đây: phòng khách có bốn người lớn, hai thẻ "cách phát hiện / việc làm được ngay", phòng khám với tờ kết quả siêu âm, gan 3D quay chậm.
   Chương 1 ở vat-a1.tsx, Chương 8 ở vat-a8.tsx. SFX của khe ở ch-a-sfx.ts: vật hiện đúng các mốc đó (giây kể từ đầu lời cảnh ghi cạnh mỗi mốc). */
import type {ReactNode} from 'react';
import {CanhBaChieu} from '../../src/dai/ba-chieu';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CHU_A as C} from './chu-a';
import {CanhGan, GAN_KHOE, tronTrangThai} from './gan-3d';
import {BANG_A1} from './vat-a1';
import {BANG_A8} from './vat-a8';
import {BanHoa, IconDauDo, IconDiaAn, IconGan, IconGiay, IconOngNghiem, IconTich, IconTim, KeSach, NguoiKyHieu, Sofa, Tham} from './vat-a';
import {CAM, CHU_PHU, FONT, NAVY, Nhan, NhomNay, Svg, TieuDe, hien, type Bang} from './ve-chung';
import {Bui, HaoQuang, NguoiDung, NhanMinhHoa, Phong, PhongBenh, TheThongTin, type NetMat, type Toc} from './ve-giau';

export {BANG_A1, BANG_A8};

const tho = (t: number, i = 0) => Math.sin(t * 1.7 + i * 1.3);

/* ---------------- c0-1: bốn người lớn, một người được tô sáng ---------------- */
type DongNguoi = {x: number; toc: Toc; ao: string; quan: string; s: number; mat: NetMat; vay?: boolean; kinh?: boolean};
const BON_NGUOI: DongNguoi[] = [
  {x: 320, toc: 'nam', ao: '#7fa7d4', quan: '#4f5d75', s: 0.86, mat: 'binh'},
  {x: 590, toc: 'nu', ao: '#e9a08f', quan: '#8a6a8f', s: 0.82, mat: 'vui', vay: true},
  {x: 860, toc: 'ong', ao: '#9cc68f', quan: '#6b5a46', s: 0.82, mat: 'binh', kinh: true},
  {x: 1120, toc: 'ba', ao: '#c9a2d6', quan: '#5b6b7f', s: 0.78, mat: 'vui'},
];
const SAN_CHAN = 872;
const NGUOI_SANG = 1;

const c01: Bang = ({t, b, k}) => {
  const tDem = b + 2.15; // snap "bốn"
  const tNhat = b + 3.43; // tick "ít nhất"
  const tTC = k('thường');
  const sang = hien(t, tNhat, 0.5);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" tuong="#f6e6cc" cuaSo={{x: 1440, y: 170, w: 300, h: 200}} cay={false} den={1100} />
        <g transform="translate(120 770)">
          <KeSach w={210} h={420} />
        </g>
        <g transform="translate(1770 800)">
          <BanHoa t={t} s={0.55} />
        </g>
        <g transform="translate(720 894)">
          <Tham w={1180} h={100} />
        </g>
        {BON_NGUOI.map((n, i) => {
          const p = hien(t, b + 0.1 + i * 0.22, 0.55);
          const yDau = SAN_CHAN - n.s * 526;
          const laSang = i === NGUOI_SANG;
          return (
            <g key={i}>
              {laSang && sang > 0 && <HaoQuang x={n.x} y={SAN_CHAN - n.s * 270} r={250} op={sang} />}
              {laSang && sang > 0 && <ellipse cx={n.x} cy={SAN_CHAN + 8} rx={110} ry={22} fill="none" stroke={CAM} strokeWidth={6} opacity={sang} />}
              <g transform={`translate(${n.x} ${SAN_CHAN + 26 * (1 - p)})`} opacity={p}>
                <NguoiDung s={n.s} toc={n.toc} ao={n.ao} quan={n.quan} vay={n.vay} kinh={n.kinh} mat={n.mat} tho={tho(t, i)} nghieng={0.6 * tho(t, i + 2)} tayT={[10 + 2 * tho(t, i), 8]} tayP={[10 - 2 * tho(t, i), 8]} />
              </g>
              {laSang && sang > 0 && (
                <g transform={`translate(${n.x} ${yDau - 46 + 5 * tho(t, 4)}) scale(${0.7 + 0.3 * sang})`} opacity={sang}>
                  <IconGan s={0.26} mo={0.85} sang={0.6} />
                  <path d="M -14 34 L 0 50 L 14 34" fill="none" stroke={CAM} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
            </g>
          );
        })}
        <NhomNay t={t} at={tDem} cx={720} cy={225}>
          <g>
            <rect x={420} y={158} width={600} height={150} rx={32} fill="#3a2614" opacity={0.12} transform="translate(0 10)" />
            <rect x={420} y={150} width={600} height={150} rx={32} fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => {
              const on = i === NGUOI_SANG && sang > 0;
              return (
                <g key={i} transform={`translate(${467 + i * 58} 264) scale(${on ? 1 + 0.1 * sang : 1})`}>
                  <NguoiKyHieu s={0.8} mau={on ? CAM : '#9fb4cc'} vien={on ? '#c9531a' : '#7f95b0'} />
                </g>
              );
            })}
            <text x={695} y={232} fontFamily={FONT} fontWeight={900} fontSize={66} fill={NAVY}>
              {C.a_motTrong4}
            </text>
            <text x={697} y={278} fontFamily={FONT} fontWeight={700} fontSize={36} fill={CHU_PHU}>
              {C.a_nguoiLonNho}
            </text>
          </g>
        </NhomNay>
      </Svg>
      <TheThongTin t={t} at={tTC} x={1290} y={430} w={520} tieuDe={C.a_thuongKhongTC} bieuTuong={<IconTich s={0.9} />} coTieuDe={38} mau="#3d8b4f" />
    </>
  );
};

/* ---------------- c0-2: hai thẻ "có cách phát hiện" và "việc làm được ngay" ---------------- */
const HinhThe = ({children}: {children: ReactNode}) => (
  <svg width={440} height={190} viewBox="-220 -80 440 190" style={{display: 'block', margin: '18px auto 0'}}>
    {children}
  </svg>
);

const c02: Bang = ({t, b, k}) => {
  const tCach = b + 2.8; // snap "phát hiện"
  const tViec = b + 4.91; // snap "chăm sóc"
  const tRat = k('rất');
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" tuong="#f7e8cf" cuaSo={{x: 780, y: 170, w: 360, h: 280}} cay={false} den={null} tranh={false} />
        <g transform="translate(960 800)">
          <Sofa w={780} />
        </g>
        <g transform="translate(960 906)">
          <Tham w={980} h={96} mau="#c9d8e8" vien="#9fb4cc" />
        </g>
        <g transform={`translate(960 ${892 + 14 * (1 - hien(t, b + 0.1, 0.6))})`} opacity={hien(t, b + 0.1, 0.6)}>
          <NguoiDung s={1.0} toc="nam" ao="#9cc68f" quan="#5b6b7f" mat="vui" tho={tho(t)} nghieng={0.7 * tho(t, 2)} tayT={[30 + 3 * tho(t, 1), 12]} tayP={[30 - 3 * tho(t, 1), 12]} />
        </g>
        <Bui t={t} so={26} x0={100} x1={1820} y0={140} y1={880} mau="#fff6dc" r={5} op={0.7} seed={3} toc={9} />
      </Svg>
      <Nhan t={t} at={tRat} x={960} y={232} text={C.a_ratPhoBien} nen={CAM} co={46} />
      <TheThongTin
        t={t} at={tCach} x={110} y={300} w={600} tieuDe={C.a_coCachPhatHien} mau="#2f6fa8" coTieuDe={42}
        bieuTuong={<IconDauDo s={0.8} />}
        dong={[
          {text: C.a_xetNghiemMau, at: tCach + 0.45},
          {text: C.a_sieuAm, at: tCach + 0.8},
        ]}
      >
        <HinhThe>
          <g transform="translate(-95 6)">
            <IconOngNghiem s={1.6} />
          </g>
          <g transform="translate(95 -4)">
            <IconDauDo s={1.4} />
          </g>
        </HinhThe>
      </TheThongTin>
      <TheThongTin
        t={t} at={tViec} x={1210} y={300} w={600} tieuDe={C.a_viecLamNgay} mau="#3d8b4f" coTieuDe={42}
        bieuTuong={<IconTich s={0.9} />}
        dong={[
          {text: C.a_anUongCanBang, at: tViec + 0.45},
          {text: C.a_vanDongMoiTuan, at: tViec + 0.8},
        ]}
      >
        <HinhThe>
          <g transform="translate(-95 10)">
            <IconDiaAn s={1.7} />
          </g>
          <g transform="translate(95 10)">
            <IconGiay s={1.7} />
          </g>
        </HinhThe>
      </TheThongTin>
    </>
  );
};

/* ---------------- c0-3: phòng khám, tờ kết quả siêu âm "Gan nhiễm mỡ" ---------------- */
const ToSieuAm = ({t, tLine}: {t: number; tLine: number}) => {
  const p = hien(t, tLine, 0.5);
  return (
    <g transform="translate(290 -380) rotate(5)">
      <rect x={-190} y={-220} width={380} height={440} rx={16} fill="#3a2614" opacity={0.16} transform="translate(9 12)" />
      <rect x={-190} y={-220} width={380} height={440} rx={16} fill="#fff" stroke="#d6dde3" strokeWidth={4} />
      <text x={0} y={-170} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill={NAVY}>
        {C.a_ketQuaSieuAm}
      </text>
      <path d="M -150 -146 H 150" stroke="#d6dde3" strokeWidth={4} />
      {/* ảnh siêu âm */}
      <path d="M -90 -126 L 90 -126 L 150 -20 Q 0 32 -150 -20 Z" fill="#2d3f55" />
      <ellipse cx={-10} cy={-62} rx={74} ry={30} fill="#7f93a8" opacity={0.7} />
      <ellipse cx={10} cy={-56} rx={50} ry={18} fill="#b4c3d1" opacity={0.65} />
      {Array.from({length: 26}, (_, i) => (
        <circle key={i} cx={-100 + ((i * 37) % 200)} cy={-112 + ((i * 53) % 80)} r={2.2} fill="#fff" opacity={0.4} />
      ))}
      {/* dòng kết quả */}
      <rect x={-166} y={100} width={332 * p} height={70} rx={10} fill="#f6d06a" opacity={0.85} />
      <text x={0} y={150} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={NAVY}>
        {C.a_tieuDe}
      </text>
      <path d="M -150 196 H 100" stroke="#d6dde3" strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

const c03: Bang = ({t, b, k}) => {
  const tTit = k('gan nhiễm mỡ');
  const tHai = k('hai chữ');
  const tBan = k('bạn');
  const tThan = k('người thân');
  const tDanh = k('dành');
  const hDanh = hien(t, tDanh, 0.6);
  return (
    <>
      <Svg>
        <PhongBenh t={t} san={780} manHinhX={1500} />
        <g transform="translate(900 894)">
          <Tham w={1100} h={96} mau="#cfe0d8" vien="#a9c4b8" />
        </g>
        <HaoQuang x={900} y={620} r={520} op={0.55 * hDanh} />
        {/* người cầm tờ kết quả: tờ giấy vẽ trước để bàn tay đè lên mép giấy */}
        {(() => {
          const p1 = hien(t, b + 0.15, 0.6);
          const p2 = hien(t, b + 0.4, 0.6);
          return (
            <>
              <g transform={`translate(600 ${870 + 20 * (1 - p1)}) scale(0.86)`} opacity={p1}>
                <ToSieuAm t={t} tLine={tHai} />
              </g>
              <g transform={`translate(600 ${870 + 20 * (1 - p1)})`} opacity={p1}>
                <NguoiDung s={0.86} toc="nam" ao="#7fa7d4" quan="#4f5d75" mat="binh" tho={tho(t)} tayT={[8, 6]} tayP={[40, 60]} nghieng={0.5 * tho(t, 1)} />
              </g>
              <g transform={`translate(1190 ${870 + 20 * (1 - p2)})`} opacity={p2}>
                <NguoiDung s={0.82} toc="nu" ao="#e9a08f" quan="#8a6a8f" vay mat="binh" tho={tho(t, 2)} tayT={[12, 8]} tayP={[12, 8]} nghieng={0.5 * tho(t, 3)} />
              </g>
            </>
          );
        })()}
        {/* tim nhỏ bay lên giữa hai người, lúc "dành cho bạn" */}
        {hDanh > 0 &&
          [0, 1, 2].map((i) => {
            const ph = (((t - tDanh) * 0.45 + i / 3) % 1 + 1) % 1;
            return (
              <g key={i} transform={`translate(${1040 + 30 * Math.sin(t * 2 + i * 2)} ${560 - 220 * ph}) scale(${0.5 + 0.3 * (1 - ph)})`} opacity={hDanh * (1 - ph)}>
                <IconTim />
              </g>
            );
          })}
        <Bui t={t} so={16} x0={200} x1={1700} y0={200} y1={860} mau="#fff" r={4} op={0.6} seed={5} toc={8} />
      </Svg>
      <TieuDe t={t} at={tTit} text={C.a_tieuDe} y={318} co={96} />
      <Nhan t={t} at={tBan} x={440} y={480} text={C.a_ban} co={38} nen={CAM} />
      <Nhan t={t} at={tThan} x={1400} y={490} text={C.a_nguoiThan} co={38} />
    </>
  );
};

/* ---------------- c0-4: gan 3D quay chậm, hai dòng chữ ---------------- */
const c04: Bang = ({t, b, e, k}) => {
  const u = smooth(clamp01((t - b) / (e - b - 0.6)));
  const tt = tronTrangThai(GAN_KHOE, {mo: 0.5, viem: 0, xo: 0, xoGan: 0}, u);
  const pVao = hien(t, b, 0.9);
  const tCau1 = k('không');
  const tCau2 = k('chỉ');
  return (
    <>
      <Svg>
        <HaoQuang x={960} y={440} r={420} op={0.9 * pVao} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={960} cy={440} r={290 + i * 70 + 8 * Math.sin(t * 0.8 + i)} fill="none" stroke="#e7d6b8" strokeWidth={3} strokeDasharray="6 16" opacity={0.7 - i * 0.2} />
        ))}
        <ellipse cx={960} cy={712} rx={300} ry={34} fill="url(#vg-bong)" opacity={pVao} />
        <ellipse cx={960} cy={706} rx={250} ry={24} fill="#fff3df" opacity={pVao} />
        <Bui t={t} so={22} x0={300} x1={1620} y0={180} y1={800} mau="#fff6dc" r={5} op={0.8} seed={9} toc={10} />
      </Svg>
      <div style={{position: 'absolute', inset: 0, opacity: pVao, transform: `scale(${0.92 + 0.08 * pVao})`, transformOrigin: '50% 45%'}}>
        <CanhBaChieu>
          <CanhGan t={t} tt={tt} cam={{d: 62, y: 6}} xoay={0.25 + 0.55 * Math.sin(t * 0.55)} viTri={[0, 3, 0]} s={0.82} />
        </CanhBaChieu>
      </div>
      <Svg>
        <text x={960} y={780} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill={CHU_PHU} opacity={hien(t, tCau1, 0.5)}>
          {C.a_khongDeSo}
        </text>
        <text x={960} y={868} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={80} fill={NAVY} opacity={hien(t, tCau2, 0.5)} transform={`translate(0 ${12 * (1 - hien(t, tCau2, 0.5))})`}>
          {C.a_chiDeHieu}
        </text>
        <path d="M 760 886 H 1160" stroke={CAM} strokeWidth={10} strokeLinecap="round" strokeDasharray="400" strokeDashoffset={400 * (1 - hien(t, tCau2 + 0.3, 0.6))} />
      </Svg>
      <NhanMinhHoa t={t} at={b + 1.2} x={70} y={850} />
    </>
  );
};

export const BANG_A0: Record<string, Bang> = {
  'c0-1': c01,
  'c0-2': c02,
  'c0-3': c03,
  'c0-4': c04,
};
