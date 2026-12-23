/* Bảng cảnh của khe C: Chương 3 "Cơ chế" (c3-1 … c3-8) và Chương 7 "Khi nào cần đi khám hoặc cấp cứu" (c7-1 … c7-6). Chữ ở chu-c.ts, bộ vật ở vat-c.tsx.
   Chương 3 kể bốn mức bằng CÙNG một bố cục để người xem so được: bên trái là cả lá gan 3D thật (BodyParts3D) đổi theo mức, giữa là vòng phóng to
   mô gan 3D (tiểu thùy, tế bào gan, giọt mỡ, tế bào viêm, sợi xơ) nối với một chấm trên lá gan, bên phải là thẻ mức theo lời; thang bốn mức ở chân
   vùng hình (vẽ trong ch-c.tsx, ngoài máy quay) tô sáng mức đang nói. c3-1 tách một lá gan thành bốn lá gan bốn mức; c3-5 lùi ra cả lá gan xơ;
   c3-6 là đường đi giữa các mức theo thời gian; c3-7 đi ngược từ mức 2 về mức 1; c3-8 gan giữa bốn vấn đề chuyển hoá.
   Chương 7 vẽ 2D: phòng, phòng khám, người hoàn chỉnh, ô dấu hiệu cảnh báo, thẻ 115. */
import type {ReactNode} from 'react';
import {CanhBaChieu} from '../../src/dai/ba-chieu';
import {CHU_C as C} from './chu-c';
import {CanhNhieuGan, GAN_KHOE, MUC_GAN, tronTrangThai, type TrangThaiGan} from './gan-3d';
import {GOC, TU_VIEM, type MayMo} from './mo-gan-3d';
import {BieuTuong, ChuGiaiLup, ChuThich, DayPhongTo, GanMuc2D, KhungGan3D, KinhLup, MAU_MUC, X_MUC, chieuLup} from './vat-c';
import {CAM, DO, FONT, NAVY, Svg, XANH_LA, an, hien, nay, ve, type Bang} from './ve-chung';
import {Be, HaoQuang, NguoiDung, NhanMinhHoa, Phong, PhongBenh, TheThongTin} from './ve-giau';

const sm = (u: number) => {
  const x = Math.max(0, Math.min(1, u));
  return x * x * (3 - 2 * x);
};

/* ---------- bố cục chung của bốn cảnh mức (c3-2 … c3-4, c3-7) ---------- */
const GAN_X = 400;
const GAN_Y = 440;
const LUP_X = 1000;
const LUP_Y = 450;
const LUP_R = 255;
const CHAM_X = 470;
const CHAM_Y = 420;
const THE_X = 1310;
const THE_W = 550;
const NHAN_Y = 760; // hàng chú thích dưới vòng phóng to (trên thang mức y 806)

const camLup = (t: number, b: number): MayMo => ({d: 44, a: 0.35 + 0.025 * (t - b), b: 0.92});

/** Bố cục một mức: gan 3D trái + vòng phóng to + đường nối + nhãn "Cả lá gan" / "Phóng to mô gan" */
const BoCucMuc = ({t, b, tt, hienLup, sangGan = 0, cg, cgY = 620, cgHet}: {t: number; b: number; tt: TrangThaiGan; hienLup: number; sangGan?: number; cg: {mo: number | null; viem: number | null; xo: number | null}; cgY?: number; cgHet?: {viem?: number}}) => {
  const s = sm((t - hienLup) / 0.55);
  return (
    <>
      <Svg>
        <HaoQuang x={GAN_X} y={GAN_Y + 10} r={330} op={0.55} />
        <HaoQuang x={LUP_X} y={LUP_Y} r={340} op={0.45 * s} />
      </Svg>
      <KhungGan3D t={t} tt={tt} cx={GAN_X} cy={GAN_Y} rong={780} cao={860} d={81} xoay={-0.25 + 0.05 * Math.sin((t - b) * 0.4)} sang={sangGan} />
      <Svg>
        <DayPhongTo t={t} at={hienLup} x={CHAM_X} y={CHAM_Y} cx={LUP_X} cy={LUP_Y} R={LUP_R + 14} />
      </Svg>
      <KinhLup t={t} tt={tt} cx={LUP_X} cy={LUP_Y} r={LUP_R} cam={camLup(t, b)} s={s} />
      <NhanNho t={t} at={b + 0.2} x={GAN_X} y={712} text={C.c_toanGan} />
      <NhanNho t={t} at={hienLup + 0.3} x={LUP_X} y={LUP_Y - LUP_R - 34} text={C.c_phongTo} />
      <NhanMinhHoa t={t} at={b + 0.3} x={70} y={744} />
      <ChuGiaiLup t={t} at={Math.max(hienLup, b) + 0.4} x={THE_X} y={cgY} w={THE_W} co={cg} het={cgHet} />
    </>
  );
};

