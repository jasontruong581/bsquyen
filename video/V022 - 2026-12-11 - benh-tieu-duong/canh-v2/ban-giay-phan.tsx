/* PHẦN "BÀN GIẤY LỊCH SỬ" của V022 v2: s6 (ảnh Banting và Best, Collip tinh chế), s7 (11/01/1922), s8 (23/01/1922) và màn kết, giây 41,5 → 76,5.
   Vẽ theo giây tuyệt đối của video; không tự phát âm thanh. Khung đầu (giây 41,5) trùng khung cuối của phần "Phố tế bào":
   mặt bàn phẳng #E3CFA6, giữa màn hình là tờ giấy #F2E6CC 1500x844 (góc trái-trên 210,118), viền mực 4 px, bóng đổ phẳng dịch 14 px, bên trong là toàn cảnh con phố.
   Lớp thị sai: trời 0,15 (ánh đèn bàn) · xa 0,4 (đồ cuối bàn) · giữa 0,7 (giấy nháp, phong bì, sách) · chủ thể 1,0 · tiền cảnh 1,3 (bút, lọ mực, tờ lịch bay). */
import {AbsoluteFill} from 'remotion';
import {Layer, TheGioiDefs, THI_SAI, PhuDeNhe, inView, layerCam, toScreen, type Cam, type Pt} from '../../src/dai/the-gioi';
import {ManKetNgang} from '../../src/dai';
import {ButChi, GiayDefs, MAU_GIAY, NetMuc, NhanVietTay, TaiAnhTruoc, ToLichTrang, VongMuc, dauVong, muot, ngauNhien, tiLeTrongKhung, tien, toLichBay} from '../../src/dai/giay';
import {FONT} from '../../src/common/overlays';
import {CHU} from '../canh/chu-tren-hinh';
import {T, timeline} from '../canh/moc';
import anhDuotone from './ban-giay-anh-banting-duotone.jpg';
import vanGiay from './ban-giay-van-giay.png';
import {ANH_IN, BIEN_MACLEOD, BIEU_DO, BO_LOC, GIAY_BAT_DAU, GIUONG, HOME, KHAY, LICH, MO, NHAN, TRONG_ANH} from './ban-giay-hang';
import {mayBanGiay} from './ban-giay-may-quay';
import {PHO_SRC} from './ban-giay-pho';
import {AnhInBanting, BanGiayDefs, BienMacleod, BieuDo, BoLoc, GiuongBenh, Khay, LichTuong, LoTruot, ToPho} from './ban-giay-vat';

export const MAU_BAN = '#e3cfa6';

/* ---------- đồ trang trí trên bàn (các lớp xa, giữa) ---------- */
type KieuDo = 'giay' | 'phongbi' | 'sach' | 'coc' | 'tay' | 'thuoc';
type Do = {k: KieuDo; x: number; y: number; goc: number; s: number};
const KIEU: KieuDo[] = ['giay', 'phongbi', 'sach', 'coc', 'tay', 'thuoc', 'giay', 'sach'];
const taoDo = (seed: number, x0: number, buoc: number, n: number, y0: number, y1: number, moiCot = 2): Do[] => {
  const r = ngauNhien(seed);
  const out: Do[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < moiCot; j++) out.push({k: KIEU[Math.floor(r() * KIEU.length)], x: x0 + i * buoc + r() * buoc * 0.45, y: y0 + ((j + r() * 0.8) / moiCot) * (y1 - y0), goc: (r() - 0.5) * 36, s: 0.8 + r() * 0.5});
  return out;
};
// toàn bộ nằm bên phải x ≥ 2300: ở khung đầu (máy quay tại HOME) chỉ thấy mặt bàn phẳng và tờ giấy con phố
const DO_XA = taoDo(11, 2300, 560, 6, -150, 1500);
const DO_GIUA = taoDo(23, 2300, 640, 10, -150, 1600);

const VienDo = ({muc, w = 3.4}: {muc: boolean; w?: number}) => ({stroke: muc ? MAU_GIAY.muc : 'none', strokeWidth: muc ? w : 0, strokeLinejoin: 'round' as const});

