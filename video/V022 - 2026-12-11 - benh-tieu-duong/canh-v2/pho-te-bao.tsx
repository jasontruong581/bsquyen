/* "Phố tế bào" (thế giới A của hướng hình v2): dòng sông mạch máu chạy ngang, xưởng tuỵ trên đồi bên trái, ngôi nhà tế bào ở cuối sông.
   Tệp này giữ phần RIÊNG của cảnh s1-s5 (chìa insulin, hàng glucose, đường ứ, mốc theo lời đọc của bản thử). Phong cảnh tĩnh, mạch máu, nhà, xưởng, máng và các vật ghép sẵn đã tách sang
   the-gioi-pho.tsx để cảnh khác dùng lại; ĐỪNG sửa tệp này khi dựng cảnh mới.
   Toạ độ thế giới (px ở độ phóng 1): lòng mạch y 720-1040 (tâm 880), cửa nhà ở x = 2500, xưởng tuỵ tâm (1200, 300), máng trượt hở chìa từ hộc dưới bụng xưởng (1590, 418) xuống lỗ ở thành mạch (khoảng 1806, 700).
   Năm lớp thị sai: trời 0,15 · xa 0,4 · giữa 0,7 · chủ thể 1,0 · tiền cảnh lá 1,3. Mọi thứ tính từ giây t (không giữ trạng thái giữa các khung). */
import {CHU} from '../canh/chu-tren-hinh';
import {popScale} from '../../src/dai/flat-math';
import {
  bezierAngle,
  bezierAt,
  ChiaKhoa,
  clamp01,
  HatBuiSang,
  HatGlucose,
  inView,
  Layer,
  MAU_TG,
  NhanTheGioi,
  smooth,
  THI_SAI,
  TienCanh,
  type Cam,
  viewRect,
  type Pt,
} from '../../src/dai/the-gioi';
import {T} from '../canh/moc';
import {HOME} from './may-quay';
import {BanAn, CuaMach, HoiNong} from './bua-an';
import {BienChiDuong, BIEN_BASE, BIEN_DANG, BienGo, DAY_NHA, NhaNho} from './bien-va-nha';
import {HANG, SO_HAT_BUA, moHoPhach, T_U, viTriHat, xHang, yLan, DOOR_X} from './hat-pho';
import {
  BEZ_MANG as BEZ,
  BoDoi,
  CuaVaOKhoa,
  CUA_SO,
  DuongUKinSong,
  KEY_Y,
  LUMEN_Y,
  MachMau,
  MangTruot,
  MUI_CHIA,
  NhaPho,
  nhinToi,
  O_KHOA as OU,
  PhongCanhPho,
  TheGioiDefs,
  XUONG,
  XuongPho,
} from './the-gioi-pho';

/* ---------- mốc cảnh (theo lời đọc) ---------- */
const MO = {
  heroPop: 15.45,
  heroTruot: T.made - 0.05, // "tạo ra": chìa rời xưởng
  chamOng: 1.55, // thời gian trượt hết ống dẫn
  chamRoi: 0.35, // rơi vào lòng mạch
  troiDai: 1.15, // trôi tới ổ khoá
  cam: T.open - 0.32, // đầu răng chạm ổ khoá, bắt đầu vặn
  mo: T.open,
};
/** k = 0 chìa chính (đầu răng chạm ổ khoá: tâm cách ổ 90 px), k = 1, 2 chìa phụ chờ ở khoảng giữa mạch; dich = trễ so với chìa chính; xCuoi = tâm chìa khi dừng */
type ChiaDef = {k: number; dich: number; xCuoi: number; pop: number; vai: 'chinh' | 'cho' | 'thu' | 'tre'; ts?: number; dur?: number};
const CHIA: ChiaDef[] = [
  {k: 0, dich: 0, xCuoi: OU.x - 90, pop: MO.heroPop, vai: 'chinh'},
  {k: 1, dich: 0.62, xCuoi: 2150, pop: MO.heroTruot + 0.62 - 0.5, vai: 'cho'},
  {k: 2, dich: 1.22, xCuoi: 1985, pop: MO.heroTruot + 1.22 - 0.5, vai: 'cho'},
  // s4: băng chuyền chậm lại rồi trống. Chìa 'thu' tới ổ đã rỉ, rung mà không mở; chìa 'tre' xuống máng rất chậm rồi chìm vào đống đường.
  {k: 3, dich: 0, xCuoi: OU.x - 90, pop: 21.9, vai: 'thu', ts: 22.4, dur: 1.9},
  {k: 4, dich: 0, xCuoi: 2150, pop: 23.4, vai: 'tre', ts: 23.9, dur: 3.4},
];
/** giây chìa 'thu' chạm ổ khoá và bắt đầu thử */
const T_THU = 25.9;

