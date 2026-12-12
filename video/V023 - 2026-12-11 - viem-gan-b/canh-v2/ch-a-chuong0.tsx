/* Chương 0 "Mở đầu" (khung 0 → 813, 4 cảnh c0-1…c0-4, không ruy băng): bàn giấy trong ánh đèn.
   c0-1 tờ bản đồ thế giới vẽ mực, chấm tím nhạt nở như những ngọn đèn nhỏ ("hàng trăm triệu người") · c0-2 tờ nháp có lá gan phác chì và chữ "Âm thầm", lọ vắc-xin ("phòng ngừa") và ống máu ("phát hiện") trượt vào ·
   c0-3 chữ "Viêm gan B" viết mực trên tờ tiêu đề, một virus (không mắt) ló sau mép giấy rồi lăn đi · c0-4 máy quay tới tờ tranh Phố gan có ô cửa sổ sáng đèn, tờ tranh lớn dần tới lấp kín khung:
   khung cuối (812) trùng khung đầu Chương 1 (813), nối bằng vật, không cắt/mờ chéo. Vẽ theo khung tuyệt đối; trả null ngoài Chương 0. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {Layer, THI_SAI, inView, toScreen} from '../../src/dai/the-gioi';
import {ChuVietTay, MAU_GIAY, ToGiay, muot, tien} from '../../src/dai/giay';
import {FPS} from '../../src/timeline';
import {Virus} from './vat-gan';
import {chuongTaiKhung} from './day-du-chung';
import {CHU_A} from './chu-a';
import {BanDoMuc} from './ch-a-ban-do';
import {AnhDen, BanGiayDefsTong, BanNenA, ButChiLan, LaGanChi, LoVacXin, OngMau, TienCanhBan, TranhHtml, truotVao} from './ch-a-hinh';
import {B0, GIAY_KHUNG_CUOI_C0, HOME_BAN, M0, R_VIRUS_C0, TO_TRANH, khungTranh, mayC0, tienMuot, tranhTrongKhung, virusC0} from './ch-a-may-quay';
import {PhoGanC1} from './ch-a-chuong1';
import {HOME_PHO, NHA_CAN, T1, Y_NHA, mayPho} from './ch-a-pho-may';

const MUC = MAU_GIAY.muc;

/** nội dung tờ tranh Phố gan: ĐÚNG khung đầu Chương 1 (PhoGanC1 ở giây T1), thêm quầng sáng ở ô cửa sổ lúc "để làm bạn sợ" (tắt hẳn khi tờ tranh lấp kín khung) */
const camPho = mayPho(T1);
const cuaSo = toScreen({x: NHA_CAN.x - 0.22 * NHA_CAN.w, y: Y_NHA - 0.5 * NHA_CAN.w}, camPho, THI_SAI.chinh, HOME_PHO);
const NoiDungPho = ({quang}: {quang: number}) => (
  <>
    <PhoGanC1 t={T1} />
    {quang > 0.005 && (
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cuaSo.x} cy={cuaSo.y} r={560} fill="url(#tg-warm)" opacity={quang} />
        <circle cx={cuaSo.x} cy={cuaSo.y} r={250} fill="url(#tg-warm)" opacity={quang * 0.8} />
      </svg>
    )}
  </>
);

