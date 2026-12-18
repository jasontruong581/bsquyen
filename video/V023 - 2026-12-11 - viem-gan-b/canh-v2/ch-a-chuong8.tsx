/* Chương 8 "Kết" (c8-1…c8-5 và màn kết): mở đầu là tờ giấy Phố gan ban đêm lấp kín khung, máy quay lùi ra thấy cả bàn giấy:
   tờ "1965" với hình virus vẽ mực, dòng mực chạy tới "ngày nay", bốn đồ hiện theo lời (ống máu xét nghiệm, lọ vắc-xin, vỉ thuốc, lịch theo dõi) (c8-1) · xuống tờ số liệu: lưới một trăm ô cửa sổ, 27 ô sáng đèn (c8-2) ·
   lên tờ ghi chú: ống máu trong giá, "Hỏi bác sĩ", "Một lần xét nghiệm" (c8-3) · trở về tờ Phố gan ban đêm, những ô cửa sổ tối lần lượt sáng đèn, nhà nhỏ sáng sau cùng (c8-4) ·
   lùi ra toàn bàn (c8-5) rồi màn kết nền giấy ấm (cảnh duy nhất được mờ). Ruy băng chương do RuyBangChuong vẽ. Trả null ngoài Chương 8. */
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {Layer, THI_SAI, inView} from '../../src/dai/the-gioi';
import {ChuVietTay, DauTich, MAU_GIAY, NhanVietTay, ToGiay, muot, tien} from '../../src/dai/giay';
import {FPS} from '../../src/timeline';
import {RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong} from './day-du-chung';
import {CHU_A} from './chu-a';
import {AnhDen, BanGiayDefsTong, BanNenA, DongMuc, HinhViRusMuc, LichTheoDoi, LoVacXin, OngMau, ThuocVi, TienCanhBan, TranhHtml} from './ch-a-hinh';
import {B8, HOME_BAN, KET, M8, TO_TRANH, dauMucC8, khungTranh, mayC8, tienMuot, tranhTrongKhung} from './ch-a-may-quay';
import {ManKetAm} from './ch-a-man-ket';
import {PhoGanTheGioi} from './ch-a-pho-gan';
import {NHA_NHO, batDenDem, mayDem} from './ch-a-pho-may';

const MUC = MAU_GIAY.muc;
const NAU = '#C0561B';
const nay = (t: number, tu: number) => Math.min(1.06, popScale(t - tu));

/** Phố gan ban đêm: cửa sổ phần lớn đã sáng, khoảng một phần ba còn tối rồi lần lượt sáng ("không có lỗi"), nhà nhỏ sáng sau cùng ("độc"). Không có virus. */
export const PhoDemC8 = ({t}: {t: number}) => (
  <PhoGanTheGioi
    t={t}
    cam={mayDem(t)}
    dem={1}
    nhaNho={NHA_NHO}
    nha={(i) => {
      const b = batDenDem(i);
      return {sang: b === 0 ? 1 : 0.1 + 0.9 * tienMuot(t, b, b + 0.35), ton: 0};
    }}
  />
);

/* ---------- tờ số liệu: lưới 100 ô cửa sổ, 27 ô sáng ---------- */
const CELL = 56;
const GAP = 10;
/** thứ hạng ngẫu nhiên có hạt giống của từng ô (ô nào sáng trước) */
const HANG = (() => {
  const key = Array.from({length: 100}, (_, i) => ({i, k: Math.sin(i * 12.9898 + 4.1) * 43758.5453}));
  const sorted = key.map((o) => ({i: o.i, k: o.k - Math.floor(o.k)})).sort((a, b) => a.k - b.k);
  const r = new Array<number>(100);
  sorted.forEach((o, rank) => (r[o.i] = rank));
  return r;
})();

