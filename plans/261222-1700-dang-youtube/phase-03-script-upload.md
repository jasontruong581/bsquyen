# Pha 3: script upload

## Tái dùng từ videobds

- `youtube-auth.mjs`: đọc client và token, đổi refresh token lấy access token, báo lỗi `invalid_grant` kèm gợi ý Testing/In production.
- `youtube-token.mjs`: đăng nhập một lần qua cổng localhost, PKCE, `access_type=offline`.
- `youtube-upload.mjs`: phiên upload resumable, `privacyStatus: private` kèm `publishAt`, `selfDeclaredMadeForKids: false`, trần 6 video mỗi 24 giờ, dừng ngay khi lỗi.

## Khác với videobds

| Điểm | videobds | Ở đây |
|---|---|---|
| Chống upload trùng | sổ `secrets/youtube-da-dang.json` chỉ sống trên một máy | **Không giữ sổ**: trước khi upload, đọc danh sách video đã tải của kênh (`playlistItems.list` của playlist uploads, 1 đơn vị) và bỏ qua slug đã có. Mỗi mô tả có một dòng nhận diện cuối `ref: <slug>` |
| Kiểm kênh | không | so channel id của token với id cấu hình trước mỗi lần upload |
| Danh mục | Tin tức (25) | Giáo dục (27) |
| Khai báo nội dung | không | kiểm tài liệu `videos.insert`: có trường khai báo nội dung tổng hợp (`status.containsSyntheticMedia`) không, và chủ kênh quyết khai báo hay không (giọng đọc là giọng tổng hợp, hình hoạt hoạ) |
| Phụ đề, ảnh bìa | không | video dài: tải `.srt` (`captions.insert`) và `poster.jpg` (`thumbnails.set`) sau khi upload |

## Hạn mức

`videos.insert` tốn 1.600 đơn vị, hạn mức mặc định 10.000 mỗi ngày: một video mỗi ngày dùng khoảng 16%.

## Việc làm

1. Hàm thuần tính ngày YouTube theo quy tắc ở `plan.md` và test (đủ trường hợp đuổi kịp, trùng ngày, video chưa duyệt bị bỏ qua).
2. Script `scripts/dang-youtube.mjs` với `--dry-run` (không gọi YouTube, in tiêu đề, mô tả, giờ công khai, tệp), `--slug`, `--tiep=N`.
3. Test viết theo mẫu `node --test` đang dùng ở `scripts/*.test.mjs`; token và mạng được thay bằng hàm giả **chỉ trong test** của script, không có đường dữ liệu giả trong code chạy thật.
