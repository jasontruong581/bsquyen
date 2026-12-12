/* Chương 5 "Chẩn đoán" (c5-1 … c5-8) của V023: dãy trạm xét nghiệm trên phố buổi sáng, máy quay lia dọc nối các trạm, không cắt.
   c5-1 phòng xét nghiệm (máy quay xuyên ô cửa sổ từ c4-7) · c5-2 HBsAg (cờ vàng) · c5-3 anti-HBs (mảnh ghép xanh ngọc) · c5-4 anti-HBc (con dấu)
   c5-5 cổng ba đèn, bốn khách lần lượt · c5-6 ba thiết bị (HBV DNA, men gan, siêu âm) · c5-7 hai biển (từ 18 tuổi, thai kỳ) · c5-8 ngã rẽ.
   Mốc ở ch-d-moc.ts (tuKhoa), trạng thái cổng ở ch-d-khach.ts. Phụ đề, thương hiệu, âm thanh do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {HatBuiSang, inView, Layer, TheGioiDefs, TienCanh, viewRect} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {KHACH_CONG, T5, X5, HOME_D, cam5} from './ch-d-moc';
import {KhachQuaCong, CongBaDen, BinhDo, BienThai, BienTuoi, DongHoMen, HaiHatNga, ManHinhSieuAm, NgaRe, NguoiDiQuaBien, PhongXetNghiem, Tram1, Tram2, Tram3, viTriNga} from './ch-d-vat5';
import {khoangNhanKhach} from './ch-d-khach';
import {DongNguon, DuongPho, KEM, NhanMinhHoa, NhanNoi, PhongNen, VietNheoPhong} from './ch-d-vat';
import {CHU_D as C} from './chu-d';
import {CuaSoXuyen} from './ch-d-cua-so';

const HOME = HOME_D;

export const Chuong5 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  const cam = cam5(t);
  const vr = viewRect(cam, 1, HOME);
  const ok = (x0: number, x1: number, m = 250) => inView({x0, y0: 0, x1, y1: 1080}, cam, 1, HOME, m);
  const nga = viTriNga(t);
  return (
    <AbsoluteFill style={{background: KEM}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhongNen t={t} cam={cam} home={HOME} />
        <Layer cam={cam} f={1} home={HOME}>
          <DuongPho vr={vr} />
          {ok(X5.phong - 520, X5.phong + 520) && <PhongXetNghiem t={t} />}
          {ok(X5.tram1 - 440, X5.tram1 + 440) && <Tram1 t={t} />}
          {ok(X5.tram2 - 440, X5.tram2 + 440) && <Tram2 t={t} />}
          {ok(X5.tram3 - 440, X5.tram3 + 440) && <Tram3 t={t} />}
          {ok(X5.cong - 360, X5.cong + 360) && <CongBaDen t={t} />}
          {ok(X5.cong - 1700, X5.cong + 900) && <KhachQuaCong t={t} />}
          {ok(X5.binh - 340, X5.binh + 340) && <BinhDo t={t} />}
          {ok(X5.dongHo - 340, X5.dongHo + 340) && <DongHoMen t={t} />}
          {ok(X5.sieuAm - 340, X5.sieuAm + 500) && <ManHinhSieuAm t={t} />}
          {ok(X5.bien18 - 350, X5.bien18 + 350) && <BienTuoi t={t} />}
          {ok(X5.bienThai - 350, X5.bienThai + 350) && <BienThai t={t} />}
          {ok(7500, 9700) && <NguoiDiQuaBien t={t} />}
          {ok(X5.nga - 700, X5.nga + 2300) && <NgaRe t={t} />}
          {ok(X5.nga - 900, X5.nga + 1700) && <HaiHatNga t={t} />}

          {/* nhãn trong thế giới: nảy lên theo lời, tối đa 2 cùng lúc */}
          <NhanNoi t={t} tu={T5.xet - 0.1} den={T5.c52 - 0.15} x={X5.phong} y={226} s={C.d_xetNghiemMau} co={54} />
          <NhanNoi t={t} tu={T5.hbsag} den={T5.duong - 0.1} x={X5.tram1} y={226} s={C.d_hbsag} co={58} />
          <NhanNoi t={t} tu={T5.dangCo} den={T5.c53 - 0.2} x={X5.tram1} y={226} s={C.d_dangCoVirus} co={52} />
          <NhanNoi t={t} tu={T5.antiHbs} den={T5.daKhoiBenh - 0.2} x={X5.tram2} y={226} s={C.d_antiHbs} co={58} />
          <NhanNoi t={t} tu={T5.daKhoiBenh} den={T5.c54 - 0.2} x={X5.tram2} y={226} s={C.d_khoiHoacVacxin} co={48} />
          <NhanNoi t={t} tu={T5.antiHbc} den={T5.tung - 0.2} x={X5.tram3} y={226} s={C.d_antiHbc} co={58} />
          <NhanNoi t={t} tu={T5.tung} den={T5.nguoiChi + 0.55} x={X5.tram3} y={226} s={C.d_tungHoacDang} co={50} />
          <NhanNoi t={t} tu={T5.vacxin4} den={T5.c55 - 0.2} x={X5.tram3} y={226} s={C.d_chiVacxinKhongCo} co={48} />
          {KHACH_CONG.map((k, i) => {
            const {tu, den} = khoangNhanKhach(i);
            return <NhanNoi key={k.ten} t={t} tu={tu} den={den} x={X5.cong - 10} y={430 + (i % 2) * 84} s={k.nhan} co={k.nhan.length > 16 ? 36 : 44} />;
          })}
          <NhanNoi t={t} tu={T5.hbv} den={T5.thuMen + 0.3} x={X5.binh} y={226} s={C.d_hbvDna} co={56} />
          <NhanNoi t={t} tu={T5.thuMen + 0.1} den={T5.sieuAm - 0.1} x={X5.dongHo} y={226} s={C.d_menGan} co={56} />
          <NhanNoi t={t} tu={T5.sieuAm} den={T5.c57 + 1.0} x={X5.sieuAm} y={226} s={C.d_sieuAmGan} co={56} />
          <NhanNoi t={t} tu={T5.chuaMien8} den={T5.tiem8 + 1.0} x={nga.a.x} y={nga.a.y - 176} s={C.d_chuaMienDich} co={44} />
          <NhanNoi t={t} tu={T5.dangNhiem8} den={T5.dauCham + 1.0} x={nga.b.x} y={nga.b.y - 236} s={C.d_dangNhiem} co={44} />
          <NhanNoi t={t} tu={T5.tiem8 + 0.1} den={T5.dangNhiem8 + 1.4} x={X5.nga + 900} y={166} s={C.d_vacxin} co={50} />
          <NhanNoi t={t} tu={T5.theoDoi8} den={T5.c58 + 9.8} x={X5.nga + 1500} y={332} s={C.d_theoDoi} co={50} />
        </Layer>
        <g opacity={0.35}>
          <TienCanh t={t} cam={cam} home={HOME} />
        </g>
        <HatBuiSang t={t} cam={cam} home={HOME} />
        <VietNheoPhong />
      </svg>
      <CuaSoXuyen t={t} />
      <NhanMinhHoa t={t} tu={T5.xemCung - 0.2} den={T5.dangNhiem5 + 0.7} text={C.d_hinhMinhHoa} />
      <NhanMinhHoa t={t} tu={T5.c57 + 0.2} den={T5.cdc + 0.55} text={C.d_hinhMinhHoa} />
      <NhanMinhHoa t={t} tu={T5.c58 + 0.1} den={T5.tuVan - 0.1} text={C.d_hinhMinhHoa} />
      <DongNguon t={t} tu={T5.cdc} den={T5.tu18 + 0.35} text={C.d_nguonCdc} />
      <RuyBangChuong frame={frame} ten={nhanChuong(5)} batDau={khungBatDauChuong(5)} />
    </AbsoluteFill>
  );
};
