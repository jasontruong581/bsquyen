/* THẾ GIỚI "PHÒNG KHÁM" của KHE B (Chương 4 "Nguyên nhân"; Chương 5 và 7 có thể dùng lại): căn phòng ấm màu kem, quầy dài, bàn cân có hai chấm mắt, quả cân yếu tố nguy cơ, thùng "không trực tiếp gây bệnh",
   người hạt đậu không mặt, ô cửa sáng đèn. Bảng màu huong-hinh-v2.md mục 2.1 (nền đời thường #FBF1E1, lớp xa #F3E2C8, nét viền MAU.navy: vật chính 5 px, chi tiết 2,5-4 px; lớp xa không viền).
   Toạ độ thế giới (px ở độ phóng 1, y xuống dưới): mặt quầy QUAY_Y = 860, sàn SAN_Y = 1060, HOME_PK = (2400, 560). Năm lớp thị sai: trời 0,15 · xa 0,4 · giữa 0,7 · chủ thể 1,0 · tiền cảnh 1,3 (lá, hạt bụi).
   Vật ẩn dụ có hai chấm mắt trung tính, không miệng; người chỉ là dáng hạt đậu không mặt, mọi hình người kèm nhãn "Hình minh họa". Không máu, không kim, không hình giải phẫu. */
import type {ReactNode} from 'react';
import {FONT} from '../../src/common/overlays';
import {MAU} from '../../src/dai/layout-ngang';
import {Layer, Mat, MAU_TG, THI_SAI, tron, type Cam, type Pt} from '../../src/dai/the-gioi';
import {CAN_PK, CUA_SO_PK, HOME_PK, QUAY_X0, QUAY_X1, QUAY_Y, SAN_Y, THUNG_PK} from './ch-b-hang';
import {DAI_CAN, DAY_TREO, hinhCan, smooth, muot, tien} from './ch-b-can';

const N = MAU.navy;

/* ---------------- lớp nền ---------------- */
const TranhXa = ({x, y, w, h, mau}: {x: number; y: number; w: number; h: number; mau: string}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#ecd7b6" />
    <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={4} fill={mau} />
    <path d={`M ${x + 14} ${y + h - 14} L ${x + w * 0.38} ${y + h * 0.5} L ${x + w * 0.58} ${y + h * 0.72} L ${x + w * 0.74} ${y + h * 0.42} L ${x + w - 14} ${y + h - 14} Z`} fill="#fff" opacity={0.28} />
  </g>
);

