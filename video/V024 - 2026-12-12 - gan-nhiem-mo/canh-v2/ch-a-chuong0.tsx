/* Chương 0 "Mở đầu" (4 cảnh c0-1…c0-4, không ruy băng): bàn giấy trong ánh đèn.
   c0-1 bốn hạt đậu mờ nét chì (không mắt), một hạt ấm lên bằng vầng sáng kem vàng ("ít nhất một người"), cuối cảnh vầng sáng lan nhẹ sang hạt bên cạnh; bút chì lăn tiền cảnh; "Hình minh họa" ·
   c0-2 tờ nháp có bóng lá gan bằng chì thở nhẹ, vài hạt mỡ vàng bơ nổi lên rồi lắng, chữ "Âm thầm"; ống máu ("phát hiện") và đôi giày ("làm được ngay") trượt vào ·
   c0-3 chữ "Gan nhiễm mỡ" viết mực trên tờ kết quả siêu âm trống tên, khoanh dòng in "Gan nhiễm mỡ" ở "hai chữ này" · c0-4 máy quay tới tờ tranh Phố gan có ô cửa sổ sáng đèn, tờ tranh lớn dần tới lấp kín khung:
   khung cuối (844) trùng khung đầu Chương 1 (845), nối bằng vật, không cắt/mờ chéo. Vẽ theo khung tuyệt đối; trả null ngoài Chương 0. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {Layer, THI_SAI, inView, toScreen} from '../../src/dai/the-gioi';
import {ChuVietTay, MAU_GIAY, ToGiay, muot, tien} from '../../src/dai/giay';
import {FPS} from '../../src/timeline';
import {chuongTaiKhung} from './day-du-chung';
import {CHU_A} from './chu-a';
import {DoiGiay} from './bieu-tuong-gan-mo';
import {HatMo} from './vat-mo';
import {AnhDen, BanGiayDefsTong, BanNenA, ButChiLan, HatDau, LaGanChi, NoiDungSieuAm, OngMau, TienCanhBan, TranhHtml, truotVao} from './ch-a-vat';
import {B0, GIAY_KHUNG_CUOI_C0, HOME_BAN, M0, TO_TRANH, khungTranh, mayC0, tienMuot, tranhTrongKhung} from './ch-a-may-quay';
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

/** bốn hạt đậu trên tờ giấy: toạ độ cục bộ của tờ, nghiêng nhẹ khác nhau */
const DAU = [
  {x: 330, y: 410, g: -6},
  {x: 610, y: 380, g: 5},
  {x: 890, y: 412, g: -3},
  {x: 1170, y: 384, g: 7},
];
/** hạt mỡ nổi lên rồi lắng trong bóng lá gan: [dx, dy] so với tâm lá gan */
const HAT_NOI: [number, number][] = [
  [110, 14],
  [30, -34],
  [-58, 30],
  [-118, -10],
  [-10, 52],
  [70, 56],
];