/** Nhãn nhỏ dạng viên (chữ navy trên nền kem) đặt tâm tại (x, y) */
const NhanNho = ({t, at, x, y, text, mau = NAVY}: {t: number; at: number; x: number; y: number; text: string; mau?: string}) => {
  const p = hien(t, at, 0.35);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * p})`, opacity: p, background: 'rgba(255,253,248,0.92)', border: '3px solid #e7d6b8', borderRadius: 999, padding: '6px 22px', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: mau, whiteSpace: 'nowrap', boxShadow: '0 6px 14px rgba(90,61,34,0.12)'}}>
      {text}
    </div>
  );
};

/** Điểm (x, y, z) của mô chiếu ra màn hình trong vòng phóng to */
const diemLup = (t: number, b: number, p: [number, number, number]) => chieuLup(camLup(t, b), p, LUP_X, LUP_Y, LUP_R);

/* ================= Chương 3 ================= */

/* c3-1: một lá gan khoẻ → tách thành bốn lá gan bốn mức */
const D31 = 110;
const PX_CM_31 = 1080 / (2 * D31 * Math.tan((15 * Math.PI) / 180));
const c31: Bang = ({t, b, k}) => {
  const tTach = k('bốn');
  const u = sm((t - tTach) / 1.1);
  const xoay = -0.3 + 0.12 * Math.sin((t - b) * 0.5);
  const gan =
    u <= 0
      ? [{tt: GAN_KHOE, viTri: [0, -1.5, 0] as [number, number, number], s: 1.9 - 0.1 * sm((t - b) / 2.3), xoay}]
      : X_MUC.map((x, i) => {
          const wx = (x - 960) / PX_CM_31;
          return {tt: tronTrangThai(GAN_KHOE, MUC_GAN[i + 1], u), viTri: [wx * u, -1.5 + 1.4 * u, -i * 0.3 * (1 - u)] as [number, number, number], s: 1.8 - 0.82 * u, xoay};
        });
  return (
    <>
      <Svg>
        <HaoQuang x={960} y={500} r={520} op={0.6} />
      </Svg>
      <TieuDeC t={t} at={k('phải')} an={tTach - 0.1} text={C.c_31Tieu} />
      <TieuDeC t={t} at={tTach} text={C.c_31Bon} />
      <CanhBaChieu>
        <CanhNhieuGan t={t} cam={{d: D31, y: 8}} gan={gan} />
      </CanhBaChieu>
      {/* nhẹ → nặng trên thang */}
      {(() => {
        const p = hien(t, k('nhẹ'), 0.5);
        if (p <= 0) return null;
        return (
          <>
            <Svg>
              <g opacity={p}>
                <path d={`M 240 768 L ${240 + (1680 - 240) * ve(t, k('nhẹ'), 0.9)} 768`} stroke={CAM} strokeWidth={6} strokeLinecap="round" />
                {ve(t, k('nhẹ'), 0.9) > 0.95 && <path d="M 1662 756 L 1684 768 L 1662 780" stroke={CAM} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
              </g>
            </Svg>
            <NhanNho t={t} at={k('nhẹ')} x={160} y={768} text={C.c_nhe} mau={MAU_MUC[0]} />
            <NhanNho t={t} at={k('nặng')} x={1770} y={768} text={C.c_nang} mau={MAU_MUC[3]} />
          </>
        );
      })()}
      <NhanMinhHoa t={t} at={b + 3} x={70} y={128} />
    </>
  );
};

/** Tiêu đề chương 3 (trên cùng vùng hình, dưới ruy băng chương) */
const TieuDeC = ({t, at, text, an: anLuc, y = 196, co = 60}: {t: number; at: number; text: string; an?: number; y?: number; co?: number}) => {
  const p = hien(t, at, 0.5) * (anLuc !== undefined ? an(t, anLuc, 0.3) : 1);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 140, right: 140, top: y - co / 2, textAlign: 'center', opacity: p, transform: `translateY(${14 * (1 - p)}px)`, fontFamily: FONT, fontWeight: 900, fontSize: co, color: NAVY, lineHeight: 1.15}}>
      {text}
    </div>
  );
};

/** Thẻ mức bên phải (tiêu đề có số mức, các dòng theo lời) */
const TheMuc = ({t, at, muc, tieuDe, dong, mau, bieuTuong, children}: {t: number; at: number; muc: number; tieuDe: string; dong: {text: string; at: number; mau?: string}[]; mau?: string; bieuTuong?: JSX.Element; children?: ReactNode}) => (
  <TheThongTin t={t} at={at} x={THE_X} y={196} w={THE_W} tieuDe={tieuDe} dong={dong} mau={mau ?? MAU_MUC[muc]} coTieuDe={38} coDong={34} bieuTuong={bieuTuong ?? <g transform="scale(0.2)"><GanMuc2D muc={muc + 1} t={t} /></g>}>
    {children}
  </TheThongTin>
);

/* c3-2: Mức 1, gan có mỡ */
const c32: Bang = ({t, b, k}) => {
  const tMo = k('mỡ');
  const tt = tronTrangThai(GAN_KHOE, MUC_GAN[1], sm((t - tMo + 0.6) / 2.2));
  const hienLup = k('Mức') + 0.3;
  const [px, py] = diemLup(t, b, [2.6, 1.15, 1.6]);
  return (
    <>
      <BoCucMuc t={t} b={b} tt={tt} hienLup={hienLup} cg={{mo: tMo, viem: null, xo: null}} cgY={612} />
      <ChuThich t={t} at={tMo + 0.7} px={px} py={py} lx={LUP_X - 120} ly={NHAN_Y} text={C.c_giotMo} mau="#b8862a" ben="phai" />
      <TheMuc t={t} at={k('Mức') + 0.1} muc={0} tieuDe={C.c_32The} dong={[
        {text: C.c_32Dong[0], at: tMo},
        {text: C.c_32Dong[1], at: k('chưa viêm')},
        {text: C.c_32Dong[2], at: k('tổn thương')},
        {text: C.c_32Dong[3], at: k('dạng nhẹ'), mau: XANH_LA},
      ]} />
    </>
  );
};

/* c3-3: Mức 2, viêm (MASH) */
const c33: Bang = ({t, b, k}) => {
  const tViem = k('viêm');
  const tt = tronTrangThai(MUC_GAN[1], MUC_GAN[2], sm((t - tViem + 0.8) / 2.4));
  const [vx, vz] = TU_VIEM[0];
  const [px, py] = diemLup(t, b, [vx, 1.4, vz]);
  return (
    <>
      <BoCucMuc t={t} b={b} tt={tt} hienLup={b - 1} cg={{mo: b - 9, viem: tViem, xo: null}} cgY={630} />
      <ChuThich t={t} at={tViem + 0.6} px={px} py={py} lx={LUP_X - 140} ly={NHAN_Y} text={C.c_teBaoViem} mau="#6f5fb0" ben="phai" />
      <TheMuc t={t} at={k('Mức') + 0.1} muc={1} tieuDe={C.c_33The} dong={[
        {text: C.c_33Dong[0], at: k('ngoài')},
        {text: C.c_33Dong[1], at: k('tổn thương')},
      ]}>
        <TenMash t={t} at={k('MASH')} atCu={k('NASH')} />
      </TheMuc>
    </>
  );
};
const CHU_PHU_C = '#5b6b7e';
/** Tên MASH (to) và dòng tên cũ, nằm trong thẻ mức 2 (chưa tới lượt thì không chiếm chỗ) */
const TenMash = ({t, at, atCu}: {t: number; at: number; atCu: number}) => {
  const s = nay(t, at, 0.5);
  const p = hien(t, at, 0.25);
  if (p <= 0) return null;
  const q = hien(t, atCu, 0.3);
  return (
    <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 18, opacity: p}}>
      <div style={{transform: `scale(${0.8 + 0.2 * s})`, background: MAU_MUC[1], color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 52, letterSpacing: 4, padding: '2px 30px', borderRadius: 18, boxShadow: `0 10px 22px ${MAU_MUC[1]}66`}}>{C.c_mash}</div>
      {q > 0 && <div style={{opacity: q, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: CHU_PHU_C, lineHeight: 1.15, textAlign: 'left'}}>{C.c_nashCu}</div>}
    </div>
  );
};

/** Hai gan 2D nhỏ cạnh nhau ở cột phải c3-5: gan khoẻ và gan xơ (nhỏ hơn, gồ ghề), để thấy khác biệt */
const SoSanhGan = ({t, at}: {t: number; at: number}) => {
  const p = hien(t, at, 0.4);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: THE_X, top: 626, width: THE_W, height: 172, opacity: p, transform: `translateY(${12 * (1 - p)}px)`, background: 'rgba(255,253,248,0.9)', border: '3px solid #efe2cb', borderRadius: 24, fontFamily: FONT}}>
      <svg width={THE_W} height={172} viewBox={`0 0 ${THE_W} 172`} style={{position: 'absolute', inset: 0}}>
        <g transform="translate(125 64)">
          <GanMuc2D muc={0} s={0.34} />
        </g>
        <g transform="translate(405 64)">
          <GanMuc2D muc={4} s={0.34} />
        </g>
        <path d="M 230 62 L 290 62 M 276 50 L 292 62 L 276 74" stroke={MAU_MUC[3]} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 0, width: 240, top: 128, textAlign: 'center', fontWeight: 800, fontSize: 28, color: NAVY}}>{C.c_soSanh[0]}</div>
      <div style={{position: 'absolute', left: 280, width: 240, top: 128, textAlign: 'center', fontWeight: 800, fontSize: 28, color: MAU_MUC[3]}}>{C.c_soSanh[1]}</div>
    </div>
  );
};

/* c3-4: Mức 3, xơ hoá */
const c34: Bang = ({t, b, k}) => {
  const tXo = k('xơ');
  const tt = tronTrangThai(MUC_GAN[2], MUC_GAN[3], sm((t - k('viêm')) / 2.6));
  const [gx, gz] = GOC[0];
  const [px, py] = diemLup(t, b, [gx * 0.62, 1.2, gz * 0.62]);
  return (
    <>
      <BoCucMuc t={t} b={b} tt={tt} hienLup={b - 1} cg={{mo: b - 9, viem: b - 9, xo: tXo}} />
      <ChuThich t={t} at={tXo + 0.5} px={px} py={py} lx={LUP_X - 110} ly={NHAN_Y} text={C.c_soiXo} mau="#8a6a4a" ben="phai" />
      <TheMuc t={t} at={k('Mức') + 0.1} muc={2} tieuDe={C.c_34The} dong={[
        {text: C.c_34Dong[0], at: k('viêm')},
        {text: C.c_34Dong[1], at: k('mô gan')},
      ]} />
    </>
  );
};

/* c3-5: Mức 4, lùi ra cả lá gan xơ (cảnh lặng, không SFX) */
const c35: Bang = ({t, b, k}) => {
  const u = sm((t - b) / 1.2);
  const tt = tronTrangThai(MUC_GAN[3], MUC_GAN[4], sm((t - k('xơ gan')) / 2.2));
  const cx = GAN_X + (720 - GAN_X) * u;
  return (
    <>
      <Svg>
        <HaoQuang x={cx} y={GAN_Y + 20} r={380 + 60 * u} op={0.55} />
        <Be x={cx} y={700} r={330} op={0.7 * u} />
      </Svg>
      <KhungGan3D t={t} tt={tt} cx={cx} cy={GAN_Y + 10 * u} rong={1100} cao={900} d={81 - 16 * u} xoay={-0.25 + 0.18 * (t - b) * 0.12} />
      <TheMuc t={t} at={k('Mức') + 0.1} muc={3} tieuDe={C.c_35The} dong={[
        {text: C.c_35Dong[0], at: k('sẹo')},
        {text: C.c_35Dong[1], at: k('khó')},
        {text: C.c_35Dong[2], at: k('biến chứng')},
      ]} />
      <SoSanhGan t={t} at={k('sẹo')} />
      <NhanMinhHoa t={t} at={b + 0.3} x={70} y={744} />
    </>
  );
};

/* c3-6: không phải ai cũng đi hết các mức; nếu có tiến triển thường mất nhiều năm */
const Y_GAN36 = 470;
const c36: Bang = ({t, b, k}) => {
  const tNeu = k('Nếu');
  const tNam = k('nhiều năm');
  const tChuc = k('hàng chục');
  const tDung = k('dừng');
  const nguoi = [
    {x: 150, toc: 'nam' as const, ao: '#7fa7d4'},
    {x: 230, toc: 'nu' as const, ao: '#e7a0a0', vay: true},
    {x: 310, toc: 'ong' as const, ao: '#a9cfa4'},
    {x: 390, toc: 'ba' as const, ao: '#d9b77c', vay: true},
    {x: 470, toc: 'tre' as const, ao: '#9fc3e0'},
  ];
  return (
    <>
      <TieuDeC t={t} at={b + 0.15} text={C.c_36Tieu} y={170} co={56} />
      <Svg>
        {X_MUC.map((x, i) => (
          <NhomNayG key={i} t={t} at={b + 0.25 + 0.12 * i} cx={x} cy={Y_GAN36}>
            <HaoQuang x={x} y={Y_GAN36} r={170} op={0.45} />
            <g transform={`translate(${x} ${Y_GAN36})`}>
              <GanMuc2D muc={i + 1} s={0.62} t={t} />
            </g>
          </NhomNayG>
        ))}
        {/* mũi tên giữa các mức, nhạt dần: không phải ai cũng đi tiếp */}
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={[1, 0.6, 0.35][i]}>
            <MuiTenNet t={t} at={tNeu + 0.25 * i} x1={X_MUC[i] + 150} x2={X_MUC[i + 1] - 150} y={Y_GAN36 - 10} />
          </g>
        ))}
        {/* ngoặc thời gian trên các lá gan */}
        <NgoacThoiGian t={t} at={tNam} x1={X_MUC[0]} x2={X_MUC[1]} y={300} />
        <NgoacThoiGian t={t} at={tChuc} x1={X_MUC[1]} x2={X_MUC[3]} y={300} />
      </Svg>
      <NhanNho t={t} at={tNeu} x={(X_MUC[0] + X_MUC[1]) / 2} y={Y_GAN36 + 128} text={C.c_neuTienTrien} mau={CHU_PHU_C} />
      <TheThoiGian t={t} at={tNam} x={(X_MUC[0] + X_MUC[1]) / 2} y={262} text={C.c_nhieuNam} />
      <TheThoiGian t={t} at={tChuc} x={(X_MUC[1] + X_MUC[3]) / 2} y={262} text={C.c_hangChucNam} />
      {/* nhóm người dừng ở mức nhẹ, đứng trên ô mức 1 */}
      <Svg>
        {hien(t, tDung, 0.5) > 0 && <HaoQuang x={310} y={700} r={230} op={0.8 * hien(t, tDung, 0.5)} />}
        {nguoi.map((n, i) => (
          <NhomNayG key={i} t={t} at={b + 0.5 + 0.1 * i} cx={n.x} cy={790}>
            <g transform={`translate(${n.x} ${790 + 2 * Math.sin(t * 1.4 + i)})`}>
              <NguoiDung s={0.27} toc={n.toc} ao={n.ao} vay={n.vay} mat={t > tDung ? 'vui' : 'binh'} tho={Math.sin(t * 1.6 + i)} />
            </g>
          </NhomNayG>
        ))}
      </Svg>
      <ChuThich t={t} at={tDung} px={500} py={700} lx={560} ly={700} text={C.c_dungNhe} mau={XANH_LA} ben="phai" />
    </>
  );
};

/** Nhóm SVG hiện bằng nảy (bản gọn, tránh nhập vòng ve-chung.NhomNay với tên trùng) */
const NhomNayG = ({t, at, cx, cy, children}: {t: number; at: number; cx: number; cy: number; children: ReactNode}) => {
  const s = nay(t, at, 0.5);
  const op = hien(t, at, 0.25);
  if (op <= 0) return null;
  return (
    <g opacity={op} transform={`translate(${cx} ${cy}) scale(${0.7 + 0.3 * s}) translate(${-cx} ${-cy})`}>
      {children}
    </g>
  );
};

const MuiTenNet = ({t, at, x1, x2, y}: {t: number; at: number; x1: number; x2: number; y: number}) => {
  const p = ve(t, at, 0.6);
  if (p <= 0) return null;
  const xe = x1 + (x2 - x1) * p;
  return (
    <g>
      <path d={`M ${x1} ${y} L ${xe} ${y}`} stroke={CAM} strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" />
      {p > 0.9 && <path d={`M ${x2 - 20} ${y - 16} L ${x2} ${y} L ${x2 - 20} ${y + 16}`} stroke={CAM} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
};

const NgoacThoiGian = ({t, at, x1, x2, y}: {t: number; at: number; x1: number; x2: number; y: number}) => {
  const p = ve(t, at, 0.6);
  if (p <= 0) return null;
  const xm = (x1 + x2) / 2;
  return (
    <path d={`M ${x1} ${y + 26} Q ${x1} ${y} ${x1 + 30} ${y} L ${xm - 20} ${y} M ${xm + 20} ${y} L ${x2 - 30} ${y} Q ${x2} ${y} ${x2} ${y + 26}`} stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55 * p} />
  );
};

/** Thẻ thời gian nhỏ có đồng hồ cát, tâm (x, y) */
const TheThoiGian = ({t, at, x, y, text}: {t: number; at: number; x: number; y: number; text: string}) => {
  const s = nay(t, at, 0.5);
  const p = hien(t, at, 0.25);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * s})`, opacity: p, display: 'flex', alignItems: 'center', gap: 12, background: '#fffdf8', border: '4px solid #e7d6b8', borderRadius: 999, padding: '6px 24px 6px 8px', boxShadow: '0 8px 18px rgba(90,61,34,0.14)', fontFamily: FONT, fontWeight: 800, fontSize: 34, color: NAVY, whiteSpace: 'nowrap'}}>
      <svg width={52} height={52} viewBox="-50 -50 100 100">
        <g transform={`rotate(${180 * sm((t - at) / 0.8)})`}>{BieuTuong.dongHoCat}</g>
      </svg>
      {text}
    </div>
  );
};

