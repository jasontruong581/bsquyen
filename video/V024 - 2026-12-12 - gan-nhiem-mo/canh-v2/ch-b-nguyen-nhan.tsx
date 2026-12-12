/* Chương 4 "Nguyên nhân và yếu tố nguy cơ" (c4-1…c4-8) trên QUẢNG TRƯỜNG PHỐ GAN BUỔI SÁNG, MỘT cú máy liền không cắt:
   lá gan mực lớn giữa trời, nhiều sợi chỉ mảnh cùng nối vào (không sợi nào đậm hơn) → bốn biển gỗ (đồng hồ kim, giọt đường, ống mỡ máu, đồng hồ huyết áp) → thu về một khung gỗ "Hội chứng chuyển hoá", sợi chỉ đậm hơn một nấc →
   toà nhà tiêu chí năm ô đèn sáng lần lượt, thẻ BMI → chuỗi xoắn "Gen" → hàng hạt đậu đủ cỡ, nhiều hạt cùng ấm lên (không đánh dấu riêng ai) → thang trượt ba nấc (MASLD, MetALD, bệnh gan do rượu), cuối cảnh hai vòng giao nhau →
   ngôi nhà ở nhỏ cuối phố, chữ viết tay "Không phải lỗi của ai", máy quay lùi, dừng tới hết lời rồi đẩy xuyên ô cửa vuông (cầu nối 4→5, phẳng #fff3d9).
   Mọi hành động rơi đúng chữ khoá (ch-b-hang.ts). Không đổ lỗi, không hình cơ thể, không chai ly, không virus, không đỏ báo động. Phụ đề, ruy băng, dấu thương hiệu do khung ghép và ch-b.tsx vẽ. */
import {AbsoluteFill} from 'remotion';
import {Layer, THI_SAI, TheGioiDefs, inView, toScreen} from '../../src/dai/the-gioi';
import {LaGanMo} from './vat-mo';
import {CHU_B} from './chu-b';
import {
  BIEN_X, CANH_B4, FPS, GAN_LON, GAN_NHO, HANG_HAT, HOME_QT, KHUNG_CH4, KHUNG_HC, MAT_DAT, MOC_SOI, NGUON_B4, NHAN_B4, O_KHUNG, O_DEN, O_DEN_X, O_DEN_Y, T41, T42, T43, T44, T45, T46, T47, THANG, TOA, T_DEN, T_XUYEN, XOAN, MAU_AN_SANG,
} from './ch-b-hang';
import {mayQuangTruong} from './ch-b-may-quay';
import {bacThang, hienAn, lerp, muot} from './ch-b-toan';
import {DongNguon, NhanChu} from './ch-b-vat';
import {
  BienGo, ChuoiXoan, HAT_HANG, HatDauDi, HatMoc, HaiVongGiao, KhungHoiChung, MatBienDuong, MatBienHuyetAp, MatBienMo, MatBienThua, MatDatQT, NenQuangTruong, NhaO, NhanThe, PhoNenQT, SoiYeuTo, ThangTruot, ToaTieuChi,
} from './ch-b-vat4';

const T_CH4 = KHUNG_CH4 / FPS;
const BIEN_TU = [T42.thua - 0.3, T42.kham - 0.3, T42.mo - 0.3, T42.huyetAp - 0.3];
const THU_TU_AM = [2, 5, 0, 3, 6]; // hạt nào ấm lên (cả nhỏ nhắn lẫn lớn); hạt 1 và 4 vẫn trung tính, không đánh dấu riêng ai

