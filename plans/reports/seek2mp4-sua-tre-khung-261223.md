# Sửa lỗi khung trễ trong `render:seek` (23/12/2026)

**Kết quả:** V034 từ 46 khung trễ xuống 0; V028 bản cuối 0 khung trễ.

- Nhánh `fix/render-seek-stale-3d-frame`, commit `ed2062b`, đã push. Chưa mở PR, chưa merge.
- Worktree: `D:\Project\bsquyen\.worktrees\seek-fix`.

## Nguyên nhân

seek2mp4 0.2.9 chụp ngay khi `remotion_renderReady === true`, lúc cờ còn của khung trước. React chưa commit và R3F chưa vẽ, nên khung mang nội dung cũ.

Lỗi này **không chỉ ở lớp 3D**: V028 (2D) dựng bằng shim cũ cũng có khung trễ (0 đến 3 khung mỗi lần dựng, mang tính ngẫu nhiên).

## Thay đổi

- `video/scripts/render-seek-shim.js`: chép từ shim videogeneralknowledge phần đếm `gl.clear`, đợi vài lượt `MessageChannel` + `delayRender` + một `requestAnimationFrame`, và bọc `window.seek`. Không chép OFFSET; phần scale giữ nguyên.
- `video/scripts/kiem-tre-khung.mjs` (`npm run check:tre -- <seek.mp4> <remotion.mp4>`, thoát mã 1 khi có khung trễ) và test. Kết quả trùng `lag.ps1`; một bản cố tình làm trễ bị bắt 299/299 khung.
- `docs/video-dai-render.md`: cách kiểm khung trễ, cái giá về thời gian, ghi chú rò bộ nhớ và chia đoạn (chưa cần chia: không thấy dấu hiệu lỗi).
- `npm test` trong `video/`: 98 đạt, 0 lỗi, 25 bỏ qua.

## Khung trễ (so với bản Remotion)

| Video | Shim | Khung trễ | SSIM trung bình / thấp nhất |
|---|---|---|---|
| V034 (1934 khung) | cũ (`main`) | **46** | 0,9586 / 0,632 |
| V034 | đã sửa | **0** | 0,9603 / 0,733 |
| V028 (13635 khung) | cũ, bản phiên trước dựng | **3** (khung 174, 1281, 6789) | 0,9963 / 0,990 |
| V028 | cũ, dựng lại hôm nay | 0 | 0,9963 / 0,990 |
| V028 | đã sửa (bản cuối) | **0** | 0,9963 / 0,990 |

V034 đã sửa: đếm khung trễ ở 3 lần dựng, lần nào cũng 0.

## Thời gian render (RTX 2060, cùng bundle, chưa kể bundle)

| Video | Phần | Shim cũ | Đã sửa |
|---|---|---|---|
| V034 | seek2mp4 (`Pool: wall`) | 18,5 s | 29,3 s |
| V034 | tổng | 51,1 s (lượt này bước ghép chậm bất thường) | 37,2 s |
| V028 1080p | seek2mp4 | 52,9 s | 86,3 s |
| V028 1080p | tổng | 87,0 s | 129,3 s |

- A/B xen kẽ 100 giây đầu V028: 11,8 s và 19,1 s, lặp lại đúng hai lượt. Tức thêm khoảng 2,7 ms mỗi khung.
- Đã thử giảm chi phí và **bỏ**: bớt số lượt đợi không giúp (một lượt đã tốn đủ); không đợi khi trang không có three.js thì nhanh như cũ nhưng V028 lại trễ 2 khung (4015, 6918, đã xem hình).
- V028 tăng khoảng 42 s mỗi bản, vẫn nhanh hơn Remotion (khoảng 17 phút) nhiều.
- Không dựng lại bản 1440p.

## Kiểm bản cuối

| Mục | V034 | V028 1080p |
|---|---|---|
| `check:video` | đạt hết | `--wide` đạt hết |
| ebur128 | -14,0 LUFS, -1,9 dBTP | -14,0 LUFS, -2,0 dBTP |
| Hình / tiếng | 64,467 / 64,467 s | 454,500 / 454,500 s |
| Khung đen / trắng | 0 / 0 | 0 / 0 |
| Dung lượng | 57,4 MB | 59 MB |

Xem 4 khung 229–232 của V034 (cảnh tua lại, có cắt cảnh): bản cũ đứng hình ở khung 231 (đồng hồ vẫn 00:02:26), bản sửa khớp Remotion (00:02:21).

## Còn lại: nền tối hơn ở V034 (lỗi khác, có từ trước, chưa sửa)

- 34 khung SSIM dưới 0,9: khung 230–233 và 458–489.
- Đã xem khung 230–232, 470, 488: nội dung khớp, nhưng **nền phẳng của seek2mp4 tối hơn rõ** so với Remotion (hồng tím thành nâu đỏ sẫm). Thấy được bằng mắt. Có cả ở bản shim cũ.
- Chưa tìm nguyên nhân, chưa biết video 3D khác có bị không. Nên xử lý trước khi dùng `render:seek` cho bản đăng của video 3D; V034 hiện dùng bản Remotion trong `out/`.
- Báo cáo hôm 22/12 ghi khác biệt của V034 chủ yếu ở mép răng cưa: nhận định đó thiếu phần này.

## Vận hành

- Mọi lần dựng khung đều giữ `.gpu.lock` ghi `bsquyen seek-fix`; đã nhả.
- Không ghi vào `out/` nào. Đã xoá worktree nháp `seek-v034`. `v028-vu` không đổi.
- Bản thử nằm ở `C:\Users\Admin\AppData\Local\Temp\claude\s\178917807801\scratchpad\seekfix\`.