/** Các lớp nền của phòng khám: trời/tường 0,15 · xa 0,4 (tranh, cây, ốp tường mờ) · giữa 0,7 (đèn treo, tủ hồ sơ, kệ lọ) */
export const PhongKhamNen = ({cam}: {cam: Cam}) => (
  <>
    <Layer cam={cam} f={THI_SAI.troi} home={HOME_PK}>
      <rect x={-2400} y={-500} width={11000} height={2400} fill="url(#pk-tuong)" />
      <circle cx={900} cy={160} r={560} fill="url(#tg-bokeh)" opacity={0.55} />
      <circle cx={2900} cy={90} r={460} fill="url(#tg-bokeh)" opacity={0.5} />
      <circle cx={4600} cy={240} r={520} fill="url(#tg-bokeh)" opacity={0.5} />
    </Layer>
    <Layer cam={cam} f={THI_SAI.xa} home={HOME_PK}>
      <rect x={-2000} y={640} width={10000} height={900} fill="#f0dcc0" />
      <path d="M -2000 640 H 8000" stroke="#e5c9a2" strokeWidth={10} />
      <TranhXa x={760} y={300} w={190} h={250} mau="#cfdcc4" />
      <TranhXa x={1500} y={340} w={250} h={190} mau="#f0c9b0" />
      <TranhXa x={2300} y={290} w={170} h={250} mau="#c9d8e6" />
      <TranhXa x={3100} y={330} w={230} h={200} mau="#e7d2a0" />
      <TranhXa x={3900} y={300} w={190} h={250} mau="#cfdcc4" />
      <path d="M 1950 640 C 1900 560 1990 480 1960 380 C 2040 470 2060 560 2010 640 Z" fill="#c4d3a0" />
      <path d="M 3560 640 C 3520 570 3600 500 3580 410 C 3650 480 3670 570 3620 640 Z" fill="#c4d3a0" />
    </Layer>
    <Layer cam={cam} f={THI_SAI.giua} home={HOME_PK}>
      {[900, 2600, 4300].map((x, i) => (
        <g key={x}>
          <path d={`M ${x} -200 V 90`} stroke={N} strokeWidth={4} />
          <path d={`M ${x - 62} 150 L ${x - 34} 92 H ${x + 34} L ${x + 62} 150 Z`} fill="#f5d99a" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
          <ellipse cx={x} cy={156} rx={64} ry={10} fill="url(#tg-warm)" opacity={0.9} />
          <ellipse cx={x} cy={240 + (i % 2) * 20} rx={250} ry={180} fill="url(#tg-warm)" opacity={0.28} />
        </g>
      ))}
      {/* kệ lọ ở nền giữa */}
      <g>
        <rect x={3300} y={560} width={360} height={14} rx={5} fill="#c9a06a" stroke={N} strokeWidth={4} />
        {[3330, 3398, 3466, 3540, 3600].map((x, i) => (
          <rect key={x} x={x} y={520 - (i % 2) * 14} width={44} height={40 + (i % 2) * 14} rx={9} fill={['#b9d6ee', '#f2c063', '#cfe3c0', '#f0b6a2', '#d9c7f0'][i]} stroke={N} strokeWidth={3.5} />
        ))}
      </g>
    </Layer>
  </>
);

/** Định nghĩa gradient riêng của phòng khám (đặt một lần trong <svg>, cùng <TheGioiDefs />) */
export const PhongKhamDefs = () => (
  <defs>
    <linearGradient id="pk-tuong" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffe9d3" />
      <stop offset="0.45" stopColor="#fbf1e1" />
      <stop offset="1" stopColor="#f7dfc3" />
    </linearGradient>
    <linearGradient id="pk-san" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ecd0a6" />
      <stop offset="1" stopColor="#e2bd8c" />
    </linearGradient>
  </defs>
);

/* ---------------- quầy và sàn ---------------- */
/** Sàn, chân tường và quầy dài (lớp chủ thể); `x0`, `x1` là đoạn đang trong khung để chỉ vẽ phần cần */
export const SanVaQuay = ({x0, x1}: {x0: number; x1: number}) => {
  const a = Math.max(QUAY_X0, x0 - 200);
  const b = Math.min(QUAY_X1, x1 + 200);
  return (
    <g>
      <rect x={x0 - 400} y={SAN_Y} width={x1 - x0 + 800} height={700} fill="url(#pk-san)" />
      <path d={`M ${x0 - 400} ${SAN_Y} H ${x1 + 400}`} stroke={N} strokeWidth={5} />
      {Array.from({length: Math.ceil((x1 - x0 + 800) / 380) + 1}, (_, i) => {
        const xx = Math.floor((x0 - 400) / 380) * 380 + i * 380;
        return <path key={xx} d={`M ${xx} ${SAN_Y} L ${xx - 120} ${SAN_Y + 260}`} stroke="#d1aa78" strokeWidth={4} opacity={0.6} />;
      })}
      {/* thân quầy */}
      <rect x={a} y={QUAY_Y + 14} width={b - a} height={SAN_Y - QUAY_Y - 14} fill="#d9a86a" stroke={N} strokeWidth={5} />
      {Array.from({length: Math.floor((b - a) / 420)}, (_, i) => (
        <rect key={i} x={a + 40 + i * 420} y={QUAY_Y + 50} width={340} height={SAN_Y - QUAY_Y - 96} rx={10} fill="#e3b783" stroke={N} strokeWidth={3.5} />
      ))}
      {/* mặt quầy */}
      <rect x={a - 10} y={QUAY_Y - 22} width={b - a + 20} height={40} rx={10} fill="#f0cc96" stroke={N} strokeWidth={5} />
      <path d={`M ${a} ${QUAY_Y - 10} H ${b}`} stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
    </g>
  );
};

