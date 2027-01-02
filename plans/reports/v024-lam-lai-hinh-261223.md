# V024 Gan nhiễm mỡ: làm lại hình (23/12/2026)

Phần hình đã làm lại theo thẻ `v024-ban-thu-day-du`. Chủ kênh trả bản cũ vì ẩn dụ ngôi nhà/phố không phù hợp, Chương 3 (cơ chế) không rõ, và muốn có thêm 3D. Bản mới đã lên bàn duyệt (thẻ `v024-lam-lai-hinh`, order 109), đang chờ chủ kênh duyệt.

## Kết quả
- Nhánh `feat/video-gan-nhiem-mo` đã push, các commit từ 51cd593 tới f380ba2:

  | Commit | Nội dung |
  |---|---|
  | 2a01624 | Hạ tầng dùng chung, gan 3D BodyParts3D, khung `src/dai/ba-chieu.tsx` |
  | 9061228 | Chương 3 và Chương 7 |
  | d89dac1 | Chương 0, 1 và 8 |
  | 12b660e | Chương 2 và Chương 4 |
  | f380ba2 | Chương 5 và Chương 6 |

- Không còn ngôi nhà hay phố ở bất kỳ chương nào.
- **Chương 3:** dùng gan 3D bốn mức, vòng phóng to mô gan 3D, thẻ mức và thang mức.
- **Các chương còn lại:** dựng ở bối cảnh thật (phòng khám, phòng xét nghiệm, bếp, công viên), có người hoàn chỉnh.
- **Không đổi:** lời đọc, giọng, nhạc, phụ đề. SFX vẫn 125 tiếng, so từng mốc với `sfx-truoc.json`: giống hệt.
- **Kiểm tra:**
  - `npm test` 310 test: 285 qua, 0 lỗi.
  - `tsc` không có lỗi ở V024.
  - Bản render `out/v024-day-du-facebook-1080p.mp4`: 1920x1080, 471,8 s, blackdetect 0.
  - Đã xem lưới khung hình 6 giây một khung của cả video.

## Sau khi duyệt
1. Render bản YouTube 1440p:
   ```
   node scripts/render-seek.mjs V024 --entry "V024 - 2026-12-12 - gan-nhiem-mo/canh-v2/entry-full.tsx" --comp V024-full-yt --name v024-day-du-youtube-1440p --scale 1.3333333333333333 --qp 20
   ```
2. Chạy `npm run srt -- V024`.
3. Đưa lên Release: bản Facebook bằng `tai-video-len-release.mjs`, bản YouTube bằng `tai-ban-youtube-len-release.mjs` (chạy từ worktree tạm của main).
4. Đổi dòng V024 trong bảng NUC sang CÓ. Video đăng 10/02/2027, cửa sổ hẹn đăng mở 13/01/2027.

## Lưu ý
- `video/public/mo-hinh/GHI-CONG.txt` sẽ xung đột add/add với main nếu nhánh này được merge. Cách giải: lấy bản của nhánh.
- Video PR này không merge sau khi đã hẹn đăng.
- Câu "nhiều người dừng ở mức nhẹ" vẫn chờ bác sĩ xác nhận, như `NGUON.md` đã ghi.
- Điểm yếu nhỏ còn lại:
  - người đi bộ ở c6-5 chưa bước chân;
  - vóc dáng người ở c4-6 khác nhau chưa rõ;
  - vài cảnh mở đầu hơi thưa trong 1–2 giây đầu lúc hình đang hiện vào.