type Pose = {x: number; y: number; goc: number; s: number; op: number};
/** tâm chìa theo giây: pop ở miệng xưởng → trượt ống dẫn → rơi vào mạch → trôi tới ổ (chìa chính vặn ổ rồi tan, chìa phụ chờ rồi tan) */
const chiaPose = (c: ChiaDef, t: number): Pose | null => {
  if (t < c.pop) return null;
  const ts = c.ts ?? MO.heroTruot + c.dich;
  const dur = c.dur ?? MO.chamOng;
  const s = Math.min(1, popScale(t - c.pop));
  const A = BEZ[0];
  if (t < ts) return {x: A.x, y: A.y + 4 * Math.sin(t * 3 + c.k), goc: bezierAngle(BEZ, 0), s, op: 1};
  const te = ts + dur;
  if (t < te) {
    const u = Math.pow((t - ts) / dur, 1.7);
    const p = bezierAt(BEZ, u);
    return {...p, goc: bezierAngle(BEZ, u), s: 1, op: 1};
  }
  const tf = te + MO.chamRoi;
  const B = BEZ[3];
  const xv0 = B.x + 40;
  if (t < tf) {
    // rời mép máng theo hướng vẩy, dựng đứng khi chui qua lỗ thành mạch, rồi nằm ngang trong lòng mạch
    const e = smooth((t - te) / MO.chamRoi);
    const g1 = bezierAngle(BEZ, 1);
    return {x: B.x + 40 * e, y: B.y + (KEY_Y - B.y) * e, goc: g1 * (1 - e) + 90 * Math.sin(Math.PI * e), s: 1, op: 1};
  }
  const p = clamp01((t - tf) / MO.troiDai);
  const x = xv0 + (c.xCuoi - xv0) * (1 - Math.pow(1 - p, 1.7));
  const y = KEY_Y + 6 * Math.sin(2 * Math.PI * 0.9 * t + c.k) * (1 - p) + 3 * Math.sin(t * 2.2 + c.k) * p;
  if (c.vai === 'cho') {
    const op = 1 - smooth((t - 22.4) / 0.9);
    return op <= 0 ? null : {x, y, goc: 0, s: 1, op};
  }
  if (c.vai === 'tre') {
    const op = 1 - smooth((t - (tf + 0.2)) / 0.7);
    return op <= 0 ? null : {x, y, goc: 0, s: 1, op};
  }
  if (c.vai === 'thu') {
    // thử ổ rỉ: đầu răng đẩy vào, chìa rung lắc, không vặn được, rồi lùi ra và chìm
    const a = t - T_THU;
    if (a < 0) return {x, y, goc: 0, s: 1, op: 1};
    const rung = Math.exp(-a * 0.9);
    const lui = smooth((a - 1.5) / 0.7);
    const op = 1 - smooth((a - 1.9) / 0.6);
    return op <= 0 ? null : {x: x - 8 * Math.abs(Math.sin(a * 7)) * rung - 90 * lui, y, goc: 14 * Math.sin(a * 11) * rung, s: 1, op};
  }
  // chìa chính: đầu răng vào ổ rồi vặn quanh đầu răng (đầu chìa nhấc lên), sau đó tan
  const tw = smooth((t - MO.cam) / (MO.mo - MO.cam));
  const goc = 50 * tw;
  const tip = {x: x + MUI_CHIA, y};
  const a = (goc * Math.PI) / 180;
  const cx = tip.x - MUI_CHIA * Math.cos(a);
  const cy = tip.y - MUI_CHIA * Math.sin(a);
  const op = 1 - smooth((t - 21.4) / 0.4);
  return op <= 0 ? null : {x: cx, y: cy, goc, s: 1, op};
};

