/* Chương 2 "Lịch sử" (c2-1…c2-7) trên bàn giấy, MỘT cú máy liền không cắt:
   tờ giấy Phố gan ở giữa bàn (nối từ Chương 1) → lịch 1965, nhà khoa học nét mực, bản đồ nước Úc và ống máu hổ phách → nét mực nối nhãn "Kháng nguyên Úc" sang hình virus vẽ mực → virus tô màu, vỏ ngoài sáng viền, ba lá cờ HBsAg,
   ống xét nghiệm → lịch 1976 và huy chương → ống huyết tương, phễu lọc, lọ vắc-xin → hai tờ 1981 (huyết tương) và 1986 (bình ủ nấm men) → dải giấy cuộn tới lọ vắc-xin đầu tiên.
   Mọi hành động rơi đúng chữ khoá (ch-b-hang.ts). Không người bản địa, không chân dung, không ảnh thật; virus không mắt (vat-gan.tsx). Phụ đề, ruy băng, dấu thương hiệu do khung ghép và ch-b.tsx vẽ. */
import {AbsoluteFill} from 'remotion';
import {Layer, THI_SAI, inView} from '../../src/dai/the-gioi';
import type {Bez} from '../../src/dai/the-gioi/the-gioi-math';
import {BanGiayDefsTong, BanGiayNen, ChuVietTay, DoDe, MAU_GIAY, NetMuc, TaiAnhTruoc, TienCanhBan, ToGiay, taoDo} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-ban-giay';
import {HuyChuong, MuiTen} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-b-ve-giay';
import vanGiay from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ban-giay-van-giay.png';
import {CHU_B} from './chu-b';
import {
  BINH_NAM, DAI, FPS, HOME_BAN, HUY_CHUONG, KHUNG_CH2, LICH_1965, LICH_1976, LICH_1981, LICH_1986, LO_HT, LO_VX, MOC_DAI, NHAN_B2, NHA_KHOA_HOC, ONG_HT, ONG_MAU_UC, ONG_XN, PHEU, T21, T22, T23, T24, T25, T26, T27, TO_1981, TO_1986, TO_PHO_GAN, TO_UC, VIRUS_MUC, giayCuaCanh,
} from './ch-b-hang';
import {mayLichSu} from './ch-b-may-quay';
import {dung, hienAn, lerp, muot, nay, smooth, tien} from './ch-b-toan';
import {BanDoUc, BinhNam, CoVang, GiotTim, LichNam, LoThuyTinh, MAU_AM_PHACH, MAU_GAN, MAU_HUYET_TUONG, MUC, NhaKhoaHoc, NhanChu, OngNghiem, PheuLoc, ToPhoGan, VirusMuc, VongVo} from './ch-b-vat';

/** Đồ trang trí của bàn ở phần xa (đường đi của máy quay dài hơn bàn của V022): bổ sung từ x = 8800 */
const DO_XA_THEM = taoDo(31, 8800, 560, 9, -150, 1500);
const DO_GIUA_THEM = taoDo(47, 8800, 640, 9, -150, 1600);

const DUNG_NHA = (u: number) => dung(u);

/** Nét cong từ nhãn "Kháng nguyên Úc" sang hình virus vẽ mực (mũi tên mực) */
const NOI_UC_VIRUS: Bez = [
  {x: 4640, y: 440},
  {x: 4800, y: 330},
  {x: 4910, y: 470},
  {x: 5030, y: 520},
];
/** Từ ống máu tới vòng đánh dấu trên bản đồ */
const ONG_TOI_BANDO: Bez = [
  {x: 4150, y: 610},
  {x: 4040, y: 500},
  {x: 3890, y: 470},
  {x: 3780, y: 480},
];

