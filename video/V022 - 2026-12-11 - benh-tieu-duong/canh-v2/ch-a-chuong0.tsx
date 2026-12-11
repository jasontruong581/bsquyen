/* Chương 0 "Mở đầu" (khung 0 → 968, 4 cảnh c0-1…c0-4, không ruy băng): bàn giấy trong ánh đèn.
   c0-1 giấy cói Ai Cập trải ra, nét mực chạy "ba nghìn năm" · c0-2 dừng ở tờ lịch tháng 1/1922, ống tiêm sáng lên và bóng đổ thành chiếc chìa khoá xanh ·
   c0-3 chữ lớn "Bệnh tiểu đường" viết bằng mực trên một tờ giấy · c0-4 máy quay tới tờ tranh vẽ bếp có ô cửa sổ sáng đèn, rồi tờ tranh lớn dần tới lấp kín khung:
   khung cuối (967) trùng khung đầu Chương 1 (968), nối bằng vật, không cắt/mờ chéo. Vẽ theo khung tuyệt đối; trả null ngoài Chương 0. */
import {AbsoluteFill} from 'remotion';
import {Layer, THI_SAI, DoDocSang, inView, toScreen} from '../../src/dai/the-gioi';
import {MAU_GIAY, ChuVietTay, LichXe, NhanVietTay, ToGiay, muot, tien} from './the-gioi-ban-giay';
import {FPS} from '../../src/timeline';
import {TaiAnhTruoc} from '../../src/dai/giay';
import {FONT} from '../../src/common/overlays';
import vanGiay from './ban-giay-van-giay.png';
import {chuongTaiKhung} from './day-du-chung';
import {mayPho} from './may-quay';
import {PhoTeBao} from './pho-te-bao';
import {HOME as HOME_PHO, Nguoi} from './the-gioi-pho';
import {Khoanh} from './the-gioi-ban-giay';
import {
  a_baNghinNam,
  a_giayCoi,
  a_hinhMinhHoa,
  a_lichNgay,
  a_lichThang,
  a_tieuDeBenh,
  a_tieuDePhu,
  a_tieuDeTen,
  a_toronto,
} from './chu-a';
import {B0, GIAY_KHUNG_CUOI_C0, HOME_BAN, M0, TO_TRANH, dauMucC0, khungTranh, mayC0, tienMuot, tranhTrongKhung} from './ch-a-may-quay';
import {AnhDen, BanGiayDefsTong, BanNenA, BongThanhChia, DongMuc, GiayCoi, OngTiem, TienCanhBan, TranhHtml, nayRa, yDongMuc} from './ch-a-hinh';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Nội dung tờ tranh bếp: đúng khung đầu Chương 1 (PhanPho ở giây 0), thêm quầng sáng ở ô cửa sổ lúc "để làm bạn sợ" (tắt hẳn khi tờ tranh lấp kín khung) */
const camBep = mayPho(0);
const cuaSoBep = toScreen({x: -640, y: 300}, camBep, THI_SAI.giua, HOME_PHO);
const NoiDungBep = ({quang}: {quang: number}) => (
  <>
    <PhoTeBao t={0} cam={camBep} />
    <DoDocSang t={0} />
    {quang > 0.005 && (
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cuaSoBep.x} cy={cuaSoBep.y} r={560} fill="url(#tg-warm)" opacity={quang} />
        <circle cx={cuaSoBep.x} cy={cuaSoBep.y} r={250} fill="url(#tg-warm)" opacity={quang * 0.8} />
      </svg>
    )}
  </>
);

/** chìa khoá xanh sau khi hiện ra: nằm cạnh ống tiêm, rồi trượt sang tờ giấy tiêu đề (cung nhẹ) */
const chiaC0 = (t: number) => {
  const k = tienMuot(t, M0.moiThu, M0.doiXong);
  const u = tienMuot(t, 16.8, 19.3);
  return {k, x: lerp(5690, 7440, u), y: lerp(760, 868, u) - 70 * Math.sin(Math.PI * u), goc: lerp(-28, -6, u), s: 1.55 - 0.4 * u + 0.25 * k * (1 - u)};
};

