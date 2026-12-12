/* Chương 6 "Xử lý và phòng ngừa" (c6-1 … c6-10) của V024: "Phố gan ban ngày", máy quay đi dọc phố qua các trạm, không cắt; kho mỡ của các nhà vơi dần.
   c6-1 ba trạm (bếp, giày, đồng hồ kim) · c6-2 hai biển % kèm nhà demo · c6-3 thang bậc · c6-4 rau cá, hộp và ly lùi mờ · c6-5 giày bước nhanh, đồng hồ quét một vòng
   c6-6 ly mờ dần (vùng mềm) · c6-7 bàn ăn ấm · c6-8 ba biểu tượng nối lá gan và trái tim · c6-9 phòng khám, kệ thuốc trơn, ba biểu tượng nền tảng · c6-10 lọ thảo dược, biểu tượng bác sĩ, ba nhà sáng đèn.
   Mốc: ch-d-moc.ts; nhãn: NHAN6; vật: ch-d-vat6.tsx. Hai ranh dip (5→6 kem, 6→7 kem trầm) do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {HatBuiSang, inView, Layer, TheGioiDefs, TienCanh, viewRect} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {HOME_D, NHAN6, X6, cam6} from './ch-d-moc';
import {DongNguon, DuongPho, KEM, NhanMinhHoa, NhanNoi, PhongNen, VietNheoPhong} from './ch-d-vat';
import {
  BaMonAn,
  BaNenTang,
  BaNhaSang,
  BanAn,
  ChayBo,
  CumBienChung,
  HaiBienPhanTram,
  HatDauVaoKham,
  KeThuocTron,
  LoThaoDuoc,
  LyMoDan,
  PhoNhaGiua,
  PhongKham,
  TramBep,
  TramCanNang,
  TramGiay,
  ThangBac,
} from './ch-d-vat6';
import {T6} from './ch-d-moc';
import {CHU_D as C} from './chu-d';

const HOME = HOME_D;

export const Chuong6 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  const cam = cam6(t);
  const vr = viewRect(cam, 1, HOME);
  const ok = (x0: number, x1: number, m = 250) => inView({x0, y0: 0, x1, y1: 1080}, cam, 1, HOME, m);
  const nguon = NHAN6.find((n) => n.kieu === 'cd')!;
  return (
    <AbsoluteFill style={{background: KEM}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhongNen t={t} cam={cam} home={HOME} nang={0.95} />
        <PhoNhaGiua t={t} cam={cam} home={HOME} />
        <Layer cam={cam} f={1} home={HOME}>
          <DuongPho vr={vr} />
          {ok(X6.bep - 300, X6.can + 300) && <TramBep t={t} />}
          {ok(X6.giay - 300, X6.giay + 300) && <TramGiay t={t} />}
          {ok(X6.can - 300, X6.can + 300) && <TramCanNang t={t} />}
          {ok(X6.bien3 - 400, X6.bien7 + 640) && <HaiBienPhanTram t={t} giu3={C.d_giam3den5} giu7={C.d_giam7den10} />}
          {ok(X6.thang - 400, X6.doc + 300) && <ThangBac t={t} />}
          {ok(X6.rauCa - 300, X6.ly1 + 300) && <BaMonAn t={t} />}
          {ok(X6.chayTu - 300, X6.dongHo + 400) && <ChayBo t={t} />}
          {ok(X6.lyXa - 700, X6.lyXa + 700) && <LyMoDan t={t} />}
          {ok(X6.banAn - 500, X6.banAn + 500) && <BanAn t={t} />}
          {ok(X6.nganDuong - 200, X6.tim8 + 300) && <CumBienChung t={t} />}
          {ok(X6.phongKham - 320, X6.phongKham + 320) && <PhongKham t={t} />}
          {ok(X6.phongKham - 620, X6.phongKham + 320) && <HatDauVaoKham t={t} />}
          {ok(X6.ke - 260, X6.ke + 260) && <KeThuocTron t={t} />}
          {ok(X6.an9 - 200, X6.can9 + 200) && <BaNenTang t={t} />}
          {ok(X6.lo - 400, X6.lo + 400) && <LoThaoDuoc t={t} />}
          {ok(X6.nhaCuoi[0] - 320, X6.nhaCuoi[2] + 320) && <BaNhaSang t={t} />}

          {NHAN6.filter((n) => n.kieu === 'noi').map((n) => (
            <NhanNoi key={n.id} t={t} tu={n.tu} den={n.den} x={n.x} y={n.y} s={n.text} co={n.co} rong={n.rong} />
          ))}
        </Layer>
        <g opacity={0.3}>
          <TienCanh t={t} cam={cam} home={HOME} />
        </g>
        <HatBuiSang t={t} cam={cam} home={HOME} />
        <VietNheoPhong />
      </svg>
      {/* thẻ "Hình minh họa" khi có hạt đậu (thang bậc, phòng khám) */}
      <NhanMinhHoa t={t} tu={T6.c63 + 0.1} den={T6.c64 - 0.3} text={C.d_hinhMinhHoa} />
      <NhanMinhHoa t={t} tu={T6.c69 + 0.1} den={T6.co9 + 2.6} text={C.d_hinhMinhHoa} />
      <DongNguon t={t} tu={nguon.tu} den={nguon.den} text={C.d_nguonNiddkChauAu} />
      <RuyBangChuong frame={frame} ten={nhanChuong(6)} batDau={khungBatDauChuong(6)} />
    </AbsoluteFill>
  );
};
