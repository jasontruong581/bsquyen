# Bản cuối 8 video ngắn khuôn lai bản 2 (V043, V044, V046, V047, V051, V052, V053, V055) — 25/12/2026

## 1. Sửa viền chấm trắng ở lớp parallax (`video/src/common/lop-sau.tsx`)

**Nguyên nhân (đã dựng khung tĩnh để chứng minh).** Bản độ sâu `*.sau.png` hụt vào trong so với mép màu của vật: viền sáng 2–4 px ở mép bàn tay, miệng cốc, mép tuyến giáp vẫn mang độ sâu của nền. Khi máy trôi, viền màu đó trượt theo nền và tách khỏi vật, thành một đường chấm li ti nằm lơ lửng cách mép vài chục px.

**Cách sửa.** Shader đọc độ sâu qua hàm `doSau()`: lấy độ sâu **lớn nhất** trong hai vòng 8 điểm quanh điểm đang xét (bán kính 2,5 và 5 px của bản độ sâu). Độ sâu của vật "nở" ra vài px nên viền màu đi cùng vật. Thuật toán hai lượt cũ và biên độ mặc định không đổi (`BIEN_DO_MAC_DINH`, `tiaz`, `tam` giữ nguyên), nên cảm giác parallax y như bản đã duyệt. Thêm uniform `uPx` (1/kích thước bản độ sâu). Cái giá: nền sát vật trong khoảng 5 px đi cùng vật, thấy như một viền tối mỏng ở nền đỏ rượu tối, không đáng kể.

**Đã thử và bỏ** (không tốt hơn cách cũ, ghi lại để khỏi thử lại):
- Dò tia kiểu parallax occlusion mapping: hết chấm nhưng mép vật bị kéo giãn thành sọc, tệ hơn.
- Dò tia kèm thay màu nền ở "vách" độ sâu: vẫn còn một đường mảnh nổi cạnh mép tay và làm mờ mép viên thuốc.

**Bằng chứng trước/sau** (khung tĩnh 1080×1920, cùng ảnh, cùng tư thế máy, biên độ bình thường 0,055 và lớn nhất 0,11 của đoạn mở đầu), trong `plans/reports/ban-cuoi-v043-v055-ngan-261225-anh/`:
- `vien-chu-tren-cu-duoi-moi-mep-tay.jpg`: cận cảnh mép ngón tay (phóng 3×). Trên (cũ): đường chấm sáng lơ lửng phía trên mép tay. Dưới (mới): hết.
- `coc-tra-cu-trai-moi-phai.jpg`: cũ bên trái có cung chấm quanh miệng cốc, mới bên phải sạch.
- `bien-do-lon-nhat-cu-trai-moi-phai.jpg`: biên độ lớn nhất, mép bàn tay và tuyến giáp sạch.
Ảnh thử: tuyen-giap `s8-vien-nang-dung-lai`, `s5-lanh-met`, `s4-mo-hoi`; soi-than `s7-dau-lung-hong` (còn tay, vai áo).

**Kiểm tra.** Trong `video/` của nhánh V043: `npm test` 208/208 đạt, `npm run typecheck` không lỗi (bỏ qua 18 lỗi thiếu `timeline.json` của V001–V018 như thiết kế). Tệp `lop-sau.tsx` giống hệt cả 8 nhánh (hash trùng). Commit trên từng nhánh: `fix(video): remove white fringe at depth edges in the parallax layer` (không có dòng đồng tác giả, theo quy tắc của repo). Đã push 8 nhánh (không mở PR, không merge). Bản độ sâu `.sau.png` có sẵn ở cả 8 worktree (số ảnh = số bản độ sâu), không phải sinh lại.

## 2. Bản cuối từng video

Dựng bằng `npm run render:seek -- V0xx --entry "<thư mục>/canh-lai/entry.tsx"` (1080×1920, 30 fps), mỗi video một lượt, khoá GPU `.worktrees/.gpu.lock` do script giữ (lúc đầu khoá đang do dự án `videostrategies` giữ, chờ đến khi nhả; không kill tiến trình nào của người khác). Đầu ra giống V041/V042: `out/<slug>.mp4` + `khung-hinh.jpg` + `poster.jpg` (đều trong `out/`, git bỏ qua). Trước mỗi lượt chạy `kiem-moc-chu` đều 0 lỗi.

