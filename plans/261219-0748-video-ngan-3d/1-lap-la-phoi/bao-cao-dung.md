# Báo cáo dựng V029 "Lắp lá phổi"

- Nhánh: `feat/video-v029-lap-la-phoi` (commit 56fc154, đã đẩy lên origin; chưa tạo PR, chưa merge).
- Video: `D:\Project\bsquyen\.worktrees\v029\video\V029 - 2026-12-19 - lap-la-phoi\out\lap-la-phoi.mp4` (cùng thư mục có `khung-hinh.jpg`, `poster.jpg`; thư mục `out/` bị ignore, chưa commit).
- Độ dài: 116,6 giây, 1080x1920, 30 fps, 65,8 MB. Dài hơn 90 giây nên job đăng sẽ đăng qua `/videos` (đúng dòng video 3D dài).
- Lời đọc: giữ nguyên bản đã duyệt (16 cảnh, giọng Ngọc Linh).

## Mô hình
- `video/public/mo-hinh/la-phoi-day-du.glb` (7,4 MB), bộ chuyển `chuyen-doi-phoi.mjs`, ghi công trong `GHI-CONG.txt`.
- Bộ phận thật từ BodyParts3D 4.0 (id FJ): khí quản FJ2541; thanh quản FJ2808 và FJ2440; phế quản gốc FJ2539 (phải), FJ2450 (trái); 97 mảnh cây phế quản FJ2441–FJ2538 trừ FJ2450; cơ hoành FJ3131; 24 xương sườn, 14 sụn sườn, xương ức, 12 đốt sống ngực, xương đòn; tim mờ làm mốc từ FJ2428, FJ2438, FJ2439. Danh sách đầy đủ ở `NGUON.md`.
- BodyParts3D không có mô phổi, màng phổi, nguyên khối tim: hai bao phổi dựng bằng mã lệnh (bao lồi quanh cây phế quản thật, cắt theo trung thất, thành ngực, cơ hoành). Nhánh tiểu phế quản, phế nang, mao mạch, màng phổi, lông chuyển, chất nhầy, khói cũng vẽ bằng mã; mọi cảnh có dòng "hình minh hoạ".

## Nhạc
Nhạc chính "Vastness", từ cảnh "Chúc mừng" chuyển sang "Mountains"; cả hai của Mixkit (giấy phép Mixkit, không cần ghi công), file cục bộ trong `video/public/audio-local/music/` (gitignore). Caption đã bỏ dòng nhạc, giữ dòng BodyParts3D.

## Kiểm tra
- `npm test`: 121/121 đạt. `npm run typecheck`: không lỗi ngoài TS2307 cũ.
- `check:video` (script lấy từ nhánh v024, vì main chưa có): đạt kích thước, 30 fps, AAC, tiếng dài bằng hình, -13,9 LUFS, đỉnh thật -1,5 dBTP, không khung đen cuối. Hai mục báo lỗi: độ dài ≤ 90 giây (dự kiến, video dài 116,6 s) và "Hình h264 yuvj420p pc/bt470bg" (V021 render 3D bằng cùng cách cũng báo y hệt, là đặc trưng của đường render `--gl=angle`).
- blackdetect: 0 đoạn đen. Quét khung trắng: YMIN lớn nhất 43 (< 230), 0 khung trắng.
- `kiem-giong.py` (Whisper small, CPU): 12/16 cảnh ≥ 0,85, 0 nghi lặp âm. Dưới 0,85:
  - s5 0,83 (Bản 4, "phế nang", "li ti", "cacbonic": Whisper nghe sai tên riêng y khoa).
  - s10 0,68 và s11 0,76: Whisper viết số thành chữ số ("17.000", "70", "140m vuông") và nghe "sân ten nít" thành "xân tên ít"; lời đọc thật đúng chữ.
  - s15 0,82: số "50–80" viết bằng chữ số, "tầm soát ung thư" nghe thành "tầm xuất ung tư". Nên cho chủ kênh nghe lại các cảnh có số: s10, s11, s15.
- Đã xem toàn bộ `khung-hinh.jpg`: không có chữ tràn, không khung trống lâu.

## Còn chưa trau chuốt
- Nhãn (pill) 3D neo bằng toạ độ ước lượng; vài nhãn lệch vài chục điểm ảnh so với bộ phận khi máy quay đang bay (đã chỉnh các cảnh chính qua ảnh tĩnh, chưa xem hết từng khung video).
- Khi máy quay bay vào cảnh Bản 7 (khoảng giây 51–53) thấy thoáng đồ vật vẽ bằng mã nằm trước ngực và vài đường nhãn thừa trong 1–2 giây chuyển cảnh.
- Cơ hoành còn hai trụ ngắn đã cắt bằng mặt phẳng (nhìn nghiêng thấy mép cắt).
- Ảnh tĩnh kiểm tra bằng GL phần mềm; bản cuối dựng bằng GPU nên màu/đổ bóng có thể khác chút.
- `NGUON.md` bản trong `plans/261219-0748-video-ngan-3d/1-lap-la-phoi/` chưa cập nhật; bản đã cập nhật nằm trong thư mục video của nhánh.