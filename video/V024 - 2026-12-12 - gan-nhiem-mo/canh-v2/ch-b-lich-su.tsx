/* Chương 2 "Lịch sử tên gọi" (c2-1…c2-7) trên bàn giấy, MỘT cú máy liền không cắt:
   tờ giấy Phố gan ở giữa bàn (nối từ Chương 1) → lịch 1980, tờ ghi Mayo Clinic, nhà khoa học nét mực, hai hàng 20 lam kính, kính hiển vi với vòng thị trường mẫu mô và dấu hỏi → hộp hồ sơ nhãn trống, bút viết NASH →
   hộp lớn NAFLD mở nắp (hai ngăn mẫu mô, chồng hồ sơ trống tên cao dần) → hai tem "Không do rượu", "Fatty" nhàu và bong, phiếu khảo sát 10 ô → lịch tháng 6 năm 2023, ba con dấu vùng đóng lên tờ đồng thuận →
   hai hộp: nhãn MASLD dán đè NAFLD, MASH dán đè NASH (mép nhãn cũ còn lộ), con dấu 98% (nhóm đối chiếu).
   Mọi hành động rơi đúng chữ khoá (ch-b-hang.ts). Không ảnh tư liệu, không chân dung, không logo hiệp hội; ba con dấu chỉ ghi vùng. Hộp hồ sơ luôn trống tên người. Phụ đề, ruy băng, dấu thương hiệu do khung ghép và ch-b.tsx vẽ. */
import {AbsoluteFill} from 'remotion';
import {Layer, THI_SAI, inView} from '../../src/dai/the-gioi';
import {BanGiayDefsTong, BanGiayNen, DoDe, NetMuc, TaiAnhTruoc, TienCanhBan, ToGiay, taoDo} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-ban-giay';
import vanGiay from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ban-giay-van-giay.png';
import {KinhHienVi, VongThiTruong} from './bieu-tuong-gan-mo';
import {ChongHoSo, HopHoSo} from './vat-mo';
import {CHU_B} from './chu-b';
import {
  CHONG_HO_SO, CON_DAU, DAU_98, FPS, HOME_BAN, HOP_NAFLD, HOP_NAFLD2, HOP_NASH, HOP_NASH2, KHUNG_CH2, KINH_HIEN_VI, LAM_KINH, LICH_1980, LICH_2023, NGUON_B2, NHAN_B2, NHA_KHOA_HOC, PHIEU, R_DAU, T21, T22, T23, T24, T25, T26, T27, THI_TRUONG, TO_DONG_THUAN, TO_MAYO, TO_PHO_GAN, giayCuaCanh,
} from './ch-b-hang';
import {mayLichSu} from './ch-b-may-quay';
import {hienAn, muot, nay, smooth, tien} from './ch-b-toan';
import {ChuTrenNhan, ConDau, DauHoi, DongNguon, LamKinh, LichNam, MUC, NhaKhoaHoc, NhanChu, PhieuKhaoSat, TemDan, ToPhoGanMo} from './ch-b-vat';

/** Đồ trang trí thêm ở phần xa của bàn (đường đi của máy quay dài hơn bàn của V022) */
const DO_XA_THEM = taoDo(31, 5200, 560, 3, -150, 1500);
const DO_GIUA_THEM = taoDo(47, 8700, 640, 4, -150, 1600);

