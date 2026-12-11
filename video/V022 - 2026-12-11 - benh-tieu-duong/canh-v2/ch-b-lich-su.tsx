/* Chương 2 "Lịch sử", các cảnh MỚI quanh đoạn bàn giấy có sẵn (s6-s8):
   - LichSuTruoc: c2-1…c2-3 (khung 2213 → 2947): tờ giấy con phố nằm giữa bàn; máy quay đi một vòng quanh nó: tờ giấy năm 1889 (phiếu xưởng tuỵ, chú chó, hạt đường dồn lại), tờ giấy chiếc đĩa gần trống (giấy sẫm lại),
     quyển sổ tài liệu (chữa khỏi bị gạch, giảm triệu chứng, dải ô ngày) rồi về HOME; khung cuối KHỚP khung đầu của DoanBanGiayS6S8 (bàn trơn, tờ giấy con phố 1500x844 ở giữa, không trôi, không tiền cảnh).
   - LichSuSau: c2-4…c2-6 (khung 3935 → 4533): nối liền từ khung cuối của s8 (cùng đồ, cùng máy quay), lùi xa còn ánh đèn và ô cửa sáng, rồi trượt sang tờ Nobel 1923 và tờ chứng nhận bằng sáng chế.
   Vẽ theo khung tuyệt đối; nền, đồ trang trí và lớp thị sai dùng lại the-gioi-ban-giay.tsx. Phụ đề, dấu thương hiệu, ruy băng chương do khung ghép và ch-b.tsx vẽ. */
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {Layer, THI_SAI, inView, type Cam, type Pt} from '../../src/dai/the-gioi';
import type {Bez} from '../../src/dai/the-gioi/the-gioi-math';
import {
  BIEU_DO, BO_LOC, BanGiayDefsTong, BanGiayNen, BieuDo, BoLoc, ChuVietTay, GIAY_BAT_DAU, GIUONG, HOME, KHAY, Khay, Khoanh, LICH, LichTuong, MAU_BAN, MAU_GIAY, MO, NetMuc, TaiAnhTruoc, TienCanhBan, ToGiay, ToPho, VongMuc, GiuongBenh, muot, thoiGianViet, tien,
} from './the-gioi-ban-giay';
import vanGiay from './ban-giay-van-giay.png';
import {PHO_SRC} from './ban-giay-pho';
import {daRoi, doToi, lechRoi, nay, smooth} from './ch-b-can';
import {FPS, KHUNG_C24, KHUNG_CH2, KHUNG_HET_CH2, KHUNG_S6, SO_TAY, T21, T22, T23, T24, T25, T26, TO_A, TO_B, TO_BANG, TO_NOBEL, giayThu} from './ch-b-hang';
import {mayLichSuSau, mayLichSuTruoc} from './ch-b-may-quay';
import {ChoNgoi, ConDau, DaiNgay, DiaTrong, DongHat, DongXu, HuyChuong, MuiTen, PHIEU, PhieuXuong, SoTaiLieu, diemTrenDuong, toaDoTo} from './ch-b-ve-giay';
import {CHU_B} from './chu-b';

const MUC = MAU_GIAY.muc;

/** Khung chung của một cảnh bàn giấy: mặt bàn, nền thị sai, lớp chủ thể (children), tiền cảnh; `lop` vẽ trên cùng (toàn màn hình) */
const KhungBan = ({t, cam, tienCanhTu, tienCanhOp = 1, children, lop}: {t: number; cam: Cam; tienCanhTu: number; tienCanhOp?: number; children: ReactNode; lop?: ReactNode}) => (
  <AbsoluteFill style={{background: MAU_BAN}}>
    <TaiAnhTruoc src={[vanGiay, ...(PHO_SRC ? [PHO_SRC] : [])]} />
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <BanGiayDefsTong />
      <BanGiayNen cam={cam} />
      <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
        {children}
      </Layer>
      {lop}
      {tienCanhOp > 0.002 && (
        <g opacity={tienCanhOp}>
          <TienCanhBan t={t} cam={cam} tu={tienCanhTu} />
        </g>
      )}
    </svg>
  </AbsoluteFill>
);

