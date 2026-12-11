/* PHẦN "BÀN GIẤY LỊCH SỬ" của V022 v2: s6 (ảnh Banting và Best, Collip tinh chế), s7 (11/01/1922), s8 (23/01/1922) và màn kết (tuỳ chọn), giây 41,5 → 76,5 của bản thử.
   Nhận `frame` (khung tuyệt đối của composition) và `batDau` (khung mà giây 41,5 của bản thử rơi vào), nên đặt được ở bất kỳ chỗ nào của video đầy đủ: bản thử batDau = 1245;
   bản đầy đủ batDau = khung của đầu s6 trừ 0,01 s (xem ch-b.tsx). Mốc giây bên trong (T, MO) vẫn là của bản thử vì lời s6-s8 và các khoảng nghỉ giữa chúng y hệt ở mọi timeline (có test).
   Không tự phát âm thanh. Khung đầu (giây 41,5) trùng khung cuối của phần "Phố tế bào":
   mặt bàn phẳng #E3CFA6, giữa màn hình là tờ giấy #F2E6CC 1500x844 (góc trái-trên 210,118), viền mực 4 px, bóng đổ phẳng dịch 14 px, bên trong là toàn cảnh con phố.
   Lớp thị sai: trời 0,15 (ánh đèn bàn) · xa 0,4 (đồ cuối bàn) · giữa 0,7 (giấy nháp, phong bì, sách) · chủ thể 1,0 · tiền cảnh 1,3 (bút, lọ mực, tờ lịch bay). */
import {AbsoluteFill} from 'remotion';
import {Layer, THI_SAI, PhuDeNhe, inView, toScreen, type Cam, type Pt} from '../../src/dai/the-gioi';
import {ManKetNgang} from '../../src/dai';
import {MAU_GIAY, NetMuc, NhanVietTay, TaiAnhTruoc, ToLichTrang, muot, tiLeTrongKhung, tien, toLichBay} from '../../src/dai/giay';
import {FONT} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {CHU} from '../canh/chu-tren-hinh';
import {T, timeline} from '../canh/moc';
import anhDuotone from './ban-giay-anh-banting-duotone.jpg';
import vanGiay from './ban-giay-van-giay.png';
import {ANH_IN, BIEN_MACLEOD, BIEU_DO, BO_LOC, GIAY_BAT_DAU, GIUONG, HOME, KHAY, LICH, MO, NHAN, TRONG_ANH} from './ban-giay-hang';
import {mayBanGiay} from './ban-giay-may-quay';
import {PHO_SRC} from './ban-giay-pho';
import {AnhInBanting, BienMacleod, BieuDo, BoLoc, GiuongBenh, Khay, LichTuong, LoTruot, ToPho} from './ban-giay-vat';
import {BanGiayDefsTong, BanGiayNen, Khoanh, MAU_BAN, RuyBangGiay, TienCanhBan} from './the-gioi-ban-giay';

export {MAU_BAN};

/** Ruy băng "Chương 2 · Lịch sử" của bản thử (2,5 s ngay sau điểm nối) */
const RuyBang = ({t}: {t: number}) => <RuyBangGiay t={t} tu={MO.chuong[0]} den={MO.chuong[1]} text={`${CHU.chuongSo2} · ${CHU.chuong2}`} />;

/* hai khuôn mặt trong ảnh khoanh chung một lượt (nguồn ảnh không nói ai đứng bên nào nên tên không gán cho từng người) */
const KhoanhHaiNguoi = ({t}: {t: number}) => {
  const L = TRONG_ANH.matTrai;
  const R = TRONG_ANH.matPhai;
  const tu = MO.banting + 0.35;
  const ra = NHAN.best.den - 1.55; // ~50,5: máy quay đi xuống chú chó
  const cau = `M ${L.x} ${L.y - 66} Q ${(L.x + R.x) / 2} ${L.y - 128} ${R.x} ${R.y - 66}`;
  const op = 1 - muot(t, ra, 0.4);
  if (op <= 0) return null;
  return (
    <g opacity={op}>
      <Khoanh t={t} cx={L.x} cy={L.y + 6} rx={50} ry={62} seed={3} tu={tu} dur={0.7} />
      <Khoanh t={t} cx={R.x} cy={R.y + 6} rx={50} ry={62} seed={5} tu={tu + 0.75} dur={0.7} />
      <NetMuc d={cau} p={tien(t, tu + 1.5, 0.6)} mau={MAU_GIAY.son} w={6} />
    </g>
  );
};

