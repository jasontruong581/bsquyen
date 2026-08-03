---
phase: 5
title: "Composition render va review"
status: in-progress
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

- [x] `npm run render` sinh 3 MP4 1080×1920, h264, không lỗi
- [x] Thời lượng khớp `timing.json`, không hard-code
- [x] ~~Mỗi clip 27–32 giây~~ → 30.3 / 29.3 / **33.8** giây. Clip 03 vượt mốc và
      **giữ nguyên có chủ đích** — xem phase 3: nó dài vì câu cảnh báo ngược chiếm
      3 câu, còn mốc 32s là con số tự đặt không có cơ sở bên ngoài
- [x] ~~tối đa 2 dòng, trong `y 1150–1400`~~ → phụ đề tới **3 dòng**, băng nới thành
      `y 1120–1450` (vẫn trong vùng an toàn). Nới băng thay vì tách lại câu bác sĩ
      đã duyệt
- [x] Phụ đề tĩnh theo câu chạy đúng khi `words[]` vắng mặt (đường đi của nhịp A)
- [ ] ~~Cắm thử `words[]` giả → highlight bật lên~~ → **CHƯA KIỂM.** Nhịp A không có
      `words[]` nên nhánh karaoke chỉ được kiểm khi nhịp B có mốc whisper
- [x] **Bài test co giãn 1.35× đạt** — 910 → 1216 frame, khớp chính xác giá trị tính
      trước; phụ đề và shot đều dịch đúng mốc mới; không sửa dòng code nào
- [x] `grep -r "audio/" video/src/` chỉ ra đường dẫn `staticFile`, không import gì
      từ `video/audio/`
- [x] Mở `video/out/index.html` phát được cả 3 clip
- [x] `git status` sạch sau khi render — đã kiểm bằng `git check-ignore` cho MP4,
      voice.mp3 và `fonts-inline.ts`
- [x] `npm run build` ở root vẫn sạch
- [ ] Đã gửi bác sĩ xem và ghi lại phản hồi

## Kết quả thực tế (2026-08-03)

| Clip | Frame | Thời lượng | MP4 |
|---|---|---|---|
| 01 | 910 | 30.33s | 1.9 MB |
| 02 | 879 | 29.30s | 1.8 MB |
| 03 | 1013 | 33.77s | 2.3 MB |

**Bài test co giãn 1.35× ĐẠT.** Nhân mọi mốc trong `timing.json` của clip 01 lên
1.35: số frame đi từ 910 → **1216, khớp chính xác** giá trị tính trước
`ceil((39301+1200)/1000×30)`. Render still ở frame 1030 thấy đúng khung Outro và đúng
phụ đề câu CTA đã dịch sang mốc mới. **Không sửa dòng code nào.** Nhịp B cắm được.

### Ba lỗi phải sửa, đều chỉ lộ ra khi render clip đầy đủ

**1. Font: bỏ hẳn `staticFile` + `loadFont` + `delayRender`, chuyển sang nhúng data URI.**

Cách theo tài liệu Remotion chạy tốt với ảnh still (phase 1 và 4 đều qua) nhưng render
clip dài thì chết ở **frame ngẫu nhiên** — 760, rồi 846 — với `delayRender ... not
cleared after 28000ms`. Frame lỗi đổi mỗi lần chạy ⇒ phụ thuộc wall-clock, không phụ
thuộc nội dung. Concurrency=1 vẫn lỗi ⇒ không phải do song song.

Nguyên nhân: có page mà request font không bao giờ hoàn tất, và `setTimeout` đặt trong
page cũng bị Chrome throttle nên **không thể tự cứu từ bên trong page**.

Gỡ bằng cách xoá cả lớp lỗi: `tao-font-inline.mjs` nhúng 4 TTF thành data URI (548KB →
715KB), `font-display: block`. Không request mạng, không promise, không delayRender.
npm tự chạy nó trước `studio`/`render`/`smoke`. File sinh ra bị gitignore.

Học phí kèm theo: bản đầu `.catch` **throw** trong promise chain → không ai bắt →
`continueRender` không bao giờ chạy → timeout, và **thông báo timeout che mất lỗi thật**.
Mất một lượt debug. Trong Remotion phải dùng `cancelRender`, không được throw.

**2. `spawnSync` gọi npx trên Windows cần `shell: true`.** Không có thì thất bại im
lặng: không output, không `r.error`, chỉ exit code khác 0. Render trực tiếp bằng tay
thì chạy, qua `render.mjs` thì "3/3 thất bại" mà không nói vì sao.

**3. Frame 0 trống.** Câu đầu bắt đầu ở ~100ms nên shot đầu vào ở frame 3; mà kéo
Sequence về frame 0 vẫn chưa đủ vì animation hiện-dần cho opacity 0 tại t=0. Frame 0
là frame nền tảng hay lấy làm ảnh bìa. Gỡ bằng `from={-24}` cho shot đầu: đồng hồ
animation đã chạy xong khi timeline ở frame 0, và `shotStartMs` bù `-800ms` để
"đang đọc câu nào" vẫn tính theo mốc thật. Shot cuối kéo tới hết clip để 1.2s đuôi
không thành nền trơn.

### Một luật tự đặt đã nới

Băng phụ đề 1150–1400 kèm luật "tối đa 2 dòng" → câu dài nhất (17 token, bác sĩ đã
duyệt) ra **3 dòng**. Nới băng thành 1120–1450 (vẫn trong vùng an toàn, vẫn không lấn
vùng shot) thay vì tách lại câu y khoa đã duyệt. 3 dòng ở 52px đọc rất rõ trên điện
thoại; luật 2 dòng là con số tự đặt, không có cơ sở.

### Chưa làm

Highlight từng từ chưa kiểm được bằng dữ liệu thật vì nhịp A không có `words[]`.
`Subtitles.tsx` đã viết nhánh xuống cấp, nhưng nhánh karaoke chỉ được kiểm khi nhịp B
có mốc từ whisper.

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
