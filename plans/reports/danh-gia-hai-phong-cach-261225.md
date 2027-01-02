# Tự đánh giá chất lượng video: 3D và lai ảnh AI (25/12/2026)

Số đo: `tu-danh-gia-cong-cu-va-so-lieu-261225.md` (21 video V035–V055, công cụ ở nhánh `feat/video-tu-danh-gia`).
Phần chấm điểm dưới đây do người điều phối xem lưới khung hình theo cảnh (`scratchpad/danh-gia/<id>/luoi-*.jpg`, `dau-video.jpg`) của V041, V049, V037, V054 cùng tấm tổng quan V043, V045, V050. Phần tiếng dựa trên chép lời Whisper + tách giọng Demucs, không phải nghe bằng tai.

## Kết luận

- Tiếng của hai phong cách ngang nhau và đều đạt. Không tìm thấy chỗ nào nhạc hay SFX che giọng.
- Lai ảnh AI thắng rõ về lượng thông tin trên hình (nhãn chỉ đúng chỗ, các bước, biểu tượng), độ thật của giải phẫu và chi phí (khoảng 0,19 USD mỗi video ngắn).
- 3D thắng rõ về độ sống động: chuyển động gấp khoảng 3,4 lần.
- Với video dài, lai ảnh AI hơn hẳn kiểu phẳng nền be của V037/V038 (trống 67 % so với 33 %, không có lần đổi cảnh nào trong 7 phút).
- Đề xuất: dùng lai ảnh AI làm hướng chính cho video bệnh và video dài, nhưng thêm chuyển động; giữ 3D cho video ngắn kể quá trình (lắp ráp, dòng chảy). Quyết định cuối vẫn theo tỉ lệ xem sau 2 tuần đăng.

## Điểm (1–5)

| Tiêu chí | 3D ngắn | Lai ngắn | Dài kiểu phẳng (V037/38) | Lai dài |
|---|---|---|---|---|
| 3 giây mở đầu | 3 | 3 | 2 | 2 |
| Hình nói đúng điều lời đang nói | 3 | 5 | 3 | 4 |
| Chữ dễ đọc trên điện thoại | 4 | 3 | 2 | 3 |
| Chuyển động, độ sống | 5 | 2 | 1 | 2 |
| Độ hoàn thiện (lỗi hình) | 3 | 4 | 3 | 4 |
| Tiếng (giọng rõ, mix) | 4 | 4 | 4 | 4 |
| Chi phí, thời gian làm | 2 | 5 | 3 | 5 |
| **Tổng /35** | **24** | **26** | **18** | **24** |

## Số đo chính (trung vị)

| | 3D ngắn | Lai ngắn | Dài phẳng | Lai dài |
|---|---|---|---|---|
| Đổi cảnh mạnh / phút | 1,4 | 6,6 | 0 | 5,1 |
| Chuyển động | 4,22 | 1,41 | 0,88 | 1,28 |
| Trống trung vị | 49 % | 31 % | 67 % | 36 % |
| Khung trống > 40 % | 72 % | 29 % | 95 % | 37 % |
| Giọng hơn nền | 19,2 dB | 22,3 dB | 21,3 dB | 22,5 dB |
| WER giọng tách | 10,7 % | 7,9 % | 7,8 % | 9,8 % |

## Nhận xét bằng mắt

**3D (V041):** máy quay bay vào giọt máu, có chiều sâu, thấy được "phim". Nhưng nhiều khung chỉ là cận cảnh hồng cầu giống nhau, có vài khung mờ nhoè không nhìn ra gì ("Họ hiếm lắm", đoạn đếm 1:600–700). Cảnh "~120 ngày" có texture vỡ điểm ảnh ở góc trên trái. Nhãn ít, nên hình chủ yếu minh họa không khí, ít giải thích. Các video 3D cũ (V035–V040) trống 46–62 %.

**Lai (V049, V054, V043):** hình giải thích được: chấm đỏ đúng chỗ đau, thanh bước 1–4, thẻ biểu tượng, so sánh trước–sau. Điểm yếu:
- Ảnh gần như đứng, chỉ trôi nhẹ; 3 giây đầu không đổi hình ở 19/21 video (cả hai phong cách).
- Chữ trong thẻ nhỏ, có chỗ xuống dòng xấu ("ỐNG NHỎ CỠ NGÓN / TAY", "THẦN KINH BÁO MƠ / HỒ").
- Nhãn mờ còn sót lại khi chuyển cảnh ("Ruột thừa", "màng lót thành bụng" ở V049; "Phân giải và dự trữ…", "Bắc Mỹ" ở V054).
- V054 dùng lại cùng một ảnh gan cho khoảng 6/20 khung trong lưới đầu — lặp.
- Màn kết nền kem đổi tông đột ngột so với nền đỏ rượu.

**Dài kiểu phẳng (V037):** rõ ràng, thân thiện, nhưng nền be trống, phụ đề chữ mảnh không nền khó đọc trên điện thoại, bảng chỉ đường bị cắt ở mép khi máy quay trượt ("…ơ thể phải trả giá", "o bóp", "20 trên 80").

**Tiếng:** LUFS −14, đỉnh ≤ −1,1 dBTP, không chạm trần, không khoảng lặng lạ, giọng hơn nền 15–25 dB. Các chỗ lệch lời đều do Whisper (bỏ đoạn, chép chữ Anh, tự bịa câu kết "cảm ơn các bạn đã theo dõi" ở chỗ lặng cuối), không phải do giọng hay nhạc. Chưa đo được ngữ điệu và chỗ ngắt nghỉ của giọng TTS.

## Việc nên làm cho khuôn lai (theo thứ tự lợi ích)

1. Thêm chuyển động cho ảnh: tách lớp theo bản đồ độ sâu (parallax 2.5D), đường phát sáng chạy, mũi tên chảy, nhịp đập — mục tiêu chuyển động ≥ 2,5.
2. Mở đầu: đổi hình hoặc zoom mạnh trong 1,5 giây đầu, có một dòng chữ to nêu câu hỏi.
3. Cỡ chữ tối thiểu cho thẻ (≥ 34 px ở 1080 khổ dọc), cấm xuống dòng một từ.
4. Xoá hẳn nhãn cũ khi chuyển cảnh (không để mờ dần chồng lên).
5. Không dùng cùng một ảnh quá 2 cảnh liền; video dài cần thêm 3–4 ảnh (+0,07 USD).
6. Màn kết giữ tông nền đỏ rượu.

## Hạn chế

- Không nghe được bằng tai; điểm "tiếng" dựa trên số đo.
- Chấm bằng mắt trên lưới khung, không xem chuyển động liên tục.
- Chưa có số liệu người xem thật của video lai (chưa đăng).