export const Chuong0 = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 0) return null;
  const t = frame / FPS;
  const cam = mayC0(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME_BAN, m);
  const tranh = khungTranh(cam, B0.tranhBep);
  const hienTranh = tranhTrongKhung(cam, B0.tranhBep, 4);
  const quang = muot(t, M0.cuaSoSang, 0.9) * (1 - tienMuot(t, GIAY_KHUNG_CUOI_C0 - 1.6, GIAY_KHUNG_CUOI_C0 - 0.2));
  const dauMuc = dauMucC0(t);
  const butMuc = t < M0.mucTu ? 0 : 1 - tienMuot(t, M0.mucDen + 0.1, M0.mucDen + 0.7);
  const lich = muot(t, M0.lichHien, 0.5);
  const sang = tienMuot(t, M0.mui, M0.mui + 0.8) * (1 - tienMuot(t, 17.5, 19));
  const chia = chiaC0(t);
  const be = nayRa(t, M0.be);
  const to = B0.toTen;
  const vienTien = 1 - tienMuot(t, GIAY_KHUNG_CUOI_C0 - 3.2, GIAY_KHUNG_CUOI_C0 - 1.2);
  const tenX = to.w / 2;
  return (
    <AbsoluteFill style={{background: '#E3CFA6'}}>
      <TaiAnhTruoc src={[vanGiay]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanNenA cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_BAN}>
          {ok(B0.giayCoi.x - 800, B0.giayCoi.y - 260, B0.giayCoi.x + 800, B0.giayCoi.y + 260) && <GiayCoi x={B0.giayCoi.x} y={B0.giayCoi.y} w={B0.giayCoi.w} h={B0.giayCoi.h} mo={tienMuot(t, M0.traiTu, M0.traiDen)} />}
          {t >= M0.mucTu && <DongMuc x0={B0.duong.x0} y={B0.duong.y} dau={dauMuc} but={butMuc} />}
          {lich > 0.01 && ok(B0.lich.x - 300, B0.lich.y - 420, B0.lich.x + 300, B0.lich.y + 340) && (
            <g opacity={lich} transform={`translate(0 ${-50 * (1 - lich)})`}>
              <LichXe x={B0.lich.x} y={B0.lich.y} w={B0.lich.w} h={B0.lich.h} thang={a_lichThang} ngay={a_lichNgay} soTo={6} />
            </g>
          )}
          <Khoanh t={t} cx={B0.lich.x} cy={B0.lich.y + 92} rx={132} ry={104} seed={7} tu={M0.khoanhLich} />
          {/* cậu bé hạt đậu (không mặt) kèm nhãn "Hình minh họa" */}
          {be > 0.01 && (
            <g>
              <g transform={`translate(${B0.be.x} ${B0.be.y + 80}) scale(${be}) translate(${-B0.be.x} ${-(B0.be.y + 80)})`}>
                <ellipse cx={B0.be.x + 6} cy={B0.be.y + 82} rx={78} ry={12} fill={MAU_GIAY.muc} opacity={0.16} />
                <Nguoi x={B0.be.x} y={B0.be.y} mau="#b9ccdd" s={3.4} />
              </g>
              <g opacity={muot(t, M0.be + 0.3, 0.4)}>
                <rect x={B0.be.x - 155} y={B0.be.y + 112} width={310} height={54} rx={27} fill="#fbf3e0" stroke={MAU_GIAY.muc} strokeWidth={3.5} />
                <text x={B0.be.x} y={B0.be.y + 150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#123b63">
                  {a_hinhMinhHoa}
                </text>
              </g>
            </g>
          )}
          {/* ống tiêm và bóng thành chìa khoá */}
          {ok(B0.ongTiem.x - 500, B0.ongTiem.y - 400, B0.ongTiem.x + 500, B0.ongTiem.y + 400) && (
            <>
              {t < 16.8 && <BongThanhChia x={chia.x} y={chia.y} goc={chia.goc} s={chia.s} k={chia.k} t={t} sang={0.9} />}
              <OngTiem x={B0.ongTiem.x} y={B0.ongTiem.y} goc={B0.ongTiem.goc} s={B0.ongTiem.s} sang={sang} t={t} />
            </>
          )}
          {/* tờ giấy tiêu đề: chữ lớn "Bệnh tiểu đường" viết bằng mực */}
          {ok(to.x - 800, to.y - 450, to.x + 800, to.y + 450) && (
            <>
              <ToGiay x={to.x} y={to.y} w={to.w} h={to.h} goc={to.goc}>
                <ChuVietTay x={tenX} y={260} text={a_tieuDeBenh} p={tien(t, M0.tenBenh - 0.6, 0.6)} size={100} anchor="middle" seed={3} />
                <ChuVietTay x={tenX} y={450} text={a_tieuDeTen} p={tien(t, M0.tenBenh, 1.4)} size={170} anchor="middle" seed={5} />
                <ChuVietTay x={tenX} y={600} text={a_tieuDePhu} p={tien(t, M0.daiThao, 1.0)} size={76} anchor="middle" mau="#5a4636" seed={9} />
              </ToGiay>
              <Khoanh t={t} cx={to.x} cy={to.y - to.h / 2 + 405} rx={500} ry={125} seed={11} tu={M0.haiChu} dur={0.95} />
            </>
          )}
          {/* chìa khoá đã xanh: trượt sang tờ tiêu đề */}
          {t >= 16.8 && <BongThanhChia x={chia.x} y={chia.y} goc={chia.goc} s={chia.s} k={1} t={t} sang={0.8} />}
          {/* tờ giấy trống đợi tờ tranh bếp: viền mực và bóng đổ */}
          {hienTranh && <ToGiay x={B0.tranhBep.x} y={B0.tranhBep.y} w={TO_TRANH.w} h={TO_TRANH.h} van={false} />}
        </Layer>
      </svg>
      <AnhDen />
      {hienTranh && (
        <TranhHtml x={tranh.x} y={tranh.y} he={tranh.he}>
          <NoiDungBep quang={quang} />
        </TranhHtml>
      )}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={vienTien}>
          <TienCanhBan t={t} cam={cam} tu={-1} />
        </g>
        <NhanVietTay t={t} cam={cam} home={HOME_BAN} mucTieu={{x: B0.giayCoi.x - 380, y: B0.giayCoi.y - 150}} lech={{x: 90, y: -190}} dong={[{text: a_giayCoi, size: 54}]} tu={M0.nhanGiayCoi} den={M0.nhanGiayCoi + 2.4} seed={2} />
        <NhanVietTay
          t={t}
          cam={cam}
          home={HOME_BAN}
          mucTieu={(tt) => {
            const x = dauMucC0(tt) - 140;
            return {x, y: yDongMuc(x, B0.duong.y)};
          }}
          lech={{x: -80, y: -230}}
          canh="end"
          dong={[{text: a_baNghinNam, size: 54}]}
          tu={M0.nhanBaNghin}
          den={M0.nhanBaNghin + 2.6}
          seed={4}
        />
        <NhanVietTay t={t} cam={cam} home={HOME_BAN} mucTieu={{x: B0.lich.x + 150, y: B0.lich.y - 100}} lech={{x: 120, y: -170}} dong={[{text: a_toronto, size: 58}]} tu={M0.toronto} den={M0.toronto + 2.4} seed={6} />
      </svg>
    </AbsoluteFill>
  );
};
