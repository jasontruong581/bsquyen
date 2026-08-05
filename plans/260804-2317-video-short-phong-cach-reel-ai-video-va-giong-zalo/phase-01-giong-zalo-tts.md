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

- [x] `npm run audio` sinh đủ 3 clip bằng Zalo, `timing.json` qua `kiemTiming()`
- [x] Clip 01 dài 23–26 giây → **25.33s** (audio 24.13s + 1.2s đuôi)
- [x] Mốc câu chính xác — kiểm chứng chéo bằng hai phương pháp, lệch ≤10ms
- [x] ~~`pauseAfterMs` có tác dụng nghe được~~ → **chỉ đúng ở chế độ `moiCauRieng`.**
      Chế độ mặc định (1 request) để TTS tự ngắt nhịp, và nhịp đó tự nhiên hơn
- [x] **`git status` không có file nào trong `video/src/`** — ranh giới producer/renderer
      đứng vững qua **ba** lần đổi nguồn giọng (edge-tts → Zalo → FPT → Zalo)
- [x] `git status` không có key, không có `.env`
- [ ] Nghe lại: giọng miền Nam, đọc đúng dấu, không nuốt từ ← **chờ user nghe**

## Kết quả thực tế (2026-08-04) — CHƯA XONG, chặn bởi quota

### Đã xác minh

**Ranh giới kiến trúc đúng.** Thêm producer Zalo **không sửa dòng nào trong `video/src/`**.
Đây là điều plan trước đặt ra để chứng minh và nó đã chứng minh được.

**`concat` + `apad` + toán timing chính xác tuyệt đối.** Đo bằng 6 câu đã sinh:

| Câu | Đọc | Nghỉ sau |
|---|---|---|
| s1 | 2.60s | 400ms |
| s2 | 2.26s | 120ms |
| s3 | 4.15s | 200ms |
| s4 | 4.63s | 120ms |
| s5 | 3.38s | 250ms |
| s6 | 3.78s | — |

Tổng đọc 20.81s + nghỉ 1.09s = **21.90s, đúng bằng thời lượng file nối**. Ước clip đủ
7 câu ≈ **24.8s** — trùng khoảng mục tiêu và trùng nhịp reel tham chiếu (24.4s).

**Cache theo văn bản hoạt động.** Chạy lại sau khi bị chặn giữa chừng thì 6 câu dùng lại,
không gọi API lần nào. Khoá cache là *văn bản* chứ không phải id câu — sửa chữ thì buộc
sinh lại, nếu không phụ đề sẽ lệch giọng âm thầm.

### Chặn: quota Zalo cạn

`error_code=429 API rate limit exceeded`. Không phải rate limit cửa sổ ngắn — chờ
15/30/60 giây vẫn bị. Đã tiêu khoảng 20 request khi thử nghiệm (mỗi lần thử standalone
đọc cả đoạn 93 token), nên hết hạn mức trong ngày.

Còn **1 câu (s7)** chưa sinh được. Chạy lại khi quota reset là xong, cache lo phần còn lại.

### FPT.AI: đường cụt — dịch vụ cá nhân đã ngừng

User phát hiện, mình kiểm sai. Mình đọc trang **báo giá** của FPT nhưng không kiểm trang
**thông báo**, nên bỏ lỡ hẳn việc dịch vụ đã bị dừng:

| Mốc | Nội dung |
|---|---|
| 06/07/2026 | Ngừng nhận đăng ký mới — **đã qua** trước khi mình đề xuất |
| 29/08/2026 | Gói cá nhân đang có ngừng hoạt động |

Nguồn: <https://fpt.ai/vi/tin-tuc/thong-bao-quan-trong-ve-viec-ngung-cung-cap-dich-vu-ca-nhan-tren-fpt-ai-console/>

Bị dừng gồm Text-to-Speech, Speech-to-Text và các API nhận dạng, **cho tài khoản cá nhân**.
Nên con số "100.000 ký tự/tháng ≈ 240 clip" là vô nghĩa — không có đường lấy khoá.

**Bài học cho lần sau: kiểm trang thông báo/tin tức của nhà cung cấp, không chỉ trang
báo giá.** Trang báo giá vẫn còn nguyên và trông như đang hoạt động.

`producers/fpt.mjs` giữ lại trong repo — nếu sau này dùng FPT AI Marketplace (đường di
trú họ chỉ) thì phần lớn code dùng lại được.

### Kết cục: quay về Zalo, và vấn đề tự giải quyết

Lý do duy nhất rời Zalo là 7–9 request/clip. `tach-cau.mjs` hạ xuống **1 request/clip**,
nên hạn mức ~20 request dư sức cho nhịp 6–10 clip/tháng.

Hai điểm cộng ngoài dự kiến:

- Số **24.23s** đo hôm 04/08 vốn đã đo bằng đúng cách này (một request cả đoạn), nên
  tốc độ không phải đo lại.
- **Đọc liền cả clip cho ngữ điệu tự nhiên hơn đọc từng câu rời.** Với đúng vấn đề
  "giọng đều" mà user nêu thì đây là điểm cộng, không phải đánh đổi.

Đường từng-câu vẫn giữ, bật bằng `voice.moiCauRieng: true` — dùng khi cần điều khiển
`pauseAfterMs`, đổi lại tốn 7–9 request.

