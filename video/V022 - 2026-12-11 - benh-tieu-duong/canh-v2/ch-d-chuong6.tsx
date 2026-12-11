/* Chương 6 "Xử lý": "Một ngày trên con phố" (khe D). Ban ngày, sáng ấm. Máy quay đi dọc phố từ trái sang phải qua bốn trụ cột
   (bếp: kế hoạch ăn uống · công viên: vận động · trạm thuốc · trạm theo dõi), rồi tủ lạnh dán lịch khám, ngôi nhà tế bào sáng đèn (thuyên giảm) và phòng khám.
   Lắp từ the-gioi-pho.tsx (phong cảnh, mạch máu, nhà tế bào) và vật riêng trong ch-d-vat.tsx. Chỉ dùng `frame` tuyệt đối. */
import {AbsoluteFill} from 'remotion';
import {
  HatBuiSang,
  inView,
  Layer,
  NhanTheGioi,
  smooth,
  THI_SAI,
  TheGioiDefs,
  TienCanh,
  DoDocSang,
  viewRect,
  XuongTuy,
} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {BepNen, CuaVaOKhoa, HOME, MachMau, NenGiua, NenXa, NhaPho, TroiXa} from './the-gioi-pho';
import {khungBatDauChuong, nhanChuong, RuyBangChuong} from './day-du-chung';
import {CHU_D as C} from './chu-d';
import {HOME6, may6, NHAN6, T6, TRAM, X_NGUOI_DI, type NhanD} from './ch-d-moc';
import {BanBep, BienCanhBao, CongVien, MAT_DAT_6, NenDatPhai, NguoiDiBo, PhongKham, SoKeHoach, TramDo, TramThuoc, TuLanh} from './ch-d-vat';
import {BienGoTong} from './the-gioi-pho';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Mặt trời ban ngày: đĩa sáng, vầng ấm (không mặt), nằm ở lớp trời */
const MatTroi = () => (
  <g>
    <circle cx={1500} cy={380} r={330} fill="url(#tg-bokeh)" opacity={0.85} />
    <circle cx={1500} cy={380} r={86} fill="#fff1b0" stroke="#fff8d8" strokeWidth={10} opacity={0.95} />
  </g>
);

/** Xưởng tuỵ xa (lớp giữa): khói và bánh răng chậm lại khi nói "tuỵ không còn làm ra nó" */
const XuongXa = ({t}: {t: number}) => {
  const nhip = 0.7 - 0.62 * smooth((t - T6.tuy) / 1.4);
  return (
    <g>
      <ellipse cx={1780} cy={640} rx={380} ry={120} fill="#e9c995" />
      <g transform="translate(1780 470) scale(0.42)">
        <XuongTuy t={t} nhip={Math.max(0.05, nhip)} mieng={false} />
      </g>
    </g>
  );
};

type NhanViTri = {id: string; muc: (t: number) => {x: number; y: number}; lech: {x: number; y: number}; coChu?: number};
const NHAN_VI_TRI: NhanViTri[] = [
  {id: 'keHoachAn', muc: () => ({x: TRAM.bep + 150, y: 232}), lech: {x: 90, y: -70}},
  {id: 'phanNho', muc: () => ({x: TRAM.bep + 240, y: 505}), lech: {x: 130, y: -120}},
  {id: 'hinhMinhHoa', muc: (t) => ({x: X_NGUOI_DI(t), y: MAT_DAT_6 - 290}), lech: {x: 40, y: -90}, coChu: 40},
  {id: 'insulin', muc: () => ({x: TRAM.thuoc + 40, y: 478}), lech: {x: 300, y: 30}},
  {id: 'thuocTheoNguoi', muc: () => ({x: TRAM.thuoc - 15, y: 330}), lech: {x: 250, y: -110}},
  {id: 'hba1c', muc: () => ({x: TRAM.theoDoi - 120, y: 520}), lech: {x: -170, y: -150}},
  {id: 'mucTieuRieng', muc: () => ({x: TRAM.theoDoi + 120, y: 466}), lech: {x: 80, y: 180}},
  {id: 'thuyenGiam', muc: () => ({x: 2500 + 100, y: 580}), lech: {x: -150, y: -190}},
  {id: 'tiemChung', muc: () => ({x: 3270 - 118, y: 465}), lech: {x: -40, y: -190}},
  {id: 'thaiKy', muc: () => ({x: 3270, y: 465}), lech: {x: 0, y: -170}},
  {id: 'thuocLa', muc: () => ({x: 3270 + 118, y: 465}), lech: {x: 40, y: -190}},
];

