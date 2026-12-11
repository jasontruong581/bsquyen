/* Chương 3 "Cơ chế" (c3-1 … c3-8) của V023: con phố gan lúc chiều muộn (cùng thế giới Phố gan của Chương 1, đổi sang giờ chiều).
   c3-1: virus lăn tới ngã ba, hai biển "Người lớn" / "Trẻ nhỏ"; virus nhích hai hướng rồi biến mất. c3-2: đàn 100 hạt đậu (lưới, "Hình minh họa") qua cổng vòm: 95 về nhà sáng đèn, 5 rẽ sang đường dài.
   c3-3: trẻ 1-5 tuổi (4/10 rẽ đường dài, nhánh rộng hơn), rồi sơ sinh quấn chăn (9/10, nhánh rộng nhất). c3-4: nhà sáng đèn không dấu hiệu, rồi năm phao triệu chứng. c3-5: lịch lật nhiều năm, phố yên.
   c3-6 và c3-7 NGHIÊM: gạch xám loang trên chân tường vài nhà, đèn mờ, virus vắng mặt, máy quay lùi chậm rồi gần đứng, không nhân vật, chữ "ung thư" chỉ ở phụ đề. c3-8: "kính lúp-đèn" quét dọc phố, các nhà sáng lần lượt.
   Hạt đậu không mặt, không ai được tô màu hay đánh dấu: chỉ khác lối đi. Mọi mốc ở ch-c-moc.ts (từ tuKhoa). Phụ đề, dấu thương hiệu, âm thanh do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {HatBuiSang, inView, Layer, NhanTheGioi, smooth, THI_SAI, TheGioiDefs, TienCanh, viewRect, type Pt} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {NenGiua, NenXa, TroiXa} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-pho';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {
  cam3,
  doDamChieu,
  GIAI,
  GY,
  hatTheoThuTu,
  HOME3,
  hienLich,
  NGUON_CDC,
  NHA_PHO,
  PHAO,
  R_VIRUS,
  sangNhaDon,
  sangPho,
  SO_HAT,
  T3,
  T_PHAO_CHIM,
  trangLich,
  viTriHat,
  virus1,
  W_NHA,
  X_LICH,
  X_NGA_BA,
  xamNha,
  xLamp,
  LAMP,
  yMatTroi,
  type GiaiDoan,
} from './ch-c-moc';
import {CHU_C} from './chu-c';
import {CongVom, DefsPho3, DenKinhLup, LichGan, NenPho, NhanhDai, PhaoGan, BienNgaBa} from './ch-c-vat';
import {HatDauBe, HatDauNho, NhaGan, TuongGach, Virus} from './vat-gan';

const BEAN = '#aebdcc';
const KEM = '#fbf1e1';
const RONG_NHANH: Record<GiaiDoan['id'], number> = {lon: 26, tre: 62, be: 110};
const RONG_CONG: Record<GiaiDoan['id'], number> = {lon: 150, tre: 200, be: 280};

/** Một đàn hạt đậu của giai đoạn g (đã qua kiểm khung nhìn từng hạt) */
const DanHat = ({g, t, vr}: {g: GiaiDoan; t: number; vr: {x0: number; y0: number; x1: number; y1: number}}) => {
  if (t < g.tuHien - 0.05) return null;
  const n = SO_HAT[g.id];
  const ds: {i: number; x: number; y: number; s: number; daDi: boolean}[] = [];
  for (let i = 0; i < n; i++) {
    const p = viTriHat(g, i, t);
    if (p.x < vr.x0 - 80 || p.x > vr.x1 + 80 || p.y < vr.y0 - 80 || p.y > vr.y1 + 80) continue;
    const pop = Math.min(1.05, popScale(t - g.tuHien - (i % 10) * 0.035 - Math.floor(i / 10) * 0.012));
    if (pop <= 0.01) continue;
    ds.push({i, x: p.x, y: p.y, s: p.s * pop, daDi: p.daDi});
  }
  ds.sort((a, b) => a.y - b.y);
  return (
    <g>
      {ds.map((d) =>
        g.id === 'be' ? (
          <HatDauBe key={d.i} x={d.x} y={d.y + 22 * d.s - (d.daDi ? 4 * Math.abs(Math.sin(t * 5 + d.i)) : 0)} s={d.s} mau={BEAN} t={t + d.i} />
        ) : (
          <HatDauNho key={d.i} x={d.x} y={d.y - (d.daDi ? 2.5 * Math.abs(Math.sin(t * 7 + d.i * 1.3)) : 0)} mau={BEAN} s={d.s} />
        ),
      )}
    </g>
  );
};

