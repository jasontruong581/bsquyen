# Báo cáo V056 "Ung thư máu" (video dài 16:9): nghiên cứu và kịch bản

Ngày: 25/12/2026. Nhánh `feat/video-v056-ung-thu-mau` (worktree `D:\Project\bsquyen\.worktrees\v056`). Thư mục video: `video/V056 - 2026-12-25 - ung-thu-mau/` gồm `script.json`, `post.json`, `NGUON.md`, `anh.json`, `canh-ke-hoach.md`. Chưa đọc giọng, chưa vẽ ảnh, chưa dựng.

## Dàn ý và độ dài ước tính

Lời đọc 1.887 chữ, 41 cảnh. Ước tính theo tỷ lệ của V054 (1.910 chữ ↔ 493 giây, đã gồm khoảng nghỉ): khoảng 487 giây, **08:07**. Mốc thật chỉ có sau `npm run voice -- V056`.

| Chương | Chữ | Ước tính | Bắt đầu |
|---|---|---|---|
| 0 Mở đầu (tin buồn, không nêu tên, 4 câu hỏi) | 139 | 36 s | 00:00 |
| 1 Ung thư máu là gì (3 nhóm; AML, ALL, CML, CLL; số GLOBOCAN) | 281 | 73 s | 00:35 |
| 2 Máu tạo ra ở tủy xương, điều gì trục trặc | 175 | 45 s | 01:48 |
| 3 Dấu hiệu cần để ý (không đặc hiệu; khi nào khám; cấp cứu) | 252 | 65 s | 02:33 |
| 4 Chẩn đoán (công thức máu, phết máu, tủy đồ, miễn dịch, di truyền) | 231 | 60 s | 03:38 |
| 5 Điều trị tổng quát (hóa trị, nhắm trúng đích, CAR-T, ghép, hỗ trợ, tỷ lệ sống) | 456 | 118 s | 04:38 |
| 6 Nguyên nhân, nguy cơ, hiểu lầm (không lây, không phải lỗi người bệnh) | 202 | 52 s | 06:36 |
| 7 Lời kết (CTA, câu "Follow") | 152 | 40 s | 07:28 |

Hơi dài hơn mục tiêu 7 đến 8 phút; muốn rút về ~7:30 thì bỏ c1-5, c4-4 hoặc c5-4 (mỗi cảnh 6 đến 12 giây), không ảnh hưởng mạch.

## Xử lý hai trường hợp qua đời

Không nêu tên, không hình, không suy đoán loại bệnh hay điều trị trong lời đọc, hình và caption mặc định. Đã đọc cả hai bài báo (Dân trí 08/12, Sức khoẻ & Đời sống 18/12): **không bài nào công bố loại ung thư máu cụ thể**. Bài Tiền Phong chưa mở, không dùng. Phương án caption có nêu tên (2 câu, có chia buồn) nằm ở `NGUON.md`, mục "Phương án caption có nêu tên". Caption Facebook và hình không nêu tên bác sĩ.

## Số liệu chính và nguồn

| Số liệu (trong lời đọc) | Nguồn | Độ tin cậy |
|---|---|---|
| Tuổi trung vị khi chẩn đoán bạch cầu: 68 (2019–2023) | NCI SEER, Cancer Stat Facts: Leukemia | tốt (đã mở trang) |
| Sống 5 năm: 68,6% (làm tròn 69%), SEER 21, 2016–2022, mọi loại, mọi tuổi | NCI SEER | tốt |
| Trẻ em: ALL khoảng 90%, AML 65–70% sau 5 năm | Hội Ung thư Hoa Kỳ (ACS), Survival Rates for Childhood Leukemia | tốt nhưng **trang không ghi kỳ dữ liệu**; nếu cần ghi năm thì dùng SEER trẻ em 0–19 tuổi 86,7% (2016–2022), đã có trong `NGUON.md` |
| Thế giới 2022: hơn 480.000 ca bạch cầu mới (487.294) | GLOBOCAN 2022, IARC | **yếu**: qua tóm tắt tìm kiếm, không mở được PDF |
| Việt Nam: hơn 10.000 ca ung thư huyết học mới/năm (10.525) | Người Quan Sát 11/08/2025 dẫn GLOBOCAN 2022 | **yếu**: báo chí thứ cấp, bài có hai tỷ lệ trùng nhau (nghi lỗi); số bệnh bạch cầu riêng cho Việt Nam không tìm được nguồn tốt |
| CML: đa số đáp ứng thuốc nhắm trúng đích, kéo dài nhiều năm | ACS, Targeted Therapy for CML | tốt (không nêu số) |
| Công thức máu chưa đủ để chẩn đoán | Dân trí (ThS.BS Nguyễn Duy Anh) | tốt |
| Cần xem tủy; xét nghiệm miễn dịch và di truyền; chưa có xét nghiệm tầm soát | ACS (trang AML) | tốt cho AML, **đang nới sang "bạch cầu cấp"** |
| CLL sớm có thể chỉ theo dõi | NCI PDQ (qua tóm tắt tìm kiếm) | trung bình |
| CAR-T, miễn dịch trị liệu cho ALL; ghép tế bào gốc | ACS | tốt (CAR-T), trung bình (ghép: một phần qua tóm tắt) |

