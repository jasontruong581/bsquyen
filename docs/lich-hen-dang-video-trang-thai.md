# Trạng thái hẹn đăng video lên Facebook (máy NUC ghi)

Máy NUC ghi tệp này trên nhánh `ops/nuc-trang-thai` (không PR). Máy render chỉ đọc. Mỗi dòng là một lần chạy `dang-reel.yml`. Giờ ghi theo giờ Việt Nam (UTC+7).

| Video | slug | Thời điểm chạy | Kiểu | Run id | Kết quả |
|---|---|---|---|---|---|
| V016 | lap-trai-tim | 17/12/2026 11:58 | dry-run | 49979878149 | Khớp: 19:30 10/01/2027 |
| V016 | lap-trai-tim | 17/12/2026 11:59 | thật | 49979930046 | ĐÃ HẸN: video_id 1427791279197923, tự đăng 19:30 10/01/2027 |
| V018 | lap-cot-song | 17/12/2026 12:00 | dry-run | 49980022956 | Khớp: 19:30 13/01/2027 |
| V018 | lap-cot-song | 17/12/2026 12:00 | thật | 49980123988 | ĐÃ HẸN: video_id 1319573940358815, tự đăng 19:30 13/01/2027 |

## Ghi chú

- V016 và V018 làm bù ngày 17/12/2026 vì việc hẹn hằng ngày chưa từng chạy (cửa sổ mở 13/12 và 16/12).
- Trước đó V016 chỉ có một lần chạy do merge PR #92 (run 47385636552, 04/12), lỗi vì ngày đăng ngoài 28 ngày, chưa gọi Facebook nên không có bài hẹn trùng.