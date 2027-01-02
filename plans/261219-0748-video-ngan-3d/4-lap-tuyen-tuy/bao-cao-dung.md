# Báo cáo dựng V032 "Lắp tuyến tuỵ" (lap-tuyen-tuy)

Nhánh: `feat/video-v032-lap-tuyen-tuy` (commit a20aeb0, đã push, chưa mở PR, chưa merge). Worktree: `D:\Project\bsquyen\.worktrees\v032`.

## Kết quả
- MP4: `D:\Project\bsquyen\.worktrees\v032\video\V032 - 2026-12-19 - lap-tuyen-tuy\out\lap-tuyen-tuy.mp4` (cùng thư mục: `khung-hinh.jpg`, `poster.jpg`; thư mục `out/` bị gitignore).
- Độ dài 119,5 giây, 1080x1920, 30 fps, H.264 yuv420p bt709 + AAC. Dài hơn 90 giây nên khi đăng phải qua `/videos`.
- Dựng hình khoảng 5,4 phút (gl=angle, concurrency 1, khoá GPU).

## Mô hình (FJ, BodyParts3D 4.0, CC BY 4.0), file `video/public/mo-hinh/tuy-day-du.glb` (800 KB)
- Tuỵ FJ1895; ống tuỵ FJ1896; tá tràng FJ2573; dạ dày FJ2564; lách FJ2561; túi mật FJ2817
- Ống mật FJ3079, FJ3080, FJ3096, FJ3123
- Gan FJ2816, FJ2819 đến FJ2824 (FJ2409 bỏ vì trùng)
- Cột sống T11, T12, L1, L2, L3: FJ3155, FJ3156, FJ3157, FJ3159, FJ3162
- Tuỵ trong bộ dữ liệu là một khối: đầu/thân/đuôi tô vùng bằng mã lệnh. Đã ghi vào `NGUON.md` và `GHI-CONG.txt`.
- Mapping FJ lấy từ `isa_element_parts.txt` do phiên khác tải (chép nguyên bản, không tải thêm), đã đối chiếu với V021 (thận phải FJ3147).

## Nhạc / SFX
- Nền `mountains`, bài kết `vastness` (Mixkit, không cần ghi công, tệp cục bộ trong `public/audio-local/`, không commit). Caption đã bỏ dòng "Nhạc: (chọn khi dựng)", giữ dòng BodyParts3D.
- SFX trong `sfx-map.ts`, không dùng 8 SFX cũ bị cấm.

## Kết quả kiểm tra
- `npm test`: 121/121 đạt. `npm run typecheck`: chỉ còn lỗi TS2307 cũ (timeline V001–V016 thiếu), không có lỗi mới.
- `check:video`: 8/9 mục đạt (H.264 bt709, 1080x1920, 30 fps, AAC, tiếng dài bằng hình, **-13,8 LUFS**, **đỉnh -1,5 dBTP**, không khung đen cuối). Mục duy nhất trượt là "độ dài ≤ 90 giây" (119,6 s), đúng dự kiến cho video dài.
- `blackdetect`: 0. Quét khung trắng (YMIN ≥ 230, 2 khung/giây): 0.
- Đã xem `khung-hinh.jpg` toàn bộ: không chữ tràn, không khung trống lâu; 16 cảnh đều có hộp tick, nhãn, thẻ nguồn.
- `kiem-giong.py` (Whisper small): 11/16 cảnh ≥ 0,85, không nghi lặp âm. **Cảnh dưới 0,85** (Whisper nghe sai từ y khoa, cần chủ kênh nghe tay):
  - s2 0,78 (nghe "giải khoảng 15cm", "cuộc sống": xăng ti mét, cột sống)
  - s6 0,84 (tiểu đảo, hoóc môn)
  - s8 0,84 ("chìa khoá" nghe thành "chiều khóa")
  - s12 0,82 (tiểu đảo; số "một gam", "một đến hai phần trăm" nghe đúng)
  - s16 0,80 ("phô lô" = Follow nghe thành "follow", chữ "tuỵ")

## Việc làm khác lề so với hướng dẫn
- `npm run render -- V032` không chạy được trong worktree này vì `Root.tsx` đăng ký V001–V016 mà thiếu `public/<slug>/timeline.json` (lỗi có sẵn). Tôi dựng bằng một script tạm cùng quy trình (Remotion, `--gl=angle`, loudnorm -14, `khung-hinh.jpg`, `poster.jpg`) với entry riêng chỉ có V032, rồi xoá script tạm. Kết quả tương đương `render.mjs`.
- `check:video` và `kiem-giong.py` không có trên nhánh này; tôi chép tạm từ worktree v024 để chạy rồi xoá, không commit.

## Chưa thật đẹp / lưu ý
- Chuyển cảnh bay camera giữa kính lúp và cụm tuỵ-gan (khoảng 34 s, 42–43 s, 65–66 s) thoáng thấy mô hình quá gần hoặc nền xám lớn trong khoảng nửa giây.
- Cảnh "Bản 1" (cột sống) nhìn nghiêng khá rối vì dạ dày che tuỵ; cột sống chỉ hiện chưa tới 1 giây.
- Ở cảnh "Bạn có biết" đến "Lưu ý", thẻ chữ chiếm phần trên, tuỵ nằm thấp và phụ đề đè lên phần dưới mô hình.
- Hộp tick chữ cỡ 36 px, nhãn 38 px: đọc được nhưng nhỏ hơn mức lý tưởng ở một số nhãn hai dòng.
- `video/scripts/__pycache__/` còn untracked trong worktree (hook chặn xoá), không commit.
- Ngày đăng, hẹn đăng, PR, Release: chưa làm (đúng yêu cầu).