/* ---------- nhãn viết tay ---------- */
const NhanBanGiay = ({t, cam}: {t: number; cam: Cam}) => {
  const L = TRONG_ANH.matTrai;
  const R = TRONG_ANH.matPhai;
  void L;
  void R;
  const mepPhai: Pt = {x: ANH_IN.x + ANH_IN.w / 2 + 4, y: ANH_IN.y - 190};
  const chuTraiPhai: Pt = {x: BIEU_DO.x, y: BIEU_DO.y + 100};
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={{x: ANH_IN.x - ANH_IN.w / 2 + 6, y: ANH_IN.y - 250}} lech={{x: -60, y: -70}} dong={[{text: CHU.toronto1921, size: 54}]} tu={NHAN.toronto.tu} den={NHAN.toronto.den} seed={2} />
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={{x: ANH_IN.x - ANH_IN.w / 2 - 4, y: ANH_IN.y - 190}} lech={{x: -80, y: -120}} canh="end" dong={[{text: CHU.banting.ten, size: 56}]} tu={NHAN.banting.tu} den={NHAN.banting.den} seed={4} toiDaY={700} />
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={mepPhai} lech={{x: 80, y: -50}} dong={[{text: CHU.best.ten, size: 56}]} tu={NHAN.best.tu} den={NHAN.best.den} seed={6} toiDaY={700} />
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={{x: BO_LOC.x + 30, y: 760}} lech={{x: 230, y: -230}} dong={[{text: CHU.collip.ten, size: 56}, {text: CHU.collip.vai, size: 38}]} tu={NHAN.collip.tu} den={NHAN.collip.den} seed={8} />
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={{x: GIUONG.x - GIUONG.w / 2 + 927, y: GIUONG.y - GIUONG.h / 2 + 232}} lech={{x: -20, y: -300}} yThapNhat={100} canh="end" dong={[{text: `${CHU.thompson.ten}, ${CHU.thompson.phu}`, size: 52}]} tu={NHAN.leonard.tu} den={NHAN.leonard.den} seed={10} />
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={{x: KHAY.x - 90, y: KHAY.y - 40}} lech={{x: -60, y: -270}} canh="end" dong={[{text: CHU.ngay2.nhan, size: 50}]} tu={NHAN.loTot.tu} den={NHAN.loTot.den} seed={12} />
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={chuTraiPhai} lech={{x: -80, y: 210}} canh="start" tich khongDan dong={[{text: CHU.bieuDo.chip1, size: 46}]} tu={NHAN.chip1.tu} den={NHAN.chip1.den} seed={14} />
      <NhanVietTay t={t} cam={cam} home={HOME} mucTieu={chuTraiPhai} lech={{x: -80, y: 290}} canh="start" tich khongDan dong={[{text: CHU.bieuDo.chip2, size: 46}]} tu={NHAN.chip2.tu} den={NHAN.chip2.den} seed={16} />
    </svg>
  );
};

const GhiCongAnh = ({t, cam}: {t: number; cam: Cam}) => {
  const hw = ANH_IN.w / 2;
  const hh = ANH_IN.h / 2;
  const tl = tiLeTrongKhung({x0: ANH_IN.x - hw, y0: ANH_IN.y - hh, x1: ANH_IN.x + hw, y1: ANH_IN.y + hh}, cam, 1, HOME);
  const a = muot(tl, 0.08, 0.1);
  if (a <= 0 || t < GIAY_BAT_DAU) return null;
  return (
    <div style={{position: 'absolute', right: 40, bottom: 20, width: 440, boxSizing: 'border-box', padding: '8px 16px', borderRadius: 12, background: 'rgba(18,59,99,0.86)', color: '#fff', fontFamily: FONT, fontWeight: 600, fontSize: 28, lineHeight: 1.25, opacity: a}}>
      {CHU.anhBanting.ghiCongDaChinh}
    </div>
  );
};

