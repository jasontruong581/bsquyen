/* SFX riêng của khe B (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa/khungCanh; id âm ở public/sfx, xem src/common/mix.tsx).
   Chỉ dùng SFX có nguồn rõ (tự tổng hợp hoặc ElevenLabs): snap-fit-01, tick-core-01, tick-soft-01, thump-soft-01, stamp-impact-01, chime-soft-01 (rất nhẹ).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im (VUNG_IM_SFX: c3-5 và cả Chương 7, cộng 2 giây trước và sau) và SFX vui trong c2-4, c5-7, c6-6 (nhac-bang-day-du.ts).
   Chương 2 và 4 không có cảnh NGHIÊM: chỉ vài tiếng nhẹ đúng lúc vật hiện (lịch, tờ, tem, con dấu, nhãn dán), Chương 4 thưa vì nhạc nền thoáng; c2-4 (mẫu mô viêm) không có tiếng vui.
   Bảng chung đã có: swoosh-core-01 đúng hai lần ở ranh 0→1 và 1→2 (test đếm, nên khe này không thêm swoosh), window-open ở ranh 4→5 (không thêm lại ở đây), chuông nhẹ ở màn kết. */
import type {Sfx} from '../../src/common/mix';
import {BIEN_X, O_DEN_X, T21, T22, T23, T24, T25, T26, T27, T41, T42, T43, T44, T45, T46, T47, T48, T_DEN} from './ch-b-hang';

void BIEN_X;
void O_DEN_X;

export const SFX_B: Sfx[] = [
  // Chương 2 (bàn giấy)
  {t: T21.nam, src: 'tick-soft-01', v: 0.5}, // lịch 1980
  {t: T21.mayo - 0.2, src: 'snap-fit-01', v: 0.4}, // tờ ghi Mayo Clinic
  {t: T21.ludwig - 0.75, src: 'tick-soft-01', v: 0.45}, // nhà khoa học hiện ra
  {t: T21.haiMuoi, src: 'tick-core-01', v: 0.4}, // hai hàng lam kính
  {t: T21.gionghet + 0.4, src: 'snap-fit-01', v: 0.4}, // kính hiển vi
  {t: T22.benh - 0.2, src: 'tick-soft-01', v: 0.45}, // hộp hồ sơ nhãn trống
  {t: T23.nash, src: 'tick-soft-01', v: 0.5}, // nhãn NASH
  {t: T24.nafld, src: 'snap-fit-01', v: 0.4}, // nhãn NAFLD trên hộp lớn
  {t: T25.khongDoRuou, src: 'tick-soft-01', v: 0.45}, // tem "Không do rượu"
  {t: T25.fatty, src: 'tick-soft-01', v: 0.45}, // tem "Fatty"
  {t: T25.kyThi, src: 'tick-soft-01', v: 0.35}, // tem bong ra
  {t: T26.thang, src: 'tick-soft-01', v: 0.5}, // lịch tháng 6 năm 2023
  {t: T26.hoaKy, src: 'stamp-impact-01', v: 0.45}, // ba con dấu vùng
  {t: T26.chauAu + 0.35, src: 'stamp-impact-01', v: 0.45},
  {t: T26.myLatinh, src: 'stamp-impact-01', v: 0.45},
  {t: T27.masld, src: 'snap-fit-01', v: 0.45}, // nhãn MASLD dán đè
  {t: T27.mash, src: 'snap-fit-01', v: 0.45}, // nhãn MASH dán đè
  {t: T27.p98, src: 'stamp-impact-01', v: 0.5}, // con dấu 98%
  {t: T27.p98 + 0.2, src: 'chime-soft-01', v: 0.3},
  // Chương 4 (quảng trường Phố gan buổi sáng): thưa, nhẹ
  {t: T41.yeuTo, src: 'tick-soft-01', v: 0.4}, // sợi chỉ mảnh nối vào lá gan
  {t: T42.thua - 0.3, src: 'snap-fit-01', v: 0.4}, // bốn biển gỗ
  {t: T42.kham - 0.3, src: 'snap-fit-01', v: 0.4},
  {t: T42.mo - 0.3, src: 'snap-fit-01', v: 0.4},
  {t: T42.huyetAp - 0.3, src: 'snap-fit-01', v: 0.4},
  {t: T43.cungNhau, src: 'tick-core-01', v: 0.4}, // bốn biển gom về khung
  {t: T43.hoiChung, src: 'tick-soft-01', v: 0.45},
  {t: T_DEN[0], src: 'tick-soft-01', v: 0.5}, // năm ô đèn lần lượt sáng
  {t: T_DEN[1], src: 'tick-soft-01', v: 0.5},
  {t: T_DEN[2], src: 'tick-soft-01', v: 0.5},
  {t: T_DEN[3], src: 'tick-soft-01', v: 0.5},
  {t: T_DEN[4], src: 'tick-soft-01', v: 0.5},
  {t: T44.bmi, src: 'snap-fit-01', v: 0.4}, // thẻ BMI
  {t: T45.soGen, src: 'tick-soft-01', v: 0.45}, // đoạn xoắn sáng lên
  {t: T46.nguoi, src: 'tick-soft-01', v: 0.4}, // hạt đậu ấm lên
  {t: T47.metald, src: 'tick-core-01', v: 0.35}, // núm thang trượt chuyển nấc
  {t: T47.benhGan, src: 'tick-core-01', v: 0.35},
  {t: T47.caHai - 0.5, src: 'snap-fit-01', v: 0.4}, // hai vòng giao nhau
  {t: T48.gen + 1.0, src: 'chime-soft-01', v: 0.3}, // ô cửa ngôi nhà sáng đèn
];
void T22;
