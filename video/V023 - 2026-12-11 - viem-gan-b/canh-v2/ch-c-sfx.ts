/* SFX riêng của khe C (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa; id âm ở public/sfx, xem src/common/mix.tsx).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại mọi SFX rơi vào vùng NGHIÊM (c3-6, c3-7 và cả Chương 7, cộng 2 giây trước và sau).
   Chương 3 chỉ có một tiếng chuông nhẹ ở c3-8 ("phát hiện sớm", tin tốt) khi đèn kính lúp đang quét; Chương 7 không có SFX nào. */
import type {Sfx} from '../../src/common/mix';
import {T3} from './ch-c-moc';

export const SFX_C: Sfx[] = [{t: T3.som, src: 'chime-soft-01'}];
