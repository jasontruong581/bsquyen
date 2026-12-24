# V051 "Bàng quang giữ nước tiểu thế nào?": kế hoạch cảnh (khuôn lai ảnh AI, dọc 1080x1920)

Mốc giây theo `public/bang-quang/timeline.json` (giọng Ngọc Linh, tạo 24/12/2026): tổng 82,0 giây (lời đọc đến 79,6 giây + 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels.
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, lề phải chừa 160 px, từ y 1450 trở xuống là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa". Thẻ chữ lớn tối đa 2: dùng ở s9 ("KHÔNG TIỂU ĐƯỢC: CẤP CỨU") và s10 ("TIỂU RA MÁU: ĐI KHÁM"); các `tu_khoa` còn lại là huy hiệu nhỏ. Bốn bước (huy hiệu "1. CHỨA", "2. BÁO ĐẦY", "3. GIỮ CỔNG", "4. XẢ") gắn thanh bước nhỏ ở mép trên khung, bước hiện tại sáng lên.

Ảnh ở `anh.json`. Ảnh khó vẽ thử trước: `02-he-tiet-nieu` (đúng hai thận, hai niệu quản, một bàng quang), `05-co-that-dong` (cơ thắt ở cổ bàng quang), `06-co-that-mo-xa` (dùng `from` 05, cần vẽ hai lượt). Ảnh 07 cũng dùng `from` (từ 03).

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 7,2 | `01-bang-quang-qua-bong` | đẩy vào 1,05 đến 1,3, ánh sáng nổi trên vỏ bóng; lớp sáng hổ phách nhẹ bên trong | móc câu: phụ đề từ giây 0, huy hiệu "NHỊN MÀ KHÔNG RÒ" 1,1; `swoosh-core-01` ở 0,0; `pop-01` lúc 2,8 khi nói "Bàng quang" |
| s2 | 7,5 đến 14,4 | `02-he-tiet-nieu` | lùi ra 1,3 về 1,0 rồi đẩy nhẹ xuống bàng quang; nhãn gạch nối "Bàng quang" 7,6, "Thận" 12,4, "Ống dẫn niệu" 13,3 | nhãn đặt hai bên cho khỏi chồng; `pop-01`, `pop-03`, `click-01` đổi nhau |
| s3 | 14,7 đến 22,7 | `03-thanh-bang-quang-gian` (cảnh phụ: `09-nuoc-tieu-xuong-bang-quang` ở 14,7 đến 16,0 nếu thấy hợp) | đẩy ra rồi vào 1,0 đến 1,25, thành giãn dần; nhãn "Thành bàng quang" 16,2 | huy hiệu "1. CHỨA" 15,3; `swoosh` nhẹ khi giãn; bước 1 sáng |
| s4 | 22,9 đến 27,7 | `04-tin-hieu-len-nao` | lia từ bàng quang lên não theo dây thần kinh (tia sáng chạy lên); nhãn "Tín hiệu lên não" 26,2 | huy hiệu "2. BÁO ĐẦY" 23,5; `ping-01` khi tín hiệu tới não |
| s5 | 28,0 đến 35,9 | `05-co-that-dong` | đẩy vào 1,1 đến 1,4 vào vòng cơ; nhãn "Niệu đạo" 30,4, "Cơ thắt" 31,2 | huy hiệu "3. GIỮ CỔNG" 28,8; `snap-fit-01` lúc 31,2 khi cơ siết; có thể thêm biểu tượng cổng 2D mờ phủ lên vòng cơ |
| s6 | 36,2 đến 41,1 | `05-co-that-dong` (lùi ra, lia sang bên) | lùi ra 1,3 về 1,05 | câu đùa nhẹ về buổi họp được phép (cơ chế); không nhãn mới; `tick-soft-01` |
| s7 | 41,4 đến 48,9 | `06-co-that-mo-xa` | đẩy vào 1,05 đến 1,3 theo dòng nước tiểu đi xuống; từ 44,5 cơ thắt mở, từ 45,8 thành co bóp (có thể nhịp rung nhẹ 0,3 giây) | huy hiệu "4. XẢ" 42,0; `swoosh-core-01` lúc 47,2 khi dòng chảy ra; `chime-soft-01` cuối bước 4 |
| s8 | 49,2 đến 61,1 | `07-bang-quang-qua-cang` (từ 54,0), trước đó giữ `06-co-that-mo-xa` hoặc `01-bang-quang-qua-bong` lúc 49,2 đến 54,0 | từ 54,0 chuyển sang 07, đẩy 1,0 đến 1,25, lớp sáng cam nhạt tại thành mỏng khi nói "làm yếu cơ" | huy hiệu "ĐỪNG NHỊN QUÁ LÂU" 54,9; giọng nhẹ, không hù; `thump-soft-01` ở 54,9; sau 60,2 ("Buồn thì nên đi") hạ nhịp |
| s9 | 61,3 đến 67,0 | `08-dau-bung-duoi` | lia chậm bụng dưới, đẩy 1,05 đến 1,2, lớp sáng đỏ nhạt | **thẻ chữ lớn #1** "KHÔNG TIỂU ĐƯỢC: CẤP CỨU" lúc 66,0 (đủ lớn, giữ tối thiểu 2,5 giây); `harp-sweep-01` lúc 61,3 chuyển nhạc sáng |
| s10 | 67,2 đến 72,8 | lưới dấu hiệu 2D (không ảnh AI) | bốn biểu tượng nét đơn giản: tiểu buốt, tiểu ra máu, tiểu không hết, tiểu nhiều lần; hiện lần lượt 67,5 / 68,4 / 69,0 / 70,3 | **thẻ chữ lớn #2** "TIỂU RA MÁU: ĐI KHÁM" 68,4 (hoặc để thẻ này thành tiêu đề của lưới); `pop-01`, `pop-03`, `click-01`, `hard-pop-01` đổi nhau |
| s11 | 73,1 đến 79,6 (+2,4 kết) | `01-bang-quang-qua-bong` (lặp lại, lùi ra) rồi màn kết thương hiệu | lùi ra 1,3 về 1,05, mờ sang màn kết lúc 79,6 | phụ đề cuối "Follow để hiểu rõ hơn về cơ thể mình nhé!" (77,6 đến 79,6); `swell-heaven-01` sting kết; dòng "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." |

## Nhạc và SFX

- Nhạc chính `sincerely` (Kevin MacLeod, CC BY 4.0, đã có dòng ghi công trong caption `post.json`) từ 0,0; bài kết `just-keep-walking` (Mixkit, không ghi công) vào từ giây 61,0 để sáng lên đúng lúc lời chuyển sang việc nên làm (`musicEnd="just-keep-walking" musicEndAt={61}`, chéo 1,5 giây; bài dài 100 giây, đủ phủ đến 82,0).
- Khớp quy tắc không lặp: `sincerely` ở V037 và V044 (cách 7 video); `just-keep-walking` ở V037, V041 và V047 (cách 4 video).
- `sincerely` nằm ở `video/public/music/` (đã commit); `just-keep-walking` ở `audio-local/music/` trên máy dựng (không commit).

## Điểm cần chú ý khi dựng

- Không có nhân vật hoạt hình; câu về "buổi họp" chỉ là lời đọc, không vẽ người.
- Giữ nhãn giải phẫu đúng: một cặp thận, một cặp ống dẫn niệu, một bàng quang, một niệu đạo. Ảnh nào sai thì xóa và vẽ lại, bác sĩ duyệt trước khi đăng.
- Nghe lại giọng đọc: "niệu đạo", "cơ thắt", "ống dẫn niệu". Chưa nghe được ở đợt này.