/** Phủ tối "giấy sẫm lại" trên màn hình (độ tối 0..1) */
const PhuToi = ({toi}: {toi: number}) =>
  toi > 0.002 ? (
    <g>
      <rect width={1920} height={1080} fill="#3b2a1e" opacity={0.3 * toi} />
      <rect width={1920} height={1080} fill="url(#bb-toi-vien)" opacity={toi} />
    </g>
  ) : null;
const ToiDefs = () => (
  <defs>
    <radialGradient id="bb-toi-vien" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.45" stopColor="#2a1d12" stopOpacity="0" />
      <stop offset="1" stopColor="#2a1d12" stopOpacity="0.5" />
    </radialGradient>
  </defs>
);

/* ============================================================ c2-1 … c2-3 ============================================================ */
const T_VAO = KHUNG_CH2 / FPS;
const T_RA = KHUNG_S6 / FPS;
const TOI = {a0: 2538 / FPS, a1: 2584 / FPS, b0: 2888 / FPS, b1: (KHUNG_S6 - 2) / FPS};
/** Sau khi máy quay rời khỏi tờ giấy năm 1889 (giây), mọi nét bay ra ngoài tờ giấy tắt đi để khung cuối khớp đúng s6 */
const T_RUI_TO_A = 2700 / FPS;
const PHIEU_VAO = {x: 250, y: 300}; // chỗ phiếu nằm trên tờ giấy 1889 (cục bộ)
const PHIEU_NANG = {x: -190, y: 330, goc: -8}; // chỗ phiếu bay tới: nhấc khỏi tờ giấy, lơ lửng bên trái
/** mũi tên từ chữ "Manh mối" tới đống hạt: xuất phát DƯỚI chữ rồi đi ngang, không cắt qua chữ */
const CAM_MUCTIEU: Bez = [
  {x: 110, y: 462},
  {x: 150, y: 512},
  {x: 230, y: 532},
  {x: 340, y: 524},
];

