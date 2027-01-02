# V056 · Dừng khi chuyển chương (26/12/2026)

Chủ kênh: "tốc độ chuyển chương nhanh quá, nên dừng khoảng 1 → 3 s khi chuyển sang chương khác". Chỉ đổi nhịp ở 7 chỗ sang chương mới; ảnh, kế hoạch cảnh, máy quay trong chương, lời đọc, nhạc và SFX giữ nguyên. Giọng **không đọc lại**.

## Các chỗ chuyển chương (giây trong video)

Mỗi chỗ chèn thêm **1,8 s** vào khoảng nghỉ 0,3 s sẵn có, nên quãng lặng giọng thực tế là **2,1 s** (đo từ lúc lời chương cũ dứt đến lúc chữ đầu chương mới, cộng thêm ~0,1 s đệm đầu/cuối tệp giọng).

| Chương mới (cảnh đầu) | Lời bắt đầu: cũ | Lời bắt đầu: mới | Lời chương cũ dứt (mới) | Hình đổi sang chương mới | Lặng giọng | Tên chương hiện trước lời |
|---|---|---|---|---|---|---|
| 1 (c1-1) | 34,78 | 36,58 | 34,48 | 34,88 | 2,10 | ~1,7 s |
| 2 (c2-1) | 113,36 | 116,96 | 114,86 | 115,26 | 2,10 | ~1,7 s |
| 3 (c3-1) | 158,09 | 163,49 | 161,39 | 161,79 | 2,10 | ~1,7 s |
| 4 (c4-1) | 223,97 | 231,17 | 229,07 | 229,47 | 2,10 | ~1,7 s |
| 5 (c5-1) | 281,82 | 290,82 | 288,72 | 289,12 | 2,10 | ~1,7 s |
| 6 (c6-1) | 401,51 | 412,31 | 410,21 | 410,61 | 2,10 | ~1,7 s |
| 7 (c7-1) | 450,62 | 463,22 | 461,12 | 461,52 | 2,10 | ~1,7 s |

Tổng: 492,133 s → **504,733 s** (+12,6 s = 7 × 1,8). 15142 khung.

## Cách làm

- **Nguồn mốc duy nhất: `canh-lai/moc.ts`**. Hàm `chenQuangLang` dời `start` của từng cảnh, `t0/t1` từng chữ, nhãn và `total` theo số quãng lặng đã đi qua (`GAP_CHUONG = 1,8`, danh sách `DAU_CHUONG`). Giọng phát theo `Sequence from=start` của từng tệp wav cảnh, nên chỉ dời mốc là đủ: không cần ffmpeg, không đọc lại. Phụ đề, `W/S/E` (SFX, thẻ chữ, số liệu, nguồn), nhạc theo chương đều đi theo tự động; không sửa tay số nào. `public/ung-thu-mau/timeline.json` (git bỏ qua) giữ nguyên bản gốc.
- **Hình đổi** (`C()` trong `moc.ts`): đầu chương mới hình đổi 0,4 s sau khi lời chương cũ dứt (trước đây là giữa khoảng nghỉ 0,3 s).
- **Hoà tan** `nhip.tsx`: 9 → 18 khung (0,6 s). Ca cuối chương cũ giữ máy chạy tiếp qua đoạn hoà tan (không đứng hình); ca đầu chương mới có máy chạy từ lúc hiện, nên suốt quãng lặng hình luôn chuyển động nhẹ (đẩy/lùi 1,5–3 %/s như cũ). Ca đầu chương mới dài hơn 2 s; chỉ ca ở chỗ chuyển chương.
- **Ruy băng tên chương** (`chung.tsx`): từ chương 1 hiện lúc hình đổi + 0,2 s (không còn theo lời), ở lại tới 1 s sau khi lời bắt đầu (~2,7 s tổng, trong đó ~1,7 s trước lời). Chương 0 giữ nguyên. Thêm prop `ruyBang` cho `Chuoi` (`nhip.tsx`) để ruy băng vẽ trên lớp tối phía thẻ: trước đây ở chương bên trái (chương 5) lớp tối 0,78 che mờ ruy băng. Không đụng `video/src/common`.
- **Nhạc**: vẫn một mức, không hạ theo giọng nên nhạc chạy suốt quãng lặng. Bài mới vào dần (chéo 1,5 s) từ 0,6 s trước lúc hình đổi (trước: 1,2 s trước lời), tức nằm giữa quãng lặng.
- **SFX**: danh sách không đổi. Vùng NGHIÊM cuối chương (c1-6, c5-9) cộng thêm `GAP_CHUONG` vào đệm sau để SFX `window-open` đầu chương 2 vẫn bị bỏ như bản đã duyệt (nếu không quãng lặng làm nó lộ ra).
- Không đổi: ảnh, `script.json`, lời, thẻ chữ, parallax (tắt), trung vị ca ~4 s, cắt thẳng trong chương.