const DoDe = ({d, muc}: {d: Do; muc: boolean}) => {
  const v = VienDo({muc});
  const tone = (a: string, b: string) => (muc ? a : b);
  const op = muc ? 0.6 : 0.55;
  return (
    <g transform={`translate(${d.x} ${d.y}) rotate(${d.goc}) scale(${d.s})`} opacity={op}>
      {d.k === 'giay' && (
        <g>
          <rect x={-130} y={-96 + 10} width={260} height={192} fill={MAU_GIAY.muc} opacity={0.14} />
          <rect x={-130} y={-96} width={260} height={192} fill={tone('#f6ecd3', '#d4bd8c')} {...v} />
          {muc && [-50, -14, 22, 58].map((yy) => <line key={yy} x1={-104} y1={yy} x2={104} y2={yy} stroke={MAU_GIAY.muc} strokeWidth={2.4} opacity={0.22} />)}
        </g>
      )}
      {d.k === 'phongbi' && (
        <g>
          <rect x={-150} y={-90 + 10} width={300} height={180} fill={MAU_GIAY.muc} opacity={0.14} />
          <rect x={-150} y={-90} width={300} height={180} fill={tone('#efe0bb', '#d0b985')} {...v} />
          {muc && <path d="M -150 -90 L 0 14 L 150 -90 M -150 90 L -30 -2 M 150 90 L 30 -2" fill="none" stroke={MAU_GIAY.muc} strokeWidth={3} opacity={0.7} />}
        </g>
      )}
      {d.k === 'sach' && (
        <g>
          <rect x={-170} y={-116 + 10} width={340} height={232} rx={8} fill={MAU_GIAY.muc} opacity={0.14} />
          <rect x={-170} y={-116} width={340} height={232} rx={8} fill={tone('#a98b64', '#c3a874')} {...v} />
          <rect x={-170} y={-116} width={34} height={232} rx={6} fill={tone('#8d7050', '#b99d6a')} {...v} />
          {muc && <rect x={-90} y={-60} width={190} height={70} rx={6} fill="#f1e4c4" stroke={MAU_GIAY.muc} strokeWidth={3} />}
        </g>
      )}
      {d.k === 'coc' && (
        <g fill="none">
          <circle r={96} stroke={tone('#b79a6b', '#c9ae7a')} strokeWidth={14} opacity={0.8} />
          <circle r={70} stroke={tone('#c4a876', '#d2b985')} strokeWidth={5} opacity={0.7} />
        </g>
      )}
      {d.k === 'tay' && (
        <g>
          <rect x={-70} y={-28} width={140} height={56} rx={6} fill={tone('#e9a9a0', '#d9b39a')} {...v} />
          <rect x={-70} y={-28} width={52} height={56} rx={6} fill={tone('#6c8aa6', '#bba577')} {...v} />
        </g>
      )}
      {d.k === 'thuoc' && (
        <g>
          <rect x={-260} y={-30} width={520} height={60} fill={tone('#e8d6a8', '#d3bd8d')} {...v} />
          {muc && Array.from({length: 26}, (_, i) => <line key={i} x1={-246 + i * 19} y1={-30} x2={-246 + i * 19} y2={i % 5 === 0 ? -8 : -17} stroke={MAU_GIAY.muc} strokeWidth={2} />)}
        </g>
      )}
    </g>
  );
};

const TroiBan = () => (
  <>
    <circle cx={3100} cy={260} r={900} fill="url(#bg-den-ban)" opacity={0.55} />
    <circle cx={2950} cy={1000} r={700} fill="url(#bg-den-ban)" opacity={0.4} />
  </>
);

/* ---------- tiền cảnh: bút, lọ mực lướt qua mép trên màn hình (lớp 1,3) ---------- */
const wrap = (v: number, m: number) => ((v % m) + m) % m;
const TienCanhBan = ({t, cam}: {t: number; cam: Cam}) => {
  const c = layerCam(cam, THI_SAI.tien, HOME);
  const hien = muot(t, GIAY_BAT_DAU + 0.5, 0.9);
  if (hien <= 0) return null;
  const x = (bx: number) => wrap(bx - c.x * 1.0, 4200) - 700;
  return (
    <g opacity={hien}>
      {/* lọ mực (đáy tròn, cổ ngắn) mép trên */}
      <g transform={`translate(${x(1500)} ${-62 + (cam.y - 540) * -0.08})`}>
        <ellipse cx={8} cy={92} rx={92} ry={14} fill={MAU_GIAY.muc} opacity={0.14} />
        <rect x={-78} y={-10} width={156} height={104} rx={26} fill="#2d3f54" stroke={MAU_GIAY.muc} strokeWidth={5} />
        <rect x={-30} y={-42} width={60} height={34} rx={6} fill="#cfd6dc" stroke={MAU_GIAY.muc} strokeWidth={5} />
        <rect x={-62} y={24} width={124} height={42} rx={6} fill="#f1e4c4" stroke={MAU_GIAY.muc} strokeWidth={3} />
      </g>
      {/* bút máy */}
      <g transform={`translate(${x(3100)} ${30 + (cam.y - 540) * -0.06}) rotate(-24)`}>
        <ellipse cx={30} cy={26} rx={190} ry={9} fill={MAU_GIAY.muc} opacity={0.14} />
        <path d="M -120 -15 H 140 L 190 0 L 140 15 H -120 Z" fill="#2d3f54" stroke={MAU_GIAY.muc} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 190 0 L 250 0" stroke={MAU_GIAY.muc} strokeWidth={5} strokeLinecap="round" />
        <rect x={-60} y={-15} width={22} height={30} fill="#c9b27a" stroke={MAU_GIAY.muc} strokeWidth={4} />
      </g>
    </g>
  );
};