export const LichSuTruoc = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = mayLichSuTruoc(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);
  const toi = doToi(t, TOI.a0, TOI.a1, TOI.b0, TOI.b1);
  const cuoi = 1 - smooth((t - (T_RA - 1.4)) / 1.2); // tiền cảnh tắt dần ở cuối để khung cuối khớp s6 (s6 chưa có tiền cảnh)
  const rui = 1 - muot(t, T_RUI_TO_A, 0.5);

  /* tờ giấy 1889 */
  const bay = muot(t, T21.cat, 0.95);
  const phieu0 = toaDoTo(TO_A, PHIEU_VAO);
  const phieu1 = toaDoTo(TO_A, {x: PHIEU_NANG.x, y: PHIEU_NANG.y});
  const pv = nay(t - 2262 / FPS, 7, 11); // phiếu nảy vào tờ giấy khi máy quay tới
  const phieuPos = {x: phieu0.x + (phieu1.x - phieu0.x) * bay, y: phieu0.y + (phieu1.y - phieu0.y) * bay - 40 * Math.sin(Math.PI * bay)};
  const phieuGoc = TO_A.goc + (PHIEU_NANG.goc - TO_A.goc) * bay;
  const tieuDe = tien(t, T21.nam, thoiGianViet(CHU_B.minkowski.length, 0.055, 0.5, 2.0));
  const lienKet = tien(t, T21.tuyLienQuan, 0.9);

  /* tờ giấy chiếc đĩa */
  const dia = tien(t, 2548 / FPS, 1.4);
  const la = 1 - muot(t, T22.kieng, T22.khatKhe + 0.35 - T22.kieng);
  const nam1915 = tien(t, T22.truoc, thoiGianViet(CHU_B.anKieng.length, 0.14, 0.9, 1.6));

  return (
    <KhungBan
      t={t}
      cam={cam}
      tienCanhTu={T_VAO + 1.0}
      tienCanhOp={cuoi}
      lop={
        <>
          <ToiDefs />
          <PhuToi toi={toi} />
        </>
      }
    >
      {ok(-300, -300, 2200, 1400) && <ToPho src={PHO_SRC} />}

      {/* tờ giấy ghi chuyện năm 1889 */}
      {ok(TO_A.x - 800, TO_A.y - 520, TO_A.x + 800, TO_A.y + 520) && (
        <>
          <ToGiay x={TO_A.x} y={TO_A.y} w={TO_A.w} h={TO_A.h} goc={TO_A.goc}>
            <ChuVietTay x={TO_A.w / 2 + 40} y={100} text={CHU_B.minkowski} p={tieuDe} size={50} anchor="middle" seed={2} vien={null} />
            <NetMuc d="M 80 592 H 910" p={tien(t, T_VAO + 1.5, 1.0)} w={4} op={0.4} />
            {/* chỗ trống của phiếu (khung nét đứt) hiện ra khi phiếu rời đi */}
            <rect x={PHIEU_VAO.x - PHIEU.w / 2} y={PHIEU_VAO.y - PHIEU.h / 2} width={PHIEU.w} height={PHIEU.h} fill="none" stroke={MUC} strokeWidth={3.5} strokeDasharray="12 10" opacity={0.6 * bay} />
            <ChoNgoi x={700} y={590} s={1.1} p={tien(t, T21.joseph, 1.4)} t={t} />
            <DongHat t={t} t0={T21.chuBi} x={300} y={568} />
            <ChuVietTay x={60} y={426} text={CHU_B.manhMoi} p={tien(t, T21.manhMoi, thoiGianViet(8))} size={68} mau={MAU_GIAY.son} seed={6} vien={null} />
            <MuiTen b={CAM_MUCTIEU} p={lienKet} mau={MAU_GIAY.son} />
            <g opacity={rui}>
              <VongMuc cx={PHIEU_NANG.x} cy={PHIEU_NANG.y} rx={190} ry={150} seed={5} p={tien(t, T21.tuyLienQuan + 0.15, 0.9)} />
            </g>
          </ToGiay>
          {/* phiếu xưởng tuỵ: nằm trên tờ giấy rồi nhấc lên khi nói "cắt" */}
          <g transform={`translate(${phieuPos.x.toFixed(1)} ${phieuPos.y.toFixed(1)}) rotate(${phieuGoc.toFixed(2)}) scale(${(pv * (1 + 0.05 * bay)).toFixed(3)})`} opacity={Math.min(1, pv * 3) * rui}>
            <PhieuXuong t={t} nang={bay} />
          </g>
        </>
      )}

      {/* tờ giấy chiếc đĩa gần trống */}
      {ok(TO_B.x - 800, TO_B.y - 520, TO_B.x + 800, TO_B.y + 520) && (
        <ToGiay x={TO_B.x} y={TO_B.y} w={TO_B.w} h={TO_B.h} goc={TO_B.goc}>
          <ChuVietTay x={TO_B.w / 2} y={96} text={CHU_B.anKieng} p={nam1915} size={88} anchor="middle" seed={4} vien={null} />
          <DiaTrong t={t} la={la} p={dia} />
        </ToGiay>
      )}

      {/* quyển sổ tài liệu y học */}
      {ok(SO_TAY.x - 700, SO_TAY.y - 500, SO_TAY.x + 700, SO_TAY.y + 650) && (
        <g transform={`translate(${SO_TAY.x} ${SO_TAY.y})`}>
          <SoTaiLieu t={t} tViet1={T23.chua - 0.25} tGach={T23.khoi + 0.1} tViet2={T23.giam} tTich={T23.giam + 1.2} />
          <g transform="translate(0 330)">
            <DaiNgay t={t} t0={T23.keoDai} t1={T23.nay + 0.1} />
          </g>
        </g>
      )}
    </KhungBan>
  );
};