### Chạy trọn (2026-08-05)

| Clip | Audio | Frame | Video |
|---|---|---|---|
| 01 | 24.13s | 760 | 25.33s |
| 02 | 22.35s | 707 | 23.57s |
| 03 | 24.88s | 783 | 26.10s |

*(Bản cũ giọng edge-tts: 30.3 / 29.3 / 33.8 giây.)*

**Kiểm chứng độc lập rất chắc.** Độ dài từng câu do `tachCau` suy ra từ khoảng lặng
khớp với độ dài **đo trực tiếp** hôm 04/08 khi sinh từng câu riêng:

| | s1 | s2 | s3 | s4 | s5 | s6 |
|---|---|---|---|---|---|---|
| Đo trực tiếp | 2.60 | 2.26 | 4.15 | 4.63 | 3.38 | 3.78 |
| Dò khoảng lặng | 2.59 | 2.27 | 4.15 | 4.63 | 3.38 | 3.78 |

Lệch tối đa **10ms**, bằng hai phương pháp hoàn toàn khác nhau. Chắc hơn hẳn bài test
59–208ms hôm trước (bài đó so với một file do chính mình nối).

### Ghi chú cũ về việc đổi provider (giữ lại để truy vết)

Free tier FPT là **100.000 ký tự/tháng**; một clip 383–426 ký tự → ~240 clip/tháng.
So với Zalo cạn sau ~20 request thì chênh lệch quá lớn để bỏ qua.

Đã viết `producers/fpt.mjs` theo hướng **một request cho cả clip**. Còn chờ khoá API
(`FPT_TTS_KEY`) để đo tốc độ đọc và chốt `speed` — thang FPT là −3…+3, chưa đo thì
chưa chốt được, giống như đã làm với edge-tts và Zalo.

`voice.name` tạm để `linhsan`; danh sách giọng của FPT không có trong doc tra được từ
web, phải xác nhận trong console. Đổi giọng là sửa một chữ trong `script.json`.

### Đã hiện thực: `tach-cau.mjs` — mốc câu từ khoảng lặng

Giải pháp cho vấn đề quota, và **kiểm chứng được mà không cần API nào**.

Cách kiểm: nối 6 câu Zalo đã sinh thành một file (biết mốc thật chính xác vì đo từng
file), rồi chạy `tachCau()` trên file nối và so từng mốc.

| | Lệch lớn nhất | Ghi chú |
|---|---|---|
| Dùng **mép** khoảng lặng | 224ms | Lệch **hệ thống**: mọi mốc đầu trễ ~210ms, mọi mốc cuối sớm ~210ms |
| Dùng **điểm giữa** khoảng lặng | **208ms** | Phần lớn còn 59–130ms, và hướng lệch đảo thành *sớm hơn* |

Lệch hệ thống là vì `silencedetect` đánh dấu vùng dưới ngưỡng, còn ranh giới thật nằm
bên trong vùng đó (đuôi tiếng tắt dần dưới −35dB). Điểm giữa bù được, **và** bỏ được
khoảng chết giữa hai câu nên phụ đề hiện liên tục.

Module này **độc lập nhà cung cấp** — dùng cho FPT, cho Zalo, và cho **giọng thật của
bác sĩ** khi bác sĩ đọc liền một take. Nó thay luôn phần lớn công việc của whisper.

Có hai chốt an toàn: không tìm đủ N−1 chỗ ngắt thì **ném lỗi**, và độ dài từng câu phải
tỉ lệ thô với số ký tự (lệch quá 0.45×–2.2× thì ném lỗi) — chặn trường hợp chọn sai
chỗ ngắt mà vẫn ra kết quả trông có vẻ hợp lý.

### Ghi chú cũ: dùng ít quota hơn 7 lần

Sinh **từng câu** ngốn 7–9 request/clip. Free tier không chịu nổi nhịp đó khi làm nhiều clip.

Cách tốt hơn, dùng đúng công cụ đã có sẵn: **một request cho cả clip**, rồi tìm mốc câu
bằng filter `silencedetect` của ffmpeg bundled (đã xác nhận có trong danh sách enabled).
Zalo tự chèn khoảng lặng ở cuối câu, và ta **biết trước số câu** — nên chỉ cần lấy N−1
khoảng lặng dài nhất là ra mốc.

Đổi lại: mất khả năng điều khiển `pauseAfterMs` (khoảng lặng do TTS quyết). Nếu vẫn muốn
nhịp riêng thì cắt file theo mốc rồi nối lại với `apad` — vẫn chỉ 1 request.

Chưa hiện thực vì không còn quota để kiểm. Ghi lại ở đây để làm tiếp.

## Risk Assessment

- ~~**Free tier giới hạn request/ngày.**~~ → **ĐÃ XẢY RA.** Nặng hơn dự tính: hết quota
  sau ~20 request. Cách sửa đã ghi ở mục Kết quả — 1 request/clip + `silencedetect`.
  Ước lượng "3 request không vướng" trong bản kế hoạch đầu là quá lạc quan.
- ~~**Nối audio bằng bundled ffmpeg chưa thử.**~~ → đã thử, chạy đúng, timing khớp
  chính xác tới mili-giây.
- **Key lộ trong transcript.** Thu hồi sau khi thử xong. Ghi rõ trong `README.md`.