/* ---------- glucose ---------- */
const tRoi = (g: {col: number; lane: number}) => 21.3 + 0.13 * g.col + 0.05 * g.lane;
const xCuoiNha = (g: {col: number}) => 2590 + 74 * (6 - g.col);
const VAN_TOC_VAO = 560;
const glucosePos = (g: (typeof HANG)[number], t: number) => {
  const tr = tRoi(g);
  const x0 = xHang(g.col);
  const knock = g.col === 0 ? 7 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * (t * 0.7 + g.lane * 0.31))), 6) : 0;
  const x = t < tr ? x0 + knock : Math.min(xCuoiNha(g), x0 + VAN_TOC_VAO * (t - tr));
  const trong = x > DOOR_X + 60;
  const bob = trong ? 3 * Math.sin(t * 2.4 + g.i) : 2.5 * Math.sin((2 * Math.PI * t) / 2.6 + g.i);
  return {x, y: yLan(g.lane) + bob, trong, tVao: tr + (DOOR_X + 60 - x0) / VAN_TOC_VAO};
};

/** số hạt đã vào nhà tại giây t */
const soVao = (t: number) => HANG.reduce((n, g) => n + (t >= glucosePos(g, t).tVao ? 1 : 0), 0);

const AMBIENT = Array.from({length: 9}, (_, i) => ({i, y: [932, 1000, 966][i % 3] + ((i * 7) % 12), x0: (i * 2300) / 9, v: 120 + (i % 3) * 25}));
const BC = Array.from({length: 9}, (_, i) => ({i, y: 750 + ((i * 53) % 270), x0: (i * 3000) / 9, v: 85 + (i % 4) * 12, r: 26 + (i % 3) * 4}));

