/* V024 "Gan nhiễm mỡ", BẢN ĐẦY ĐỦ (7:52, 14.154 khung, 1920x1080, 30 fps): khung ghép toàn video.
   Một lớp âm thanh chung (giọng theo timeline đầy đủ, nhạc theo chương, SFX theo bảng: nhac-sfx-day-du.tsx), dấu thương hiệu và phụ đề một dòng theo cụm vẽ ở đây (trên mọi khe),
   còn hình từng chương do BỐN KHE vẽ: PhanA (ch-a.tsx: Chương 0, 1, 8), PhanB (ch-b.tsx: Chương 2, 4), PhanC (ch-c.tsx: Chương 3, 7), PhanD (ch-d.tsx: Chương 5, 6).
   Giữa các chương (trừ các ranh nối bằng vật) có lớp kem mờ vào/ra phủ lên cảnh, dưới phụ đề và dấu thương hiệu: chuyen-chuong.ts.
   Chỉ dựng đúng một khe mỗi khung (theo chương của khung); khe vẽ theo khung tuyệt đối. hienPhuDe: true = bản Facebook (phụ đề đốt), false = bản YouTube (dùng tệp .srt).
   Tệp của bộ khung: builder chỉ chạy qua entry-full.tsx, không sửa. Quy ước: plans/261211-0013-video-benh-tieu-duong/quy-uoc-builder-day-du.md (cùng cách chia khe như V022 và V023). Thiết kế: plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/dai';
import {PhuDeNhe, smooth} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {PhanA} from './ch-a';
import {PhanB} from './ch-b';
import {PhanC} from './ch-c';
import {PhanD} from './ch-d';
import {kieuLopChuyen} from './chuyen-chuong';
import {chuongTaiKhung, khungBatDauChuong, type KheProps} from './day-du-chung';
import {TONG_KHUNG, timelineDayDu} from './moc-day-du';
import {AmThanhDayDu} from './nhac-sfx-day-du';

export const idFullFb = 'V024-full-fb';
export const idFullYt = 'V024-full-yt';
export const KHUNG_FULL = TONG_KHUNG;

/** Chương → khe vẽ nó (0 Mở đầu, 1 Gan nhiễm mỡ là gì, 2 Lịch sử tên gọi, 3 Cơ chế, 4 Nguyên nhân và yếu tố nguy cơ, 5 Chẩn đoán, 6 Xử lý và phòng ngừa, 7 Khi nào cần đi khám hoặc cấp cứu, 8 Kết) */
const KHE: Record<'A' | 'B' | 'C' | 'D', (p: KheProps) => JSX.Element | null> = {A: PhanA, B: PhanB, C: PhanC, D: PhanD};
export const KHE_CUA_CHUONG: ('A' | 'B' | 'C' | 'D')[] = ['A', 'A', 'B', 'C', 'B', 'D', 'D', 'C', 'A'];

const DUOI_KET = 2.45; // giây cuối: màn kết phủ kín, ẩn phụ đề và dấu thương hiệu

/** Độ hiện của phụ đề (kể cả dải mờ chân khung): hiện suốt video, ẩn ở màn kết */
export const heSoPhuDe = (t: number) => (t >= timelineDayDu.total - DUOI_KET ? 0 : 1);

/* ---------- nối Chương 7 → Chương 8 bằng vật: tờ giấy co lại giữa màn hình rồi mở thành tờ trục thời gian của Chương 8 ---------- */
const N_NOI_78 = 18; // khung mỗi nửa (0,6 s)
const CO_NOI_78 = 0.5; // độ co của tờ giấy ở điểm nối
const MAU_BAN_NOI = '#E3CFA6'; // mặt bàn giấy (cùng màu nền Chương 8)
const eo = (u: number) => smooth(Math.min(1, Math.max(0, u)));
/** Tỉ lệ của cả khung Chương 7 / Chương 8 ở khung `frame`: 1 = bình thường; co về CO_NOI_78 ở cuối Chương 7, mở ra từ CO_NOI_78 ở đầu Chương 8 */
export const heSoNoi78 = (frame: number) => {
  const b = khungBatDauChuong(8);
  if (frame >= b - N_NOI_78 && frame < b) return 1 - (1 - CO_NOI_78) * eo((frame - (b - N_NOI_78) + 1) / N_NOI_78);
  if (frame >= b && frame < b + N_NOI_78) return CO_NOI_78 + (1 - CO_NOI_78) * eo((frame - b + 1) / N_NOI_78);
  return 1;
};

export const BanDayDu = ({hienPhuDe = true}: {hienPhuDe?: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const Khe = KHE[KHE_CUA_CHUONG[chuongTaiKhung(frame)]];
  const phuDe = hienPhuDe ? heSoPhuDe(t) : 0;
  const coNoi = heSoNoi78(frame);
  const lopChuyen = kieuLopChuyen(frame);
  return (
    <AbsoluteFill>
      {coNoi < 1 ? (
        <AbsoluteFill style={{background: MAU_BAN_NOI}}>
          <AbsoluteFill style={{transform: `scale(${coNoi})`, borderRadius: 18 / coNoi, overflow: 'hidden', boxShadow: '0 18px 36px rgba(59,42,30,0.28)'}}>
            <Khe frame={frame} hienPhuDe={hienPhuDe} />
          </AbsoluteFill>
        </AbsoluteFill>
      ) : (
        <Khe frame={frame} hienPhuDe={hienPhuDe} />
      )}
      {/* chuyển chương mượt: lớp kem phủ lên cảnh, DƯỚI dấu thương hiệu và phụ đề (chuyen-chuong.ts) */}
      {lopChuyen && <AbsoluteFill style={lopChuyen} />}
      <div style={{opacity: 1, filter: 'drop-shadow(0 0 5px rgba(251,241,225,0.95)) drop-shadow(0 0 2px rgba(251,241,225,0.9))'}}>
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
