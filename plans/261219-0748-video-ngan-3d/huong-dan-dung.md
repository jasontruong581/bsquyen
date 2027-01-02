# Hướng dẫn dựng chung cho 5 video ngắn 3D (V029–V033)

Kịch bản đã được chủ kênh duyệt ngày 19/12/2026. Việc của mỗi người dựng: đưa kịch bản vào pipeline, dựng hình 3D, lồng giọng, render, kiểm tra, commit và push nhánh riêng. **Không** mở PR, **không** tải Release, **không** đăng gì.

## Môi trường

- Máy Windows. **Chỉ dùng PowerShell** (Windows PowerShell 5.1, không có `&&`); Bash trên máy này hỏng.
- Repo: `D:\Project\bsquyen`. Mỗi video một worktree riêng (xem bảng bên dưới), tạo từ `origin/main`:
  `git -C D:\Project\bsquyen worktree add -b <nhánh> D:\Project\bsquyen\.worktrees\<thư mục> origin/main`
  rồi chạy `npm ci` trong `<worktree>\video`.
- Bộ OBJ BodyParts3D 4.0 (giảm 99% mặt, đơn vị mm, trục z lên, phía trước là -y) đã tải sẵn, **chỉ đọc**:
  `C:\Users\Admin\AppData\Local\Temp\claude\s\178917807801\scratchpad\bp3d\obj\isa_BP3D_4.0_obj_99\FJxxxx.obj`
  Danh mục tên bộ phận (FJ id ↔ tên tiếng Anh): `...\scratchpad\bp3d\isa_parts_list_e.txt`.
- `VIENEU_PYTHON = C:\Users\Admin\AppData\Local\Programs\Python\Python313\python.exe` (lồng giọng và `scripts/kiem-giong.py`).

## Khuôn mẫu phải đọc trước

