# Phase 4: sản xuất 13 video khuôn lai V043–V055

Chủ kênh duyệt danh sách ngày 24/12/2026 (thẻ `anh-ai-danh-sach-v043-v055`). Nhịp 2 ngày, 17:30.

| Số | Ngày đăng | Khổ | Chủ đề | Slug gợi ý |
|---|---|---|---|---|
| V043 | 06/03/2027 | dọc | Rượu bia đi đâu trong cơ thể? | ruou-bia-di-dau |
| V044 | 08/03/2027 | dọc | Sỏi thận hình thành thế nào? | soi-than |
| V045 | 10/03/2027 | ngang dài | Bệnh phổi tắc nghẽn mạn tính (COPD) | benh-phoi-tac-nghen-man-tinh |
| V046 | 12/03/2027 | dọc | Tuyến giáp nhỏ mà có võ | tuyen-giap |
| V047 | 14/03/2027 | dọc | Trào ngược dạ dày thực quản | trao-nguoc-da-day |
| V048 | 16/03/2027 | dọc | Làn da chống nắng ra sao? | da-chong-nang |
| V049 | 18/03/2027 | dọc | Viêm ruột thừa: vì sao đau bụng phải? | viem-ruot-thua |
| V050 | 20/03/2027 | ngang dài | Bệnh thận mạn | benh-than-man |
| V051 | 22/03/2027 | dọc | Bàng quang giữ nước tiểu thế nào? | bang-quang |
| V052 | 24/03/2027 | dọc | Đục thủy tinh thể | duc-thuy-tinh-the |
| V053 | 26/03/2027 | dọc | Loãng xương âm thầm | loang-xuong |
| V054 | 28/03/2027 | ngang dài | Ung thư gan | ung-thu-gan |
| V055 | 30/03/2027 | dọc | Ngưng thở khi ngủ | ngung-tho-khi-ngu |

## Khuôn lai

Xem `docs/video-anh-ai.md` trên nhánh `feat/video-anh-ai` và phase 2 của plan này. Tóm tắt: 8–12 ảnh y khoa tả thực do AI vẽ (dọc 1024x1536, ngang 1536x1024, chất lượng medium), chuyển động máy trong Remotion bằng `CanhAnh` (`video/src/common/canh-anh.tsx`); phần còn lại là sơ đồ 2D, nhãn có gạch nối, thẻ chữ, lưới dấu hiệu, phụ đề, giọng VieNeu, nhạc và SFX như các video trước. Ảnh không có chữ; mọi ảnh gắn nhãn "Ảnh minh họa". Trần 2 USD mỗi video (script tự chặn).

## Hai đợt

1. **Đợt chữ** (agent): kiểm nguồn, kịch bản, giọng, `anh.json`, kế hoạch cảnh, `--dry-run` chi phí. Không gọi API OpenAI.
2. **Ảnh** (phiên chính): cần chủ kênh cho phép nạp `.env`; thử 2–3 ảnh khó bằng `--live`, rồi gửi Batch cho phần còn lại, lưu ảnh.
3. **Đợt dựng** (agent): dựng composition bằng ảnh đã vẽ, bản xem 720p, contact sheet; chủ kênh duyệt kịch bản và bản thử một lần trên bàn duyệt.

## Ranh giới nội dung (YMYL)

Theo `docs/video-giong-dieu.md`. Riêng từng chủ đề:

- **Rượu bia:** không nói "uống ít có lợi"; không nêu mức "an toàn"; nếu nhắc đơn vị cồn thì lấy theo WHO/Bộ Y tế, có nguồn.
- **Sỏi thận, bàng quang, thận mạn:** không khuyên mẹo dân gian (nước chanh trị sỏi...) trừ khi để nói "chưa có bằng chứng", có nguồn; thuốc chỉ nói "hỏi bác sĩ".
- **COPD:** hút thuốc là nguyên nhân chính, nói thẳng nhưng không trách người bệnh; khó thở cấp thì đi cấp cứu.
- **Tuyến giáp:** không tự uống hormone hay i-ốt bổ sung.
- **Trào ngược:** dấu hiệu báo động (nuốt nghẹn, nôn ra máu, sụt cân) phải đi khám; không nêu tên thuốc.
- **Da chống nắng:** chỉ số SPF và cách bôi theo hội da liễu có nguồn; không so thương hiệu.
- **Viêm ruột thừa:** đau bụng phải dưới tăng dần, sốt, nôn thì đi cấp cứu; không chườm, không tự uống thuốc giảm đau để chờ.
- **Đục thủy tinh thể:** không hứa kết quả mổ.
- **Loãng xương:** không nêu liều canxi/vitamin D cụ thể ngoài nguồn chính thống.
- **Ung thư gan:** nối V023 (viêm gan B) và V024 (gan nhiễm mỡ); không hứa chữa khỏi; nói tầm soát cho người có nguy cơ theo nguồn.
- **Ngưng thở khi ngủ:** ngáy to kèm ngừng thở, buồn ngủ ban ngày thì đi khám; không khuyên dụng cụ cụ thể.

Mỗi con số phải có nguồn uy tín (WHO, NIH/NIDDK, NHS, CDC, hội chuyên khoa, Bộ Y tế, tạp chí có bình duyệt). Điểm chỉ có một nguồn hoặc còn tranh luận thì ghi vào mục "Cần bác sĩ xác nhận".

## Đo

Như phase 3: trung vị phần trăm xem trung bình, lượt xem, lượt xem 3 giây/15 giây (Facebook), CTR ảnh bìa (YouTube, video dài) ở mốc 7 và 28 ngày, so với video 3D cùng khổ. Khuôn lai thắng nếu phần trăm xem trung bình cao hơn ít nhất 15 % và lượt xem không thấp hơn.
