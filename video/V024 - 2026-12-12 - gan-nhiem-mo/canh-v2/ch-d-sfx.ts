/* SFX riêng của khe D (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa; id âm ở public/sfx, xem src/common/mix.tsx).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im (VUNG_IM_SFX: c3-5 và cả Chương 7, cộng 2 giây trước và sau) và SFX vui trong c2-4, c5-7, c6-6 (nhac-bang-day-du.ts).
   Chỉ dùng id có nguồn rõ: snap-fit-01, tick-soft-01, thump-soft-01, chime-soft-01 (swoosh-core-01 để bảng chung dùng ở hai ranh vật; test bảng chung đếm đúng 2 swoosh) (chủ kênh quyết 12/12/2026; không pop, ding, click, ping, splash, whoosh).
   Nhãn hiện ra = tick-soft-01 hoặc snap-fit-01. SFX vui (chime-soft-01) chỉ từ c6-10; Chương 5 và c6-1…c6-9 chỉ tiếng nhỏ trung tính. c5-7 (mẫu mô) và c6-6 (ly mờ dần) không SFX vui.
   Bảng chung đã có: swoosh ở ranh 0→1 và 1→2, window-open ở ranh 4→5, chuông nhẹ ở màn kết. */
import type {Sfx} from '../../src/common/mix';
import {T5, T6} from './ch-d-moc';

const V = 0.5;
const tick = (t: number, v = V): Sfx => ({t, src: 'tick-soft-01', v});
const snap = (t: number, v = V): Sfx => ({t, src: 'snap-fit-01', v});
const thump = (t: number, v = V): Sfx => ({t, src: 'thump-soft-01', v});

export const SFX_D: Sfx[] = [
  // Chương 5: trạm xét nghiệm
  tick(T5.xet), // ống mẫu hạ xuống giá
  snap(T5.chan), // đầu dò hiện trên khay
  tick(T5.men), // hai đồng hồ men gan
  tick(T5.chuaChac), // dấu hỏi nhỏ
  tick(T5.mo3), // vùng sáng (mỡ) trên màn hình
  tick(T5.viem3), // dấu hỏi ở vùng viêm, xơ hoá
  snap(T5.diemSo), // thẻ điểm
  snap(T5.goi + 0.1, 0.55), // nhãn FIB-4
  tick(T5.xem5 + 0.05), // áo gile
  snap(T5.do5), // máy đo đặt lên áo
  tick(T5.xoCung5), // sóng tới lá gan nhỏ
  tick(T5.tieuDuong6), // biển thứ nhất
  tick(T5.beoBung6), // biển thứ hai
  tick(T5.sinh7), // kính hiển vi, mẫu mô (không SFX vui)
  snap(T5.luc8 + 0.55, 0.55), // hai bàn tay đỡ lá gan
  // Chương 6: phố ban ngày
  tick(T6.an1),
  tick(T6.van1),
  tick(T6.can1),
  snap(T6.giam2), // biển 3 đến 5%
  tick(T6.so5),
  thump(T6.mo2, 0.5), // kho vơi một nấc
  snap(T6.giam2b), // biển 7 đến 10%
  thump(T6.viem2 - 0.5, 0.5), // quầng cam tan
  tick(T6.tuTu3 + 0.3),
  tick(T6.tuTu3 + 1.3),
  tick(T6.tuTu3 + 2.3),
  snap(T6.dia4 + 0.1), // rau và cá
  tick(T6.dia4 + 0.7), // dấu tích xanh
  thump(T6.han4 + 0.25, 0.5), // hộp trơn lùi xa
  thump(T6.tranh4 + 0.1, 0.5), // ly trơn lùi xa
  thump(T6.c65 + 0.3, 0.5), // đôi giày bước nhanh
  tick(T6.so150), // đồng hồ quét một vòng
  tick(T6.loi5), // trái tim nhỏ
  tick(T6.han6), // c6-6: tiếng rất nhẹ, không vui
  snap(T6.c67 + 0.3), // bàn ăn
  tick(T6.dieuDo7 + 0.15), // dấu tích xanh
  tick(T6.duong8), // giọt đường
  tick(T6.huyetAp8), // huyết áp
  tick(T6.moMau8), // mỡ máu
  snap(T6.chamSoc8), // lá gan sáng
  tick(T6.tim8), // trái tim
  snap(T6.hien9 - 0.1), // kệ hộp thuốc trơn
  snap(T6.co9 + 1.4), // cửa phòng khám mở
  tick(T6.an9),
  tick(T6.van9),
  tick(T6.nen9),
  tick(T6.dung10 + 0.95), // dấu chấm than nhẹ
  snap(T6.hoi10 - 0.05), // thành biểu tượng bác sĩ
  tick(T6.hoi10 + 0.5), // dấu tích xanh
  // c6-10: vui nhẹ, sau mọi cảnh mềm và trước vùng im của Chương 7 (từ 383,15 s)
  {t: T6.hoi10 + 1.0, src: 'chime-soft-01', v: 0.55},
];