export const PhoTeBao = ({t, cam}: {t: number; cam: Cam}) => {
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 120) => inView({x0, y0, x1, y1}, cam, 1, HOME, m);
  const vr = viewRect(cam, 1, HOME);
  const chia = CHIA.map((c) => ({c, p: chiaPose(c, t)}));
  const hero = chia[0].p;
  const vao = soVao(t - 0.25);
  // lời "thiếu insulin" (đầu s4): đèn dịu xuống, mi sụp, cửa đóng lại, ổ khoá rỉ quay lại
  const dim = smooth((t - T.lack) / 1.8);
  const sang1 = smooth(clamp01((vao - 1) / 3)) * (1 - 0.45 * dim);
  const sang2 = smooth(clamp01((vao - 4) / 3)) * (1 - 0.45 * dim);
  const gianSang = Math.max(smooth(clamp01((t - 20.95) / 0.7)) * 0.55, smooth(clamp01(vao / 7)));
  const dongCua = smooth((t - 23.9) / 0.6);
  const cuaMo = smooth(clamp01((t - 20.95) / 0.5)) * (1 - dongCua);
  const oMo = t < 23 ? smooth(clamp01((t - MO.mo) / 0.28)) : 0;
  const oOp = t < 23 ? 1 - smooth(clamp01((t - 21.25) / 0.4)) : smooth((t - 23.9) / 0.5);
  const ri = smooth((t - 24.2) / 1.6);
  const rungThu = t > T_THU && t < T_THU + 2.2 ? 2.4 * Math.sin(70 * (t - T_THU)) * Math.exp(-(t - T_THU) * 1.4) : 0;
  const rungOKhoa = t > MO.cam - 0.05 && t < MO.cam + 0.5 ? 2.2 * Math.sin(80 * (t - MO.cam)) * Math.exp(-(t - MO.cam) * 5) : rungThu;
  const heroNhin = hero ? hero : {x: OU.x, y: OU.y};
  const nhinNha = nhinToi({x: DOOR_X + 300, y: LUMEN_Y - 300}, heroNhin);
  const nhinGlu = t < MO.mo ? {x: 1, y: -0.25} : {x: 0.3, y: -0.5};
  const ringP = clamp01((t - MO.mo) / 0.55);
  const aDen = smooth((t - 10.4) / 1.0) * (1 - smooth((t - 23.0) / 0.8)); // đường trôi sẵn trong máu
  const bcOp = 1 - smooth((t - 25.6) / 1.0);
  const nhipXuong = 1 - 0.75 * smooth((t - T.lack) / 2.0);

  return (
    <>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhongCanhPho cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
          <BoDoi />
          <MachMau t={t} x0={vr.x0} x1={vr.x1} ho={moHoPhach(t)} />
          {ok(-1850, 380, -1100, 700) && <BanAn t={t} />}
          {ok(-780, 600, -500, 760) && <CuaMach />}
          {/* dãy nhà tế bào nhỏ ngủ gật bên bờ dưới sông */}
          {/* trong lúc máy quay lùi (26 - 29 s) các nhà còn ở sát đáy khung, nơi có phụ đề: hiện dần khi đã được nâng lên khỏi vùng này */}
          <g opacity={t < 25 ? 1 : t < 28.4 ? 1 - smooth((t - 25) / 0.6) : smooth((t - 28.4) / 0.9)}>
            {DAY_NHA.map((x, i) => ok(x - 160, 1200, x + 160, 1480) && <NhaNho key={x} x={x} t={t} seed={i} />)}
          </g>
          {/* biển chỉ đường ba dạng bệnh (s5) */}
          {t >= BIEN_DANG[0].tu && BIEN_DANG.map((b) => ok(b.x - 200, 1150, b.x + 200, 1520) && <BienChiDuong key={b.text} x={b.x} base={BIEN_BASE} text={b.text} tu={b.tu} t={t} />)}
          {/* hồng cầu trôi (đĩa tròn, mờ) */}
          {bcOp > 0.01 &&
            BC.map((b) => {
              const x = ((b.x0 + b.v * t) % 3000) - 600;
              if (x > 2420 || !ok(x - 40, b.y - 30, x + 40, b.y + 30)) return null;
              const o = Math.min(1, (2420 - x) / 120) * 0.5 * bcOp;
              return (
                <g key={b.i} transform={`translate(${x.toFixed(1)} ${(b.y + 10 * Math.sin(t * 0.9 + b.i)).toFixed(1)}) rotate(${(t * 12 + b.i * 40) % 360})`} opacity={o}>
                  <ellipse rx={b.r} ry={b.r * 0.62} fill={MAU_TG.hongCau} />
                  <ellipse rx={b.r * 0.45} ry={b.r * 0.26} fill="#f2a29d" opacity={0.7} />
                </g>
              );
            })}
          {ok(800, 80, 1700, 480) && <XuongPho t={t} nhip={nhipXuong} />}
          <MangTruot />
          {ok(2400, 180, 3300, 1260) && (
            <NhaPho t={t} sang1={sang1} sang2={sang2} gianSang={gianSang * (1 - 0.25 * dim)} nhin={nhinNha} ton={dim * 0.8} />
          )}
          {/* biển gỗ cắm bờ sông (s4) */}
          {t >= T.thatIs && <BienGo t={t} />}
          {/* glucose chạy trong mạch phía xa, chậm dần rồi nhoà vào hàng chờ */}
          {aDen > 0.01 &&
            AMBIENT.map((a) => {
              const x = ((a.x0 + a.v * t) % 2300) - 400;
              if (!ok(x - 40, a.y - 40, x + 40, a.y + 40)) return null;
              const o = Math.min(1, (x + 400) / 150, (1930 - x) / 200) * aDen;
              return o > 0.02 ? <HatGlucose key={a.i} x={x} y={a.y + 12 * Math.sin(t * 1.1 + a.i)} t={t} seed={a.i + 20} nhin={{x: 1, y: 0}} op={o} /> : null;
            })}
          {/* đường ứ kín sông (s4): dồn từ cửa nhà ngược về sau */}
          {t >= 23.4 && <DuongUKinSong t={t} tu={T_U.tu} ok={ok} />}
          {/* hàng glucose: tách ra từ bữa ăn, vào cửa mạch, trôi tới cửa nhà xếp hàng, rồi ùa vào nhà */}
          {HANG.map((g) => {
            const pre = t < tRoi(g) ? viTriHat(g, t) : undefined;
            if (pre === null) return null;
            if (pre) {
              if (!ok(pre.x - 60, pre.y - 60, pre.x + 60, pre.y + 60)) return null;
              // hạt thượng nguồn hiện dần sau khi máy quay rời cận đĩa ăn, để đáy khung (chỗ phụ đề) không có hạt
              const opThuong = g.i < SO_HAT_BUA ? 1 : smooth((t - 4.7) / 0.5);
              if (opThuong < 0.02) return null;
              return <HatGlucose key={g.i} x={pre.x} y={pre.y} t={t} seed={g.i} nhin={pre.nhin} co={pre.s} op={opThuong} sang={g.i === 0 ? smooth((t - T.energy) / 0.25) * (1 - smooth((t - T.energy - 0.9) / 0.6)) * 0.9 : 0} />;
            }
            const p = glucosePos(g, t);
            if (!ok(p.x - 60, p.y - 60, p.x + 60, p.y + 60)) return null;
            const nhin = p.trong ? {x: 0.2, y: -0.7} : nhinGlu;
            return <HatGlucose key={g.i} x={p.x} y={p.y} t={t} seed={g.i} nhin={nhin} sang={p.trong ? smooth(clamp01((t - p.tVao) / 0.5)) * (1 - 0.5 * dim) : 0} />;
          })}
          {/* chìa phụ rồi chìa chính (vẽ trước ổ khoá để đầu răng "chui" vào ổ) */}
          {chia
            .slice()
            .reverse()
            .map(({c, p}) => (p ? <ChiaKhoa key={c.k} x={p.x} y={p.y} goc={p.goc} s={p.s} op={p.op} t={t} seed={c.k + 5} nhin={{x: 1, y: 0.1}} sang={c.vai === 'tre' || c.vai === 'thu' ? 0.2 : 0.4} /> : null))}
          <CuaVaOKhoa cuaMo={cuaMo} oMo={oMo} oOp={oOp} ri={ri} rung={rungOKhoa} />
          {/* vòng sáng khi ổ khoá bật */}
          {ringP > 0 && ringP < 1 && t < 23 && <circle cx={OU.x} cy={OU.y} r={40 + 150 * smooth(ringP)} fill="none" stroke={MAU_TG.insulinSang} strokeWidth={10 * (1 - ringP)} opacity={0.9 * (1 - ringP)} />}
          {/* năng lượng: tia sáng bay từ hạt vừa vào nhà lên hai cửa sổ */}
          {HANG.map((g) => {
            const te = glucosePos(g, t).tVao + 0.15;
            const a = (t - te) / 0.9;
            if (a <= 0 || a >= 1) return null;
            const p = glucosePos(g, t);
            const w = CUA_SO[g.col < 3 ? 0 : 1];
            const e = smooth(a);
            const x = p.x + (w.x - p.x) * e;
            const y = p.y - 70 + (w.y - (p.y - 70)) * e;
            return <path key={g.i} d="M 0 -13 L 4 -4 L 13 0 L 4 4 L 0 13 L -4 4 L -13 0 L -4 -4 Z" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a * 120})`} fill="#ffd54a" stroke="#c97a00" strokeWidth={2.5} opacity={Math.sin(Math.PI * a)} />;
          })}
        </Layer>
        {t < 9 && (
          <Layer cam={cam} f={THI_SAI.tien} home={HOME}>
            <HoiNong t={t} goc={{x: HOI_GOC.x, y: HOI_GOC.y}} />
          </Layer>
        )}
        <TienCanh t={t} cam={cam} home={HOME} />
        <HatBuiSang t={t} cam={cam} home={HOME} />
      </svg>
    </>
  );
};

/** gốc hơi nóng trong toạ độ lớp tiền cảnh 1,3: đặt sao cho khớp bát cơm lúc đầu cảnh (máy quay ở HOME + (-1520 - 1500, ...)) */
const HOI_GOC = {x: -2471, y: 470};

/** Nhãn gắn toạ độ thế giới (tối đa 2 cùng lúc): đặt trong một <svg> phủ riêng, trên cảnh */
export const NHAN_S3 = [
  {text: CHU.teBao, tu: T.cell, den: 14.85},
  {text: CHU.insulin, tu: T.insulin, den: T.insulin + 2.8},
  {text: CHU.tuy, tu: T.pancreas, den: T.pancreas + 1.5},
  {text: CHU.insulinChiaKhoa, tu: T.key, den: T.key + 1.5},
];

export const NhanS3 = ({t, cam}: {t: number; cam: Cam}) => {
  const heroPos = (tt: number): Pt => {
    const p = chiaPose(CHIA[0], tt) ?? {x: OU.x - 90, y: KEY_Y};
    return {x: p.x - 30, y: p.y - 30};
  };
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: DOOR_X + 130, y: LUMEN_Y - 200}} lech={{x: -150, y: -215}} text={CHU.teBao} tu={NHAN_S3[0].tu} den={NHAN_S3[0].den} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={heroPos} lech={{x: 70, y: -120}} text={CHU.insulin} tu={NHAN_S3[1].tu} den={NHAN_S3[1].den} mau="#1b5fa0" />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={{x: XUONG.x - 120, y: XUONG.y - 90}} lech={{x: -110, y: -150}} text={CHU.tuy} tu={NHAN_S3[2].tu} den={NHAN_S3[2].den} />
      <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={heroPos} lech={{x: -90, y: -85}} text={CHU.insulinChiaKhoa} tu={NHAN_S3[3].tu} den={NHAN_S3[3].den} mau="#1b5fa0" />
    </svg>
  );
};
