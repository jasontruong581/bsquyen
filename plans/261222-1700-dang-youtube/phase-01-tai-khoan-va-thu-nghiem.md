# Pha 1: tài khoản, token, video thử

**Kết quả (23/12/2026): đã xong.**
- Client OAuth loại Desktop app, dự án Google Cloud mới, màn hình đồng ý ở In production. Biến `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET`, `YOUTUBE_CHANNEL_ID` nằm trong `.env`; refresh token ở `secrets/youtube-token.json` (cả hai đã git-ignore).
- Kênh: Hiểu Đúng Y Khoa (@hieudungykhoa), id `UCKqbhQ8hydH6MNJNyDfDzZQ`, `longUploadsStatus: eligible` (tải được video dài hơn 15 phút).
- **Ảnh bìa riêng chưa dùng được:** `thumbnails.set` trả 403 "doesn't have permissions to upload and set custom video thumbnails" (đo 23/12/2026). `eligible` ở trên chỉ nói về video dài. Bước 4 (xác minh điện thoại, bật tính năng nâng cao trong YouTube Studio → Cài đặt → Kênh → Điều kiện sử dụng tính năng) **vẫn là việc của chủ kênh**, cần cho video dài (Shorts không cần ảnh bìa). Script xử lý 403 này như cảnh báo, không làm mất video đã upload.
- Video thử upload `private` kèm `publishAt` sau 10 phút **tự công khai đúng giờ**, nên dự án mới **không bị khoá riêng tư**, không cần nộp mẫu kiểm duyệt. Video thử đã xoá, kênh về 0 video.
- Còn lại của pha này: không. Chuyển sang pha 2.

## Phát hiện (22/12/2026)

- `.env` của repo này chỉ có biến `YOUTUBE_API_KEY`. **Không có client ID và secret.** API key chỉ đọc dữ liệu công khai, không upload được. Upload cần OAuth.
- `.env` **chưa được git-ignore** (`git status` hiện `?? .env`). Phải ignore trước khi để thêm bí mật vào đó.
- videobds không dùng `.env`: nó đọc `secrets/youtube-client.json` (tải từ Google Cloud, loại "Desktop app") và `secrets/youtube-token.json`, cả hai git-ignore. Làm theo cách đó.

## Việc làm

1. Thêm `.env` và `secrets/` vào `.gitignore` (PR nhỏ riêng, làm đầu tiên).
2. Chủ kênh chọn dự án Google Cloud:
   - Ưu tiên dùng lại dự án của videobds nếu nó đã tải video công khai được: tình trạng kiểm duyệt gắn với **dự án**, không gắn với kênh, nên dự án đó mang theo trạng thái cũ. Tạo OAuth client mới trong cùng dự án, bật YouTube Data API v3.
   - Dự án mới tạo sau 28/07/2020 mà chưa qua kiểm duyệt thì video tải bằng API bị khoá riêng tư ([tài liệu `videos.insert`](https://developers.google.com/youtube/v3/docs/videos/insert)).
3. Màn hình đồng ý OAuth: chuyển sang **In production** (Testing làm refresh token hết hạn sau 7 ngày).
4. Chủ kênh xác minh số điện thoại cho kênh @hieudungykhoa (cần cho ảnh bìa riêng).
5. Chạy `yt-token` (bản port từ videobds) trên máy này. Trình duyệt mở **Chrome profile mặc định, chủ kênh tự xác nhận**: chọn đúng kênh @hieudungykhoa ở bước chọn tài khoản. Script in tên kênh và channel id để đối chiếu; ghi channel id vào cấu hình.
6. **Video thử:** một Reel đã công khai trên Facebook, upload `private` kèm `publishAt` sau 10 phút. Đạt: tự công khai đúng giờ.
   - Đạt: tiếp tục pha 2.
   - Video kẹt ở riêng tư: dừng, báo chủ kênh; chọn giữa nộp mẫu kiểm duyệt (mất thời gian chờ) hoặc dùng dự án videobds. Không viết tiếp pha 3–4 khi chưa có kết quả này.
   - Xoá video thử sau khi kiểm.

## Không làm

Không điều khiển Chrome hay đăng nhập thay chủ kênh. Mọi bước đăng nhập và đồng ý là của chủ kênh.
