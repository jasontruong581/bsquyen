/* Chương 4 "Nguyên nhân" (c4-1…c4-5): một thế giới "phòng khám" liền mạch, máy quay đi từ người bệnh và tấm bảng (type 1) sang bàn cân (type 2: năm quả cân yếu tố nguy cơ rơi lên đĩa trái),
   viên đường nhảy vào thùng "không trực tiếp gây bệnh", ly đồ uống và quả cân "có liên quan", ba người hạt đậu (cân nặng không quyết định bệnh), rồi dừng ở ô cửa sáng đèn khi nói "không phải là lỗi của người mắc".
   Không cắt, không chuyển mờ giữa các cảnh; nối bằng vật. Nhãn chữ ở chu-b.ts (≤ 2 nhãn cùng lúc). Phụ đề, dấu thương hiệu, ruy băng do khung ghép và ch-b.tsx vẽ. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {MAU} from '../../src/dai/layout-ngang';
import {HatBuiSang, Layer, TheGioiDefs, THI_SAI, TienCanh, inView} from '../../src/dai/the-gioi';
import {CHU} from '../canh/chu-tren-hinh';
import {CHU_B} from './chu-b';
import {DO_TRE_CAN, FPS, NHAN_PK, HOME_PK, NGUOI_C41, NGUOI_C45, QUAY_X0, QUAY_X1, QUAY_Y, SAN_Y, T41, T42, T43, T44, T45, BANG_PK, CAN_PK, CUA_SO_PK, THUNG_PK} from './ch-b-hang';
import {mayPhongKham} from './ch-b-may-quay';
import {daRoi, gocCan, lechRoi, muot, nay, nhay, type QuaCan} from './ch-b-can';
import {BanCan, CuaSoPhong, LyNuoc, NguoiHatDau, NhanMinhHoa, PhongKhamDefs, PhongKhamNen, QuaCanVe, SanVaQuay, ThungNgan, VienDuong, type KieuCan} from './ch-b-phong-kham';
import {ConDau, PhieuXuong} from './ch-b-ve-giay';

const N = MAU.navy;

/** Vị trí các quả cân trên đĩa trái (toạ độ cục bộ đĩa, gốc ở tâm miệng đĩa, y âm = lên trên) */
const O_CAN: {kieu: KieuCan; x: number; y: number; mau: string; chu: string}[] = [
  {kieu: 'thuaCan', x: -108, y: 0, mau: '#e7a468', chu: CHU_B.thuaCan},
  {kieu: 'itVanDong', x: 0, y: 0, mau: '#9fc5e8', chu: CHU_B.itVanDong},
  {kieu: 'nguoiThan', x: 108, y: 0, mau: '#c9b3e6', chu: CHU_B.nguoiThan},
  {kieu: 'tien', x: -54, y: -86, mau: '#c4d3a0', chu: CHU_B.tienTieuDuong},
  {kieu: 'tuoi', x: 54, y: -86, mau: '#f0b6a2', chu: CHU_B.tuoi},
];
const O_LIEN_QUAN = {kieu: 'lienQuan' as KieuCan, x: 0, y: -172, mau: '#f2c063'};
const T_ROI_CAN = T43.map((x) => x.chu + DO_TRE_CAN);
const T_LIEN_QUAN = T44.lienQuan + 0.15;
/** Danh sách quả cân và độ nghiêng thêm: năm yếu tố rồi quả "có liên quan" nhỏ */
const QUA: QuaCan[] = [...T43.map((x, i) => ({tRoi: T_ROI_CAN[i], goc: x.goc})), {tRoi: T_LIEN_QUAN, goc: 1.2}];

