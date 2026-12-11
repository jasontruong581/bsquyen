/* Chương 3 "Cơ chế" (c3-1 … c3-8) của V022 bản đầy đủ: trở lại đúng con phố của Chương 1 vào chiều muộn.
   c3-1 / c3-2: type 1 (lính gác tròn nhầm lẫn dán niêm phong lên lò đúc chìa nhìn qua kính xưởng; băng chuyền thưa dần rồi dừng; "mỗi ngày" một chìa từ hộp ngoài; đèn nhà tối nhanh).
   c3-3: type 2 (ổ khoá rỉ, ba nhà nhỏ cơ, mỡ, gan kháng insulin). c3-4: xưởng tăng ca rồi không theo kịp, đường dồn lại. c3-5: nhiều năm trôi qua, không thấy gì (lịch lật chậm).
   c3-6: triệu chứng thành sáu phao biểu tượng nối lần lượt theo lời. c3-7: con phố lùi thành MẢNH bản đồ, ba khu xa có kênh nhỏ bị bồi lắng dần. c3-8: thai kỳ → biển Type 2.
   Tất cả vẽ theo khung tuyệt đối `frame`; mốc ở ch-c-trang-thai.ts. Phụ đề, dấu thương hiệu và âm thanh do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {
  HatBuiSang,
  inView,
  Layer,
  MAU_TG,
  NhanTheGioi,
  smooth,
  THI_SAI,
  TheGioiDefs,
  tron,
  TienCanh,
  viewRect,
  ChiaKhoa,
  type Cam,
  type Pt,
} from '../../src/dai/the-gioi';
import {CHU} from '../canh/chu-tren-hinh';
import {FPS} from '../../src/timeline';
import {BienChiDuong, NhaNho} from './bien-va-nha';
import {Cay, NenGiua, NenXa, TroiXa} from './the-gioi-pho';
import {
  BoDoi,
  CuaVaOKhoa,
  DuongUKinSong,
  HOME,
  HangGlucoseCho,
  KEY_Y,
  LUMEN_Y,
  MachMau,
  MangTruot,
  NhaPho,
  O_KHOA,
  XUONG,
  XuongPho,
  nhinToi,
  DAY_NHA,
  LO_MACH,
  DOOR_X,
} from './the-gioi-pho';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {tuKhoa} from './moc-day-du';
import {CHU_C} from './chu-c';
import {BanDoNen, KhuXa, MangKenh, NHANH, TAM_PHO} from './ch-c-ban-do';
import {HopChia, KinhXuong, LichTreo, Phao, R_KINH, type BieuTuong} from './ch-c-vat';
import {
  BOX,
  KINH,
  T3,
  T_CHIA_MANG,
  T_HOP,
  camBanDo,
  camPho3,
  dangBanDo,
  hienHop,
  hienLich,
  nhipXuong,
  poseChiaHop,
  poseChiaMang,
  poseChiaThu,
  rietO,
  sangNha,
  trangThaiGian,
  T_LICH_C32,
  T_LICH_C35,
  LO_HOP,
} from './ch-c-trang-thai';
import {bezierAt} from '../../src/dai/the-gioi';

const N = MAU_TG.navy;
const PHAO: {loai: BieuTuong; tu: number}[] = [
  {loai: 'tieu', tu: tuKhoa('c3-6', 'đi')},
  {loai: 'khat', tu: tuKhoa('c3-6', 'khát')},
  {loai: 'met', tu: tuKhoa('c3-6', 'mệt')},
  {loai: 'mo', tu: tuKhoa('c3-6', 'nhìn')},
  {loai: 'sut', tu: tuKhoa('c3-6', 'sụt')},
  {loai: 'thuong', tu: tuKhoa('c3-6', 'vết')},
];
const PHAO_X0 = 1400;
const PHAO_BUOC = 190;
const T_KHANG_THU = tuKhoa('c3-3', 'đáp');
const KHOA_TT = DAY_NHA.map((x) => ({x, y: 1374}));

/** nước ngả hổ phách theo từng giai đoạn */
const hoPhach = (t: number) => {
  let v = 0.1 + 0.2 * smooth((t - T3.khongCon) / 3);
  v -= 0.15 * smooth((t - T3.c33) / 0.8);
  v += 0.55 * smooth((t - T3.duongTang) / 2.5);
  return Math.max(0, Math.min(1, v));
};

