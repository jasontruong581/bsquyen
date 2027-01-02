# Nghiên cứu video mẫu "bẻ cổ gây đột quỵ" (kênh TBM): có làm được không (23/12/2026)

Chỉ nghiên cứu, chưa làm gì. Tệp mẫu: `C:\Users\Admin\.claude\uploads\bb3a8a71-3339-5863-89b4-d7bdf0080e69\481699fa-FDown.vn_Tai_video_Facebook_720p_HD_6c47.mp4` (59,8 giây, dọc 720x1202, 30 khung/giây, tiếng Anh).

## Video được làm thế nào

Video có khoảng 20 cảnh, mỗi cảnh 2–3 giây, kể một mạch: bẻ cổ, động mạch đốt sống, bóc tách lớp áo trong, cục máu đông, tế bào não chết, dấu hiệu cần đi cấp cứu, lời khuyên. Có ba loại hình:

1. **Ảnh y khoa tả thực tạo bằng AI rồi cho chuyển động bằng AI (image-to-video)**, chiếm khoảng 75% thời lượng: người nhìn từ sau lưng với cột sống cổ phát sáng đỏ, não và mạch máu, lòng mạch có hồng cầu, cục máu đông, mạng nơ-ron. Chuyển động trong mỗi cảnh nhỏ (đẩy máy chậm, tay đưa lên, cục máu đông nhích), nhìn đúng kiểu clip từ ảnh của các công cụ như Kling, Veo hay Hailuo.
2. **Đồ hoạ 2D**, khoảng 15%: mặt cắt động mạch có ba lớp, lớp trong bong ra, "máu trong thành mạch", "lòng mạch hẹp"; một thẻ chữ lớn "ARTERIAL DISSECTION".
3. **Lớp chữ ghép khi dựng**: nhãn có đường gạch nối (VERTEBRAL ARTERIES, CLOT), mũi tên cong, lưới 6 biểu tượng dấu hiệu, phụ đề nhỏ ở đáy và logo ở góc. Giọng đọc tiếng Anh kiểu TTS, nhạc nền nhẹ.

## Điểm cần chú ý

- **Giải phẫu sai trong ảnh AI.** Động mạch đốt sống chạy ngoài thân đốt sống (thật ra nó đi trong lỗ mỏm ngang), thân não và tiểu não méo, một bên não có mảng bạc màu vô lý. Người xem phổ thông không thấy, nhưng với kênh của bác sĩ thì đây là rủi ro uy tín. Repo cũng quy định ảnh AI phải ghi "Ảnh minh họa".
- Đồ hoạ 2D và lớp chữ đơn giản: pipeline Remotion hiện có làm được ngay, đẹp tương đương.
- Phần khó là vẻ tả thực. three.js với mô hình BodyParts3D đẹp sạch nhưng vẫn ra "mô hình 3D", không ra "ảnh minh hoạ y khoa".

## Ba hướng làm

| Hướng | Cách làm | Giống mẫu | Khó | Cần thêm |
|---|---|---|---|---|
| A. Giữ pipeline hiện tại | Cảnh 3D BodyParts3D làm chất liệu ướt và đèn viền đỏ cho gần tông, đồ hoạ 2D và lớp chữ như mẫu | 50–60% | Thấp | Không |
| B. Lai (đề xuất thử) | Khoảng 6–10 cảnh ảnh AI tả thực (tạo ảnh rồi cho chuyển động bằng AI), phần còn lại (sơ đồ, nhãn, biểu tượng, phụ đề, giọng VieNeu) dựng bằng Remotion như cũ | 80–90% | Trung bình | Tài khoản dịch vụ tạo ảnh/video có API, bác sĩ duyệt từng ảnh về giải phẫu |
| C. Làm hệt mẫu | Gần như toàn bộ cảnh từ ảnh AI | 95% | Trung bình, tốn tiền mỗi video | Như B, số clip gấp đôi |

Mỗi video kiểu B cần khoảng 8–12 ảnh và từng ấy clip 3–5 giây, tính cả số lần tạo lại vì giải phẫu sai. Máy hiện **chưa có khoá API** của dịch vụ tạo ảnh hay video nào. Giá phụ thuộc dịch vụ chọn, cần tra lúc quyết định.

## Đề xuất

Làm thử một video ngắn theo hướng B với đúng chủ đề này ("Bẻ cổ có gây đột quỵ không?"), vì chủ đề hợp kênh và có nguồn y khoa rõ. Trước đó cần chốt: dịch vụ tạo ảnh/video nào, ngân sách mỗi video, và bác sĩ đồng ý duyệt ảnh AI. Nếu chưa muốn tốn tiền thì làm hướng A trước để đo người xem có thích chủ đề không.

## Câu hỏi chờ chủ kênh

- Có chấp nhận ảnh AI tả thực (ghi "Ảnh minh họa") trên kênh của bác sĩ không?
- Có sẵn sàng mở tài khoản trả phí cho dịch vụ tạo ảnh/video không, và ngân sách mỗi video là bao nhiêu?
