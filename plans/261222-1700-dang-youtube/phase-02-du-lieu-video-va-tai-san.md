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
| `bia` | 1–3 dòng chữ to trên ảnh bìa, mỗi dòng tối đa 20 ký tự, dạng câu hỏi hoặc con số gây tò mò nhưng đúng nội dung video; `bia_khung` (1–8) chọn khung hình nền |
| `duoc_chay` | `true` chỉ khi video đã được chủ kênh duyệt (cột "Được chạy thật" của bảng NUC); mặc định `false` |

Video dài thêm mốc chương lấy từ `timeline.json` (mốc đầu 00:00).

## Quy tắc trình bày (chủ kênh chốt 23/12/2026)

- Tiêu đề kiểu gây tò mò (câu hỏi, con số) nhưng **câu trả lời có thật trong video**, không hù doạ, không hứa hẹn kết quả; tối đa 70 ký tự để không bị cắt trên điện thoại.
- Mô tả ngắn gọn, dưới 3.000 ký tự (hiện dài nhất khoảng 1.200); test chặn.
- Ảnh bìa theo khuôn video: **Shorts/Reels dọc 1080x1920 (9:16)**, video dài ngang 1280x720 (16:9). Chữ to, tương phản mạnh, dòng cuối màu vàng. Dựng bằng `scripts/tao-anh-bia-youtube.mjs` (nền navy, khung hình video nguyên vẹn trong thẻ cam; video dài thêm nhãn "VIDEO ĐẦY ĐỦ"), ra `youtube/anh-bia/<slug>-poster.jpg` (git-ignore), rồi đẩy lên Release bằng `--len-release`.

## Tài sản

- Shorts: dùng lại `<slug>.mp4` trên Release đã có (bản đăng Facebook).
- Video dài: bản Facebook có đốt phụ đề, không dùng cho YouTube. Cần bản `<slug>-youtube.mp4` (1440p, không phụ đề) và `<slug>.srt` từ `out/` trên máy render (`vxxx-day-du-youtube-1440p.mp4`, `vxxx-day-du-youtube.srt`). Chưa có thì uploader dùng tạm bản Facebook và không đặt `.srt`. Hiện đẩy tay: `gh release upload video-<slug> <tệp> --clobber` với đúng tên tài sản (chưa sửa `tai-video-len-release.mjs`).
- Ảnh bìa `<slug>-poster.jpg` cho mọi video (Shorts và dài), tạo như mục trên. Cần kênh bật tính năng nâng cao (xem pha 1), nếu chưa thì uploader chỉ cảnh báo.
- Kiểm từng video bằng ffprobe: khuôn hình và độ dài khớp `loai`; khai báo `shorts` mà dài hơn 180 giây thì lỗi.

## Việc làm

1. Chủ kênh duyệt một lần toàn bộ tiêu đề, mô tả (một PR, đọc trên bảng) vì đây là nội dung y tế công khai.
2. Test: bảng hợp lệ, ngày đúng quy tắc, tiêu đề và mô tả trong giới hạn, `duoc_chay` khớp bảng NUC.