/* ---------- khoanh bằng bút chì đỏ ---------- */
const Khoanh = ({t, cx, cy, rx, ry, seed, tu, dur = 0.85, ra}: {t: number; cx: number; cy: number; rx: number; ry: number; seed: number; tu: number; dur?: number; ra?: number}) => {
  const p = tien(t, tu, dur);
  if (p <= 0) return null;
  const op = ra === undefined ? 1 : 1 - muot(t, ra, 0.2);
  if (op <= 0) return null;
  const tip = dauVong(cx, cy, rx, ry, seed, p);
  const but = p < 1 ? 1 : 1 - muot(t, tu + dur + 0.15, 0.35);
  return (
    <g opacity={op}>
      <VongMuc cx={cx} cy={cy} rx={rx} ry={ry} seed={seed} p={p} />
      {but > 0 && <ButChi x={tip.x} y={tip.y} goc={-38} s={0.9} op={but} />}
    </g>
  );
};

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

/* ---------- ruy băng chương, dòng ghi công ảnh ---------- */
const RuyBang = ({t}: {t: number}) => {
  const [a, b] = MO.chuong;
  if (t < a || t > b) return null;
  const vao = muot(t, a, 0.45);
  const ra = muot(t, b - 0.45, 0.45);
  const dx = -620 * (1 - vao) - 620 * ra;
  return (
    <div style={{position: 'absolute', left: dx, top: 72, padding: '16px 70px 16px 42px', background: MAU_GIAY.son, color: MAU_GIAY.kem, fontFamily: FONT, fontWeight: 800, fontSize: 44, letterSpacing: 0.5, clipPath: 'polygon(0 0, 100% 0, calc(100% - 30px) 50%, 100% 100%, 0 100%)', boxShadow: '0 10px 0 rgba(59,42,30,0.18)'}}>
      {CHU.chuongSo2} · {CHU.chuong2}
    </div>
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
export const PhanBanGiay = ({t, hienPhuDe = true}: {t: number; /** false: không vẽ phụ đề dòng dưới (bản đăng không đốt phụ đề); mọi thứ khác giữ nguyên */ hienPhuDe?: boolean}) => {
  const cam = mayBanGiay(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);
  const loiNgay11 = (
    <Khoanh t={t} cx={LICH.x} cy={LICH.y + 70} rx={125} ry={98} seed={7} tu={MO.ngay11} ra={MO.xeLich[0]} />
  );
  const veil = 0.6 * muot(t, T.end8 - 0.9, 1.5);
  return (
    <AbsoluteFill style={{background: MAU_BAN}}>
      <TaiAnhTruoc src={[anhDuotone, vanGiay, ...(PHO_SRC ? [PHO_SRC] : [])]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <GiayDefs van={vanGiay} />
        <BanGiayDefs />
        <rect width={1920} height={1080} fill={MAU_BAN} />
        <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
          <TroiBan />
        </Layer>
        <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
          {DO_XA.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.xa, HOME, 100)).map((d, i) => (
            <DoDe key={i} d={d} muc={false} />
          ))}
        </Layer>
        <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
          {DO_GIUA.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.giua, HOME, 100)).map((d, i) => (
            <DoDe key={i} d={d} muc />
          ))}
        </Layer>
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
        <TienCanhBan t={t} cam={cam} />
      </svg>
      <TuiLichBay t={t} cam={cam} />
      <NhanBanGiay t={t} cam={cam} />
      <RuyBang t={t} />
      {veil > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(251,243,224,${veil})`}} />}
      {hienPhuDe && t < T.end8 && (
        <div style={{opacity: muot(t, GIAY_BAT_DAU, 0.35)}}>
          <PhuDeNhe t={t} tl={timeline} />
        </div>
      )}
      <GhiCongAnh t={t} cam={cam} />
      <ManKetNgang t={t} at={T.end8} />
    </AbsoluteFill>
  );
};