/* ---------- các tờ lịch xé bay ngang tiền cảnh ---------- */
const SO_TO = 12;
const TuiLichBay = ({t, cam}: {t: number; cam: Cam}) => {
  const [x0] = MO.xeLich;
  if (t < x0 || t > x0 + 0.075 * SO_TO + 1.0) return null;
  const goc = toScreen({x: LICH.x, y: LICH.y}, cam, 1, HOME);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: SO_TO}, (_, k) => {
        const u = (t - (x0 + k * 0.075)) / 0.95;
        if (u <= 0 || u >= 1) return null;
        const s = toLichBay(k, SO_TO, u);
        return (
          <g key={k} transform={`translate(${(goc.x + s.x).toFixed(1)} ${(goc.y + s.y).toFixed(1)}) rotate(${s.goc.toFixed(1)}) scale(${(s.co * cam.z * 0.95).toFixed(3)})`} opacity={s.mo}>
            <ToLichTrang w={LICH.w} h={LICH.h} />
            {k === 0 && (
              <text x={0} y={LICH.h / 2 - 100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={190} fill={MAU_GIAY.muc}>
                {CHU.lich.ngay1}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/* ---------- toàn phần ---------- */
export const PhanBanGiay = ({
  frame,
  batDau,
  hienPhuDe = true,
  veKet = true,
  ruyBang = true,
}: {
  /** khung tuyệt đối của composition (gọi useCurrentFrame ngoài mọi Sequence) */
  frame: number;
  /** khung mà giây 41,5 của bản thử (mặt bàn có tờ giấy con phố ở giữa, máy quay đúng HOME) rơi vào; không cần nguyên */
  batDau: number;
  /** false: không vẽ phụ đề dòng dưới (bản đăng không đốt phụ đề, hoặc phụ đề do lớp ghép toàn video vẽ); mọi thứ khác giữ nguyên */
  hienPhuDe?: boolean;
  /** false: không vẽ màn kết và lớp phủ mờ cuối (bản đầy đủ không kết ở đây) */
  veKet?: boolean;
  /** false: không vẽ ruy băng "Chương 2" của bản thử (bản đầy đủ dùng RuyBangChuong ở đầu chương) */
  ruyBang?: boolean;
}) => {
  const t = GIAY_BAT_DAU + (frame - batDau) / FPS;
  const cam = mayBanGiay(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);
  const loiNgay11 = (
    <Khoanh t={t} cx={LICH.x} cy={LICH.y + 70} rx={125} ry={98} seed={7} tu={MO.ngay11} ra={MO.xeLich[0]} />
  );
  const veil = veKet ? 0.6 * muot(t, T.end8 - 0.9, 1.5) : 0;
  return (
    <AbsoluteFill style={{background: MAU_BAN}}>
      <TaiAnhTruoc src={[anhDuotone, vanGiay, ...(PHO_SRC ? [PHO_SRC] : [])]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanGiayNen cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
          {ok(-300, -300, 2200, 1400) && <ToPho src={PHO_SRC} />}
          {ok(ANH_IN.x - 300, ANH_IN.y - 450, ANH_IN.x + 300, ANH_IN.y + 450) && <AnhInBanting src={anhDuotone} />}
          {ok(BIEN_MACLEOD.x - 330, BIEN_MACLEOD.y - 130, BIEN_MACLEOD.x + 330, BIEN_MACLEOD.y + 130) && <BienMacleod t={t} />}
          <KhoanhHaiNguoi t={t} />
          {ok(BO_LOC.x - 450, 200, BO_LOC.x + 450, 950) && <BoLoc t={t} />}
          {ok(LICH.x - 250, LICH.y - 400, LICH.x + 250, LICH.y + 340) && <LichTuong t={t} />}
          {ok(BIEU_DO.x - 400, BIEU_DO.y - 300, BIEU_DO.x + 400, BIEU_DO.y + 300) && <BieuDo t={t} />}
          {ok(GIUONG.x - 600, GIUONG.y - 400, GIUONG.x + 600, GIUONG.y + 400) && <GiuongBenh t={t} />}
          {ok(KHAY.x - 300, KHAY.y - 200, KHAY.x + 300, KHAY.y + 200) && <Khay t={t} />}
          <LoTruot t={t} />
          {loiNgay11}
          <Khoanh t={t} cx={LICH.x} cy={LICH.y + 70} rx={125} ry={98} seed={9} tu={MO.ngay23} />
        </Layer>
        <TienCanhBan t={t} cam={cam} tu={GIAY_BAT_DAU} />
      </svg>
      <TuiLichBay t={t} cam={cam} />
      <NhanBanGiay t={t} cam={cam} />
      {ruyBang && <RuyBang t={t} />}
      {veil > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(251,243,224,${veil})`}} />}
      {hienPhuDe && (!veKet || t < T.end8) && (
        <div style={{opacity: muot(t, GIAY_BAT_DAU, 0.35)}}>
          <PhuDeNhe t={t} tl={timeline} />
        </div>
      )}
      <GhiCongAnh t={t} cam={cam} />
      {veKet && <ManKetNgang t={t} at={T.end8} />}
    </AbsoluteFill>
  );
};