export const Chuong0 = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 0) return null;
  const t = frame / FPS;
  const cam = mayC0(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME_BAN, m);
  const tranh = khungTranh(cam, B0.tranhPho);
  const hienTranh = tranhTrongKhung(cam, B0.tranhPho, 4);
  const quang = muot(t, M0.cuaSoSang, 0.9) * (1 - tienMuot(t, GIAY_KHUNG_CUOI_C0 - 1.6, GIAY_KHUNG_CUOI_C0 - 0.2));
  const vienTien = 1 - tienMuot(t, GIAY_KHUNG_CUOI_C0 - 3.2, GIAY_KHUNG_CUOI_C0 - 1.2);
  const td = B0.toDau;
  const nh = B0.nhap;
  const to = B0.toTen;
  const ong = truotVao(t, M0.phatHien, 0.8, B0.ongMau.x, 420);
  const giay = truotVao(t, M0.duocNgay, 0.8, B0.doiGiay.x, 420);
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
          {/* c0-1: bốn hạt đậu nét chì, một hạt ấm lên rồi vầng sáng lan sang hạt bên cạnh */}
          {ok(td.x - 800, td.y - 440, td.x + 800, td.y + 440) && (
            <ToGiay x={td.x} y={td.y} w={td.w} h={td.h} goc={-0.6}>
              {DAU.map((d, i) => {
                const b = M0.bon + 0.14 * i;
                const nay = t < b ? 0 : Math.min(1.06, popScale(t - b));
                // hạt 1 ấm lên ở "ít nhất một người"; vầng sáng lan sang hạt 2 ở "nhưng thường không có triệu chứng"
                const warm = i === 1 ? tienMuot(t, M0.itNhat, M0.itNhat + 0.9) : i === 2 ? 0.55 * tienMuot(t, M0.nhungThuong, M0.nhungThuong + 1.2) : 0;
                if (nay <= 0.01) return null;
                return <HatDau key={i} x={d.x} y={d.y + Math.sin(t * 1.1 + i) * 2.5} s={1.6 * nay} goc={d.g} p={tienMuot(t, b, b + 0.7)} warm={warm} />;
              })}
              {pill(td.w - 330, td.h - 90, tienMuot(t, M0.trai + 0.6, M0.trai + 1.2))}
            </ToGiay>
          )}
          {/* c0-2: tờ nháp, bóng lá gan phác chì có hạt mỡ nổi lên rồi lắng, "Âm thầm" */}
          {ok(nh.x - 480, nh.y - 340, nh.x + 480, nh.y + 340) && (
            <ToGiay x={nh.x} y={nh.y} w={nh.w} h={nh.h} goc={nh.goc}>
              <LaGanChi x={nh.w / 2} y={nh.h / 2 + 40} w={500} t={t} p={tienMuot(t, M0.no - 0.2, M0.no + 1.6)} />
              {HAT_NOI.map(([dx, dy], i) => {
                const st = M0.no + 0.9 + i * 0.45;
                const u = Math.max(0, Math.min(1, (t - st) / 2.4));
                if (u <= 0) return null;
                const dang = 30 * Math.sin(Math.PI * u);
                return <HatMo key={i} x={nh.w / 2 + dx} y={nh.h / 2 + 40 + dy - dang} r={14} op={muot(t, st, 0.35)} />;
              })}
              <ChuVietTay x={nh.w / 2} y={110} text={CHU_A.a_amTham} p={tien(t, M0.no, 0.95)} size={92} anchor="middle" seed={3} />
            </ToGiay>
          )}
          {ong.op > 0.01 && ok(B0.ongMau.x - 500, B0.ongMau.y - 300, B0.ongMau.x + 700, B0.ongMau.y + 300) && <OngMau x={ong.x} y={B0.ongMau.y - ong.nay} s={B0.ongMau.s} op={ong.op} />}
          {giay.op > 0.01 && ok(B0.doiGiay.x - 500, B0.doiGiay.y - 300, B0.doiGiay.x + 700, B0.doiGiay.y + 300) && <DoiGiay x={giay.x} y={B0.doiGiay.y - giay.nay} s={B0.doiGiay.s} op={giay.op} />}
          {/* c0-3: tờ kết quả siêu âm trống tên người, chữ lớn "Gan nhiễm mỡ" viết bằng mực, dòng in được khoanh tròn */}
          {ok(to.x - 800, to.y - 480, to.x + 800, to.y + 480) && (
            <ToGiay x={to.x} y={to.y} w={to.w} h={to.h} goc={to.goc}>
              <NoiDungSieuAm w={to.w} h={to.h} khoanh={tien(t, M0.haiChu, 1.2)} />
              <ChuVietTay x={to.w / 2} y={to.h * 0.5 + 40} text={CHU_A.a_tieuDe} p={tien(t, M0.tenBenh, 1.7)} size={165} anchor="middle" seed={5} />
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