export const NguyenNhan = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = mayQuangTruong(t);
  const ok = (x0: number, x1: number, m = 240) => inView({x0, y0: -300, x1, y1: 1300}, cam, THI_SAI.chinh, HOME_QT, m);
  const man = (x: number, y: number) => toScreen({x, y}, cam, THI_SAI.chinh, HOME_QT);
  const {D43, D44, D45, D46, D48} = CANH_B4;

  /* ---------- lá gan cố định trên màn hình: lớn giữa trời (c4-1), thu nhỏ lên đỉnh, ẩn khi hàng hạt đậu có gan riêng (c4-6) ---------- */
  const co = muot(t, T41.thuPham - 0.2, 1.0);
  const ganX = GAN_LON.x;
  const ganY = lerp(GAN_LON.y, GAN_NHO.y, co);
  const ganW = lerp(GAN_LON.w, GAN_NHO.w, co);
  const ganOp = muot(t, T_CH4 + 0.15, 0.5) * (1 - muot(t, D46.tu - 0.2, 0.5));
  const ganDay = ganY + 0.27 * ganW; // đáy lá gan, nơi sợi chỉ bám vào

  /* ---------- c4-1: bảy sợi chỉ mảnh, mọi sợi đều như nhau ---------- */
  const soiC1 = (i: number) => muot(t, T41.yeuTo - 0.1 + i * 0.22, 0.7) * (1 - muot(t, T42.thua - 0.35 + (i % 3) * 0.08, 0.45));
  /* ---------- c4-2, c4-3: bốn biển, thu về khung hội chứng ---------- */
  const gop = muot(t, T43.cungNhau - 0.2, 1.4);
  const khungHien = muot(t, T43.cungNhau + 0.3, 0.8) * (1 - muot(t, D43.den + 0.1, 0.6));
  const soiKhung = muot(t, T43.hoiChung - 0.2, 0.9) * (1 - muot(t, D43.den + 0.1, 0.6));
  const bienOp = (1 - muot(t, D43.den + 0.1, 0.6));

  /* ---------- c4-4: năm ô đèn lần lượt sáng ---------- */
  const sang = T_DEN.map((tu) => muot(t, tu - 0.1, 0.7));
  const nhomDen = muot(t, T44.chanDoan - 0.4, 0.6) * (1 - muot(t, D44.den + 0.1, 0.5));

  /* ---------- c4-5: chuỗi xoắn, một đoạn sáng ---------- */
  const xoanHien = muot(t, D45.tu - 0.5, 0.7);
  const xoanSang = muot(t, T45.soGen - 0.1, 1.0);

  /* ---------- c4-6: hàng hạt đậu ---------- */
  const hatHien = muot(t, D46.tu - 0.1, 0.5) * (1 - muot(t, D46.den + 0.2, 0.6));
  const dichHat = HANG_HAT.v * (t - D46.tu);

  /* ---------- c4-7: thang trượt ba nấc, hai vòng giao nhau ---------- */
  const thangHien = muot(t, T47.ruou - 0.1, 0.6) * (1 - muot(t, T47.caHai - 0.7, 0.6));
  const p = bacThang(t, [
    [T47.ruou + 0.5, 0.17],
    [T47.khongPhai, 0.28],
    [T47.gan - 0.2, 0.17],
    [T47.metald - 0.2, 0.17],
    [T47.metald + 0.5, 0.5],
    [T47.benhGan - 0.2, 0.5],
    [T47.benhGan + 0.8, 0.84],
  ]);
  const vongHien = muot(t, T47.caHai - 0.7, 0.7) * (1 - muot(t, D48.tu - 0.3, 0.8));
  const vongTruot = muot(t, T47.caHai - 0.4, 1.4);

  /* ---------- c4-8: ngôi nhà ở, ô cửa sáng, xuyên cửa ---------- */
  const sangCua = muot(t, D48.tu, 2.8);
  const xuyenXoa = muot(t, T_XUYEN.tu + 0.3, (T_XUYEN.den - T_XUYEN.tu) * 0.6);
  const phuSang = muot(t, T_XUYEN.den - 0.45, 0.45);

  const dTheoNhan = (k: {tu: number; den: number}) => hienAn(t, k.tu, k.den, 0.3);

  return (
    <AbsoluteFill style={{background: '#cfe6f2'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <NenQuangTruong cam={cam} />
        <Layer cam={cam} f={THI_SAI.giua} home={HOME_QT}>
          {[900, 1330, 1760, 2190, 2620, 3050, 3480, 3910, 4340, 4770, 5200, 5630, 6060, 6490, 6920, 7350, 7780, 8210, 8640, 9070, 9500].filter((x) => inView({x0: x - 200, y0: 300, x1: x + 200, y1: 900}, cam, THI_SAI.giua, HOME_QT, 100)).map((x) => (
            <PhoNenQT key={x} t={t} xs={[x]} />
          ))}
        </Layer>

        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_QT}>
          <MatDatQT x0={800} x1={10400} />

          {/* ===== c4-1…c4-3: móc đầu sợi, bốn biển, khung hội chứng ===== */}
          {ok(1000, 3200) && (
            <>
              {MOC_SOI.map((m, i) => (
                <HatMoc key={i} x={m.x} y={m.y} op={soiC1(i) > 0.05 ? Math.min(1, soiC1(i) * 2) : 0} />
              ))}
              <KhungHoiChung x={KHUNG_HC.x} y={KHUNG_HC.y} w={KHUNG_HC.w} h={KHUNG_HC.h} hien={khungHien} />
              {BIEN_X.map((bx, i) => (
                <g key={bx} opacity={bienOp}>
                  <BienGo x={bx} t={t} tu={BIEN_TU[i]} gop={gop} gx={KHUNG_HC.x + O_KHUNG[i][0]} gy={KHUNG_HC.y + O_KHUNG[i][1]}>
                    {i === 0 && <MatBienThua t={t - T42.thua} />}
                    {i === 1 && <MatBienDuong t={t - T42.kham} />}
                    {i === 2 && <MatBienMo t={t - T42.mo} />}
                    {i === 3 && <MatBienHuyetAp t={t - T42.huyetAp} />}
                  </BienGo>
                </g>
              ))}
            </>
          )}

          {/* ===== c4-4: toà nhà tiêu chí năm ô đèn ===== */}
          {ok(TOA.x - 700, TOA.x + 700) && nhomDen > 0.01 && (
            <g opacity={nhomDen}>
              <ToaTieuChi sang={sang} t={t} />
              <NhanThe x={3560} y={520} chu={CHU_B.b_bmi} op={dTheoNhan(NHAN_B4.bmi)} co={36} />
            </g>
          )}

          {/* ===== c4-5: chuỗi xoắn ===== */}
          {ok(XOAN.x - 300, XOAN.x + 300) && <ChuoiXoan x={XOAN.x} y={XOAN.y} sang={xoanSang} t={t} hien={xoanHien} />}

          {/* ===== c4-6: hàng hạt đậu đi qua phố ===== */}
          {hatHien > 0.01 && (
            <g opacity={hatHien}>
              {HAT_HANG.map((_, i) => {
                const x = HANG_HAT.x0 + i * HANG_HAT.khoang + dichHat;
                if (!ok(x - 200, x + 200, 100)) return null;
                const ord = THU_TU_AM.indexOf(i);
                const am = ord < 0 ? 0 : muot(t, lerp(T46.khongChi + 0.3, T46.binhThuong - 0.1, ord / (THU_TU_AM.length - 1)), 0.9);
                return <HatDauDi key={i} x={x} y={MAT_DAT - 8} i={i} am={am} t={t} />;
              })}
            </g>
          )}

          {/* ===== c4-7: thang trượt, hai vòng giao nhau ===== */}
          {ok(THANG.x - 700, THANG.x + 700) && (
            <>
              <ThangTruot x={THANG.x} y={THANG.y} w={THANG.w} p={p} hien={thangHien} t={t} />
              <HaiVongGiao x={THANG.x} y={THANG.y - 10} r={175} p={vongTruot} hien={vongHien} />
              <NhanThe x={THANG.x - THANG.w / 3} y={THANG.y + 124} chu={CHU_B.b_masld} op={dTheoNhan(NHAN_B4.masld)} co={38} />
              <NhanThe x={THANG.x} y={THANG.y + 124} chu={CHU_B.b_metald} op={dTheoNhan(NHAN_B4.metald)} co={38} />
              <NhanThe x={THANG.x + THANG.w / 3} y={THANG.y + 124} chu={CHU_B.b_benhGanDoRuou} op={dTheoNhan(NHAN_B4.benhGanDoRuou)} co={34} />
              <NhanThe x={THANG.x - 330} y={THANG.y - 250} chu={CHU_B.b_masld} op={dTheoNhan(NHAN_B4.giaoMasld)} co={38} />
              <NhanThe x={THANG.x + 330} y={THANG.y - 250} chu={CHU_B.b_benhGanDoRuou} op={dTheoNhan(NHAN_B4.giaoBenhGan)} co={34} />
            </>
          )}

          {/* ===== c4-8: ngôi nhà ở cuối phố ===== */}
          {ok(8500, 9800) && <NhaO t={t} sang={sangCua} xoa={xuyenXoa} />}
          <NhanChu t={t} x={9100} y={270} text={CHU_B.b_khongLoi} tu={NHAN_B4.khongLoi.tu} den={NHAN_B4.khongLoi.den} size={78} seed={11} gach={false} />
        </Layer>

        {/* ===== lớp màn hình: lá gan và sợi chỉ nối từ lá gan tới các vật trong thế giới ===== */}
        <g>
          {MOC_SOI.map((m, i) => {
            const q = man(m.x, m.y - (m.y === 440 ? 14 : 0));
            return <SoiYeuTo key={i} x1={ganX + Math.max(-110, Math.min(110, (q.x - 960) * 0.12))} y1={ganDay - 6} x2={q.x} y2={q.y} hien={soiC1(i)} t={t} seed={i} op={ganOp} />;
          })}
          {soiKhung > 0.01 && (() => {
            const q = man(KHUNG_HC.x, KHUNG_HC.y - KHUNG_HC.h / 2);
            return <SoiYeuTo x1={ganX} y1={ganDay - 6} x2={q.x} y2={q.y} hien={soiKhung} dam={1} t={t} seed={3} op={ganOp} chung={0.02} />;
          })()}
          {T_DEN.map((_, i) => {
            const q = man(O_DEN_X[i], O_DEN_Y - O_DEN.h / 2 - 14);
            return <SoiYeuTo key={i} x1={ganX + (i - 2) * 30} y1={ganDay - 6} x2={q.x} y2={q.y} hien={sang[i] * nhomDen * (1 - dTheoNhan(NHAN_B4.bmi))} dam={i === 0 ? 0.8 : 0.3} t={t} seed={i + 5} op={ganOp} chung={0.05} />;
          })}
          {(() => {
            const q = man(XOAN.x, XOAN.y - 220 + 440 * 0.48);
            return <SoiYeuTo x1={ganX} y1={ganDay - 6} x2={q.x} y2={q.y} hien={xoanSang * xoanHien} dam={0.5} t={t} seed={9} op={ganOp} chung={0.02} />;
          })()}
          <g opacity={ganOp}>
            <LaGanMo x={ganX} y={ganY} w={ganW} t={t} mo={0.6} />
          </g>
          {(() => {
            const dem = dTheoNhan(NHAN_B4.hoiChung);
            const q = man(KHUNG_HC.x, KHUNG_HC.y - KHUNG_HC.h / 2);
            return dem > 0.01 ? <NhanThe x={q.x + 330} y={q.y - 54} chu={CHU_B.b_hoiChung} op={dem} co={36} /> : null;
          })()}
          {/* bốn nhãn yếu tố ở c4-2: đặt trên đầu từng biển theo màn hình */}
          {[NHAN_B4.thua, NHAN_B4.kham, NHAN_B4.mo, NHAN_B4.huyetAp].map((k, i) => {
            const q = man(BIEN_X[i], 880 - 330 - 125 - 40);
            const txt = [CHU_B.b_thuaCan, CHU_B.b_khangInsulin, CHU_B.b_moMau, CHU_B.b_huyetApCao][i];
            return <NhanThe key={i} x={q.x} y={q.y} chu={txt} op={dTheoNhan(k)} co={i === 1 ? 30 : 34} />;
          })}
          {/* "Hình minh họa" cho hàng hạt đậu */}
          <NhanThe x={960} y={330} chu={CHU_B.b_hinhMinhHoa} op={dTheoNhan(NHAN_B4.hinhMinhHoa)} co={32} />
        </g>
        {/* phủ sáng phẳng khi đẩy xuyên ô cửa (cầu nối 4→5) */}
        <rect width={1920} height={1080} fill={MAU_AN_SANG} opacity={phuSang} />
      </svg>
      <DongNguon t={t} tu={NGUON_B4.tu} den={NGUON_B4.den} chu={CHU_B.b_nguonChauAu} />
    </AbsoluteFill>
  );
};
