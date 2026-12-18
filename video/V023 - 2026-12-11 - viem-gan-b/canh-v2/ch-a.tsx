/* KHE A của khung ghép toàn video V023: Chương 0 "Mở đầu" (c0-1…c0-4), Chương 1 "Viêm gan B là gì" (c1-1…c1-5) và Chương 8 "Kết" (c8-1…c8-5, màn kết).
   Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình. Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: tuKhoa/khungCanh ở moc-day-du.ts / day-du-chung.tsx.
   Ranh nối bằng vật do khe vẽ: 0→1 (tờ tranh Phố gan lớn dần lấp khung, cuối Chương 0) và 1→2 (Phố gan co thành tờ giấy trên bàn, cuối Chương 1; khe B vẽ đầu Chương 2).
   Ranh 7→8 do day-du-tong.tsx co/mở cả khung (heSoNoi78); khe A chỉ vẽ Chương 8 như bình thường.
   Tệp riêng của khe: ch-a-*.tsx / ch-a-*.ts; chữ trên hình ở chu-a.ts; SFX ở ch-a-sfx.ts. */
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {Chuong0} from './ch-a-chuong0';
import {Chuong1} from './ch-a-chuong1';
import {Chuong8} from './ch-a-chuong8';

export const PhanA = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 0) return <Chuong0 frame={frame} />;
  if (c === 1) return <Chuong1 frame={frame} />;
  if (c === 8) return <Chuong8 frame={frame} />;
  return <KheGiuCho frame={frame} chuong={[0, 1, 8]} />;
};
