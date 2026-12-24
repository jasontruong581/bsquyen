# V055 "Ngưng thở khi ngủ": kế hoạch cảnh (chưa dựng code)

Khuôn lai ảnh AI, dọc 9:16 (1080x1920), `khuon: ngan-anh-ai` (tên tạm). Lời ở `script.json`, nguồn ở `NGUON.md`, ảnh ở `anh.json` (9 ảnh, một ảnh sửa từ ảnh gốc). Giọng điệu: `docs/video-giong-dieu.md` (chủ đề có đoạn hậu quả đột quỵ, nhồi máu ở s9: nghiêm, không SFX vui; s10 ngay sau là tin tốt).
Giọng VieNeu "Ngọc Linh": lời đọc 84,8 giây, tổng 87,2 giây (kể cả 2,4 giây màn kết), dưới 90 giây nên đăng được qua API Reels. Ngày đăng 30/03/2027 17:30. Mốc lấy từ `public/ngung-tho-khi-ngu/timeline.json`.

## Nhạc và SFX (đã ghi vào tệp nhận nhạc)

- Chỉ một bài `mystery-bazaar` (Kevin MacLeod, CC BY 4.0, 155 giây, vai "vì sao / giải thích", đủ dài cho cả video): `<Mix music="mystery-bazaar" />`. Caption đã có dòng ghi công. Không bài kết vì các bài sáng cho đoạn kết đã được các video khác nhận; nếu muốn có bài kết, chọn lại ở bước dựng sau khi đọc tệp nhận nhạc.
- Bài này cũng làm nhạc chính ở V049 (đăng 18/03, cách V055 sáu video) và V040: chấp nhận được theo quy tắc quay vòng (≥3 video xen giữa) nhưng nên cân nhắc đổi nếu có bài trống.
- SFX: `swoosh-core-01` ở 0,0; `riser-soft-01` ở 3,8 (cắt sang cảnh đêm); `window-open-01` cho chữ "NGƯNG THỞ KHI NGỦ" (8,7); `pop-01` nhãn "Lưỡi tụt ra sau" (14,9); `hard-pop-01` nhãn "Họng bị hẹp" (19,0); `thump-soft-01` một lần khi sóng âm ngừng (27,8); `pop-03` cho nhóm thẻ nguy cơ (36,0); `thump-soft-01` cho con số lớn (45,5); s9 chỉ im lặng hoặc `thump-soft-01` một lần (53,5); `chime-soft-01` mở tin tốt (58,2); `tick-core-01`, `tick-soft-01`, `tick-core-01` cho ba ô tick s12; `swell-heaven-01` mở s13 (79,1); `bell-low-01` sting kết (84,8).

## Cảnh theo giây

Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện). Điểm trỏ nhãn là phân số khung, ghi gần đúng, chốt khi có ảnh. Phụ đề y 1150–1300, hình chính y 250–1150.

