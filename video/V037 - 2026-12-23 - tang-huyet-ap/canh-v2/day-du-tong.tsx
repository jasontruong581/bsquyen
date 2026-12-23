/* V037 "Tăng huyết áp, kẻ giết người thầm lặng", BẢN ĐẦY ĐỦ (1920x1080, 30 fps): khung ghép toàn video.
   Một lớp âm thanh chung (giọng theo timeline, nhạc theo chương, SFX theo bảng: nhac-sfx-day-du.tsx), dấu thương hiệu và phụ đề một dòng vẽ ở đây (trên mọi khe),
   còn hình từng chương do BỐN KHE vẽ: PhanA (ch-a.tsx: Chương 0, 1, 7), PhanB (ch-b.tsx: Chương 2, 4), PhanC (ch-c.tsx: Chương 3, 6), PhanD (ch-d.tsx: Chương 5).
   Mọi ranh chương là lớp kem mờ vào/ra (chuyen-chuong.ts), dưới phụ đề và dấu thương hiệu. Mỗi khung chỉ dựng một khe; khe vẽ theo khung tuyệt đối.
   hienPhuDe: true = bản Facebook (phụ đề đốt), false = bản YouTube (dùng tệp .srt). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/dai';
import {PhuDeNhe} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {PhanA} from './ch-a';
import {PhanB} from './ch-b';
import {PhanC} from './ch-c';
import {PhanD} from './ch-d';
import {kieuLopChuyen} from './chuyen-chuong';
import {chuongTaiKhung, type KheProps} from './day-du-chung';
import {TONG_KHUNG, timelineDayDu} from './moc-day-du';
import {AmThanhDayDu} from './nhac-sfx-day-du';

export const idFullFb = 'V037-full-fb';
export const idFullYt = 'V037-full-yt';
export const KHUNG_FULL = TONG_KHUNG;

/** Chương → khe vẽ nó (0 Mở đầu, 1 Hai con số, 2 Máy bơm và đường ống, 3 Cơ thể phải trả giá, 4 Vì sao huyết áp tăng, 5 Đo huyết áp tại nhà, 6 Sống cùng huyết áp, 7 Khi nào gặp bác sĩ + màn kết) */
const KHE: Record<'A' | 'B' | 'C' | 'D', (p: KheProps) => JSX.Element | null> = {A: PhanA, B: PhanB, C: PhanC, D: PhanD};
export const KHE_CUA_CHUONG: ('A' | 'B' | 'C' | 'D')[] = ['A', 'A', 'B', 'C', 'B', 'D', 'C', 'A'];

const DUOI_KET = 2.45; // giây cuối: màn kết phủ kín, ẩn phụ đề và dấu thương hiệu

/** Độ hiện của phụ đề: hiện suốt video, ẩn ở màn kết */
export const heSoPhuDe = (t: number) => (t >= timelineDayDu.total - DUOI_KET ? 0 : 1);

export const BanDayDu = ({hienPhuDe = true}: {hienPhuDe?: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const Khe = KHE[KHE_CUA_CHUONG[chuongTaiKhung(frame)]];
  const phuDe = hienPhuDe ? heSoPhuDe(t) : 0;
  const lopChuyen = kieuLopChuyen(frame);
  return (
    <AbsoluteFill>
      <Khe frame={frame} hienPhuDe={hienPhuDe} />
      {lopChuyen && <AbsoluteFill style={lopChuyen} />}
      <div style={{filter: 'drop-shadow(0 0 5px rgba(251,241,225,0.95)) drop-shadow(0 0 2px rgba(251,241,225,0.9))'}}>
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
