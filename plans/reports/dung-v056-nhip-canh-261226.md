# V056 Ung thư máu: làm lại nhịp cảnh (26/12/2026)

Chủ kênh xem bản đầu và nói hình "không chuyển động gì nhiều và ít hình". Việc này chỉ làm lại phần hình của V056 (cảnh 16:9 dài 492,1 giây). Không đọc lại giọng, không sửa `script.json`, giữ nguyên mốc thời gian và nhạc.

## Cách làm

- Mỗi cảnh lời đọc được cắt thành nhiều "ca" ngắn, mỗi câu hoặc mỗi ý trong câu dài có một ảnh riêng khớp nội dung, đổi bằng cắt thẳng kèm chớp sáng ấm 0,2 giây. Tổng 178 ca, trung vị 2,6 giây một ca.
- Thẻ chữ nằm ở một bên khung (760 px), ảnh rõ chiếm bên kia, chỉ phía thẻ được phủ tối dần. Thẻ ở lớp riêng nên đứng yên khi ảnh phía sau đổi; ảnh đổi sau mỗi 1–5 giây. Chữ, số và dòng nguồn giữ nguyên bản đầu.
- Máy quay đổi theo sáu mẫu, cảnh nghiêm (c5-5, c5-6, c5-8, c5-9) dùng nửa biên độ, không SFX.
- Mã nguồn: `canh-lai/nhip.tsx` (`Chuoi`, `Xep`), các cảnh ở `canh-lai/canh-0-1.tsx`, `canh-2-4.tsx`, `canh-5-7.tsx`, tên ảnh mới ở `canh-lai/anh-moi.ts`. Bảng ca đầy đủ (thời gian, lời, ảnh, bên thẻ) nằm ở mục "Nhịp cảnh bản 2" trong `canh-ke-hoach.md`.

## Trước và sau

| Chỉ số | Bản đầu | Bản mới |
|---|---|---|
| Số lần đổi hình (ffmpeg `gt(scene,0.2)`, 320 px) | 38 | **177** (21,6 lần/phút) |
| Độ dài cảnh trung vị | 11,7 s | **2,6 s** |
| Cảnh dài nhất | 36,2 s | 9,0 s (màn kết) |
| Cảnh dài hơn 8 s | nhiều | 1 (chỉ màn kết) |
| Số ảnh dùng | 18 | 84 (18 cũ + 66 mới) |
| Chuyển động trung bình / trung vị | 2,53 / 1,85 | 3,17 / 2,77 |
| Giây gần như đứng yên | 0,4% | 0,2% |
| Độ trống trung vị / p90 | 33,1% / 54,0% | 39,4% / 57,0% |
| Khung có độ trống >40% | 94/246 | 116/246 |
| LUFS / true peak | −14,0 / −1,9 dBTP | −14,0 / −1,9 dBTP |
| Giọng − nền trung vị; giây <10 dB | 21,2 dB; 0,6% | 21,1 dB; 0,6% |

Độ trống tăng vì lớp phủ tối phía thẻ được máy đo tính là vùng trống. Đó là vùng đặt thẻ chữ, ảnh rõ nằm ở nửa còn lại. Không có khung đen, không có đoạn đứng yên từ 3 giây. Chỉ số này không nằm trong tiêu chí đạt của việc này; ghi lại để người duyệt biết.

Ảnh dùng lâu nhất là `10-ban-kham-huyet-hoc.png` khoảng 27,8 s (5,6% thời lượng, dưới trần 6%).

## Chi phí ảnh

- Ảnh mới: một batch duy nhất, 66 ảnh, không dùng `from`, **1,1429 USD**.
- Tổng V056 sau đợt này: **1,4623 USD** (bản đầu 0,3194 USD), dưới trần 2,00 USD.
- Ảnh vẽ lại: **không có**. Đã xem cả 66 ảnh trên lưới thu nhỏ: không chữ, không mặt, không người nổi tiếng; ảnh 68 có ống truyền có máu ở mức lâm sàng, ảnh 36 là toà nhà ngoài phố không chữ.
- Bản đồ độ sâu `.sau.png` đã tạo cho cả 84 ảnh (hiệu ứng parallax).

## Kiểm tra đã chạy trên bản 1080p mới

