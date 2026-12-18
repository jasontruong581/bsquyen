/* Chương 4 "Nguyên nhân và lây truyền" (c4-1…c4-7) trong thế giới NGÃ TƯ VÀ BẾP NHÀ, MỘT cú máy liền không cắt:
   cầu nhỏ giữa hai hạt đậu (giọt máu và dịch đi qua cầu) → ngã tư có bốn biển (mẹ sang con, quan hệ tình dục không an toàn, kim tiêm, dụng cụ dính máu) →
   con đường xanh "không lây" với sáu biển nhỏ và dấu tích xanh → căn bếp: cả nhà ăn chung mâm, không ai bị đánh dấu, không ai ngồi riêng → trạm xét nghiệm và vắc-xin cho người thân →
   hiên nhà: ô cửa sổ sáng đèn, máy quay lùi rồi dừng, hết câu thì tiến xuyên ô cửa (khe D vẽ phòng xét nghiệm ở đầu Chương 5).
   Quy ước hình: người = hạt đậu không mặt; virus = vat-gan.tsx (không mắt, không biểu cảm; chỉ lăn, trượt, co lại, biến mất); không máu đỏ, không X đỏ (dấu tích xanh), không icon hôn. Mọi hành động rơi đúng chữ khoá (ch-b-hang.ts). */
import {AbsoluteFill} from 'remotion';
import {Layer, THI_SAI, TheGioiDefs, inView} from '../../src/dai/the-gioi';
import {
  BAN_AN, BEP, BIEN_X, BONG_PHAI, BONG_TRAI, CAU, CUA_RA, DUONG_XANH, FPS, HOME_NT, ICON_X, MAU_AN_SANG, MAT_DAT, NGUOI_BEP, NHA_NHO, NHAN_B4, O_CUA, T41, T42, T43, T44, T45, T46, T47, TRAM_XN, T_ICON, VACH_X,
} from './ch-b-hang';
import {T_XUYEN, mayNgaTu} from './ch-b-may-quay';
import {hienAn, lerp, muot, nay, smooth, tien} from './ch-b-toan';
import {CHU_B} from './chu-b';
import {
  BanAnGiaDinh, BienGo, BienKhongLay, BongHatDau, CanBep, CauNho, DauTichXanh, DuaChuyen, HienNha, IconDungCu, IconKimTiem, IconMeCon, IconTinhDuc, MatDat, N, NenNgaTu, NhaNhoCua, NhanThe, TramNho, diemCau,
} from './ch-b-nga-tu-vat';
import {HatDauBe, Virus} from './vat-gan';
import {GiotTim} from './ch-b-vat';
import {NguoiHatDau} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-b-phong-kham';

const KIEU_LAY = ['mam', 'coc', 'chen', 'tay', 'om', 'ho'] as const;