/** Mây chậm trôi và bóng nắng (lớp trời) */
const May = ({t}: {t: number}) => (
  <g opacity={0.9}>
    {[
      [200, 300, 150],
      [1300, 220, 120],
      [2500, 340, 170],
      [3300, 240, 130],
    ].map(([x, y, r], i) => (
      <ellipse key={i} cx={x + t * (5 + i * 1.5)} cy={y} rx={r * 1.7} ry={r * 0.5} fill="#fff" opacity={0.28} />
    ))}
  </g>
);

const PhoNoiDung = ({t}: {t: number}) => {
  const cam = cam3(t);
  const vr = viewRect(cam, 1, HOME3, 0);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME3, m);
  const virus = t < T3.c32 + 0.2 ? virus1(t) : null;
  const vNgu = smooth((t - (T3.c35 + 0.3)) / 0.5) * (1 - smooth((t - (T3.c36 - 0.5)) / 0.5));
  const denOp = smooth((t - (LAMP.t0 - 0.9)) / 0.6) * (1 - smooth((t - (LAMP.t1 + 1.2)) / 0.8));
  return (
    <g>
      <rect width={1920} height={1080} fill="#fbf1e1" />
      <Layer cam={cam} f={THI_SAI.troi} home={HOME3}>
        <TroiXa />
        <circle cx={1900} cy={yMatTroi(t)} r={320} fill="url(#tg-warm)" opacity={0.95} />
        <circle cx={1900} cy={yMatTroi(t)} r={82} fill="#ffd9a0" opacity={0.95} />
        <May t={t} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME3}>
        <NenXa />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME3}>
        <NenGiua />
      </Layer>
      <Layer cam={cam} f={THI_SAI.chinh} home={HOME3}>
        <NenPho x0={vr.x0} x1={vr.x1} />
        {(['lon', 'tre', 'be'] as const).map((id) => {
          const g = GIAI[id];
          return (
            <g key={id}>
              {ok(g.cong - 200, 520, g.cong + 800, 1040) && <NhanhDai g={g} rong={RONG_NHANH[id]} />}
              {ok(g.cong - 200, 480, g.cong + 200, 880) && <CongVom x={g.cong} y={860} w={RONG_CONG[id]} loai={id} />}
              {ok(g.nha - 160, 420, g.nha + 160, 720) && (
                <NhaGan x={g.nha} y={GY} w={W_NHA} t={t} sang1={sangNhaDon(id, t)} sang2={sangNhaDon(id, t)} nhin={{x: -0.8, y: 0.3}} />
              )}
            </g>
          );
        })}
        {/* nhà phố và tường rào gạch (xám dần ở một số nhà) */}
        {NHA_PHO.map((x, i) => {
          if (!ok(x - 260, 420, x + 260, 820)) return null;
          const xam = xamNha(i, t);
          const s = sangPho(i, t);
          return (
            <g key={x}>
              <NhaGan x={x} y={GY} w={W_NHA} t={t} sang1={s.sang1} sang2={s.sang2} ton={xam} xam={xam} nhin={{x: 0, y: 0.2}} />
              <TuongGach x={x - 155} y={GY + 10} cot={5} hang={3} o={62} c={30} xam={xam} seed={i + 3} />
            </g>
          );
        })}
        {ok(X_NGA_BA - 400, 500, X_NGA_BA + 400, 900) && t < T3.c32 + 1.5 && <BienNgaBa x={X_NGA_BA} t={t} tuLon={T3.bienLon} tuNho={T3.bienNho} chuLon={CHU_C.c_nguoiLon} chuNho={CHU_C.c_treNho} />}
        {/* ba đàn hạt đậu */}
        <DanHat g={GIAI.lon} t={t} vr={vr} />
        <DanHat g={GIAI.tre} t={t} vr={vr} />
        <DanHat g={GIAI.be} t={t} vr={vr} />
        {/* virus: chỉ ở c3-1 (lăn, nhích, biến mất) và nằm yên rất nhỏ ở c3-5; vắng ở c3-6 và c3-7 */}
        {virus && virus.op > 0.01 && <Virus x={virus.x} y={virus.y - R_VIRUS * 0.3} r={R_VIRUS} goc={virus.goc} co={virus.co} op={virus.op} t={t} />}
        {vNgu > 0.01 && <Virus x={3180} y={884} r={17} goc={30} op={0.95 * vNgu} co={vNgu} t={t} />}
        {/* phao triệu chứng (c3-4) */}
        {t >= PHAO[0].tu && t < T_PHAO_CHIM + 1 && PHAO.map((p, i) => <PhaoGan key={p.loai} x={p.x} y={910} t={t} tu={p.tu} ra={T_PHAO_CHIM} loai={p.loai} seed={i} />)}
        {/* lịch treo (c3-5) */}
        {hienLich(t) > 0.01 && (
          <g transform={`translate(${X_LICH} 905)`}>
            <LichGan k={trangLich(t)} hien={hienLich(t)} />
          </g>
        )}
        {denOp > 0.01 && <DenKinhLup x={xLamp(t)} t={t} op={denOp} />}
      </Layer>
      <TienCanh t={t} cam={cam} home={HOME3} />
      <HatBuiSang t={t} cam={cam} home={HOME3} />
      <rect width={1920} height={1080} fill="url(#cg3-chieu)" opacity={doDamChieu(t) / 0.2} />
      <rect width={1920} height={1080} fill="url(#cg3-vignet)" />
    </g>
  );
};

