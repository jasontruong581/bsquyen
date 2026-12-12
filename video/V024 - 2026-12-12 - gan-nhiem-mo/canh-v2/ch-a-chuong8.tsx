/* Chương 8 "Kết" (c8-1…c8-5 và màn kết): mở đầu là tờ trục thời gian "1980" lấp kín khung (cầu nối 7→8 do khung ghép co/mở cả khung), máy quay lùi ra rồi trôi theo dòng mực:
   tờ 1980 với hộp hồ sơ trống nhãn (chưa có tên), tờ lịch "2023", máy đo độ xơ cứng gan, lịch theo dõi (c8-1) · xuống tờ bốn yếu tố: giọt đường, đồng hồ kim, ống mỡ máu, đồng hồ huyết áp nối tới lá gan và "Hỏi về gan" (c8-2) ·
   lên tờ ba việc làm được ngay: rau và cá, đôi giày, ly mờ dần (c8-3) · trở về tờ Phố gan ban đêm lấp khung, những ô cửa sổ tối lần lượt sáng đèn, nhà nhỏ sáng sau cùng, kho mỡ ở mức vừa (c8-4) ·
   lùi ra toàn bàn (c8-5) rồi màn kết nền giấy ấm (cảnh duy nhất được mờ). Không virus, không người. Ruy băng chương do RuyBangChuong vẽ. Trả null ngoài Chương 8. */
import {AbsoluteFill} from 'remotion';
import {popScale} from '../../src/dai/flat-math';
import {Layer, THI_SAI, inView} from '../../src/dai/the-gioi';
import {ChuVietTay, DauTich, MAU_GIAY, NetMuc, NhanVietTay, ToGiay, muot, tien} from '../../src/dai/giay';
import {FPS} from '../../src/timeline';
import {RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong} from './day-du-chung';
import {CHU_A} from './chu-a';
import {DoiGiay, DongHoHuyetAp, DongHoKim, GiotDuong, LyTron, OngMoMau, RauCa} from './bieu-tuong-gan-mo';
import {HopHoSo, LaGanMo} from './vat-mo';
import {AnhDen, BanGiayDefsTong, BanNenA, DongMuc, LichNam, LichTheoDoi, MayDoXoCung, TienCanhBan, TranhHtml} from './ch-a-vat';
import {B8, HOME_BAN, KET, M8, TO_TRANH, dauMucC8, khungTranh, mayC8, tienMuot, tranhTrongKhung} from './ch-a-may-quay';
import {ManKetAm} from './ch-a-man-ket';
import {PhoGanTheGioi} from './ch-a-pho-gan';
import {NHA_NHO, batDenDem, mayDem} from './ch-a-pho-may';

const MUC = MAU_GIAY.muc;
const NAU = '#C0561B';
const nay = (t: number, tu: number) => Math.min(1.06, popScale(t - tu));
const AM = '#FFE9A8';

/** Phố gan ban đêm: cửa sổ phần lớn đã sáng, khoảng một phần ba còn tối rồi lần lượt sáng ("không có lỗi"), nhà nhỏ sáng sau cùng ("độc"). Kho mỡ mỗi nhà ở mức vừa. Không virus. */
export const PhoDemC8 = ({t}: {t: number}) => (
  <PhoGanTheGioi
    t={t}
    cam={mayDem(t)}
    dem={1}
    nhaNho={NHA_NHO}
    kho={() => 0.62}
    nha={(i) => {
      const b = batDenDem(i);
      return {sang: b === 0 ? 1 : 0.1 + 0.9 * tienMuot(t, b, b + 0.35), ton: 0};
    }}
  />
);

/* ---------- tờ 1980: chữ lớn và hộp hồ sơ trống nhãn (chưa có tên) ---------- */
const To1980 = ({t}: {t: number}) => (
  <>
    <circle cx={750} cy={430} r={480} fill={AM} opacity={0.3} />
    <ChuVietTay x={750} y={225} text={CHU_A.a_nam1980} p={tien(t, M8.nam1980, 1.3)} size={230} anchor="middle" seed={7} />
    <g transform="translate(750 735) scale(1.8)">
      <HopHoSo x={0} y={0} w={320} h={190} nhan={[{chu: '', hien: 1}]} />
    </g>
  </>
);

