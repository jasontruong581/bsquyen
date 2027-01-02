# Báo cáo dựng V030 "Lắp khớp gối"

- Nhánh: `feat/video-v030-lap-khop-goi` (commit `f5615de`, đã push, chưa PR, chưa merge)
- Video: `D:\Project\bsquyen\.worktrees\v030\video\V030 - 2026-12-19 - lap-khop-goi\out\lap-khop-goi.mp4` (cùng thư mục: `khung-hinh.jpg`, `poster.jpg`; `out/` bị ignore, không commit)
- Độ dài 116,0 giây, 1080x1920, 30 fps, H.264 yuv420p bt709 + AAC. Lời đọc giữ nguyên bản đã duyệt, không thêm khối `phat_am`.

## Mô hình
- BodyParts3D 4.0 (CC BY 4.0), chân phải: xương đùi FJ3365, xương chày FJ3387, xương mác FJ3366, xương bánh chè FJ3381, cơ thẳng đùi FJ1433, cơ rộng ngoài FJ1442, cơ rộng trong FJ1443, cơ rộng giữa FJ1441. File `video/public/mo-hinh/khop-goi-day-du.glb` (427 KB), ghi công trong `GHI-CONG.txt` và `NGUON.md`.
- Bộ dữ liệu không có sụn khớp, sụn chêm, dây chằng chéo/bên, màng hoạt dịch: vẽ bằng mã, trên hình có dòng "hình minh hoạ". Sụn khớp tạo từ chính mặt xương thật. Gân cơ tứ đầu và gân bánh chè dùng phần đuôi thật của cơ thẳng đùi, tô màu ngà. Xương đùi được nhấc 0,55 cm để có khe khớp.

## Âm thanh
- Nhạc chính `pop-06` (Mixkit, không cần ghi công), nhạc kết `digital-clouds` chỉ ở màn "Chúc mừng". SFX luân phiên theo vai trò, không dùng hope-piano và 8 SFX cũ. Caption không có dòng "Nhạc:". File Mixkit để cục bộ trong `public/audio-local/`, không commit.

## Kiểm tra
- `npm test` (video): 121/121 đạt. `tsc --noEmit`: chỉ còn lỗi TS2307 cũ do thiếu timeline của các video khác, không có lỗi mới.
- `check-video`: đạt hình/kích thước/fps/tiếng/độ to -14,0 LUFS/đỉnh -1,5 dBTP/tiếng dài bằng hình/không khung đen cuối. **Một mục "LỖI": độ dài ≤ 90 giây (116 s)**: đã biết, video dài theo nội dung, đăng qua `/videos`.
- `blackdetect`: không có đoạn đen. Quét YMIN ≥ 230: không có khung trắng.
- Đã xem toàn bộ `khung-hinh.jpg` và các ảnh tĩnh từng Bản: xương đúng chỗ, sụn/sụn chêm/dây chằng đúng vị trí tương đối, không chữ tràn. Đã sửa: mép sụn xương đùi răng cưa (chia nhỏ lưới trước khi chọn vùng), thẻ "Ít ma sát hơn" đè hộp tick (thu hẹp, đặt bên trái).
- Whisper (`kiem-giong.py`, ngưỡng 0,85): 12/15 đạt, không nghi lặp âm. **Dưới ngưỡng**: s4 0,74 (nghe "sụn trên", "chữ C" đọc là "chữ xê" nên khác chữ, "điểm đệm" cho "đệm giảm xóc"), s9 0,82 ("sụn chêm" nghe thành "sụn chân"), s1 0,85 sát ngưỡng ("kỹ sư" nghe "tỷ sư"). Nên nghe lại ba cảnh này, đặc biệt chữ "chêm" ở s4 và s9.

## Còn lại / hạn chế
- Vị trí sụn chêm và dây chằng là minh hoạ theo giải phẫu thông thường, không đo từ ảnh chụp. Sụn chêm hiện như dải mỏng hình chữ C, nhìn ngang hơi giống tường.
- Gọi `npm run render -- V030` bằng `src/index.ts` cần timeline của V001–V016; ở worktree này render bằng điểm vào tạm (đã xoá, không commit), thêm `--color-space=bt709` để ra yuv420p bt709. `render.mjs` chung chưa có cờ này nên render mặc định ra yuvj420p.
- Kịch bản video dài hơn 90 giây nên cần đăng bằng `/videos`, không qua API Reels.
