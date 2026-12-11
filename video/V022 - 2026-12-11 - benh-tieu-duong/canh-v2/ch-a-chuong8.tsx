/* Chương 8 "Kết" (c8-1…c8-6 và màn kết): mở đầu là tờ giấy con phố ban đêm lấp kín khung, máy quay lùi ra thấy cả bàn giấy:
   dòng mực "ba nghìn năm" chạy từ giấy cói Ai Cập qua tờ lịch 1922 (chìa khoá insulin) tới "ngày nay" (c8-1, c8-2) · xuống tờ số liệu: mười hình hạt đậu không mặt, bốn dấu hỏi (c8-3) ·
   lên tờ ghi chú: yếu tố nguy cơ, ba dấu hiệu, hỏi bác sĩ xét nghiệm đường huyết (c8-4) · trở về tờ con phố ban đêm, cửa sổ sáng đèn "bạn không có lỗi, và bạn không đơn độc" (c8-5) ·
   lùi ra toàn bàn (c8-6) rồi màn kết nền giấy ấm (cảnh duy nhất được mờ). Ruy băng chương do RuyBangChuong vẽ. Trả null ngoài Chương 8. */
import {AbsoluteFill} from 'remotion';
import {ChiaKhoa, Layer, THI_SAI, inView} from '../../src/dai/the-gioi';
import {TaiAnhTruoc} from '../../src/dai/giay';
import {FONT} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {MAU_GIAY, ChuVietTay, DauTich, Khoanh, LichXe, NhanVietTay, ToGiay, muot, tien} from './the-gioi-ban-giay';
import {Nguoi} from './the-gioi-pho';
import vanGiay from './ban-giay-van-giay.png';
import {RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong} from './day-du-chung';
import {timelineDayDu} from './moc-day-du';
import {
  a_aiCapCo,
  a_chuaBiet,
  a_ghiChu,
  a_hinhMinhHoa,
  a_hon4Tren10,
  a_lichNgay,
  a_lichThang,
  a_nam1922,
  a_ngayNay,
  a_nguonIdf,
} from './chu-a';
import {B8, HOME_BAN, M8, TO_TRANH, dauMucC8, khungTranh, mayC8, mayPhoDem, tienMuot, tranhTrongKhung} from './ch-a-may-quay';
import {AnhDen, BanGiayDefsTong, BanNenA, DongMuc, GiayCoi, TienCanhBan, TranhHtml, nayRa, yDongMuc} from './ch-a-hinh';
import {ManKetAm} from './ch-a-man-ket';
import {PhoDem} from './ch-a-pho-dem';

const MUC = MAU_GIAY.muc;
const DUOI_KET = 2.45;

/** tờ số liệu (toạ độ cục bộ của giấy 1250x780): tiêu đề, mười hình hạt đậu không mặt, bốn dấu hỏi, nguồn */
const CHI_SO_HOI = [1, 4, 6, 8];
const ToSoLieu = ({t}: {t: number}) => {
  const w = B8.toSoLieu.w;
  const dau = 0.18;
  return (
    <>
      <ChuVietTay x={w / 2} y={170} text={a_hon4Tren10} p={tien(t, M8.hon4 - 0.1, 1.1)} size={124} anchor="middle" seed={13} />
      <ChuVietTay x={w / 2} y={262} text={a_chuaBiet} p={tien(t, M8.hon4 + 0.8, 1.2)} size={66} anchor="middle" mau="#5a4636" seed={17} />
      {Array.from({length: 10}, (_, i) => {
        const x = 130 + i * 110;
        const hoi = CHI_SO_HOI.indexOf(i);
        const s = nayRa(t, M8.hangNguoi + 0.1 * i);
        if (s <= 0.01) return null;
        const nhanDau = hoi >= 0 ? tienMuot(t, M8.dauHoi + hoi * dau, M8.dauHoi + hoi * dau + 0.3) : 0;
        const dap = hoi >= 0 ? 1 + 0.05 * Math.max(0, Math.sin((t - M8.hon4) * 5)) * muot(t, M8.hon4, 0.3) : 1;
        return (
          <g key={i}>
            <ellipse cx={x + 3} cy={522} rx={40} ry={8} fill={MUC} opacity={0.14} />
            <g transform={`translate(${x} 490) scale(${s * dap}) translate(${-x} -490)`}>
              <Nguoi x={x} y={470} mau={hoi >= 0 ? '#f0b98a' : '#b9ccdd'} s={2.5} />
            </g>
            {hoi >= 0 && (
              <g opacity={nhanDau} transform={`translate(0 ${-14 * (1 - nhanDau)})`}>
                <ChuVietTay x={x} y={372} text="?" p={1} size={92} anchor="middle" mau="#c0392b" seed={20 + i} vien={MAU_GIAY.kem} />
              </g>
            )}
          </g>
        );
      })}
      <g opacity={muot(t, M8.hangNguoi + 0.6, 0.4)}>
        <rect x={w / 2 - 155} y={560} width={310} height={52} rx={26} fill="#fbf3e0" stroke={MUC} strokeWidth={3.5} />
        <text x={w / 2} y={596} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#123b63">
          {a_hinhMinhHoa}
        </text>
      </g>
      <g opacity={muot(t, M8.nguon, 0.5)}>
        <text x={w / 2} y={700} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#3b2a1e">
          {a_nguonIdf}
        </text>
      </g>
    </>
  );
};

