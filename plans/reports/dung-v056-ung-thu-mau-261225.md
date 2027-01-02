# Báo cáo dựng V056 "Ung thư máu" (khuôn lai bản 2) — bản hoàn tất

Ngày: 25/12/2026 · Nhánh `feat/video-v056-ung-thu-mau` · Commit `b687e25` (đã push, không mở PR)

## Kết quả

Đã dựng và render xong bản Facebook 1080p ngang, đạt các phép kiểm bắt buộc; có bản xem 540p.

- Video: `D:\Project\bsquyen\.worktrees\v056\video\V056 - 2026-12-25 - ung-thu-mau\out\v056-day-du-facebook-1080p.mp4` (1920x1080, 492,13 s, 227 MB), kèm `khung-hinh.jpg`, `poster.jpg` cùng thư mục (ignore, không commit).
- Bản xem 540p (30,6 MB, hai lượt, AAC 96k): `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\khuon-lai\v056-xem.mp4`
- Ngày đăng đề xuất: **27/12/2026 17:30** (đã ghi `post.json`; phương án phụ 28/12).

## 1. Kiểm số liệu c1-6 (ghi ở NGUON.md)

- Tờ GCO Việt Nam (GLOBOCAN **2024**): bạch cầu 3.754 + u lympho không Hodgkin 3.074 + Hodgkin 210 + đa u tủy 725 = **7.763**. Con số ">10.000" trên báo không được xác nhận → câu đổi thành "năm 2024 có gần tám nghìn ca ung thư huyết học mới, gồm cả bệnh bạch cầu, u lympho và đa u tủy" (đã sửa trước khi đọc giọng; thêm "2024" vào `phat_am`).
- Thế giới: bạch cầu 2022 = 487.294 (GCO 2022, qua hai kết quả tìm kiếm trích tờ) → giữ "hơn 480.000 (2022)". Tờ hiện hành ghi 495.113 cho 2024.
- Lưu ý: hai năm khác nhau trên một thẻ (thế giới 2022, Việt Nam 2024); 7.763 là tổng tự cộng có cả Hodgkin; chưa lấy được bảng Việt Nam 2022. Số sống còn c5-8/c5-9 giữ theo quyết định chủ kênh.

## 2. Giọng đọc

41 cảnh, 492,1 s. Phát âm kiểm bằng Whisper: không có từ đọc sai rõ → không đọc lại. Trên bản cuối: WER mix **7,1%**, giọng tách **7,6%** (1958 từ). Mọi chỗ lệch là Whisper viết sai thuật ngữ Anh/viết tắt (lympho→"lympho all", GLOBOCAN→"globokan", NHS, CML/CLL/AML/ALL, protein→"peyotein"); giọng tách cũng không đúng ở các chỗ này nên đây là giới hạn của máy nghe chứ không chứng tỏ giọng sai. Tôi không nghe trực tiếp được → nên có người nghe lướt các viết tắt (CML, CLL, ALL, NHS, GLOBOCAN).

## 3. Bảng kiểm render (bản cuối)

| Kiểm | Kết quả |
|---|---|
| Thời lượng video vs audio | 492,1333 s vs 492,1337 s (lệch 0,0003 s) — đạt |
| Số khung | 14.764 khung = 492,13 s |
| blackdetect | 0 đoạn đen — đạt |
| check:tre (60 s đầu so bản Remotion) | 1800 khung, **0 khung trễ**, SSIM trung bình 0,9882, thấp nhất 0,9827 — đạt |
| check:trong | 246 khung | trống trung vị 33,9% | p90 72,9% | khung >40%: 104 | đen 0 | đoạn đứng yên ≥3 s: 0 |
| kiem-moc-chu | lỗi 0 |
| typecheck / npm test | sạch / 196 pass (gồm anh-batch 13/13 trước khi xoá file batch) |

Về "độ trống": 104/246 khung vượt 40% chủ yếu do các cảnh nền sơ đồ tối (Nen2D) có chủ ý, và ảnh AI nền mờ bị công cụ tính là phẳng. Các đoạn >70%: 61–75 s (bảng 4 loại đang điền), 81 s, 215–221 s (cấp cứu), 315–321 s, 365–374 s và 381–384 s (hai cảnh số sống còn, nhịp chậm theo lời, có tiêu đề nhỏ), 409–419 s (thẻ "yếu tố nguy cơ" hiện dần theo lời), 487–489 s (thẻ kết). Không khung đen, không đoạn đứng yên; coi là chủ ý, không phải lỗi render. Nếu chủ kênh thấy 9 s ở c5-8 quá thưa, có thể đưa số "khoảng 69%" lên sớm hơn (cần render lại ~6 phút).