export const LichSu = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = mayLichSu(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 200) => inView({x0, y0, x1, y1}, cam, 1, HOME_BAN, m);
  const C27 = giayCuaCanh('c2-7');

  /* ---------- c2-1: lịch 1980, tờ Mayo, nhà khoa học, lam kính, kính hiển vi ---------- */
  const lich80 = {hien: muot(t, T21.nam - 0.35, 0.35), p: tien(t, T21.nam, 0.8), bay: muot(t, T21.mayo + 0.5, 0.7)};
  const mayo = hienAn(t, NHAN_B2.mayo.tu - 0.25, NHAN_B2.mayo.den + 0.3, 0.4);
  const popNhaKH = nay(t - (T21.ludwig - 0.75), 7, 10);
  const theTen = tien(t, T21.ludwig, 1.1);
  const pLam = tien(t, T21.haiMuoi - 0.1, 1.0);
  const popKinh = nay(t - (T21.gionghet + 0.4), 7, 10);
  const moTT = muot(t, T21.kinh - 0.45, 0.7); // vòng thị trường mở ra
  /* ---------- c2-2, c2-3: dấu hỏi, hộp hồ sơ nhãn trống, viết NASH ---------- */
  const popHop = nay(t - (T22.benh - 0.2), 6.5, 10);
  const viemTT = muot(t, T23.viem, 1.0) * 0.55;
  const pNash = tien(t, T23.nash - 0.15, 0.9);
  const xungNash = tien(t, T23.nash + 0.85, 0.7);
  /* ---------- c2-4: hộp lớn NAFLD, chồng hồ sơ ---------- */
  const hienLon = muot(t, T24.vesau - 0.5, 0.5);
  const moNaflD = muot(t, T24.gom - 0.2, 0.8) * (1 - muot(t, T25.tenCu - 0.1, 0.7));
  const viemLon = muot(t, T24.cuViem - 0.1, 1.0);
  const soChong = 6 * tien(t, T24.nhieu - 0.5, 2.0);
  /* ---------- c2-5: tem dán, phiếu khảo sát ---------- */
  const bongTem = muot(t, T25.kyThi - 0.5, 1.0);
  const hienPhieu = muot(t, T25.honMotNua - 0.5, 0.45);
  const soTich = 6 * tien(t, T25.honMotNua + 0.05, 1.8);
  /* ---------- c2-6: lịch 6/2023, tờ đồng thuận, ba con dấu ---------- */
  const lich23 = {hien: muot(t, T26.thang - 0.35, 0.35), p: tien(t, T26.thang, 1.0), bay: muot(t, T26.hoaKy - 0.3, 0.7)};
  const hienDT = muot(t, T26.thang - 0.15, 0.5);
  const T_DAU = [T26.hoaKy, T26.chauAu + 0.35, T26.myLatinh];
  /* ---------- c2-7: hai hộp, nhãn dán đè, con dấu 98% ---------- */
  const hien2 = muot(t, C27.tu - 0.4, 0.5);
  const popHop2 = nay(t - (C27.tu - 0.3), 6.5, 10);
  const veNoi = tien(t, T27.phuHop - 0.2, 0.8);

  return (
    <AbsoluteFill style={{background: '#e3cfa6'}}>
      <TaiAnhTruoc src={[vanGiay]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanGiayNen cam={cam} />
        <Layer cam={cam} f={THI_SAI.xa} home={HOME_BAN}>
          {DO_XA_THEM.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.xa, HOME_BAN, 100)).map((d, i) => (
            <DoDe key={i} d={d} muc={false} />
          ))}
        </Layer>
        <Layer cam={cam} f={THI_SAI.giua} home={HOME_BAN}>
          {DO_GIUA_THEM.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.giua, HOME_BAN, 100)).map((d, i) => (
            <DoDe key={i} d={d} muc />
          ))}
        </Layer>

        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_BAN}>
          {/* tờ giấy Phố gan: điểm nối từ Chương 1 */}
          {ok(TO_PHO_GAN.x - 800, TO_PHO_GAN.y - 450, TO_PHO_GAN.x + 800, TO_PHO_GAN.y + 450) && <ToPhoGanMo x={TO_PHO_GAN.x} y={TO_PHO_GAN.y} w={TO_PHO_GAN.w} h={TO_PHO_GAN.h} t={t} />}

          {/* ===== c2-1: lịch 1980, tờ Mayo Clinic, nhà khoa học, 20 lam kính ===== */}
          {ok(LICH_1980.x - 300, LICH_1980.y - 300, LICH_1980.x + 700, LICH_1980.y + 300) && <LichNam x={LICH_1980.x} y={LICH_1980.y} nam={CHU_B.b_nam1980} {...lich80} />}
          {ok(TO_MAYO.x - 300, TO_MAYO.y - 200, TO_MAYO.x + 300, TO_MAYO.y + 200) && mayo > 0.01 && (
            <g opacity={mayo}>
              <ToGiay x={TO_MAYO.x} y={TO_MAYO.y} w={TO_MAYO.w} h={TO_MAYO.h} goc={TO_MAYO.goc}>
                <path d={`M 40 ${TO_MAYO.h - 46} H ${TO_MAYO.w - 40}`} stroke={MUC} strokeWidth={3} opacity={0.2} />
              </ToGiay>
            </g>
          )}
          <NhanChu t={t} x={TO_MAYO.x} y={TO_MAYO.y + 24} text={CHU_B.b_mayo} tu={NHAN_B2.mayo.tu} den={NHAN_B2.mayo.den} size={68} seed={3} gach={false} />
          {ok(NHA_KHOA_HOC.x - 260, NHA_KHOA_HOC.y - 520, NHA_KHOA_HOC.x + 260, NHA_KHOA_HOC.y + 60) && (
            <NhaKhoaHoc x={NHA_KHOA_HOC.x} y={NHA_KHOA_HOC.y} s={0.9 + 0.1 * Math.min(1.08, popNhaKH)} pThe={theTen} text={CHU_B.b_ludwig} t={t} op={muot(t, T21.ludwig - 0.85, 0.45)} />
          )}
          {ok(LAM_KINH.x - 400, LAM_KINH.y - 300, LAM_KINH.x + 400, LAM_KINH.y + 300) && <LamKinh x={LAM_KINH.x} y={LAM_KINH.y} cot={LAM_KINH.cot} hang={LAM_KINH.hang} p={pLam} t={t} />}
          <NhanChu t={t} x={LAM_KINH.x} y={LAM_KINH.y - 250} text={CHU_B.b_haiMuoiBenhNhan} tu={NHAN_B2.haiMuoiBenhNhan.tu} den={NHAN_B2.haiMuoiBenhNhan.den} size={64} seed={5} />
          {ok(KINH_HIEN_VI.x - 300, THI_TRUONG.y - THI_TRUONG.r - 60, THI_TRUONG.x + THI_TRUONG.r + 60, KINH_HIEN_VI.y + 40) && (
            <>
              {popKinh > 0.01 && <KinhHienVi x={KINH_HIEN_VI.x} y={KINH_HIEN_VI.y} s={KINH_HIEN_VI.s * (0.85 + 0.15 * Math.min(1.1, popKinh))} op={Math.min(1, popKinh * 3)} />}
              {moTT > 0.01 && (
                <g opacity={moTT}>
                  <path d={`M ${KINH_HIEN_VI.x + 40} ${KINH_HIEN_VI.y - 330} C ${KINH_HIEN_VI.x + 120} ${KINH_HIEN_VI.y - 420} ${THI_TRUONG.x - 330} ${THI_TRUONG.y + 120} ${THI_TRUONG.x - THI_TRUONG.r * 0.85} ${THI_TRUONG.y + THI_TRUONG.r * 0.5}`} fill="none" stroke={MUC} strokeWidth={4} strokeDasharray="10 12" opacity={0.55} />
                  <VongThiTruong x={THI_TRUONG.x} y={THI_TRUONG.y} r={THI_TRUONG.r * (0.6 + 0.4 * moTT)} mo={0.85} viem={viemTT} t={t} />
                </g>
              )}
              {[0, 1, 2, 3].map((i) => (
                <DauHoi key={i} x={THI_TRUONG.x + (i % 2 ? 40 : -40)} y={THI_TRUONG.y - THI_TRUONG.r + 20} t={t} t0={[T22.khongUong, T22.khongUong + 0.6, T22.benh + 0.2, T22.chuaCo - 0.4][i]} i={i} />
              ))}
            </>
          )}

          {/* ===== c2-2, c2-3: hộp hồ sơ nhãn trống, viết NASH ===== */}
          {ok(HOP_NASH.x - 400, HOP_NASH.y - 420, HOP_NASH.x + 400, HOP_NASH.y + 60) && popHop > 0.01 && (
            <>
              <g transform={`translate(${HOP_NASH.x} ${HOP_NASH.y}) scale(${0.85 + 0.15 * Math.min(1.1, popHop)}) translate(${-HOP_NASH.x} ${-HOP_NASH.y})`}>
                <HopHoSo x={HOP_NASH.x} y={HOP_NASH.y} w={HOP_NASH.w} h={HOP_NASH.h} nhan={[{chu: '', goc: 0}]} op={Math.min(1, popHop * 3)} />
              </g>
              <ChuTrenNhan x={HOP_NASH.x} y={HOP_NASH.y - 0.46 * HOP_NASH.h + 26} chu={CHU_B.b_nash} p={pNash} size={74} />
              {xungNash > 0 && xungNash < 1 && <ellipse cx={HOP_NASH.x} cy={HOP_NASH.y - 0.46 * HOP_NASH.h} rx={200 + 90 * xungNash} ry={70 + 36 * xungNash} fill="none" stroke={MUC} strokeWidth={4} opacity={0.4 * (1 - xungNash)} />}
            </>
          )}
          <NhanChu t={t} x={HOP_NASH.x} y={HOP_NASH.y - HOP_NASH.h - 120} text={CHU_B.b_chuaCoTen} tu={NHAN_B2.chuaCoTen.tu} den={NHAN_B2.chuaCoTen.den} size={72} seed={6} />

          {/* ===== c2-4: chồng hồ sơ trống tên và hộp lớn NAFLD (hai ngăn mẫu mô) ===== */}
          {ok(CHONG_HO_SO.x - 300, CHONG_HO_SO.y - 300, CHONG_HO_SO.x + 300, CHONG_HO_SO.y + 40) && <ChongHoSo x={CHONG_HO_SO.x} y={CHONG_HO_SO.y} w={CHONG_HO_SO.w} so={soChong} />}
          {ok(HOP_NAFLD.x - 450, HOP_NAFLD.y - 560, HOP_NAFLD.x + 450, HOP_NAFLD.y + 60) && (
            <>
              <HopHoSo x={HOP_NAFLD.x} y={HOP_NAFLD.y} w={HOP_NAFLD.w} h={HOP_NAFLD.h} mo={moNaflD} viem={viemLon} nhan={[{chu: CHU_B.b_nafld, hien: muot(t, T24.nafld - 0.2, 0.4), goc: 0}]} op={hienLon} />
              {/* tem dán trên mặt hộp (c2-5): nhàu mép, mờ dần rồi bong ra */}
              <TemDan x={HOP_NAFLD.x - 60} y={HOP_NAFLD.y - 0.74 * HOP_NAFLD.h} w={290} goc={-5} chu={CHU_B.b_khongDoRuou} hien={muot(t, NHAN_B2.temKhongDoRuou.tu, 0.35)} bong={bongTem} />
              <TemDan x={HOP_NAFLD.x + 170} y={HOP_NAFLD.y - 0.16 * HOP_NAFLD.h} w={170} goc={4} chu={CHU_B.b_fatty} hien={muot(t, NHAN_B2.temFatty.tu, 0.35)} bong={bongTem} />
            </>
          )}
          <NhanChu t={t} x={HOP_NAFLD.x - 210} y={HOP_NAFLD.y - HOP_NAFLD.h - 150} text={CHU_B.b_nhe} tu={NHAN_B2.nhe.tu} den={NHAN_B2.nhe.den} size={58} seed={7} />
          <NhanChu t={t} x={HOP_NAFLD.x + 210} y={HOP_NAFLD.y - HOP_NAFLD.h - 150} text={CHU_B.b_nashCoViem} tu={NHAN_B2.nashCoViem.tu} den={NHAN_B2.nashCoViem.den} size={58} seed={8} />

          {/* ===== c2-5: phiếu khảo sát 10 ô, hơn một nửa được tích ===== */}
          {ok(PHIEU.x - 300, PHIEU.y - 400, PHIEU.x + 300, PHIEU.y + 400) && <PhieuKhaoSat x={PHIEU.x} y={PHIEU.y} w={PHIEU.w} h={PHIEU.h} soTich={soTich} hien={hienPhieu} />}
          <NhanChu t={t} x={PHIEU.x} y={PHIEU.y - PHIEU.h / 2 - 40} text={CHU_B.b_hinhMinhHoa} tu={NHAN_B2.hinhMinhHoa.tu} den={NHAN_B2.hinhMinhHoa.den} size={46} seed={9} gach={false} />

          {/* ===== c2-6: lịch tháng 6 năm 2023, tờ đồng thuận, ba con dấu vùng ===== */}
          {ok(LICH_2023.x - 400, LICH_2023.y - 300, LICH_2023.x + 800, LICH_2023.y + 300) && <LichNam x={LICH_2023.x} y={LICH_2023.y} nam={CHU_B.b_thang62023} w={520} {...lich23} />}
          {ok(TO_DONG_THUAN.x - 550, TO_DONG_THUAN.y - 400, TO_DONG_THUAN.x + 550, TO_DONG_THUAN.y + 400) && hienDT > 0.01 && (
            <g opacity={hienDT}>
              <ToGiay x={TO_DONG_THUAN.x} y={TO_DONG_THUAN.y} w={TO_DONG_THUAN.w} h={TO_DONG_THUAN.h} goc={TO_DONG_THUAN.goc}>
                <rect x={70} y={60} width={TO_DONG_THUAN.w - 140} height={54} rx={8} fill="#efe2c4" stroke={MUC} strokeWidth={3} />
                {[170, 224, 278, 332].map((yy, i) => (
                  <path key={yy} d={`M 70 ${yy} H ${TO_DONG_THUAN.w - 70 - i * 70}`} stroke={MUC} strokeWidth={3.4} strokeLinecap="round" opacity={0.3} />
                ))}
              </ToGiay>
              {/* ba vòng nét đứt chờ con dấu */}
              {CON_DAU.map((c, i) => (
                <circle key={i} cx={c.x} cy={c.y} r={R_DAU} fill="none" stroke={MUC} strokeWidth={3.4} strokeDasharray="8 12" opacity={0.28 * (1 - smooth((t - (T_DAU[i] - 0.3)) / 0.3))} />
              ))}
              <ConDau x={CON_DAU[0].x} y={CON_DAU[0].y} r={R_DAU} dong1={CHU_B.b_hoaKy1} dong2={CHU_B.b_hoaKy2} t={t} t0={T_DAU[0]} co={44} />
              <ConDau x={CON_DAU[1].x} y={CON_DAU[1].y} r={R_DAU} dong1={CHU_B.b_chauAu1} dong2={CHU_B.b_chauAu2} t={t} t0={T_DAU[1]} co={44} />
              <ConDau x={CON_DAU[2].x} y={CON_DAU[2].y} r={R_DAU} dong1={CHU_B.b_myLatinh1} dong2={CHU_B.b_myLatinh2} t={t} t0={T_DAU[2]} co={44} />
            </g>
          )}

          {/* ===== c2-7: nhãn mới dán đè nhãn cũ (mép nhãn cũ vẫn lộ), con dấu 98% ===== */}
          {ok(HOP_NAFLD2.x - 400, HOP_NAFLD2.y - 700, HOP_NASH2.x + 400, HOP_NASH2.y + 60) && hien2 > 0.01 && (
            <>
              <g transform={`translate(${HOP_NAFLD2.x} ${HOP_NAFLD2.y}) scale(${0.88 + 0.12 * Math.min(1.1, popHop2)}) translate(${-HOP_NAFLD2.x} ${-HOP_NAFLD2.y})`}>
                <HopHoSo x={HOP_NAFLD2.x} y={HOP_NAFLD2.y} w={HOP_NAFLD2.w} h={HOP_NAFLD2.h} op={hien2} nhan={[{chu: CHU_B.b_nafld, goc: -1.5}, {chu: CHU_B.b_masld, hien: muot(t, T27.masld - 0.15, 0.4), ox: 82, oy: 26, goc: 3}]} />
              </g>
              <g transform={`translate(${HOP_NASH2.x} ${HOP_NASH2.y}) scale(${0.88 + 0.12 * Math.min(1.1, popHop2)}) translate(${-HOP_NASH2.x} ${-HOP_NASH2.y})`}>
                <HopHoSo x={HOP_NASH2.x} y={HOP_NASH2.y} w={HOP_NASH2.w} h={HOP_NASH2.h} op={hien2} nhan={[{chu: CHU_B.b_nash, goc: 1.5}, {chu: CHU_B.b_mash, hien: muot(t, T27.mash - 0.15, 0.4), ox: 82, oy: 26, goc: -3}]} />
              </g>
              <ConDau x={DAU_98.x} y={DAU_98.y} r={DAU_98.r} dong1={CHU_B.b_p98} t={t} t0={T27.p98} co={76} />
              <NetMuc d={`M ${DAU_98.x - 90} ${DAU_98.y + 100} Q ${DAU_98.x - 190} ${DAU_98.y + 200} ${HOP_NAFLD2.x + 110} ${HOP_NAFLD2.y - 0.46 * HOP_NAFLD2.h - 50}`} p={veNoi} w={5} op={0.6} />
            </>
          )}
          <NhanChu t={t} x={DAU_98.x} y={DAU_98.y - DAU_98.r - 50} text={CHU_B.b_nhomDoiChieu} tu={NHAN_B2.nhomDoiChieu.tu} den={NHAN_B2.nhomDoiChieu.den} size={54} seed={2} gach={false} />
        </Layer>
        <TienCanhBan t={t} cam={cam} tu={KHUNG_CH2 / FPS + 1.0} />
      </svg>
      <DongNguon t={t} tu={NGUON_B2.tu} den={NGUON_B2.den} chu={CHU_B.b_nguonDongThuan} />
    </AbsoluteFill>
  );
};