/** tờ ghi chú (giấy 1100x760): yếu tố nguy cơ, ba dấu hiệu, hỏi bác sĩ xét nghiệm đường huyết */
const ToGhiChu = ({t}: {t: number}) => {
  const hang = (text: string, y: number, tu: number, size: number, seed: number) => (
    <g>
      <circle cx={120} cy={y - size * 0.3} r={11} fill="#c0392b" opacity={muot(t, tu, 0.2)} />
      <ChuVietTay x={160} y={y} text={text} p={tien(t, tu, 0.8)} size={size} seed={seed} />
    </g>
  );
  return (
    <>
      <ChuVietTay x={550} y={125} text={a_ghiChu.yeuTo} p={tien(t, M8.yeuTo + 0.5, 1.1)} size={88} anchor="middle" mau="#123b63" seed={31} />
      {hang(a_ghiChu.khat, 260, M8.khat - 0.2, 76, 33)}
      {hang(a_ghiChu.tieu, 365, M8.tieu - 0.2, 76, 35)}
      {hang(a_ghiChu.sut, 470, M8.sut - 0.2, 68, 37)}
      <ChuVietTay x={550} y={610} text={a_ghiChu.hoiBacSi} p={tien(t, M8.hoi, 0.8)} size={92} anchor="middle" mau="#c0392b" seed={39} />
      <ChuVietTay x={550} y={700} text={a_ghiChu.xetNghiem} p={tien(t, M8.xetNghiem - 0.1, 1.3)} size={64} anchor="middle" seed={41} />
      <DauTich x={955} y={690} s={1.5} p={tien(t, M8.xetNghiem + 1.3, 0.4)} />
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
  const butMuc = t < M8.mucTu ? 0 : 1 - tienMuot(t, M8.mucDen + 0.2, M8.mucDen + 0.9);
  const lich = muot(t, M8.mocChia - 1.6, 0.5);
  const chia = nayRa(t, M8.mocChia);
  const vienTien = Math.max(0, Math.min(1, tienMuot(u, 1.2, 2.8) * (1 - tienMuot(u, 33.2, 34.8) + tienMuot(u, 38.4, 40.4))));
  const manKetTu = timelineDayDu.total - DUOI_KET;
  const bat: [number, number, number] = [M8.khongLoi + 0.4, M8.khongDon - 0.1, M8.khongDon + 0.5];
  return (
    <AbsoluteFill style={{background: '#E3CFA6'}}>
      <TaiAnhTruoc src={[vanGiay]} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <BanGiayDefsTong />
        <BanNenA cam={cam} />
        <Layer cam={cam} f={THI_SAI.chinh} home={HOME_BAN}>
          {ok(B8.giayCoi.x - 420, B8.giayCoi.y - 200, B8.giayCoi.x + 420, B8.giayCoi.y + 200) && <GiayCoi x={B8.giayCoi.x} y={B8.giayCoi.y} w={B8.giayCoi.w} h={B8.giayCoi.h} mo={1} />}
          {t >= M8.mucTu && <DongMuc x0={B8.duong.x0} y={B8.duong.y} dau={dauMuc} but={butMuc} />}
          {lich > 0.01 && ok(B8.lich.x - 260, B8.lich.y - 300, B8.lich.x + 260, B8.lich.y + 260) && (
            <g opacity={lich} transform={`translate(0 ${-40 * (1 - lich)})`}>
              <LichXe x={B8.lich.x} y={B8.lich.y} w={B8.lich.w} h={B8.lich.h} thang={a_lichThang} ngay={a_lichNgay} soTo={6} />
            </g>
          )}
          {chia > 0.01 && <ChiaKhoa x={B8.lich.x + 20} y={B8.duong.y + 70} goc={-8} s={1.05 * chia} t={t} op={1} sang={0.85} nhin={{x: 0.6, y: 0.1}} />}
          {/* tờ con phố ban đêm: giấy dưới tranh (viền, bóng đổ) */}
          {hienTranh && <ToGiay x={B8.tranhPho.x} y={B8.tranhPho.y} w={TO_TRANH.w} h={TO_TRANH.h} van={false} />}
          {ok(B8.toSoLieu.x - 760, B8.toSoLieu.y - 470, B8.toSoLieu.x + 760, B8.toSoLieu.y + 470) && (
            <ToGiay x={B8.toSoLieu.x} y={B8.toSoLieu.y} w={B8.toSoLieu.w} h={B8.toSoLieu.h} goc={0.8}>
              <ToSoLieu t={t} />
            </ToGiay>
          )}
          {ok(B8.toGhiChu.x - 680, B8.toGhiChu.y - 460, B8.toGhiChu.x + 680, B8.toGhiChu.y + 460) && (
            <ToGiay x={B8.toGhiChu.x} y={B8.toGhiChu.y} w={B8.toGhiChu.w} h={B8.toGhiChu.h} goc={-0.8}>
              <ToGhiChu t={t} />
            </ToGiay>
          )}
          <Khoanh t={t} cx={B8.toGhiChu.x} cy={B8.toGhiChu.y - B8.toGhiChu.h / 2 + 705} rx={470} ry={80} seed={43} tu={M8.xetNghiem + 0.7} dur={1.0} />
        </Layer>
      </svg>
      <AnhDen />
      {hienTranh && (
        <TranhHtml x={tranh.x} y={tranh.y} he={tranh.he}>
          <PhoDem t={t} cam={mayPhoDem(t)} bat={bat} />
        </TranhHtml>
      )}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={vienTien}>
          <TienCanhBan t={t} cam={cam} tu={-1} />
        </g>
        <NhanVietTay t={t} cam={cam} home={HOME_BAN} mucTieu={{x: B8.giayCoi.x + 230, y: B8.giayCoi.y - 120}} lech={{x: -60, y: -190}} dong={[{text: a_aiCapCo, size: 56}]} tu={M8.dauChuong + 3.0} den={M8.dauChuong + 6.0} seed={2} />
        <NhanVietTay t={t} cam={cam} home={HOME_BAN} mucTieu={{x: B8.lich.x, y: B8.lich.y - 150}} lech={{x: 130, y: -180}} dong={[{text: a_nam1922, size: 60}]} tu={M8.mocChia + 0.2} den={M8.mocChia + 2.6} seed={4} />
        <NhanVietTay
          t={t}
          cam={cam}
          home={HOME_BAN}
          mucTieu={() => ({x: B8.duong.x1 - 60, y: yDongMuc(B8.duong.x1 - 60, B8.duong.y)})}
          lech={{x: -60, y: 190}}
          dong={[{text: a_ngayNay, size: 62}]}
          tu={M8.nhanNgayNay}
          den={M8.nhanNgayNay + 4.6}
          seed={6}
        />
      </svg>
      <RuyBangChuong frame={frame} ten={nhanChuong(8)} batDau={khungBatDauChuong(8)} kieu="giay" />
      <ManKetAm t={t} at={manKetTu} />
    </AbsoluteFill>
  );
};
