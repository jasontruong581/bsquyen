---
title: "Video shorts nhip A - pilot bai tam soat ung thu gan"
description: "Dựng video/ trong repo bsquyen: Remotion sinh 3 short 30s dọc từ bài tam-soat-ung-thu-gan, phụ đề tiếng Việt burn-in, giọng TTS nháp, kiến trúc để giọng thật cắm vào sau."
status: in-progress
priority: P1
effort: "2-3d"
tags: [video, remotion, marketing]
created: 2026-08-03
---

# Video shorts nhip A - pilot bai tam soat ung thu gan

## Overview

Dựng workspace `video/` trong repo hiện tại để sinh video short dọc 1080×1920 từ
bài Kiến thức, và chứng minh pipeline end-to-end bằng **3 clip cho bài
`kien-thuc/tam-soat-ung-thu-gan.md`**.

Nhịp A dùng **giọng TTS nháp** (edge-tts). Mục tiêu thật của nhịp A không phải là
video đăng được, mà là **chốt phong cách hình + nhịp** với bác sĩ trước khi bỏ công
thu giọng thật. Nhịp B (giọng thật + căn chữ bằng whisper) là plan riêng, nhưng
kiến trúc ở đây phải để nó cắm vào mà không viết lại renderer.

Bối cảnh và các lựa chọn đã loại (Veo/AI video, repo riêng, tự đăng bằng API) nằm
ở phần brainstorm của phiên làm việc; plan này chỉ ghi kết quả đã chốt.

## Quyết định kiến trúc (đã chốt)

| # | Quyết định | Lý do |
|---|---|---|
| 1 | Cùng repo, thư mục `video/` | Kịch bản nằm cạnh bài viết gốc; tái dùng palette/font sẵn có |
| 2 | `video/package.json` **độc lập**, không phải npm workspace | Vercel chạy `npm install` ở root — workspace sẽ kéo Remotion + Chromium vào mọi lần deploy |
| 3 | MP4/audio **không commit** | ~300MB/năm. Git chỉ giữ thứ tái tạo được: JSON kịch bản, SVG, code |
| 4 | Shot neo theo **id câu**, không theo frame | Giọng thật dài ngắn khác TTS; neo frame là viết lại toàn bộ ở nhịp B |
| 5 | `timing.json` là **hợp đồng** giữa audio và hình | Renderer không biết audio từ TTS hay từ bác sĩ. Đây là điểm cắm của nhịp B |
| 6 | Remotion (không phải ffmpeg thủ công) | ffmpeg chưa cài trên máy; Remotion bundle sẵn. Phụ đề tiếng Việt chuẩn, diff được |

## Đã cắt khỏi phạm vi (YAGNI)

- **Xuất caption/hashtag theo nền tảng** — chưa có tài khoản FB/TikTok, chưa biết
  định dạng cần. Làm khi lập tài khoản.
- **Thư viện giải phẫu đa cơ quan** (phổi, vú, dạ dày…) — chỉ dựng đúng hình bài gan
  cần, cấu trúc để thêm sau. Dựng trước cho 6 cơ quan là đoán mò.
- **n8n / tự động đăng** — plan riêng, sau demo.
- **Nhịp B (giọng thật)** — plan riêng. Ở đây chỉ đảm bảo *không chặn* nó.

## Goals

| # | Goal | Priority |
|---|------|----------|
| 1 | 3 file MP4 1080×1920 render được bằng một lệnh, xem trên máy | P1 |
| 2 | Kiến trúc để nhịp B chỉ cần thêm 1 producer, không sửa renderer | P1 |
| 3 | Không ảnh hưởng gì tới build site và deploy Vercel hiện tại | P1 |
| 4 | Nội dung 3 clip qua được checklist YMYL của `bai-kien-thuc` | P1 |
| 5 | Trang review local xem 3 clip cạnh nhau trong khung dọc | P3 |

## Phases

