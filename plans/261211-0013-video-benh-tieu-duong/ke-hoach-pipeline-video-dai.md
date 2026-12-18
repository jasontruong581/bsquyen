---
title: "Pipeline video dài loạt bệnh, áp dụng cho video Tiểu đường"
description: "Kế hoạch dựng video dài 16:9 (10–12 phút) trong bsquyen/video, lấy ý tưởng và một ít mã từ videogeneralknowledge, bắt đầu bằng bản thử một chương."
status: pending
priority: P2
effort: 5-8 ngày làm việc (ước lượng, xem mục E)
branch: main
tags: [video, video-dai, tieu-duong, remotion, ymyl]
created: 2026-12-11
---

# Kế hoạch: pipeline video dài cho loạt "bệnh" (video đầu: Tiểu đường)

Trạng thái: kế hoạch, chưa viết mã. Kịch bản đã duyệt: `plans/261210-2146-video-benh-tieu-duong/kich-ban-tieu-duong.md`.
Dữ kiện: `plans/reports/nghien-cuu-tieu-duong-261210.md`.

**Chủ kênh đã chốt (11/12/2026):**
- Giọng là VieNeu "Ngọc Linh" (giọng nữ) của bsquyen, không dùng KorvaTTS.
- Khổ ngang 16:9, 1920x1080, đăng YouTube và Facebook. Không làm bản dọc mặc định.