/* ---------- phố chiều muộn (toạ độ màn hình 1920x1080; dùng cả làm mảnh phố trong bản đồ) ---------- */
const PhoNoiDung = ({t}: {t: number}) => {
  const cam = camPho3(t);
  const vr = viewRect(cam, 1, HOME);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);
  const st = trangThaiGian(t);
  const nhip = nhipXuong(t);
  const sang = sangNha(t);
  const ri = rietO(t);
  const ton = t < T3.c33 ? 0.35 : 0.85;
  const ho = hoPhach(t);
  const nhaGan = ok(2400, 180, 3300, 1260);
  const keo = t >= T3.c32 + 1.4 && t < T3.c33;
  // chìa từ hộp ngoài
  const chiaHop = T_HOP.map((t0) => poseChiaHop(t - t0));
  // cửa mở khi chìa tới ổ: tính theo chìa hộp
  const vaoO = T_HOP.map((t0) => smooth((t - (t0 + 2.4)) / 0.35) * (1 - smooth((t - (t0 + 3.6)) / 0.5)));
  const cuaMo = Math.max(vaoO[0], vaoO[1]);
  const oMo = Math.max(...T_HOP.map((t0) => smooth((t - (t0 + 2.45)) / 0.25) * (1 - smooth((t - (t0 + 3.4)) / 0.4))));
  // chìa thử ổ rỉ ở cửa chính (type 2)
  const thu = poseChiaThu(t, T3.c33 + 0.2);
  const rung = thu && t > T3.c33 + 1.3 && t < T3.c33 + 3.5 ? 2.2 * Math.sin(70 * (t - T3.c33 - 1.3)) * Math.exp(-(t - T3.c33 - 1.3) * 1.4) : 0;
  const mang = T_CHIA_MANG.map((t0) => poseChiaMang(t - t0));
  const hangOp = 1 - smooth((t - (T3.duongTang - 0.5)) / 0.6);
  const quay = (t - (T3.c32 + 1.6)) * 130;
  const sunY = 330 + 1.1 * (t - T3.dau);
  const nhin = nhinToi({x: DOOR_X + 300, y: LUMEN_Y - 300}, {x: O_KHOA.x, y: O_KHOA.y});
  return (
    <g>
      <defs>
        <linearGradient id="c3-chieu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a4d" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffc98a" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id="c3-vignet" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#ecaa80" stopOpacity="0" />
          <stop offset="1" stopColor="#ecaa80" stopOpacity="0.3" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="#fbf1e1" />
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        <TroiXa />
        <circle cx={1900} cy={sunY} r={320} fill="url(#tg-warm)" opacity={0.95} />
        <circle cx={1900} cy={sunY} r={82} fill="#ffd9a0" opacity={0.95} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <NenXa />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <NenGiua />
      </Layer>
      <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
        <BoDoi />
        <MachMau t={t} x0={vr.x0} x1={vr.x1} ho={ho} />
        {/* kính xưởng: gian đúc chìa nhìn xuyên qua; dải nối "phóng to" từ xưởng */}
        {ok(KINH.x - R_KINH, KINH.y - R_KINH, KINH.x + R_KINH + 420, KINH.y + R_KINH) && (
          <g>
            <path d={`M ${KINH.x + 262} ${KINH.y - 110} L ${XUONG.x - 330} ${XUONG.y - 70} M ${KINH.x + 262} ${KINH.y + 110} L ${XUONG.x - 330} ${XUONG.y + 120}`} stroke={N} strokeWidth={4} strokeDasharray="14 12" opacity={0.55} fill="none" />
          </g>
        )}
        {ok(800, 80, 1700, 480) && <XuongPho t={t} nhip={nhip} />}
        <MangTruot />
        {ok(KINH.x - R_KINH, KINH.y - R_KINH, KINH.x + R_KINH, KINH.y + R_KINH) && (
          <g transform={`translate(${KINH.x} ${KINH.y})`}>
            <KinhXuong t={t} st={st} />
          </g>
        )}
        {nhaGan && <NhaPho t={t} sang1={sang} sang2={sang * 0.85} gianSang={sang * 0.55} nhin={nhin} ton={ton} />}
        {/* hộp chìa ngoài và lỗ rơi vào mạch (type 1: "mỗi ngày") */}
        {hienHop(t) > 0.01 && ok(1850, 380, 2300, 720) && (
          <g>
            <ellipse cx={LO_HOP.x} cy={LO_HOP.y} rx={52} ry={11} fill="#a8453f" stroke={N} strokeWidth={4.5} />
            <g transform={`translate(${BOX.x} ${BOX.y}) scale(${hienHop(t)})`} opacity={hienHop(t)}>
              <HopChia t={t} quay={quay} />
            </g>
          </g>
        )}
        {hienLich(t) > 0.01 && ok(2150, 200, 2540, 720) && (
          <g transform={`translate(2340 680)`}>
            <LichTreo t={t} t0={t < T3.c34 ? T_LICH_C32[0] + 0.4 : T_LICH_C35[0] + 0.6} nhip={t < T3.c34 ? 3.3 : 1.0} hien={hienLich(t)} />
          </g>
        )}
        {/* dãy nhà nhỏ bờ dưới (cơ, mỡ, gan): ổ khoá rỉ */}
        {t >= T3.c33 - 1 &&
          DAY_NHA.map((x, i) => {
            if (!ok(x - 260, 1150, x + 260, 1480)) return null;
            return (
              <g key={x}>
                <g transform={`translate(${x} 1400) scale(1.5) translate(${-x} -1400)`}>
                  <NhaNho x={x} t={t} seed={i} />
                </g>
                <g transform={`translate(${x} 1374) scale(0.42)`}>
                  <g>
                    <OKhoaNho ri={ri} />
                  </g>
                </g>
              </g>
            );
          })}
        {/* hàng glucose chờ trước cửa; sau "đường huyết tăng lên" thành đường ứ kín sông */}
        {hangOp > 0.01 && <HangGlucoseCho t={t} so={14} nhin={{x: 1, y: 0.1}} op={hangOp} />}
        {t >= T3.duongTang - 1.2 && <DuongUKinSong t={t} tu={T3.duongTang - 0.2} ok={ok} />}
        {/* chìa */}
        {mang.map((p, i) => (p && ok(p.x - 150, p.y - 150, p.x + 150, p.y + 150) ? <ChiaKhoa key={`m${i}`} x={p.x} y={p.y} goc={p.goc} s={p.s} op={p.op} t={t} seed={i + 9} nhin={{x: 1, y: 0.1}} sang={0.25} /> : null))}
        {chiaHop.map((p, i) => (p ? <ChiaKhoa key={`h${i}`} x={p.x} y={p.y} goc={p.goc} s={p.s} op={p.op} t={t} seed={i + 2} nhin={{x: 1, y: 0.2}} sang={0.4} /> : null))}
        {thu && <ChiaKhoa x={thu.x} y={thu.y} goc={thu.goc} s={thu.s} op={thu.op} t={t} seed={5} nhin={{x: 1, y: 0.1}} sang={0.2} />}
        {t >= T3.c33 + 2.0 &&
          KHOA_TT.map((k, i) => {
            const p = poseChiaThu(t, T_KHANG_THU - 0.4 + 0.45 * i, {x: k.x - 45, y: k.y, s: 0.5});
            return p ? <ChiaKhoa key={`k${i}`} x={p.x} y={p.y} goc={p.goc} s={p.s} op={p.op} t={t} seed={i + 12} nhin={{x: 1, y: 0.1}} sang={0.15} /> : null;
          })}
        {ok(2300, 650, 2600, 1100) && <CuaVaOKhoa cuaMo={cuaMo} oMo={oMo} ri={ri} rung={rung} />}
        {/* phao triệu chứng nối lần lượt theo lời, rồi chìm trước khi phố lùi thành bản đồ */}
        {t >= PHAO[0].tu && t < T3.c37 + 1 &&
          PHAO.map((p, i) => <Phao key={p.loai} x={PHAO_X0 + PHAO_BUOC * i} y={760} t={t} tu={p.tu} ra={T3.c37} loai={p.loai} seed={i} />)}
      </Layer>
      <TienCanh t={t} cam={cam} home={HOME} />
      <HatBuiSang t={t} cam={cam} home={HOME} />
      <rect width={1920} height={1080} fill="url(#c3-chieu)" />
      <rect width={1920} height={1080} fill="url(#c3-vignet)" />
      {keo && null}
    </g>
  );
};