| # | Phase | Status |
|---|-------|--------|
| 1 | [Phase 1: Scaffold video workspace](./phase-01-scaffold-video-workspace.md) | Completed |
| 2 | [Phase 2: Kich ban 3 clip](./phase-02-kich-ban-3-clip.md) | Completed |
| 3 | [Phase 3: Audio producer va timing contract](./phase-03-audio-producer-va-timing-contract.md) | Completed |
| 4 | [Phase 4: Bo hinh giai phau 9x16](./phase-04-bo-hinh-giai-phau-9x16.md) | Completed |
| 5 | [Phase 5: Composition render va review](./phase-05-composition-render-va-review.md) | In progress |

Phụ thuộc: 1 → 2 → 3, 2 → 4, (3 + 4) → 5.

## Hợp đồng dữ liệu

Hai file này là xương sống của cả nhịp A và nhịp B. Mọi phase đều tham chiếu về đây.

**`video/scripts/<clip-id>.json`** — commit, người viết:

```jsonc
{
  "id": "tam-soat-ung-thu-gan-01",
  "source": "kien-thuc/tam-soat-ung-thu-gan.md",
  "archetype": "ai-can-tam-soat",
  "title": "Ai cần tầm soát ung thư gan?",
  "voice": { "provider": "edge-tts", "name": "vi-VN-HoaiMyNeural", "rate": "+0%" },
  "sentences": [
    // role: hook | body | canh-bao-nguoc | cta — hai ràng buộc YMYL kiểm bằng máy
    { "id": "s1", "role": "hook", "text": "Không phải ai cũng cần tầm soát ung thư gan." }
  ],
  "shots": [
    { "from": "s1", "to": "s2", "component": "HookTitle", "props": {} }
  ]
}
```

`shots[].from`/`to` là **id câu**, không phải frame hay giây. Đây là điều kiện để
giọng thật thay được giọng máy mà không sửa gì.

**`video/public/audio/<clip-id>/timing.json`** — gitignore, do producer sinh.
Nằm trong `public/` vì `<Audio>` của Remotion nạp file qua `staticFile()`, mà
`staticFile()` chỉ phân giải từ đó. `video/out/` chỉ chứa MP4 thành phẩm.

```jsonc
{
  "clipId": "tam-soat-ung-thu-gan-01",
  "producer": "edge-tts",        // nhịp B: "whisper"
  "audioFile": "voice.mp3",
  "durationMs": 29400,
  "sentences": [
    { "id": "s1", "startMs": 0, "endMs": 3180,
      // TUỲ CHỌN: nhịp A bỏ trống, nhịp B điền từ whisper
      "words": [ { "text": "Không", "startMs": 0, "endMs": 290 } ] }
  ]
}
```

Renderer chỉ đọc hai file này. Nó **không biết** audio đến từ đâu.

`words[]` tuỳ chọn vì edge-tts chỉ phát `SentenceBoundary`, không phát
`WordBoundary` (đo ngày 2026-08-03, đúng với cả tiếng Việt lẫn tiếng Anh). Phụ đề
tự xuống cấp: có `words[]` thì highlight từng từ, không có thì hiện cả câu.

## Ràng buộc kỹ thuật

- **Khung hình** 1080×1920, 30fps.
- **Vùng an toàn**: UI của TikTok/Reels che mép phải (x > 930) và đáy (y > 1560).
  Mọi chữ và hình nằm trong `x 80–930`, `y 220–1500`. Băng phụ đề đặt `y 1150–1400`.
- **Ngân sách lời**: **75–95 token/clip**. Đo thực tế 2026-08-03 với
  `vi-VN-HoaiMyNeural` ở `+0%`: **3.33 token/giây** (94 token → 28.26 giây). Con số
  ước lượng ban đầu (4.5 âm tiết/giây) sai, nhưng khoảng 75–95 thì trùng khớp.
  Vượt ngân sách là phải cắt chữ, không phải tăng tốc đọc.
- **Font**: Be Vietnam Pro, chép từ `.claude/skills/bai-kien-thuc/fonts/` (OFL).
- **Palette**: dùng nguyên bảng màu trong
  `.claude/skills/bai-kien-thuc/references/minh-hoa.md`, không thêm màu mới.
- **Giấy phép Remotion**: miễn phí cho cá nhân và tổ chức ≤3 nhân sự; từ 4 người
  phải mua Company License. Đã xác nhận điều khoản ngày 2026-08-03 tại
  <https://www.remotion.pro/license>. Kiểm lại nếu quy mô phòng khám thay đổi.