/* c3-7: tin tốt, giảm cân có thể giúp viêm lui về mức 1 */
const c37: Bang = ({t, b, k}) => {
  const tVe = k('trở về');
  const tt = tronTrangThai(MUC_GAN[2], MUC_GAN[1], sm((t - k('viêm') + 0.2) / 2.4));
  const [vx, vz] = TU_VIEM[0];
  const [px, py] = diemLup(t, b, [vx, 1.4, vz]);
  return (
    <>
      <BoCucMuc t={t} b={b} tt={tt} hienLup={b + 0.1} sangGan={0.2 * hien(t, tVe, 1)} cg={{mo: b - 9, viem: b - 9, xo: null}} cgHet={{viem: tVe}} />
      <ChuThich t={t} at={tVe} px={px} py={py} lx={LUP_X - 140} ly={NHAN_Y} text={C.c_viemLui} mau={XANH_LA} ben="phai" />
      <TheThongTin t={t} at={b + 0.15} x={THE_X} y={196} w={THE_W} tieuDe={C.c_37The} mau={XANH_LA} coTieuDe={40} coDong={34} bieuTuong={BieuTuong.tinTot} dong={[
        {text: C.c_37Dong[0], at: k('giảm cân')},
        {text: C.c_37Dong[1], at: k('viêm')},
        {text: C.c_37Dong[2], at: k('dạng nhẹ'), mau: XANH_LA},
      ]} />
    </>
  );
};

