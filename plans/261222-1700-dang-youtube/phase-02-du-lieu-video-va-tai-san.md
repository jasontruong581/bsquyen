# Pha 2: bảng lịch, metadata, tài sản

## Vì sao cần bảng riêng

`post.json` của video từ V019 trở đi nằm trên nhánh PR chưa merge, nên uploader chạy từ `main` không thấy. Thêm tệp `youtube/lich-dang.json` trên `main`, độc lập với nhánh. Nguồn ngày Facebook là `docs/lich-hen-dang-video.md` (nhánh `ops/lich-hen-dang`) và `ngay_dang` trong `post.json`.

## Mỗi mục trong bảng

| Trường | Ý nghĩa |
|---|---|
| `id`, `slug` | như `post.json`; slug trỏ tới Release `video-<slug>` |
| `ngay_fb` | ngày Facebook đăng (YYYY-MM-DD) |
| `loai` | `shorts` (dọc, ≤ 180 giây) hoặc `dai` (ngang 16:9) |
| `tieu_de` | ≤ 100 ký tự, không nêu tên bác sĩ |
| `mo_ta` | ≤ 5.000 byte UTF-8: ý chính, link bài Kiến thức liên quan, dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ", ghi công nhạc CC BY nếu có (`docs/video-nhac-sfx.md`) |
| `the` | thẻ, ít và sát chủ đề |
| `duoc_chay` | `true` chỉ khi video đã được chủ kênh duyệt (cột "Được chạy thật" của bảng NUC); mặc định `false` |

Video dài thêm mốc chương lấy từ `timeline.json` (mốc đầu 00:00).

## Tài sản

- Shorts: dùng lại `<slug>.mp4` trên Release đã có (bản đăng Facebook).
- Video dài: bản Facebook có đốt phụ đề, không dùng cho YouTube. Cần `vxxx-day-du-youtube-1440p.mp4`, `.srt` và `poster.jpg` (từ `out/` trên máy render). Mở rộng `scripts/tai-video-len-release.mjs` để đẩy thêm ba tệp này lên cùng Release, rồi chạy lại cho V022–V028.
- Kiểm từng video bằng ffprobe: khuôn hình và độ dài khớp `loai`; khai báo `shorts` mà dài hơn 180 giây thì lỗi.

## Việc làm

1. Chủ kênh duyệt một lần toàn bộ tiêu đề, mô tả (một PR, đọc trên bảng) vì đây là nội dung y tế công khai.
2. Test: bảng hợp lệ, ngày đúng quy tắc, tiêu đề và mô tả trong giới hạn, `duoc_chay` khớp bảng NUC.