Quy ước: `file:dòng` là chỗ tôi đã đọc. "Suy đoán" là chỗ chưa có số đo.
Đường dẫn `vgk/` là viết tắt của `D:\Project\videogeneralknowledge\`.

---

## A. Tóm tắt pipeline tham khảo (videogeneralknowledge)

**Cổng duyệt của chủ kênh** (`vgk/docs/long-form-pipeline.md:5`):
1. Cổng 1: chọn chủ đề.
2. Cổng 2: duyệt kịch bản.
3. Cổng 3: xem bản hoàn chỉnh, chọn tiêu đề, ảnh bìa và đoạn mở.

Ngoài ba cổng còn một trang "xem trước bản đồ cảnh", không chờ chủ kênh. Mỗi giai đoạn tối đa 2 vòng review. Must fix do một agent mới áp dụng, không phải agent đã dựng (`:44-49`).

**Các giai đoạn và vai** (`:13-42`; vai là file trong `vgk/.claude/agents/lf-*.md`):

| # | Giai đoạn | Vai | Đầu ra |
|---|---|---|---|
| 1 | Chủ đề | session chính, radar tin nóng | chọn ở cổng 1 |
| 2 | Nghiên cứu | `lf-researcher` | `research.md` |
| 3 | Kịch bản | `lf-script-writer`, `lf-audience`, `lf-script-reviewer`, `lf-factchecker` | `script.md`, đi qua cổng 2 |
| 4 | Hướng hình | `lf-picture-director` (Opus) | `visual-direction.md` |
| 5 | Bản đồ cảnh | `lf-scenemap-maker`, `lf-scenemap-reviewer` | `scenemap.md` (bảng từng shot) |
| 6 | Dựng | `lf-3d-builder` | `content/<mã>/storyboard.json` (`"format":"wide"`) và đạo cụ |
| 7 | Nháp và duyệt hình | `lf-render-reviewer` | nháp `--scale=0.5`, tờ lưới |
| 8 | Nhạc và SFX | `lf-music-director` | nhạc theo chương, -14 LUFS |
| 9 | Xuất và đóng gói | `lf-packager`, `lf-script-writer` (chế độ hooks) | `hooks.md`, `package.md`, 2K; đi qua cổng 3; rồi `pack`, `release` |

**Định dạng dữ liệu:**
- `scenemap.md` là bảng từng shot gồm lời đọc nguyên văn, kiểu hình, camera, prop, chip, cùng dòng "CẦN DỰNG" cho đạo cụ mới (`vgk/.claude/agents/lf-scenemap-maker.md:10-11`).
- `storyboard.json` gồm `shots[]` với `narration`, `chapter`, `pauseAfter`, `camera`, `props`, `effects`, `chip`, `music`, `real` (lớp ảnh, bản đồ, `flatScene`, `nameCard`, `stat`...). Cấp tập có `thumbnails`, `sourceNote`, `endCredits`, `creditStyle` (`vgk/content/l006-cao-su-bi-mat-bi-danh-cap/storyboard.json:1-60`; `vgk/docs/overlays-audio-render.md:79-115`). Kiểu dữ liệu nằm ở `src/storyboard/types.ts` (41 KB), xử lý lớp ở `real-layers.ts` (72 KB).
- `voice.json` ghi thời gian shot, chữ và cụm phụ đề (`vgk/scripts/build-voice.ts:139-142`). Shot không cần `from`/`to`. Shot dài bằng lời đọc cộng phần nghỉ (`vgk/docs/narration-rules.md:10`).

**Công cụ kiểm** (`vgk/package.json:5-36`):

| Lệnh | Làm gì |
|---|---|
| `script:lint` | Đếm câu hỏi (cảnh báo ở 6, trượt ở 8), câu cụt, từ lặp kiểu bài giảng (`vgk/scripts/lib/script-lint.ts:13-21`) |
| `storyboard:stats` | Kiểm hợp lệ và đo nhịp. Video dài: shot 6–12 s, shot dài nhất ≤ 20 s, 4–10 cắt mỗi phút (`vgk/scripts/storyboard-stats.ts:34-39`) |
| Kiểm giọng bằng Whisper | `faster-whisper small` nghe lại, so với lời đọc bỏ dấu (`long-form-pipeline.md:51-53`). Script duy nhất có sẵn là `vgk/scripts/voice_timing_check.py`, chỉ đo độ lệch mốc chữ. Phần so khớp chữ theo shot không có script riêng (grep `faster_whisper` chỉ ra file này) |
| `sheet` | Tờ lưới khung hình, mỗi 6 s một khung, 6x4 khung mỗi tờ, kèm `index.txt` (`vgk/scripts/contact-sheet.ts:1-39`) |
| `check:video` | H.264 yuv420p, kích thước, 30 fps, AAC, -14 LUFS ±1, đỉnh thật ≤ -1 dBTP, khung đen ở cuối, `--wide/--2k/--partial` (`vgk/scripts/check-video.ts:1-36`) |
| `render:wide` | Có `--scale`, `--frames`, `--2k`, `--chunk`, `--retry-black`, soi khung đen, trắng và lẻ (`overlays-audio-render.md:142-174`) |

**Số đo thật trong tài liệu tham khảo:**

| Số đo | Giá trị | Nguồn |
|---|---|---|
| Độ dài | l001 716,7 s; l006 khoảng 793 s; thường 8–15 phút | `vgk/plans/long/l001-tau-khong-dung-kip/build-log.md:140`; `vgk/plans/long/l006-cao-su-bi-mat-bi-danh-cap/build-log.md:262` |
| Tốc độ đọc | khoảng 3,5 chữ/s (Korva). VieNeu "Ngọc Huyền" đo 3,99 chữ/s cả bài, 5,06 âm tiết/s lúc có tiếng, Whisper khớp 0,94 | `long-form-pipeline.md:57`; `vgk/plans/reports/voice-trials-261127.md:80` |
| Nháp 0,5 độ phân giải (3D) | 716 s video dựng trong khoảng 5 phút 6–13 giây | `l001 build-log.md:140,192,260` |
| 1080p 3D, concurrency 2 | khoảng 21.000 khung, 14 đoạn x khoảng 3,5 phút, tức khoảng 49 phút | `vgk/plans/reports/lf-3d-builder-261126-l004-final1080.md:53` |
| 1080p, cảnh có hậu kỳ | 0,063–0,09 s/khung | `vgk/plans/reports/look-dev-261119-canal.md:181-183` |
| 4K, một tab, RTX 2060 | 0,20 s/khung; cả lần dựng, soi và vá gần 4 giờ cho 21.137 khung; hai tab gây TDR | `overlays-audio-render.md:151` |
| 2K | 2560x1440, 12 Mbps, khoảng 1 GB cho 12 phút; mới thử 60 khung | `long-form-pipeline.md:42` |

---

## B. Dùng lại / chỉnh / bỏ cho video bệnh y khoa

Ghi chú cột "Mã/ý": **Chép** là sao chép mã sang `bsquyen/video` (chỉ mã, đã xem phần import). **Ý** là chỉ lấy ý tưởng, tự viết lại theo phong cách bsquyen.

**Không bao giờ chép tài sản của dự án tham khảo:** `public/sfx/`, `public/music/`, `public/images/`, `public/thumb-bg/`, `music-catalog.json`, `image-catalog.json`. Giấy phép SFX ở đó "theo lời chủ kênh, chưa xác minh độc lập" (`overlays-audio-render.md:41`). Nhạc, SFX và mô hình chỉ lấy từ danh mục của bsquyen (`docs/video-nhac-sfx.md`, nhánh `bsquyen-wt-audio`) và BodyParts3D đã kiểm (`plans/reports/kiem-giay-phep-mo-hinh-giai-phau-261209.md`).

| Thành phần | Quyết định | Mã/ý | Lý do |
|---|---|---|---|
| Vai agent nghiên cứu, biên kịch, audience | Bỏ cho video này | – | Kịch bản đã duyệt. Persona `lf-audience` 15–45 tuổi xem giải trí không hợp người nhà bệnh nhân |
| `lf-factchecker` | Chỉnh | Ý | Ở dự án tham khảo cho phép giai thoại không kiểm (`lf-factchecker.md:7-9`). Video y khoa ngược lại: mọi con số trên hình và trong lời phải khớp NGUON.md |
| `lf-picture-director`, `lf-scenemap-maker/reviewer` | Chỉnh | Ý | Giữ cách làm "hướng hình, rồi bản đồ cảnh, rồi review 2 vòng". Bỏ gag hài mỗi 90–120 s (`long-form-pipeline.md:60`), vì kịch bản cấm đùa |
| `lf-render-reviewer` | Dùng lại gần nguyên | Ý | Checklist soi chữ giữ chỗ, thẻ hiện dưới 2 s, vật che chủ thể (`lf-render-reviewer.md:8`). Thêm checklist YMYL của `docs/video-giong-dieu.md:27-40` |
| `lf-music-director`, `lf-packager` | Chỉnh | Ý | Dùng danh mục nhạc bsquyen. Đóng gói cho YouTube (tiêu đề, mô tả, mốc chương, ảnh bìa) và caption Facebook |
| File vai trong `.claude/agents/` | Chưa tạo | – | Video đầu dùng subagent general-purpose, dặn PowerShell và trỏ vào kế hoạch này (đúng memory dự án). Tạo file vai khi làm video bệnh thứ 2 |
| Cổng duyệt | Chỉnh | Ý | Cổng 1 và 2 đã xong. Thêm **cổng thử một chương** và **cổng duyệt y khoa** trước cổng 3 |
| `storyboard.json`, `voice.json`, `real-layers` | Bỏ | – | Gắn chặt với thế giới 3D: `Episode` luôn dựng `Episode3D` (`vgk/src/Episode.tsx:82`), `storyboard-stats.ts:25-26` đòi `world`. bsquyen đã có khuôn `script.json`, `timeline.json` và mã TSX mỗi video, đủ cho 2D |
| `scenemap.md` (bảng shot) | Dùng lại | Ý | Là tài liệu dựng và đầu vào cho review |
| Cảnh 2D `src/flat/` (giấy kem, nét mực) | Bỏ phong cách | Ý | Phong cách bsquyen là navy và cam trên nền sáng (`video/src/common/overlays.tsx:7-8`). Lấy ý chia lớp thị sai và camera 2D (`overlays-audio-render.md:121`) |
| Biểu đồ: `chart-math.ts` (`formatVi`, `countUp`, `tickYears`, `yearX`) | Chép | Chép | Hàm thuần. Chỉ import `applyEase`, `clamp01` (`src/lib/util`) và `popScale` (`flat-math`): chép kèm hai hàm đó |
| Thẻ số liệu `StatCard` | Viết lại | Ý | Component nhỏ (2,2 KB). Theme khác nên viết lại thành thẻ chữ to có dòng nguồn |
| Mốc thời gian `TimelineStrip` (`vgk/src/flat/Charts.tsx:37`) | Chỉnh | Chép logic | Trục tuyến tính không hợp 1550 TCN đến 2026: dùng trục gãy (đoạn cổ đại nén) |
| Ken Burns ảnh (`photo-card-math.ts`: `envelope`, `kenBurnsAt`) | Chép | Chép | Hàm thuần, chỉ cần `applyEase`, `clamp01`, `lerp`. Bỏ `PhotoCard.tsx` vì nó đọc `image-lookup` và danh mục ảnh |
| Ghi công góc ảnh (`creditStyle: "corner"`) | Viết lại | Ý | Dòng "Ảnh: tác giả / nơi giữ (giấy phép)" ở góc dưới trái (`overlays-audio-render.md:113-114`). Bắt buộc cho ảnh CC BY |
| Thẻ tên người (`nameCard`) | Viết lại | Ý | "Frederick Banting / Canada · 1921". Cỡ chữ 46 xuống 30 px (`:111`) |
| Tiêu đề chương | Viết lại | Ý | Thẻ hiện 3,2 s (`vgk/src/Episode.tsx:33`), kèm nghỉ 1,5–3 s ở cuối chương |
| Phụ đề karaoke | Chỉnh | Mã bsquyen | `Captions` của bsquyen (`video/src/common/overlays.tsx:50-65`) đổi vị trí và cỡ cho khung ngang. Đốt vào hình vì Facebook tự phát không tiếng và người xem lớn tuổi (đề xuất) |
| SRT (`vgk/scripts/lib/srt.ts`) | Chép | Chép | 40 dòng, thuần. Đổi kiểu `Caption` sang `Word` của `video/src/timeline.ts:3`. Dùng cho phụ đề YouTube |
| Kiểm giọng Whisper | Chỉnh | Chép một phần | Chép `voice_timing_check.py` (đo lệch mốc). Viết thêm phần so chữ theo từng đoạn giọng (xem C4) |
| `script:lint` | Bỏ | – | Ngưỡng được chỉnh cho giọng giải trí. Kịch bản đã duyệt nên không sửa nữa |
| `storyboard:stats` | Bỏ | Ý | Thay bằng vài số đo từ `timeline.json`: đoạn dài nhất, số lần đổi hình mỗi phút |
| Nhạc theo chương (≤ 150 s mỗi nguồn, chồng mờ 1,5 s) | Chỉnh | Ý | `Mix` của bsquyen chỉ có `music` và `musicEnd` (`docs/video-nhac-sfx.md:47-56`). Cần thêm danh sách đoạn nhạc theo giây |
| SFX | Chỉnh | Ý | Dùng danh mục SFX bsquyen. Lấy quy tắc thưa của chế độ wide: whoosh cách ≥ 30 s, pop ≥ 15 s (`overlays-audio-render.md:155`). Không SFX vui quanh "biến chứng", "tử vong", "cấp cứu" |
| -14 LUFS | Dùng lại của bsquyen, thêm bước đo | Chép phần đo | `render.mjs:49` chạy `loudnorm` một lượt. Dự án tham khảo tránh `loudnorm` vì có thể chuyển sang chế độ dynamic (`overlays-audio-render.md:37`): đo lại sau xuất bằng logic của `check-video.ts` |
| Ảnh bìa | Chỉnh | Ý | Composition 1280x720, chữ 3–4 chữ, 3 phương án (`long-form-pipeline.md:62`). Bỏ `thumb:ai` vì quy tắc khóa OpenAI chỉ áp cho dự án kia (`vgk/CLAUDE.md:5-15`) |
| Tờ lưới `contact-sheet.ts` | Chép | Chép | Độc lập, chỉ cần ffmpeg. Thay cho lưới một tấm của `render.mjs:53-55`, vì 10 phút x mỗi 3 s là khoảng 35 hàng |
| `check-video.ts` (`--wide`, `--partial`) | Chép | Chép | Cần kèm `scripts/lib/ffmpeg.ts` (1,5 KB) |
| Render 2K/4K, `--chunk`, `--retry-black` | Bỏ mặc định | Ý | Xuất 1080p trước. Soi khung đen rồi chia đoạn chỉ khi có cảnh 3D và gặp lỗi GPU |
| `pack`, `release`, NUC, `publish-youtube.ts` | Bỏ cho video đầu | – | bsquyen đã có Release và job Facebook (`scripts/dang-reel.mjs:15-18`). YouTube tải tay ở video đầu (xem C8) |
| `cut:short` (Reels dọc từ video dài) | Bỏ mặc định | Ý | Chủ kênh không cần bản dọc mặc định (xem C2) |

---

## C. Kiến trúc đề xuất trong bsquyen/video

### C1. Thư mục và định dạng

- **Giữ đúng quy ước hiện có:** `video/V0NN - <ngày> - benh-tieu-duong/`, dùng mã V kế tiếp còn trống (kiểm mọi worktree lúc tạo).
- **Không dùng `video/dai/<mã>/`.** Các công cụ chỉ quét thư mục con trực tiếp của `video/` và đòi id dạng `V\d{3,}`:
  - `video/scripts/tim-video.mjs:9-19`
  - `scripts/reel-logic.mjs:9`, `:25-30`, `:46-52`
  - `scripts/dang-reel.mjs:370`

  Thư mục lồng sâu hơn sẽ bị job đăng bỏ qua.
- **Tệp trong thư mục video:**

| Tệp | Nội dung |
|---|---|
| `post.json` | `id`, `slug`, `caption`, `ngay_dang`, cùng trường mới `"khung": "ngang"`. Thêm `"render3d": true` nếu có cảnh 3D (`render.mjs:46-47`) |
| `script.json` | Cùng khuôn V021 (`tts`, `gap`, `phat_am`, `scenes[]`). Thêm trường tùy chọn `chuong` (tên chương, ở đoạn đầu mỗi chương) và `nghiSau` (giây, cuối chương) |
| `NGUON.md` | Như V021: bảng "trên màn hình / trong lời", nguồn, câu trích nguyên văn (`V021 .../NGUON.md:1-29`), cùng mục ảnh lịch sử và giấy phép |
| `scenemap.md` | Bảng từng đoạn: lời đọc, loại cảnh, chữ trên hình, ảnh, nguồn |
| `canh/` | `index.tsx` (composition), mỗi chương một tệp `chuong-N.tsx`, `moc.ts` (mốc theo chữ, như `V021 .../canh-3d/moc.ts:5`) |
| `out/` | Bị gitignore: `<slug>.mp4`, `xem-lai-720p.mp4`, `sheets/`, `<slug>.srt`, `anh-bia-*.jpg` |

- **Phần dùng chung mới `video/src/dai/`:** `layout-ngang.ts` (vùng an toàn 16:9), `the-chuong.tsx`, `the-so-lieu.tsx`, `moc-thoi-gian.tsx`, `anh-lich-su.tsx` (Ken Burns và ghi công góc), `the-ten.tsx`, `phu-de-ngang.tsx`, `man-ket-ngang.tsx`.
- **Phần tái dùng từ `video/src/common`:**
  - Dùng nguyên: `fonts.ts` (`useFonts`), `timeline.ts` (`makeTimeline`, `P`, `lerp`), `camera-hermite.ts`, `mix.tsx` (sau khi nhánh audio được merge).
  - Chỉnh: `overlays.tsx` có `layoutLabel` tính theo bề rộng 1080 (`:107`), nên cần bản ngang.
- **`Root.tsx`** đang ghim `width={1080} height={1920}` cho mọi video (`video/src/Root.tsx:53`). Thêm `width` và `height` tùy chọn vào từng mục của `videos`.

### C2. Khổ hình

- Mặc định 1920x1080, 30 fps (khớp `SIZE_WIDE` của tham khảo, `vgk/src/Root.tsx:29`).
- Vùng an toàn ngang (đề xuất, chưa kiểm trên thiết bị):

| Vùng | Vị trí |
|---|---|
| Phụ đề | đáy khoảng 88% chiều cao, 2 dòng chữ khoảng 48 px |
| Thẻ chương | trên 40% |
| Ghi công ảnh | góc dưới trái, đáy 20 px (`overlays-audio-render.md:114`) |
| Watermark | "HIỂU ĐÚNG Y KHOA" góc trên phải, mờ |

- Chữ nguồn trên hình ≥ 28 px trên khung cao 1080. Kịch bản ghi 34 px cho khung dọc. Đây là đề xuất, chủ kênh xem ở bản thử.
- **Reels dọc sau này (không làm bây giờ):** cách rẻ nhất là dựng lại một chương bằng cùng component, đổi layout sang 1080x1920, vì cảnh là SVG theo tham số. Đường `cut:short` của tham khảo dựng lại camera 3D (`overlays-audio-render.md:192`) và không áp vào đây. Ước khoảng nửa ngày cho mỗi Reels (suy đoán).

### C3. Giọng VieNeu "Ngọc Linh" cho video dài

- **Engine và giọng:** như mọi video, `"tts": {"engine": "vieneu", "voice": "Ngọc Linh"}` (`V021 .../script.json:2`). Lệnh tạo giọng không đổi: `npm run voice -- V0NN`.
- **Chia đoạn giọng theo cảnh:** mỗi `scene` của `script.json` là một đoạn giọng 1–3 câu, khoảng 8–15 giây. Lấy mốc 8–15 s của `lf-scenemap-maker.md:10`. Với 2.300 âm tiết sẽ có khoảng 50–70 đoạn.
  - Cache theo hash giọng và lời đã phiên âm, nên sửa một câu chỉ tạo lại đúng đoạn đó (`video/scripts/tao-giong.ts:32-38`).
  - Không cắt giữa một cụm không có dấu phẩy (`vgk/docs/narration-rules.md:22`).
- **Nghỉ theo dấu câu:** `vieneu_tts.py` của bsquyen chèn cố định 0,30 s giữa các câu (`video/scripts/vieneu_tts.py:34`). Chép hàm `natural_gap` (`vgk/scripts/vieneu_tts.py:39-51`) thành tùy chọn job `"pauses": "natural"`:

| Kiểu câu | Nghỉ sau câu |
|---|---|
| Câu kể | 0,40 s |
| Câu hỏi, câu ≤ 3 chữ | 0,50 s |
| Câu cảm thán | 0,45 s |
| Câu kết bằng "…" | 0,55 s |

  Mặc định giữ `fixed`, nên Reels cũ tạo lại không đổi.
- **Nghỉ giữa các đoạn và chương:**
  - `gap` 0,3 s như cũ.
  - Đoạn cuối chương dùng `nghiSau` 1,5–3 s (theo `pauseAfter`, `long-form-pipeline.md:59`).
  - Sửa `tao-giong.ts:56`: cộng `nghiSau`.
  - Sửa `tao-giong.ts:61-62`: bỏ cảnh báo 40–55 s khi `post.khung` là `ngang`.
- **Tốc độ:** giữ x1, không atempo. Dự án tham khảo cũng bỏ tăng tốc từ 26/11/2026 (`narration-rules.md:51`). `tempo_for` của tham khảo chỉ chạy ở nhánh Korva (`vgk/scripts/vieneu_tts.py:340-346`), nên không chép. Sau bản thử, đo âm tiết/giây thật của Ngọc Linh để ước lại độ dài cả video (kịch bản giả định 3,5–4).
- **Phát âm:** số và chữ viết tắt khai trong `phat_am` như V021 (`"140": "một trăm bốn mươi"`, `script.json:6-13`). Danh sách cần có:
  - năm: 1674, 1776, 1869, 1889, 1915, 1921, 1922, 1923, 1935, 1955, 1958, 1982, 1994, 1996
  - số đo và tỉ lệ: 126, 6,5%, 200, 75, 5,7, 6,4%, 150, 7%, 70, 15, 300, 115, 23, 25, 35, 90%
  - từ khác: HbA1c, BMI, glucagon, madhumeha, Aretaeus, Langerhans, Minkowski, metformin, Galega, Sterne, Humulin, Sanger, DNA

  Khoá trùng chữ hiển thị nên một token chỉ có một cách đọc. Ví dụ "1" luôn đọc "một".

### C4. Kiểm giọng bằng nhận dạng giọng nói

- Script mới `video/scripts/kiem-giong.py`, chạy bằng Python của VieNeu với cờ `-I -X utf8`, như `long-form-pipeline.md:53`:
  - Với mỗi đoạn trong `public/<slug>/audio/*.wav`, chạy `faster-whisper small`.
  - So chuỗi (bỏ dấu, chữ thường) với câu đã phiên âm gửi TTS, không so với lời hiển thị.
  - In tỉ lệ khớp và cờ "lặp âm" (một âm tiết lặp ≥ 3 lần liền).
- Ngưỡng sàng lọc: dưới 0,85 thì một người nghe đoạn đó (suy đoán). Mốc so sánh: giọng nữ VieNeu "Ngọc Huyền" đạt 0,94 cả bài (`voice-trials-261127.md:80`).
- Đoạn khớp thấp thì đổi cách nói trong `phat_am` hoặc tách câu, rồi tạo lại đúng đoạn đó. Whisper cũng nghe sai nên đây là sàng lọc, không phải kết luận (`long-form-pipeline.md:53`).
- Chép `voice_timing_check.py` để đo lệch mốc chữ một lần ở bản thử. Tham khảo đo VieNeu trễ khoảng 0,07 s trung vị (`vgk/docs/voice-timing-check.md:13`). Nếu phụ đề bật trễ, dịch mọi mốc sớm 0,07 s.
- [UNVERIFIED] `faster-whisper` đã cài trong `VIENEU_PYTHON` của máy bsquyen chưa. Kiểm ở bước 1.

### C5. Kiểm nguồn dữ kiện (YMYL, bắt buộc)

1. `NGUON.md` của video có một dòng cho mọi con số và khẳng định trên hình hoặc trong lời (mẫu V021). Dữ kiện chép từ mã [A1]–[G7] của báo cáo nghiên cứu, kèm câu trích.
2. Test mới `video/scripts/kiem-nguon.test.mjs` (chạy trong `npm test` của `video/`):
   - lấy mọi chuỗi số trong `script.json` và các hằng chữ hiển thị của `canh/*.tsx` (quy ước: chữ trên hình đặt trong một tệp `chu-tren-hinh.ts`);
   - kiểm mỗi số có trong bảng của `NGUON.md`;
   - thiếu thì test trượt.
3. Chữ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ." hiện ở màn kết (kịch bản Ch.8). Ngưỡng là của ADA (Mỹ), và kịch bản đã nói rõ "Theo Hiệp hội Đái tháo đường Hoa Kỳ".
4. Ảnh lịch sử: chỉ dùng ảnh đã có giấy phép trong mục H của báo cáo (`nghien-cuu-tieu-duong-261210.md:156-167`). Mỗi ảnh ghi URL trang Commons, giấy phép, ngày đọc và dòng ghi công trong `NGUON.md`. Ảnh "chưa kiểm giấy phép" (Collip, Macleod, Aretaeus) phải kiểm trước khi dùng.

### C6. Duyệt trên artifact "Bàn duyệt video"

- Dùng artifact hiện có (`plans/261125-0909-video-reels/plan.md:84,110`). Mục mới ở trạng thái chờ duyệt.
- Gửi `xem-lai-720p.mp4`: V021 113 s nặng 10,8 MB, tức khoảng 5,7 MB mỗi phút, nên 11 phút khoảng 60 MB (suy đoán). Kèm tờ lưới `sheets/` và đường dẫn `NGUON.md`.
- Thêm ô "Duyệt y khoa: ai, ngày".
- Bản thử chương được đưa lên như một mục riêng.

### C7. Lịch đăng (đề xuất)

- Video dài không theo quy tắc 3 ngày của Reels.
- Đề xuất: đăng ngày không có Reel, cách Reel gần nhất ít nhất 1 ngày, 19:30 cho Facebook. YouTube công khai cùng giờ.
- Nhịp loạt: 2–4 tuần một video, chốt sau khi có số liệu video đầu.

### C8. Đăng

- **Facebook:**
  - Job sẵn có đăng mp4 trên 90 s qua `/videos` của Page, có hẹn giờ (`scripts/dang-reel.mjs:17-18`, `:236-243`).
  - Video lên Release `video-<slug>` (`:15-16`). File 1080p 11 phút ước 200–400 MB, dưới giới hạn tài sản Release (suy đoán).
  - Job hiện không đặt tiêu đề hay ảnh bìa cho `/videos` (grep `thumb|title` không thấy). Video đầu chỉnh tay trong Meta Business Suite.
- **YouTube:** bsquyen chưa có công cụ đăng. Video đầu tải tay trong YouTube Studio: tiêu đề, mô tả có mốc chương (từ `timeline.json`, mốc đầu 00:00), ảnh bìa 1280x720, tệp `.srt`, dòng ghi công ảnh và nhạc. Tự động hoá (OAuth và lệnh tải lên theo `vgk/scripts/publish-youtube.ts`) để khi loạt chạy đều.

---

## D. Loại cảnh cho kịch bản Tiểu đường

Mức công: nhỏ dưới 2 giờ, vừa 2–6 giờ, lớn trên 6 giờ (suy đoán, tính cả chỉnh theo review).

| # | Loại cảnh | Chương dùng | Lấy từ đâu | Mức công |
|---|---|---|---|---|
| 1 | Bộ khung 16:9: layout, phụ đề ngang, watermark, màn kết, thẻ chương | tất cả | Mã bsquyen chỉnh, ý từ tham khảo | vừa |
| 2 | Mở đầu: ảnh Ebers mờ dần, tối, ống tiêm sáng lên, chữ "Bệnh tiểu đường"; cảnh kết lặp lại ống tiêm | 0, 8 | Ken Burns chép, ống tiêm SVG mới | vừa |
| 3 | Ảnh lịch sử có chú thích và ghi công: Ebers, Willis, Minkowski, Banting và Best, tượng Banting, cùng thẻ tên người | 0, 2a–2d | `photo-card-math` chép, component mới | vừa |
| 4 | Mốc thời gian lịch sử (trục gãy, con trỏ chạy theo lời) | 2a–2e, 8 | Ý `TimelineStrip`, `chart-math` chép | vừa |
| 5 | Hoạt hình "chìa khoá insulin": bữa ăn thành hạt glucose vào mạch, tế bào là nhà có ổ khoá, tuỵ nhả chìa | 1 | Mới. Có thể tham khảo hình tuỵ vẽ bằng code ở `V012 .../canh-3d/giai-phau.ts:193` | lớn |
| 6 | Thí nghiệm lịch sử vẽ minh hoạ: đun cạn nước tiểu, đảo Langerhans, chó và tuỵ (không máu, không mổ) | 2b | Mới | vừa |
| 7 | Nền tối "1915–1922" và đĩa gần trống | 2c | Mới | nhỏ |
| 8 | Ngày "11/01/1922" sang "23/01/1922", đường huyết đi xuống (đồ thị không số trục), huy chương Nobel minh hoạ | 2d | Mới, dùng `countUp`/`formatVi` | vừa |
| 9 | Mốc nhanh 3–4 s mỗi mốc: Sanger, lọ insulin minh hoạ, cây Galega, que thử, thằn lằn Gila (minh hoạ) | 2e | Mới (5 hình SVG nhỏ) | vừa |
| 10 | Cơ chế type 1: lính gác nhầm và tấn công tế bào beta, chìa cạn dần | 3 | Mới, dùng lại cảnh #5 | lớn |
| 11 | Cơ chế type 2: ổ khoá rỉ, tuỵ đúc thêm chìa rồi mệt | 3 | Mới, dùng lại cảnh #5 | vừa |
| 12 | Đường ứ, mạch nhỏ ở mắt, thận, bàn chân "bám và viêm" (sơ đồ cơ thể mờ, ba điểm sáng) | 3 | Mới. Không hình người bệnh (`video-giong-dieu.md:14`) | vừa |
| 13 | Danh sách triệu chứng (biểu tượng và chữ) | 3 | Mới | nhỏ |
| 14 | Bảng ba cột "Chưa rõ hết / Có thể làm tăng nguy cơ / Không phải nguyên nhân" | 4 | Ý `SplitPanels`, viết mới | nhỏ |
| 15 | Thẻ ngưỡng chẩn đoán: 3 thẻ ống máu (126 mg/dL, 6,5%, 200 mg/dL), vùng tiền tiểu đường 5,7–6,4%, hai đơn vị | 5 | Mới, thẻ số liệu dùng chung | vừa |
| 16 | Bốn trụ cột (đĩa ăn, đi bộ, thuốc hoặc ống tiêm, máy đo) và danh sách khám định kỳ | 6 | Ý `CardRow`, viết mới | vừa |
| 17 | Hạ đường huyết 15-15: đồng hồ đếm 15 phút, 15 g, đo lại, lặp | 7 | Ý `CountdownClock` (`vgk/src/flat/cards-icons.tsx:84`), viết mới | vừa |
| 18 | Cảnh cấp cứu: hai khung "Đường huyết thấp" và "Đường huyết cao kèm nôn, thở nhanh", số 115 to rõ, tông trầm nhưng sáng | 7 | Mới. Không SFX vui | nhỏ |
| 19 | Kết: "Hiểu đúng để sống chung", dòng tham khảo, thẻ thương hiệu 2 s | 8 | Mã `Outro` bsquyen chỉnh ngang | nhỏ |
| 20 | (Tùy chọn) Một cảnh 3D tuỵ hoặc đảo tuỵ | 1 hoặc 3 | three.js như V021 | lớn, chỉ làm nếu bản thử 2D còn thiếu chiều sâu |

Tổng phần hình: 2 cảnh lớn, khoảng 11 vừa, khoảng 6 nhỏ.

---

## E. Kế hoạch từng bước có kiểm chứng

**Phụ thuộc trước khi bắt đầu:**
- Nhánh audio (`bsquyen-wt-audio`, có `Mix` với danh mục nhạc) phải được merge, vì bước 4 cần nó.
- Làm trên worktree riêng, nhánh `feat/video-dai-tieu-duong`. Không push `main`.

**Phân việc:** mỗi bước một agent, chạy tuần tự. Bước 3a (khung dùng chung) và 3b (cảnh của chương) không song song vì 3b phụ thuộc 3a. Tệp: `src/dai/*` thuộc 3a, `V0NN .../canh/*` thuộc 3b và 6.

| Bước | Việc | Đạt khi | Không đạt khi |
|---|---|---|---|
| 0 | Chủ kênh trả lời câu hỏi ở mục F (ảnh Thompson, YouTube, người duyệt y khoa, tên loạt). Thêm `"khung"` vào `post.json` và `width/height` vào `Root.tsx` | Có câu trả lời. `npm run typecheck` và `npm test` trong `video/` qua. Mọi Reels cũ giữ composition 1080x1920 | Một Reels cũ đổi kích thước |
| 1 | Giọng: tùy chọn `pauses: natural` cho `vieneu_tts.py`, `nghiSau` cho `tao-giong.ts`. Viết `kiem-giong.py`, chép `voice_timing_check.py` | Tạo lại giọng một Reels cũ ra `timeline.json` y hệt (so byte). Có test mới cho `natural_gap` | Reels cũ đổi mốc |
| 2 | Bản đồ cảnh Chương 1 cùng một cảnh lịch sử (đề xuất: Ch.1 trọn vẹn khoảng 70 s, cộng đoạn 2d "11/01/1922" có ảnh Banting và Best, khoảng 20 s) và `NGUON.md` phần đó | Mỗi đoạn có lời nguyên văn kịch bản, loại cảnh, chữ trên hình, nguồn | Lời đọc lệch dù một chữ |
| 3a | Khung 16:9 dùng chung (`src/dai/`): layout, phụ đề, thẻ chương, thẻ số liệu, ảnh Ken Burns, ghi công, thẻ tên, màn kết. Chép `chart-math`, `photo-card-math`, `srt.ts`, `contact-sheet.ts`, `check-video.ts` cùng hàm phụ thuộc | Có test thuần cho phần chép. Khung tĩnh 1920x1080 không chữ nào tràn lề | Chữ tiếng Việt mất dấu hoặc tràn |
| 3b | Dựng bản thử khoảng 90 s: tạo giọng, cảnh "chìa khoá insulin", cảnh ảnh lịch sử, một thẻ số liệu, phụ đề, nhạc nền | `kiem-giong.py`: mọi đoạn khớp ≥ 0,85 (hoặc đã nghe tay). `check:video --wide` (bản thử, bỏ giới hạn độ dài) đạt -14 ±1 LUFS, đỉnh ≤ -1 dBTP. Test `kiem-nguon` qua. Tờ lưới không có khung nào hơn 40% nền trống (lấy quy tắc `video-giong-dieu.md:52`). Không khung đen | Bất kỳ mục nào trượt |
| 4 | **Cổng thử chương:** đưa 720p, tờ lưới và NGUON lên Bàn duyệt. Chủ kênh chốt giọng (nghỉ, tốc độ), phong cách hình, nhịp, cỡ chữ nguồn, có đốt phụ đề hay không | Chủ kênh ghi "đạt" hoặc danh sách sửa cụ thể | Chưa có ý kiến thì không làm bước 5 |
| 5 | Đo trên bản thử: âm tiết/giây của Ngọc Linh, giây render mỗi khung. Ước lại độ dài và thời gian render cả video, ghi vào kế hoạch | Số đo ghi kèm lệnh đã chạy | – |
| 6 | Dựng các chương còn lại theo bản đồ cảnh (review bản đồ cảnh 2 vòng). Nháp 720p theo từng chương (`--frames`) | Mỗi chương: kiểm giọng, tờ lưới, kiểm nguồn qua. Review hình tối đa 2 vòng. Must fix do agent mới sửa | Must fix còn sau vòng 2 thì chuyển chủ kênh |
| 7 | Nhạc theo chương (≤ 150 s mỗi nguồn, chồng mờ 1,5 s), SFX thưa, xuất 1080p, `.srt`, 3 ảnh bìa | `check:video --wide` đạt toàn bài. Không đoạn nhạc nào chạy liền quá 150 s. Không SFX vui trong 2 s quanh từ nặng | Trượt kiểm âm |
| 8 | **Duyệt y khoa:** người chủ kênh chỉ định xem 720p cùng NGUON.md, nhất là câu metformin, ngưỡng ADA, 15-15, 115 | Ghi người và ngày duyệt trên Bàn duyệt | Không có người duyệt thì không đăng |
| 9 | **Cổng 3:** chủ kênh chọn tiêu đề, ảnh bìa, caption. Rồi đưa video lên Release, hẹn Facebook qua job, tải YouTube | Facebook có bài hẹn giờ. YouTube có video riêng tư hẹn giờ, đủ chương, SRT, ghi công | – |

**Ước thời gian render trên RTX 2060 6 GB, `--gl=angle`, concurrency 1 (suy đoán, chốt ở bước 5):**
- Độ dài: 2.300 âm tiết ở 3,5–4 âm tiết/s cho 575–657 s lời. Cộng khoảng 150 câu x 0,4 s nghỉ và 9 chương x 2 s, tổng khoảng 10,5–12 phút, tức khoảng 19.000–21.600 khung.
- 1080p: cảnh 3D có hậu kỳ đo 0,063–0,09 s/khung ở nhiều tab (`look-dev-261119-canal.md:181-183`). Cảnh 3D concurrency 2 khoảng 0,14 s/khung thời gian thực (l004).
  - Cảnh 2D SVG, một tab: ước 0,08–0,2 s/khung, tức khoảng 25–70 phút.
  - Cộng `loudnorm` và tờ lưới khoảng 5 phút.
- Nháp 720p (`--scale` khoảng 0,67): khoảng nửa thời gian trên (suy đoán). Tham khảo: nháp 0,5 cho 716 s mất 5 phút, nhưng chạy nhiều tab.
- Cảnh 3D chỉ cần `--gl=angle`. Video có cảnh 3D thì cả lần render dùng `--gl=angle` (`render.mjs:47`).
- Nếu gặp lỗi GPU (TDR) thì render theo chương bằng `--frames` rồi ghép bằng ffmpeg, như ý `--chunk` của tham khảo.

**Rollback:** mọi thay đổi chung đều là tùy chọn có mặc định giữ hành vi cũ (`pauses: fixed`, kích thước 1080x1920, không `nghiSau`), nên bỏ nhánh là xong. Video dài nằm gọn trong thư mục của nó.

**Ước công (suy đoán):**

| Bước | Công |
|---|---|
| 0–1 | 0,5 ngày |
| 2–3b | 1,5–2 ngày |
| 5 | 0,25 ngày |
| 6 | 2,5–4 ngày |
| 7 | 0,5–1 ngày |
| 9 | 0,5 ngày |

Thời gian chờ duyệt ở bước 4, 8, 9 không tính.

---

## F. Rủi ro và câu hỏi

**Rủi ro:**

| Rủi ro | Khả năng x Ảnh hưởng | Giảm thiểu |
|---|---|---|
| Ngọc Linh đọc sai số và tên Latin (Aretaeus, Langerhans, HbA1c), lặp âm | Cao x Vừa | Khai đủ `phat_am` trước, chạy `kiem-giong.py`, chủ kênh nghe bản thử |
| Video dài hơn ước tính (nghỉ tự nhiên cộng chương) | Vừa x Thấp | Đo ở bước 5. Kịch bản đã có phương án rút còn 7–8 phút |
| Số trên hình lệch nguồn | Thấp x Cao | Test `kiem-nguon` chặn. NGUON.md có câu trích |
| Ảnh lịch sử dùng sai giấy phép | Vừa x Cao | Chỉ ảnh mục H đã kiểm. Ghi công góc mọi lúc ảnh hiện. Ảnh chưa kiểm thì không dùng |
| `loudnorm` một lượt lệch chuẩn ở video dài | Vừa x Thấp | Đo sau xuất. Trượt thì chuyển sang mức tăng cố định và limiter như tham khảo |
| GPU 6 GB treo khi có cảnh 3D | Thấp (chủ yếu 2D) x Vừa | Render theo chương, concurrency 1 |
| Đổi `Root.tsx` hay `tao-giong.ts` làm hỏng Reels cũ | Thấp x Cao | Bước 0–1 kiểm byte `timeline.json` và kích thước composition cũ |
| Thẻ chữ quá nhiều làm khó xem | Vừa x Vừa | Quy tắc "tối đa 2 thẻ" của Reels (`video-giong-dieu.md:50`) không áp cho video dài. Chốt mật độ ở cổng thử |

**Câu hỏi cho chủ kênh:**
1. **Ảnh Leonard Thompson:** dùng hình minh hoạ thay ảnh thật (đề xuất, vì ảnh chỉ rõ công cộng ở Canada), hay chấp nhận rủi ro ở Mỹ?
2. **YouTube:** đã có kênh YouTube cho "Hiểu Đúng Y Khoa" chưa (tên, handle)? Video đầu tải tay trong Studio có được không, hay cần tự động ngay?
3. **Duyệt y khoa:** ai duyệt nội dung trước khi đăng? Các câu cần chú ý: metformin, ngưỡng ADA, 15-15, glucagon. Có cần đối chiếu hướng dẫn Bộ Y tế không (kịch bản mục "Cần bạn quyết" 3, 5, 7)?
4. **Tên loạt và tiêu đề:** ví dụ "Hiểu đúng về bệnh: Tiểu đường", không đánh số tập. Thẻ thương hiệu cuối dùng "Hiểu Đúng Y Khoa" như Reels?
5. **Phụ đề:** đốt vào hình (đề xuất, để Facebook xem không tiếng vẫn hiểu) cùng tệp `.srt` cho YouTube, hay chỉ `.srt`?
6. **Độ dài và số liệu Việt Nam:** giữ 10–12 phút như kịch bản, và không dùng số Việt Nam (kịch bản mục "Cần bạn quyết" 1, 3)?
7. **Lịch:** đồng ý video dài đăng ngày không trùng Reel, 19:30, nhịp 2–4 tuần?