const ToSoLieu = ({t}: {t: number}) => {
  const cx = 985;
  const luoi = Array.from({length: 100}, (_, i) => {
    const hang = Math.floor(i / 10);
    const cot = i % 10;
    const s = nay(t, M8.luoi + 0.25 + (hang + cot) * 0.09);
    if (s <= 0.01) return null;
    const rank = HANG[i];
    const sang = rank < 27 ? tienMuot(t, M8.s27 - 0.2 + rank * (1.3 / 27), M8.s27 - 0.2 + rank * (1.3 / 27) + 0.25) : 0;
    const x = 70 + cot * (CELL + GAP);
    const y = 60 + hang * (CELL + GAP);
    return (
      <g key={i} transform={`translate(${x + CELL / 2} ${y + CELL / 2}) scale(${s})`}>
        <rect x={-CELL / 2} y={-CELL / 2} width={CELL} height={CELL} rx={9} fill="#d7dde3" stroke={MUC} strokeWidth={3} />
        <rect x={-CELL / 2} y={-CELL / 2} width={CELL} height={CELL} rx={9} fill="#ffe58a" stroke={MUC} strokeWidth={3} opacity={sang} />
        <path d={`M ${-CELL / 2 + 6} 0 H ${CELL / 2 - 6} M 0 ${-CELL / 2 + 6} V ${CELL / 2 - 6}`} stroke={MUC} strokeWidth={2.2} opacity={0.35} />
      </g>
    );
  });
  return (
    <>
      {luoi}
      <ChuVietTay x={cx} y={190} text={CHU_A.a_240trieu} p={tien(t, M8.s240 - 0.1, 1.0)} size={96} anchor="middle" seed={13} />
      <ChuVietTay x={cx} y={268} text={CHU_A.a_nam2024} p={tien(t, M8.s2024 - 0.1, 0.9)} size={62} anchor="middle" mau="#5a4636" seed={17} />
      <ChuVietTay x={cx} y={500} text={CHU_A.a_27} p={tien(t, M8.s27, 0.7)} size={210} anchor="middle" mau={NAU} seed={19} />
      <ChuVietTay x={cx} y={572} text={CHU_A.a_daChanDoan} p={tien(t, M8.s27 + 0.4, 1.0)} size={54} anchor="middle" seed={21} />
      <g opacity={muot(t, M8.nguon, 0.5)}>
        <text x={cx} y={648} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#3b2a1e">
          {CHU_A.a_nguonWho}
        </text>
      </g>
      <g opacity={muot(t, M8.luoi + 1.0, 0.4)}>
        <rect x={cx - 145} y={684} width={290} height={52} rx={26} fill="#fbf3e0" stroke={MUC} strokeWidth={3.5} />
        <text x={cx} y={720} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#123b63">
          {CHU_A.a_hinhMinhHoa}
        </text>
      </g>
    </>
  );
};

/* ---------- tờ ghi chú: ống máu trong giá, "Hỏi bác sĩ", "Một lần xét nghiệm" ---------- */
const ToGhiChu = ({t}: {t: number}) => (
  <>
    <circle cx={880} cy={150} r={300} fill="#ffe9a6" opacity={0.34 * muot(t, M8.hoi - 1.2, 1.0)} />
    <OngMau x={250} y={470} s={2.1} vien={MUC} op={muot(t, M8.hoi - 2.0, 0.6)} />
    <ChuVietTay x={720} y={255} text={CHU_A.a_hoiBacSi} p={tien(t, M8.hoi, 0.9)} size={104} anchor="middle" mau={NAU} seed={31} />
    <ChuVietTay x={720} y={375} text={CHU_A.a_motLanXetNghiem} p={tien(t, M8.motLan, 1.3)} size={66} anchor="middle" seed={33} />
    <DauTich x={900} y={560} s={2.2} p={tien(t, M8.buoc, 0.5)} />
  </>
);

/* ---------- tờ 1965: hình virus vẽ mực (không mắt) ---------- */
const To1965 = ({t}: {t: number}) => (
  <>
    <HinhViRusMuc x={280} y={150} r={62} p={tienMuot(t, M8.nam1965 + 1.4, M8.phat + 0.6)} />
    <ChuVietTay x={280} y={350} text={CHU_A.a_nam1965} p={tien(t, M8.nam1965 + 0.9, 0.9)} size={128} anchor="middle" seed={7} />
  </>
);