## Kiểm tra (bản `out\v056-day-du-facebook-1080p.mp4`)

| Kiểm tra | Kết quả |
|---|---|
| Thời lượng hình / tiếng | 504,7333 s / 504,7337 s (cũ 492,133 + 12,6) |
| Độ to / đỉnh thật | −14,0 LUFS / −1,7 dBTP |
| blackdetect; khung trắng YMIN ≥ 230 | 0; 0 |
| `check:tre` (60 s đầu, có chỗ chuyển chương 1 ở 34,9 s, so Remotion) | 1800 khung, **0 khung trễ**, SSIM 0,9859 (thấp nhất 0,9723) |
| `kiem-moc-chu` | 0 lỗi |
| `npm run typecheck` | sạch |
| `npm test` (video/) | 208/208 đạt |
| Giọng vào đúng mốc mới | mức tiếng trung bình tại các chỗ chương 1, 4, 7: ngay trước lời −33 … −47 dB (chỉ nhạc), 0,3 s sau lời bắt đầu −12 … −18 dB |
| Phụ đề đồng bộ | 5 mẫu sau lặng 1, 4, 6, 7 (và c1-2): chữ tô cam đúng chữ đang đọc (quen, nguồn, là, thư, khám) |
| Khung giữa mỗi quãng lặng (7 khung) | thấy tên chương rõ (ruy băng sáng ở cả 7 chương), ảnh mới rõ, không đen, không đứng hình (SSIM giữa hai khung cách 1,1 s ở các chỗ chuyển chương 3, 5, 1: 0,61 / 0,61 / 0,48, gồm cả ruy băng trượt vào) |

Bản trước khi sửa: `out\v056-day-du-facebook-1080p-truoc-dung-chuong.mp4` (253,6 MB, 492,133 s). Bản mới 246,5 MB.

## Bản xem cho bàn duyệt (960×540, H.264 ~1,3 Mbps + AAC 96k)

Thư mục `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\khuon-lai\`:

- `v056-xem-p1.mp4`: 0 → 162,5 s (giữa quãng lặng trước chương 3), 26,67 MiB
- `v056-xem-p2.mp4`: 162,5 → 331,2 s (giữa c5-4 và c5-5), 27,57 MiB
- `v056-xem-p3.mp4`: 331,2 → 504,7 s, 28,33 MiB

Ghi chú: chia ba phần đều (dưới 30 MiB, ~1,3 Mbps hình) không có hai điểm chương nào cân bằng, vì ranh chương gần 1/3 và 2/3 (162,5 và 289,8) làm phần ba 215 s, quá 30 MiB. Nên điểm cắt đầu ở quãng lặng chương 3, điểm cắt hai ở ranh giữa hai cảnh (như bản xem trước: c5-4/c5-5) cho ba phần 163–174 s. Bitrate hình hạ từ 1,4–1,5 xuống ~1,3 Mbps để giữ dưới 30 MiB.

## Lưu ý

- **SRT YouTube**: bản YouTube (`render:seek ... V056-full-yt`) và tệp `.srt` sau này phải lấy mốc **đã chèn quãng lặng**. Nhánh này chưa có script `npm run srt`; khi có, nó phải đọc qua `chenQuangLang` (hoặc dời tay +1,8 s × số chương đã qua) thay vì đọc thẳng `public/ung-thu-mau/timeline.json`, nếu không phụ đề lệch tới 12,6 s.
- Chạy lại `npm run voice -- V056` vẫn đúng vì quãng lặng nằm ở mã, không ở timeline.json.
- Khoá GPU `.worktrees\.gpu.lock` sau khi tôi nhả đang do phiên khác giữ; tôi không xoá khoá nào.
