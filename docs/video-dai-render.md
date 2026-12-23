# Render video dài 16:9 (bài học từ V022–V027)

Cách dựng bản cuối cho dòng video bệnh khổ ngang (khung bốn khe `canh-v2/`, composition `Vxxx-full-fb` có đốt phụ đề và `Vxxx-full-yt` không phụ đề). Mọi lệnh chạy trong `video/` bằng PowerShell; Bash trên máy render không dùng được.

## Trước khi render

- Giọng thật phải có sẵn: `npm run voice -- Vxxx` (cần `VIENEU_PYTHON`) ghi `public/<slug>/timeline.json` và `public/<slug>/audio/`. Hai thư mục này bị gitignore, chỉ nằm trên máy.
- `src/Root.tsx` đăng ký mọi video trên nhánh. Nhánh chồng nhau (V025 → V026 → V027) thì **phải có đủ `public/<slug>/timeline.json` của mọi video đã đăng ký**, thiếu một cái là render lỗi ngay. Bản sao giọng của mọi video đã render nằm ở `D:\Project\bsquyen\video\public\` trên máy render.
- GPU (RTX 2060) dùng chung với dự án khác. Trước khi render, kiểm không còn tiến trình `remotion` nào; đang có thì chờ, **không kill tiến trình không phải của mình**. Chỉ chạy một job GPU một lúc, giữ tệp `.render.lock` trong thư mục video trong lúc render.

## Lệnh (cách chính: `render:seek`)

`npm run render:seek` dựng hình bằng seek2mp4 0.2.9 (Electron + NVENC, chỉ Windows + GPU NVIDIA), tiếng vẫn do Remotion xuất, chạy song song.

Chuẩn bị một lần: `npx -y seek2mp4@0.2.9 setup` (tải Electron khoảng 160 MB). Script mặc định gọi `npx -y seek2mp4@0.2.9`, nằm trong cache npm: không cần cài toàn máy hay đặt biến môi trường. Xoá cache npm hoặc đổi driver thì seek2mp4 báo `SETUP_REQUIRED`: chạy lại `setup`.

```powershell
npm run render:seek -- Vxxx --entry "<thư mục>/canh-v2/entry-full.tsx" --comp Vxxx-full-fb --name vxxx-day-du-facebook-1080p
npm run render:seek -- Vxxx --entry "<thư mục>/canh-v2/entry-full.tsx" --comp Vxxx-full-yt --name vxxx-day-du-youtube-1440p --scale 1.3333333333333333 --qp 20
```

- Script tự giữ khoá GPU `<repo>/.worktrees/.gpu.lock` (đổi bằng `GPU_LOCK`), làm loudnorm hai lượt (`I=-14:TP=-1.5:LRA=11`), chặn đỉnh ở -2 dB, ghép AAC 192k với hình copy thẳng và xuất `khung-hinh.jpg`, `poster.jpg` vào `out/` của video.
- Làm tay thêm: bản sao `<slug>.mp4` (tên dùng cho Release) và `vxxx-day-du-youtube.srt` (`npm run srt -- Vxxx` rồi đổi tên).
- `--qp` mặc định 23 (càng nhỏ tệp càng to). seek2mp4 dùng QP cố định của NVENC, không phải `--crf` của x264.
- `--scale` không phải tính năng của seek2mp4 mà do `scripts/render-seek-shim.js` phóng khung. `--seconds 60` để thử đoạn đầu; `--out-dir` để không ghi đè `out/`.
- Nhánh video chưa có script này thì merge `main` vào trước.

**Shim phụ thuộc phiên bản:** đã kiểm với Remotion 4.0.535 và seek2mp4 0.2.9. Đổi phiên bản một trong hai thì phải thử lại (đếm khung trễ, mục dưới) trước khi dùng.

### Kiểm khung trễ

seek2mp4 chụp ngay khi `remotion_renderReady = true`, lúc cờ còn của khung trước, nên canvas WebGL (R3F) có thể mang nội dung khung cũ: ở điểm cắt lộ một khung của cảnh trước. Lớp DOM (video 2D) cũng thỉnh thoảng trễ (V028: 0–3 khung mỗi lần dựng). Shim đã đợi trang commit và canvas vẽ xong mới cho chụp. `check:video`, soi khung đen/trắng và SSIM trung bình **không** bắt được lỗi này.

Cần kiểm lại khi đổi phiên bản Remotion, seek2mp4, three/R3F hoặc sửa shim (kể cả để tăng tốc: bỏ đợi ở video 2D làm khung trễ quay lại), và khi video có kiểu canvas mới. Dựng cùng một đoạn bằng cả hai đường (đoạn phải có điểm cắt cảnh 3D; `render:seek` luôn dựng từ khung 0) rồi so:

```powershell
npm run render:seek -- Vxxx --seconds 60 --out-dir "$env:TEMP\kiem-tre"
npx remotion render src/index.ts <comp> "$env:TEMP\kiem-tre\goc.mp4" --frames=0-1799 --gl=angle
npm run check:tre -- "$env:TEMP\kiem-tre\<comp>.mp4" "$env:TEMP\kiem-tre\goc.mp4"
```

Đạt khi `khung trễ: 0`; lệnh thoát mã 1 nếu có khung trễ. Số đo ngày 23/12/2026: V034 trước sửa trễ 46/1934 khung, sau sửa 0; V028 sau sửa 0/13635.

Cái giá: mỗi khung thêm khoảng 2,7 ms (V034 phần dựng hình 18 → 29 s; V028 1080p tổng khoảng 90 → 130 s, chưa kể bundle), vẫn nhanh hơn Remotion nhiều.

### Màu lệch giữa hai bản: so cùng một entry

seek2mp4 không đổi màu: cùng một bundle thì hai đường cho cùng màu. Màu lệch là do hai bản **dựng từ hai entry khác nhau**. `THREE.ColorManagement.enabled` là cờ toàn cục và màu tạo ở cấp module chốt theo cờ lúc nạp. Bundle chính (`src/index.ts`) tắt cờ trước mọi video (`src/common/mau-three.ts`; trước đây do V005 tắt). Một entry thử chỉ có một video thì không tắt, nên màu ra khác bản đã duyệt.

Ví dụ ngày 23/12/2026: bản V034 dựng từ entry chỉ có V034 có nền đỏ rượu tối (58,14,24), còn bản đã đăng có nền hồng tím (131,66,88). Hai số này đúng là cùng mã `#3A0E18` khi có và khi không đổi từ sRGB sang linear. Dựng lại bằng entry có tắt cờ trước thì 510 khung đầu đạt SSIM thấp nhất 0,937 so với bản đã đăng, không còn khung nào dưới 0,9.

