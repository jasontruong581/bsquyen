# Góp ý đạo diễn hình ảnh: V056 "Ung thư máu" (bản 178 ca)

Ngày 26/12/2026. Chỉ góp ý, không sửa code, không render, không vẽ ảnh.

Đã xem: bản 1080p mới (492 s, 30 fps, 5,4 Mbps), bản xem 960x540, bản cũ 1080p. Cách xem: lưới 1 khung/6 s cả bài, 2 khung/giây cho 0–30 s, 5–6 khung/giây ở các đoạn 0:00–0:02, 0:28–0:32 và 6:15–6:19, crop 1:1 từ bản 1080p ở 0:00, 0:29, 0:30,5, 4:30 và 6:17, so với ảnh gốc `22-pho-dong.png` (crop phóng 2 lần) và bản độ sâu của nó. Có đo nhịp cắt (phát hiện cảnh bằng ffmpeg) và đo "năng lượng chuyển động" (trung bình độ lệch điểm ảnh giữa hai khung liền nhau, ảnh xám 320x180). Khung nháp nằm ở `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\dao-dien-v056\` (tệp `dd-*`).

**Kết luận chung:** tôi đồng ý với điểm 5/10 của chủ kênh. Ảnh gốc đẹp, màu thống nhất, thẻ chữ sạch. Ba thứ làm hỏng video là: shader parallax xé mép vật (đây chính là chỗ "xoay bị nhòe"), máy chạy nhanh gấp khoảng 2 lần một chuyển động Ken Burns êm, và nhịp cắt 2,6 s có chớp sáng ở cả 176 lần cắt. Sửa ba thứ này chỉ cần render lại, không tốn ảnh. Làm thêm phần bố cục và thay ảnh lót thì video có thể lên 8/10.

---

## 1. Điểm từng hạng mục

| Hạng mục | Điểm | Bằng chứng chính |
|---|---|---|
| Độ nét và chất lượng ảnh | 4 | 0:29–0:31: mép quần và túi bị xé, có viền đôi. 0:00–0:55 s: khung cận phóng khoảng 3 lần, vân xương bị bết. 6:17: đất ở tiền cảnh mầm cây bị kéo thành vệt. Ảnh gốc ở cùng độ phóng 2 lần vẫn sạch, nên lỗi do dựng chứ không do ảnh. |
| Chuyển động máy và parallax | 3 | Năng lượng chuyển động trung vị là 1,65, gấp 2 lần mức 0,82 của Ken Burns 2 %/s chạy trên cùng ảnh chợ. Riêng ca chợ đo được 1,86. Lớp sâu đung đưa qua lại theo hình sin, mỗi ca một hướng khác nhau. |
| Nhịp cắt và chuyển cảnh | 4 | 176 lần cắt, trung vị 2,6 s. 15 ca ngắn hơn 1,5 s, 79 ca ngắn hơn 2,5 s. Đoạn 0:08–0:15 cắt mỗi 1,3–2 s. Lần cắt nào cũng có chớp kem 0,3 nên khung đầu ca bị bạc màu (thấy rõ ở 0:13 và 0:29). |
| Bố cục khung | 5 | Lớp tối bên thẻ che 58 % khung, cộng thêm dải tối một phần ba dưới có sẵn trong ảnh, nên nhiều khung có hơn 40 % diện tích là nền tối. Điều này vi phạm mục 7 trong `docs/video-giong-dieu.md`. Ví dụ: 0:24–0:28 người ôm đầu bị che nửa, 1:36 nửa dưới khung để trống, 7:12 mâm cơm bị che nửa. Phụ đề nằm đúng chỗ, đọc rõ. |
| Thẻ chữ và kiểu chữ | 7 | Chữ sắc, thứ bậc rõ, số lớn màu hổ phách đẹp (1:36 "hơn 480.000"). Có vài khối liệt kê 4–8 dòng, như phần yếu tố nguy cơ hai cột, đọc như slide. Ba lớp chữ cùng lúc (thẻ, phụ đề, nguồn) hơi dày. |
| Độ khớp hình với lời | 6 | Phần lớn minh hoạ sát lời. Nhưng ảnh lót bị lặp nhiều: `10-ban-kham-huyet-hoc.png` (bàn trống, kẹp giấy trắng) 9 ca, `33-ban-ho-so.png` 3 ca, `09-ong-mau-xet-nghiem.png` 8 ca. Cả hai ảnh bàn đều không nói gì về nội dung. |
| Nhất quán màu và phong cách | 7 | Tông đỏ rượu đồng đều, ảnh chụp thật và ảnh vi thể 3D ăn khớp nhau. Nhược điểm: 8 phút gần như cùng một độ tối đỏ nên dễ mỏi mắt, thiếu khoảnh khắc sáng để nghỉ mắt. |
| Đoạn mở đầu | 4 | 0:00–0:55 s là khung cận mềm, sau đó lùi nhanh. Tiêu đề "Ung thư máu là gì?" nằm đè lên vân xương rối. 0:08–0:12 là nến và hoa cúc trắng, biểu tượng tang lễ, đặt ngay giây thứ 8. Phần hé lộ 3 câu hỏi ở 0:09–0:15 có cấu trúc tốt nhưng cắt quá vội. |
| Cảm giác chuyên nghiệp chung | 5 | Nhìn từng khung tĩnh thì đẹp. Khi chạy thì bị rung lắc, nhòe và chớp liên tục, nên trông giống hiệu ứng tự động hơn là có người dựng. |

Một phát hiện quan trọng: **bản cũ và bản mới có năng lượng chuyển động gần như bằng nhau** (trung vị 1,62 so với 1,65). Lần trước chủ kênh thấy "không chuyển động" không phải vì máy chạy ít. Lý do là mỗi ảnh đứng quá lâu và chỉ đung đưa qua lại, nên người xem không thấy thông tin mới. Bản mới cắt nhanh hơn nhưng vẫn giữ kiểu đung đưa đó, nên lỗi xé mép hiện ra ở nhiều ảnh hơn. Hướng sửa đúng là máy chạy ít mà chắc, cảnh dài khoảng 4 s, và mỗi lần cắt mang một thông tin mới.

## 2. Nguyên nhân gốc của "xoay bị nhòe"

Code không có lệnh xoay nào: không file nào trong `canh-lai/*.tsx` dùng `rot:`. Thứ người xem thấy như "xoay" là lớp parallax: tiền cảnh và hậu cảnh trượt ngược chiều nhau theo hình sin, kèm phóng lệch theo độ sâu. Có bốn nguyên nhân cộng lại, xếp theo mức nặng:

1. **Biên độ parallax quá lớn, gần gấp đôi mặc định.** `nhip.tsx:94` đặt `parallax={nghiem ? 0.07 : 0.1}`, trong khi mặc định `BIEN_DO_MAC_DINH = 0.055` (`canh-anh.tsx:93`). Trong shader (`lop-sau.tsx:113–117`), độ dịch là `uLech * (độ sâu − 0,45)`. Với biên độ 0,1, vật gần nhất lệch so với vật xa nhất tới 10 % bề rộng ảnh, tức khoảng 150 px ảnh gốc hay khoảng 300 px trên khung 1080p ở độ phóng 2 lần. Parallax 2.5D làm chuyên nghiệp thường chỉ lệch khoảng 1–2 %.
2. **Lớp sâu đung đưa hình sin và có thêm phóng lệch theo độ sâu.** `canh-anh.tsx:163` dùng `lech = bienDo * sin(now*1.7 + hat)`, chu kỳ 3,7 s, nên trong một ca 2,6 s lớp sâu kịp đi gần trọn một nhịp tới rồi lui. `canh-anh.tsx:165` dùng `tiaz = 0.08*(p−0.5)*…*(0.1/0.055)`, làm tiền cảnh và hậu cảnh phóng lệch nhau khoảng ±7 % trong một ca, nên mặt phẳng ảnh trông như bị bẻ cong. Thêm "máy thở" ở `canh-anh.tsx:150–155` (phóng ±1,4 %, lắc x/y). Ba chuyển động này cộng lại tạo cảm giác ảnh đang vặn và xoay.
3. **Shader xé mép ở chỗ độ sâu thay đổi đột ngột.** Đây là chỗ chủ kênh thấy ở 0:29. Bản độ sâu của `22-pho-dong` có viền người cắt rất sắc so với nền (người sáng, nền tối). Khi lớp người trượt đi, phần nền bị lộ ra không có dữ liệu, nên shader kéo dãn điểm ảnh lân cận thành vệt. Bước "nở độ sâu" `NO_NGOAI 5.0` và `NO_TRONG 2.5` (`lop-sau.tsx:74–75, 92–101`) lại kéo luôn một dải nền vài điểm ảnh đi theo người, tạo viền đôi. Crop 1:1 ở 0:29 và 0:30,5 cho thấy mép phải ống quần bị răng cưa và nhân đôi, túi cam bên trái có hai đường viền, nền bên phải cánh tay có vệt sọc. Ảnh gốc crop phóng 2 lần ở cùng chỗ thì sạch hoàn toàn. Ảnh phẳng chụp từ trên xuống (4:30, túi truyền và ống tiêm) chỉ có bóng ma nhẹ ở mép ống tiêm. Vì vậy lỗi nặng nhất ở ảnh có người, tay, cây, đám đông và vật mảnh đứng trước nền xa.
4. **Phóng ảnh quá tay làm ảnh mềm.** Ảnh 1536 px phủ khung 1920 px là đã phóng 1,25 lần. Nhân thêm `PHONG_THEM = 1.09` (`canh-anh.tsx:95`), thêm mức tối thiểu `sMin = 1.2` khi có thẻ (`nhip.tsx:88`) và mẫu máy 1,16–1,4 (`nhip.tsx:21–28`), tổng độ phóng thường rơi vào khoảng 1,6–2,0 lần. Ở 0:00–0:55 s, khung cận mở đầu `boost 2.1` (`canh-anh.tsx:96–97, 142`) đẩy lên khoảng 3 lần. Mỗi điểm ảnh gốc phải trải ra 2–3 điểm ảnh khung, nên trông mềm như tranh vẽ.
5. **Bản xem chỉ có 415 kbps ở 960x540**, nên khi nén còn bết thêm nữa (đã so cùng khung 0:29). Đây không phải nguyên nhân gốc, vì bản 1080p vẫn xé mép, nhưng nó khiến chủ kênh thấy nhòe nặng hơn thực tế.

Ngoài ra, ba video dài cùng khuôn còn đặt parallax mạnh hơn V056: V067 dùng `0.16` (`.worktrees\v067\video\V067 - 2026-12-26 - sot-xuat-huyet\canh-lai\chung.tsx:64`), V068 dùng `0.15` (`...\v068\...\canh-lai\chung.tsx:216`), V069 dùng `0.1` (`...\v069\...\canh-lai\chung.tsx:53`). Nếu không sửa thì cả ba sẽ bị cùng lỗi, nặng hơn.

## 3. Danh sách sửa, xếp theo tác động

| # | Làm gì | Tham số đề xuất | Chi phí | Phạm vi |
|---|---|---|---|---|
| 1 | **Tắt parallax mặc định, bỏ đung đưa sin và máy thở** | `parallax=false` cho mọi ca. Chỉ bật cho ảnh có độ sâu đơn giản (vi thể tế bào, xương, phong cảnh, ảnh chụp từ trên xuống), biên độ ≤ 0,012, độ lệch đi một chiều tuyến tính từ −a tới +a trong cả ca (không dùng sin), `tiaz = 0`. Bỏ "thở" hoặc hạ còn ±0,3 %. Ảnh có người, tay, cây hoặc đám đông thì không bao giờ bật. Khi parallax tắt, `PHONG_THEM` = 1,0. | Chỉ render lại | Khuôn chung (`canh-anh.tsx`) và V056, V067, V068, V069 |
| 2 | **Máy chậm và chỉ một kiểu chuyển động mỗi ca** | Đẩy hoặc lùi 1,5–3 %/s, tức ca 4 s đi từ 1,04 lên 1,12, chênh tối đa 0,10. Lia ngang ≤ 2,5 % bề rộng khung mỗi giây, tổng ≤ 0,06. Không xoay. Mỗi ca chỉ đẩy hoặc chỉ lia, không cộng cả hai với parallax. Đường cong tuyến tính hoặc ease nhẹ, để không có đỉnh tốc độ giữa ca. Hai ca liền nhau không lia ngược chiều. Độ phóng tối đa 1,15 (tổng ≤ 1,45 lần nếu chưa nâng độ phân giải). | Chỉ render lại | Khuôn (`MAU_MAY` nên chuyển vào `src/common`) |
| 3 | **Nhịp khoảng 4 s và bỏ chớp** | Trung vị 4,0 s, trung bình 4,0–4,5 s, tối thiểu 2,5 s, tối đa 7 s (thẻ số có hoạt ảnh dựng dần được 8 s), khoảng 110–125 ca cho 492 s. Mỗi chương được tối đa một chuỗi dồn 3–4 ca 1,5–2 s, chỉ khi lời đang liệt kê (ví dụ các dấu hiệu). Bỏ hẳn `Choang`. Trong một chương dùng cắt thẳng, cắt trong khoảng nghỉ của câu (giữ lùi 0,12 s như `mw`). Chuyển chương dùng hòa tan 8–10 khung hoặc chìm tối 12 khung, có thể kèm một tiếng whoosh nhẹ. | Chỉ render lại (sửa danh sách ca) | V056 riêng (danh sách ca); khuôn (`Chuoi`, `Choang`) |
| 4 | **Nâng độ phân giải ảnh 2 lần** | Real-ESRGAN (bản ncnn-vulkan chạy được trên RTX 2060), 1536x1024 lên 3072x2048. Bản độ sâu giữ nguyên. Khi đó tổng độ phóng còn khoảng 0,7 điểm ảnh gốc mỗi điểm khung, ảnh nét hẳn. | Không tốn tiền API, chỉ tốn thời gian chạy máy | Khuôn (thêm bước vào pipeline ảnh) |
| 5 | **Bố cục thẻ một bên** | Lớp tối nhẹ lại: 0,78 ở mép, 0,55 ở 30 %, về 0 ở 45 % (hiện là 0,9 → 0,86 ở 37 % → 0 ở 58 %). Bỏ dịch ảnh 0,1 và mức phóng tối thiểu 1,2. Ảnh nào chưa vẽ đúng bố cục thì cho dịch tối đa 0,05 kèm phóng 1,1. Ảnh mới thì prompt đặt chủ thể vào một phần ba đối diện thẻ. | Render lại; vẽ lại 12–15 ảnh chính khoảng 0,3–0,5 USD (theo đơn giá cũ: 66 ảnh 1,2–1,6 USD) | Khuôn (`Phu`, `pn`) và prompt |
| 6 | **Bỏ dải tối một phần ba dưới trong prompt** | Bỏ câu "empty dark space along the lower third for subtitles" trong `style` của `anh.json`. Phụ đề đã có nền viên thuốc riêng. Thay bằng "keep the bottom 15% low-detail". Như vậy lấy lại khoảng 25 % ảnh đang bỏ phí. | Chỉ áp cho ảnh vẽ mới | Khuôn (prompt mẫu cho V067–V069 và các video sau) |
| 7 | **Thay ảnh lót bị lặp** | Ảnh bàn trống và kẹp giấy (12 ca) giảm còn ≤ 1 ca. Ống máu (8 ca) giảm còn ≤ 3. Mỗi ảnh xuất hiện tối đa 2 lần trong cả video, mỗi lần tối đa 2 ca liền (ca thứ hai cắt cận vào thêm 25–35 % ở chỗ khác của ảnh). Vẽ 6–8 ảnh có hành động thay vào. | Khoảng 0,15–0,25 USD | V056 |
| 8 | **Làm lại 0–30 s** | Bỏ khung cận phóng 2,1 lần ở 0–0,55 s (`moDau`). Mở bằng ảnh mạnh và rõ nhất (dòng máu với tế bào, `03-mau-binh-thuong` hoặc `04`) ở độ phóng 1,0–1,05, đẩy chậm. Tiêu đề đặt trên vùng nền yên của ảnh, không đè lên vân rối. Phần 3 câu hỏi ở 0:09–0:15 cho mỗi câu 2–2,5 s kèm một ảnh rõ. Nến và hoa cúc trắng (`20-ne-trang.png`) nên thay hoặc giảm còn ≤ 1,5 s (xem câu hỏi mở). | Render lại; có thể vẽ 1 ảnh | V056 |
| 9 | **Thẻ liệt kê tối đa 3 dòng** | Mỗi lúc chỉ hiện tối đa 3 dòng. Danh sách dài hơn thì chia qua nhiều ca, dòng cũ mờ còn 0,4 hoặc rút đi. Bỏ dòng phụ cỡ chữ 0,7 khi phụ đề đã đọc cùng nội dung. | Chỉ render lại | Khuôn (`Xep`) |
| 10 | **Xuất bản xem đủ bitrate** | 960x540 thì ≥ 1,5 Mbps, hoặc xuất 1280x720 ở 2,5 Mbps. Bản 1080p gốc giữ khoảng 8 Mbps. | Không tốn gì | Khuôn (`docs/video-dai-render.md`) |

Thứ tự nên làm: 1, 2, 3, 10 trước (sửa được "nhòe", "nhanh" và nhịp, không tốn tiền). Sau đó 4, 8, 9. Cuối cùng 5, 6, 7 (cần vẽ ảnh). Nên render thử 60 s đầu cho chủ kênh duyệt trước khi render cả bài.

## 4. Quy tắc ngắn cho khuôn video dài

1. Mỗi ca dài trung vị 4 s, tối thiểu 2,5 s, tối đa 7 s. Video 8 phút có khoảng 110–125 ca.
2. Cắt thẳng, cắt trong khoảng nghỉ của câu, hình vào trước chữ khoảng 0,1 s. Không chớp sáng. Chuyển chương dùng hòa tan 8–10 khung.
3. Mỗi ca chỉ một chuyển động: đẩy hoặc lùi 1,5–3 %/s, hoặc lia ≤ 2,5 % khung mỗi giây. Không xoay, không lắc, không thở.
4. Parallax tắt mặc định. Chỉ bật (≤ 0,012, một chiều, không sin) cho ảnh vi thể, giải phẫu, phong cảnh. Không bao giờ bật với người, tay, cây, đám đông, vật mảnh.
5. Ca nào có parallax thì phải crop 1:1 ở khung giữa ca để kiểm tra mép. Thấy viền đôi hoặc vệt kéo thì tắt.
6. Tổng độ phóng ≤ 1,15 trên ảnh đã nâng 2 lần (3072x2048). Không có khung cận phóng mạnh ở mở đầu.
7. Hai ca liền nhau đổi cỡ cảnh (toàn, trung, cận) hoặc đổi ảnh. Không lia ngược chiều qua một lần cắt.
8. Mỗi ảnh dùng tối đa 2 lần trong cả video. Ảnh lót không có nội dung (bàn trống, kẹp giấy trắng) tối đa 1 ca.
9. Ảnh vẽ cho cảnh có thẻ thì đặt chủ thể vào một phần ba đối diện thẻ. Không chừa dải tối dưới đáy trong prompt.
10. Lớp tối phía thẻ ≤ 0,78 và về 0 ở 45 % khung. Không khung nào có hơn 40 % nền tối hoặc trống (trừ khung kết).
11. Thẻ liệt kê tối đa 3 dòng cùng lúc. Thẻ số liệu hiện cùng lúc với chữ số được đọc.
12. 3 giây đầu dùng ảnh rõ, sáng và đẹp nhất của bài, ở độ phóng gần 1. Không dùng hình tang lễ trong 15 giây đầu.
13. Kiểm tra tự động trước khi gửi duyệt. Thống kê cắt (ffmpeg `select='gt(scene,0.25)'`): trung vị 3,5–4,5 s, không quá 5 ca dưới 2 s. Năng lượng chuyển động (`tblend=difference` + `signalstats` YAVG trên ảnh xám 320x180): trung vị ≤ 1,0 (tham chiếu Ken Burns 2 %/s đo được 0,82; V056 hiện là 1,65).
14. Bản gửi duyệt ≥ 1,5 Mbps (540p) hoặc 720p ở 2,5 Mbps.

## 5. Ảnh nên bỏ hoặc vẽ lại

- `10-ban-kham-huyet-hoc.png`: bàn trống, kẹp giấy trắng, ống nghe. Dùng 9 ca và không nói gì. Giữ tối đa 1 ca (mở chương). Thay bằng tay bác sĩ chỉ vào tờ kết quả công thức máu có biểu đồ mờ (không chữ, không mặt).
- `33-ban-ho-so.png`: trùng ý với ảnh trên, nên bỏ.
- `09-ong-mau-xet-nghiem.png`: dùng 8 ca. Giảm còn ≤ 3, thay bằng `57-may-dem-mau` hoặc `46-lay-mau`, hoặc vẽ thêm cảnh tay kỹ thuật viên đặt ống vào máy.
- `20-ne-trang.png`: nến và hoa cúc trắng ngay giây thứ 8 gợi đám tang, nặng nề so với giọng trấn an. Đề xuất thay bằng bàn tay đặt nhẹ lên vai người thân (không mặt, ánh đèn ấm), hoặc rút còn ≤ 1,5 s. Cần chủ kênh quyết (câu hỏi 1).
- `22-pho-dong.png` (5 ca) và `63-cua-so-chieu-toi.png` (5 ca): ảnh tốt nhưng dùng quá nhiều. Giảm còn ≤ 2 ca mỗi ảnh. Ảnh chợ có đám đông nên tuyệt đối không bật parallax.
- 12–15 ảnh chính đang bị lớp tối bên thẻ che chủ thể nên vẽ lại với chủ thể lệch một bên và không có dải tối dưới đáy. Ví dụ: người ôm đầu (0:24), mâm cơm (7:12), các ảnh phòng truyền.
- **Độ phân giải:** nên nâng 2 lần bằng Real-ESRGAN cho toàn bộ 84 ảnh. Cách này rẻ hơn và hiệu quả hơn chuyển `quality` sang `high` (giá gấp vài lần mà vẫn chỉ 1536 px). Chỉ nên vẽ `high` cho khoảng 10 ảnh xuất hiện lâu (mở đầu, mở chương, thẻ số liệu), nếu ngân sách cho phép.

## 6. Câu hỏi còn mở cho chủ kênh

1. Ảnh nến và hoa cúc trắng ở 0:08 (đi cùng câu "xin gửi lời chia buồn"): giữ, rút ngắn, hay thay bằng hình chia sẻ nhẹ hơn?
2. Có đồng ý vẽ thêm khoảng 20–25 ảnh cho V056 (ảnh bố cục một bên và ảnh thay ảnh lót, khoảng 0,5–0,7 USD) không, hay trước mắt chỉ sửa render (mục 1–4, 8–10)?
3. Parallax nên tắt hẳn, hay giữ ở mức rất nhẹ cho ảnh vi thể và giải phẫu? Đề xuất của tôi là tắt mặc định và chỉ bật từng ca sau khi kiểm tra mép.
4. Chủ kênh có muốn duyệt bản thử 60 s đầu trước khi render cả bài và trước khi áp cho V067–V069 không?

Status: DONE
Summary: "Xoay bị nhòe" là do shader parallax: biên độ 0,1 (V067–V069 còn 0,15–0,16), lớp sâu đung đưa hình sin và xé mép ở viền người/vật, cộng thêm ảnh bị phóng 1,6–3 lần. Máy chạy nhanh gấp khoảng 2 lần Ken Burns êm, nhịp 2,6 s và có chớp ở 176 lần cắt. Tắt parallax, cho máy chậm lại, đặt nhịp khoảng 4 s, bỏ chớp và nâng độ phân giải 2 lần thì chỉ tốn render; vẽ thêm khoảng 20 ảnh để sửa bố cục và thay ảnh lót.