/* c3-8: gan giữa bốn vấn đề chuyển hoá; chăm sóc gan cũng là chăm sóc cả cơ thể */
const THE38 = [
  {x: 110, y: 300, at: 'tiểu', ic: BieuTuong.tieuDuong},
  {x: 1380, y: 300, at: 'huyết', ic: BieuTuong.huyetAp},
  {x: 110, y: 540, at: 'mỡ máu', ic: BieuTuong.moMau},
  {x: 1380, y: 540, at: 'tim', ic: BieuTuong.timMach},
];
const c38: Bang = ({t, b, k}) => {
  const tKet = k('Chăm');
  const sang = 0.3 * hien(t, tKet + 0.5, 0.8);
  return (
    <>
      <TieuDeC t={t} at={b + 0.2} text={C.c_38Tieu} y={180} co={54} />
      <Svg>
        <HaoQuang x={960} y={470} r={360 + 60 * sang} op={0.6 + 0.3 * sang} />
        <Be x={960} y={640} r={300} op={0.8} />
        {THE38.map((c, i) => {
          const at = k(c.at);
          const x1 = c.x < 960 ? c.x + 430 : c.x;
          const y1 = c.y + 58;
          const x2 = c.x < 960 ? 760 : 1160;
          const y2 = c.y < 400 ? 430 : 520;
          const p = ve(t, at + 0.15, 0.5);
          return p > 0 ? <path key={i} d={`M ${x1} ${y1} L ${x1 + (x2 - x1) * p} ${y1 + (y2 - y1) * p}`} stroke={MAU_MUC[i]} strokeWidth={6} strokeDasharray="3 14" strokeLinecap="round" /> : null;
        })}
      </Svg>
      <KhungGan3D t={t} tt={MUC_GAN[1]} cx={960} cy={470} rong={900} cao={860} d={84} xoay={-0.3 + 0.25 * Math.sin((t - b) * 0.25)} sang={sang} />
      {THE38.map((c, i) => (
        <TheThongTin key={i} t={t} at={k(c.at)} x={c.x} y={c.y} w={430} tieuDe={C.c_38The[i]} mau={[NAVY, '#2f7d8c', '#b8862a', DO][i]} coTieuDe={34} bieuTuong={c.ic} />
      ))}
      <BangKet t={t} at={tKet} />
      <NhanMinhHoa t={t} at={b + 0.4} x={70} y={744} />
    </>
  );
};