- So hai đường thì dùng đúng entry của bản cần so. Video trong Root thì dùng `src/index.ts`, đó cũng là mặc định của `render:seek`.
- Entry mới cho video trong Root (entry thử, entry riêng) phải `import './common/mau-three'` (sửa đường dẫn cho đúng) **đầu tiên**.
- Video 3D mới: đừng đặt cờ này trong code video. Bật lại cờ trong component (như V018, V034) chỉ đổi màu tạo lúc render, còn màu cấp module vẫn theo trạng thái tắt, nên kết quả khó đoán.

### Video dài và bộ nhớ

Repo videogeneralknowledge gặp `electron.exe` rò bộ nhớ (`RADAR_PRE_LEAK_64`), Windows reset driver GPU (`nvlddmkm` sự kiện 153) rồi seek2mp4 dừng "stream stalled" khi dựng 22.417 khung 1440p trong một lần; họ phải dựng theo đoạn 3000 khung rồi ghép. Ở đây V028 (13.635 khung, 1080p và 1440p) dựng trọn một lần không lỗi nên script **không** chia đoạn. Video dài hơn nhiều mà gặp dấu hiệu trên thì mới thêm chia đoạn.

Số đo ngày 22/12/2026, V028 (454,5 giây, RTX 2060), tính cả bundle:

| Bản | `render:seek` | Remotion (dự phòng) | SSIM so với Remotion |
|---|---|---|---|
| Facebook 1080p, 62 MB | khoảng 1,6 phút | khoảng 17 phút (riêng dựng hình 990 giây) | 0,996 (thấp nhất 0,968) |
| YouTube 1440p, 105 MB | khoảng 1,7 phút | 15–18 phút | 0,996 (thấp nhất 0,972) |

Video 3D: thử 10 giây đầu V018 với `--scale`, SSIM 0,992 so với `remotion --scale`.

### Dự phòng: render bằng Remotion (khi `render:seek` lỗi)

Giữ tệp khoá GPU khi render. Mỗi bản mất khoảng 15–18 phút cho video 6–7 phút.

1. Bản Facebook 1080p:
   `npx remotion render "<thư mục>/canh-v2/entry-full.tsx" Vxxx-full-fb out/raw-fb.mp4 --concurrency=1 --gl=angle --color-space=bt709`
2. Bản YouTube 1440p: như trên với `Vxxx-full-yt`, thêm `--scale=1.3333333333333333 --crf=16` (giữ đủ chữ số, ít hơn là Remotion từ chối kích thước).
3. Tiếng: loudnorm hai lượt (lượt 1 đo, lượt 2 áp `measured_*`), `I=-14:TP=-1.5:LRA=11`, ra WAV 48 kHz; rồi ghép AAC 192k với hình copy thẳng từ raw, `-movflags +faststart`. Xong thì xoá `raw-*.mp4`.
4. Tệp ra trong `out/`: `vxxx-day-du-facebook-1080p.mp4`, bản sao `<slug>.mp4`, `vxxx-day-du-youtube-1440p.mp4`, `vxxx-day-du-youtube.srt`, `khung-hinh.jpg` (fps=1/3, tile 6xN, rộng 240), `poster.jpg`.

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
   **Rồi đẩy bản YouTube:** `node scripts/tai-ban-youtube-len-release.mjs <slug>` (thêm `--dry-run` để xem trước). Lệnh lấy `*youtube-1440p.mp4` và
   `*youtube.srt` trong `out/`, kiểm tra (khuôn ngang ≥ 1080p, SRT hợp lệ) và đẩy lên cùng Release với tên `<slug>-youtube.mp4`, `<slug>.srt`.
   Job đăng YouTube **không đăng** video dài nếu thiếu hai tệp này; xong **trước sáng ngày `ngày đăng − 17`** (xem `docs/tu-dong-dang-youtube.md`).
2. Đổi tiêu đề và thêm dòng trạng thái vào PR (ghi rõ **KHÔNG MERGE**).
3. Thêm dòng vào bảng `docs/lich-hen-dang-video.md` trên nhánh `ops/lich-hen-dang` (máy NUC đọc bảng này và tự hẹn); push bằng `git push origin ops/lich-hen-dang:ops/lich-hen-dang`.
4. Chép `out/` và `public/<slug>/` về checkout chính `D:\Project\bsquyen\video\` rồi xoá worktree.

## Merge PR video

Merge PR có `post.json` mới vào `main` là job đăng Reel tự chạy. Chỉ merge khi video **đã được hẹn** và `post.json` trên nhánh đã có `"da_hen": "<id video Facebook>"`: job thấy `da_hen` sẽ bỏ qua, không đăng trùng. Chưa có `da_hen` thì không merge.

## Đánh số lại video

Phiên cloud có thể đặt trùng số với video trên máy. Khi dời số: `git mv` thư mục, thay `Vxxx` trong thư mục đó và trong `src/Root.tsx` theo thứ tự **giảm dần** (số lớn trước, để khỏi thay chồng), làm lần lượt trên các nhánh chồng nhau rồi merge nhánh dưới lên nhánh trên. Tên nhánh giữ số cũ, ghi chú trong PR và trong bảng NUC.