- **V021 "Lắp quả thận"** (mẫu gần nhất, cùng kiểu Bản 1–7, mô hình BodyParts3D): nhánh `origin/feat/video-v021`, thư mục `video/V021 - 2026-12-10 - lap-qua-than/` (`canh-3d/*`, `chuyen-doi-than.mjs`, `sfx-map.ts`, `NGUON.md`, `post.json`) và `video/public/mo-hinh/GHI-CONG.txt` trên nhánh đó. Lấy bản đọc được bằng `git -C D:\Project\bsquyen show "origin/feat/video-v021:<đường dẫn>"`, hoặc `git archive` ra thư mục nháp riêng.
- **V018 "Lắp cột sống"** trên `main` (đã merge): `video/V018 - 2026-12-09 - lap-cot-song/`, `video/src/Root.tsx`.
- Phân tích phong cách: `plans/261125-0909-video-reels/phan-tich-video-mau-co-may-co-the.md` (trên `main` sau khi merge PR #111, nếu chưa có thì `git show origin/chore/don-dep-repo:<đường dẫn>`).
- Nhạc và SFX: `docs/video-nhac-sfx.md`, `video/public/music/danh-muc-nhac.json`, danh mục SFX trong `video/public/sfx/`.
- Giọng điệu: `docs/video-giong-dieu.md`.

## Phong cách bắt buộc

- Khổ dọc 1080x1920, 30 fps, theo vùng an toàn Reels (`video/src/common/layout.ts`), như V021.
- Nhãn "BẢN N" góc trái trên, hộp danh sách 7 linh kiện tick dần ở góc. Mỗi bản thêm đúng bộ phận lời đọc nói tới, camera đưa tới bộ phận đó.
- Mô hình giải phẫu thật từ BodyParts3D cho mọi phần có trong bộ dữ liệu. Phần không có (phế nang, lông chuyển, tiểu đảo tuỵ, dây thanh, dải nối gân…) vẽ bằng code, kèm dòng nhỏ "hình minh hoạ · vẽ to hơn thật" khi phóng đại.
- Thẻ số liệu: số lớn, dòng nguồn nhỏ ngay trên hình (lấy từ `NGUON.md`).
- Nền xanh đậm, camera luôn chuyển động chậm, vật chính to và ở giữa, không để khoảng trống lớn. Mascot Nô-nô **rất nhỏ** như V021; không đánh số series.
- Phụ đề như V021. Không có chữ nào tràn khung.

## Các bước

0. Worktree và nhánh đã được tạo sẵn (bảng dưới), đừng tạo lại. Chạy `npm ci` trong `<worktree>\video`.
1. Tạo thư mục `video/V0NN - 2026-12-19 - <slug>/`; chép `script.json`, `NGUON.md`, `post.json` từ `plans/261219-0748-video-ngan-3d/<thư mục kịch bản>/` (lấy bản mới nhất ở checkout chính `D:\Project\bsquyen\plans\...`, thư mục này chưa có trong git). Đặt `"id": "V0NN"` trong `post.json`; giữ nguyên lời đọc đã duyệt (chỉ được thêm khối `phat_am` nếu TTS đọc sai).
2. Viết `chuyen-doi-<slug>.mjs` theo mẫu `chuyen-doi-than.mjs` của V021: chọn FJ id cho từng bộ phận trong mục "Mô hình 3D cần" của `NGUON.md`, đổi trục và đơn vị như V021, xuất `video/public/mo-hinh/<slug>-day-du.glb` (nén như V021, cỡ file vừa phải). Thêm một mục ghi công cho file mới vào `video/public/mo-hinh/GHI-CONG.txt` (nói rõ đã chọn bộ phận nào và chỉnh gì, theo đúng giấy phép CC BY 4.0). Ghi FJ id đã dùng vào `NGUON.md`.
3. Dựng `canh-3d/` theo khuôn V021 (cùng cấu trúc file), đăng ký composition trong `video/src/Root.tsx` (chỉ thêm dòng của video này).
4. Nhạc: dùng đúng cặp bài được giao ở bảng dưới, theo cách của V021 (`sfx-map.ts`: `MUSIC` là bài chính, `MUSIC_END` chỉ vào ở đoạn "Chúc mừng"). Đây là nhạc Mixkit, không cần ghi công: file cục bộ ở `D:\Project\bsquyen\video\public\audio-local\` (gitignore), chép nguyên thư mục `audio-local` sang `<worktree>\video\public\` và **không commit**. Xoá dòng `Nhạc: (chọn khi dựng)` khỏi caption, giữ dòng BodyParts3D; ghi tên bài và giấy phép vào `NGUON.md` như V021. SFX ít và nhẹ, chỉ từ danh mục có giấy phép, đổi luân phiên theo `docs/video-nhac-sfx.md`.
5. Lồng giọng: `npm run voice -- V0NN` (có khoá GPU, xem dưới).
6. Kiểm tra: `npm test` và `npm run typecheck` (lỗi TS2307 cũ do thiếu timeline V001–V016 bỏ qua; không được có lỗi mới). Chụp vài khung (giữa mỗi Bản) để tự xem: mô hình đúng chỗ, không đen, không trắng, không chữ tràn.
7. Render: `npm run render -- V0NN` (khoá GPU) ra `out/<slug>.mp4`, `khung-hinh.jpg`, `poster.jpg`. Rồi `npm run check:video -- "<mp4>"`, `blackdetect`, quét khung trắng (YMIN ≥ 230), và `python scripts/kiem-giong.py V0NN`. Xem hết `khung-hinh.jpg` bằng công cụ Read.
8. Commit trên nhánh của mình (conventional commit, **không** ghi tên AI, **không** `Co-Authored-By`), push `git push -u origin <nhánh>`. Không đụng `main`, không merge, không mở PR.
9. Viết báo cáo ngắn bằng tiếng Việt vào `D:\Project\bsquyen\plans\261219-0748-video-ngan-3d\<thư mục kịch bản>\bao-cao-dung.md`: độ dài video, FJ id đã dùng, nhạc, kết quả kiểm tra, các cảnh Whisper chấm dưới 0,85, chỗ nào còn chưa đẹp.

## Khoá GPU (bắt buộc, 5 người dựng cùng lúc và máy còn job khác)

GPU là RTX 2060 6 GB, dùng chung với các dự án khác (`D:\Project\videoengineer`, `videobds`, `videodev`) và V028 đang render. Mọi việc dùng GPU (lồng giọng, chụp khung, render, Whisper) phải:

1. Giữ khoá chung bằng cách tạo file mới, nếu file đã có thì chờ:
   `New-Item -ItemType File D:\Project\bsquyen\.worktrees\.gpu.lock -ErrorAction Stop` (thất bại = người khác đang giữ, chờ 60 giây rồi thử lại, tối đa 3 giờ). Ghi vào file tên video của mình.
2. Trước khi chạy, kiểm không có tiến trình `remotion`, `chrome-headless-shell` hay VieNeu của dự án khác (Get-CimInstance Win32_Process, xem CommandLine); có thì chờ. **Không bao giờ kill tiến trình không phải của mình.**
3. Xong việc thì xoá file khoá ngay. Không giữ khoá trong lúc viết code.

Viết code, đổi mô hình và chạy test không cần khoá.

## Bảng phân công

| Video | Slug | Thư mục kịch bản | Worktree | Nhánh | Nhạc chính / nhạc kết |
|---|---|---|---|---|---|
| V029 | lap-la-phoi | `1-lap-la-phoi` | `.worktrees\v029` | `feat/video-v029-lap-la-phoi` | `vastness` / `mountains` |
| V030 | lap-khop-goi | `2-lap-khop-goi` | `.worktrees\v030` | `feat/video-v030-lap-khop-goi` | `pop-06` / `digital-clouds` |
| V031 | lap-co-hong | `3-lap-co-hong` | `.worktrees\v031` | `feat/video-v031-lap-co-hong` | `hazy-after-hours` / `just-keep-walking` |
| V032 | lap-tuyen-tuy | `4-lap-tuyen-tuy` | `.worktrees\v032` | `feat/video-v032-lap-tuyen-tuy` | `mountains` / `vastness` |
| V033 | lap-ban-tay | `5-lap-ban-tay` | `.worktrees\v033` | `feat/video-v033-lap-ban-tay` | `digital-clouds` / `pop-06` |