const BangKet = ({t, at}: {t: number; at: number}) => {
  const s = nay(t, at, 0.55);
  const p = hien(t, at, 0.3);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 960, top: 790, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * s})`, opacity: p, display: 'flex', alignItems: 'center', gap: 18, background: XANH_LA, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 46, padding: '14px 40px 14px 16px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(61,139,79,0.35)'}}>
      <svg width={70} height={70} viewBox="-50 -50 100 100" style={{background: '#fffdf8', borderRadius: 999}}>
        {BieuTuong.timMach}
      </svg>
      {C.c_38Ket}
    </div>
  );
};

export const BANG_C3: Record<string, Bang> = {'c3-1': c31, 'c3-2': c32, 'c3-3': c33, 'c3-4': c34, 'c3-5': c35, 'c3-6': c36, 'c3-7': c37, 'c3-8': c38};

/* ================= Chương 7 ================= */

const SAN7 = 830;

/* c7-1: hai tình huống */
const c71: Bang = ({t, b, k}) => {
  const tHai = k('hai');
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={SAN7} mo={0.45} />
      </Svg>
      <TieuDeC t={t} at={b + 0.15} text={C.c_71Tieu} y={300} co={64} />
      <TheTinhHuong t={t} at={tHai} x={250} so={C.c_th1} ten={C.c_th1Ten} mau="#7e3b37" ic={<g transform="scale(0.2)"><GanMuc2D muc={4} t={t} /></g>} />
      <TheTinhHuong t={t} at={k('tình huống')} x={1010} so={C.c_th2} ten={C.c_th2Ten} mau={NAVY} ic={BieuTuong.ongNghiem} />
    </>
  );
};

const TheTinhHuong = ({t, at, x, so, ten, mau, ic}: {t: number; at: number; x: number; so: string; ten: string; mau: string; ic: JSX.Element}) => (
  <TheThongTin t={t} at={at} x={x} y={400} w={660} tieuDe={so} mau={mau} bieuTuong={ic} coTieuDe={44} coDong={38} dong={[{text: ten}]} />
);

/* c7-2: đã xơ gan → theo dõi định kỳ, tầm soát ung thư gan */
const c72: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <PhongBenh t={t} san={SAN7} mo={0.2} manHinhX={1500} />
      <g transform={`translate(330 ${SAN7})`}>
        <NguoiDung s={0.98} ao="#ffffff" quan="#6c7a90" toc="nu" kinh daiTay mat="vui" tayT={[20, 60]} tayP={[30, 70]} tho={Math.sin(t * 1.5)}>
          <g transform="translate(110 -300)">
            <rect x={-46} y={-62} width={92} height={124} rx={10} fill="#c9a77a" />
            <rect x={-38} y={-50} width={76} height={104} rx={6} fill="#fffdf8" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={-28} y={-36 + i * 22} width={i === 3 ? 34 : 56} height={8} rx={4} fill="#cfd8e3" />
            ))}
          </g>
        </NguoiDung>
      </g>
      <g transform={`translate(700 ${SAN7})`}>
        <NguoiDung s={0.92} ao="#a9cfa4" quan="#5a6a82" toc="ong" mat="binh" tayT={[10, 10]} tayP={[10, 10]} tho={Math.sin(t * 1.3 + 1)} />
      </g>
    </Svg>
    <TheThongTin t={t} at={b + 0.2} x={1040} y={196} w={820} tieuDe={C.c_72The} mau="#7e3b37" bieuTuong={BieuTuong.lich} coTieuDe={42} coDong={36} dong={[
      {text: C.c_72Dong[0], at: k('theo dõi')},
      {text: C.c_72Dong[1], at: k('tầm soát')},
      {text: C.c_72Dong[2], at: k('Phát hiện'), mau: XANH_LA},
    ]} />
  </>
);

/* c7-3: năm dấu hiệu cần đi khám ngay */
const DAU73 = [
  {cum: 'vàng', ic: BieuTuong.vangDa},
  {cum: 'bụng', ic: BieuTuong.bungChuong},
  {cum: 'lú', ic: BieuTuong.luLan},
  {cum: 'nôn', ic: BieuTuong.nonMau},
  {cum: 'phân', ic: BieuTuong.phanDen},
];
const c73: Bang = ({t, k}) => (
  <>
    <TieuDeC t={t} at={k('Nếu') + 0.1} text={C.c_73Tieu} y={196} co={50} />
    {DAU73.map((d, i) => {
      const at = k(d.cum);
      const s = nay(t, at, 0.5);
      const p = hien(t, at, 0.25);
      if (p <= 0) return null;
      const x = 236 + i * 362;
      return (
        <div key={i} style={{position: 'absolute', left: x - 165, top: 286, width: 330, height: 410, opacity: p, transform: `scale(${0.85 + 0.15 * s})`, background: '#fffdf8', border: '4px solid #f0b7ae', borderRadius: 30, boxShadow: '0 16px 32px rgba(90,61,34,0.16)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '26px 20px', boxSizing: 'border-box', fontFamily: FONT}}>
          <svg width={200} height={200} viewBox="-50 -50 100 100" style={{background: '#fdeeea', borderRadius: 999}}>
            {d.ic}
          </svg>
          <div style={{marginTop: 22, fontWeight: 800, fontSize: 34, lineHeight: 1.2, color: NAVY, textAlign: 'center'}}>{C.c_73Dau[i]}</div>
        </div>
      );
    })}
    <BangDo t={t} at={k('đừng')} y={790} text={C.c_73Ket} />
  </>
);

const BangDo = ({t, at, y, text}: {t: number; at: number; y: number; text: string}) => {
  const s = nay(t, at, 0.55);
  const p = hien(t, at, 0.3);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 960, top: y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * s})`, opacity: p, background: DO, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 50, padding: '16px 48px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(192,57,43,0.35)'}}>
      {text}
    </div>
  );
};

