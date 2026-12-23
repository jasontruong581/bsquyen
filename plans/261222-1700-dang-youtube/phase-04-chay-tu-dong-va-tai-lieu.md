# Pha 4: chạy tự động, tài liệu, đuổi kịp

## Nơi chạy

Đề xuất: **GitHub Actions** (`dang-youtube.yml`), giống cách Facebook đang chạy ở repo này, không phụ thuộc một máy nào bật hay tắt. Bí mật nằm trong secrets của GitHub: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`, `YT_CHANNEL_ID` (đặt bằng `gh secret set`, không in ra log).

Phương án khác: máy NUC chạy tác vụ hằng ngày như videobds. Chọn Actions vì videobds từng hỏng im lặng gần ba tuần khi job nằm trên máy. Nếu pha 1 cho thấy phải dùng dự án Google của videobds và chủ kênh không muốn đưa token lên GitHub, quay lại phương án NUC.

## Việc làm

1. Workflow: chạy mỗi ngày (khoảng 09:00 giờ VN) và `workflow_dispatch` có `slug`, `dry_run`. Mặc định mỗi lần chạy upload **một** video tới hạn: video đầu tiên trong bảng có `duoc_chay` và chưa có trên kênh, ngày YouTube từ hôm nay trở đi.
2. Cảnh báo: job lỗi hoặc có video bị bỏ qua thì mở issue `[job-loi] dang-youtube`, lần sau thành công tự đóng (như `chay-job.ps1` của videobds). Hai ngày liền không upload được video nào dù còn video tới hạn cũng báo.
3. Tài liệu: `docs/tu-dong-dang-youtube.md` (thiết lập token, xử lý sự cố, quy tắc ngày). Cập nhật `CLAUDE.md` (lệnh và quy tắc) và ghi ngắn ở `docs/video-dai-render.md` mục "Sau khi chủ kênh duyệt": thêm bước điền dòng vào `youtube/lich-dang.json`. Domain: link trong mô tả dùng một hằng số, để đổi sang bsquyen.com chỉ sửa một chỗ (thêm vào checklist đổi domain).
4. Chạy đuổi kịp: chạy thật từ ngày chủ kênh chốt. Ngày đầu chạy tay với `dry_run=true`, đối chiếu giờ công khai với bảng, rồi chạy thật.
5. Video mới: thêm dòng vào `youtube/lich-dang.json` cùng lúc hẹn Facebook, ngày YouTube bằng ngày Facebook.

## Đạt khi

- Hai tuần liên tiếp mỗi ngày một video lên đúng giờ, không có issue lỗi mở.
- Từ ngày bắt kịp, mọi video lên YouTube cùng ngày Facebook.
- Chủ kênh xem kênh @hieudungykhoa trong YouTube Studio, thấy đủ lịch hẹn.

## Rollback

Tắt workflow (`gh workflow disable`). Video đã hẹn xoá hoặc đổi giờ trong Studio. Không ảnh hưởng Facebook.