/** Nhãn dạng thẻ giấy: đặt theo toạ độ thế giới (lớp chủ thể), độ rộng theo số chữ */
const The = ({x, y, chu, op, co = 38}: {x: number; y: number; chu: string; op: number; co?: number}) => {
  if (op < 0.01) return null;
  const w = chu.length * co * 0.56 + 54;
  return (
    <g opacity={op} transform={`translate(${x} ${y - 8 * (1 - op)})`}>
      <rect x={-w / 2} y={-co * 0.95} width={w} height={co * 1.55} rx={co * 0.5} fill="#fffdf6" stroke={N} strokeWidth={4} />
      <text y={co * 0.14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={co} fill={N}>
        {chu}
      </text>
    </g>
  );
};
/** Mờ hiện rồi mờ đi trong [a, b] (giây) */
const hienAn = (t: number, a: number, b: number, d = 0.3) => muot(t, a, d) * (1 - muot(t, b - d, d));

export const NguyenNhan = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = mayPhongKham(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME_PK, m);

  /* ---------- c4-1: người bệnh, tấm bảng type 1 ---------- */
  const tTamBang = 6376 / FPS;
  const hoi1 = hienAn(t, NHAN_PK.hoi1.tu, NHAN_PK.hoi1.den);
  const hoi2 = muot(t, NHAN_PK.hoi2.tu, 0.4);
  const type1 = muot(t, NHAN_PK.type1.tu, 0.4);
  const tuMien = hienAn(t, NHAN_PK.tuMien.tu, NHAN_PK.tuMien.den);
  const pop1 = nay(t - tTamBang - 0.1, 7, 10);

  /* ---------- c4-2/3: bàn cân ---------- */
  const goc = gocCan(t, QUA);
  const type2 = hienAn(t, NHAN_PK.type2.tu, NHAN_PK.type2.den, 0.35);
  const nhanYeuTo = NHAN_PK.yeuTo.map((k) => hienAn(t, k.tu, k.den, 0.25));
  const nhanLienQuan = hienAn(t, NHAN_PK.lienQuan.tu, NHAN_PK.lienQuan.den, 0.3);
  const nhin = {x: -0.5, y: -0.15};

  /* ---------- c4-4: viên đường, thùng, ly ---------- */
  const tHop0 = T44.khongTrucTiep - 0.25;
  const tHop1 = T44.gayRa + 0.2;
  const dienDuong = muot(t, T44.an - 0.15, 0.35) * (t < tHop1 + 0.6 ? 1 : 0);
  const duong = nhay(t, tHop0, tHop1, {x: 2350, y: QUAY_Y - 6}, {x: THUNG_PK.x, y: QUAY_Y - 118}, 300);
  const bien = muot(t, NHAN_PK.bien.tu, 0.5) * (1 - muot(t, NHAN_PK.bien.den, 0.5));
  const dienLy = muot(t, T44.doUong - 0.1, 0.35);

  /* ---------- c4-5: ba người, ô cửa ---------- */
  const tNguoi = [T45.nhieu - 0.4, T45.trongKhi - 0.3, T45.trongKhi - 0.05];
  const nhanType2b = hienAn(t, NHAN_PK.type2b.tu, NHAN_PK.type2b.den, 0.3);
  const nhanThua = hienAn(t, NHAN_PK.thua.tu, NHAN_PK.thua.den, 0.25);
  const nhanKhong = hienAn(t, NHAN_PK.khong.tu, NHAN_PK.khong.den, 0.3);
  const sang = 0.3 + 0.7 * muot(t, T45.khongBenh + 0.5, 2.4);
  const toiNen = muot(t, T45.benh, 1.8);

  return (
    <AbsoluteFill style={{background: '#fbf1e1'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhongKhamDefs />
        <PhongKhamNen cam={cam} />
        {toiNen > 0.002 && <rect width={1920} height={1080} fill="#2a2440" opacity={0.42 * toiNen} />}
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_PK}>
          <SanVaQuay x0={QUAY_X0} x1={6200} />

          {/* tấm bảng treo tường: type 1 và xưởng tuỵ bị đóng dấu tự miễn */}
          {ok(BANG_PK.x - 400, BANG_PK.y - 300, BANG_PK.x + 400, BANG_PK.y + 300) && (
            <g transform={`translate(${BANG_PK.x} ${BANG_PK.y})`}>
              <path d={`M -180 ${-BANG_PK.h / 2} L 0 ${-BANG_PK.h / 2 - 90} L 180 ${-BANG_PK.h / 2}`} fill="none" stroke={N} strokeWidth={4} />
              <rect x={-BANG_PK.w / 2} y={-BANG_PK.h / 2} width={BANG_PK.w} height={BANG_PK.h} rx={18} fill="#fffdf6" stroke={N} strokeWidth={5} />
              <rect x={-BANG_PK.w / 2 + 16} y={-BANG_PK.h / 2 + 16} width={BANG_PK.w - 32} height={BANG_PK.h - 32} rx={10} fill="none" stroke={N} strokeWidth={2.5} opacity={0.35} />
              <text y={-BANG_PK.h / 2 + 108} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={82} fill={N} opacity={type1}>
                {CHU_B.type1}
              </text>
              <g transform="translate(0 36) scale(0.95)" opacity={muot(t, tTamBang + 0.4, 0.5)}>
                <PhieuXuong t={t} />
                <g transform="translate(96 16)">
                  <ConDau t={t} t0={T41.tuMien} r={64} />
                </g>
              </g>
              <text y={BANG_PK.h / 2 - 34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill={N} opacity={tuMien}>
                {CHU_B.tuMien}
              </text>
            </g>
          )}

          {/* người bệnh (hạt đậu không mặt) nhìn lên tấm bảng, dấu hỏi trên đầu */}
          {ok(NGUOI_C41.x - 300, NGUOI_C41.y - 500, NGUOI_C41.x + 300, NGUOI_C41.y + 100) && (
            <g transform={`translate(${NGUOI_C41.x} ${NGUOI_C41.y}) scale(${(0.94 + 0.06 * pop1).toFixed(3)})`} opacity={1 - muot(t, NHAN_PK.type1.tu + 0.3, 0.6)}>
              <NguoiHatDau kieu="manh" mau="#f0b6a2" tho={t} />
              <The x={0} y={-300} chu={CHU_B.hoi} op={hoi1} co={64} />
              <g transform="translate(215 -100)">
                <NhanMinhHoa chu={CHU.hinhMinhHoa} />
              </g>
            </g>
          )}
          {/* "chưa ai biết cách phòng ngừa": dấu hỏi ở góc tấm bảng */}
          <The x={BANG_PK.x + BANG_PK.w / 2 - 70} y={BANG_PK.y - BANG_PK.h / 2 + 70} chu={CHU_B.hoi} op={hoi2} co={64} />

          {/* bàn cân: đĩa trái chìm dần khi các quả cân rơi lên; đĩa phải để trống */}
          {ok(CAN_PK.x - 700, CAN_PK.y - 300, CAN_PK.x + 700, QUAY_Y + 60) && (
            <BanCan
              t={t}
              gocDo={goc}
              nhin={nhin}
              traiCon={
                <>
                  {O_CAN.map((o, i) =>
                    daRoi(t, T_ROI_CAN[i]) ? (
                      <g key={i} transform={`translate(${o.x} ${(o.y + lechRoi(t, T_ROI_CAN[i], 0.5, 900)).toFixed(1)}) scale(${(1 + 0.08 * Math.exp(-9 * Math.max(0, t - T_ROI_CAN[i])) * Math.cos(20 * Math.max(0, t - T_ROI_CAN[i]))).toFixed(3)} ${(1 - 0.08 * Math.exp(-9 * Math.max(0, t - T_ROI_CAN[i])) * Math.cos(20 * Math.max(0, t - T_ROI_CAN[i]))).toFixed(3)})`}>
                        <QuaCanVe kieu={o.kieu} t={t} seed={i + 1} mau={o.mau} chu35={CHU_B.tuoiQua} />
                      </g>
                    ) : null,
                  )}
                  {daRoi(t, T_LIEN_QUAN) && (
                    <g transform={`translate(${O_LIEN_QUAN.x} ${(O_LIEN_QUAN.y + lechRoi(t, T_LIEN_QUAN, 0.45, 700)).toFixed(1)})`}>
                      <QuaCanVe kieu="lienQuan" t={t} seed={7} mau={O_LIEN_QUAN.mau} />
                    </g>
                  )}
                </>
              }
            />
          )}
          <The x={CAN_PK.x} y={CAN_PK.y - 115} chu={CHU_B.type2} op={type2} />
          {nhanYeuTo.map((op, i) => (
            <The key={i} x={1700} y={125} chu={O_CAN[i].chu} op={op} />
          ))}
          <The x={1700} y={125} chu={CHU_B.coLienQuan} op={nhanLienQuan} />

          {/* viên đường nhảy vào thùng, biển "không trực tiếp gây bệnh" */}
          {ok(THUNG_PK.x - 500, THUNG_PK.y - 500, THUNG_PK.x + 500, THUNG_PK.y + 60) && (
            <>
              {dienDuong > 0.01 && (
                <g transform={`translate(${duong.x.toFixed(1)} ${duong.y.toFixed(1)})`} opacity={dienDuong}>
                  <VienDuong t={t} seed={3} nhin={{x: 0.6, y: -0.1}} />
                </g>
              )}
              <g transform={`translate(${THUNG_PK.x} ${THUNG_PK.y})`}>
                <ThungNgan bien={bien} chu={CHU_B.khongTrucTiep} />
              </g>
            </>
          )}
          {dienLy > 0.01 && ok(2150, 600, 2750, QUAY_Y + 40) && (
            <g transform={`translate(2470 ${QUAY_Y - 4}) scale(${(0.7 + 0.3 * nay(t - T44.doUong, 7, 10)).toFixed(3)})`} opacity={Math.min(1, dienLy * 2)}>
              <LyNuoc t={t} seed={5} nhin={{x: -0.4, y: -0.1}} />
            </g>
          )}

          {/* ba người hạt đậu: một người gầy mắc type 2, hai người tròn không bị bệnh */}
          {ok(NGUOI_C45[0].x - 300, SAN_Y - 300, NGUOI_C45[2].x + 300, SAN_Y + 200) && (
            <>
              {NGUOI_C45.map((n, i) => {
                const u = nay(t - tNguoi[i], 8, 11);
                if (u <= 0.01) return null;
                const mau = ['#9fc5e8', '#f0b6a2', '#c4d3a0'][i];
                return (
                  <g key={i} transform={`translate(${n.x} ${n.y}) scale(${(1.2 * Math.min(1.06, u)).toFixed(3)})`} opacity={1 - muot(t, T45.benh - 0.2, 0.6)}>
                    <NguoiHatDau kieu={n.kieu} mau={mau} tho={t + i} />
                  </g>
                );
              })}
              <The x={NGUOI_C45[0].x} y={NGUOI_C45[0].y - 340} chu={CHU_B.type2} op={nhanType2b} />
              <The x={(NGUOI_C45[1].x + NGUOI_C45[2].x) / 2} y={NGUOI_C45[1].y - 380} chu={CHU_B.thuaCan} op={nhanThua} />
              <The x={(NGUOI_C45[1].x + NGUOI_C45[2].x) / 2} y={NGUOI_C45[1].y - 380} chu={CHU_B.khongBiBenh} op={nhanKhong} />
              <g transform={`translate(${(NGUOI_C45[1].x + NGUOI_C45[2].x) / 2} ${NGUOI_C45[1].y + 40})`} opacity={muot(t, tNguoi[1], 0.5) * (1 - muot(t, T45.benh - 0.2, 0.6))}>
                <NhanMinhHoa chu={CHU.hinhMinhHoa} />
              </g>
            </>
          )}

          {/* ô cửa sáng đèn */}
          {ok(CUA_SO_PK.x - 700, CUA_SO_PK.y - 600, CUA_SO_PK.x + 700, CUA_SO_PK.y + 700) && <CuaSoPhong t={t} sang={sang} />}
        </Layer>
        <TienCanh t={t} cam={cam} home={HOME_PK} />
        <HatBuiSang t={t} cam={cam} home={HOME_PK} />
      </svg>
    </AbsoluteFill>
  );
};
