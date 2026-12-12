/* Chương 1 "Gan nhiễm mỡ là gì" (5 cảnh c1-1…c1-5) trong Phố gan có kho mỡ, kết bằng việc cả con phố co thành tờ giấy trên bàn (nối sang Chương 2, khe B vẽ đầu Chương 2).
   c1-1 cận cảnh ô cửa sổ sáng đèn (đúng tờ tranh cuối Chương 0) lùi lên cao, nét mực bao con phố thành lá gan, kho mỡ bên hông các nhà đầy dần từ trái sang phải · c1-2 phố yên, biển gỗ có áo gile nét mực với điểm sáng ở phía gan nằm (bên trái màn hình) ·
   c1-3 ngã ba hai biển tên MASLD (mới, sáng) và NAFLD (cũ, bạc màu), cuối cảnh cả hai phủ lên cùng một ngôi nhà · c1-4 bay lên biển số liệu trên đồi "25 đến trên 30%" nhìn xuống cả phố · c1-5 phố sáng lên, ba trạm Ăn uống, Vận động, Cân nặng.
   PhoGanC1 là cảnh thuần (không chữ nhãn, không ruy băng) theo giây t: Chương 0 dùng đúng hàm này làm tờ tranh nên khung cuối Chương 0 trùng khung đầu Chương 1. */
import {AbsoluteFill} from 'remotion';
import {popScale} from '../../src/dai/flat-math';
import {GIAY, MAU_TG, NhanTheGioi, smooth, tiLeCo} from '../../src/dai/the-gioi';
import {NetMuc} from '../../src/dai/giay';
import {FPS} from '../../src/timeline';
import {RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong} from './day-du-chung';
import {CHU_A} from './chu-a';
import {BienGile, BienSoLieu, BienTen, CotChiDuong, Tram, duongVienGan} from './ch-a-vat';
import {PhoGanTheGioi} from './ch-a-pho-gan';
import {BIEN, BIEN_GILE, COT_TEN, HOME_PHO, NHA, NHA_BIEN, P, T1, TRAM, Y_NHA, Y_VIA, khoC1, mayPho, nhaC1, tienMuot} from './ch-a-pho-may';

