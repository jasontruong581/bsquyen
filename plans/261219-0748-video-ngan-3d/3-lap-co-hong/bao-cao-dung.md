# Báo cáo dựng V031 "Lắp cổ họng" (lap-co-hong)

Ngày dựng: 19/12/2026. Nhánh `feat/video-v031-lap-co-hong` (worktree `D:\Project\bsquyen\.worktrees\v031`).

## Kết quả
- File: `video/V031 - 2026-12-19 - lap-co-hong/out/lap-co-hong.mp4` (không commit, thư mục `out/` bị ignore), cùng `khung-hinh.jpg` và `poster.jpg` trong thư mục đó.
- Độ dài 121,5 giây, 1080x1920, 30 fps. Dài hơn 90 giây nên đăng qua `/videos` như đã ghi trong `post.json` (`ngay_dang` 2027-02-08).
- Lời đọc giữ nguyên bản đã duyệt, không thêm khối `phat_am`.
- Nhạc: `hazy-after-hours` (chính, Mixkit #132), `just-keep-walking` (từ cảnh "Chúc mừng", Mixkit #963), giấy phép Mixkit Music Free, không cần ghi công; dòng "Nhạc: (chọn khi dựng)" đã bỏ khỏi caption, còn dòng BodyParts3D.

## Mô hình 3D, mã FJ đã dùng
Chi tiết bảng ở mục 5 của `NGUON.md`. Tóm tắt: lưỡi FJ2761; hàm dưới FJ3289; hàm trên FJ3269+FJ3375; răng FJ1254–1281 (trừ vài mã); vòm miệng mềm FJ2741/2753/2762; họng (các cơ khít họng) FJ2740/2742/2747/2752/2754/2759; nắp thanh quản FJ2770; xương móng FJ2772; sụn giáp FJ2808; sụn nhẫn FJ2769; sụn phễu FJ2775/2792; dây thanh FJ2787/2788/2805/2806; khí quản FJ2541; phế quản chính FJ2450/2539; thực quản FJ2563; dạ dày FJ2564; đốt sống cổ FJ3161/3164/3167/3170/3172/3176/3177. File `video/public/mo-hinh/co-hong-day-du.glb` (2,7 MB), ghi công CC BY 4.0 đã thêm vào `GHI-CONG.txt`.
- Khác với dự kiến trong `NGUON.md` cũ: BodyParts3D CÓ dây chằng và cơ thanh âm nên dùng làm dây thanh trên mặt cắt; bộ dữ liệu KHÔNG có lưới họng riêng (dùng các cơ khít họng) và KHÔNG có phổi (Bản 5 chỉ dẫn tới chỗ chia hai phế quản).

## Kiểm tra
- `npm test`: 121/121 đạt. `npm run typecheck`: chỉ còn lỗi TS2307 cũ của V001–V018 (thiếu `timeline.json` trên máy này), không có lỗi ở V031.
- Kiểm tự động (`check-video.ts` chép từ nhánh v024, vì script này chưa có trên main): đạt định dạng H.264 yuv420p bt709 + AAC, 1080x1920, 30 fps, tiếng dài bằng hình, -14,0 LUFS, đỉnh thật -1,5 dBTP, không khung đen ở cuối. Mục "Độ dài ≤ 90 giây" báo lỗi (121,5 giây): đúng như dự kiến với video dài, không phải lỗi dựng.
- Lưu ý định dạng: bản Remotion ra `yuvj420p` (dải đầy đủ, nhãn bt470bg) nên tôi chuyển lại sang yuv420p dải tv, bt709 (đổi ma trận bt601 sang bt709 đúng chuẩn, x264 crf 16, tiếng giữ nguyên). Cách này khác `render.mjs` hiện có trên main (nó giữ yuvj420p); các video 3D khác trên main vẫn là yuvj420p.
- `blackdetect`: không có đoạn đen. Quét khung trắng (YMIN ≥ 230, 5 khung/giây, 607 mẫu): YMIN lớn nhất 50, không có khung trắng.
- Đã xem toàn bộ `khung-hinh.jpg`.
- Whisper (`kiem-giong.py`, ngưỡng 0,85): 13/15 cảnh đạt. Dưới ngưỡng:
  - s7 (Bản 6, 0,75): Whisper viết số bằng chữ số ("25-33 cm") và nghe "Bản sáu" thành "tảng 6", "ống này" thành "ấm này"; nội dung đúng.
  - s11 (Bạn có biết, 0,73): Whisper viết số thành "500-700", "1-1,5"; câu cuối nghe "1-1,5 xe" thay vì "giây rưỡi". Nên nghe lại đoạn cuối s11 xem "một giây rưỡi" có rõ không.
  - s15 đạt 0,86 (sát ngưỡng).

## Chưa đẹp hoặc cần chủ kênh nhìn
- Họng chỉ có các cơ khít họng, nên lớp họng là ống cơ bán trong suốt, không phải một khối họng liền như sách vẽ.
- Bản 4 và Bản 5 có cảnh zoom sát thanh quản nhìn lệch từ trên xuống; hình dây thanh nhìn từ trên xuống ở góc phải là hình vẽ bằng code (có ghi "hình minh hoạ").
- Phế quản chỉ hiện hai nhánh chính, không có phổi.
- Hộp "NHÌN TỪ TRÊN XUỐNG" nằm sát dòng "hình minh hoạ" ở Bản 4.
- Mở đầu (cả cổ họng nhìn nghiêng) hơi nhỏ so với khung dọc, phần dạ dày nằm cuối khung.
- Dùng Nô-nô rất nhỏ ở góc, đúng phong cách Bản N.