| Video | Commit (sau sửa) | Tệp cuối | Thời lượng | Dung lượng | Hình = tiếng | blackdetect | check:trong (đoạn đứng yên / khung đen / ô trống trung vị) | Khung xám phẳng | Release |
|---|---|---|---|---|---|---|---|---|---|
| V043 | 17bbfa3 | `ruou-bia-di-dau.mp4` | 84,8 s | 67,7 MB | lệch 0 | 0 | 0 / 0 / 25,6% | 0* | https://github.com/jasontruong581/bsquyen/releases/tag/video-ruou-bia-di-dau |
| V044 | 8528b1f | `soi-than.mp4` | 83,9 s | 52,5 MB | lệch 0 | 0 | 0 / 0 / 33,3% | 0 | https://github.com/jasontruong581/bsquyen/releases/tag/video-soi-than |
| V046 | 40ab3f3 | `tuyen-giap.mp4` | 81,1 s | 58,0 MB | lệch 0 | 0 | 0 / 0 / 15,6% | 0 | https://github.com/jasontruong581/bsquyen/releases/tag/video-tuyen-giap |
| V047 | 428db2b | `trao-nguoc-da-day.mp4` | 85,3 s | 57,6 MB | lệch 0 | 0 | 0 / 0 / 27,6% | 0 | https://github.com/jasontruong581/bsquyen/releases/tag/video-trao-nguoc-da-day |
| V051 | 0e44083 | `bang-quang.mp4` | 82,0 s | 56,5 MB | lệch 0 | 0 | 0 / 0 / 27,1% | 0 | https://github.com/jasontruong581/bsquyen/releases/tag/video-bang-quang |
| V052 | 10739bc | `duc-thuy-tinh-the.mp4` | 85,9 s | 49,6 MB | lệch 0 | 0 | 0 / 0 / 34,3% | 0 | https://github.com/jasontruong581/bsquyen/releases/tag/video-duc-thuy-tinh-the |
| V053 | b2469b2 | `loang-xuong.mp4` | 86,2 s | 54,8 MB | lệch 0 | 0 | 0 / 0 / 30,6% | 0 | https://github.com/jasontruong581/bsquyen/releases/tag/video-loang-xuong |
| V055 | d5eae0a | `ngung-tho-khi-ngu.mp4` | 87,2 s | 49,0 MB | lệch 0 | 0 | 0 / 0 / 22,4% | 0 | https://github.com/jasontruong581/bsquyen/releases/tag/video-ngung-tho-khi-ngu |

