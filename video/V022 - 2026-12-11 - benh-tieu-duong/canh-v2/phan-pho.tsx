/* V022 "Bệnh tiểu đường", hướng hình v2: PHẦN "PHỐ TẾ BÀO" (s1 → s5 và 2,4 giây nghỉ) từ giây 0 tới 41,5, vẽ theo giờ tuyệt đối của video (khung 0 → 1245 ở 30 fps).
   Không tự phát âm thanh (SFX_PHO để lớp ghép dùng). Cuối đoạn nghỉ, cả con phố co về 1500x844 ở giữa khung trên mặt bàn #E3CFA6, viền mực #3B2A1E 4 px:
   đó là khung đầu của phần "Bàn giấy lịch sử". Ảnh tĩnh cảnh phố trước khi co (không chữ): AnhKetS5 (composition V022-v2-pho-ket-s5). */
import {AbsoluteFill} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import type {Sfx} from '../../src/common/mix';
import {DauThuongHieu} from '../../src/dai';
import {DoDocSang, GIAY, NhanTheGioi, PhuDeNhe, smooth, tiLeCo} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {CHU} from '../canh/chu-tren-hinh';
import {S, T, timeline} from '../canh/moc';
import {RuyBang, TheSoLieu} from './bien-va-nha';
import {viTriHatDau} from './hat-pho';
import {HOME, mayPho, T_CO_XONG, T_DONG_BANG, T_HET_PHO} from './may-quay';
import {NhanS3, PhoTeBao} from './pho-te-bao';

export const KHUNG_PHO = Math.round(T_HET_PHO * FPS); // 1245
const GIAY_NEN = '#E3CFA6';
const GIAY_MAU = '#F2E6CC';
const MUC_NAU = '#3B2A1E';
/** độ lệch bóng đổ phẳng của tờ giấy (px, xuống dưới) */
export const BONG_DY = 14;

/** SFX thưa của phần phố: whoosh rất nhẹ lúc lia lên xưởng tuỵ, "tách" lúc ổ khoá mở, "thịch" nhẹ lúc thẻ số liệu; không SFX ở s4 */
export const SFX_PHO: Sfx[] = [
  {t: S(3) + 0.45, src: 'swoosh-core-01', v: 0.2},
  {t: T.open - 0.05, src: 'tick-core-01'},
  {t: T.more, src: 'thump-soft-01', v: 0.5},
];

const NhanGlucose = ({t, cam}: {t: number; cam: ReturnType<typeof mayPho>}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
    <NhanTheGioi t={t} cam={cam} home={HOME} mucTieu={(tt) => viTriHatDau(tt)} lech={{x: 120, y: -200}} text={CHU.glucose} tu={T.glucose} den={T.glucose + 2.5} mau="#a45a00" />
  </svg>
);

/** Cả cảnh phố (không chữ) ở giây tw, đã dựng trên nền kem */
const CanhPho = ({tw}: {tw: number}) => {
  const cam = mayPho(tw);
  return (
    <>
      <PhoTeBao t={tw} cam={cam} />
      <DoDocSang t={tw} />
    </>
  );
};

/** frame: khung tuyệt đối của composition (gọi useCurrentFrame ngoài mọi Sequence); batDau: khung mà giây 0 của phần phố rơi vào (bản thử 0; bản đầy đủ = đầu Chương 1, xem ch-a.tsx). hienPhuDe=false khi phụ đề do lớp ghép toàn video vẽ. */
export const PhanPho = ({frame, batDau = 0, hienPhuDe = true, dauThuongHieu = true}: {frame: number; batDau?: number; hienPhuDe?: boolean; /** false khi dấu "HIỂU ĐÚNG Y KHOA" do khung ghép toàn video vẽ */ dauThuongHieu?: boolean}) => {
  const t = (frame - batDau) / FPS;
  useFonts();
  const tw = Math.min(t, T_DONG_BANG);
  const cam = mayPho(tw);
  const co = tiLeCo(t, T_DONG_BANG, T_CO_XONG);
  const p = smooth((t - T_DONG_BANG) / (T_CO_XONG - T_DONG_BANG));
  const choi = t <= T_DONG_BANG + 0.001; // chữ, nhãn, dấu thương hiệu chỉ có trước lúc co
  return (
    <AbsoluteFill style={{background: GIAY_NEN}}>
      {p > 0 && <div style={{position: 'absolute', left: GIAY.x, top: GIAY.y + BONG_DY, width: GIAY.w, height: GIAY.h, background: MUC_NAU, opacity: 0.17 * smooth((p - 0.4) / 0.6)}} />}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', background: GIAY_MAU, transform: `scale(${co})`, transformOrigin: '50% 50%'}}>
        <CanhPho tw={tw} />
      </div>
      {p > 0 && <div style={{position: 'absolute', left: GIAY.x - 2, top: GIAY.y - 2, width: GIAY.w + 4, height: GIAY.h + 4, boxSizing: 'border-box', border: `4px solid ${MUC_NAU}`, opacity: smooth((p - 0.7) / 0.3)}} />}
      {choi && (
        <>
          <NhanGlucose t={t} cam={cam} />
          <NhanS3 t={t} cam={cam} />
          <RuyBang t={t} tu={0.2} den={3.0} text={CHU.theChuong1} />
          <TheSoLieu t={t} ra={T_DONG_BANG - 0.5} />
          {dauThuongHieu && (
            <div style={{opacity: 1 - smooth((t - (T_DONG_BANG - 0.4)) / 0.4)}}>
              <DauThuongHieu t={t} />
            </div>
          )}
          {hienPhuDe && <PhuDeNhe t={t} tl={timeline} />}
        </>
      )}
    </AbsoluteFill>
  );
};

/** Ảnh tĩnh cảnh phố ở giây 38,8 (tư thế cuối, trước khi co), không phụ đề, không nhãn, không thẻ: để ghép vào tờ giấy của phần Bàn giấy */
export const AnhKetS5 = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: GIAY_MAU}}>
      <CanhPho tw={T_DONG_BANG} />
    </AbsoluteFill>
  );
};
