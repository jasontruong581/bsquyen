---
phase: 1
title: "Scaffold video workspace"
status: completed
priority: P1
effort: "3h"
dependencies: []
---

# Phase 1: Scaffold video workspace

## Overview

Dựng `video/` như một npm package độc lập với Remotion, cách ly hoàn toàn khỏi
build của site, và chứng minh bằng smoke test rằng render MP4 chạy được trên máy này.

**Đây là cổng chặn.** Không qua thì dừng plan, không đi tiếp phase 2.

## Requirements

- Functional: `cd video && npx remotion render` xuất được một MP4 1080×1920 tối giản.
- Non-functional: `npm run build` ở root không đổi kết quả; `_site/` không chứa gì
  từ `video/`; `npm install` ở root không kéo theo Remotion.

## Architecture

```
video/
  package.json          ← độc lập, KHÔNG khai báo trong root package.json
  remotion.config.ts
  tsconfig.json
  src/
    index.ts            ← registerRoot
    Root.tsx            ← <Composition> đăng ký
    SmokeTest.tsx       ← khung màu + 1 dòng tiếng Việt, chứng minh font chạy
  public/fonts/         ← Be Vietnam Pro (chép từ skill bai-kien-thuc)
  out/                  ← gitignore
```

Cách ly ba lớp, cả ba đều cần vì chúng chặn ba đường khác nhau:

| Lớp | File | Chặn |
|---|---|---|
| Git | `.gitignore` | MP4/audio/node_modules lọt vào commit |
| Eleventy | `eleventy.config.js` → `ignores.add("video/**")` | `.md`/`.njk` trong `video/` thành trang public |
| npm | `video/package.json` tách rời, root không có `workspaces` | Vercel cài Remotion mỗi lần deploy |

Lớp Eleventy là thật, không phải phòng xa: `dir.input` đang là `"."` nên Eleventy
quét cả repo — `docs/**`, `plans/**`, `.claude/**` đều đã phải ignore vì lý do này.

## Related Code Files

- Create: `video/package.json`, `video/remotion.config.ts`, `video/tsconfig.json`
- Create: `video/src/index.ts`, `video/src/Root.tsx`, `video/src/SmokeTest.tsx`
- Create: `video/public/fonts/BeVietnamPro-{Regular,Medium,Bold,ExtraBold}.ttf`, `OFL.txt`
- Create: `video/README.md` — cách chạy, và ghi rõ `out/` không được commit
- Modify: `.gitignore` — thêm `video/out/`, `video/public/audio/`, `video/voice/raw/`
- Modify: `eleventy.config.js` — thêm `eleventyConfig.ignores.add("video/**");`

## Implementation Steps

1. **Xác nhận giấy phép Remotion trước khi cài.** Đọc điều khoản hiện hành trên
   trang Remotion. Miễn phí cho cá nhân/công ty ≤3 nhân sự. Nếu điều khoản đã đổi
   khác, **dừng lại và báo user** — đừng tự quyết thay.
2. `mkdir video` rồi khởi tạo package độc lập trong đó (`npm init -y`, sửa `name`
   thành `bsquyen-video`, `"private": true`). Cài `remotion` + `@remotion/cli` + React.
   **Không** dùng `@remotion/google-fonts` — font đã có sẵn dạng file trong repo,
   nạp bằng `@remotion/fonts` + `delayRender` trỏ vào `video/public/fonts/`.
   Ghi cách nạp vào `README.md`.
3. Cấu hình composition mặc định: 1080×1920, `fps: 30`, codec `h264`.
4. Chép 4 file TTF + `OFL.txt` từ `.claude/skills/bai-kien-thuc/fonts/` sang
   `video/public/fonts/`. Giữ `OFL.txt` — đây là yêu cầu của giấy phép font.
5. Viết `SmokeTest.tsx`: nền `#fff9f4`, một dòng chữ tiếng Việt **có đầy đủ dấu**
   (dùng đúng câu `"Tầm soát sớm — chủ động giữ sức khỏe lá gan của bạn"`) đặt ở
   `y ≈ 1200`, cộng khung viền mảnh vẽ đúng vùng an toàn `x 80–930 / y 220–1500`
   để mắt thường kiểm được.
6. Thêm 3 lớp cách ly ở bảng trên.
7. Chạy smoke test và các kiểm tra ở Success Criteria.

## Success Criteria

- [x] `cd video && npx remotion render SmokeTest out/smoke.mp4` chạy xong không lỗi
- [x] Mở `out/smoke.mp4`: đúng 1080×1920, **dấu tiếng Việt hiện đủ** (ầ, ố, ẻ, ữ),
      không ô vuông tofu
- [x] `npm run build` ở root chạy sạch
- [x] `ls _site/ | grep -i video` không ra kết quả
- [x] `git status --short` không liệt kê file nào trong `video/out/`
- [x] `video/README.md` ghi rõ lệnh chạy và quy ước không commit `out/`

## Kết quả thực tế (đã chạy 2026-08-03)

Đạt toàn bộ tiêu chí. Ba điểm lệch so với dự kiến, hai cái ảnh hưởng phase sau:

1. **Font đặt ở `video/public/fonts/`, không phải `video/assets/`.** `staticFile()` của
   Remotion chỉ phân giải từ `public/`. Đây là quy ước framework, đi ngược tốn hơn.
2. **`src/theme.ts` làm luôn ở phase 1** thay vì phase 4 — `SmokeTest` cần hằng số vùng
   an toàn để vẽ khung kiểm tra, tách ra hai chỗ sẽ trùng lặp. Phase 4 mở rộng file này.
3. **Phát hiện ảnh hưởng phase 3:** `<Audio>` của Remotion cũng cần `staticFile()`, nên
   producer phải ghi `voice.mp3` vào `video/public/audio/<clip-id>/` chứ không phải
   `video/out/`. Đã thêm đường dẫn này vào `.gitignore`.

Số liệu: smoke render 90 frame trong ~3s, `out/smoke.mp4` 204KB. `npm install` 249 gói,
0 lỗ hổng. Cảnh báo `allow-scripts` với esbuild bỏ qua được — binary nền tảng đã có
sẵn qua optionalDependencies, đã kiểm bằng `esbuild --version`.

Giấy phép Remotion xác nhận ngày 2026-08-03: miễn phí cho cá nhân và tổ chức ≤3 nhân sự.

## Risk Assessment

- **Chromium tải lâu hoặc lỗi trên Windows** — đây là lý do phase này là cổng chặn.
  Nếu hỏng, thử `npx remotion browser ensure`; vẫn hỏng thì báo user trước khi
  vòng vo tự sửa.
- **Font không load, chữ ra tofu** — bẫy phổ biến nhất với tiếng Việt. Smoke test
  cố tình chọn câu nhiều dấu để lộ lỗi ngay ở phase 1 thay vì ở phase 5.
- **Vercel vẫn cài Remotion** — sau khi xong, kiểm tra root `package.json` chắc chắn
  không có trường `workspaces` và không có dependency nào trỏ vào `video/`.
</content>
