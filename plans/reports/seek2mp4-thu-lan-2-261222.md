# seek2mp4, lần thử thứ hai (22/12/2026)

**Kết luận:** render được. Với video dài 16:9, thời gian giảm từ khoảng 16,5 phút xuống khoảng 2 phút mỗi bản, hình gần như trùng bản Remotion. Đáng dùng cho video dài, kèm các điều kiện ở mục cuối.

- Nhánh: `feat/render-seek2mp4`, commit `e92666e`, đã push. Chưa mở PR, chưa merge.
- Worktree: `D:\Project\bsquyen\.worktrees\seek2mp4`.
- `render.mjs` và mã dùng chung không đổi.

## Nguyên nhân lỗi "did not mount within 30 s"

Không có `delayRender` nào treo trong seek2mp4: lúc lỗi, `remotion_delayRenderTimeouts` rỗng, `remotion_renderReady = true`, composition đã lên hình.

Adapter của seek2mp4 0.2.9 (`electron/media-seek.cjs`) coi composition đã mount khi `window.remotion_setFrame` đổi sang **một hàm khác**. Remotion 4.0.535 gán hàm này trong `useLayoutEffect([continueRender, delayRender])` (`TimelineContext.js`), hai phụ thuộc không đổi nên hàm giữ nguyên. Điều kiện của seek2mp4 không bao giờ đúng.

Hai `delayRender` treo ghi ở báo cáo lần trước là khi mở tay trong trình duyệt. Tôi không dựng lại cảnh đó; nó không phải thứ chặn seek2mp4.

## Cách sửa

`video/scripts/render-seek-shim.js` được chèn vào `index.html` của **bundle tạm**:

- trả một hàm bọc mới cho `remotion_setFrame` khi composition đã xuất hiện trong `#remotion-canvas`;
- khi có `--scale`: báo kích thước đã phóng cho seek2mp4, giữ kích thước gốc cho Remotion, phóng khung bằng CSS.

`video/scripts/render-seek.mjs` (`npm run render:seek`): bundle, giữ khoá GPU, dựng hình bằng seek2mp4 (`--workers 1`), xuất tiếng bằng Remotion **song song**, loudnorm, ghép AAC, xuất `khung-hinh.jpg` và `poster.jpg`. Đã thêm mục hướng dẫn trong `docs/video-dai-render.md`.

Ba lỗi phát hiện khi đo và đã sửa trước khi commit:

| Lỗi | Cách sửa |
|---|---|
| Bản 1440p bị cắt phần dưới, chữ canh giữa lệch phải | ép `body` cao 100%, khung chứa giữ kích thước gốc |
| Mốc thời gian tiếng nhảy khoảng 0,1 s ở 3 giây cuối (nén AAC thẳng từ `loudnorm`) | xuất WAV trước rồi mới nén |
| Đỉnh thật -1,3 dBTP, vượt giới hạn -1,4 | chặn đỉnh ở -2 dB sau `loudnorm` |

`render.mjs` cũng nén thẳng từ `loudnorm`: bản V034 dựng theo cách đó có một khoảng nhảy khoảng 0,05 s ở gần giây 61,5. Tôi không sửa `render.mjs`.

## Lệnh

```powershell
$env:SEEK2MP4_DIR = '<thư mục đã cài seek2mp4@0.2.9 và chạy setup>'
npm run render:seek -- V018                      # video dọc
npm run render:seek -- Vxxx --entry "<thư mục>/canh-v2/entry-full.tsx" --comp Vxxx-full-fb --name vxxx-day-du-facebook-1080p
npm run render:seek -- Vxxx --entry "<thư mục>/canh-v2/entry-full.tsx" --comp Vxxx-full-yt --name vxxx-day-du-youtube-1440p --scale 1.3333333333333333 --qp 20
```

## Số đo

RTX 2060. Cách cũ và seek2mp4 dựng từ cùng một bundle. Bản đang dùng của V028 (`out/`) được dựng từ trước.

### V034: dọc 1080x1920, 3D, 64,5 s

| | Cách cũ | seek2mp4 |
|---|---|---|
| Dựng hình | 82,0 s | khoảng 26 s |
| Tiếng | ghép 1,9 s (xuất cùng lúc dựng hình) | xuất 23 s, chạy song song |
| Ghép và ảnh duyệt | không đo ảnh duyệt | 4 s |
| Tổng (chưa kể bundle khoảng 4 s) | 84 s | **31 s** |
| Dung lượng | 88,8 MB | 62,2 MB (QP 23) |
| Codec, pix_fmt | H.264 High, yuvj420p, bt470bg, dải đầy | H.264 High, yuv420p, bt709, dải tv |
| Độ dài hình / tiếng | 64,467 / 64,500 s | 64,467 / 64,467 s |
| Độ to, đỉnh thật | không đo | -14,0 LUFS, -1,9 dBTP |
| SSIM / PSNR so với cách cũ | | 0,960 (thấp nhất 0,596) / 31,0 dB |

SSIM và PSNR đo trên bản chạy đầu; thiết lập hình của bản cuối giống hệt.

Số của V034 thấp hơn V028 nhiều. Đã kiểm:

- không lệch khung (so ở độ lệch -1, 0, +1 khung thì 0 tốt nhất);
- xem 6 khung cùng thời điểm và khung tệ nhất: nội dung và phụ đề giống nhau;
- khác biệt nằm ở mép răng cưa (cảnh dày hạt cầu nhỏ, mép chữ), cộng độ sáng cao hơn đều khoảng 1,1/255.

### V028: 16:9, 454,5 s, 2D

| | Cách cũ 1080p | seek2mp4 1080p | seek2mp4 1440p |
|---|---|---|---|
| Dựng hình | **989,6 s** | 56 s | 63 s |
| Tiếng | loudnorm hai lượt, không đo giờ | xuất 55 s song song | xuất 62 s song song |
| Ghép và ảnh duyệt | không đo | 33 s | 35 s |
| Tổng (chưa kể bundle 34 s) | khoảng 16,5 phút trở lên | **89 s** | **98 s** |
| Dung lượng | 62,8 MB (bản trong `out/`) | 61,8 MB | 105,4 MB (cũ 100,6) |
| Codec, pix_fmt | H.264, yuv420p, bt709 | như cũ | như cũ |
| Độ dài hình / tiếng | 454,500 / 454,507 s | 454,500 / 454,500 s | 454,500 / 454,500 s |
| Độ to, đỉnh thật | -14,0 LUFS, -1,4 dBTP | -14,0, -2,0 | -14,0, -2,0 |
| SSIM trung bình (thấp nhất) | | 0,996 (0,968) | 0,996 (0,972) |

- PSNR 1080p so với bản trong `out/`: 44,4 dB. 1440p không đo PSNR.
- Khung đen và khung trắng: 0 ở cả hai bản cuối.
- Tiếng so với bản cũ 1080p: lệch 0 ms ở 6 mốc, tương quan từ 0,9999 trở lên (đo trước khi thêm bộ chặn đỉnh).
- Cách cũ 1440p không bấm giờ lại; tài liệu ghi 15–18 phút.

## Có nên dùng cho video dài không

Nên. Hai bản FB và YT giảm từ khoảng 33 phút xuống khoảng 4 phút. Remotion vẫn là đường dự phòng.

## Chạy nốt các mục còn thiếu (cùng ngày)

- Commit thêm `b8e1281` (tài liệu), đã push. `render:seek` giờ là cách chính cho video dài trong `docs/video-dai-render.md`, Remotion là dự phòng; thêm một ý vào `CLAUDE.md`.
- Script dùng mặc định `npx -y seek2mp4@0.2.9` (cache npm), không cài vào chỗ khác, không đặt biến môi trường. `setup` đã chạy trong cache đó: đạt 8/8.
- V028 dựng trọn đường `--entry` (tự bundle), script chép tạm vào worktree `v028-vu` rồi đã xoá:

| | 1080p | 1440p |
|---|---|---|
| Tổng, tính cả bundle | 93,5 s | 100,2 s |
| Dung lượng | 61,8 MB | 105,4 MB |
| `check:video --wide` | 8/8 | 7/8 (chỉ báo kích thước, như dự kiến) |
| ebur128 | -14,0 LUFS, -2,0 dBTP | -14,0 LUFS, -2,0 dBTP |
| Khung đen / khung trắng | 0 / 0 | 0 / 0 |
| Hình / tiếng | 454,500 / 454,500 s | 454,500 / 454,500 s |
| SSIM so với bản trong `out/` | 0,996 (thấp nhất 0,968) | 0,996 (thấp nhất 0,972) |

- `kiem-giong.py V028`: 51 đoạn, 44 đạt từ 0,85, 7 dưới ngưỡng (c0-2 0,65; c1-5 0,79; c2-1 0,83; c2-3 0,79; c2-4 0,84; c2-7 0,67; c6-3 0,69), 0 nghi lặp âm. Script nghe tệp giọng nguồn trong `public/`, nên kết quả không phụ thuộc đường render. Câu nghe được lệch chủ yếu ở số viết thành chữ số và tên riêng; chưa ai nghe lại.
- `--scale 1.3333333333333333` với video 3D dọc (V018, 10 s đầu, 1440x2560): SSIM 0,992 (thấp nhất 0,971) so với `remotion --scale`; xem cắt cận thấy độ nét canvas ngang nhau.
- `npm test`: 96 đạt, 0 lỗi, 25 bỏ qua.

## Còn lại

- Chưa mở PR, chưa merge. Nhánh video muốn dùng `render:seek` phải merge `main` sau khi PR vào.
- Shim phụ thuộc Remotion 4.0.535 và seek2mp4 0.2.9.
- Bản sao `<slug>.mp4` và `.srt` vẫn làm tay.

## Ghi chú vận hành

- Các lần chạy dò lỗi đầu tiên (dừng ở bước mount, chưa dựng khung nào) tôi **không** giữ khoá GPU. Mọi lần dựng khung đều có khoá. Khoá hiện đã nhả.
- Hook của máy chặn đọc thẳng `node_modules`, nên mã seek2mp4 và Remotion được đọc từ unpkg.
- Đã tắt server dò lỗi và một tiến trình dọn dẹp của seek2mp4 bị treo từ lần chạy của tôi.
- Không ghi vào `out/` của V028, không sửa file trong worktree V034 và V028.
