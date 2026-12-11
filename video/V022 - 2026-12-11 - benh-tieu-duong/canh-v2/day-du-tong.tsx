/* V022 "Bệnh tiểu đường", BẢN ĐẦY ĐỦ (8:12, 14.774 khung, 1920x1080, 30 fps): khung ghép toàn video.
   Một lớp âm thanh chung (giọng theo timeline đầy đủ, nhạc theo chương, SFX theo bảng: nhac-sfx-day-du.tsx), dấu thương hiệu và phụ đề một dòng theo cụm vẽ ở đây (trên mọi khe),
   còn hình từng chương do BỐN KHE vẽ: PhanA (ch-a.tsx: Chương 0, 1, 8), PhanB (ch-b.tsx: Chương 2, 4), PhanC (ch-c.tsx: Chương 3, 5), PhanD (ch-d.tsx: Chương 6, 7).
   Chỉ dựng đúng một khe mỗi khung (theo chương của khung); khe vẽ theo khung tuyệt đối. hienPhuDe: true = bản Facebook (phụ đề đốt), false = bản YouTube (dùng tệp .srt).
   Tệp của bộ khung: builder chỉ chạy qua entry-full.tsx, không sửa. Quy ước: plans/261211-0013-video-benh-tieu-duong/quy-uoc-builder-day-du.md. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/dai';
import {PhuDeNhe, smooth} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {PhanA} from './ch-a';
import {PhanB} from './ch-b';
import {PhanC} from './ch-c';
import {PhanD} from './ch-d';
import {chuongTaiKhung, type KheProps} from './day-du-chung';
import {KHUNG_BAT_DAU_PHO} from './dong-bo-day-du';
import {T_DONG_BANG, T_HET_PHO} from './may-quay';
import {TONG_KHUNG, timelineDayDu} from './moc-day-du';
import {AmThanhDayDu} from './nhac-sfx-day-du';

export const idFullFb = 'V022-full-fb';
export const idFullYt = 'V022-full-yt';
export const KHUNG_FULL = TONG_KHUNG;

/** Chương → khe vẽ nó (0 Mở đầu, 1 Tiểu đường là gì, 2 Lịch sử, 3 Cơ chế, 4 Nguyên nhân, 5 Chẩn đoán, 6 Xử lý, 7 Hai tình huống, 8 Kết) */
const KHE: Record<'A' | 'B' | 'C' | 'D', (p: KheProps) => JSX.Element | null> = {A: PhanA, B: PhanB, C: PhanC, D: PhanD};
export const KHE_CUA_CHUONG: ('A' | 'B' | 'C' | 'D')[] = ['A', 'A', 'B', 'C', 'B', 'C', 'D', 'D', 'A'];

const T_PHO = KHUNG_BAT_DAU_PHO / FPS; // giây đầu Chương 1 (phố bắt đầu)
const T_GIAY_NOI = T_PHO + T_HET_PHO; // giây phố đã co hết thành hình trên tờ giấy (đầu Chương 2)
const DUOI_KET = 2.45; // giây cuối: màn kết phủ kín, ẩn phụ đề và dấu thương hiệu

/** Độ hiện của phụ đề (kể cả dải mờ chân khung): ẩn lúc phố co thành hình trên giấy, vào lại 0,35 s sau điểm nối, ẩn ở màn kết. Giống bản thử. */
export const heSoPhuDe = (t: number) => {
  if (t >= timelineDayDu.total - DUOI_KET) return 0;
  if (t > T_PHO + T_DONG_BANG + 0.001 && t < T_GIAY_NOI) return 0;
  if (t >= T_GIAY_NOI && t < T_GIAY_NOI + 0.35) return smooth((t - T_GIAY_NOI) / 0.35);
  return 1;
};
/** Độ hiện của dấu "HIỂU ĐÚNG Y KHOA": mờ đi lúc phố co lại rồi hiện lại nhẹ nhàng sau điểm nối. Giống bản thử. */
export const heSoDauThuongHieu = (t: number) => {
  if (t < T_PHO + T_DONG_BANG - 0.4) return 1;
  if (t < T_GIAY_NOI) return 1 - smooth((t - (T_PHO + T_DONG_BANG - 0.4)) / 0.4);
  return Math.min(1, Math.max(0, (t - (T_GIAY_NOI + 0.3)) / 0.6));
};

export const BanDayDu = ({hienPhuDe = true}: {hienPhuDe?: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const Khe = KHE[KHE_CUA_CHUONG[chuongTaiKhung(frame)]];
  const phuDe = hienPhuDe ? heSoPhuDe(t) : 0;
  return (
    <AbsoluteFill>
      <Khe frame={frame} hienPhuDe={hienPhuDe} />
      <div style={{opacity: heSoDauThuongHieu(t)}}>
        <DauThuongHieu t={t} den={timelineDayDu.total - DUOI_KET} />
      </div>
      {phuDe > 0 && (
        <div style={{opacity: phuDe}}>
          <PhuDeNhe t={t} tl={timelineDayDu} />
        </div>
      )}
      <AmThanhDayDu />
    </AbsoluteFill>
  );
};
