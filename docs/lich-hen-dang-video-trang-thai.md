# Trạng thái hẹn đăng video lên Facebook (máy NUC ghi)

Máy NUC ghi tệp này trên nhánh `ops/nuc-trang-thai` (không PR). Máy render chỉ đọc. Mỗi dòng là một lần chạy `dang-reel.yml`. Giờ ghi theo giờ Việt Nam (UTC+7).

| Video | slug | Thời điểm chạy | Kiểu | Run id | Kết quả |
|---|---|---|---|---|---|
| V016 | lap-trai-tim | 17/12/2026 11:58 | dry-run | 49979878149 | Khớp: 19:30 10/01/2027 |
| V016 | lap-trai-tim | 17/12/2026 11:59 | thật | 49979930046 | ĐÃ HẸN: video_id 1427791279197923, tự đăng 19:30 10/01/2027 |
| V018 | lap-cot-song | 17/12/2026 12:00 | dry-run | 49980022956 | Khớp: 19:30 13/01/2027 |
| V018 | lap-cot-song | 17/12/2026 12:00 | thật | 49980123988 | ĐÃ HẸN: video_id 1319573940358815, tự đăng 19:30 13/01/2027 |
| V019 | lap-con-mat | 17/12/2026 12:57 | dry-run | 49987851615 | LỖI (dự kiến): ngay_dang 16/01/2027 còn ngoài cửa sổ 28 ngày của Facebook (lúc đó còn 30 ngày). Chưa hẹn gì, không có lần chạy thật. Thử lại từ 19/12/2026 |
| V019 | lap-con-mat | 19/12/2026 20:05 | dry-run | 50490905950 | Khớp: 17:30 15/01/2027 |
| V019 | lap-con-mat | 19/12/2026 20:05 | thật | 50490968235 | ĐÃ HẸN: video_id 1884332186150438, tự đăng 17:30 15/01/2027 |
| V020 | lap-tai-trong | 20/12/2026 20:05 | dry-run | 50628919996 | Khớp: 17:30 17/01/2027 |
| V020 | lap-tai-trong | 20/12/2026 20:05 | thật | 50628965798 | ĐÃ HẸN: video_id 1763824481740945, tự đăng 17:30 17/01/2027 |
| V021 | lap-qua-than | 22/12/2026 20:05 | dry-run | 51064795594 | Khớp: 17:30 19/01/2027 |
| V021 | lap-qua-than | 22/12/2026 20:05 | thật | 51064895556 | ĐÃ HẸN: video_id 1961540334809985, tự đăng 17:30 19/01/2027 |
| V023 | viem-gan-b | 26/12/2026 20:05 | dry-run | 51951825178 | Khớp: 17:30 23/01/2027 |
| V023 | viem-gan-b | 26/12/2026 20:05 | thật | 51951920373 | ĐÃ HẸN: video_id 2184452432162710, tự đăng 17:30 23/01/2027 |
| V025 | hp-va-ung-thu-da-day | 28/12/2026 20:05 | dry-run | 52301018137 | Khớp: 17:30 25/01/2027 |
| V025 | hp-va-ung-thu-da-day | 28/12/2026 20:05 | thật | 52301096627 | ĐÃ HẸN: video_id 1870654447377319, tự đăng 17:30 25/01/2027 |
| V026 | ung-thu-dai-truc-trang | 30/12/2026 20:05 | dry-run | 52756128151 | Khớp: 17:30 27/01/2027 |
| V026 | ung-thu-dai-truc-trang | 30/12/2026 20:05 | thật | 52756209281 | ĐÃ HẸN: video_id 1273535775026382, tự đăng 17:30 27/01/2027 |
| V027 | cham-soc-giam-nhe-va-kiem-soat-dau | 01/01/2027 20:05 | dry-run | 53142516855 | Khớp: 17:30 29/01/2027 |
| V027 | cham-soc-giam-nhe-va-kiem-soat-dau | 01/01/2027 20:05 | thật | 53142574863 | ĐÃ HẸN: video_id 2088820819195092, tự đăng 17:30 29/01/2027 |

## Ghi chú

- V016 và V018 làm bù ngày 17/12/2026 vì việc hẹn hằng ngày chưa từng chạy (cửa sổ mở 13/12 và 16/12).
- Trước đó V016 chỉ có một lần chạy do merge PR #92 (run 47385636552, 04/12), lỗi vì ngày đăng ngoài 28 ngày, chưa gọi Facebook nên không có bài hẹn trùng.
- 17/12/2026: run 49987851615 (V019) là lần chạy thử script ở chế độ giả lập ngày, chỉ dry-run. Log chỉ có dòng "ngay_dang 2027-01-16 xa quá 28 ngày"; không có lần gọi Facebook nào.
- 18/12/2026: bảng lịch đánh số lại (HP là V025, đại trực tràng V026, chăm sóc giảm nhẹ V027; tên nhánh giữ số cũ). V025–V027 là CÓ, mở cửa sổ 05/01, 08/01, 12/01/2027, chưa chạy gì. Nhánh và Release `video-<slug>` của cả ba đã có trên GitHub.
- Việc hẹn hằng ngày: Windows Task Scheduler `bsquyen-hen-dang-video` (20:05), chạy ngày 17/12 và 18/12/2026 lúc 20:05, kết quả 0, không có việc tới hạn, không commit. Lần kế 19/12/2026 20:05. Trong app Desktop không có việc hẹn đăng video (chỉ có `viet-bai-kien-thuc-bsquyen`, đang tắt).
- Đối chiếu đăng trùng được làm bằng tệp này, sổ cái cục bộ và log các lần chạy `dang-reel.yml` (không truy cập Meta Business Suite từ máy NUC). Slug đã có lần chạy thật thành công thì không chạy lại.