export const Chuong6 = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = may6(t);
  const vr = viewRect(cam, 1, HOME6);
  const ok = (x0: number, x1: number) => inView({x0, y0: -300, x1, y1: 1500}, cam, 1, HOME6, 120);
  const nhanHien = NHAN6.filter((n) => t >= n.tu && t <= n.den);

  /* ---- trạng thái theo lời ---- */
  const cuaTu = smooth((t - T6.thuoc) / 0.9);
  const denTu = smooth((t - T6.khongCoNghia) / 0.9);
  const penSang = Math.max(smooth((t - T6.insulin) / 0.6) * 0.7, denTu) * (1 - 0.4 * (1 - denTu) * (t > T6.type2 ? 1 : 0));
  const hop = [0, 1, 2].map((i) => {
    const a = T6.bacSi + 0.3 + i * 0.55;
    return smooth((t - a) / 0.3) * (1 - smooth((t - (a + 0.9)) / 0.4));
  });
  const gocDongHo = 360 * 3.2 * smooth((t - T6.tienTrien) / 2.2);
  const lenSang = smooth((t - T6.thuyenGiam) / (T6.ngung + 1.2 - T6.thuyenGiam));
  const cuaNha = smooth((t - T6.xuongDuoi) / 0.9);
  const xaBien = cam.x > 1900;

  return (
    <AbsoluteFill style={{background: '#fbf1e1'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
          <TroiXa />
          <MatTroi />
        </Layer>
        <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
          <NenXa />
        </Layer>
        <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
          <NenGiua />
          <XuongXa t={t} />
        </Layer>
        <Layer cam={cam} f={THI_SAI.giua} home={HOME} hop={{x0: -2100, y0: -260, x1: 150, y1: 1140}}>
          <BepNen />
        </Layer>
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
          <MachMau t={t} x0={vr.x0} x1={vr.x1} ho={0} />
          {xaBien && <NenDatPhai />}
          {ok(-1900, -1100) && <BanBep t={t} x0={TRAM.bep} />}
          {ok(-1900, -1100) && <SoKeHoach t={t} x={TRAM.bep} y={310} />}
          {ok(-1200, 800) && <CongVien />}
          {ok(-1200, 800) && t >= T6.haiLa - 0.3 && t < T6.thuoc + 0.3 && <NguoiDiBo t={t} x={X_NGUOI_DI(t)} s={2.2} />}
          {ok(-300, 800) && t >= T6.itNhat - 0.2 && (
            <BienGoTong t={t} tu={T6.so150 - 0.1} dong1={C.bien150.dong1} dong2={C.bien150.dong2} cx={TRAM.congVien + 380} base={MAT_DAT_6} />
          )}
          {ok(900, 1500) && <TramThuoc t={t} x0={TRAM.thuoc} moCua={cuaTu} den={denTu} penSang={penSang} hop={hop} gocDongHo={gocDongHo} />}
          {ok(1400, 2000) && <TramDo t={t} x0={TRAM.theoDoi} />}
          {ok(1900, 2420) && <TuLanh t={t} />}
          {ok(2300, 3500) && (
            <g>
              <ellipse cx={2870} cy={760} rx={560} ry={480} fill="url(#tg-warm)" opacity={0.55 * lenSang} />
              <NhaPho t={t} sang1={lerp(0.22, 1, lenSang)} sang2={lerp(0.18, 0.82, lenSang)} gianSang={lerp(0.1, 0.9, lenSang)} nhin={{x: t > T6.nhung ? -0.7 : 0.2, y: 0.2}} />
              <CuaVaOKhoa cuaMo={cuaNha} oMo={cuaNha} />
              <BienCanhBao t={t} cx={3290} />
            </g>
          )}
          {ok(3100, 4300) && <PhongKham t={t} />}
        </Layer>
        <g opacity={0.4}>
          <TienCanh t={t} cam={cam} home={HOME} />
        </g>
        <HatBuiSang t={t} cam={cam} home={HOME} />
        {NHAN_VI_TRI.map((n) => {
          const k = nhanHien.find((x: NhanD) => x.id === n.id);
          if (!k) return null;
          const text = textCua(n.id);
          return <NhanTheGioi key={n.id} t={t} cam={cam} home={HOME} mucTieu={n.muc} lech={n.lech} text={text} tu={k.tu} den={k.den} coChu={n.coChu ?? 46} />;
        })}
      </svg>
      <DoDocSang t={t} />
      <RuyBangChuong frame={frame} ten={nhanChuong(6)} batDau={khungBatDauChuong(6)} />
    </AbsoluteFill>
  );
};

const textCua = (id: string) => NHAN6.find((n) => n.id === id)!.text;
