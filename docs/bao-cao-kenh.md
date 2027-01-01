# Báo cáo kênh tuần

Sáng thứ Tư (hẹn 02:17 giờ VN, GitHub có hôm chạy trễ vài tiếng), GitHub Actions mở một **issue "Báo cáo kênh tuần dd/mm – dd/mm/yyyy"** cho tuần vừa xong
(thứ Hai–Chủ nhật). Chạy thứ Tư để số liệu YouTube của Chủ nhật đã về đủ và kịp cho buổi chọn chủ đề tối thứ Tư. Mục đích: có số liệu để chọn hướng phát triển kênh **bền vững**, vừa đem thêm kiến thức cho người
xem, vừa làm nền cho việc kiếm tiền sau này. Issue là bản lưu lâu dài.

- Workflow: `.github/workflows/bao-cao-kenh.yml`
- Script: `scripts/bao-cao-kenh.mjs` (dựng báo cáo), `scripts/thong-ke-youtube.mjs`, `scripts/thong-ke-facebook-video.mjs`
- Test: `scripts/bao-cao-kenh.test.mjs`
- Dùng chung secret với đăng video (`YOUTUBE_*`) và báo cáo tháng (`FB_PAGE_ID`, `FB_PAGE_ACCESS_TOKEN`). Không cần thêm secret. Refresh token YouTube phải có quyền `yt-analytics.readonly` (token cấp trước khi thêm quyền này: chạy lại `npm run yt-token` rồi cập nhật secret `YOUTUBE_REFRESH_TOKEN`).

## Trong báo cáo có gì

| Phần | Trả lời câu hỏi |
|---|---|
| Điểm cần để ý | Tuần này có gì đáng chú ý, mẫu đã đủ lớn để tin chưa |
| 1. Tổng quan kênh | Lượt xem, giờ xem, % video được xem, đăng ký ròng, thích/bình luận/chia sẻ: tuần này, tuần trước, từ đầu |
| 2. Từng video | Video nào xem nhiều/ít, người xem xem hết bao nhiêu phần trăm, video nào kéo đăng ký |
| 3. Shorts hay video dài, loạt nào | Nên đầu tư dạng nào (Shorts, video dài, loạt lắp cơ quan 3D, bài y khoa ngắn) |
| 4. Khán giả tìm đến từ đâu | Khung Shorts, tìm kiếm, đề xuất, bên ngoài; từ khoá tìm kiếm mang người xem tới |
| 5. Khán giả là ai | Tuổi, giới tính, quốc gia, thiết bị |
| 6. Giữ chân người xem | Người xem bỏ đi ở đoạn nào (5%, 10%, 25%, 50%, 75%, 95% video) |
| 7. YouTube và Facebook | Cùng một video, nền tảng nào giữ người xem và tạo tương tác tốt hơn |
| 8. Nhịp đăng | Tuần đăng nhiều video có kéo lượt xem mỗi video xuống không |
| 9. Tiến độ kiếm tiền | Còn bao xa tới điều kiện YouTube Partner Program |

Video Facebook được ghép với video YouTube bằng phần đầu caption (cùng cách `binh-luan-reel.mjs` ghép Reel với `post.json`).
Phần nào không lấy được (thiếu quyền, Meta đổi tên chỉ số…) thì ghi rõ lý do ở mục "Phần không lấy được"; báo cáo **luôn được tạo**.

## Giới hạn số liệu cần nhớ

- **Kênh nhỏ thì số liệu nhiễu.** Báo cáo tự cảnh báo "mẫu còn nhỏ" dưới 1.000 lượt xem hoặc dưới 10 video có từ 10 lượt xem.
  Chưa đổi hướng chỉ vì một tuần; tuần nào cũng đọc, nhưng quyết định theo xu hướng 4 tuần trở lên.
- **Số liệu YouTube trễ 1–2 ngày**, nên ngày cuối tuần có thể còn tăng.
- **Không có CTR ảnh bìa** (lượt hiển thị, tỉ lệ bấm): YouTube không cung cấp qua API. Xem trong YouTube Studio → Analytics → Tiếp cận.
- **Tuổi/giới tính** chỉ hiện khi đủ người xem để không lộ danh tính.
- **Mốc kiếm tiền** (`MOC_KIEM_TIEN` trong script) lấy theo trang trợ giúp YouTube nhưng đã đổi nhiều lần. Luôn đối chiếu mục *Kiếm tiền* trong Studio.

## Chạy thử, chạy lại

Actions → **Báo cáo kênh tuần** → Run workflow. Mặc định `tao_issue` tắt: báo cáo hiện trong **tóm tắt của lần chạy**, không mở issue.
Bật `tao_issue` để mở issue thật (chạy lại cùng tuần không mở issue thứ hai). Hoặc chạy trên máy có `.env` và `secrets/`:
`node scripts/bao-cao-kenh.mjs --den-ngay=2027-01-03`.

## Nhịp làm việc mỗi tuần

| Khi nào | Việc |
|---|---|
| Sáng thứ Tư | Issue báo cáo tự mở |
| Tối thứ Tư | Đọc báo cáo, chọn chủ đề và dạng video, duyệt kịch bản |
| Tối thứ Năm | Đọc giọng, làm hình, dựng |
| Tối thứ Sáu | Xem bản dựng, sửa, duyệt, hẹn đăng |

## Cách đọc để chọn hướng đi

1. **Đọc "Điểm cần để ý" trước, rồi bảng nhóm (mục 3).** So *% xem trung bình* và *đăng ký trên 1.000 lượt xem* giữa các nhóm: lượt xem cao
   mà người xem bỏ đi sớm là nội dung "hấp dẫn nhưng không giữ được"; % xem cao mà ít lượt xem là nội dung tốt cần tiêu đề/ảnh bìa tốt hơn.
2. **Mục 6 (giữ chân)** chỉ ra phần mở đầu: nếu còn dưới 60% người xem ở 10% đầu, sửa 3 giây đầu của loạt video đó.
3. **Mục 4 (nguồn, từ khoá).** Khung Shorts cho lượt xem nhanh nhưng đến rồi đi; tìm kiếm cho lượt xem chậm nhưng bền. Chủ đề người ta thật sự
   gõ tìm là chủ đề nên làm video dài và bài Kiến thức.
4. **Mục 7 (hai nền tảng).** Cùng video mà khác % xem hay tương tác nhiều thì đó là tín hiệu để chỉnh định dạng riêng cho từng nền tảng.
5. **Mục 9.** Giờ xem video dài (3.000–4.000 giờ trong 365 ngày) là mốc khó nhất của một kênh mới. Giờ xem Shorts **không** tính vào đó.
