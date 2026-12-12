/* Chương 3 "Cơ chế" (c3-1 … c3-8) của V024: con phố gan lúc chiều muộn, bốn đoạn phố từ trái sang phải là bốn mức (1 mỡ, 2 viêm, 3 xơ hoá, 4 xơ gan), mỗi nhà một NhaMo + kho mỡ.
   c3-1: thanh bốn mức treo trên phố, bốn ô còn trống. c3-2 đến c3-4: máy quay trượt sang từng đoạn, ô sáng lên theo lời; mức hai có quầng cam nhạt, mức ba có sợi chỉ xám chằng giữa các nhà và vài viên gạch xám.
   c3-5 NGHIÊM (mức bốn, xơ gan; nhạc hạ, SFX im 153,07 đến 164,53 s): gạch xám phủ nhiều tường, mặt đường sần nhạt, nhà nhạt màu còn cửa sổ sáng yếu, lá gan sần nhạt mờ trên cao, tông kem trầm be xám; không đen, không đỏ, không hạt mỡ bay, không nhân vật; máy quay lùi chậm.
   c3-6: lùi xa thấy cả bốn đoạn (đa số nhà ở đoạn 1), cột mốc nhích rất chậm, lịch lật. c3-7: tin tốt, hai nhà đoạn 2 trở về mức 1, mũi tên cong ngược trên thanh. c3-8: lá gan ở giữa nối bốn biểu tượng chuyển hoá, sợi chỉ sáng lên ở câu "chăm sóc cả cơ thể".
   Mọi mốc ở ch-c-moc.ts (từ tuKhoa). Phụ đề, dấu thương hiệu, âm thanh do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {HatBuiSang, inView, Layer, MAU_TG, NhanTheGioi, smooth, THI_SAI, TheGioiDefs, TienCanh, viewRect, type Pt} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {NenGiua, NenXa, TroiXa} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-pho';
import {LaGan} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/vat-gan';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {
  BIEU_TUONG_C38,
  cam3,
  doAmChieu,
  hienLich,
  HOME3,
  kemC38,
  mocThanh,
  mucNha,
  NGUON_NIDDK,
  nguocThanh,
  NHA_PHO,
  NHAN3,
  SOI_PHO,
  sangThanh,
  T3,
  tongTram,
  trangLich,
  W_NHA,
  yMatTroi,
  GY,
} from './ch-c-moc';
import {DefsPho3, GachRoiPho, LichTrenKhong, NenPho3, SoiNoiSang} from './ch-c-vat';
import {CHU_C} from './chu-c';
import {DongHoHuyetAp, GiotDuong, OngMoMau, TraiTim} from './bieu-tuong-gan-mo';
import {LaGanMo, NhaMo, SoiSeo, ThanhBonMuc} from './vat-mo';

const N = MAU_TG.navy;
const NHAN3_TIM = (id: string) => NHAN3.find((n) => n.id === id)!;
const KEM = '#fbf1e1';

/** Mây chậm trôi (lớp trời) */
const May = ({t}: {t: number}) => (
  <g opacity={0.9}>
    {[
      [200, 330, 150],
      [1400, 250, 120],
      [2600, 360, 170],
      [3500, 270, 130],
    ].map(([x, y, r], i) => (
      <ellipse key={i} cx={x + t * (5 + i * 1.5)} cy={y} rx={r * 1.7} ry={r * 0.5} fill="#fff" opacity={0.28} />
    ))}
  </g>
);