## 4. Tự đánh giá bản cuối (tu-danh-gia, giọng+nhạc+hình)

- Âm: LUFS tích hợp −14,0; true peak −1,9 dBTP; LRA 2,2; mẫu chạm trần 0; không khoảng lặng >1,5 s.
- Giọng−nền: trung vị **21,1 dB**, **0,6%** số giây chênh <10 dB (thấp nhất: 94 s 7,3 dB, 213 s 9,3 dB, 375 s 9,4 dB, 449 s 10,1 dB, 179 s 10,4 dB — chỗ nhạc to nhất so với giọng, chưa nghe thử).
- Gai giọng ≥+4 dB: 46 chỗ, cao nhất +6,4 dB tại 319,5 s.
- Hình: đổi cảnh mạnh 3,9 lần/phút; chuyển động trung bình 1,43 (trung vị 1,14); 11,6% số giây gần đứng yên (<0,15); đoạn đứng yên dài nhất 6 s từ giây 96 (thẻ 8.000 ca, nghiêm có chủ ý). Độ màu trung vị 44,7; độ sáng 63,4. 3 giây đầu: 3 lần đổi hình, thẻ "Ung thư máu là gì?" hiện ngay.
- Lưới khung giữa mỗi cảnh (`luoi-01/02.jpg`, thu nhỏ ≤1100 px) đã xem hết: không chữ tràn, nhãn không đè phụ đề, thẻ kết không có phụ đề.

## 5. Sửa lỗi trong lúc dựng với ảnh thật

- Ảnh thật 01–18 (+ bản đồ độ sâu `*.sau.png` bằng `tao-do-sau.py`, 18 tệp) vào đúng tên trong `anh.json`.
- Chú thích c4-1 chấm nhầm khoảng trống → chấm vào ống máu đỏ; c4-3 chấm vào kim chọc hút thay vì gạc; c4-3 ảnh xương chậu chấm vào vùng xương cùng và nhích nhãn khỏi mép khung.
- c5-8 và c5-9 trống >8 s đầu → thêm tiêu đề nhỏ ("Sống sau 5 năm: con số chung", "Ở trẻ em, kết quả khác hơn").
- Trước đó: 'hoa mắt' (nhầm 'Hoa Kỳ'), font chữ dự phòng, thẻ mờ khó đọc, c4-2 bước 2 hiện muộn, thiếu `video/gia-anh.json`.
- Commit cuối: thêm `chi-phi.json` (chi phí ảnh 0,3194 USD, 0 lỗi), xoá `anh-batch.json` (script ảnh đã xoá), không commit `public/*`, `out/`, `.env`.

## 6. Ngày đăng đề xuất

**27/12/2026 17:30** — sớm nhất ≥ 27/12; bảng NUC không có video lúc đó (bảng bắt đầu V016 10/01/2027). Chưa sửa tài liệu ops. Lưu ý YouTube: job cần bản YouTube trong Release + mục trong `youtube/lich-dang.json`; hạn "ngày đăng − 17 ngày" đã qua nên cần thêm mục/asset rồi chạy tay. Muốn giãn cách với V011–V013 (nhịp 3 ngày) có thể lùi sang 28/12.

## 7. Rủi ro còn lại

- Ảnh AI chưa được bác sĩ duyệt; ảnh 02 là bóng xương chậu dạng X-quang, ảnh 06 cánh tay không thấy vết bầm rõ (chỉ chú thích chữ).
- Nhạc chưa nghe thử; 5 chỗ giọng−nền thấp nhất (94, 213, 375, 449, 179 s) nên nghe lại một lượt.
- Thẻ c1-6 gộp hai năm (2022 và 2024); số liệu cần bác sĩ xác nhận (xem NGUON.md).
- Phát âm viết tắt Anh chỉ kiểm bằng Whisper.
- Mức "trống" cao ở các cảnh nền tối là chủ ý (xem mục 3).

Status: DONE_WITH_CONCERNS
Summary: V056 đã render xong 1080p ngang (492,13 s, thời lượng khớp audio, 0 khung đen, 0 khung trễ) cùng bản xem 540p 30,6 MB; commit b687e25 đã push, ngày đăng đề xuất 27/12/2026 17:30.
Concerns/Blockers: Chưa nghe thật giọng/nhạc (5 chỗ giọng−nền thấp nhất cần nghe lại); độ trống cao ở các cảnh nền tối là chủ ý; ảnh AI và thẻ số liệu c1-6 cần bác sĩ duyệt; YouTube cần thêm mục lịch và asset thủ công.