| Kiểm tra | Kết quả |
|---|---|
| Thời lượng video so với audio | 492,1333 s = 492,1337 s |
| blackdetect | 0 đoạn đen |
| `check:tre` (60 s đầu, so bản Remotion) | 1800 khung, **0 khung trễ**, SSIM trung bình 0,9887, thấp nhất 0,9767 |
| `check:trong` | 246 khung, khung đen 0, đoạn đứng yên ≥3 s: 0 |
| `kiem-moc-chu` | lỗi 0 |
| `npm run typecheck` | sạch |
| `npm test` trong `video/` | 208/208 đạt |
| Nhịp cảnh (ffmpeg) | 177 lần đổi, trung vị 2,6 s, chỉ màn kết dài hơn 8 s, 5 cảnh trong khoảng 5–8 s |
| `tu-danh-gia.mjs` | chạy xong, kết quả như bảng trên; WER bản mix 7,1% (từ viết tắt tiếng Anh như ALL, CML, CLL, GLOBOCAN bị nghe sai, giống bản đầu) |
| Lưới khung | lưới 24 ô toàn video và lưới gần 35–59 s, 322–357 s, 365–401 s (cỡ ≤1100 px): chữ không tràn, nhãn "Ảnh minh họa" không đè phụ đề, ảnh khớp lời |

Bản đo thử ở nửa độ phân giải trước đó chưa có chớp sáng: lúc đó ffmpeg chỉ bắt 142 lần đổi và còn 8 cảnh dài hơn 8 s, vì nhiều lần cắt giữa hai ảnh tối có điểm đổi cảnh 0,17–0,19, dưới ngưỡng 0,2. Chớp sáng ấm 0,2 giây sau mỗi lần cắt đưa số lần bắt được lên 177. Đây là chi tiết thẩm mỹ cần chủ kênh xem có chịu được không.

## Tệp

- Bản 1080p mới: `D:\Project\bsquyen\.worktrees\v056\video\V056 - 2026-12-25 - ung-thu-mau\out\v056-day-du-facebook-1080p.mp4` (314,6 MB)
- Bản cũ giữ lại: `...\out\v056-day-du-facebook-1080p-ban-cu.mp4`
- Bản xem cho bàn duyệt (960x540, hai lượt, AAC 96k, 30,64 MiB): `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\khuon-lai\v056-xem.mp4`; bản xem cũ đổi tên thành `...\khuon-lai\v056-xem-cu.mp4`
- Báo cáo bản đầu: `D:\Project\bsquyen\plans\reports\dung-v056-ung-thu-mau-261225.md`

## Commit

`6ee66f9 feat(video): faster shot pacing for V056 with 66 more images`, đã đẩy lên nhánh `feat/video-v056-ung-thu-mau`. Chỉ có mã nguồn: `anh.json`, `canh-ke-hoach.md`, `canh-lai/canh-0-1.tsx`, `canh-2-4.tsx`, `canh-5-7.tsx`, `canh-lai/nhip.tsx`, `canh-lai/anh-moi.ts`. Không tạo PR, không merge. Ảnh nằm ở `public/` (git bỏ qua) nên không nằm trong commit, giống bản đầu. `chi-phi.json` đã có thêm dòng batch mới nhưng **không commit** (theo yêu cầu của việc này; tệp này đã được theo dõi từ commit trước nên còn hiện là đã sửa).

## Rủi ro còn lại

- Chớp sáng ấm sau mỗi lần cắt là chủ ý để nhịp rõ và để ffmpeg bắt được; nếu chủ kênh thấy chói thì giảm `cuong` trong `Choang` (`canh-lai/nhip.tsx`), nhưng số lần đổi ffmpeg bắt được sẽ giảm theo.
- Nhịp nhanh làm khung trống theo máy đo tăng nhẹ (39,4%); thẻ chữ chiếm 760 px một bên nên ảnh nhỏ hơn bản đầu.
- Chưa có người xem thật; bốn ảnh có thể bị chê "chung chung" (phòng chờ, bàn hồ sơ). Cần vẽ lại thì gom trong một lần chạy lại tối đa 8 ảnh.
- Khoá GPU dùng chung bị kẹt khoảng 40 phút do một phiên khác bị chết giữa chừng; tôi đã xoá khoá cũ khi không còn tiến trình nào giữ (không có electron nào chạy). Một phiên khác nhận khoá ngay sau đó.
- Chưa hẹn đăng và chưa merge (đề xuất ngày đăng giữ như bản đầu: 27/12/2026 17:30, tuỳ chủ kênh).

Status: DONE_WITH_CONCERNS
Summary: Hình V056 đã được cắt thành 178 ca ngắn với 66 ảnh mới (1,1429 USD, tổng 1,4623 USD); ffmpeg đo 177 lần đổi hình, trung vị 2,6 s, chỉ màn kết dài hơn 8 s, và mọi kiểm tra cũ đều đạt. Đã commit `6ee66f9` và đẩy lên nhánh.
Concerns/Blockers: Có chớp sáng ấm 0,2 s sau mỗi lần cắt (cần chủ kênh đồng ý); độ trống theo máy đo tăng lên 39,4%; `chi-phi.json` chưa commit theo yêu cầu; tôi đã gỡ một khoá GPU kẹt của phiên khác.