/* ---------- nhãn gắn toạ độ thế giới ---------- */
const visLong = (t: number): Pt => {
  const g = GIAI.lon;
  const p = viTriHat(g, hatTheoThuTu(g, 95), t);
  return {x: p.x, y: p.y - 30};
};
const hienKhoang = (t: number, tu: number, den: number) => smooth((t - tu) / 0.4) * (1 - smooth((t - (den - 0.35)) / 0.35));

const Nhan3 = ({t}: {t: number}) => {
  const cam = cam3(t);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={{x: 700, y: 540}} lech={{x: 140, y: -190}} text={CHU_C.c_95} tu={T3.t95} den={T3.t95 + 3.55} coChu={96} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={visLong} lech={{x: 120, y: -190}} text={CHU_C.c_5} tu={T3.t5} den={T3.t5 + 1.9} coChu={96} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={{x: 1130, y: 560}} lech={{x: -100, y: -170}} text={CHU_C.c_tre1den5} tu={T3.t1den5} den={T3.t1den5 + 2.9} coChu={58} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={{x: 1930, y: 560}} lech={{x: -100, y: -170}} text={CHU_C.c_soSinh} tu={T3.soSinh + 0.1} den={T3.soSinh + 3.05} coChu={58} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={{x: NHA_PHO[0], y: 570}} lech={{x: 150, y: -150}} text={CHU_C.c_khongTrieuChung} tu={T3.coThe} den={T3.khiCo - 0.1} coChu={50} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={{x: X_LICH, y: 470}} lech={{x: 170, y: -110}} text={CHU_C.c_nhieuNam} tu={T3.nhieuNam - 0.1} den={T3.nhieuNam + 1.8} coChu={60} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={{x: NHA_PHO[2], y: 735}} lech={{x: 170, y: -330}} text={CHU_C.c_xoGan} tu={T3.xoGan - 0.1} den={T3.xoGan + 3.2} coChu={64} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={{x: NHA_PHO[2], y: 640}} lech={{x: 260, y: -420}} text={CHU_C.c_tiLeXoGan} tu={T3.t15 - 0.1} den={T3.t15 + 4.1} coChu={78} />
      <NhanTheGioi t={t} cam={cam} home={HOME3} mucTieu={(tt) => ({x: xLamp(tt), y: 480})} lech={{x: 110, y: -120}} text={CHU_C.c_theoDoi} tu={T3.theoDoi - 0.1} den={T3.theoDoi + 2.4} coChu={56} />
    </svg>
  );
};

/** Thẻ "Hình minh họa" cố định ở góc trên phải (đàn hạt đậu c3-2, c3-3): 30 px */
const TheMinhHoa = ({t}: {t: number}) => {
  const a = hienKhoang(t, T3.luoi + 0.1, T3.soSinh + 3.2);
  if (a <= 0.01) return null;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}} opacity={a}>
      <rect x={1540} y={148} width={272} height={52} rx={26} fill="#fffaf0" stroke="#123b63" strokeWidth={3.5} />
      <text x={1676} y={184} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#123b63">
        {CHU_C.c_hinhMinhHoa}
      </text>
    </svg>
  );
};

/** Dòng nguồn CDC cố định phía trên phụ đề, 30 px */
const DongNguon = ({t}: {t: number}) => {
  const a = hienKhoang(t, NGUON_CDC.tu, NGUON_CDC.den);
  if (a <= 0.01) return null;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}} opacity={a}>
      <text x={150} y={918} fontFamily={FONT} fontWeight={600} fontSize={30} fill="#4a5b6e" stroke={KEM} strokeWidth={8} strokeLinejoin="round" paintOrder="stroke">
        {CHU_C.c_nguonCdc}
      </text>
    </svg>
  );
};

export const Chuong3 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{background: '#fbf1e1'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <DefsPho3 />
        <PhoNoiDung t={t} />
      </svg>
      <Nhan3 t={t} />
      <TheMinhHoa t={t} />
      <DongNguon t={t} />
      <RuyBangChuong frame={frame} ten={nhanChuong(3)} batDau={khungBatDauChuong(3)} />
    </AbsoluteFill>
  );
};
