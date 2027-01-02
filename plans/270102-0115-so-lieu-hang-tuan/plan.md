# Kế hoạch: mỗi tuần kéo số liệu, chọn hướng rồi mới làm video

Trạng thái: đang làm. Chủ kênh chốt ngày 02/01/2027: lượng video đã đủ, sửa xong các video đang dở thì không mở video mới cho tới khi có số liệu; kéo số liệu thứ Tư hàng tuần, tối thứ Tư, Năm, Sáu làm video mới theo số liệu.

## Kết quả cần có

Mỗi video mới từ nay có một lý do lấy từ số liệu, và tuần sau kiểm được lý do đó đúng hay sai.

## Nhịp mỗi tuần

| Khi nào | Ai | Việc |
|---|---|---|
| Sáng thứ Tư | GitHub | Mở issue "Báo cáo kênh tuần …" cho tuần thứ Hai–Chủ nhật vừa xong |
| Tối thứ Tư | Claude, chủ kênh | Claude đọc các issue gần nhất, viết một trang phân tích và đề xuất 2–3 chủ đề; chủ kênh chọn; Claude viết kịch bản để duyệt |
| Tối thứ Năm | Claude | Đọc giọng, làm hình, dựng |
| Tối thứ Sáu | Chủ kênh, Claude | Xem bản dựng, sửa, duyệt, hẹn đăng |

## Trang phân tích tối thứ Tư trả lời năm câu

1. Mẫu đã đủ lớn chưa: từ 1.000 lượt xem và 10 video có từ 10 lượt xem. Chưa đủ thì ghi rõ và chỉ nêu dấu hiệu, không kết luận.
2. Video dài hay ngắn, ảnh AI hay 3D giữ người xem tốt hơn (phần trăm xem trung bình, đăng ký trên 1.000 lượt xem).
3. Chủ đề nào được tìm kiếm (từ khoá ở mục 4 của báo cáo) và nhóm tuổi nào xem.
4. Người xem bỏ đi ở đoạn nào của video, để sửa mở đầu.
5. Cùng một video, Facebook hay YouTube tốt hơn.

Mỗi chủ đề đề xuất ghi: số liệu nào dẫn tới, chỉ số nào cần đạt, và xem lại vào tuần nào.

## Quy tắc quyết định

- Một tuần chỉ để nghi ngờ, từ 4 tuần mới đổi hướng.
- So video cùng số ngày đã đăng, không so video mới với video cũ.
- Trong giai đoạn mẫu nhỏ: giữ tỉ lệ dài và ngắn như hiện tại, mỗi tuần chỉ đổi một thứ.

## Các bước

- [x] Chuyển báo cáo sang thứ Tư: nhánh `ci/bao-cao-kenh-thu-tu`. Chờ merge trước tối thứ Ba 05/01 để chạy từ thứ Tư 06/01.
- [ ] Thứ Tư 06/01: trang phân tích đầu tiên. Chạy thử lúc 01:10 ngày 02/01 đã có số liệu thật: 2.034 lượt xem YouTube, mới từ 2 Shorts (vi khuẩn HP 1.095 lượt, xem 44%; nuốt nghẹn 939 lượt, xem 51%), 96% đến từ khung Shorts. Mẫu vẫn nhỏ vì chỉ 2 video có từ 10 lượt xem.
- [ ] Gắn nhãn dạng hình (ảnh AI, 3D, kết hợp) cho từng video để trả lời câu 2. Báo cáo hiện chỉ chia theo loạt video. Làm sau khi có đủ lượt xem để so.
- [ ] Khoảng 03/02, sau 4 báo cáo: quyết định hướng đầu tiên.

## Rủi ro

- Ảnh bìa: tỉ lệ bấm không lấy được qua API, chủ kênh xem trong YouTube Studio.
- Token YouTube cấp lại ngày 02/01 đã chạy thử, đọc được Analytics. Nếu token hỏng, job tự mở issue báo lỗi.
