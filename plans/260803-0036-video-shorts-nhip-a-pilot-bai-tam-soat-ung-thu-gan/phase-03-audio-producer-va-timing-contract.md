---
phase: 3
title: "Audio producer va timing contract"
status: pending
priority: P1
effort: "4h"
dependencies: [2]
---

# Phase 3: Audio producer và timing contract

## Overview

Sinh giọng nháp bằng edge-tts và xuất `timing.json` theo hợp đồng đã chốt ở `plan.md`.

Phase này là **điểm cắm của nhịp B**. Giá trị của nó không nằm ở giọng TTS — giọng
đó sẽ bị vứt — mà ở chỗ định nghĩa được ranh giới sạch giữa "cái gì sinh ra audio"
và "cái gì vẽ hình". Làm sai ở đây thì nhịp B phải viết lại renderer.

## Requirements

- Functional: `node video/audio/produce.mjs <clip-id>` sinh
  `public/audio/<clip-id>/voice.mp3` và `public/audio/<clip-id>/timing.json` đúng schema.

> **Đường dẫn này do phase 1 chốt, không tuỳ chọn.** `<Audio>` của Remotion nạp file
> qua `staticFile()`, mà `staticFile()` chỉ phân giải từ `video/public/`. Ghi ra
> `video/out/` thì renderer không đọc được. `video/out/` chỉ chứa MP4 thành phẩm.
> Cả hai đường dẫn đã nằm trong `.gitignore`.
- Non-functional: renderer không được import bất cứ thứ gì từ `video/audio/`.
  Ranh giới duy nhất là file `timing.json` trên đĩa.

## Architecture

### Vì sao edge-tts

Nó xuất **word boundary** kèm audio (`--write-subtitles`), nên nhịp A có timing
cấp từ mà chưa cần whisper. Miễn phí, không API key. Python 3.12 đã có sẵn trên máy.

Đánh đổi đã biết: edge-tts gọi endpoint không công khai của Microsoft, có thể hỏng
bất kỳ lúc nào. Chấp nhận được vì đây là **giọng vứt đi** — hỏng thì đẩy sớm nhịp B,
không mất gì đã xây.

### Giao diện producer

```
video/audio/
  produce.mjs        ← CLI: đọc script.json → voice.mp3 + timing.json
  producers/
    edge-tts.mjs     ← nhịp A
    (voice-align.mjs) ← nhịp B, KHÔNG làm ở đây
  timing-schema.mjs  ← validate timing.json, dùng chung cả hai nhịp
```

`produce.mjs` chọn producer theo `script.voice.provider`. Thêm nhịp B = thêm một
file trong `producers/` + một nhánh switch. Không đụng gì khác.

### Ghép word boundary về câu

edge-tts trả mốc theo **từ**, script tổ chức theo **câu**. Cần map lại:

1. Nối `sentences[].text` thành một chuỗi, nhớ khoảng offset ký tự của từng câu.
2. Đi tuần tự danh sách word boundary, khớp greedy vào chuỗi đó theo thứ tự
   (chuẩn hoá: bỏ dấu câu, so sánh không phân biệt hoa thường).
3. `sentence.startMs` = mốc bắt đầu của từ đầu tiên thuộc câu;
   `sentence.endMs` = mốc kết thúc của từ cuối cùng.

Khớp greedy theo thứ tự là đủ vì **văn bản đầu vào và văn bản TTS là một** — đây
không phải bài toán nhận dạng. Nếu số từ lệch, báo lỗi to và dừng; đừng đoán.

Nhịp B dùng đúng thuật toán map này, chỉ khác nguồn word boundary (whisper thay vì
edge-tts). Vì vậy **tách hàm map ra file riêng dùng chung**, đừng nhét vào
`edge-tts.mjs`.

### Chèn khoảng lặng

TTS đọc liền mạch, video cần nhịp thở giữa các ý. Thêm `pauseAfterMs` tuỳ chọn trên
`sentences[]`; producer chèn khoảng lặng bằng thẻ break của SSML hoặc bằng cách
cộng thêm vào `endMs` và dời các câu sau. Chọn cách nào cũng được, nhưng phải ghi
rõ trong `timing-schema.mjs` để nhịp B xử lý nhất quán.

## Related Code Files

- Create: `video/audio/produce.mjs`
- Create: `video/audio/producers/edge-tts.mjs`
- Create: `video/audio/word-to-sentence.mjs` — hàm map dùng chung hai nhịp
- Create: `video/audio/timing-schema.mjs`
- Modify: `video/README.md` — thêm bước cài `pip install edge-tts` và cách chạy
- Modify: `video/package.json` — script `npm run audio -- <clip-id>`

## Implementation Steps

1. `pip install edge-tts`, thử tay một câu tiếng Việt với `vi-VN-HoaiMyNeural`,
   nghe thử để xác nhận chất giọng và dấu đọc đúng.
2. Viết `timing-schema.mjs` (validate + type doc) **trước** producer — hợp đồng đi trước.
3. Viết `word-to-sentence.mjs` với thuật toán khớp greedy ở trên. Đây là chỗ dễ sai
   nhất trong phase; viết test nhỏ bằng dữ liệu giả trước khi cắm edge-tts vào.
4. Viết `producers/edge-tts.mjs`: gọi CLI edge-tts với `--write-media` và
   `--write-subtitles`, parse output, gọi hàm map.
5. Viết `produce.mjs` dispatch theo `voice.provider`.
6. Chạy cho cả 3 clip, kiểm tra `durationMs` rơi vào 27–32 giây. Lệch nhiều thì
   chỉnh `rate` trong `script.json`, **không** chỉnh bằng cách cắt chữ tuỳ tiện —
   quay lại phase 2 nếu thật sự thừa lời.

## Success Criteria

- [ ] `npm run audio -- tam-soat-ung-thu-gan-01` sinh đủ `voice.mp3` + `timing.json`
- [ ] `timing.json` qua validate; mọi câu trong script đều có `startMs`/`endMs`
- [ ] `words[]` có mốc cho từng từ, thứ tự tăng dần, không chồng lấn
- [ ] Cả 3 clip có `durationMs` trong khoảng 27000–32000
- [ ] Nghe `voice.mp3`: đọc đúng dấu tiếng Việt, không nuốt từ
- [ ] Số từ lệch giữa script và TTS → chương trình **báo lỗi và dừng**, không đoán bừa
- [ ] `grep -r "audio/" video/src/` không ra kết quả *(renderer không biết producer)*

## Risk Assessment

- **edge-tts hỏng endpoint.** Mức trung bình. Đã chấp nhận ở trên; fallback là viết
  tay `timing.json` cho 3 clip (khả thi ở quy mô này) hoặc kéo nhịp B lên sớm.
- **Map từ→câu lệch khi TTS tách từ khác cách mình tách.** Đây là rủi ro kỹ thuật
  thật, đặc biệt với tiếng Việt (từ ghép, số, chữ viết tắt). Giảm bằng: chuẩn hoá
  mạnh tay trước khi so, và fail-loud thay vì fail-silent. Phụ đề lệch âm thầm là
  lỗi tệ nhất có thể ra tới mắt bác sĩ.
- **Cám dỗ nhét logic hình vào producer** (ví dụ tính luôn frame). Đừng.
  Producer chỉ biết mili-giây; đổi frame là việc của renderer.
</content>
