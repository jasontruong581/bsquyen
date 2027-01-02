# Báo cáo dựng V033 "Lắp bàn tay" (slug `lap-ban-tay`)

Nhánh `feat/video-v033-lap-ban-tay` (worktree `D:\Project\bsquyen\.worktrees\v033`), commit `93c877d`, đã push. Không mở PR, không tải Release, không đăng.

## Kết quả

- File: `D:\Project\bsquyen\.worktrees\v033\video\V033 - 2026-12-19 - lap-ban-tay\out\lap-ban-tay.mp4` (44,7 MB, gitignore), kèm `khung-hinh.jpg` và `poster.jpg` cùng thư mục.
- 1080x1920, 30 fps, h264 + aac. Dài **113,7 giây** (giọng 113,6 s), nên đăng qua `/videos`, không qua API Reels (vượt 90 giây).
- Dựng hình ~2 phút trên RTX 2060; giọng VieNeu "Ngọc Linh", lời đọc giữ nguyên bản đã duyệt, không cần khối `phat_am`.

## Mô hình (BodyParts3D 4.0, CC BY 4.0, bàn tay phải)

- Cổ tay: thuyền FJ3383, nguyệt FJ3374, tháp FJ3390, đậu FJ3382, thang FJ3388, thê FJ3389, cả FJ3361, móc FJ3367.
- Xương bàn tay I–V: FJ3350, FJ3352, FJ3354, FJ3356, FJ3358.
- Xương ngón: cái FJ3327, FJ3198; trỏ FJ3322, FJ3303, FJ3193; giữa FJ3325, FJ3306, FJ3196; áp út FJ3326, FJ3292, FJ3197; út FJ3323, FJ3304, FJ3194.
- Xương quay FJ3349, xương trụ FJ3391, dây chằng giữ gân gấp FJ1471.
- Cơ-gân duỗi: FJ1492 (các ngón), FJ1491 (ngón út), FJ1493 (ngón trỏ), FJ1495, FJ1494 (ngón cái), FJ1484 (dạng ngón cái dài).
- Cơ-gân gấp: FJ1475 + FJ1499 (nông), FJ1497 (sâu), FJ1498 (gấp ngón cái dài).
- Vẽ bằng mã lệnh, có chú thích "hình minh hoạ": dây thần kinh giữa (BodyParts3D không có), dải nối giữa các gân duỗi (vẽ to hơn thật), đường gân duỗi ở cảnh mặt bàn, mặt bàn, xung sáng, cử động các đốt ngón (gập, duỗi, ngón cái chạm ngón khác).
- Ghi công và các chỉnh sửa: `video/public/mo-hinh/GHI-CONG.txt`; bảng FJ trong `NGUON.md` mục 3.

## Âm thanh

- Nhạc chính "Digital Clouds" (Mixkit id 175), nhạc kết "Pop 06" (Mixkit id 698, vào lúc ~106 s). Cả hai Mixkit Music Free, không bắt buộc ghi công, chỉ dùng file cục bộ.
- SFX theo vai trò trong `sfx-map.ts`, tránh 8 SFX cũ và `hope-piano`.
- Độ to -13,9 LUFS, đỉnh thật -1,5 dBTP.

## Kiểm tra

- `npm test`: 121/121 đạt.
- `npm run typecheck`: không có lỗi mới; chỉ còn TS2307 cũ (18 timeline của video khác, không có trong worktree).
- check-video: đạt kích thước, 30 fps, aac, tiếng dài bằng hình, -13,9 LUFS, -1,5 dBTP, không khung đen cuối. Hai mục "LỖI" là do công cụ viết cho Reels: độ dài > 90 s (chủ ý, video dài) và `yuvj420p` (do cách `render.mjs` copy luồng hình, giống các video khác).
- blackdetect: không có đoạn đen. Quét khung trắng: YMIN lớn nhất 42 trên 3408 khung (không khung trắng).
- Xem `khung-hinh.jpg` toàn bộ (38 khung) và ~35 khung chụp riêng: mô hình đúng chỗ, không đen, không trắng, không chữ tràn; thẻ s13 và s15 không che hẳn mô hình.

## Whisper (`kiem-giong.py`, model small, CPU): 12/16 đạt, 4 dưới 0,85, không nghi lặp âm

| Cảnh | Khớp | Nhận xét |
|---|---|---|
| s1 (mở đầu) | **0,48** | Whisper nghe ra câu "Hãy subscribe cho kênh..." cho 3 giây đầu (lỗi ảo giác quen thuộc của Whisper), các đoạn sau (3–9,9 s) nghe đúng. Wav có tiếng đều từ giây 0 (-19 dB). **Nên một người nghe lại 3 giây đầu** ("Thử ngay nhé! Úp bàn tay xuống bàn,"). |
| s4 | 0,78 | "xương" bị nghe thành "sương", số đọc "14"/"2"; thuộc dạng Whisper nghe lệch, không thấy lặp âm. |
| s7 | 0,76 | "gân duỗi" nghe thành "cần xũ ích", "cơ duỗi" thành "cờ xũ ích": cần nghe lại cách đọc "duỗi". |
| s13 | 0,75 | Chỉ khác ở "mỗi" nghe thành "ngữ"; số và nội dung đúng. |

Hai cảnh sát ngưỡng: s2 0,86, s6 0,87.

## Còn chưa đẹp

- Cảnh mở: bàn tay đặt trên mặt bàn chiếm nửa trên khung, phần dưới khung trống hơn; ngón giữa gập chạm bàn và ngón áp út nhấc lên tương đối nhỏ, nhìn kỹ mới rõ (đã nâng cổ tay ~4 cm để ngón giữa chạm mặt bàn).
- Đầu cảnh s2 "Bản 1" (khoảng 10–12 s): màn hình chỉ có nền, tiêu đề "Bản 1" và hộp tick vài giây trước khi 8 xương cổ tay hiện (mô hình hiện theo nhịp lời "tám").
- Nhãn pill vừa xuất hiện trong 2–3 khung có thể thấy bản thu nhỏ ở mép phải rồi mới bung (hiệu ứng pop theo gốc bên phải).
- s10 (khoảng 57 s, vào ống cổ tay) camera zoom rất gần, xương ngón bị cắt ở mép trên 1 giây.
- Hình xương là mô hình giải phẫu BodyParts3D giảm 99% mặt nên bề mặt hơi thô khi zoom sát (cảnh cổ tay).
- Dải nối và dây thần kinh giữa là hình minh hoạ vẽ bằng mã, không phải giải phẫu thật; đã chú thích trên màn hình.

## Điểm cần chủ kênh xem (từ `NGUON.md`)

Giải thích trò "ngón áp út không nhấc lên được" là phần suy ra một phần từ nguồn; câu "Ngón áp út không có cơ duỗi riêng" chưa có nguồn ghi nguyên văn. Chi tiết ở mục "Điểm cần chủ kênh xem" trong `NGUON.md`.

## Ghi chú kỹ thuật cho người sau

- `npm run render -- V033` không chạy được trong worktree mới vì `src/index.ts` nạp timeline của các video khác (gitignore). Mình render bằng `dev-render.mjs` + `dev-v033.tsx` (chỉ composition V033), hai file không commit, còn trong `video/` của worktree, cùng `dev-stills.mjs`.
- `check-video.ts` và `kiem-giong.py` chưa có trên `main` (chỉ có ở nhánh V024 và V028); mình chạy bản sao ngoài repo. Whisper chạy trên CPU nên không cần khoá GPU.