/* c7-4: đến cơ sở y tế ngay; nặng thì gọi 115 */
const c74: Bang = ({t, b, k}) => {
  const tXe = k('đến');
  const xXe = 1400 - 500 * sm((t - tXe) / 2.5);
  return (
    <>
      <TheThongTin t={t} at={tXe} x={150} y={220} w={760} tieuDe={C.c_74Di} mau={DO} bieuTuong={BieuTuong.chuThap} coTieuDe={46} />
      <TheThongTin t={t} at={k('nếu')} x={1010} y={220} w={760} tieuDe={C.c_74Neu} mau={DO} bieuTuong={BieuTuong.dienThoai} coTieuDe={46}>
        <div style={{textAlign: 'center', fontWeight: 900, fontSize: 150, lineHeight: 1, color: DO, letterSpacing: 6, opacity: hien(t, k('115'), 0.3), transform: `scale(${0.8 + 0.2 * nay(t, k('115'), 0.5)})`}}>{C.c_115}</div>
      </TheThongTin>
      <Svg>
        <XeCapCuu t={t} x={xXe} y={760} op={hien(t, tXe, 0.5)} />
        <g transform={`translate(1660 880)`} opacity={hien(t, k('nếu'), 0.4)}>
          <NguoiDung s={0.55} ao="#e7a0a0" quan="#4f5d75" toc="nu" mat="lo" vay tayT={[8, 6]} tayP={[120, 100]} tho={Math.sin(t * 2)}>
            <g transform="translate(84 -507) rotate(-20)">
              <rect x={-14} y={-28} width={28} height={56} rx={7} fill={NAVY} />
              <rect x={-10} y={-22} width={20} height={38} rx={3} fill="#e7f1fb" />
            </g>
          </NguoiDung>
        </g>
      </Svg>
      <NhanMinhHoa t={t} at={b + 0.3} x={70} y={820} />
    </>
  );
};