const PhoNoiDung = ({t}: {t: number}) => {
  const cam = cam3(t);
  const vr = viewRect(cam, 1, HOME3, 0);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME3, m);
  const tram = tongTram(t);
  const nhin = {x: 0.25, y: 0.25};
  // lá gan sần nhạt mờ trên cao (mức bốn): hiện khi nói "xơ gan", lùi mờ khi hết cảnh
  const aGan = 0.55 * smooth((t - (T3.xoGan - 0.2)) / 1.4) * (1 - smooth((t - (T3.c36 + 0.2)) / 1.0));
  const nhoXam = Math.max(0, tram);
  return (
    <g>
      <rect width={1920} height={1080} fill="#fbf1e1" />
      <Layer cam={cam} f={THI_SAI.troi} home={HOME3}>
        <TroiXa />
        <circle cx={1750} cy={yMatTroi(t)} r={320} fill="url(#tg-warm)" opacity={0.95 * doAmChieu(t)} />
        <circle cx={1750} cy={yMatTroi(t)} r={82} fill="#ffd9a0" opacity={0.95 * doAmChieu(t)} />
        <May t={t} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME3}>
        <NenXa />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME3}>
        <NenGiua />
      </Layer>
      <Layer cam={cam} f={THI_SAI.chinh} home={HOME3}>
        <NenPho3 x0={vr.x0} x1={vr.x1} tram={smooth((t - T3.c35) / 2)} />
        {aGan > 0.01 && ok(2900, 180, 3500, 540) && <LaGanMo x={3190} y={360} w={320} t={t} mo={0} muc={4} op={aGan} />}
        {NHA_PHO.map((h, i) => {
          if (!ok(h.x - 140, 380, h.x + 300, 730)) return null;
          return <NhaMo key={h.x} x={h.x} y={GY} w={W_NHA} t={t} muc={mucNha(i, t)} nhin={nhin} />;
        })}
        <GachRoiPho t={t} x0={vr.x0} x1={vr.x1} />
        {SOI_PHO.map((s, i) => {
          const hien = smooth((t - s.tu) / s.dai);
          if (hien <= 0.01 || !ok(Math.min(s.x1, s.x2) - 20, 440, Math.max(s.x1, s.x2) + 20, 700)) return null;
          return <SoiSeo key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} hien={hien} t={t} chung={s.chung} />;
        })}
      </Layer>
      <TienCanh t={t} cam={cam} home={HOME3} />
      <HatBuiSang t={t} cam={cam} home={HOME3} />
      <rect width={1920} height={1080} fill="url(#c24-chieu)" opacity={doAmChieu(t) / 0.2 * 0.8} />
      <rect width={1920} height={1080} fill="url(#c24-vignet)" opacity={doAmChieu(t)} />
      {nhoXam > 0.01 && <rect width={1920} height={1080} fill="url(#c24-tram)" opacity={nhoXam} />}
    </g>
  );
};

/* ---------- thanh bốn mức (biển gỗ treo, gắn màn hình) ---------- */
const ThanhHud = ({t}: {t: number}) => {
  const vao = smooth((t - (T3.dau + 0.3)) / 0.6);
  const ra = 1 - smooth((t - (T3.c38 - 0.45)) / 0.5);
  const a = vao * ra;
  if (a <= 0.01) return null;
  const nhan = [CHU_C.c_thanh1, CHU_C.c_thanh2, CHU_C.c_thanh3, CHU_C.c_thanh4];
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(1000 ${215 - (1 - vao) * 90}) scale(1.15)`} opacity={a}>
        <ThanhBonMuc x={0} y={0} w={900} sang={sangThanh(t)} t={t} nhan={nhan} moc={mocThanh(t)} nguoc={nguocThanh(t)} />
      </g>
    </svg>
  );
};

/* ---------- nhãn gắn toạ độ thế giới (đặt trên mặt đường, nền sáng) ---------- */
const NhanPho = ({t}: {t: number}) => {
  const cam = cam3(t);
  const ve = (id: string, x: number, text: string, coChu = 54) => {
    const k = NHAN3_TIM(id);
    return <NhanTheGioi key={id} t={t} cam={cam} home={HOME3} mucTieu={{x, y: GY + 8} as Pt} lech={{x: 24, y: 150}} text={text} tu={k.tu} den={k.den} coChu={coChu} />;
  };
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {ve('muc1', 215, CHU_C.c_muc1)}
      {ve('muc2', 1175, CHU_C.c_muc2)}
      {ve('mash', 1175, CHU_C.c_mash, 50)}
      {ve('muc3', 2135, CHU_C.c_muc3)}
      {ve('muc4', 3095, CHU_C.c_muc4)}
      {ve('giamCan', 1175, CHU_C.c_giamCan)}
    </svg>
  );
};

/** Chữ chính giữa có viền kem (HUD) */
const Chu = ({x, y, size, text, anchor = 'middle', op = 1}: {x: number; y: number; size: number; text: string; anchor?: 'start' | 'middle' | 'end'; op?: number}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={size} fill={N} stroke={KEM} strokeWidth={size * 0.18} strokeLinejoin="round" paintOrder="stroke" opacity={op}>
    {text}
  </text>
);
const hienKhoang = (t: number, tu: number, den: number) => smooth((t - tu) / 0.4) * (1 - smooth((t - (den - 0.35)) / 0.35));

/* ---------- c3-6: lịch lật chậm và chữ "Nhiều năm" trên không ---------- */
const NhieuNam = ({t}: {t: number}) => {
  const h = hienLich(t);
  if (h <= 0.01) return null;
  const kN = NHAN3_TIM('nhieuNam');
  const a = hienKhoang(t, kN.tu, kN.den);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(1470 400) scale(0.74)`}>
        <LichTrenKhong k={trangLich(t)} hien={h} />
      </g>
      <Chu x={1260} y={430} size={72} text={CHU_C.c_nhieuNam} anchor="end" op={a} />
    </svg>
  );
};