Thư mục tệp cuối: `D:\Project\bsquyen\.worktrees\v0xx\video\V0xx - 2026-12-24 - <slug>\out\`.

- "Hình = tiếng": ffprobe độ dài luồng hình và luồng tiếng chênh dưới 0,001 s ở cả 8 (khớp `timeline.total` trong ±0,03 s).
- Khung xám phẳng: quét 5 khung/giây bằng `signalstats` (dải sáng < 25, độ bão hòa < 8). \*V043 có 1 khung (giây 61,4) là thẻ nền tối "Rượu bia là chất gây ung thư đã biết ở người" (thẻ chữ có chủ ý); đã xem lại trong bảng khung, không phải ảnh lỗi chưa tải. Quét khung gần đồng đều (dải < 8) = 0 ở cả 8; không có đoạn trống như lỗi giây ~105 trước đây.
- "Ô trống trung vị" của `check:trong` chỉ để tham khảo (lệnh thoát mã 0 ở cả 8: không khung đen, không đoạn đứng yên ≥ 3 s). Video có nhiều khung vượt ngưỡng 40% ô trống hơn hết là V044 (15/41 khung), V052 (13/42), V055 (12/43), V051 (11/41), đều là các cảnh nền tối có thẻ chữ hoặc ảnh một vật giữa khung.
- Đã xem bảng khung (mỗi 3,5 giây, 150 px/khung) của cả 8 video: không có cảnh trống, chữ tràn hay khung xám; ruy băng chữ và màn kết đúng.
- Tất cả dưới 90 giây nên đăng Reel (không cần `/videos`).

## 3. GitHub Release

Làm bằng REST (`gh api`), đúng quy ước V041/V042: tag `video-<slug>`, tên `Video <slug>`, nội dung `Bản render dùng để đăng Reels lên Facebook.`, đích `main`, không nháp, một asset `<slug>.mp4` (không có poster, như V041/V042). Kích thước asset trên GitHub khớp từng byte với tệp cục bộ (đã đối chiếu cả 8), trạng thái `uploaded`. Release không đụng PR nào (không có PR).

## 4. Bảng lịch `docs/lich-hen-dang-video.md` (nhánh `ops/lich-hen-dang`)

Commit `ed4bf74` "docs: schedule V043–V055", đã push (`c41bde5..ed4bf74`). Thêm 13 dòng sau V042, nhịp 2 ngày/video 17:30, cột "Mở cửa sổ" = ngày hẹn trừ 28 ngày (như các dòng cũ), `ref` là nhánh video:

| Video | Giờ hẹn | Mở cửa sổ | Trạng thái |
|---|---|---|---|
| V043 | 06/03/2027 17:30 | 06/02/2027 | CÓ (84,8 s) |
| V044 | 08/03/2027 17:30 | 08/02/2027 | CÓ (83,9 s) |
| V045 | 10/03/2027 17:30 | 10/02/2027 | CHƯA |
| V046 | 12/03/2027 17:30 | 12/02/2027 | CÓ (81,1 s) |
| V047 | 14/03/2027 17:30 | 14/02/2027 | CÓ (85,3 s) |
| V048 | 16/03/2027 17:30 | 16/02/2027 | CHƯA |
| V049 | 18/03/2027 17:30 | 18/02/2027 | CHƯA |
| V050 | 20/03/2027 17:30 | 20/02/2027 | CHƯA |
| V051 | 22/03/2027 17:30 | 22/02/2027 | CÓ (82,0 s) |
| V052 | 24/03/2027 17:30 | 24/02/2027 | CÓ (85,9 s) |
| V053 | 26/03/2027 17:30 | 26/02/2027 | CÓ (86,2 s) |
| V054 | 28/03/2027 17:30 | 28/02/2027 | CHƯA |
| V055 | 30/03/2027 17:30 | 02/03/2027 | CÓ (87,2 s) |

Dòng CHƯA ghi "CHƯA: chờ chủ kênh duyệt bản khuôn lai bản 2". Không hẹn gì trên Facebook/YouTube, không mở/merge PR nào.

## 5. Vấn đề và lưu ý

- Khoá GPU lúc đầu do dự án `videostrategies` (render v008) giữ khoảng 17 phút; chờ khoá nhả mới dựng khung thử và dựng bản cuối. Máy cũng có render khác của `videogeneralknowledge` chạy không qua khoá; không ảnh hưởng kết quả (không có khung trống).
- Cột "Được chạy thật" của V043–V055 dùng mẫu chữ như V041/V042 ("CÓ: …"); dòng CHƯA không bắt đầu bằng "CÓ" nên NUC sẽ không chạy, đúng ý.
- Lần đầu commit lỡ thêm dòng đồng tác giả; đã sửa lại cả 8 commit (amend, chưa push trước đó) để không có đề cập AI.
- Tránh `--jq` có khoảng trắng khi gọi `gh api` trong PowerShell 5.1 (bị tách đối số); script release dùng `--jq .browser_download_url`.
- Viền tối mỏng quanh vật là hệ quả của việc "nở" độ sâu (xem mục 1); chủ kênh nên xem thử một video sáng nền nếu thấy lạ. Với nền đỏ rượu tối hiện tại, hầu như không thấy.
- V045, V048, V049, V050, V054: không động tới (nhánh vẫn ở commit khuôn lai bản 2 cũ, chưa có bản sửa viền, chưa dựng bản cuối). Khi duyệt, cần chép `lop-sau.tsx` mới vào nhánh của chúng rồi dựng.
