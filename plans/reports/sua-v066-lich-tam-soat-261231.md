# V066: ghi rõ lịch tầm soát cổ tử cung, tắt xoay, chỉnh sáng (31/12/2026)

Nhánh `feat/video-v066-tam-soat-ung-thu-co-tu-cung`, commit `9dadc07`, đã push. Commit sửa lời đọc sau đó nối tiếp trên cùng nhánh. Chưa mở PR, không đụng Release, lịch đăng hay bàn duyệt.

## Đối chiếu nguồn

| Nguồn | Mở được không | Kết quả |
|---|---|---|
| USPSTF (`uspstf.ahrq.gov`, khuyến cáo 21/08/2018) | Được | 21–29 tuổi: Pap 3 năm. 30–65 tuổi: Pap 3 năm, hoặc HPV 5 năm, hoặc cả hai 5 năm. Khớp bài đã đăng. Trang ghi "đang được cập nhật" (có bản dự thảo), bản chính thức chưa đổi. |
| CDC (trang tầm soát, 26/02/2025) | Được | Cùng độ tuổi và khoảng cách, áp dụng khi kết quả bình thường. |
| WHO (`who.int`, `iris.who.int`) | Không (lỗi 403) | Chưa mở được trang gốc. Kết quả tìm kiếm trên who.int và tóm tắt trên PMC (PMC11248180) cùng ghi: HPV từ 30 tuổi, 5–10 năm một lần; người có HIV từ 25 tuổi, 3–5 năm một lần. |

Không thấy trang nào khác với bài đã đăng. Phần WHO nên được bác sĩ hoặc chủ kênh mở trực tiếp để xác nhận.

Lưu ý: khoảng cách cho người có HIV là **3–5 năm**, không phải 5–10 năm.

## Đã đổi

- Chỉ cảnh s5 được viết lại và đọc lại. Tám đoạn tiếng còn lại dùng lại đúng tệp cũ.
- Lời đọc s5 (bản cuối): "Làm khi nào, bao lâu một lần? Đây là lịch khi kết quả bình thường. Theo hướng dẫn của Hoa Kỳ: từ 21 đến 29 tuổi, làm Pap cứ 3 năm một lần. Từ 30 đến 65 tuổi, xét nghiệm HPV cứ 5 năm, một lần, hoặc Pap cứ 3 năm một lần. Còn WHO khuyên làm xét nghiệm HPV từ 30 tuổi, cứ 5 đến 10 năm một lần. Bác sĩ sẽ chọn lịch hợp với bạn."
- **Lỗi đã sửa: "5 năm" bị đọc thành "năm".** Khi hai âm "năm năm" đứng liền, VieNeu gộp còn một âm ("cứ năm một lần", nghe thành mỗi năm). Dấu phẩy sau "5 năm" trong `script.json` buộc đọc đủ hai âm; phụ đề cũng hiện dấu phẩy này. **Không được bỏ dấu phẩy.** Video khác có "5 năm" cần nghe lại đúng chỗ này.
- "Pap" đổi `phat_am` từ "pấp" sang "páp" và đọc lại cả s4 lẫn s5. Giọng không ổn định giữa các lần đọc, nên hai bản được chọn từ nhiều lần thử.
- Tệp giọng được chọn nằm ở `video/public/tam-soat-ung-thu-co-tu-cung/audio/s4-94bf5056.*` và `s5-9a919b53.*` (git bỏ qua). **Đọc lại từ đầu trên máy khác sẽ ra bản khác**, phải nghe kiểm lại. Cần giữ hai tệp này khi chép `public/` về checkout chính.
- Màn hình: chip "BAO LÂU LÀM MỘT LẦN?", nhãn "Khi kết quả bình thường", bảng USPSTF (có thêm dòng "cả hai: 5 năm"), bảng WHO (có dòng HIV), dòng nguồn. Các dòng hiện theo lời và ở lại đến hết cảnh.
- Cập nhật `phat_am`, `tu_khoa`, mốc SFX, `NGUON.md`, `canh-ke-hoach.md` và caption trong `post.json`.
- Tắt parallax, máy đi đều, `sangDeu={1.45}`. Giảm biên độ vài cảnh cho êm.
- Dời điểm neo nhãn "Xét nghiệm Pap" sang cán chổi, vì sau khi đổi máy chấm neo bị thẻ che.

**Độ dài: 97,3 s** (cũ 86,2 s). Video trên 90 s nên sẽ đăng qua `/videos`, không qua API Reels.

## Kiểm tra

| Kiểm tra | Kết quả |
|---|---|
| Hình và tiếng | 97,27 s và 97,27 s, 2918 khung |
| Độ to | -14,0 LUFS, đỉnh -1,9 |
| Khung đen, khung trắng | 0 và 0 |
| `check:trong` | 0 đoạn đứng yên từ 3 s; trống trung vị 20,5 % |
| `check:tre` (toàn video) | 0 khung trễ, SSIM 0,9886, thấp nhất 0,9704 |
| `kiem-moc-chu`, `typecheck`, `npm test` | 0 lỗi, không lỗi, 208/208 |
| Lưới khung, đầu và cuối từng cảnh | Không lộ mép ảnh, bảng nằm trong vùng an toàn |
| Whisper large-v3 trên tiếng của video hoàn chỉnh | Số tuổi và số năm đúng, có "cứ 5 năm 1 lần"; "Pap" nghe thành "PAP" ở cả s4 và s5 |

Độ sáng so với bản cũ của V066: các cảnh ảnh lệch từ -2,9 % đến +2,7 %, riêng cảnh "con đường dài" của s3 là -5,7 % do máy lia ít hơn nên khung khác. Cảnh s5 là thiết kế mới, nền tối hơn hẳn nên không so. Độ bão hoà cao hơn 4–7 % ở ba cảnh (miễn dịch, kính hiển vi, chổi lấy mẫu).

## Tệp ra

- Bản xem: `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\8cae55bf-0587-5527-9953-ce708e60a503\scratchpad\v066\v066-xem-720p.mp4` (12,7 MB)
- Bản đầy đủ: `D:\Project\bsquyen\.worktrees\v066\video\V066 - 2026-12-26 - tam-soat-ung-thu-co-tu-cung\out\tam-soat-ung-thu-co-tu-cung-facebook-1080p.mp4`
- Bản cũ: cùng thư mục, `tam-soat-ung-thu-co-tu-cung-ban-xoay.mp4`

## Cần người xem

- Nghe đoạn s5, nhất là "HPV cứ 5 năm, một lần" (có một nhịp nghỉ ngắn), và chữ "Pap".
- Bác sĩ duyệt nội dung s5 và caption. Video không nêu người trên 65 tuổi.
- Bài trên website ghi "theo hướng dẫn của WHO và Bộ Y tế" ở phần mô tả nhưng nguồn lịch tầm soát không có văn bản Bộ Y tế. Đây là việc riêng, tôi không sửa.
- `khung-hinh.jpg` và `poster.jpg` trong `out/` đã được dựng lại. Nếu đã có Release cho bản cũ thì cần tải bản mới lên sau khi duyệt.