/* ---------- tờ bốn yếu tố: bốn biểu tượng nối tới lá gan, "Hỏi về gan" ---------- */
const ICON_X = [190, 450, 760, 1010];
const ToBonYeuTo = ({t}: {t: number}) => {
  const hien = [M8.tieuDuong, M8.beoBung, M8.moMau, M8.huyetAp];
  const sg = [nay(t, hien[0]), nay(t, hien[1]), nay(t, hien[2]), nay(t, hien[3])];
  const duong = (i: number) => {
    const x = ICON_X[i];
    const yDay = [340, 330, 405, 360][i];
    const xDich = 625 + (x - 625) * 0.12;
    return `M ${x} ${yDay} Q ${x} 440 ${xDich} 462`;
  };
  return (
    <>
      <circle cx={625} cy={560} r={360} fill={AM} opacity={0.28 * muot(t, M8.imLang - 0.2, 0.8)} />
      <g transform="translate(1250 0) scale(-1 1)"><LaGanMo x={625} y={590} w={440} t={t} mo={0.6} muc={1} op={muot(t, M8.imLang - 0.2, 0.7)} /></g>
      {[0, 1, 2, 3].map((i) => (
        <NetMuc key={i} d={duong(i)} p={tienMuot(t, M8.hayChu + 0.1 * i, M8.hayChu + 0.9 + 0.1 * i)} mau={MUC} w={5} op={0.85} />
      ))}
      {sg[0] > 0.01 && <g transform={`translate(${ICON_X[0]} 250) scale(${sg[0]}) translate(${-ICON_X[0]} -250)`}><GiotDuong x={ICON_X[0]} y={250} s={1.5} t={t} /></g>}
      {sg[1] > 0.01 && <g transform={`translate(${ICON_X[1]} 250) scale(${sg[1]}) translate(${-ICON_X[1]} -250)`}><DongHoKim x={ICON_X[1]} y={250} r={72} kim={0.82} /></g>}
      {sg[2] > 0.01 && <g transform={`translate(${ICON_X[2]} 380) scale(${sg[2]}) translate(${-ICON_X[2]} -380)`}><OngMoMau x={ICON_X[2]} y={380} s={1.3} t={t} /></g>}
      {sg[3] > 0.01 && <g transform={`translate(${ICON_X[3]} 250) scale(${sg[3]}) translate(${-ICON_X[3]} -250)`}><DongHoHuyetAp x={ICON_X[3] - 30} y={250} r={62} kim={0.85} /></g>}
      <ChuVietTay x={625} y={730} text={CHU_A.a_hoiVeGan} p={tien(t, M8.hoi, 0.9)} size={108} anchor="middle" mau={NAU} seed={31} />
    </>
  );
};

/* ---------- tờ ba việc làm được ngay: rau và cá, đôi giày, ly mờ dần ---------- */
const ToViecLam = ({t}: {t: number}) => {
  const a1 = nay(t, M8.anUong);
  const a2 = nay(t, M8.vanDong);
  const a3 = nay(t, M8.ruouBia);
  const ly = 1 - 0.72 * tienMuot(t, M8.ruouBia + 0.5, M8.ruouBia + 1.8);
  const nhan = (x: number, text: string, tu: number, den: number, seed: number, size = 58) => (
    <g opacity={t < den ? 1 : 1 - muot(t, den, 0.4)}>
      <ChuVietTay x={x} y={600} text={text} p={tien(t, tu, 1.0)} size={size} anchor="middle" seed={seed} />
    </g>
  );
  return (
    <>
      {a1 > 0.01 && <circle cx={250} cy={400} r={200} fill={AM} opacity={0.4 * muot(t, M8.anUong, 0.5)} />}
      {a2 > 0.01 && <circle cx={650} cy={400} r={210} fill={AM} opacity={0.4 * muot(t, M8.vanDong, 0.5)} />}
      {a3 > 0.01 && <circle cx={1050} cy={400} r={170} fill={AM} opacity={0.3 * ly * muot(t, M8.ruouBia, 0.5)} />}
      {a1 > 0.01 && <g transform={`translate(250 470) scale(${a1}) translate(-250 -470)`}><RauCa x={250} y={470} s={1.7} /></g>}
      {a2 > 0.01 && <g transform={`translate(650 460) scale(${a2}) translate(-650 -460)`}><DoiGiay x={650} y={460} s={1.45} goc={-4 * Math.sin(t * 5)} /></g>}
      {a3 > 0.01 && <g transform={`translate(1050 470) scale(${a3}) translate(-1050 -470)`}><LyTron x={1050} y={470} s={1.7} op={ly} /></g>}
      {nhan(250, CHU_A.a_anUongCanBang, M8.anUong, M8.ruouBia - 0.3, 41)}
      {nhan(650, CHU_A.a_vanDong, M8.vanDong, M8.buoc - 0.1, 43)}
      <ChuVietTay x={1035} y={600} text={CHU_A.a_haneCheRuouBia} p={tien(t, M8.ruouBia, 1.0)} size={56} anchor="middle" seed={45} />
      <DauTich x={1140} y={140} s={2.4} p={tien(t, M8.buoc, 0.5)} />
    </>
  );
};