/** Xe cấp cứu nhìn ngang (không mặt), đèn nháy; gốc ở giữa đáy xe */
const XeCapCuu = ({t, x, y, op}: {t: number; x: number; y: number; op: number}) => {
  if (op <= 0) return null;
  const nhay = Math.sin(t * 12) > 0;
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <ellipse cx={0} cy={6} rx={230} ry={14} fill="#3a2414" opacity={0.15} />
      <path d="M -210 -20 V -150 Q -210 -170 -190 -170 H 90 Q 110 -170 122 -150 L 190 -80 Q 210 -60 210 -40 V -20 Z" fill="#fffdf8" stroke="#c9d3dd" strokeWidth={5} />
      <path d="M 100 -150 L 168 -84 H 100 Z" fill="#a9cbe0" />
      <rect x={-210} y={-78} width={420} height={18} fill={DO} />
      <path d="M -70 -140 H -50 V -120 H -30 V -100 H -50 V -80 H -70 V -100 H -90 V -120 H -70 Z" fill={DO} />
      <rect x={-40} y={-190} width={60} height={20} rx={6} fill={nhay ? '#ff5a4a' : '#5aa0ff'} />
      <circle cx={-10} cy={-180} r={30} fill={nhay ? '#ff5a4a' : '#5aa0ff'} opacity={0.25} />
      {[-120, 130].map((wx) => (
        <g key={wx} transform={`translate(${wx} -20)`}>
          <circle r={38} fill="#3a3330" />
          <circle r={16} fill="#c9d3dd" />
        </g>
      ))}
    </g>
  );
};

