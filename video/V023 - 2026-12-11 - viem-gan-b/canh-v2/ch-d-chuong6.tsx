/* Chương 6 "Xử lý và phòng ngừa" (c6-1 … c6-10) của V023: "Phố gan ban ngày", máy quay đi dọc phố qua các trạm, không cắt.
   c6-1 trạm vắc-xin (mái che xanh lắp dần) · c6-2 nôi + đồng hồ 24 giờ · c6-3 lịch bốn tuần, virus trượt khỏi mái che · c6-4 mẹ bế bé, hộp bảo vệ, kệ thuốc
   c6-5 hai biển tuổi + phòng khám · c6-6 (NGHIÊM) hai nhà, hộp thuốc · c6-7 đồng hồ lượng virus · c6-8 (NGHIÊM) lịch nửa năm, siêu âm, ống máu
   c6-9 (NGHIÊM) ba cổng nhóm · c6-10 siêu âm + ống máu hợp thành dấu tích. Mốc: ch-d-moc.ts; vật: ch-d-vat6.tsx. Hai ranh dip-to-cream do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {HatBuiSang, inView, Layer, TheGioiDefs, TienCanh, viewRect} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {smooth} from '../../src/dai/the-gioi';
import {cam6, HOME_D, T6, X6, Y_SAN} from './ch-d-moc';
import {DongNguon, DuongPho, KEM, NhanMinhHoa, NhanNoi, PhongNen, VietNheoPhong} from './ch-d-vat';
import {
  BanHopThuoc, BaCongNhom, DongHo24, DongHoLuongVirus, HaiNhaKham, HopThuocNhoCanhLich, KeThuoc, LichBonTuan, LichNuaNam, MeBeBe, Noi, NoiVaHop, NguoiCanhBien, NguoiQuaCong,
  NguoiVaoPhongKham, OngAfp, PhongKhamCua, TramTheoDoiKet, TramVacxin, BienTuoiChich, VirusTruotMai,
} from './ch-d-vat6';
import {ManHinhSA} from './ch-d-vat5';
import {CHU_D as C} from './chu-d';

const HOME = HOME_D;
const RONG_CONG6 = 320;
const demManh = (t: number, ts: number[]) => ts.reduce((s, ti) => s + smooth((t - ti) / 0.35), 0);

export const Chuong6 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  const cam = cam6(t);
  const vr = viewRect(cam, 1, HOME);
  const ok = (x0: number, x1: number, m = 250) => inView({x0, y0: 0, x1, y1: 1080}, cam, 1, HOME, m);
  // mái che nôi: sáu mảnh lắp theo các lần tiêm nhắc ở c6-3
  const maiNoi = demManh(t, [T6.lieuDau, T6.tiem3, T6.hai, T6.ba3, T6.itNhat, T6.so4]);
  return (
    <AbsoluteFill style={{background: KEM}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhongNen t={t} cam={cam} home={HOME} nang={0.95} />
        <Layer cam={cam} f={1} home={HOME}>
          <DuongPho vr={vr} />
          {ok(X6.tiem - 420, X6.tiem + 520) && <TramVacxin t={t} />}
          {ok(X6.dongHo - 200, X6.dongHo + 200) && <DongHo24 x={X6.dongHo} t={t} />}
          {ok(X6.noi - 260, X6.noi + 260) && <Noi x={X6.noi} t={t} hien={maiNoi} />}
          {ok(X6.lich - 200, X6.lich + 200) && <LichBonTuan x={X6.lich} t={t} />}
          {ok(X6.noi - 200, X6.noi + 700) && <VirusTruotMai t={t} />}
          {ok(X6.me - 200, X6.me + 200) && <MeBeBe x={X6.me} t={t} />}
          {ok(X6.hopNoi - 460, X6.hopNoi + 260) && <NoiVaHop x={X6.hopNoi} t={t} />}
          {ok(X6.ke - 200, X6.ke + 200) && <KeThuoc x={X6.ke} t={t} />}
          {ok(X6.bien19 - 300, X6.bien19 + 400) && <BienTuoiChich x={X6.bien19} t={t} tu={T6.tu19 - 0.2} text={C.d_tuoi19Den59} co={44} />}
          {ok(X6.bien60 - 300, X6.bien60 + 400) && <BienTuoiChich x={X6.bien60} t={t} tu={T6.so60 - 0.2} text={C.d_tuoi60} co={54} />}
          {ok(X6.bien19 - 300, X6.bien60 + 400) && <NguoiCanhBien t={t} />}
          {ok(X6.phongKham - 300, X6.phongKham + 300) && <PhongKhamCua x={X6.phongKham} mo={smooth((t - (T6.nguyCo + 0.1)) / 0.7)} t={t} />}
          {ok(X6.phongKham - 1300, X6.phongKham + 300) && <NguoiVaoPhongKham t={t} />}
          {ok(5850, 6950) && <HaiNhaKham t={t} />}
          {ok(X6.binhVirus - 250, X6.binhVirus + 250) && <DongHoLuongVirus x={X6.binhVirus} t={t} />}
          {ok(X6.hopThuoc - 250, X6.hopThuoc + 250) && <BanHopThuoc x={X6.hopThuoc} t={t} />}
          {ok(X6.lichTreo - 300, X6.lichTreo + 700) && <LichNuaNam x={X6.lichTreo} t={t} />}
          {ok(X6.lichTreo - 300, X6.lichTreo + 700) && <HopThuocNhoCanhLich x={X6.lichTreo + 330} t={t} />}
          {ok(X6.manHinh - 260, X6.manHinh + 260) && <ManHinhSA x={X6.manHinh} t={t} tu={T6.sieuAm8} />}
          {ok(X6.ongMau - 200, X6.ongMau + 200) && <OngAfp x={X6.ongMau} t={t} />}
          {ok(X6.cong1 - 900, X6.cong3 + 600) && <BaCongNhom t={t} />}
          {ok(X6.cong1 - 900, X6.cong3 + 600) && <NguoiQuaCong t={t} />}
          {ok(X6.ketThuc - 1100, X6.ketThuc + 1100) && <TramTheoDoiKet t={t} />}

          <NhanNoi t={t} tu={T6.vacxin1} den={T6.du + 0.1} x={X6.tiem} y={226} s={C.d_vacxin} co={56} />
          <NhanNoi t={t} tu={T6.du} den={T6.baoVe1 + 0.8} x={X6.tiem - 140} y={500} s={C.d_duCacMui} co={50} />
          <NhanNoi t={t} tu={T6.so24} den={T6.c63 + 0.5} x={X6.dongHo} y={Y_SAN - 560} s={C.d_24Gio} co={56} />
          <NhanNoi t={t} tu={T6.itNhat} den={T6.lieuDau3 + 0.5} x={X6.lich} y={Y_SAN - 560} s={C.d_it4Tuan} co={54} />
          <NhanNoi t={t} tu={T6.baoVeBe + 0.4} den={T6.thuocMe - 0.1} x={X6.hopNoi} y={Y_SAN - 340} s={C.d_baoVeNgaySauSinh} co={44} />
          <NhanNoi t={t} tu={T6.thuocMe + 0.1} den={T6.c65 - 0.2} x={X6.ke - 250} y={Y_SAN - 340} s={C.d_khiCan} co={50} />
          <NhanNoi t={t} tu={T6.bacSi6} den={T6.khiCan6 + 0.6} x={(X6.nhaA + X6.nhaB) / 2} y={250} s={C.d_bacSiChiDinh} co={46} />
          <NhanNoi t={t} tu={T6.thuocKv} den={T6.giamNguyCo + 0.9} x={X6.nhaA - 60} y={296} s={C.d_thuocKhangVirus} co={46} />
          <NhanNoi t={t} tu={T6.kiemSoat} den={T6.khongNen - 0.15} x={X6.binhVirus - 230} y={Y_SAN - 520} s={C.d_kiemSoat} co={46} />
          <NhanNoi t={t} tu={T6.khongNen} den={T6.c68 - 0.15} x={X6.hopThuoc} y={Y_SAN - 340} s={C.d_hoiBacSiTruocKhiNgung} co={40} />
          <NhanNoi t={t} tu={T6.sieuAm8} den={T6.khoang - 0.1} x={X6.manHinh - 150} y={222} s={C.d_sieuAmAfp} co={44} />
          <NhanNoi t={t} tu={T6.khoang} den={T6.c69 + 0.35} x={X6.ongMau + 290} y={330} s={C.d_khoang6Thang} co={50} />
          {/* nhãn của cổng nằm gọn giữa hai trụ (rộng 372): chữ dài xuống dòng; "Vùng bệnh phổ biến" nằm trên trời giữa hai cổng, không đè trụ hay cột đèn */}
          <NhanNoi t={t} tu={T6.xoGan} den={T6.nam + 0.4} x={X6.cong1} y={450} s={C.d_xoGanMoiTuoi} co={46} rong={RONG_CONG6} />
          <NhanNoi t={t} tu={T6.nam} den={T6.chauA - 0.45} x={X6.cong2} y={450} s={C.d_nam40Nu50} co={42} rong={RONG_CONG6} />
          <NhanNoi t={t} tu={T6.vung} den={T6.nguoiThan - 0.55} x={X6.cong2 + 400} y={270} s={C.d_vungBenhPhoBien} co={42} />
          <NhanNoi t={t} tu={T6.nguoiThan} den={T6.c610 - 0.2} x={X6.cong3} y={450} s={C.d_nguoiThanBacMot} co={46} rong={RONG_CONG6} />
        </Layer>
        <g opacity={0.3}>
          <TienCanh t={t} cam={cam} home={HOME} />
        </g>
        <HatBuiSang t={t} cam={cam} home={HOME} />
        <VietNheoPhong />
      </svg>
      <NhanMinhHoa t={t} tu={T6.c64 + 0.1} den={T6.bacSi4 + 1.4} text={C.d_hinhMinhHoa} />
      <NhanMinhHoa t={t} tu={T6.c65 + 0.2} den={T6.cdc - 0.1} text={C.d_hinhMinhHoa} />
      <NhanMinhHoa t={t} tu={T6.c69 + 0.1} den={T6.xoGan + 0.5} text={C.d_hinhMinhHoa} />
      <DongNguon t={t} tu={T6.to} den={T6.lieuDau + 1.2} text={C.d_nguonWho} />
      <DongNguon t={t} tu={T6.cdc} den={T6.c66 - 0.2} text={C.d_nguonCdc} />
      <DongNguon t={t} tu={T6.hiepHoi} den={T6.sieuAm8 - 0.2} text={C.d_nguonAasld} />
      <RuyBangChuong frame={frame} ten={nhanChuong(6)} batDau={khungBatDauChuong(6)} />
    </AbsoluteFill>
  );
};
