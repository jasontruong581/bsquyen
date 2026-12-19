# Render video dài 16:9 (bài học từ V022–V027)

Cách dựng bản cuối cho dòng video bệnh khổ ngang (khung bốn khe `canh-v2/`, composition `Vxxx-full-fb` có đốt phụ đề và `Vxxx-full-yt` không phụ đề). Mọi lệnh chạy trong `video/` bằng PowerShell; Bash trên máy render không dùng được.

## Trước khi render

- Giọng thật phải có sẵn: `npm run voice -- Vxxx` (cần `VIENEU_PYTHON`) ghi `public/<slug>/timeline.json` và `public/<slug>/audio/`. Hai thư mục này bị gitignore, chỉ nằm trên máy.
- `src/Root.tsx` đăng ký mọi video trên nhánh. Nhánh chồng nhau (V025 → V026 → V027) thì **phải có đủ `public/<slug>/timeline.json` của mọi video đã đăng ký**, thiếu một cái là render lỗi ngay. Bản sao giọng của mọi video đã render nằm ở `D:\Project\bsquyen\video\public\` trên máy render.
- GPU (RTX 2060) dùng chung với dự án khác. Trước khi render, kiểm không còn tiến trình `remotion` nào; đang có thì chờ, **không kill tiến trình không phải của mình**. Chỉ chạy một job GPU một lúc, giữ tệp `.render.lock` trong thư mục video trong lúc render.

## Lệnh

1. Bản Facebook 1080p:
   `npx remotion render "<thư mục>/canh-v2/entry-full.tsx" Vxxx-full-fb out/raw-fb.mp4 --concurrency=1 --gl=angle --color-space=bt709`
2. Bản YouTube 1440p: như trên với `Vxxx-full-yt`, thêm `--scale=1.3333333333333333 --crf=16` (giữ đủ chữ số, ít hơn là Remotion từ chối kích thước).
3. Tiếng: loudnorm hai lượt (lượt 1 đo, lượt 2 áp `measured_*`), `I=-14:TP=-1.5:LRA=11`, ra WAV 48 kHz; rồi ghép AAC 192k với hình copy thẳng từ raw, `-movflags +faststart`. Xong thì xoá `raw-*.mp4`.
4. Tệp ra trong `out/`: `vxxx-day-du-facebook-1080p.mp4`, bản sao `<slug>.mp4` (tên dùng cho Release), `vxxx-day-du-youtube-1440p.mp4`, `vxxx-day-du-youtube.srt` (`npm run srt -- Vxxx` rồi đổi tên), `khung-hinh.jpg` (fps=1/3, tile 6xN, rộng 240), `poster.jpg`.

Mỗi bản mất khoảng 15–18 phút cho video 6–7 phút.

## Kiểm tra trước khi đưa chủ kênh xem

- ffprobe: 1920x1080 và 2560x1440, độ dài hình và tiếng lệch dưới 0,05 giây.
- Độ to -14 LUFS, đỉnh thật không quá -1,4 dBTP.
- `blackdetect` = 0 và quét khung trắng (YMIN từ 230 trở lên) = 0.
- `npm run check:video -- <mp4 facebook> --wide` 8/8 (công cụ chưa nhận 1440p).
- `python scripts/kiem-giong.py Vxxx` (Whisper): chỉ là sàng lọc, Whisper nghe sai nhiều từ y khoa; đưa chủ kênh danh sách đoạn dưới 0,85, ưu tiên câu có con số, tên thuốc, tên riêng.
- Xem hết `khung-hinh.jpg`: chữ tràn, khung trống lâu, ruy băng chương.
- Nhạc: test khung kiểm chỉ CC0 hoặc CC BY có tệp; bài CC BY phải có trong dòng ghi công của caption (`docs/video-nhac-sfx.md`).

## Sau khi chủ kênh duyệt

1. `node scripts/tai-video-len-release.mjs <slug>` từ gốc repo. Release theo **slug** (`video-<slug>`), không theo số video: đổi số không ảnh hưởng Release.
2. Đổi tiêu đề và thêm dòng trạng thái vào PR (ghi rõ **KHÔNG MERGE**).
3. Thêm dòng vào bảng `docs/lich-hen-dang-video.md` trên nhánh `ops/lich-hen-dang` (máy NUC đọc bảng này và tự hẹn); push bằng `git push origin ops/lich-hen-dang:ops/lich-hen-dang`.
4. Chép `out/` và `public/<slug>/` về checkout chính `D:\Project\bsquyen\video\` rồi xoá worktree.

## Merge PR video

Merge PR có `post.json` mới vào `main` là job đăng Reel tự chạy. Chỉ merge khi video **đã được hẹn** và `post.json` trên nhánh đã có `"da_hen": "<id video Facebook>"`: job thấy `da_hen` sẽ bỏ qua, không đăng trùng. Chưa có `da_hen` thì không merge.

## Đánh số lại video

Phiên cloud có thể đặt trùng số với video trên máy. Khi dời số: `git mv` thư mục, thay `Vxxx` trong thư mục đó và trong `src/Root.tsx` theo thứ tự **giảm dần** (số lớn trước, để khỏi thay chồng), làm lần lượt trên các nhánh chồng nhau rồi merge nhánh dưới lên nhánh trên. Tên nhánh giữ số cũ, ghi chú trong PR và trong bảng NUC.