## Bản chỉnh (polish trước khi chủ kênh duyệt) — commit `5215eae`

Giữ nguyên giọng, lời, mốc thời gian (không đọc lại, không sửa script). Đã render lại 1080p và làm lại bản 540p (30,65 MB, ghi đè cùng đường dẫn).

**Làm gì**
- Tám cảnh nền sơ đồ tối giờ đứng trên ảnh thật có parallax, phủ tối và mờ nhẹ: c1-3/c1-4 (ảnh 05 kính hiển vi), c1-6 (04 tế bào non), c3-6 cấp cứu (07), c5-4 CLL (09 ống máu, thêm chuỗi 3 bước "Khám định kỳ → Xét nghiệm máu → Điều trị khi cần" hiện theo lời), c5-8 (15 CAR-T), c5-9 (05, rồi ảnh 17 sáng dần như cũ), c6-2 (12 xét nghiệm di truyền, thêm tiêu đề "Những yếu tố có thể làm tăng nguy cơ", sáu thẻ nguy cơ hiện theo lời), c6-4 (18 bình minh; khung "Việc chủ động nhất" chỉ hiện khi bắt đầu nói mục đầu).
- Máy mạnh hơn cho mọi cảnh ảnh: mỗi cảnh đẩy/lùi tối thiểu 0,5 mức phóng (cảnh nghiêm 0,28; trần 1,75) và lia ngang/dọc 0,12/0,06 theo mã cảnh; biên độ parallax 0,12 (nghiêm 0,08; trước là 0,055). Nhãn và chấm tự theo máy; xem lại khung các cảnh có nhãn (c4-1, c4-3, c5-2, c5-3…) thấy chấm vẫn đúng chỗ.
- Mức dùng lại ảnh vẫn trong quy tắc: không ảnh nào quá hai cảnh liền (c6-4 và c7-1 chung ảnh 18 nhưng c7-1 chỉ dùng ở nửa sau), mỗi ảnh ≲ 12% thời lượng.

**Trước → sau (bản cuối, đo cùng công cụ)**

| Chỉ số | Trước | Sau |
|---|---|---|
| Chuyển động trung bình (0–255/giây) | 1,43 | **2,53** (trung vị 1,14 → 1,85) |
| Số giây gần như đứng yên (<0,15) | 11,6% | 0,4% |
| Độ trống trung vị | 33,9% | 33,1% |
| Độ trống p90 | 72,9% | **54,0%** |
| Khung trống >40% | 104/246 | 94/246 |
| Đoạn đứng yên dài nhất | 6 s (giây 96) | 2 s (giây 489, thẻ kết) |
| Đổi cảnh mạnh | 3,9/phút | 4,0/phút |

**Kiểm lại (bản cuối sau chỉnh)**: thời lượng video 492,1333 s = audio 492,1337 s; blackdetect 0; check:tre 60 s đầu: 1800 khung, 0 trễ, SSIM TB 0,9879 (thấp nhất 0,9825); check:trong: 0 khung đen, 0 đoạn đứng yên; kiem-moc-chu lỗi 0; typecheck sạch. Âm không đổi: LUFS −14,0, true peak −1,9 dBTP, giọng−nền trung vị 21,2 dB, 0,6% giây <10 dB, WER mix 7,1% (giọng tách 8,0%). Đã xem lưới khung giữa mỗi cảnh (≤1100 px): không chữ tràn, nhãn không đè phụ đề, thẻ kết không phụ đề.

**Còn lại**: độ trống trung vị gần như không đổi vì công cụ tính ảnh AI nền mờ/dim là "phẳng" (94 khung vẫn >40%, nhưng nay đều có ảnh chuyển động chứ không còn nền sơ đồ trơn); p90 đã giảm rõ. Chưa nghe lại giọng/nhạc (âm giữ nguyên bản trước).

Status: DONE_WITH_CONCERNS
Summary: Đã chỉnh V056: tám cảnh nền tối có ảnh parallax và lớp phủ động, máy mạnh hơn; chuyển động 1,43 → 2,53, trống p90 72,9% → 54,0%, mọi phép kiểm vẫn đạt, bản 540p 30,65 MB, commit 5215eae đã push.
Concerns/Blockers: Chưa nghe thật giọng/nhạc; ảnh AI và số liệu c1-6 vẫn cần bác sĩ duyệt; YouTube cần thêm mục lịch và asset thủ công.
