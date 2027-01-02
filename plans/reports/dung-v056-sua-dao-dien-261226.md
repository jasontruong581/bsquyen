# V056 · Sửa hình theo đạo diễn (26/12/2026)

Nhánh `feat/video-v056-ung-thu-mau`, commit `fe50b98` (đã push, không mở PR, không merge). Lời đọc, `script.json`, mốc thời gian và nhạc không đổi.

## Kết quả đo: trước và sau

| Chỉ số | Bản cũ (178 cảnh) | Bản mới |
|---|---|---|
| Số cảnh (ngưỡng đổi hình 0,12) | 178 | 113 (kế hoạch 121 cảnh, 8 chỗ chuyển chương dùng dissolve nên đo không tách được) |
| Trung vị độ dài cảnh | 2,60 s | 4,07 s (kế hoạch 3,95 s) |
| Cảnh ngắn nhất / dài nhất | 0,57 s / 9,03 s | 1,3 s (chuỗi câu hỏi mở đầu) / 9,0 s (thẻ kết); đo ra đoạn dài nhất 11,8 s do dissolve nối hai cảnh |
| Cảnh dưới 2 s / dưới 2,5 s | 44 / 80 | 4 / 8 |
| Năng lượng chuyển động (chênh khung/giây, trung vị) | 1,68 | 0,25 |
| Số lần một ảnh được dùng | có ảnh dùng nhiều lần | tối đa 2 |
| Độ trống (trung vị) | 39,4 % | 41,9 % (p90 66,1 %), hơi cao vì vùng tối phía thẻ chữ được tính là trống |
| Khung đen / đoạn đứng yên ≥ 3 s | – | 0 / 0 |

Tự đánh giá bằng `tu-danh-gia.mjs`: chuyển động trung vị 0,38, trung bình 0,74, 4,5 % số giây gần như đứng yên (dài nhất 2 s), 3 giây đầu không đổi hình. Tiếng: -14,0 LUFS, true peak -1,9 dBTP, không có khoảng lặng quá 1,5 s, WER 7,1 % (các chỗ lệch đều là từ viết tắt đọc phiên âm như CML, AML, GLOBOCAN).

Lưu ý khi đo: ngưỡng đổi cảnh 0,25 chỉ thấy 73 lần vì bỏ sót các cú cắt giữa hai ảnh tối giống nhau; ngưỡng 0,12 thấy 112 lần và khớp kế hoạch.

## Việc đã làm