export const Chuong8 = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 8) return null;
  const t = frame / FPS;
  const u = t - M8.dauChuong;
  const cam = mayC8(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME_BAN, m);
  const tranh = khungTranh(cam, B8.tranhPho);
  const hienTranh = tranhTrongKhung(cam, B8.tranhPho, 4);
  const dauMuc = dauMucC8(t);
  const butMuc = t < M8.honBon ? 0 : 1 - tienMuot(t, M8.theoDoi + 0.9, M8.theoDoi + 1.5);
  const vienTien = Math.max(0, Math.min(1, tienMuot(u, 1.2, 2.8) * (1 - tienMuot(t, M8.khongLoi - 2.6, M8.khongLoi - 2.2) + tienMuot(t, M8.khongDon + 0.8, M8.khongDon + 1.8))));
  const d = B8.dung;
  const sLich = nay(t, M8.daGoi);
  const sMay = nay(t, M8.phatHien);
  const sTheo = nay(t, M8.theoDoi);
  const t0 = B8.to1980;
  const sl = B8.toBonYeuTo;
  const gc = B8.toVieclam;
  return (
    <AbsoluteFill style={{background: '#E3CFA6'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanNenA cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_BAN}>
          {ok(t0.x - 800, t0.y - 450, t0.x + 800, t0.y + 450) && (
            <ToGiay x={t0.x} y={t0.y} w={t0.w} h={t0.h} van={false}>
              <To1980 t={t} />
            </ToGiay>
          )}
          {t >= M8.honBon && <DongMuc x0={B8.duong.x0} y={B8.duong.y} dau={dauMuc} but={butMuc} />}
          {ok(d.lich2023 - 200, d.y - 200, d.lichTheoDoi + 200, d.y + 220) && (
            <>
              {sLich > 0.01 && (
                <g transform={`translate(${d.lich2023} ${d.y}) scale(${sLich}) translate(${-d.lich2023} ${-d.y})`}>
                  <LichNam x={d.lich2023} y={d.y - 100} s={1.5} vien={MUC} chu={CHU_A.a_nam2023} />
                </g>
              )}
              {sMay > 0.01 && (
                <g transform={`translate(${d.mayDo} ${d.y}) scale(${sMay}) translate(${-d.mayDo} ${-d.y})`}>
                  <MayDoXoCung x={d.mayDo} y={d.y - 150} s={1.15} vien={MUC} song={tienMuot(t, M8.phatHien + 0.4, M8.phatHien + 1.0)} />
                </g>
              )}
              {sTheo > 0.01 && (
                <g transform={`translate(${d.lichTheoDoi} ${d.y}) scale(${sTheo}) translate(${-d.lichTheoDoi} ${-d.y})`}>
                  <LichTheoDoi x={d.lichTheoDoi} y={d.y - 92} s={1.45} vien={MUC} tich={tienMuot(t, M8.theoDoi + 0.5, M8.theoDoi + 1.1)} />
                </g>
              )}
            </>
          )}
          {/* tờ giấy dưới tờ tranh Phố gan ban đêm (viền, bóng đổ) */}
          {hienTranh && <ToGiay x={B8.tranhPho.x} y={B8.tranhPho.y} w={TO_TRANH.w} h={TO_TRANH.h} van={false} />}
          {ok(sl.x - 760, sl.y - 470, sl.x + 760, sl.y + 470) && (
            <ToGiay x={sl.x} y={sl.y} w={sl.w} h={sl.h} goc={sl.goc}>
              <ToBonYeuTo t={t} />
            </ToGiay>
          )}
          {ok(gc.x - 680, gc.y - 460, gc.x + 680, gc.y + 460) && (
            <ToGiay x={gc.x} y={gc.y} w={gc.w} h={gc.h} goc={gc.goc}>
              <ToViecLam t={t} />
            </ToGiay>
          )}
        </Layer>
      </svg>
      <AnhDen />
      {hienTranh && (
        <TranhHtml x={tranh.x} y={tranh.y} he={tranh.he}>
          <PhoDemC8 t={t} />
        </TranhHtml>
      )}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={vienTien}>
          <TienCanhBan t={t} cam={cam} tu={-1} />
        </g>
        <NhanVietTay t={t} cam={cam} home={HOME_BAN} mucTieu={{x: d.mayDo, y: d.y + 20}} lech={{x: 20, y: 150}} dong={[{text: CHU_A.a_doXoCung.split(' ').slice(0, 2).join(' '), size: 54}, {text: CHU_A.a_doXoCung.split(' ').slice(2).join(' '), size: 54}]} tu={M8.phatHien} den={M8.phatHien + 2.4} seed={6} />
        <NhanVietTay t={t} cam={cam} home={HOME_BAN} mucTieu={{x: d.lichTheoDoi, y: d.y + 20}} lech={{x: 130, y: 150}} dong={[{text: CHU_A.a_theoDoi, size: 58}]} tu={M8.theoDoi} den={M8.theoDoi + 3.0} seed={8} />
      </svg>
      <RuyBangChuong frame={frame} ten={nhanChuong(8)} batDau={khungBatDauChuong(8)} kieu="giay" />
      <ManKetAm t={t} at={KET.the} atThamKhao={KET.thamKhao} />
    </AbsoluteFill>
  );
};