export const Chuong0 = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 0) return null;
  const t = frame / FPS;
  const cam = mayC0(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME_BAN, m);
  const tranh = khungTranh(cam, B0.tranhPho);
  const hienTranh = tranhTrongKhung(cam, B0.tranhPho, 4);
  const quang = muot(t, M0.cuaSoSang, 0.9) * (1 - tienMuot(t, GIAY_KHUNG_CUOI_C0 - 1.6, GIAY_KHUNG_CUOI_C0 - 0.2));
  const vienTien = 1 - tienMuot(t, GIAY_KHUNG_CUOI_C0 - 3.2, GIAY_KHUNG_CUOI_C0 - 1.2);
  const bd = B0.banDo;
  const nh = B0.nhap;
  const to = B0.toTen;
  const vr = virusC0(t);
  const vial = truotVao(t, M0.phongNgua, 0.8, B0.loVacXin.x, 420);
  const tube = truotVao(t, M0.phatHien, 0.8, B0.ongMau.x, 420);
  const pill = (x: number, y: number, op: number) => (
    <g opacity={op}>
      <rect x={x} y={y} width={290} height={52} rx={26} fill="#fbf3e0" stroke={MUC} strokeWidth={3.5} />
      <text x={x + 145} y={y + 36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#123b63">
        {CHU_A.a_hinhMinhHoa}
      </text>
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#E3CFA6'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanNenA cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_BAN}>
          {/* c0-1: bản đồ mực, chấm tím nở dần */}
          {ok(bd.x - 800, bd.y - 440, bd.x + 800, bd.y + 440) && (
            <ToGiay x={bd.x} y={bd.y} w={bd.w} h={bd.h} goc={-0.6}>
              <g transform={`translate(50 50) scale(1.4)`}>
                <BanDoMuc p={tienMuot(t, 0.05, M0.khongHe - 0.2)} cham={tienMuot(t, M0.hangTram - 0.3, M0.khongHe + 0.4)} t={t} />
              </g>
              {pill(bd.w - 330, bd.h - 90, tienMuot(t, M0.trai + 0.6, M0.trai + 1.2))}
            </ToGiay>
          )}
          {/* virus ló sau mép phải tờ tiêu đề rồi lăn đi (vẽ trước tờ giấy để chỉ thấy phần đã ló ra) */}
          {vr && <Virus x={vr.x} y={vr.y} r={R_VIRUS_C0} goc={vr.goc} co={vr.co} />}
          {/* c0-2: tờ nháp, lá gan phác chì, "Âm thầm" */}
          {ok(nh.x - 480, nh.y - 340, nh.x + 480, nh.y + 340) && (
            <ToGiay x={nh.x} y={nh.y} w={nh.w} h={nh.h} goc={nh.goc}>
              <LaGanChi x={nh.w / 2} y={nh.h / 2 + 40} w={500} t={t} p={tienMuot(t, M0.amTham - 0.5, M0.amTham + 1.7)} />
              <ChuVietTay x={nh.w / 2} y={110} text={CHU_A.a_amTham} p={tien(t, M0.amTham, 0.95)} size={92} anchor="middle" seed={3} />
            </ToGiay>
          )}
          {vial.op > 0.01 && ok(B0.loVacXin.x - 500, B0.loVacXin.y - 300, B0.loVacXin.x + 700, B0.loVacXin.y + 300) && <LoVacXin x={vial.x} y={B0.loVacXin.y - vial.nay} s={B0.loVacXin.s} op={vial.op} />}
          {tube.op > 0.01 && ok(B0.ongMau.x - 500, B0.ongMau.y - 300, B0.ongMau.x + 700, B0.ongMau.y + 300) && <OngMau x={tube.x} y={B0.ongMau.y - tube.nay} s={B0.ongMau.s} op={tube.op} />}
          {/* c0-3: tờ tiêu đề, chữ lớn "Viêm gan B" viết bằng mực */}
          {ok(to.x - 700, to.y - 450, to.x + 700, to.y + 450) && (
            <ToGiay x={to.x} y={to.y} w={to.w} h={to.h} goc={to.goc}>
              <ChuVietTay x={to.w / 2} y={to.h / 2 + 60} text={CHU_A.a_tieuDe} p={tien(t, M0.tenBenh, 1.0)} size={190} anchor="middle" seed={5} />
            </ToGiay>
          )}
          {/* tờ giấy đợi tờ tranh Phố gan: viền mực và bóng đổ */}
          {hienTranh && <ToGiay x={B0.tranhPho.x} y={B0.tranhPho.y} w={TO_TRANH.w} h={TO_TRANH.h} van={false} />}
        </Layer>
      </svg>
      <AnhDen />
      {hienTranh && (
        <TranhHtml x={tranh.x} y={tranh.y} he={tranh.he}>
          <NoiDungPho quang={quang} />
        </TranhHtml>
      )}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={vienTien}>
          <TienCanhBan t={t} cam={cam} tu={-1} />
          <ButChiLan t={t} tu={0.5} den={3.3} y={150} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