/* ---------------- bàn cân ---------------- */
const Dia = ({children}: {children?: ReactNode}) => (
  <g>
    <path d="M -170 0 C -142 56 142 56 170 0 Z" fill="#e3b783" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -170 0 H 170" stroke={N} strokeWidth={5} strokeLinecap="round" />
    <path d="M -116 22 C -60 40 60 40 116 22" fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
    {children}
  </g>
);

/**
 * Bàn cân đĩa: gốc ở trục xoay CAN_PK; `gocDo` > 0 thì đĩa trái chìm. Hai chấm mắt trên trục xoay (nhìn về phía đĩa trái, trung tính).
 * `traiCon` vẽ trong toạ độ tâm miệng đĩa trái (y âm = phía trên), `phaiCon` tương tự cho đĩa phải.
 */
export const BanCan = ({t, gocDo, nhin, traiCon, phaiCon}: {t: number; gocDo: number; nhin?: Pt; traiCon?: ReactNode; phaiCon?: ReactNode}) => {
  const h = hinhCan(gocDo);
  return (
    <g transform={`translate(${CAN_PK.x} ${CAN_PK.y})`}>
      {/* chân đế và cột */}
      <ellipse cx={0} cy={QUAY_Y - CAN_PK.y + 10} rx={170} ry={14} fill={N} opacity={0.14} />
      <path d={`M -150 ${QUAY_Y - CAN_PK.y} L -96 ${QUAY_Y - CAN_PK.y - 44} H 96 L 150 ${QUAY_Y - CAN_PK.y} Z`} fill="#c5d5e4" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-17} y={30} width={34} height={QUAY_Y - CAN_PK.y - 70} fill="#c5d5e4" stroke={N} strokeWidth={5} />
      {/* dây treo và đĩa (đĩa luôn nằm ngang) */}
      {[
        [h.trai, h.diaTrai, traiCon],
        [h.phai, h.diaPhai, phaiCon],
      ].map(([dau, dia, con], i) => {
        const d = dau as Pt;
        const c = dia as Pt;
        return (
          <g key={i}>
            <path d={`M ${d.x} ${d.y} L ${c.x - 158} ${c.y} M ${d.x} ${d.y} L ${c.x + 158} ${c.y}`} stroke={N} strokeWidth={4} strokeLinecap="round" />
            <g transform={`translate(${c.x} ${c.y})`}>
              <Dia>{con as ReactNode}</Dia>
            </g>
          </g>
        );
      })}
      {/* đòn cân quay quanh trục */}
      <g transform={`rotate(${-gocDo})`}>
        <rect x={-DAI_CAN - 16} y={-13} width={2 * DAI_CAN + 32} height={26} rx={13} fill="#d9b27a" stroke={N} strokeWidth={5} />
        <path d={`M ${-DAI_CAN + 20} -4 H ${DAI_CAN - 20}`} stroke="#fff" strokeWidth={4} opacity={0.45} strokeLinecap="round" />
        <circle cx={-DAI_CAN} cy={0} r={15} fill="#f0cc96" stroke={N} strokeWidth={4.5} />
        <circle cx={DAI_CAN} cy={0} r={15} fill="#f0cc96" stroke={N} strokeWidth={4.5} />
      </g>
      {/* trục xoay có hai chấm mắt */}
      <circle r={50} fill="#9db1c4" stroke={N} strokeWidth={5} />
      <circle r={38} fill="#c5d5e4" opacity={0.6} />
      <Mat gap={42} r={10} y={-2} t={t} seed={4} nhin={nhin ?? {x: -0.55, y: -0.2}} />
      <path d="M -38 -34 L -10 -40 M 10 -40 L 38 -34" stroke={N} strokeWidth={5} strokeLinecap="round" opacity={0} />
    </g>
  );
};

