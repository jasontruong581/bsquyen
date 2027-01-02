# V050 "Bệnh thận mạn": dựng lại hình theo khuôn v3 (31/12/2026)

## Vòng sửa thứ hai, hoàn tất ngày 01/01/2027

Mục này thay cho các số liệu vòng một ở phần dưới.

**Đã sửa**
- Nguyên nhân nền trống: 64/82 ảnh bị ép chủ thể vào một phần ba khung trên nền đỏ trơn (V056: 21/106).
- Vẽ thêm 29 ảnh cảnh đầy đủ (83–111), không vẽ lại ảnh nào.
- 28 ảnh nền trơn còn dùng được thay nền tại chỗ bằng `ghep-nen.py` (rembg, ghép lên một góc ảnh cảnh đầy đủ của chính video; ảnh 33, 50, 80 thay bằng góc cảnh khác). Không tốn tiền ảnh.
- Danh sách cấp cứu hiện đủ 5 dấu hiệu; gộp cảnh ngắn; thẻ ngắn hiện lâu hơn; bảng và thước chỉ hiện khi có nội dung.
- Ảnh `81-tay-mo-hinh-trai.png` bị hỏng một ô 400×400 px ở góc do bước làm nét Real-ESRGAN (bản 1536 px gốc lành); lỗi này có trong cả bản vòng một. Đã làm nét lại. Đã quét 111 ảnh so với bản gốc, chỉ ảnh này hỏng.

**Số đo trên bản cuối**

| | Vòng một | Vòng hai | V056 |
|---|---|---|---|
| Khung trống, trung vị | 65,1% | 25,3% | 42,7% |
| Điểm cắt đo được | 116 | 110 | |
| Cảnh đo được: trung vị / dài nhất / ngắn nhất | 3,87 / 9,77 / 1,8 s | 4,3 / 9,77 / 2,47 s | |

Bản cắt cũ trước khuôn v3 có trống trung vị 30,9%.

- Hình và tiếng 500,7 s; khung đen 0, khung trắng 0; -14,0 LUFS, đỉnh -1,5 dBTP.
- check:trong: p90 52,6%, đoạn đứng yên ≥ 3 s: 0.
- check:tre (60 s đầu): 0 khung trễ, SSIM trung bình 0,983.
- kiem-moc-chu 0 lỗi; typecheck sạch; npm test 208/208.
- Đã xem lưới một khung cho mỗi cảnh, mọi chỗ sang chương và phụ đề đoạn cuối.

**Chi phí ảnh:** 1,935 USD (trần 1,95). `chi-phi.json` sửa tại chỗ, không commit.

**Còn lưu ý**
- Một số ảnh ghép (tim, gan, thận, ê-kíp mổ trên nền phòng khám làm mờ) nhìn hơi giống dán lên nền.
- `104-do-ha-nha-phai.png` có khuôn mặt người cao tuổi do AI tạo.
- Ảnh mới chưa được bác sĩ duyệt; chưa nghe thử bản trộn tiếng.

---

Đã tắt toàn bộ xoay, lắc và parallax. Lời đọc, `script.json`, giọng đã thu, nhạc và nội dung y khoa giữ nguyên.

Bản mới: `D:\Project\bsquyen\.worktrees\v050\video\V050 - 2026-12-24 - benh-than-man\out\v050-day-du-facebook-1080p.mp4` (1920x1080, 500,7 s, 197 MB). Bản cũ giữ lại là `v050-day-du-facebook-1080p-ban-cu.mp4` cùng thư mục.

## Nhịp cảnh

| | Trước | Sau (theo kế hoạch cảnh) | Sau (đo trên mp4, ngưỡng 0,12) |
|---|---|---|---|
| Ảnh khác nhau | 17 | 82 | |
| Số cảnh / điểm cắt | 52 điểm cắt | 130 cảnh | 116 điểm cắt |
| Trung vị | 9,1 s | 3,73 s | 3,87 s |
| Dài nhất | 19,6 s | 9,22 s (màn kết) | 9,77 s |
| Ngắn nhất | | 1,64 s | 1,8 s |

Phép đo trên mp4 bỏ sót một số điểm cắt giữa hai ảnh cùng nền đỏ tối (13/129 ở lần dựng đầu), nên số dài nhất đo được cao hơn kế hoạch.

Chưa đạt hoàn toàn:
- 24 cảnh ngắn hơn 2,5 s, chủ yếu ở đoạn lời đọc liệt kê nhanh.
- 2 cảnh dài hơn 7 s: màn kết (9,22 s) và một cảnh ở c4-6 (7,01 s).

