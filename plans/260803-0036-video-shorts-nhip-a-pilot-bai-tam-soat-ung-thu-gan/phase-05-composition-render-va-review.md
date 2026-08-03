---
phase: 5
title: "Composition render va review"
status: pending
priority: P1
effort: "5h"
dependencies: [3, 4]
---

# Phase 5: Composition, render và review

## Overview

Ghép lại: composition đọc `script.json` + `timing.json`, xếp shot theo mốc câu,
burn phụ đề, xuất MP4. Cộng trang review local để xem 3 clip cạnh nhau.

Đây cũng là phase chứng minh mục tiêu kiến trúc — có một bài test riêng cho việc
"đổi audio thì hình tự co giãn".

## Requirements

- Functional: `npm run render:all` sinh 3 MP4 1080×1920 h264 trong `video/out/`.
- Non-functional: thời lượng composition suy ra từ `timing.json`, **không hard-code**.
  Phụ đề khớp giọng trong sai số ±120ms.

## Architecture

### Thời lượng động

Composition dùng `calculateMetadata` của Remotion để đọc `timing.json` và đặt
`durationInFrames = ceil(durationMs / 1000 * fps)`. Hard-code 900 frame là hỏng ngay
khi giọng thật vào — đây chính là chỗ nhịp B sẽ gãy nếu làm ẩu.

### Xếp shot theo mốc câu

```
shot.from = "s3", shot.to = "s5"
  → startMs = timing.sentences["s3"].startMs
  → endMs   = timing.sentences["s5"].endMs
  → <Sequence from={msToFrames(startMs)} durationInFrames={msToFrames(endMs-startMs)}>
```

Renderer **chỉ** biết `script.json` và `timing.json`. Không import gì từ
`video/audio/`. Đây là ranh giới đã chốt ở phase 3.

### Phụ đề

- Một câu = một khối phụ đề, hiện trong đúng `[startMs, endMs]` của câu.
- **Highlight từng từ kiểu karaoke chỉ làm khi `words[]` có mặt.** edge-tts không
  cấp mốc cấp từ (đo ngày 2026-08-03), nên nhịp A là phụ đề tĩnh theo câu; nhịp B
  lấy mốc từ whisper rồi bật highlight. Viết `Subtitles.tsx` sao cho **tự xuống cấp
  êm**: có `words[]` thì karaoke, không có thì hiện cả câu. Không rẽ nhánh ở nơi khác.
- Băng phụ đề đặt `y 1150–1400`, tối đa 2 dòng. Câu dài hơn 2 dòng → quay lại phase 2
  tách câu, **không** thu nhỏ chữ.
- Nền chữ: khối mờ nhẹ để đọc được trên mọi hình phía sau.

### Trang review

`video/out/index.html` — tĩnh, sinh ra sau khi render, không cần server:
3 thẻ `<video>` xếp ngang, mỗi cái khung dọc rộng ~320px, kèm id clip và thời lượng.
Đủ để so nhịp giữa các clip trong một lần nhìn. Không làm hơn.

### Bài test co giãn (bắt buộc)

Bài test này là lý do chính phase tồn tại ở dạng có kiểm chứng, chứ không chỉ
"render ra là xong":

1. Render clip 01, ghi lại số frame và thời điểm phụ đề câu cuối xuất hiện.
2. Chép `timing.json`, nhân mọi mốc thời gian lên **1.35×** (giả lập giọng bác sĩ
   đọc chậm hơn TTS), ghi đè.
3. Render lại. Kỳ vọng: số frame tăng đúng 1.35×, phụ đề vẫn khớp mốc mới, không shot
   nào bị cắt cụt hay hở khung.

Nếu bài test này trượt, nhịp B sẽ phải viết lại renderer — **coi như phase chưa xong.**

## Related Code Files

- Create: `video/src/Clip.tsx` — composition chính
- Create: `video/src/Subtitles.tsx`
- Create: `video/src/lib/timing.ts` — `msToFrames`, tra mốc câu, `calculateMetadata`
- Create: `video/render.mjs` — render 1 hoặc tất cả clip
- Create: `video/make-review-page.mjs`
- Modify: `video/src/Root.tsx` — đăng ký composition `Clip`
- Modify: `video/package.json` — `render`, `render:all`, `review`
- Modify: `video/README.md` — quy trình đầy đủ từ script → MP4

## Implementation Steps

1. `lib/timing.ts` trước: hàm thuần, dễ kiểm, dùng lại nguyên vẹn ở nhịp B.
2. `Clip.tsx` với `calculateMetadata` đọc `timing.json`.
3. Xếp `<Sequence>` theo `shots[]`, tra bảng tên → component từ `shots/index.ts`.
4. `Subtitles.tsx` với highlight theo từ. Kiểm bằng cách render một đoạn ngắn và
   xem từng frame, đừng chỉ nghe.
5. Gắn `<Audio src={voice.mp3}>`.
6. Outro chung: tên bác sĩ + chuyên khoa + lời mời. **Chưa dùng ảnh chân dung** —
   đang chờ user trả lời câu hỏi mở #2 trong `plan.md`. Nếu chưa có trả lời thì làm
   bản không ảnh, đổi sau rẻ.
7. `render.mjs` + `make-review-page.mjs`.
8. Chạy **bài test co giãn**.
9. Render cả 3, xem lại một lượt, rồi gửi bác sĩ.

## Success Criteria

- [ ] `npm run render:all` sinh 3 MP4 1080×1920, h264, không lỗi
- [ ] Mỗi clip 27–32 giây; thời lượng khớp `timing.json`, không hard-code
- [ ] Phụ đề khớp giọng trong ±120ms, tối đa 2 dòng, nằm trong `y 1150–1400`
- [ ] Phụ đề tĩnh theo câu chạy đúng khi `words[]` vắng mặt (đường đi của nhịp A)
- [ ] Cắm thử `words[]` giả vào một câu → highlight bật lên, không cần sửa code khác
- [ ] **Bài test co giãn 1.35× đạt** — số frame và phụ đề đều theo đúng tỉ lệ
- [ ] `grep -r "audio/" video/src/` không ra kết quả
- [ ] Mở `video/out/index.html` phát được cả 3 clip
- [ ] `git status --short` sạch sau khi render
- [ ] `npm run build` ở root vẫn sạch
- [ ] Đã gửi bác sĩ xem và ghi lại phản hồi

## Risk Assessment

- **Phụ đề lệch âm thầm.** Nguy hiểm hơn lỗi to vì nó lọt tới mắt bác sĩ. Giảm bằng
  cách kiểm theo frame chứ không chỉ nghe, và bởi fail-loud đã cài ở phase 3.
- **Render chậm làm vòng lặp sửa đổi ì ạch.** Dùng Remotion Studio để xem trước thay
  vì render đầy đủ mỗi lần sửa. Chỉ render MP4 khi chốt.
- **Cám dỗ hard-code frame khi bài test co giãn trượt.** Đó là đúng cái sai mà cả
  plan này dựng ra để tránh. Trượt thì sửa kiến trúc, không sửa con số.
- **Bác sĩ yêu cầu đổi phong cách sau khi xem.** Đây là kết quả *mong đợi* của nhịp A,
  không phải thất bại. Vì vậy nhịp A cố tình dừng ở giọng TTS.
</content>
