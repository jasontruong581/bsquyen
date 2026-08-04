---
phase: 1
title: "Giong Zalo TTS"
status: pending
priority: P1
effort: "3h"
dependencies: []
---

# Phase 1: Giọng Zalo TTS

## Overview

Thay edge-tts bằng Zalo TTS giọng miền Nam. Sửa được hai trong ba góp ý cùng lúc:
giọng bớt đều, và clip về đúng nhịp ~24 giây.

Đây là **bài kiểm tra thật cho kiến trúc plan trước**: nếu ranh giới producer ↔ renderer
đã đúng thì phase này chỉ thêm một file trong `audio/producers/` và không sửa dòng nào
trong `src/`.

## Requirements

- Functional: `npm run audio` sinh `voice.mp3` + `timing.json` bằng Zalo, đúng schema cũ.
- Non-functional: **không sửa file nào trong `video/src/`**. Nếu phải sửa, ranh giới
  kiến trúc đã sai và cần ghi lại vì sao.

## Architecture

### Đã đo thực tế (2026-08-04)

| Giọng | Speed | Thời lượng | token/giây |
|---|---|---|---|
| South women 1 (`speaker_id=1`) | **1.0** | **24.23s** | 3.84 |
| South women 1 | 1.2 | 19.22s | 4.84 |
| South women 2 (`speaker_id=6`) | 1.2 | 21.08s | 4.41 |
| *edge-tts HoaiMy* | *+0%* | *29.11s* | *3.33* |

Chọn **speaker_id=1, speed 1.0**. Lý do: user muốn nhanh hơn 1.2–1.3× so với bản đã
nghe, mà Zalo ở speed 1.0 **đã nhanh hơn edge-tts 1.20×** — đúng mức mong muốn, không
cần ép speed. Đẩy lên 1.2 là 1.51× so với bản cũ, quá nhanh cho nội dung ung bướu.

Ghi chú: South women 2 trả file 82KB/21s (~31kbps) trong khi w1 là 376KB/19s (~156kbps).
Nếu đổi sang w2 thì phải kiểm chất lượng audio khi ghép.

### API

```
POST https://api.zalo.ai/v1/tts/synthesize
header: apikey
body (form-urlencoded): input, speaker_id, speed [0.8–1.2], encode_type (1=mp3)
→ { error_code: 0, data: { url } }   ← tải audio từ url này
```

Giới hạn 2000 ký tự/request (`error_code` 155). Câu dài nhất của mình ~80 ký tự nên
không vướng.

### Vì sao sinh TỪNG CÂU chứ không cả clip một lần

Zalo **không trả mốc thời gian** — khác edge-tts vốn có `SentenceBoundary`. Nên:

1. Một request cho **mỗi câu** → mỗi câu một file mp3
2. `ffprobe` đo chính xác từng file *(dùng ffmpeg bundled của Remotion:
   `npx remotion ffprobe` — đã xác nhận có sẵn, phiên bản n7.1)*
3. Chèn khoảng lặng có chủ đích giữa các câu
4. `concat` thành một `voice.mp3` duy nhất *(filter `concat` có trong bundled ffmpeg)*
5. Xuất `timing.json` với mốc chính xác tuyệt đối

Cách này **tốt hơn** đường edge-tts cũ ở hai điểm: mốc chính xác thay vì phải đối chiếu
text, và **điều khiển được khoảng lặng từng câu** — đúng đòn bẩy chống giọng đều.

Đánh đổi: mỗi câu đọc rời nên ngữ điệu hơi rời hơn đọc liền mạch. Với format punchy
theo nhịp thì đây lại là thứ muốn có.

### `pauseAfterMs` thành thật

Trường này đã phác trong plan trước nhưng chưa dùng. Giờ nó có tác dụng: thêm vào
`sentences[]` của `script.json`, producer chèn khoảng lặng đúng số ms sau câu đó.
Dùng để tạo nhịp — dừng sau câu hook, dừng trước câu chốt.

## Related Code Files

- Create: `video/audio/producers/zalo.mjs`
- Create: `video/audio/noi-audio.mjs` — chèn khoảng lặng + concat bằng bundled ffmpeg
- Modify: `video/audio/produce.mjs` — thêm `"zalo"` vào bảng PRODUCERS
- Modify: `video/scripts/*.json` — `voice.provider` → `"zalo"`, thêm `pauseAfterMs`
- Modify: `video/scripts/schema.md` + `validate.mjs` — thêm provider `zalo`, `pauseAfterMs`
- Modify: `video/README.md` — cách đặt `ZALO_TTS_KEY`
- Create: `video/.env.example` — mẫu, **không chứa key thật**
- Không sửa: bất cứ thứ gì trong `video/src/`

## Implementation Steps

1. Đọc key từ `process.env.ZALO_TTS_KEY`. Node 24 hỗ trợ `--env-file` sẵn, dùng
   `.env.local` (đã gitignore). **Không hard-code, không commit key.**
2. Viết `zalo.mjs`: một request/câu, retry với backoff giống producer edge-tts.
3. Viết `noi-audio.mjs`: chèn `apad`/`adelay` theo `pauseAfterMs`, rồi `concat`.
   Gọi ffmpeg qua `npx remotion ffmpeg` — nhớ `shell: true` trên Windows.
4. Đăng ký `"zalo"` trong `produce.mjs`. Giữ nguyên `chuanHoaMoc()` và `kiemTiming()`.
5. Đổi `voice` trong 3 kịch bản, thêm `pauseAfterMs` ở chỗ cần nhịp thở.
6. Chạy `npm run audio` rồi `npm run render`, nghe lại.
7. **Kiểm chứng ranh giới**: `git diff --name-only` không được có file nào trong `src/`.

## Success Criteria

- [ ] `npm run audio` sinh đủ 3 clip bằng Zalo, `timing.json` qua `kiemTiming()`
- [ ] Clip 01 dài 23–26 giây
- [ ] Mốc câu chính xác — đo bằng ffprobe từng file, không phải suy diễn
- [ ] `pauseAfterMs` có tác dụng nghe được
- [ ] **`git diff --name-only` không có file nào trong `video/src/`** — bằng chứng
      ranh giới producer/renderer đúng
- [ ] `git status` không có key, không có `.env`
- [ ] Nghe lại: giọng miền Nam, đọc đúng dấu, không nuốt từ

## Risk Assessment

- **Free tier giới hạn request/ngày.** Mỗi clip ~9 request, 3 clip = 27. Thử nghiệm
  đã chạy 3 request không vướng. Nếu bị chặn: gộp cả clip thành 1 request rồi dùng
  whisper căn mốc — nhưng whisper là việc của nhịp giọng-bác-sĩ, đừng kéo vào đây.
- **Nối audio bằng bundled ffmpeg chưa thử.** Filter `concat`, `apad`, `adelay` đều
  có trong danh sách enabled, nhưng phải chạy thật mới chắc. Nếu hỏng, phương án lùi
  là để mỗi câu một `<Audio>` riêng trong Remotion — không cần nối file.
- **Key lộ trong transcript.** Thu hồi sau khi thử xong. Ghi rõ trong `README.md`.