export const LichSu = ({frame}: {frame: number}) => {
  const t = frame / FPS;
  const cam = mayLichSu(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 200) => inView({x0, y0, x1, y1}, cam, 1, HOME_BAN, m);
  const C22 = giayCuaCanh('c2-2');
  const C24 = giayCuaCanh('c2-4');

  /* ---------- trạm A (c2-1) ---------- */
  const lich65 = {hien: muot(t, T21.nam - 0.35, 0.35), p: tien(t, T21.nam, 0.8), bay: muot(t, T21.blumberg + 0.35, 0.7)};
  const popNhaKH = nay(t - (T21.nhaNC - 0.3), 7, 10);
  const theTen = tien(t, T21.blumberg, 1.1);
  const toUc = muot(t, T21.mau - 0.7, 0.5);
  const veBanDo = tien(t, T21.banDia - 0.3, 2.0);
  const popOngMau = nay(t - T21.mau, 8, 11);

  /* ---------- trạm B (c2-2, c2-3) ---------- */
  const veVirus = tien(t, T22.nhanRa, 1.9);
  const toMau = muot(t, T22.tacNhan + 0.2, 1.2);
  const soCo = t >= T23.hbsag + 0.5 ? 3 : t >= T23.hbsag + 0.25 ? 2 : t >= T23.hbsag ? 1 : 0;
  const vongVo = hienAn(t, T23.lopVo - 0.1, T23.hbsag + 0.5, 0.4);
  const popOngXN = nay(t - T23.xetNghiem, 7, 10);

  /* ---------- trạm C (c2-4) ---------- */
  const lich76 = {hien: muot(t, T24.n1976 - 0.35, 0.3), p: tien(t, T24.n1976, 0.8), bay: muot(t, T24.nobel - 0.2, 0.7)};
  const lanHuy = dung(tien(t, T24.nobel - 0.55, 1.25));
  const huyX = lerp(HUY_CHUONG.x + 820, HUY_CHUONG.x, lanHuy);
  const huyGoc = -((huyX - HUY_CHUONG.x) / 128) * 57.3;
  const sangHuy = muot(t, T24.nobel + 0.1, 0.9);

  /* ---------- trạm D (c2-5) ---------- */
  const hienD = muot(t, T25.ong - 0.4, 0.5);
  const rot = muot(t, T25.tinhChe - 0.3, 0.7);
  const ongPos = {x: lerp(ONG_HT.x, 7928, rot), y: lerp(ONG_HT.y, 528, rot)};
  const mucOng = lerp(0.8, 0.22, tien(t, T25.tinhChe + 0.3, 1.9));
  const gocOng = 62 * rot;
  const chayLoc = muot(t, T25.tinhChe + 0.4, 0.5);
  const tNuoc0 = T25.tinhChe + 0.35;
  const mucLo = tien(t, T25.tinhChe + 0.9, 2.2) * 0.5;
  const napLo = muot(t, T25.moDuong - 0.35, 0.45);
  const sangLo = muot(t, T25.moDuong, 0.6);
  const popLo = nay(t - (T25.ong - 0.3), 7, 10);

  /* ---------- trạm E (c2-6) ---------- */
  const to81 = muot(t, T26.vacxin - 0.1, 0.5);
  const to86 = muot(t, T26.tu - 0.05, 0.5);
  const lich81 = {hien: muot(t, T26.n1981 - 0.35, 0.3), p: tien(t, T26.n1981, 0.8), bay: muot(t, T26.n1986 - 0.25, 0.7)};
  const lich86 = {hien: muot(t, T26.n1986 - 0.35, 0.3), p: tien(t, T26.n1986, 0.8), bay: muot(t, T26.nam + 1.5, 0.7)};
  const popLoHT = nay(t - (T26.huyetTuong - 0.25), 7, 10);

  /* ---------- trạm F (c2-7): dải giấy cuộn ---------- */
  const veDai = smooth(tien(t, T27.tu - 0.2, 1.9));
  const xDai = lerp(DAI.x0, DAI.x1, veDai);
  const popMoc = (i: number) => nay(t - (T27.tu - 0.2 + (1.9 * (MOC_DAI[i] - 60 - DAI.x0)) / (DAI.x1 - DAI.x0)), 7, 10);
  const popDich = nay(t - (T27.dauTien - 0.3), 6, 9);
  const sangDich = muot(t, T27.dauTien, 0.8);

  return (
    <AbsoluteFill style={{background: '#e3cfa6'}}>
      <TaiAnhTruoc src={[vanGiay]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanGiayNen cam={cam} />
        <Layer cam={cam} f={THI_SAI.xa} home={HOME_BAN}>
          {DO_XA_THEM.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.xa, HOME_BAN, 100)).map((d, i) => (
            <DoDe key={i} d={d} muc={false} />
          ))}
        </Layer>
        <Layer cam={cam} f={THI_SAI.giua} home={HOME_BAN}>
          {DO_GIUA_THEM.filter((d) => inView({x0: d.x - 300, y0: d.y - 200, x1: d.x + 300, y1: d.y + 200}, cam, THI_SAI.giua, HOME_BAN, 100)).map((d, i) => (
            <DoDe key={i} d={d} muc />
          ))}
        </Layer>

        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_BAN}>
          {/* ánh đèn bàn đổ lên từng trạm */}
          {ok(6000, 100, 7900, 1000) && <ellipse cx={HUY_CHUONG.x} cy={HUY_CHUONG.y} rx={520} ry={430} fill="url(#bg-den-ban)" opacity={0.8 * sangHuy + 0.18} />}
          {ok(4600, 100, 5800, 1000) && <ellipse cx={VIRUS_MUC.x} cy={VIRUS_MUC.y} rx={560} ry={460} fill="url(#bg-den-ban)" opacity={0.5} />}

          {/* tờ giấy Phố gan: điểm nối từ Chương 1 */}
          {ok(TO_PHO_GAN.x - 800, TO_PHO_GAN.y - 450, TO_PHO_GAN.x + 800, TO_PHO_GAN.y + 450) && <ToPhoGan x={TO_PHO_GAN.x} y={TO_PHO_GAN.y} w={TO_PHO_GAN.w} h={TO_PHO_GAN.h} t={t} />}

          {/* ===== c2-1: lịch 1965, nhà khoa học, bản đồ Úc, ống máu ===== */}
          {ok(LICH_1965.x - 300, LICH_1965.y - 300, LICH_1965.x + 700, LICH_1965.y + 300) && <LichNam x={LICH_1965.x} y={LICH_1965.y} nam={CHU_B.b_namPhatHien} {...lich65} />}
          {ok(NHA_KHOA_HOC.x - 260, NHA_KHOA_HOC.y - 520, NHA_KHOA_HOC.x + 260, NHA_KHOA_HOC.y + 60) && <NhaKhoaHoc x={NHA_KHOA_HOC.x} y={NHA_KHOA_HOC.y} s={0.9 + 0.1 * Math.min(1.08, popNhaKH)} pThe={theTen} text={CHU_B.b_blumberg} t={t} op={muot(t, T21.nhaNC - 0.4, 0.45)} />}
          {ok(TO_UC.x - 520, TO_UC.y - 420, ONG_MAU_UC.x + 200, TO_UC.y + 420) && (
            <>
              <g opacity={toUc}>
                <ToGiay x={TO_UC.x} y={TO_UC.y} w={TO_UC.w} h={TO_UC.h} goc={TO_UC.goc}>
                  <BanDoUc p={veBanDo} t={t} />
                </ToGiay>
              </g>
              <MuiTen b={ONG_TOI_BANDO} p={tien(t, T21.mau + 0.25, 1.0)} w={5} />
              <OngNghiem id="ong-uc" x={ONG_MAU_UC.x} y={ONG_MAU_UC.y} s={1.2 * (0.8 + 0.2 * Math.min(1.1, popOngMau))} nuoc={MAU_AM_PHACH} muc={0.72} op={Math.min(1, popOngMau * 3)} />
            </>
          )}
          <NhanChu t={t} x={4400} y={392} text={CHU_B.b_khangNguyenUc} tu={NHAN_B2.khangNguyenUc.tu} den={NHAN_B2.khangNguyenUc.den} size={62} seed={3} />

          {/* ===== c2-2: mực nối sang hình virus vẽ mực ===== */}
          <MuiTen b={NOI_UC_VIRUS} p={tien(t, C22.tu + 0.15, 1.8)} w={6} />

          {/* ===== c2-2, c2-3: virus vẽ mực → tô màu, vỏ ngoài, cờ HBsAg, ống xét nghiệm ===== */}
          {ok(VIRUS_MUC.x - 420, VIRUS_MUC.y - 420, VIRUS_MUC.x + 700, VIRUS_MUC.y + 520) && (
            <>
              <VirusMuc x={VIRUS_MUC.x} y={VIRUS_MUC.y} r={VIRUS_MUC.r} p={veVirus} to={toMau} soCo={soCo} t={t} />
              <VongVo x={VIRUS_MUC.x} y={VIRUS_MUC.y} r={VIRUS_MUC.r} a={vongVo} t={t} />
              {soCo > 0 && <circle cx={VIRUS_MUC.x} cy={VIRUS_MUC.y} r={260 * muot(t, T23.hbsag, 0.5)} fill="url(#bg-den)" opacity={0.5 * (1 - muot(t, T23.hbsag + 0.2, 0.9))} />}
              <OngNghiem id="ong-xn" x={ONG_XN.x} y={ONG_XN.y} s={1.15 * (0.8 + 0.2 * Math.min(1.1, popOngXN))} goc={-10} nuoc={MAU_HUYET_TUONG} muc={0.62} co t={t} op={Math.min(1, popOngXN * 3)} />
            </>
          )}
          <NhanChu t={t} x={5300} y={262} text={CHU_B.b_hbsag} tu={NHAN_B2.hbsag.tu} den={NHAN_B2.hbsag.den} size={48} anchor="end" seed={5} />

          {/* ===== c2-4: lịch 1976 và huy chương ===== */}
          {ok(LICH_1976.x - 300, LICH_1976.y - 300, HUY_CHUONG.x + 1000, LICH_1976.y + 300) && (
            <>
              <LichNam x={LICH_1976.x} y={LICH_1976.y} nam={CHU_B.b_namNobel} {...lich76} />
              <g transform={`translate(${huyX.toFixed(1)} ${HUY_CHUONG.y + 20}) rotate(${huyGoc.toFixed(2)}) scale(0.85)`} opacity={muot(t, T24.nobel - 0.6, 0.2)}>
                <HuyChuong t={t} p={1} />
              </g>
            </>
          )}
          <NhanChu t={t} x={HUY_CHUONG.x + 190} y={470} text={CHU_B.b_nobel} tu={NHAN_B2.nobel.tu} den={NHAN_B2.nobel.den} size={54} anchor="start" seed={4} />
          {C24.den > 0 && null}

          {/* ===== c2-5: ống huyết tương, phễu lọc, lọ vắc-xin ===== */}
          {ok(ONG_HT.x - 500, 200, LO_VX.x + 500, 1200) && (
            <g opacity={hienD}>
              <PheuLoc x={PHEU.x} y={PHEU.y} chay={chayLoc} />
              {/* giọt đục chảy từ miệng ống xuống phễu, giọt trong chảy từ cuống phễu xuống lọ */}
              {Array.from({length: 10}, (_, i) => {
                const a = tNuoc0 + i * 0.17;
                const u = (t - a) / 0.42;
                if (u <= 0 || u >= 1) return null;
                return <circle key={`d${i}`} cx={lerp(8152, 8196, u)} cy={lerp(430, 540, u * u)} r={9} fill="#d7bf78" stroke={MUC} strokeWidth={2.4} opacity={Math.min(1, u * 5) * (1 - u * 0.4)} />;
              })}
              {Array.from({length: 10}, (_, i) => {
                const a = T25.tinhChe + 0.95 + i * 0.19;
                const u = (t - a) / 0.5;
                if (u <= 0 || u >= 1) return null;
                return <circle key={`g${i}`} cx={PHEU.x + 2} cy={lerp(PHEU.y + 160, LO_VX.y - 200, u * u)} r={8} fill="#dff0f3" stroke={MUC} strokeWidth={2.4} opacity={Math.min(1, u * 5)} />;
              })}
              {/* cờ nhỏ rơi vào lọ lần lượt (huyết tương → kháng nguyên) */}
              {Array.from({length: 5}, (_, i) => {
                const a = T25.huyetTuong + i * 0.27;
                const u = tien(t, a, 0.7);
                if (u <= 0) return null;
                const gx = LO_VX.x - 32 + i * 16;
                const gy = lerp(PHEU.y + 150, LO_VX.y - 12 - (i % 2) * 6, u * u);
                return <CoVang key={i} x={gx} y={gy} cao={42} t={t + i} />;
              })}
              <LoThuyTinh id="lo-vx" x={LO_VX.x} y={LO_VX.y} s={0.95} muc={mucLo} nuoc="#dff0f3" nap={napLo} sang={sangLo} op={Math.min(1, popLo * 3)} nhan={<CoVang x={0} y={30} cao={52} t={t} />} />
              <OngNghiem id="ong-ht" x={ongPos.x} y={ongPos.y} s={1.25} goc={gocOng} nuoc={MAU_HUYET_TUONG} muc={mucOng} op={1} />
            </g>
          )}
          <NhanChu t={t} x={PHEU.x} y={330} text={CHU_B.b_tinhChe} tu={NHAN_B2.tinhChe.tu} den={NHAN_B2.tinhChe.den} size={52} seed={6} />

          {/* ===== c2-6: tờ 1981 (huyết tương), tờ 1986 (bình ủ nấm men) ===== */}
          {ok(TO_1981.x - 500, 100, TO_1981.x + 500, 1100) && (
            <g opacity={to81}>
              <ToGiay x={TO_1981.x} y={TO_1981.y} w={TO_1981.w} h={TO_1981.h} goc={TO_1981.goc} />
              <LoThuyTinh id="lo-ht" x={LO_HT.x} y={LO_HT.y} muc={0.62} nuoc="#f0e2a6" op={Math.min(1, popLoHT * 3)} s={0.9 + 0.1 * Math.min(1.1, popLoHT)} nhan={<GiotTim x={0} y={14} r={20} />} />
              <LichNam x={LICH_1981.x} y={LICH_1981.y} nam={CHU_B.b_namHuyetTuong} {...lich81} />
            </g>
          )}
          <NhanChu t={t} x={LO_HT.x + 50} y={560} text={CHU_B.b_huyetTuong} tu={NHAN_B2.huyetTuong.tu} den={NHAN_B2.huyetTuong.den} size={58} seed={8} />
          {ok(TO_1986.x - 500, 100, TO_1986.x + 500, 1100) && (
            <g opacity={to86}>
              <ToGiay x={TO_1986.x} y={TO_1986.y} w={TO_1986.w} h={TO_1986.h} goc={TO_1986.goc} />
              <BinhNam x={BINH_NAM.x} y={BINH_NAM.y} t={t} tBot={T26.taiToHop} tMen={T26.nam} s={0.95} />
              <LichNam x={LICH_1986.x} y={LICH_1986.y} nam={CHU_B.b_namTaiToHop} {...lich86} />
            </g>
          )}
          <NhanChu t={t} x={BINH_NAM.x} y={500} text={CHU_B.b_namMen} tu={NHAN_B2.namMen.tu} den={NHAN_B2.namMen.den} size={58} seed={9} />

          {/* ===== c2-7: dải giấy cuộn tới lọ vắc-xin đầu tiên ===== */}
          {ok(DAI.x0 - 300, 200, DAI.x1 + 500, 900) && (
            <g>
              {veDai > 0.002 && (
                <g>
                  <rect x={DAI.x0 + 6} y={DAI.y - DAI.h / 2 + 14} width={xDai - DAI.x0} height={DAI.h} fill={MUC} opacity={0.17} />
                  <rect x={DAI.x0} y={DAI.y - DAI.h / 2} width={xDai - DAI.x0} height={DAI.h} fill={MAU_GIAY.giay} stroke={MUC} strokeWidth={4} />
                  <rect x={DAI.x0} y={DAI.y - DAI.h / 2} width={xDai - DAI.x0} height={DAI.h} fill="url(#giay-van)" />
                  <path d={`M ${DAI.x0 + 40} ${DAI.y + 118} H ${Math.max(DAI.x0 + 40, xDai - 30)}`} stroke={MUC} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
                  {/* cuộn giấy ở đầu dải */}
                  {veDai < 0.995 && (
                    <g transform={`translate(${xDai} ${DAI.y})`}>
                      <rect x={-8} y={-DAI.h / 2 - 8} width={52} height={DAI.h + 16} rx={26} fill="#efe2c4" stroke={MUC} strokeWidth={4.5} />
                      <path d={`M 18 ${-DAI.h / 2 + 24} V ${DAI.h / 2 - 24}`} stroke={MUC} strokeWidth={3} opacity={0.5} />
                      <path d={`M 32 ${-DAI.h / 2 + 24} V ${DAI.h / 2 - 24}`} stroke={MUC} strokeWidth={3} opacity={0.3} />
                    </g>
                  )}
                </g>
              )}
              {/* mốc 1: lá cờ kháng nguyên và năm 1965 */}
              <g opacity={Math.min(1, popMoc(0) * 3)}>
                <CoVang x={MOC_DAI[0]} y={DAI.y + 100} cao={84} t={t} />
              </g>
              <NhanChu t={t} x={MOC_DAI[0] + 40} y={DAI.y - 20} text={CHU_B.b_namPhatHien} tu={NHAN_B2.nam1965Dai.tu} den={NHAN_B2.nam1965Dai.den} size={84} seed={2} gach={false} />
              {/* mốc 2: huy chương nhỏ */}
              <g transform={`translate(${MOC_DAI[1]} ${DAI.y + 28}) scale(${0.26 * Math.min(1.1, popMoc(1))})`} opacity={Math.min(1, popMoc(1) * 3)}>
                <HuyChuong t={t} p={1} />
              </g>
              {/* mốc 3: lọ huyết tương nhỏ */}
              <LoThuyTinh id="dai-ht" x={MOC_DAI[2]} y={DAI.y + 120} s={0.55 * (0.85 + 0.15 * Math.min(1.1, popMoc(2)))} muc={0.6} nuoc="#f0e2a6" op={Math.min(1, popMoc(2) * 3)} nhan={<GiotTim x={0} y={14} r={20} />} />
              {/* mốc 4: lọ vắc-xin đầu tiên, sáng lên */}
              <LoThuyTinh id="dai-vx" x={MOC_DAI[3]} y={DAI.y + 126} s={0.66 * (0.85 + 0.15 * Math.min(1.1, popDich))} muc={0.7} nuoc="#bfe3dc" sang={sangDich} op={Math.min(1, popDich * 3)} nhan={<CoVang x={0} y={30} cao={52} t={t} />} />
            </g>
          )}
        </Layer>
        <TienCanhBan t={t} cam={cam} tu={KHUNG_CH2 / FPS + 1.0} />
      </svg>
    </AbsoluteFill>
  );
};
void DUNG_NHA;
void MAU_GAN;
void ChuVietTay;
void NetMuc;