/** Tâm miệng đĩa trái/phải theo toạ độ thế giới tại góc cân `gocDo` (để các vật khác đứng/nhảy lên đĩa) */
export const diaTheGioi = (gocDo: number) => {
  const h = hinhCan(gocDo);
  return {trai: {x: CAN_PK.x + h.diaTrai.x, y: CAN_PK.y + h.diaTrai.y}, phai: {x: CAN_PK.x + h.diaPhai.x, y: CAN_PK.y + h.diaPhai.y}};
};

/* ---------------- quả cân yếu tố nguy cơ ---------------- */
export type KieuCan = 'thuaCan' | 'itVanDong' | 'nguoiThan' | 'tien' | 'tuoi' | 'lienQuan';
export const CAO_CAN: Record<KieuCan, number> = {thuaCan: 86, itVanDong: 86, nguoiThan: 86, tien: 86, tuoi: 86, lienQuan: 58};
const BieuTuong = ({kieu, chu35}: {kieu: KieuCan; chu35: string}) => {
  const line = {stroke: N, strokeWidth: 4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  switch (kieu) {
    case 'thuaCan':
      return (
        <g>
          <rect x={-26} y={-22} width={52} height={40} rx={10} fill="#fff" stroke={N} strokeWidth={4} />
          <path d="M -15 -6 A 15 15 0 0 1 15 -6" fill="none" stroke={N} strokeWidth={4} strokeLinecap="round" />
          <path d="M 0 -6 L 7 -15" stroke={N} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'itVanDong':
      return (
        <g {...line}>
          <path d="M -16 -20 V 14 M -16 4 H 16 M 16 4 V 16 M -16 14 V 18" />
          <path d="M -16 -20 H -8" />
        </g>
      );
    case 'nguoiThan':
      return (
        <g {...line}>
          <path d="M 0 18 V -4 M 0 -4 L -16 -14 M 0 -4 L 16 -14 M 0 8 L -12 0" />
          <circle cx={-17} cy={-17} r={5.5} fill="#fff" />
          <circle cx={17} cy={-17} r={5.5} fill="#fff" />
          <circle cx={0} cy={-26} r={5.5} fill="#fff" />
        </g>
      );
    case 'tien':
      return (
        <g>
          <path d="M -24 14 A 24 24 0 0 1 -12 -8" fill="none" stroke="#7dc09a" strokeWidth={7} strokeLinecap="round" />
          <path d="M -12 -8 A 24 24 0 0 1 12 -8" fill="none" stroke="#f2c063" strokeWidth={7} strokeLinecap="round" />
          <path d="M 12 -8 A 24 24 0 0 1 24 14" fill="none" stroke="#c0561b" strokeWidth={7} strokeLinecap="round" />
          <path d="M 0 12 L 9 -12" stroke={N} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={0} cy={12} r={4.5} fill={N} />
        </g>
      );
    case 'tuoi':
      return (
        <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={N}>
          {chu35}
        </text>
      );
    default:
      return (
        <g {...line}>
          <path d="M -14 -8 H 14 L 10 16 H -10 Z" fill="#fff" />
          <path d="M 6 -8 L 12 -26 L 20 -30" />
        </g>
      );
  }
};

/** Quả cân: gốc ở giữa đáy; `co` cỡ; mắt trung tính nhìn về phía bàn cân; `mau` thân */
export const QuaCanVe = ({kieu, t, seed = 0, chu35 = '35+', mau = '#e7a468', co = 1}: {kieu: KieuCan; t: number; seed?: number; chu35?: string; mau?: string; co?: number}) => {
  const small = kieu === 'lienQuan';
  const h = CAO_CAN[kieu];
  const wb = small ? 70 : 98;
  const wt = small ? 50 : 70;
  return (
    <g transform={`scale(${co})`}>
      <path d={`M ${-wb / 2} 0 L ${-wt / 2} ${-h} H ${wt / 2} L ${wb / 2} 0 Z`} fill={mau} stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${-wt / 2 + 8} ${-h + 10} L ${-wb / 2 + 14} -12`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <path d={`M -12 ${-h} C -12 ${-h - 24} 12 ${-h - 24} 12 ${-h}`} fill="none" stroke={N} strokeWidth={5.5} strokeLinecap="round" />
      <Mat x={0} y={small ? -h + 18 : -h + 22} gap={small ? 24 : 30} r={small ? 5.5 : 6.5} t={t} seed={seed} nhin={{x: 0.45, y: 0.1}} />
      <g transform={`translate(0 ${small ? -18 : -26}) scale(${small ? 0.55 : 0.7})`}>
        <BieuTuong kieu={kieu} chu35={chu35} />
      </g>
    </g>
  );
};

/* ---------------- viên đường, ly đồ uống, thùng ---------------- */
/** Viên đường: khối lập phương nhìn xiên có hai chấm mắt; gốc ở giữa đáy */
export const VienDuong = ({t, seed = 1, nhin, co = 1}: {t: number; seed?: number; nhin?: Pt; co?: number}) => (
  <g transform={`scale(${co})`}>
    <ellipse cx={4} cy={4} rx={50} ry={8} fill={N} opacity={0.14} />
    <path d="M -44 0 V -78 L -28 -96 H 56 L 44 -78 V 0 Z" fill="#fffdf6" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -44 -78 H 44 M 44 -78 L 56 -96 M 44 -78 V 0" fill="none" stroke={N} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -34 -66 L -30 -52" stroke="#d9e4ee" strokeWidth={4} strokeLinecap="round" />
    <Mat x={0} y={-36} gap={34} r={8.5} t={t} seed={seed} nhin={nhin ?? {x: 0.3, y: -0.1}} />
  </g>
);

/** Ly đồ uống có đường (ống hút nghiêng gần thẳng đứng); gốc ở giữa đáy */
export const LyNuoc = ({t, seed = 2, nhin}: {t: number; seed?: number; nhin?: Pt}) => (
  <g>
    <ellipse cx={4} cy={4} rx={52} ry={8} fill={N} opacity={0.14} />
    <path d="M 20 -150 L 30 -176 H 46" fill="none" stroke={N} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 20 -150 L 30 -176 H 46" fill="none" stroke="#f26e21" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -46 -140 L -36 0 H 36 L 46 -140 Z" fill="#f7e3b0" fillOpacity={0.92} stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -43 -94 H 43 L 40 -50 H -40 Z" fill="#f2b45a" opacity={0.7} />
    <path d="M -46 -140 H 46" stroke={N} strokeWidth={5} strokeLinecap="round" />
    <Mat x={0} y={-62} gap={32} r={8} t={t} seed={seed} nhin={nhin ?? {x: -0.3, y: 0.1}} />
  </g>
);

/** Thùng gỗ hở có biển "không trực tiếp gây bệnh" (biển hiện khi `bien` > 0); gốc ở giữa đáy (THUNG_PK) */
export const ThungNgan = ({bien, chu}: {bien: number; chu: string}) => (
  <g>
    <ellipse cx={0} cy={6} rx={190} ry={14} fill={N} opacity={0.13} />
    <path d="M -170 -170 L -154 0 H 154 L 170 -170" fill="#e3b783" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -166 -112 H 166 M -160 -56 H 160" stroke={N} strokeWidth={3.5} opacity={0.5} />
    <rect x={-182} y={-190} width={364} height={26} rx={8} fill="#f0cc96" stroke={N} strokeWidth={5} />
    {bien > 0.02 && (
      <g opacity={bien} transform={`translate(0 ${-400 - 12 * (1 - bien)})`}>
        <path d="M -120 20 V 210 M 120 20 V 210" stroke={N} strokeWidth={4} />
        <rect x={-232} y={-52} width={464} height={72} rx={14} fill="#fffdf6" stroke={N} strokeWidth={5} />
        <text y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={N}>
          {chu}
        </text>
      </g>
    )}
  </g>
);
void THUNG_PK;

/* ---------------- người hạt đậu không mặt ---------------- */
/** Người hạt đậu: gốc ở giữa bàn chân, cao ~230; `manh` thân thon, `tron` thân tròn đầy; `mau` thân. Không mặt. */
export const NguoiHatDau = ({kieu, mau, op = 1, co = 1, tho = 0}: {kieu: 'manh' | 'tron'; mau: string; op?: number; co?: number; tho?: number}) => {
  const s = 1 + 0.012 * Math.sin(tho * 1.6);
  const than =
    kieu === 'manh'
      ? 'M -50 0 C -56 -56 -44 -120 0 -148 C 44 -120 56 -56 50 0 Z'
      : 'M -84 0 C -94 -56 -70 -132 0 -144 C 70 -132 94 -56 84 0 Z';
  return (
    <g transform={`scale(${co * s} ${co * s})`} opacity={op}>
      <ellipse cx={4} cy={6} rx={kieu === 'manh' ? 62 : 96} ry={10} fill={N} opacity={0.14} />
      <path d={than} fill={mau} stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-186} r={40} fill={mau} stroke={N} strokeWidth={5} />
      <path d="M -26 -104 Q 0 -92 26 -104" fill="none" stroke="#fff" strokeWidth={4} opacity={0.4} strokeLinecap="round" />
    </g>
  );
};

/** Nhãn "Hình minh họa" nằm sát sàn, dưới chân người */
export const NhanMinhHoa = ({chu, op = 1}: {chu: string; op?: number}) => (
  <g opacity={op}>
    <rect x={-124} y={-6} width={248} height={46} rx={23} fill="#fffdf6" stroke={N} strokeWidth={3.5} />
    <text y={29} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={N}>
      {chu}
    </text>
  </g>
);

/* ---------------- ô cửa sáng đèn (vật chủ đề) ---------------- */
export const CuaSoPhong = ({t, sang}: {t: number; sang: number}) => {
  const {w, h} = CUA_SO_PK;
  const kinh = tron('#9fb3c8', '#fff3bd', sang);
  return (
    <g transform={`translate(${CUA_SO_PK.x} ${CUA_SO_PK.y})`}>
      <ellipse cx={0} cy={20} rx={520 * (0.4 + 0.6 * sang)} ry={470 * (0.4 + 0.6 * sang)} fill="url(#tg-warm)" opacity={0.95 * sang} />
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={14} fill="#e3b783" stroke={N} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={kinh} stroke={N} strokeWidth={5} />
      <path d={`M 0 ${-h / 2} V ${h / 2} M ${-w / 2} 0 H ${w / 2}`} stroke={N} strokeWidth={6} />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w / 2 - 22} height={h / 2 - 26} rx={6} fill="#fff" opacity={0.28 * sang} />
      <path d={`M ${-w / 2 - 34} ${h / 2 + 18} H ${w / 2 + 34}`} stroke={N} strokeWidth={10} strokeLinecap="round" />
      <path d={`M ${-w / 2 - 40} ${-h / 2 - 30} Q ${-w / 2 + 10} ${h / 4} ${-w / 2 - 14} ${h / 2}`} fill="#f0c9b0" stroke={N} strokeWidth={4} opacity={0.95} />
      <path d={`M ${w / 2 + 40} ${-h / 2 - 30} Q ${w / 2 - 10} ${h / 4} ${w / 2 + 14} ${h / 2}`} fill="#f0c9b0" stroke={N} strokeWidth={4} opacity={0.95} />
      {/* ánh sáng đổ xuống sàn nhà tuỳ sang */}
      <path d={`M ${-w / 2} ${h / 2 + 20} L ${-w / 2 - 120} ${SAN_Y - CUA_SO_PK.y + 400} H ${w / 2 + 120} L ${w / 2} ${h / 2 + 20} Z`} fill="#fff3bd" opacity={0.2 * sang} />
      <g opacity={0.5 + 0.1 * Math.sin(t * 1.2)} />
    </g>
  );
};

/** helper cho cảnh: thang đo 0..1 tuỳ hộp */
export const doHien = (t: number, a: number, d = 0.5) => muot(t, a, d);
export {smooth, tien};