/** Giọt máu/dịch cơ thể: thân giọt trong trẻo (không đỏ), nét navy */
const GiotTrong = ({x, y, r = 13, op = 1}: {x: number; y: number; r?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 13})`} opacity={op}>
    <path d="M 0 -17 C 10 -4 14 4 14 10 C 14 18 8 22 0 22 C -8 22 -14 18 -14 10 C -14 4 -10 -4 0 -17 Z" fill="#bfe3dc" stroke={N} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M -6 6 Q -7 13 -2 15" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
  </g>
);

/** Đường đi của giọt từ hạt đậu trái qua cầu sang hạt đậu phải, u 0..1 */
const duongGiot = (u: number) => {
  const a = {x: BONG_TRAI.x + 70, y: 740};
  const b0 = diemCau(0);
  const b1 = diemCau(1);
  if (u < 0.2) {
    const k = u / 0.2;
    return {x: lerp(a.x, b0.x, k), y: lerp(a.y, b0.y - 34, k) - 40 * Math.sin(Math.PI * k)};
  }
  if (u < 0.8) {
    const p = diemCau((u - 0.2) / 0.6);
    return {x: p.x, y: p.y - 34};
  }
  const k = (u - 0.8) / 0.2;
  return {x: lerp(b1.x, BONG_PHAI.x - 70, k), y: lerp(b1.y - 34, 752, k) - 40 * Math.sin(Math.PI * k)};
};

export const NgaTu = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = mayNgaTu(t);
  const ok = (x0: number, x1: number, m = 240) => inView({x0, y0: -200, x1, y1: 1300}, cam, THI_SAI.chinh, HOME_NT, m);

  /* ---------- c4-1: virus lăn tới, thu nhỏ thành dấu trên hạt đậu trái; giọt qua cầu sang hạt đậu phải ---------- */
  const lan = smooth(tien(t, T41.virus - 0.2, T41.lay - T41.virus + 0.2));
  const veTrai = smooth(tien(t, T41.lay, T41.mau + 0.9 - T41.lay));
  const vx = lerp(lerp(640, 1060, lan), BONG_TRAI.x, veTrai);
  const vy = lerp(560, 578, veTrai);
  const vr = lerp(78, 30, veTrai);
  const virusHien = muot(t, T41.virus - 0.3, 0.4);
  const tGiotMau = T41.mau;
  const tGiotDich = T41.dich;
  const uDi = tien(t, T41.vao - 0.2, T41.chuaNhiem + 0.5 - T41.vao + 0.2);
  const giotDi = (k: number) => {
    const u = Math.max(0, Math.min(1, uDi - k * 0.05));
    return duongGiot(smooth(u));
  };
  const daToi = uDi >= 0.995;
  const songLan = muot(t, T41.chuaNhiem + 0.4, 0.9) * (1 - muot(t, T41.chuaNhiem + 1.6, 0.6));

  /* ---------- c4-2: nhà nhỏ mở cửa, biển một và hai ---------- */
  const moCua = muot(t, T42.me - 0.3, 0.6);

  /* ---------- c4-4: con đường xanh vẽ trước máy quay, virus lăn tới vạch rồi co lại biến mất ---------- */
  const mocRoad: [number, number][] = [
    [T44.khongLay - 0.2, DUONG_XANH.x0],
    [T_ICON[0], ICON_X[0] + 420],
    [T_ICON[1], ICON_X[1] + 420],
    [T_ICON[2], ICON_X[2] + 420],
    [T_ICON[3], ICON_X[3] + 420],
    [T_ICON[4], ICON_X[4] + 420],
    [T_ICON[5] + 0.5, DUONG_XANH.x1],
  ];
  let roadX = DUONG_XANH.x0;
  for (let i = 0; i + 1 < mocRoad.length; i++) {
    const [a, xa] = mocRoad[i];
    const [b, xb] = mocRoad[i + 1];
    if (t >= a && t <= b) roadX = lerp(xa, xb, (t - a) / (b - a));
    else if (t > b) roadX = xb;
  }
  const xanh = Math.max(0, Math.min(1, (roadX - DUONG_XANH.x0) / (DUONG_XANH.x1 - DUONG_XANH.x0)));
  const tVirusDen = T44.hon;
  const vxRoad = lerp(DUONG_XANH.x0 + 80, VACH_X, smooth(tien(t, T44.khongLay + 0.2, tVirusDen - T44.khongLay - 0.2)));
  const vrRoad = 44 * (1 - muot(t, tVirusDen, 0.6));
  const vachHien = muot(t, T44.chenDua, 0.5) * (1 - muot(t, tVirusDen + 0.8, 0.5));

  /* ---------- c4-5, c4-6: bếp ---------- */
  const den = 0.55 + 0.45 * muot(t, T45.anCom - 0.5, 1.2);
  const hoi = muot(t, T45.mot + 0.6, 1.0);
  const omCon = muot(t, T45.omCon, 0.7);
  const batTay = muot(t, T45.batTay, 0.6);
  const mienDich = muot(t, T46.mienDich - 0.2, 1.0);

  /* ---------- c4-7: hiên nhà, ô cửa sáng đèn, xuyên cửa ---------- */
  const sang = muot(t, T47.va + 0.4, 2.8);
  const popBe = nay(t - T47.moiSinh, 6.5, 10);
  const xuyenXoa = muot(t, T_XUYEN.tu + 0.3, (T_XUYEN.den - T_XUYEN.tu) * 0.6);
  const phuSang = muot(t, T_XUYEN.den - 0.45, 0.45);

  return (
    <AbsoluteFill style={{background: '#cfe6f2'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <NenNgaTu cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_NT}>
          <MatDat x0={300} x1={10700} xanh={xanh} />

          {/* ===== c4-1: hai hạt đậu, cầu nhỏ, giọt đi qua cầu ===== */}
          {ok(300, 2200) && (
            <>
              <CauNho />
              <BongHatDau x={BONG_TRAI.x} y={BONG_TRAI.y} kieu="manh" t={t} />
              <BongHatDau x={BONG_PHAI.x} y={BONG_PHAI.y} kieu="tron" t={t + 2} />
              <NhaNhoCua x={NHA_NHO.x} y={NHA_NHO.y} w={NHA_NHO.w} mo={moCua} t={t} />
              {/* hai giọt chờ cạnh hạt đậu trái rồi theo nhau qua cầu */}
              {t >= tGiotMau && uDi < 0.001 && <GiotTim x={BONG_TRAI.x + 70} y={740 + 4 * Math.sin(t * 3)} r={13} op={nay(t - tGiotMau, 8, 11)} />}
              {t >= tGiotDich && uDi < 0.001 && <GiotTrong x={BONG_TRAI.x + 100} y={752 + 4 * Math.sin(t * 3 + 1)} op={nay(t - tGiotDich, 8, 11)} />}
              {uDi > 0.001 && !daToi && (
                <>
                  <GiotTim x={giotDi(0).x} y={giotDi(0).y} r={13} />
                  <GiotTrong x={giotDi(1).x} y={giotDi(1).y} />
                </>
              )}
              {songLan > 0.01 && <circle cx={BONG_PHAI.x - 60} cy={750} r={20 + 70 * muot(t, T41.chuaNhiem + 0.4, 1.4)} fill="none" stroke="#9bb2c9" strokeWidth={5} opacity={songLan * 0.8} />}
              {/* virus lăn tới rồi thu nhỏ thành dấu trên hạt đậu trái (người nhiễm) */}
              {virusHien > 0.01 && <Virus x={vx} y={vy} r={vr} goc={lan * 420 + 60 * veTrai} op={virusHien} t={t} />}
              <NhanThe x={1060} y={430} chu={CHU_B.b_mauDichCoThe} op={hienAn(t, NHAN_B4.mauDich.tu, NHAN_B4.mauDich.den)} />
            </>
          )}

          {/* ===== c4-2, c4-3: bốn biển ở ngã tư ===== */}
          {ok(2100, 4000) && (
            <>
              <BienGo x={BIEN_X[0]} t={t} tu={T42.mot}>
                <IconMeCon t={t} tGiot={T42.me} />
              </BienGo>
              <BienGo x={BIEN_X[1]} t={t} tu={T42.hai}>
                <IconTinhDuc t={t} tu={T42.khongAnToan - 0.1} />
              </BienGo>
              <BienGo x={BIEN_X[2]} t={t} tu={T43.ba}>
                <IconKimTiem t={t} tu={T43.kim - 0.1} />
              </BienGo>
              <BienGo x={BIEN_X[3]} t={t} tu={T43.bon}>
                <IconDungCu t={t} tu={[T43.dao - 0.1, T43.banChai - 0.1, T43.xam - 0.1, T43.khuyen - 0.1]} tChom={T43.dao + 0.5} />
              </BienGo>
              <NhanThe x={BIEN_X[0] + 40} y={300} chu={CHU_B.b_meSangCon} op={hienAn(t, NHAN_B4.meSangCon.tu, NHAN_B4.meSangCon.den)} />
              <NhanThe x={BIEN_X[1]} y={300} chu={CHU_B.b_tinhDuc} op={hienAn(t, NHAN_B4.tinhDuc.tu, NHAN_B4.tinhDuc.den)} co={34} />
              <NhanThe x={BIEN_X[2]} y={300} chu={CHU_B.b_kimTiem} op={hienAn(t, NHAN_B4.kimTiem.tu, NHAN_B4.kimTiem.den)} />
              <NhanThe x={BIEN_X[3]} y={300} chu={CHU_B.b_dungCuMau} op={hienAn(t, NHAN_B4.dungCuMau.tu, NHAN_B4.dungCuMau.den)} />
            </>
          )}

          {/* ===== c4-4: con đường xanh, sáu biển "không lây" ===== */}
          {ok(3800, 6700) && (
            <>
              {KIEU_LAY.map((k, i) => (
                <BienKhongLay key={k} x={ICON_X[i]} kieu={k} t={t} tu={T_ICON[i]} />
              ))}
              {vachHien > 0.01 && (
                <g opacity={vachHien}>
                  <path d={`M ${VACH_X} 905 V 1065`} stroke={N} strokeWidth={10} strokeLinecap="round" />
                  <path d={`M ${VACH_X} 905 V 1065`} stroke="#2e9e6b" strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" />
                </g>
              )}
              {vrRoad > 1 && t >= T44.khongLay && <Virus x={vxRoad} y={DUONG_XANH.y} r={vrRoad} goc={(vxRoad - DUONG_XANH.x0) * 0.35} t={t} />}
              <NhanThe x={4150} y={430} chu={CHU_B.b_khongLay} op={hienAn(t, NHAN_B4.khongLay.tu, NHAN_B4.khongLay.den)} co={44} />
            </>
          )}

          {/* ===== c4-5, c4-6: bếp nhà, bàn ăn chung, trạm xét nghiệm và vắc-xin ===== */}
          {ok(BEP.x0 - 200, BEP.x1 + 200) && (
            <>
              <CanBep t={t} den={den} />
              {mienDich > 0.01 && <ellipse cx={BAN_AN.x} cy={720} rx={560} ry={340} fill="url(#tg-warm)" opacity={0.55 * mienDich} />}
              {NGUOI_BEP.map((p) => {
                let dx = 0;
                let rot = 0;
                if (p.ten === 'be') dx = 70 * omCon;
                if (p.ten === 'ong') rot = 3.5 * batTay;
                if (p.ten === 'ba') rot = -3.5 * batTay;
                return (
                  <g key={p.ten} transform={`translate(${p.x + dx} ${MAT_DAT - 24}) rotate(${rot})`}>
                    <NguoiHatDau kieu={p.ten === 'ba' || p.ten === 'me' ? 'tron' : 'manh'} mau={p.mau} co={p.co} tho={t + p.x * 0.01} />
                  </g>
                );
              })}
              <BanAnGiaDinh t={t} hoi={hoi} />
              <DuaChuyen t={t} tu={T45.anCom} tuDen={T45.omCon} x0={BAN_AN.x - 60} x1={BAN_AN.x - 140} y={BAN_AN.y - 20} />
              <DauTichXanh x={BAN_AN.x - 250} y={600} t={t} tu={T45.anCom + 0.4} />
              <DauTichXanh x={BAN_AN.x} y={600} t={t} tu={T45.omCon + 0.4} />
              <DauTichXanh x={BAN_AN.x + 250} y={600} t={t} tu={T45.batTay + 0.4} />
              <NhanThe x={BAN_AN.x} y={500} chu={CHU_B.b_hinhMinhHoa} op={hienAn(t, NHAN_B4.hinhMinhHoa.tu, NHAN_B4.hinhMinhHoa.den)} co={34} />
              <TramNho x={TRAM_XN.x} t={t} tuPhieu={T46.xetNghiem} tuLo={T46.vacxin} />
              <NhanThe x={TRAM_XN.x} y={560} chu={CHU_B.b_xetNghiem} op={hienAn(t, NHAN_B4.xetNghiem.tu, NHAN_B4.xetNghiem.den)} />
              <NhanThe x={TRAM_XN.x} y={560} chu={CHU_B.b_vacxin} op={hienAn(t, NHAN_B4.vacxin.tu, NHAN_B4.vacxin.den)} />
            </>
          )}

          {/* ===== c4-7: hiên nhà và ô cửa sổ sáng đèn ===== */}
          {ok(CUA_RA.x - 100, 10600) && (
            <>
              <HienNha t={t} sang={sang} xoa={xuyenXoa} />
              {popBe > 0.01 && (
                <g transform={`translate(9020 ${MAT_DAT - 22}) scale(${Math.min(1.08, popBe)})`} opacity={Math.min(1, popBe * 3)}>
                  <HatDauBe x={0} y={0} s={1.1} t={t} />
                </g>
              )}
              <NhanThe x={O_CUA.x + 520} y={330} chu={CHU_B.b_khongLoi} op={hienAn(t, NHAN_B4.khongLoi.tu, NHAN_B4.khongLoi.den)} co={40} />
            </>
          )}
        </Layer>
        {/* cuối chương: phủ phẳng màu ánh sáng ấm, khớp phòng xét nghiệm ở đầu Chương 5 */}
        {phuSang > 0.001 && <rect width={1920} height={1080} fill={MAU_AN_SANG} opacity={phuSang} />}
      </svg>
    </AbsoluteFill>
  );
};
