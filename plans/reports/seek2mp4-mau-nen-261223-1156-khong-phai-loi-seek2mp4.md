# Nền V034 tối hơn khi dựng bằng seek2mp4: không phải lỗi seek2mp4 (23/12/2026)

**Kết luận:** seek2mp4 và Remotion cho cùng màu khi dựng từ cùng một bundle. Màu lệch là do hai bản đem so được dựng từ hai entry khác nhau. Mục "còn lại" trong `seek2mp4-sua-tre-khung-261223.md` đã được giải thích.

## Nguyên nhân

- `V005/canh-3d/chat-lieu.tsx` đặt `THREE.ColorManagement.enabled = false` ngay khi module được nạp. Cờ này là biến toàn cục của three.
- `src/Root.tsx` nạp V005 trước mọi video 3D sau, nên với bundle chính, các màu tạo ở cấp module (V034: `FOG = new FogExp2('#3A0E18')`, `C.acid`, ...) được tạo khi cờ đang tắt.
- Phiên trước dựng V034 bằng bundle chỉ có V034 (vì `main` chưa có V034), nên không nạp V005. Khi đó cờ bật và `#3A0E18` được đổi từ sRGB sang linear.
- Tính kiểm: mã `#3A0E18` khi không đổi sang linear sẽ ra (131,66,86), đo trên bản đã đăng được (131,66,88). Khi có đổi thì ra (58,14,24), đo trên bản seek2mp4 cũ được (59,14,24).

## Bằng chứng

| Bản dựng | Khung 470 (540,250) | Khung 231 |
|---|---|---|
| Bản đã đăng (`out/`, Release) | 131,66,86 | 114,72,84 |
| seek2mp4, entry chỉ có V034 | 59,14,24 | 40,10,17 |
| Remotion `still`, entry chỉ có V034 | 58,14,24 | 39,10,16 |
| Remotion `render` 0–509, chạy song song 1 và 8 tab, entry chỉ có V034 | 57,14,24 | 39,10,15 |
| seek2mp4, entry nạp V005 trước | 132,66,86 | 116,73,85 |

Bản seek2mp4 nạp V005 trước, so với bản đã đăng trên 510 khung đầu: 0 khung trễ, SSIM trung bình 0,9898, thấp nhất 0,9368, không khung nào dưới 0,9.

## Đã sửa (PR #123, nhánh `fix/three-color-management`)

- `video/src/common/mau-three.ts` tắt cờ; `video/src/index.ts` import file này đầu tiên. Bản chính không đổi màu vì V001–V004 không dùng three.
- `docs/video-dai-render.md`: thêm mục "Màu lệch giữa hai bản: so cùng một entry".
- `npm test` trong `video/`: 123 đạt. `tsc` chỉ báo thiếu `timeline.json` của các video cũ trên máy này (có từ trước).

## Áp dụng cho repo khác

1. Muốn so hai renderer thì phải dùng đúng một entry, tốt nhất là một bundle dựng sẵn cho cả hai.
2. Tìm `ColorManagement.enabled` (và các cờ toàn cục khác của three) được đặt ở cấp module. Đặt cờ đó trong một file riêng và import file ấy **đầu tiên** ở mọi entry.
3. Đừng bật hay tắt cờ trong component: nó chỉ đổi màu tạo lúc render, màu ở cấp module vẫn giữ trạng thái cũ.

## Vận hành

- Worktree `.worktrees/seek-fix` đang ở nhánh `fix/three-color-management`. Trong `video/public/` của worktree có chép thêm `timeline.json`, `audio-local`, `music`, `sfx` để dựng thử; các thư mục này bị git bỏ qua.
- Đã chạy lại `npx -y seek2mp4@0.2.9 setup`, vì seek2mp4 báo `SETUP_REQUIRED`.
- Bản thử nằm ở `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\nen\`.