const N = MAU_TG.navy;
const GIAY_NEN = '#E3CFA6';
const GIAY_MAU = '#F2E6CC';
const MUC_NAU = '#3B2A1E';
const BONG_DY = 14;
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Hai biển tên trên cột chỉ đường ở ngã ba (c1-3); cuối cảnh cả hai trượt lên phủ chung một ngôi nhà ("phần lớn cùng một bệnh"). */
const HaiBienTen = ({t}: {t: number}) => {
  const nha = NHA[NHA_BIEN];
  const e = tienMuot(t, P.cungMot - 0.1, P.cungMot + 1.3);
  const hienMoi = Math.min(1.06, popScale(t - (P.tenMoi + 0.7)));
  const hienCu = Math.min(1.06, popScale(t - (P.nafld - 0.5)));
  const co = lerp(1, 0.8, e);
  // vị trí: trên cột (cũ thấp, mới cao) -> chồng lên thân một ngôi nhà (mới đè lên cũ, mép cũ còn lộ)
  const moi = {x: lerp(COT_TEN.x + 120, nha.x + 10, e), y: lerp(COT_TEN.y - COT_TEN.cao + 80, Y_NHA - 0.62 * nha.w - 26, e)};
  const cu = {x: lerp(COT_TEN.x - 120, nha.x - 16, e), y: lerp(COT_TEN.y - COT_TEN.cao + 280, Y_NHA - 0.62 * nha.w + 24, e)};
  const mui = smooth(Math.min(1, (t - (P.nafld + 0.4)) / 0.5)) * (1 - e);
  return (
    <g>
      {t >= P.tenMoi && <CotChiDuong x={COT_TEN.x} y={COT_TEN.y} cao={COT_TEN.cao} />}
      {hienCu > 0.01 && t >= P.nafld - 0.5 && <BienTen x={cu.x} y={cu.y} chu={CHU_A.a_nafld} huong="trai" mau="#D9D2C2" chuMau="#8a8478" op={0.92} co={hienCu * co} goc={lerp(-2, 3, e)} />}
      {hienMoi > 0.01 && t >= P.tenMoi + 0.7 && <BienTen x={moi.x} y={moi.y} chu={CHU_A.a_masld} huong="phai" mau="#FFE08A" co={hienMoi * co} goc={lerp(2, -2, e)} />}
      {mui > 0.01 && (
        <g transform={`translate(${COT_TEN.x} ${COT_TEN.y - COT_TEN.cao + 180})`} opacity={mui}>
          <path d="M 0 -42 V 42" stroke={N} strokeWidth={6} strokeLinecap="round" />
          <path d="M -14 -26 L 0 -44 L 14 -26 M -14 26 L 0 44 L 14 26" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

/** Cảnh Phố gan của Chương 1 ở giây tuyệt đối t (không chữ nhãn, không ruy băng) */
export const PhoGanC1 = ({t}: {t: number}) => {
  const cam = mayPho(t);
  const kVien = tienMuot(t, P.mo - 0.1, P.quaNhieu + 0.6);
  const ra = 1 - tienMuot(t, P.khongCo - 1.0, P.khongCo);
  const tienCanh = !(t > P.s25 - 0.6 && t < P.tinTot + 0.3);
  return (
    <PhoGanTheGioi
      t={t}
      cam={cam}
      nha={(i) => nhaC1(i, t)}
      kho={(i) => khoC1(i, t)}
      tienCanh={tienCanh}
      truoc={
        <g transform={`translate(1750 780)`} opacity={ra}>
          <path d={duongVienGan(3100)} fill="#e3b4a6" opacity={0.4 * kVien} />
          <NetMuc d={duongVienGan(3100)} p={kVien} mau={N} w={11} op={0.85} />
        </g>
      }
    >
      <BienGile x={BIEN_GILE.x} y={BIEN_GILE.y} w={BIEN_GILE.w} h={BIEN_GILE.h} chan={BIEN_GILE.chan} hien={tienMuot(t, P.neuCo, P.neuCo + 0.7)} diem={tienMuot(t, P.vungBung, P.phaiBen + 0.5)} t={t} />
      <HaiBienTen t={t} />
      <BienSoLieu x={BIEN.x} y={BIEN.y} w={BIEN.w} h={BIEN.h} t={t} tu={P.s25} z={cam.z} />
      <Tram x={TRAM[0]} y={Y_VIA} kieu="an" t={t} t0={P.tram1} />
      <Tram x={TRAM[1]} y={Y_VIA} kieu="giay" t={t} t0={P.tram2} />
      <Tram x={TRAM[2]} y={Y_VIA} kieu="can" t={t} t0={P.tram3} />
    </PhoGanTheGioi>
  );
};

/** Nhãn gắn toạ độ thế giới (tối đa 2 cùng lúc), vẽ trên cảnh: "Gan", "Thường không triệu chứng", ba trạm (hai biển tên là vật trong cảnh, không tính ở đây) */
const NhanCh1 = ({t}: {t: number}) => {
  const cam = mayPho(t);
  const n = (mucTieu: {x: number; y: number}, lech: {x: number; y: number}, text: string, tu: number, den: number) => <NhanTheGioi t={t} cam={cam} home={HOME_PHO} mucTieu={mucTieu} lech={lech} text={text} tu={tu} den={den} />;
  const nha6 = NHA[6];
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {n({x: 1500, y: 120}, {x: 90, y: -30}, CHU_A.a_gan, P.nhanGan, P.nhanGan + 1.5)}
      {n({x: nha6.x, y: Y_NHA - 0.55 * nha6.w}, {x: -60, y: -330}, CHU_A.a_khongTrieuChung, P.khongCo, P.khongCo + 2.2)}
      {n({x: TRAM[0], y: Y_VIA - 330}, {x: -40, y: -110}, CHU_A.a_anUong, P.tram1, P.tram1 + 1.6)}
      {n({x: TRAM[1], y: Y_VIA - 330}, {x: 40, y: -110}, CHU_A.a_vanDong, P.tram2, P.tram2 + 1.6)}
      {n({x: TRAM[2], y: Y_VIA - 330}, {x: 60, y: -110}, CHU_A.a_canNang, P.tram3, P.tram3 + 1.5)}
    </svg>
  );
};

export const Chuong1 = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 1) return null;
  const t = frame / FPS;
  const tw = Math.min(t, P.dongBang);
  const co = tiLeCo(t, P.dongBang, P.coXong);
  const p = smooth((t - P.dongBang) / (P.coXong - P.dongBang));
  const choi = t <= P.dongBang + 0.001;
  return (
    <AbsoluteFill style={{background: GIAY_NEN}}>
      {p > 0 && <div style={{position: 'absolute', left: GIAY.x, top: GIAY.y + BONG_DY, width: GIAY.w, height: GIAY.h, background: MUC_NAU, opacity: 0.17 * smooth((p - 0.4) / 0.6)}} />}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', background: GIAY_MAU, transform: `scale(${co})`, transformOrigin: '50% 50%'}}>
        <PhoGanC1 t={tw} />
      </div>
      {p > 0 && <div style={{position: 'absolute', left: GIAY.x - 2, top: GIAY.y - 2, width: GIAY.w + 4, height: GIAY.h + 4, boxSizing: 'border-box', border: `4px solid ${MUC_NAU}`, opacity: smooth((p - 0.7) / 0.3)}} />}
      {choi && (
        <>
          <NhanCh1 t={t} />
          <RuyBangChuong frame={frame} ten={nhanChuong(1)} batDau={khungBatDauChuong(1)} kieu="pho" />
        </>
      )}
    </AbsoluteFill>
  );
};

export {T1};
