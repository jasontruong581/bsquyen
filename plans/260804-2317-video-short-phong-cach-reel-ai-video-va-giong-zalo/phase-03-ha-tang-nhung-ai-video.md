---
phase: 3
title: "Ha tang nhung AI video"
status: pending
priority: P1
effort: "4h"
dependencies: [2]
---

# Phase 3: Hạ tầng nhúng AI video

## Overview

Cho phép một shot trong `script.json` trỏ tới file MP4 do AI sinh, thay vì tới component
vẽ tay. Phase này **chỉ làm đường ống** — chưa sinh video nào.

Tách riêng khỏi phase 4 có chủ đích: hạ tầng kiểm được bằng một file MP4 giả bất kỳ,
không cần tốn credit Flow nào.

## Requirements

- Functional: `shots[].component: "AiShot"` với `props.file` render được MP4 từ
  `public/shots/<clip-id>/<ten>.mp4`, cắt/co đúng khoảng thời gian của shot.
- Non-functional: shot AI và shot vẽ tay dùng **cùng một cơ chế neo theo id câu**.
  Renderer không được có nhánh riêng cho AI.

## Architecture

### `AiShot` chỉ là một shot component nữa

Điểm mấu chốt: **không thêm khái niệm mới vào kiến trúc.** `AiShot` đăng ký trong
`shots/index.ts` như 6 component kia, nhận `data` + `ctx` như chúng, neo theo id câu
như chúng. Khác biệt duy nhất là bên trong nó render `<OffthreadVideo>` thay vì SVG.

Nhờ vậy đổi một shot từ vẽ tay sang AI (hoặc ngược lại) chỉ là sửa một dòng trong
`script.json` — quan trọng vì phase 4 phải dựng hai biến thể của cùng một clip.

```jsonc
{ "from": "s1", "to": "s2", "component": "AiShot",
  "props": { "file": "s1-phong-kham.mp4", "fit": "cover" } }
```

### Vênh thời lượng — vấn đề thật của phase này

Veo sinh clip **8 giây cố định**, còn shot của mình dài theo giọng đọc (2–7 giây).
Ba trường hợp, xử lý khác nhau:

| Tình huống | Xử lý |
|---|---|
| MP4 **dài hơn** shot | Cắt: phát từ đầu, dừng khi shot hết. Mặc định |
| MP4 **ngắn hơn** shot | Giữ khung cuối (`freeze`), hoặc lặp nếu chuyển động tuần hoàn. Ghi rõ trong props |
| Lệch nhiều (>2s) | **Cảnh báo khi render**, đừng im lặng — dấu hiệu nên tách shot hoặc sửa kịch bản |

### Thư mục và git

```
video/public/shots/<clip-id>/<ten>.mp4     ← gitignore, tải từ Flow về
video/public/shots/<clip-id>/nguon.md      ← COMMIT: prompt đã dùng, ngày sinh, tier
```

`nguon.md` là chủ ý: MP4 không commit được (dung lượng), nhưng **prompt phải commit**
để sinh lại được và để truy vết khung nào từ đâu ra. Với nội dung y tế, truy vết nguồn
gốc từng khung hình là việc nên làm, không phải việc thừa.

### Lớp phủ vẫn của Remotion

Phụ đề, hook card, nhãn, outro **luôn do Remotion vẽ đè lên**, kể cả trên shot AI.
Không bao giờ để Veo sinh chữ tiếng Việt — nó sẽ sai dấu.

## Related Code Files

- Create: `video/src/shots/AiShot.tsx`
- Modify: `video/src/shots/index.ts` — đăng ký `AiShot`
- Modify: `video/scripts/schema.md` — mô tả props của `AiShot` và quy ước đặt tên file
- Modify: `video/scripts/validate.mjs` — nếu `component: "AiShot"` thì bắt buộc có
  `props.file`; cảnh báo nếu file chưa tồn tại
- Modify: `.gitignore` — `video/public/shots/**/*.mp4`
- Modify: `video/README.md`

## Implementation Steps

1. `.gitignore` trước, **trước khi có MP4 nào trong repo**.
2. Viết `AiShot.tsx` với `<OffthreadVideo>`, xử lý `fit` (`cover`/`contain`) cho khung 9:16.
3. Xử lý ba trường hợp vênh thời lượng ở bảng trên; trường hợp lệch >2s thì log cảnh báo.
4. Đăng ký vào `shots/index.ts`, thêm kiểm tra trong `validate.mjs`.
5. **Kiểm bằng MP4 giả**: dùng luôn một clip đã render ở plan trước làm file thử,
   trỏ một shot của clip 01 vào nó, render, xác nhận cắt đúng khoảng và phụ đề vẫn đè lên.
   Không tốn credit Flow nào.
6. Trả `script.json` về nguyên trạng sau khi thử.

## Success Criteria

- [ ] `AiShot` đăng ký trong `shots/index.ts` như mọi shot khác, không có nhánh riêng
      cho AI ở bất cứ đâu trong `Clip.tsx`
- [ ] Kiểm bằng MP4 giả: video cắt đúng khoảng của shot, phụ đề và nhãn vẫn đè lên trên
- [ ] MP4 ngắn hơn shot → giữ khung cuối, không nháy đen
- [ ] Lệch thời lượng >2s → in cảnh báo khi render
- [ ] `validate.mjs` bắt được `AiShot` thiếu `props.file`
- [ ] `git check-ignore` xác nhận `public/shots/**/*.mp4` bị chặn
- [ ] Đổi một shot giữa vẽ-tay và AI chỉ cần sửa `script.json`, không sửa code

## Risk Assessment

- **`<OffthreadVideo>` chậm khi render.** Remotion phải giải mã frame từ file. Với 2–3
  shot AI/clip thì chấp nhận được, nhưng nếu render lâu gấp nhiều lần thì cân nhắc
  chuyển sang `<Video>` hoặc giảm số shot AI.
- **Tỉ lệ khung.** Flow xuất 9:16 được, nhưng nếu file về là 16:9 thì `cover` sẽ cắt mất
  hai bên. Kiểm tỉ lệ khi nhận file, đừng để phát hiện lúc xem bản cuối.
- **Cám dỗ để AI sinh cả chữ.** Đừng. Chữ tiếng Việt do AI sinh sẽ sai dấu, và nó nằm
  ngoài tầm kiểm soát của validator.
