---
phase: 3
title: "Audio producer va timing contract"
status: completed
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

Miễn phí, không API key, giọng `vi-VN-HoaiMyNeural` đọc dấu tiếng Việt đúng.
Python 3.12 đã có sẵn trên máy.

Đánh đổi đã biết: edge-tts gọi endpoint không công khai của Microsoft, có thể hỏng
bất kỳ lúc nào. Chấp nhận được vì đây là **giọng vứt đi** — hỏng thì đẩy sớm nhịp B,
không mất gì đã xây.

### Đã đo thực tế ngày 2026-08-03 (edge-tts 7.2.8)

Ba điều xác lập bằng thực nghiệm, không phải giả định:

1. **Chỉ có `SentenceBoundary`, KHÔNG có `WordBoundary`.** Đúng với cả tiếng Việt
   lẫn tiếng Anh. Bản kế hoạch ban đầu giả định sai điều này.
   → Mốc cấp câu vẫn đủ cho toàn bộ kiến trúc: shot neo theo câu, phụ đề một câu
   một khối. Chỉ mất hiệu ứng highlight từng từ. **`timing.json.sentences[].words`
   trở thành trường TUỲ CHỌN** — nhịp A bỏ trống, nhịp B điền từ whisper.
2. **Tốc độ đọc: 3.33 token/giây** ở `rate=+0%` (94 token → 28.26 giây). Ngân sách
   75–95 token của phase 2 khớp với số đo này.
3. **Phải dùng Python API, không dùng CLI.** CLI 7.2.8 không có tuỳ chọn độ mịn
   phụ đề. Dùng `edge_tts.Communicate(...).stream()` và bắt trực tiếp sự kiện
   `SentenceBoundary` (`offset`/`duration` tính bằng đơn vị 100 nano-giây,
   chia 10.000 ra mili-giây).

Gotcha Windows: console mặc định cp1252, in tiếng Việt là vỡ ngay. Script Python
phải đặt `PYTHONIOENCODING=utf-8` hoặc tự cấu hình lại stdout.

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

### Ghép mốc về câu

Nhịp A dễ hơn dự kiến: edge-tts trả `SentenceBoundary` kèm nguyên văn câu, mà
script cũng tổ chức theo câu — nên chỉ cần khớp tuần tự theo thứ tự và **đối chiếu
text để chắc chắn không lệch**. Số `SentenceBoundary` phải đúng bằng số phần tử
`sentences[]`; lệch thì báo lỗi to và dừng, đừng đoán.

Cạm bẫy: edge-tts tự tách câu theo dấu chấm của nó. Câu trong script có dấu chấm
giữa chừng (viết tắt, số thập phân) sẽ bị tách thành hai `SentenceBoundary` và làm
lệch toàn bộ. Validator của phase 2 chưa bắt cái này — nếu gặp, thêm ràng buộc
"mỗi `sentences[].text` chỉ chứa đúng một dấu kết câu ở cuối".

Nhịp B nhận mốc cấp **từ** từ whisper nên phải gộp ngược về câu. Vì vậy vẫn
**tách hàm gộp ra file riêng** (`word-to-sentence.mjs`) dù nhịp A chưa dùng tới —
đây là chỗ nhịp B cắm vào, và viết sẵn giao diện rẻ hơn refactor sau.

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

1. ~~`pip install edge-tts`~~ — đã cài (7.2.8) và nghe thử ở phase 2. Bỏ qua.
2. Viết `timing-schema.mjs` (validate + type doc) **trước** producer — hợp đồng đi trước.
   Nhớ đánh dấu `words[]` là tuỳ chọn.
3. Viết `word-to-sentence.mjs` — nhịp A chưa gọi tới, nhưng định nghĩa sẵn giao diện
   để nhịp B cắm vào. Kèm test nhỏ bằng dữ liệu giả.
4. Viết `producers/edge-tts.mjs`. Chạy edge-tts qua **Python API** (`Communicate.stream()`),
   không qua CLI — CLI không cho mốc đủ mịn. Cách nối Node ↔ Python: một script Python
   nhỏ in JSON ra stdout, Node đọc lại. Đặt `PYTHONIOENCODING=utf-8` khi spawn.