/** ổ khoá nhỏ của nhà nhỏ: gọi OKhoa qua CuaVaOKhoa sẽ vẽ cả cửa lớn nên dùng ổ riêng */
import {OKhoa} from '../../src/dai/the-gioi';
const OKhoaNho = ({ri}: {ri: number}) => <OKhoa x={0} y={0} mo={0} ri={ri} />;

/* ---------- bản đồ (c3-7) và thai kỳ (c3-8) ---------- */
const THAI = {nha: {x: 1900, y: 150}, bien: {x: 2230, y: 150}, type2: {x: 3050, y: 150}};
const CuoiBanDo = ({t}: {t: number}) => {
  const a = smooth((t - (T3.nguyCo + 0.1)) / 1.0);
  const x0 = 2390;
  const x1 = 2860;
  const x = x0 + (x1 - x0) * a;
  return (
    <g>
      {/* đường nền */}
      <rect x={1700} y={150} width={1700} height={44} rx={14} fill="#e5d4ac" stroke={N} strokeWidth={4} />
      <g transform={`translate(${THAI.nha.x} ${THAI.nha.y}) scale(1.5) translate(${-THAI.nha.x} -1400)`}>
        <NhaNho x={THAI.nha.x} t={t} seed={7} />
      </g>
      <BienChiDuong x={THAI.bien.x} base={THAI.bien.y} text={CHU.thaiKy} tu={T3.thaiKy + 0.5} t={t} />
      {/* mũi tên nét đứt: nguy cơ cao hơn mắc type 2 về sau */}
      {a > 0.01 && (
        <g>
          <path d={`M ${x0} 90 C 2520 20 2700 20 ${x} 90`} fill="none" stroke={MAU_TG.camDat} strokeWidth={9} strokeLinecap="round" strokeDasharray="22 18" />
          {a > 0.95 && <path d="M 2830 62 L 2866 90 L 2826 112" fill="none" stroke={MAU_TG.camDat} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      )}
      <BienChiDuong x={THAI.type2.x} base={THAI.type2.y} text={CHU.type2} tu={T3.type2} t={t} />
    </g>
  );
};

const BanDoVaPho = ({t}: {t: number}) => {
  const c = camBanDo(t);
  const tl = camPho3(t); // máy quay phố bên trong mảnh
  const toi = smooth((t - (T3.banDo + 1.5)) / 5);
  const khu = {mat: T3.mat, than: T3.than, chan: T3.chan};
  const tuBoi = T3.banDo + 1.0;
  void tl;
  return (
    <g transform={`translate(${(960 - c.x * c.z).toFixed(2)} ${(540 - c.y * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`}>
      <BanDoNen />
      <MangKenh t={t} tu={tuBoi} ho={0.55} />
      {NHANH.map((n) => (
        <KhuXa key={n.ten} x={n.khu.x} y={n.khu.y} ten={n.ten} t={t} toi={toi * 0.7} nhan={khu[n.ten]} />
      ))}
      <CuoiBanDo t={t} />
      {/* mảnh phố: bóng, rồi phố cắt theo hình chữ nhật bo góc */}
      <rect x={TAM_PHO.x - 960 + 12} y={TAM_PHO.y - 540 + 16} width={1920} height={1080} rx={30} fill="#3b2a1e" opacity={0.2} />
      <clipPath id="c3-manh">
        <rect x={TAM_PHO.x - 960} y={TAM_PHO.y - 540} width={1920} height={1080} rx={30} />
      </clipPath>
      <g clipPath="url(#c3-manh)">
        <g transform={`translate(${TAM_PHO.x - 960} ${TAM_PHO.y - 540})`}>
          <PhoNoiDung t={t} />
        </g>
      </g>
      <rect x={TAM_PHO.x - 960} y={TAM_PHO.y - 540} width={1920} height={1080} rx={30} fill="none" stroke={N} strokeWidth={5 / Math.max(c.z, 0.3)} />
    </g>
  );
};

/* ---------- nhãn gắn toạ độ thế giới ---------- */
const guardWorld = (t: number): Pt => {
  const st = trangThaiGian(t);
  return {x: KINH.x + st.linh[0].x, y: KINH.y + 100};
};
const Nhan3 = ({t}: {t: number}) => {
  const camP = camPho3(t);
  const banDo = dangBanDo(t);
  const camB = camBanDo(t);
  const home = banDo ? TAM_PHO : HOME;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <NhanTheGioi t={t} cam={camP} home={HOME} mucTieu={guardWorld} lech={{x: 90, y: -170}} text={CHU_C.heMienDich} tu={T3.mienDich} den={T3.phaHuy + 0.1} />
      <NhanTheGioi t={t} cam={camP} home={HOME} mucTieu={{x: KINH.x - 50, y: KINH.y - 10}} lech={{x: -20, y: -230}} text={CHU_C.teBaoBeta} tu={T3.beta - 0.1} den={T3.beta + 2.6} />
      <NhanTheGioi t={t} cam={camP} home={HOME} mucTieu={{x: DAY_NHA[1], y: 1374}} lech={{x: 60, y: -230}} text={CHU_C.khangInsulin} tu={T3.khang - 0.1} den={T3.c34 - 0.1} />
      {banDo && (
        <NhanTheGioi
          t={t}
          cam={camB}
          home={home}
          mucTieu={bezierAt(NHANH[0].bez, 0.62)}
          lech={{x: 130, y: 60}}
          text={CHU_C.machMauNho}
          tu={T3.machNho - 0.2}
          den={T3.machNho + 2.8}
        />
      )}
    </svg>
  );
};

/* ---------- Chương 3 ---------- */
export const Chuong3 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  const banDo = dangBanDo(t);
  return (
    <AbsoluteFill style={{background: '#fbf1e1'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        {banDo ? <BanDoVaPho t={t} /> : <PhoNoiDung t={t} />}
      </svg>
      <Nhan3 t={t} />
      <RuyBangChuong frame={frame} ten={nhanChuong(3)} batDau={khungBatDauChuong(3)} />
    </AbsoluteFill>
  );
};
void tron;
void Cay;
