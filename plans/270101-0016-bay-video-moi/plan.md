# Bảy video mới V070–V076 (01/01/2027)

Yêu cầu của chủ kênh (01/01/2027): sau khi xong V050, làm tiếp 2 video dài và 5 video ngắn. Hình 3D, ảnh AI hoặc kết hợp, tùy đánh giá. Người xem: người lớn tuổi, và người trên 30 tuổi quan tâm đến ung thư và sức khỏe. Đột quỵ là chủ đề được chú ý, có thể mở rộng.

Lệnh tạm ngưng video mới (26/12/2026) hết hiệu lực với bảy video này.

## Chủ đề

| Mã | Khổ | Chủ đề | Góc kể, chỗ khác với video đã có | Hình (đề xuất) |
|---|---|---|---|---|
| V070 | Dài 16:9 | Sau cơn đột quỵ: hồi phục và phòng lần hai | V038 nói nhận biết và cấp cứu; bài này nói những gì xảy ra sau đó, cho người bệnh và người nhà | Ảnh là chính, 3D cho não và mạch máu |
| V071 | Dài 16:9 | Tầm soát ung thư theo tuổi: 30, 40, 50, 60 | Gộp lịch theo tuổi và giới; chỉ theo bảng đã duyệt ở `docs/quy-tac-cong-cu-tam-soat.md` | Ảnh là chính, bảng lịch rõ số |
| V072 | Ngắn dọc | Tắm đêm có gây đột quỵ không? | Câu hỏi quen thuộc; nói đúng mức bằng chứng | Kết hợp |
| V073 | Ngắn dọc | Rung nhĩ: tim loạn nhịp và cục máu đông lên não | V036 nói cục máu đông nói chung | 3D cho tim và dòng máu |
| V074 | Ngắn dọc | Nhồi máu cơ tim: dấu hiệu và việc cần làm ngay | Chưa có | Kết hợp |
| V075 | Ngắn dọc | Tiểu đêm ở nam lớn tuổi: phì đại hay ung thư tuyến tiền liệt? | Chưa có | Ảnh |
| V076 | Ngắn dọc | Nhân tuyến giáp: khi nào cần lo? | V046 nói chức năng tuyến giáp | Ảnh |

## Tiêu chí chấp nhận

- Số liệu, tuổi, khoảng cách xét nghiệm và ngưỡng ghi rõ, kèm tên nguồn đã mở đọc được. Điểm chưa mở được nguồn phải ghi rõ để bác sĩ xem.
- YMYL: không hứa kết quả, không kể chuyện bệnh nhân như lời chứng, giọng trấn an, không nêu tên bác sĩ.
- Lời đọc tránh "mỗi 5 năm", "5 năm một lần" dễ bị giọng gộp thành "năm một lần"; phải nghe lại bằng Whisper.
- Không xoay ảnh (`parallax={false}`). Nhãn không bị tiêu đề, thẻ hay phụ đề che.
- Video dài: nhịp trung vị khoảng 4 giây, dừng khi sang chương, chủ thể không bị ép vào mép trên nền trống.
- Tối đa 2 USD tiền ảnh mỗi video.
- Không hẹn đăng, không tạo Release hay PR khi chủ kênh chưa duyệt.

## Các bước

1. Kịch bản kèm nguồn cho cả bảy video (đang làm, không cần GPU). Bản nháp ở `kich-ban/`.
2. Người điều phối rà kịch bản.
3. Đọc giọng, vẽ ảnh, dựng: sau khi V050 dựng xong, làm lần lượt vì dùng chung GPU.
4. Kiểm tra, đưa lên bàn duyệt.

Không làm chậm V045, V054 và V067–V069: các video này vẫn chờ chủ kênh xem V050.