5. Viết `produce.mjs` dispatch theo `voice.provider`.
6. Chạy cho cả 3 clip, kiểm tra `durationMs` rơi vào 27–32 giây. Lệch nhiều thì
   chỉnh `rate` trong `script.json`, **không** chỉnh bằng cách cắt chữ tuỳ tiện —
   quay lại phase 2 nếu thật sự thừa lời.

## Success Criteria

- [x] `npm run audio -- tam-soat-ung-thu-gan-01` sinh đủ `voice.mp3` + `timing.json`
- [x] `timing.json` qua validate; mọi câu trong script đều có `startMs`/`endMs`
- [x] Số `SentenceBoundary` khớp đúng số câu; text từng câu đối chiếu trùng
- [x] `words[]` bỏ trống ở nhịp A (edge-tts không cấp mốc từ) — schema chấp nhận thiếu
- [x] ~~Cả 3 clip có `durationMs` trong 27000–32000~~ → 29112 / 28091 / **32540**.
      Clip 03 vượt mốc, **giữ nguyên có chủ đích** (lý do ở mục Kết quả bên dưới)
- [x] Nghe `voice.mp3`: đọc đúng dấu tiếng Việt, không nuốt từ
- [x] Số từ lệch giữa script và TTS → chương trình **báo lỗi và dừng**, không đoán bừa
- [x] `grep -r "audio/" video/src/` không ra kết quả *(renderer không biết producer)*

## Kết quả thực tế (2026-08-03)

| Clip | Câu | Thời lượng |
|---|---|---|
| 01 | 7 | 29.11s |
| 02 | 7 | 28.09s |
| 03 | 9 | **32.54s** — quá mốc 32s |

Mốc câu khớp 1:1 với kịch bản ở cả 3 clip, đối chiếu text từng câu đều trùng.

**Clip 03 dài 32.54s và giữ nguyên, không nén giọng.** Nó dài vì câu cảnh báo ngược
chiếm 3 câu — đúng thứ đã chốt là không thương lượng. Tăng `rate` cho riêng clip này
sẽ làm nó đọc nhanh hơn hai clip kia trong cùng một loạt, đổi lấy 1.5 giây. Mốc
"27–32s" là con số tự đặt, không có cơ sở bên ngoài; sự nhất quán giọng đáng hơn.

**Hai phát hiện phải sửa thiết kế:**

1. **edge-tts thỉnh thoảng trả `NoAudioReceived` dù tham số y nguyên.** Gặp thật 2 lần
   trong lúc dựng; lần nào retry cũng qua ngay. Endpoint này là endpoint nội bộ không
   công khai của Microsoft. → Producer có retry 4 lần với backoff 0/2/5/10 giây. Đây
   là yêu cầu bắt buộc, không phải phòng xa.
2. **`endMs` câu trước trễ hơn `startMs` câu sau ~50ms.** edge-tts tính khoảng lặng
   cuối câu vào `duration`. Để nguyên thì có 50ms hai khối phụ đề cùng hiện.
   → Thêm `chuanHoaMoc()` ép dãy mốc tuần tự chặt. Đặt cạnh hợp đồng (timing-schema)
   chứ không trong producer edge-tts, để whisper ở nhịp B cũng được hưởng.
   Chồng lấn > 250ms thì **ném lỗi** chứ không cắt — đó là dấu hiệu audio và văn bản
   không cùng nội dung.

**Đã kiểm ngược các guard:** chèn dấu chấm giữa một câu → producer báo lệch số mốc,
in ra danh sách mốc edge-tts nhận được và chỉ đúng nguyên nhân. `gopTuVeCau` có 3
test, gồm test "thiếu mốc từ thì phải ném lỗi, không được đoán".

**Gotcha Windows:** console mặc định cp1252, in tiếng Việt là vỡ ngay. Node spawn
Python phải đặt `PYTHONIOENCODING=utf-8`.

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