## Ràng buộc YMYL (không thương lượng)

Áp dụng nguyên mục "Ràng buộc YMYL" của
`.claude/skills/bai-kien-thuc/SKILL.md`, cộng thêm hai điều riêng cho video:

- **30 giây không đủ chỗ cho sắc thái** → rủi ro ngụ ý hứa hẹn cao hơn bài viết.
  Mỗi clip phải kết bằng câu mời khám/hỏi, không bằng câu khẳng định kết quả.
- Mọi khung có hình giải phẫu phải hiện chữ **"Ảnh minh họa"** — giống quy ước
  `figcaption` của bài viết.
- Danh sách dấu hiệu phải kèm **câu cảnh báo ngược** ("các dấu hiệu này không đồng
  nghĩa với ung thư") ngay trong clip, không để dồn xuống caption.

## Success Criteria

- [ ] `cd video && npm run render:all` sinh 3 MP4 1080×1920 trong `video/out/`
- [ ] Mỗi clip 27–32 giây, phụ đề khớp giọng, chữ nằm trong vùng an toàn
- [ ] `npm run build` ở root vẫn sạch; `_site/` không chứa gì từ `video/`
- [ ] `git status` sạch sau khi render (không có MP4/audio lọt vào staging)
- [ ] Thay tay `timing.json` bằng file có `durationMs` khác → render lại tự co giãn
      đúng, không lệch phụ đề *(bài test chứng minh nhịp B cắm được)*
- [ ] 3 kịch bản qua checklist YMYL
- [ ] Mở `video/out/index.html` xem được cả 3 clip

## Rủi ro toàn plan

| Rủi ro | Mức | Xử lý |
|---|---|---|
| edge-tts dùng endpoint không công khai của Microsoft, có thể hỏng bất kỳ lúc nào | Trung bình | Chỉ là giọng nháp. Hỏng thì viết tay `timing.json` theo câu, hoặc đẩy sớm nhịp B |
| Remotion kéo Chromium ~300MB, cài lâu / lỗi trên Windows | Trung bình | Phase 1 dừng lại ở smoke test trước khi làm gì khác |
| Vercel vô tình cài Remotion → deploy chậm/vỡ | Cao nếu sai | Quyết định #2: `video/package.json` tách rời. Phase 1 phải verify bằng build thật |
| Nén 2000 chữ xuống 30 giây làm mất sắc thái y khoa | Cao | Ràng buộc YMYL riêng cho video ở trên; bác sĩ duyệt chữ trước khi render |
| Dựng hình 9:16 tốn hơn dự tính vì SVG hiện có đều ngang (760×440) | Trung bình | Phase 4 chỉ tái dùng *palette + vốn hình*, không tái dùng layout. Đã tính vào effort |

## Open Questions

1. **Nhạc nền?** Chưa quyết. Có nhạc thì tăng giữ chân trên TikTok, nhưng với nội dung
   ung bướu dễ thành "lệch tông". Đề xuất: nhịp A làm không nhạc, để bác sĩ nghe rồi quyết.
2. **Có hiện mặt/tên bác sĩ trong clip không?** Ảnh hưởng tới thiết kế outro. Đề xuất
   nhịp A dùng outro chỉ có tên + chuyên khoa, chưa dùng ảnh chân dung.

## Kế tiếp bởi plan khác

User xem 3 clip ngày 2026-08-04 và **bác bỏ về mặt hình ảnh**: hình sơ sài, giọng đều,
muốn theo phong cách một reel Facebook cụ thể (AI sinh video 3D).

Plan kế tiếp: `plans/260804-2317-video-short-phong-cach-reel-ai-video-va-giong-zalo/`.
Nó **giữ nguyên** hợp đồng dữ liệu, ràng buộc YMYL và các bẫy kỹ thuật đã ghi ở đây —
chỉ đổi nguyên liệu hình và nguồn giọng. Đọc plan này trước khi sửa `video/`.

## Handoff

Sau khi plan được duyệt: `/ak:cook` từng phase theo thứ tự. Phase 1 là cổng chặn —
nếu smoke test Remotion không qua thì dừng và báo, đừng đi tiếp.
</content>
</invoke>