## Ảnh và chi phí
- Vẽ thêm 65 ảnh trong một lô Batch, tốn 1,1309 USD. Tổng V050 trong `chi-phi.json` là **1,4265 USD** (trần 2,00). Không phải vẽ lại ảnh nào.
- Đã làm nét 82 ảnh (gồm cả 17 ảnh cũ) lên 3072x2048. Bản gốc ở `video\public\benh-than-man\anh-goc-1536\`.
- `NGUON.md` có thêm danh sách ảnh mới. `canh-ke-hoach.md` chưa cập nhật, vẫn mô tả bản cũ.

## Kiểm tra (trên bản cuối)
| Kiểm | Kết quả |
|---|---|
| Độ dài hình / tiếng | 500,700 / 500,700 s |
| Khung đen (`blackdetect`) | 0 |
| Khung trắng (YMIN ≥ 230) | 0/15021 (YMIN lớn nhất 25) |
| `check:tre` (60 s đầu, so với Remotion) | khung trễ 0, SSIM trung bình 0,9888, thấp nhất 0,9783 |
| `kiem-moc-chu` | 0 lỗi |
| `npm run typecheck` | không lỗi (bỏ qua lỗi thiếu timeline của video khác) |
| `npm test` | 208/208 |
| `check:trong` | khung đen 0, đoạn đứng yên ≥ 3 s: 0; **tỉ lệ nền trống trung vị 65,1%** (bản cũ 30,9%, V056 42,7%) |
| Độ to | -14,0 LUFS, đỉnh thật -1,5 dBTP |
| Khung tại 7 lần chuyển chương | ruy băng hiện trước giọng, hoà tan đúng (xem ở lần dựng đầu; sau đó chỉ sửa nhãn và thẻ) |
| Lưới khung toàn video | đã xem mọi cảnh ở lần dựng đầu, sửa các lỗi thấy được rồi xem lại các khung đã sửa |
| Phụ đề gần cuối (480,87 và 488,36 s) | khớp chữ đang đọc; màn kết không có phụ đề |
| `check:video` | không chạy: nhánh này không có công cụ đó |

## Lỗi đã bắt được và sửa
- Lần dựng đầy đủ đầu tiên có nhiều chấm chỉ sai chỗ do khung cắt ảnh đổi. Nặng nhất: nhãn "động mạch" và "tĩnh mạch" không chỉ đúng mạch. Ngoài ra có nhãn cốc nước tiểu, máy đo huyết áp, albumin, cầu thận, mắt cá chân, bác sĩ tư vấn. Đã sửa.
- Thẻ chữ che cốc nước tiểu và ống máu: đã thu hẹp hoặc dời thẻ.
- Hai thẻ số liệu (788 triệu, 12,8%) hiện số 0 trước khi lời đọc tới: nay thẻ chỉ hiện khi bắt đầu đếm. Số liệu không đổi.
- Sự cố công cụ: Real-ESRGAN sập một lần giữa chừng và seek2mp4 treo một lần ở lượt thử. Chạy lại đều qua.

## Cần chủ kênh và bác sĩ để ý
- **Bác sĩ cần duyệt 65 ảnh mới** (giải phẫu thận, cầu thận, lọc máu...). Ảnh 01 có sẵn vẽ hai quả thận gần ngang nhau, có thể muốn xem lại.
- Nền trống nhiều hơn hẳn: ảnh nằm một bên, bên kia dành cho thẻ chữ, nhiều cảnh không có thẻ.
- Danh sách dài hơn 3 dòng nay cuộn, mỗi lúc tối đa 3 dòng. Riêng danh sách cấp cứu c6-4 giữ nguyên chữ nhưng không hiện cùng lúc cả 5 dấu hiệu (có lúc hiện 4 dòng tính cả dòng dẫn).
- Một số dòng thẻ hiện dưới 2 s vì lời đọc nhắc ở cuối cảnh, ngắn nhất "Chuột rút" 0,8 s và "Tiểu đêm nhiều" 0,9 s.
- Lưới ảnh và lưới thẻ cũ đã đổi thành thẻ một bên; vài nhãn giải phẫu cũ đổi thành thẻ; sơ đồ eGFR và UACR dời sang phải.
- Chưa nghe thử bản trộn tiếng.

## Bản để duyệt (960x540, H.264 khoảng 1,2 Mbps, AAC 96k)
Thư mục `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\8cae55bf-0587-5527-9953-ce708e60a503\scratchpad\v050\`:

| Tệp | Đoạn | Dung lượng |
|---|---|---|
| `v050-duyet-phan-1.mp4` | 0:00 – 2:40,57 (mở đầu, chương 1–2) | 24,7 MiB |
| `v050-duyet-phan-2.mp4` | 2:40,57 – 5:09,86 (chương 3–4) | 22,5 MiB |
| `v050-duyet-phan-3.mp4` | 5:09,86 – 8:20,70 (chương 5–7) | 29,2 MiB |

## Git
Đã push nhánh `feat/video-v050-benh-than-man` (86f727f → 92a84ed):
- `25b8c81` thêm tuỳ chọn `tuyenTinh` cho `canh-anh.tsx` (mặc định không đổi).
- `92a84ed` dựng lại hình V050.

`chi-phi.json` sửa tại máy nhưng chưa commit, theo cách làm của V056. Không tạo PR, không merge, không Release, không hẹn đăng, không đụng V045 và V054.
