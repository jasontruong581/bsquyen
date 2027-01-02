# Port sửa seek2mp4 sang videogeneralknowledge (23/12/2026)

## Đã so sánh
- `scripts/lib/render-seek-shim.js` (videogeneralknowledge, nhánh `claude/render-seek2mp4-250243`) với `video/scripts/render-seek-shim.js` (bsquyen): phần đợi khung vẽ xong (đếm `gl.clear`, `MessageChannel`, `delayRender` mở, một `requestAnimationFrame`, `MIN_TURNS = 4`, `MAX_TURNS = 300`) và bọc `window.seek` **giống hệt từng dòng**. Chỉ khác `OFFSET` chia đoạn (cố ý, giữ nguyên) và vài câu chú thích. **Không sửa shim.**

## Đã đổi (worktree `D:\Project\videogeneralknowledge\.claude\worktrees\seek2mp4-kiem-tre`)
- `scripts/lib/lag-frames.ts`: `findLaggingFrames`, `parseSsimLog`, `measureLag` (ffmpeg SSIM độ lệch 0 và 1 khung; biên 0,003 như bản bsquyen).
- `scripts/check-lag.ts`: lệnh `npm run check:lag -- <bản-seek.mp4> <bản-remotion.mp4>`; thoát 1 nếu có khung trễ, 2 nếu thiếu tham số.
- `scripts/lib/lag-frames.test.ts`: 3 test (khung trễ, nhiễu nén, đánh số log SSIM).
- `package.json`: thêm `check:lag`.
- `docs/overlays-audio-render.md`, mục "Đường render nhanh bằng seek2mp4": thay đoạn lệnh ffmpeg thủ công bằng `check:lag` (cách kiểm, đạt khi 0 khung trễ, kiểm lại khi nâng Remotion/seek2mp4/three/R3F hoặc sửa shim), thêm mục "Màu lệch giữa hai bản" (so cùng một entry/bundle; `THREE.ColorManagement.enabled` ở cấp module; không phải lỗi seek2mp4).

## Kết quả kiểm
- `tsx --test scripts/lib/lag-frames.test.ts scripts/lib/render-seek.test.ts`: 7/7 đạt.
- `npm run typecheck`: sạch.
- Chạy thật CLI với ffmpeg trên clip thử 60 khung: hai bản giống nhau → 0 khung trễ, thoát 0; bản trễ một khung → 59 khung trễ, thoát 1; không tham số → thoát 2.
- `npm test` toàn bộ: 828/843 đạt, **7 lỗi không liên quan thay đổi này**: các test cần tệp `natural-earth-50m/10m-land.geojson` và ảnh l013 chưa tải trong worktree mới (test báo "chạy npm run fetch:images"). Chưa chạy `fetch:images` nên chưa xác nhận bằng cách tải đủ dữ liệu; không phải do `lag-frames`.
- Chưa chạy `check:lag` trên một cặp render thật (seek vs Remotion) của videogeneralknowledge; cần máy có GPU.

## Nhánh và commit
- Nhánh `claude/seek2mp4-lag-check` (từ `origin/claude/render-seek2mp4-250243`), commit `0dc9898` `feat(render): add check:lag to count lagging frames of seek2mp4 renders`, đã push. Không mở PR, không merge, không commit trailer AI.
- Nhánh này chồng lên nhánh seek2mp4: khi PR của nhánh gốc merge thì nhánh này cần rebase hoặc gộp theo.