/* ============================================================ c2-4 … c2-6 ============================================================ */
const NOBEL_CUC_BO = {medal: {x: 290, y: 430}, title: {x: 760, y: 128}, banting: {x: 520, y: 262}, macleod: {x: 520, y: 354}, best: {x: 650, y: 660}, collip: {x: 900, y: 660}};
const NGOAC = 'M 880 212 Q 928 212 928 252 V 282 Q 928 304 962 304 Q 928 304 928 326 V 356 Q 928 396 880 396';
const MT_BEST: Bez = [
  {x: 958, y: 312},
  {x: 940, y: 430},
  {x: 830, y: 520},
  {x: 748, y: 592},
];
const MT_COLLIP: Bez = [
  {x: 964, y: 312},
  {x: 1010, y: 430},
  {x: 1020, y: 520},
  {x: 1010, y: 592},
];
/** Đồng xu chạy theo mũi tên: 3 đồng cách nhau 0,22 s, mỗi đồng đi 0,95 s, thu nhỏ dần khi tới */
const XuChay = ({t, t0, b}: {t: number; t0: number; b: Bez}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const u = (t - t0 - i * 0.22) / 0.95;
      if (u <= 0 || u >= 1.02) return null;
      const p: Pt = diemTrenDuong(b, smooth(u));
      return (
        <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${(0.34 * (1 - 0.2 * u)).toFixed(3)})`} opacity={Math.min(1, u * 6) * (1 - smooth((u - 0.92) / 0.1))}>
          <DongXu />
        </g>
      );
    })}
  </g>
);

export const LichSuSau = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const tb = giayThu(frame);
  const cam = mayLichSuSau(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);

  /* ánh đèn quanh ô cửa trong hình vẽ giường bệnh (vật chủ đề), mạnh dần trong c2-4 */
  const den = muot(t, T24.insulin, 2.6) * (1 - 0.35 * muot(t, T24.het + 0.6, 1.2));
  const cua = {x: GIUONG.x - GIUONG.w / 2 + 200, y: GIUONG.y - GIUONG.h / 2 + 200};
  const banAn = tien(t, T24.banAn, 0.6);
  const gach = tien(t, T24.thanh, 0.3);
  const songChung = tien(t, T24.song, thoiGianViet(CHU_B.songChung.length, 0.06, 0.5, 1.2));

  /* tờ Nobel */
  const to = TO_NOBEL;
  const huy = tien(t, T25.nam + 0.3, 1.2);
  const nob = NOBEL_CUC_BO;

  /* tờ chứng nhận */
  const bg = TO_BANG;
  const roiXu = nay(t - T26.gia, 7, 12);

  return (
    <KhungBan t={t} cam={cam} tienCanhTu={GIAY_BAT_DAU}>
      {/* đồ của đoạn s6-s8 ở trạng thái cuối (cùng t bản thử) */}
      {ok(BO_LOC.x - 450, 200, BO_LOC.x + 450, 950) && <BoLoc t={tb} />}
      {ok(LICH.x - 250, LICH.y - 400, LICH.x + 250, LICH.y + 340) && <LichTuong t={tb} />}
      {ok(BIEU_DO.x - 400, BIEU_DO.y - 300, BIEU_DO.x + 400, BIEU_DO.y + 300) && <BieuDo t={tb} />}
      {ok(GIUONG.x - 600, GIUONG.y - 400, GIUONG.x + 600, GIUONG.y + 400) && <GiuongBenh t={tb} />}
      {ok(KHAY.x - 300, KHAY.y - 200, KHAY.x + 300, KHAY.y + 200) && <Khay t={tb} />}
      <Khoanh t={tb} cx={LICH.x} cy={LICH.y + 70} rx={125} ry={98} seed={9} tu={MO.ngay23} />

      {/* c2-4: ánh đèn, ô cửa sáng, "bản án" đổi thành "sống chung" (đặt ở khoảng trống bên phải biểu đồ, nơi máy quay đang lướt tới) */}
      <ellipse cx={cua.x} cy={cua.y} rx={760} ry={620} fill="url(#bg-den-ban)" opacity={0.85 * den} />
      <g opacity={muot(t, T24.insulin, 0.5)}>
        <ChuVietTay x={7700} y={700} text={CHU_B.banAn} p={banAn} size={150} mau={MAU_GIAY.son} anchor="middle" seed={5} />
        <NetMuc d="M 7480 664 C 7620 640 7800 690 7940 660" p={gach} mau={MAU_GIAY.muc} w={11} />
        <ChuVietTay x={7700} y={880} text={CHU_B.songChung} p={songChung} size={150} mau={MAU_GIAY.chuXanh} anchor="middle" seed={8} />
      </g>

      {/* c2-5: Nobel 1923 */}
      {ok(to.x - 700, to.y - 480, to.x + 700, to.y + 480) && (
        <ToGiay x={to.x} y={to.y} w={to.w} h={to.h} goc={to.goc}>
          <ChuVietTay x={nob.title.x} y={nob.title.y} text={CHU_B.nobel} p={tien(t, T25.nobel - 0.1, 1.2)} size={74} anchor="middle" seed={3} vien={null} />
          <g transform={`translate(${nob.medal.x} ${nob.medal.y})`}>
            <HuyChuong t={t} p={huy} />
          </g>
          <ChuVietTay x={nob.banting.x} y={nob.banting.y} text={CHU_B.banting} p={tien(t, T25.banting, thoiGianViet(7))} size={76} seed={5} vien={null} />
          <ChuVietTay x={nob.macleod.x} y={nob.macleod.y} text={CHU_B.macleod} p={tien(t, T25.macleod, thoiGianViet(7))} size={76} seed={7} vien={null} />
          <NetMuc d={NGOAC} p={tien(t, T25.chia, 0.45)} w={7} />
          <MuiTen b={MT_BEST} p={tien(t, T25.chia + 0.45, 0.7)} />
          <MuiTen b={MT_COLLIP} p={tien(t, T25.chia + 0.55, 0.7)} />
          <XuChay t={t} t0={T25.chia + 0.8} b={MT_BEST} />
          <XuChay t={t} t0={T25.chia + 0.9} b={MT_COLLIP} />
          <ChuVietTay x={nob.best.x} y={nob.best.y} text={CHU_B.best} p={tien(t, T25.best, thoiGianViet(4))} size={72} seed={9} vien={null} />
          <ChuVietTay x={nob.collip.x} y={nob.collip.y} text={CHU_B.collip} p={tien(t, T25.collip, thoiGianViet(6))} size={72} seed={11} vien={null} />
        </ToGiay>
      )}

      {/* c2-6: bằng sáng chế nhượng cho Đại học Toronto với giá một đô la */}
      {ok(bg.x - 700, bg.y - 480, bg.x + 700, bg.y + 480) && (
        <ToGiay x={bg.x} y={bg.y} w={bg.w} h={bg.h} goc={bg.goc}>
          <rect x={34} y={34} width={bg.w - 68} height={bg.h - 68} fill="none" stroke={MUC} strokeWidth={4} />
          <rect x={50} y={50} width={bg.w - 100} height={bg.h - 100} fill="none" stroke={MUC} strokeWidth={2} opacity={0.6} />
          <ChuVietTay x={bg.w / 2} y={170} text={CHU_B.daiHocToronto} p={tien(t, T26.nhuong + 0.3, 1.3)} size={78} anchor="middle" seed={2} vien={null} />
          {[260, 316, 372, 428].map((y, i) => (
            <path key={y} d={`M 130 ${y} h ${i === 3 ? 480 : 740}`} stroke={MUC} strokeWidth={5} strokeLinecap="round" opacity={0.3 * muot(t, T26.va + i * 0.1, 0.5)} />
          ))}
          <g transform="translate(790 590)">
            <ConDau t={t} t0={T26.nhuong} />
          </g>
          {daRoi(t, T26.gia, 0.35) && (
            <g transform={`translate(250 ${590 + lechRoi(t, T26.gia, 0.35, 560)}) scale(${1 + 0.06 * Math.max(0, roiXu - 1)})`}>
              <DongXu />
            </g>
          )}
          <ChuVietTay x={360} y={612} text={CHU_B.motDoLa} p={tien(t, T26.mot, thoiGianViet(7))} size={76} seed={4} vien={null} />
        </ToGiay>
      )}
    </KhungBan>
  );
};

/** Khung đầu / hết (độc quyền) của các đoạn do tệp này vẽ (dùng ở ch-b.tsx) */
export const DOAN = {
  truoc: {tu: KHUNG_CH2, den: KHUNG_S6},
  sau: {tu: KHUNG_C24, den: KHUNG_HET_CH2},
};