Cố ý không dùng: tỷ lệ sống CML (71,1% mọi tuổi, dễ gây hiểu sai), bảng ung thư máu của Việt Nam không rõ nguồn, tên thuốc, tên sản phẩm CAR-T.

## Điểm bác sĩ cần xác nhận (chi tiết 12 điểm trong `NGUON.md`)

1. Hai số GLOBOCAN, nhất là số Việt Nam (có thể bỏ riêng câu đó, cảnh độc lập).
2. Có đưa tỷ lệ sống (c5-8, c5-9) vào video về ung thư không (tông trấn an); có thể bỏ nguyên hai cảnh.
3. Nới nguồn AML sang bạch cầu cấp nói chung (chọc tủy, tầm soát, hóa trị, nguyên nhân).
4. "Bắt đầu từ bác sĩ gia đình hay khám thẳng huyết học" cho đúng thực tế Việt Nam; có cần thêm một câu trấn an về gây tê khi chọc tủy.
5. Câu mô tả chăm sóc giảm nhẹ (c5-7), nhắc CAR-T ở mức tổng quát (chưa rõ có tại Việt Nam).
6. Chủ đề "ba nhóm ung thư máu" (nên nhắc MDS, MPN không).

## Ảnh

18 ảnh (17 tạo mới, 1 vẽ từ ảnh gốc: tế bào non chen lấn từ ảnh máu bình thường). Đủ các ảnh yêu cầu: mặt cắt tủy xương, xương chậu, máu bình thường và bị chen lấn, phết máu dưới kính, bầm tím cánh tay, gợi chảy máu chân răng, người trẻ mệt từ phía sau, ống máu, bàn khám, khay chọc tủy, xét nghiệm di truyền, viên thuốc, phòng hóa trị, tế bào T (CAR-T), túi tế bào gốc, bàn tay gia đình, bình minh hy vọng. Không mặt người, không chữ. **Chi phí ước tính khoảng 0,32 USD** (0,0174 USD/ảnh tạo, 0,0236 USD/ảnh sửa, đơn giá thật của V054 ở cùng model, chất lượng, kích thước, batch); dưới 2 USD ngay cả khi vẽ lại một nửa. Nên thử trực tiếp 3 ảnh rủi ro (01, 04, 15) trước, khoảng 0,1 USD.

## Nhạc

Toàn bộ CC0 có tệp trong repo, nên caption không có dòng "Nhạc" (nếu đổi sang bài CC BY thì thêm). Bảy bài: `budding-of-consciousness`, `vaporware`, `november-snow`, `contemplation`, `deep-blue-ambient-piano`, `another-august`, `a-new-town`. Cần nghe thử và kiểm bài chính của V055 để không trùng.

## Câu hỏi mở cho chủ kênh

- Ngày đăng đặt tạm 2027-04-01 (nối tiếp V055 ngày 30/03). Video có tính thời sự; có muốn kéo lên sớm hơn không (job YouTube cần bản dựng xong trước ngày đăng trừ 17)?
- Chọn caption không tên (mặc định) hay có tên hai người (có chia buồn).
- Chữ mở đầu mạnh "Ung thư máu là gì?" (4 từ) duyệt chưa; dự phòng "Vì sao máu bị bệnh?".
- Giữ độ dài ~8 phút hay rút về ~7:30.

## Kiểm tra đã làm

JSON (`script.json`, `post.json`, `anh.json`) đã parse được bằng `ConvertFrom-Json`; mọi chữ viết tắt, số, từ nước ngoài trong lời đọc đều có trong `phat_am` (đã quét). Chưa chạy `npm test` vì `video` của worktree này chưa có thư viện cài sẵn (không có thư mục cài đặt). Chưa nghe giọng.