export const Chuong8 = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 8) return null;
  const t = frame / FPS;
  const u = t - M8.dauChuong;
  const cam = mayC8(t);
  const ok = (x0: number, y0: number, x1: number, y1: number, m = 160) => inView({x0, y0, x1, y1}, cam, 1, HOME_BAN, m);
  const tranh = khungTranh(cam, B8.tranhPho);
  const hienTranh = tranhTrongKhung(cam, B8.tranhPho, 4);
  const dauMuc = dauMucC8(t);
  const butMuc = t < M8.nguoiTa ? 0 : 1 - tienMuot(t, M8.theoDoi + 0.3, M8.theoDoi + 0.9);
  const vienTien = Math.max(0, Math.min(1, tienMuot(u, 1.2, 2.8) * (1 - tienMuot(u, 29.8, 30.8) + tienMuot(u, 35, 36.5))));
  const d = B8.dung;
  const sXet = nay(t, M8.xetNghiem);
  const sVac = nay(t, M8.vacXin);
  const sThuoc = nay(t, M8.thuoc);
  const sLich = nay(t, M8.theoDoi);
  const t1 = B8.to1965;
  const sl = B8.toSoLieu;
  const gc = B8.toGhiChu;
  return (
    <AbsoluteFill style={{background: '#E3CFA6'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanNenA cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_BAN}>
          {ok(t1.x - 400, t1.y - 300, t1.x + 400, t1.y + 300) && (
            <ToGiay x={t1.x} y={t1.y} w={t1.w} h={t1.h} goc={t1.goc}>
              <To1965 t={t} />
            </ToGiay>
          )}
          {t >= M8.nguoiTa && <DongMuc x0={B8.duong.x0} y={B8.duong.y} dau={dauMuc} but={butMuc} />}
          {ok(d.xetNghiem - 200, d.y - 200, d.lich + 200, d.y + 200) && (
            <>
              {sXet > 0.01 && (
                <g transform={`translate(${d.xetNghiem} ${d.y}) scale(${sXet}) translate(${-d.xetNghiem} ${-d.y})`}>
                  <OngMau x={d.xetNghiem} y={d.y - 95} s={1.25} vien={MUC} />
                </g>
              )}
              {sVac > 0.01 && (
                <g transform={`translate(${d.vacXin} ${d.y}) scale(${sVac}) translate(${-d.vacXin} ${-d.y})`}>
                  <LoVacXin x={d.vacXin} y={d.y - 76} s={1.45} vien={MUC} />
                </g>
              )}
              {sThuoc > 0.01 && (
                <g transform={`translate(${d.thuoc} ${d.y}) scale(${sThuoc}) translate(${-d.thuoc} ${-d.y})`}>
                  <ThuocVi x={d.thuoc} y={d.y - 76} s={1.55} vien={MUC} />
                </g>
              )}
              {sLich > 0.01 && (
                <g transform={`translate(${d.lich} ${d.y}) scale(${sLich}) translate(${-d.lich} ${-d.y})`}>
                  <LichTheoDoi x={d.lich} y={d.y - 92} s={1.45} vien={MUC} tich={tienMuot(t, M8.theoDoi + 0.5, M8.theoDoi + 1.1)} />
                </g>
              )}
            </>
          )}
          {/* tờ giấy dưới tờ tranh Phố gan ban đêm (viền, bóng đổ) */}
          {hienTranh && <ToGiay x={B8.tranhPho.x} y={B8.tranhPho.y} w={TO_TRANH.w} h={TO_TRANH.h} van={false} />}
          {ok(sl.x - 760, sl.y - 470, sl.x + 760, sl.y + 470) && (
            <ToGiay x={sl.x} y={sl.y} w={sl.w} h={sl.h} goc={sl.goc}>
              <ToSoLieu t={t} />
            </ToGiay>
          )}
          {ok(gc.x - 680, gc.y - 460, gc.x + 680, gc.y + 460) && (
            <ToGiay x={gc.x} y={gc.y} w={gc.w} h={gc.h} goc={gc.goc}>
              <ToGhiChu t={t} />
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
        <NhanVietTay t={t} cam={cam} home={HOME_BAN} mucTieu={{x: 3300, y: B8.duong.y + 10}} lech={{x: -40, y: 170}} dong={[{text: CHU_A.a_ngayNay, size: 62}]} tu={M8.ngayNay} den={M8.ngayNay + 3.6} seed={6} />
      </svg>
      <RuyBangChuong frame={frame} ten={nhanChuong(8)} batDau={khungBatDauChuong(8)} kieu="giay" />
      <ManKetAm t={t} at={KET.the} atThamKhao={KET.thamKhao} />
    </AbsoluteFill>
  );
};