1. **Parallax tắt hẳn mọi cảnh** (`parallax={false}`), không còn lắc hay "thở". Thêm prop mới `tuyenTinh` (mặc định false) vào `video/src/common/canh-anh.tsx`; hành vi mặc định không đổi nên V043–V055 không bị ảnh hưởng.
2. **Máy quay** (`canh-lai/nhip.tsx`, hàm `mayCa`): mỗi cảnh một chuyển động; đẩy/kéo 1,5–3 %/s, tối đa 1,15 lần; lia ≤ 2,5 %/s, tổng ≤ 0,06, không xoay, luôn cùng một chiều nên liền hai cảnh không đảo hướng; bỏ scale tối thiểu 1,2, bỏ dịch 0,1 và bỏ `moDau` 2,1 lần.
3. **Nhịp**: bỏ `Choang` (nháy trắng); cắt thẳng trong chương theo chỗ ngắt câu; dissolve 9 khung khi sang chương (`vao`/`keo`); 121 cảnh theo kế hoạch.
4. **Làm nét ảnh**: Real-ESRGAN x4plus (bản portable ở `D:\tools\realesrgan\`) lên 3072×2048 cho cả 106 ảnh. Bản gốc 1536×1024 lưu ở `public\ung-thu-mau\anh-goc-1536\`. Dùng `-s 4` rồi ffmpeg lanczos về 3072×2048 vì `-s 2` làm vỡ mảng ảnh (đã so crop 1:1); crop 1:1 của 22, 53, 05, 84 sạch, không mặt hay chữ giả. Tốc độ khoảng 14–24 s/ảnh.
5. **0–30 s đầu**: mở bằng ảnh sáng `03` ở scale 1,0 đẩy nhẹ đến 1,05, tiêu đề đặt ở vùng yên tĩnh phía dưới; ba câu hỏi mỗi câu một ảnh rõ.
6. **Lớp tối phía thẻ chữ**: 0,78 ở mép, 0,55 ở 30 %, 0 ở 45 %, có fade vào theo `phuTu`.
7. **Thẻ danh sách** tối đa 3 dòng cùng lúc (chương 6 chia thành thẻ đầu, hai nhóm 3 dòng và thẻ cuối).
8. **Ảnh nến thay bằng bàn tay đặt lên vai người thân** (`85-tay-dat-vai.png`, cảnh c0-1 khoảng 6,2 s, dài 2,5 s). Ảnh nến (`20`) không còn được dùng.

## Ảnh mới

**Cách đổi `style`**: trong `anh.json` thay chuỗi `style` chung bằng chuỗi mới, bỏ cụm "empty dark space along the lower third for subtitles", thay bằng "keep the bottom 15% low-detail"; các ràng buộc khác giữ nguyên (không chữ, không mặt, không máu me, tông đỏ rượu vang). Ảnh cũ đã có file nên không vẽ lại. Mỗi prompt mới kết thúc bằng một mệnh đề bố cục (chủ thể ở 1/3 phải, 1/3 trái hoặc giữa). Một lượt duy nhất qua `ve-anh-ca-dot.mjs V056` (HAN_PHUT=150, không dùng `from`), không in khóa, không mở `.env`.

**Chi phí**: ước tính 0,3888 USD cho 22 ảnh (ngân sách tối đa 0,70). Sổ chi phí V056 hiện 1,8461 USD, dưới trần 2,00 USD.

| Ảnh | Cảnh | Dùng ở / lý do |
|---|---|---|
| 85 tay-dat-vai | bàn tay đặt lên vai người thân, đèn ấm | c0-1, thay ảnh nến |
| 86 nguoi-om-dau-phai | người ôm đầu, lệch phải | c0-3, thẻ bên trái; thay ảnh người ôm đầu cũ (~0:24) |
| 87 mam-com-trai | mâm cơm gia đình, lệch trái | c6-3, sửa ảnh bữa cơm (~7:12) |
| 88 phong-truyen-phai | phòng truyền dịch, lệch phải | c5-1, sửa ảnh phòng truyền |
| 89 bac-si-chi-ket-qua-phai | bàn tay bác sĩ chỉ phiếu công thức máu, biểu đồ mờ | c7-3, thay ảnh bàn trống/kẹp hồ sơ |
| 90 ky-thuat-vien-ong-vao-may-trai | kỹ thuật viên đặt ống vào máy | c4-2, giảm ảnh ống máu |
| 91 tay-lat-ho-so-trai | tay lật hồ sơ | c0-2 |
| 92 bac-si-ghi-chep-trai | bác sĩ ghi chép | c3-1 |
| 93 do-huyet-ap-phai | đo huyết áp | c3-5 |
| 94 bat-tay-bac-si-trai | bắt tay bác sĩ | c5-4 |
| 95 nguoi-tu-hoi-trai | người tự hỏi | c6-1 |
| 96 nguoi-met-tua-vai-trai | người mệt tựa vai | c7-1 |
| 97 xe-cap-cuu-trai | xe cấp cứu | c3-6 |
| 98 nguoi-om-dau-trai | người ôm đầu, lệch trái | c3-6 |
| 99 ong-mau-trong-may-phai | ống máu trong máy | c0-2, câu hỏi 3 |
| 100 te-bao-goc-truyen-trai | túi truyền tế bào gốc | c5-6 |
| 101 phong-nuoi-cay-phai | phòng nuôi cấy | c5-5 |
| 102 may-xa-tri-phai | máy xạ trị | c6-2 |
| 103 nguoi-leo-cau-thang-trai | người leo cầu thang (quay lưng) | c3-1 |
| 104 nguoi-xem-dien-thoai-trai | người xem điện thoại | c7-1 |
| 105 phong-cho-trai | phòng chờ | c4-5 |
| 106 hai-ban-tay-nam-tay-phai | hai bàn tay nắm tay | c5-7 |

Hậu tố `-phai`/`-trai` là bên có chủ thể, đặt đối diện thẻ chữ. Đã xem cả 22 ảnh trên bảng tổng hợp và crop (96, 103, 86): không chữ, không mặt, không hoa/nến đám tang (103 có hoa sen hồng trong bình). Không phải vẽ lại ảnh nào, các ảnh mới đã được làm nét như trên.

## Kiểm tra đã chạy

- Render đầy đủ bằng `npm run render:seek`: `out\v056-day-du-facebook-1080p.mp4`, 1920×1080, 253,6 MB, hình 492,133 s = tiếng 492,134 s, không lỗi giải mã, không khung đen. Bản cũ giữ ở `out\v056-day-du-facebook-1080p-ban-178ca.mp4`.
- `check:tre` (bản 60 s đầu so với Remotion): 1800 khung, 0 khung trễ, SSIM trung bình 0,9859 (thấp nhất 0,9733).
- `kiem-moc-chu`: 0 lỗi; `typecheck`: không lỗi; `npm test`: 208/208 đạt.
- Đã xem lưới 24 khung toàn video: chữ không tràn, ảnh khớp lời, thẻ không che chủ thể.

## Bản xem cho bàn duyệt (3 phần, 960×540, ≤31 MB mỗi phần)

Thư mục `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\khuon-lai\`:

- `v056-xem-p1.mp4`: 0 → 157,9 s (29,3 MB)
- `v056-xem-p2.mp4`: 157,9 → 322,2 s (30,0 MB)
- `v056-xem-p3.mp4`: 322,2 → 492,13 s (30,0 MB)

## Việc chưa đạt hoặc cần lưu ý

- Chuỗi bốn câu hỏi đầu (c0-2) mỗi câu chỉ 1,3–1,5 s thay vì 2–2,5 s vì độ dài lời đọc; bốn cảnh loại tế bào ở c1-3 dài 2,2–2,4 s và cảnh đầu c6-1 dài 2,3 s, thấp hơn mức tối thiểu 2,5 s một chút.
- Năng lượng chuyển động rất thấp (0,25), đạt yêu cầu "không nhòe, không nhanh" nhưng chủ kênh nên xem lại xem có thấy quá tĩnh không.
- Bản 60 s thử có một cảnh báo giải mã ở khung 751 (25,07 s); khung nhìn bình thường, bản đầy đủ không còn cảnh báo nào.
- Mã parallax trong module dùng chung giữ nguyên, chỉ V056 tắt. Ảnh `09`, `10`, `20`, `33` không còn dùng. V067–V069 chưa động tới.
- `chi-phi.json` đã đổi ở máy nhưng không commit; ảnh, `public/`, `out/` và `.env` cũng không commit. Khóa GPU `.worktrees\.gpu.lock` hiện do dự án khác (`videogeneralknowledge`) giữ, không phải tôi; không có tiến trình nào của tôi còn chạy.