/* c7-5: chưa từng kiểm tra gan nhưng có yếu tố nguy cơ → hỏi bác sĩ */
const c75: Bang = ({t, b, k}) => (
  <>
    <Svg>
      <Phong t={t} buoi="ngay" san={SAN7} mo={0.3} />
      <g transform={`translate(400 ${SAN7})`}>
        <NguoiDung s={0.98} ao="#d9b77c" quan="#4f5d75" toc="nam" mat="binh" tayT={[14, 40]} tayP={[8, 6]} tho={Math.sin(t * 1.4)}>
          <g transform="translate(-130 -250) rotate(-8)">
            <rect x={-40} y={-54} width={80} height={108} rx={8} fill="#fffdf8" stroke="#d8c9a8" strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={-28} y={-38 + i * 22} width={i === 2 ? 30 : 56} height={8} rx={4} fill={i === 2 ? DO : '#cfd8e3'} />
            ))}
          </g>
        </NguoiDung>
      </g>
    </Svg>
    <TheThongTin t={t} at={b + 0.2} x={760} y={190} w={1000} tieuDe={C.c_75The} mau={NAVY} bieuTuong={BieuTuong.ganNho} coTieuDe={42} coDong={38} dong={[
      {text: C.c_75Dong[0], at: k('tiểu')},
      {text: C.c_75Dong[1], at: k('béo')},
      {text: C.c_75Dong[2], at: k('men')},
    ]} />
    <BangXanh t={t} at={k('hỏi')} x={1260} y={680} text={C.c_75Hoi} />
  </>
);

const BangXanh = ({t, at, x, y, text}: {t: number; at: number; x: number; y: number; text: string}) => {
  const s = nay(t, at, 0.55);
  const p = hien(t, at, 0.3);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * s})`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, background: XANH_LA, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 42, padding: '12px 36px 12px 12px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(61,139,79,0.35)'}}>
      <svg width={66} height={66} viewBox="-50 -50 100 100" style={{background: '#fffdf8', borderRadius: 999}}>
        {BieuTuong.bacSi}
      </svg>
      {text}
    </div>
  );
};

/* c7-6: mệt, tức nặng bụng trên bên phải kéo dài → hỏi bác sĩ */
const c76: Bang = ({t, b, k}) => {
  const tTuc = k('tức');
  const dau = hien(t, tTuc, 0.5);
  return (
    <>
      <Svg>
        <Phong t={t} buoi="ngay" san={SAN7} mo={0.3} />
        <g transform={`translate(400 ${SAN7})`}>
          <NguoiDung s={0.98} ao="#9fc3e0" quan="#4f5d75" toc="nu" mat={t > k('mệt') ? 'met' : 'binh'} tayT={dau > 0.5 ? [22, 205] : [8, 6]} tayP={[8, 6]} tho={Math.sin(t * 1.2)}>
            {/* vùng bụng trên bên phải của người (bên trái màn hình): quầng ấm + gan nhỏ mờ */}
            {dau > 0 && (
              <g transform="translate(-34 -300)" opacity={dau}>
                <circle r={70 + 6 * Math.sin(t * 4)} fill="#f29b6b" opacity={0.28} />
                <g transform="scale(0.24)" opacity={0.7}>
                  <GanMuc2D muc={1} />
                </g>
              </g>
            )}
          </NguoiDung>
        </g>
      </Svg>
      <TheThongTin t={t} at={k('mệt')} x={760} y={190} w={1000} tieuDe={C.c_76The} mau={CAM} bieuTuong={BieuTuong.nguoiCanh} coTieuDe={42} coDong={38} dong={[
        {text: C.c_76Dong[0], at: k('mệt')},
        {text: C.c_76Dong[1], at: tTuc},
      ]} />
      <BangXanh t={t} at={k('hỏi')} x={1260} y={560} text={C.c_76Hoi} />
      <GhiChu t={t} at={k('Dấu hiệu')} text={C.c_76Ghi} />
    </>
  );
};

const GhiChu = ({t, at, text}: {t: number; at: number; text: string}) => {
  const p = hien(t, at, 0.4);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 760, width: 1000, top: 680, opacity: p, transform: `translateY(${12 * (1 - p)}px)`, background: 'rgba(255,253,248,0.94)', border: '3px dashed #d8c9a8', borderRadius: 24, padding: '16px 28px', boxSizing: 'border-box', fontFamily: FONT, fontWeight: 700, fontSize: 31, color: NAVY, textAlign: 'center'}}>
      {text}
    </div>
  );
};

export const BANG_C7: Record<string, Bang> = {'c7-1': c71, 'c7-2': c72, 'c7-3': c73, 'c7-4': c74, 'c7-5': c75, 'c7-6': c76};
