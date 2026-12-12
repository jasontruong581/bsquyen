/* Chương 5 "Chẩn đoán" (c5-1 … c5-8) của V024: dãy trạm xét nghiệm trên phố ban ngày, máy quay lia dọc nối các trạm, không cắt.
   c5-1 phòng xét nghiệm (máy quay xuyên ô cửa nhà ở từ c4-8; tới khi khe B xong thì bật CAU_NOI_4_5_DA_CO_VAT) · c5-2 hai đồng hồ men gan · c5-3 siêu âm · c5-4 FIB-4, kính lúp
   c5-5 đo độ xơ cứng gan (áo gile, không thương hiệu) · c5-6 hai biển ở lối vào trạm · c5-7 sinh thiết (mẫu mô dưới kính, không kim) · c5-8 hai bàn tay đỡ lá gan.
   Mốc ở ch-d-moc.ts (tuKhoa), nhãn ở NHAN5, vật ở ch-d-vat5.tsx. Phụ đề, thương hiệu, âm thanh, hai ranh dip kem do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {HatBuiSang, inView, Layer, TheGioiDefs, TienCanh, viewRect} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {HOME_D, NHAN5, X5, cam5} from './ch-d-moc';
import {CuaSoXuyen} from './ch-d-cua-so';
import {CongBien, HaiBanTay, PhongMau, TramFib4, TramMenGan, TramSieuAm, TramSinhThiet, TramXoCung} from './ch-d-vat5';
import {DongNguon, DuongPho, KEM, NhanNoi, PhongNen, VietNheoPhong} from './ch-d-vat';
import {CHU_D as C} from './chu-d';

const HOME = HOME_D;

export const Chuong5 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  const cam = cam5(t);
  const vr = viewRect(cam, 1, HOME);
  const ok = (x0: number, x1: number, m = 250) => inView({x0, y0: 0, x1, y1: 1080}, cam, 1, HOME, m);
  const nguon = NHAN5.find((n) => n.kieu === 'cd')!;
  return (
    <AbsoluteFill style={{background: KEM}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhongNen t={t} cam={cam} home={HOME} />
        <Layer cam={cam} f={1} home={HOME}>
          <DuongPho vr={vr} />
          {ok(X5.phong - 600, X5.phong + 600) && <PhongMau t={t} />}
          {ok(X5.men - 400, X5.men + 400) && <TramMenGan t={t} />}
          {ok(X5.sieuAm - 440, X5.sieuAm + 440) && <TramSieuAm t={t} />}
          {ok(X5.fib - 460, X5.fib + 520) && <TramFib4 t={t} />}
          {ok(X5.xoCung - 500, X5.xoCung + 500) && <TramXoCung t={t} />}
          {ok(X5.bien - 900, X5.bien + 900) && <CongBien t={t} />}
          {ok(X5.sinhThiet - 460, X5.sinhThiet + 460) && <TramSinhThiet t={t} />}
          {ok(X5.cuoi - 620, X5.cuoi + 620) && <HaiBanTay t={t} />}

          {/* nhãn trong thế giới: nảy lên theo lời, tối đa 2 cùng lúc */}
          {NHAN5.filter((n) => n.kieu === 'noi').map((n) => (
            <NhanNoi key={n.id} t={t} tu={n.tu} den={n.den} x={n.x} y={n.y} s={n.text} co={n.co} rong={n.rong} />
          ))}
        </Layer>
        <g opacity={0.35}>
          <TienCanh t={t} cam={cam} home={HOME} />
        </g>
        <HatBuiSang t={t} cam={cam} home={HOME} />
        <VietNheoPhong />
      </svg>
      <CuaSoXuyen t={t} />
      <DongNguon t={t} tu={nguon.tu} den={nguon.den} text={C.d_nguonChauAu2024} />
      <RuyBangChuong frame={frame} ten={nhanChuong(5)} batDau={khungBatDauChuong(5)} />
    </AbsoluteFill>
  );
};