| Giây | Cảnh | Hình và chuyển động |
|---|---|---|
| 0,0–3,8 | s1 | Móc câu: ảnh `05-sang-day-met-moi` (phòng buổi sáng, ly cà phê) đẩy chậm, tông xám mệt. |
| 3,8–7,3 | s1 | Cắt sang ảnh `01-phong-ngu-ban-dem` (người ngủ nhìn từ phía sau), máy đẩy chậm; "HƠI THỞ DỪNG" ở 6,3 s, nhịp thở của mảng sáng trên ảnh khựng lại một nhịp (lớp `glow` tắt rồi bật). Mốc cắt chốt theo chữ "Đôi khi". |
| 7,5–13,9 | s2 | Ảnh `02-duong-tho-khi-thuc` (mặt cắt đường thở, không khí chảy thông). Thẻ chữ lớn thứ nhất "NGƯNG THỞ KHI NGỦ" ở 8,7 s. Máy đẩy từ toàn cảnh vào vùng họng; glow xanh trắng chạy theo luồng khí. |
| 14,1–19,2 | s3 | Cắt sang ảnh `03-duong-tho-khi-ngu` (sửa từ `02`, cùng góc máy) bằng tia sáng quét: lưỡi và vòm họng sụp ra sau. Nhãn "Lưỡi tụt ra sau" ở 14,9 s trỏ vào lưỡi (~(0,45; 0,50)); từ 17,4 s glow cam hiện ở chỗ hẹp, nhãn "Họng bị hẹp" ở 19,0 s trỏ vào khe hẹp (~(0,52; 0,56)); nhãn kéo dài sang đầu s4 (end ~21,0). |
| 19,4–24,6 | s4 | Ảnh `04-nhin-doc-duong-tho-bi-hep` đẩy vào khe hẹp (cảm giác chui qua đường hầm). Thanh "oxy" 2D hạ xuống (không số) khi nói "thiếu oxy" ở 22,0 s (phụ đề nhấn "THIẾU OXY"). |
| 24,8–30,3 | s5 | Nền ảnh `01` mờ; sóng âm 2D: sóng to dập dềnh ("ngáy to", 26,6 s), phẳng lặng (ngừng thở, 27,8 s), rồi một nhịp bật lên (hổn hển, 28,2 s), vài chấm nhỏ cho tiếng khịt, tiếng sặc. Phụ đề nhấn "NGÁY TO + NGỪNG THỞ". |
| 30,6–34,6 | s6 | Nền ảnh `05`; bốn biểu tượng 2D hiện lần lượt (buồn ngủ, mệt, khó tập trung, đau đầu sáng); "BUỒN NGỦ BAN NGÀY" ở 31,3 s. |
| 34,8–41,9 | s7 | Nền ảnh `02` mờ 50%; sáu thẻ biểu tượng trung tính (cân nặng, cổ, tuổi, rượu bia, thuốc lá, gia đình) hiện lần lượt theo lời, "YẾU TỐ NGUY CƠ" ở 36,0 s; thẻ cuối "không thừa cân vẫn có thể bị" sáng lên ở ~40,3 s. Không dùng hình người thừa cân để chê. |
| 42,2–50,6 | s8 | Thẻ chữ lớn thứ hai "> 900 TRIỆU NGƯỜI" ở 45,5 s trên quả địa cầu 2D chấm sáng dần; dòng chữ nhỏ "ước tính, 30–69 tuổi, Lancet Respir Med 2019". Nền ảnh `01` mờ. |
| 50,9–57,8 | s9 | Ảnh `08-tim-va-nao` đẩy chậm, glow đỏ nhẹ ở động mạch cảnh; phụ đề nhấn "ĐỘT QUỴ · TIM · HUYẾT ÁP" ở 53,5 s. Nhân vật không có, không SFX vui. |
| 58,0–64,0 | s10 | Tin tốt: ảnh `07-do-giac-ngu-tai-nha` đẩy chậm, "CHẨN ĐOÁN ĐƯỢC" ở 59,0 s, `chime-soft-01` ở 58,2 s. |
| 64,3–72,4 | s11 | Sơ đồ 2D ba ô: "bác sĩ chọn cùng bạn" (kính lúp, không mặt); "cân nặng, thuốc lá, rượu bia" (ba biểu tượng); "không tự dùng thuốc ngủ" (dấu chặn). "HỎI BÁC SĨ" ở 66,4 s. Không tên dụng cụ, không cảnh máy cụ thể. |
| 72,6–78,8 | s12 | Ảnh `06-lai-xe-ban-dem` (góc nhìn tay lái), ba ô tick: ngáy to kèm ngừng thở; buồn ngủ ban ngày; buồn ngủ khi lái xe; "ĐI KHÁM" ở 75,8 s. |
| 79,1–84,8 | s13 | Ảnh `09-ngu-yen-binh-buoi-sang`, máy lùi chậm, ánh vàng tăng dần; câu kết và "Follow để hiểu rõ hơn về cơ thể mình nhé!". |
| 84,8–87,2 | kết | Màn thương hiệu 2,4 giây, dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: NHLBI/NIH, NHS, Lancet Respir Med 2019." |

## Lưu ý dựng

- Hai thẻ chữ lớn: "NGƯNG THỞ KHI NGỦ" (s2) và "> 900 TRIỆU NGƯỜI" (s8). Con số này là ước tính do hãng ResMed tài trợ (xem NGUON.md); nếu bác sĩ bỏ thì thay s8 bằng sơ đồ không số.
- Ảnh dùng lại: `05` (s1 và nền s6), `01` (s1, nền s5 và s8), `02` (s2 và nền s7).
- Ảnh `03` chỉ vẽ được sau khi `02` có file. Không vẽ mặt người bệnh; `01` và `06` chỉ thấy lưng, vai và tay.
- Kiểm tra trước khi xuất: nghe phát âm "oxy" ("ô xi"), "Follow"; số năm hai nghìn không trăm mười chín; amiđan đã bỏ khỏi lời.