/* ---------- c3-8: lá gan ở giữa, bốn biểu tượng chuyển hoá nối bằng sợi chỉ ---------- */
const LIVER = {x: 960, y: 560, w: 380};
const NOI_C38: Record<string, {from: Pt; to: Pt}> = {
  duong: {from: {x: 820, y: 530}, to: {x: 610, y: 500}},
  huyetAp: {from: {x: 1100, y: 520}, to: {x: 1350, y: 470}},
  moMau: {from: {x: 830, y: 610}, to: {x: 590, y: 690}},
  tim: {from: {x: 1090, y: 610}, to: {x: 1350, y: 730}},
};
const NhanC38 = ({t}: {t: number}) => {
  const y = {duong: 618, huyetAp: 668, moMau: 852, tim: 856} as const;
  const txt = {duong: CHU_C.c_duong, huyetAp: CHU_C.c_huyetAp, moMau: CHU_C.c_moMau, tim: CHU_C.c_tim} as const;
  return (
    <>
      {BIEU_TUONG_C38.map((b) => {
        const k = NHAN3_TIM(b.id);
        const a = hienKhoang(t, k.tu, k.den);
        if (a <= 0.01) return null;
        return <Chu key={b.id} x={b.x} y={y[b.id] + (1 - a) * 12} size={52} text={txt[b.id]} op={a} />;
      })}
    </>
  );
};
const ChamSocCaCoThe = ({t}: {t: number}) => {
  const kem = kemC38(t);
  if (kem <= 0.01) return null;
  const sang = smooth((t - T3.cham) / 1.3);
  const pop = (tu: number) => Math.min(1.06, popScale(t - tu));
  const lg = 1 + 0.02 * Math.sin(t * 1.6);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={1920} height={1080} fill={KEM} opacity={0.96 * kem} />
      <g opacity={kem}>
        {sang > 0.02 && <ellipse cx={LIVER.x} cy={LIVER.y} rx={LIVER.w * 0.66} ry={LIVER.w * 0.46} fill="#8ED0C6" opacity={0.28 * sang} />}
        {BIEU_TUONG_C38.map((b) => {
          const n = NOI_C38[b.id];
          const hien = smooth((t - b.tu) / 0.8);
          return <SoiNoiSang key={b.id} x1={n.from.x} y1={n.from.y} x2={n.to.x} y2={n.to.y} hien={hien} sang={sang} t={t} />;
        })}
        <g transform={`translate(${LIVER.x} ${LIVER.y}) scale(${lg}) translate(${-LIVER.x} ${-LIVER.y})`}>
          <LaGan x={LIVER.x} y={LIVER.y} w={LIVER.w} t={t} />
        </g>
        {BIEU_TUONG_C38.map((b) => {
          const p = pop(b.tu);
          if (p <= 0.01) return null;
          const cx = b.x;
          if (b.id === 'duong') return <GiotDuong key={b.id} x={cx} y={b.y} s={1.5 * p} t={t} />;
          if (b.id === 'huyetAp') return <DongHoHuyetAp key={b.id} x={cx} y={b.y} r={62 * p} kim={0.82} />;
          if (b.id === 'moMau') return <OngMoMau key={b.id} x={cx} y={b.y} s={1.25 * p} t={t} />;
          return <TraiTim key={b.id} x={cx} y={b.y} s={1.15 * p} t={t} />;
        })}
        <NhanC38 t={t} />
      </g>
    </svg>
  );
};

/** Dòng nguồn NIDDK cố định phía trên phụ đề, 30 px */
const DongNguon = ({t}: {t: number}) => {
  const a = hienKhoang(t, NGUON_NIDDK.tu, NGUON_NIDDK.den);
  if (a <= 0.01) return null;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}} opacity={a}>
      <text x={150} y={900} fontFamily={FONT} fontWeight={600} fontSize={30} fill="#4a5b6e" stroke={KEM} strokeWidth={8} strokeLinejoin="round" paintOrder="stroke">
        {CHU_C.c_nguonNiddk}
      </text>
    </svg>
  );
};

export const Chuong3 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{background: KEM}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <DefsPho3 />
        <PhoNoiDung t={t} />
      </svg>
      <ThanhHud t={t} />
      <NhanPho t={t} />
      <NhieuNam t={t} />
      <DongNguon t={t} />
      <ChamSocCaCoThe t={t} />
      <RuyBangChuong frame={frame} ten={nhanChuong(3)} batDau={khungBatDauChuong(3)} />
    </AbsoluteFill>
  );
};
