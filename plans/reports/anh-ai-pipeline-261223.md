# Pipeline ảnh AI (phase 2) — báo cáo 23/12/2026

Nhánh `feat/video-anh-ai` (worktree `.worktrees/anh-ai`), đã push, chưa mở PR.

## Đã làm

- `video/scripts/tao-anh.mjs <id|slug>`: đọc `anh.json`, vẽ ảnh vào `video/public/<slug>/anh/`. Mặc định: chưa có batch thì gửi batch cho ảnh còn thiếu, có batch thì in tiến độ hoặc lưu ảnh + ghi sổ khi xong. Cờ: `--dry-run`, `--live --limit N`, `--poll-only`, `--limit N`, `--dir <thư mục>` (để thử fixture). Ảnh đã có thì bỏ qua; xoá một ảnh rồi chạy lại chỉ vẽ ảnh đó; ảnh có `from` chờ ảnh gốc (vòng sau). Ảnh thường đi `/v1/images/generations`, ảnh có `from` đi `/v1/images/edits` (một batch chỉ một endpoint nên script tách batch theo endpoint). Trạng thái batch chờ: `<thư mục video>/anh-batch.json`.
- Logic thuần: `video/scripts/anh-batch.mjs` (chọn ảnh, dòng yêu cầu, đọc kết quả, giá, ước tính, chặn ngân sách). Sổ: `video/scripts/anh-chi-phi.mjs` → `<thư mục video>/chi-phi.json` `{at, step, detail, mode, images, tokensIn, tokensOut, usd}`.
- `video/gia-anh.json`: giá gpt-image-2.6 (vào ảnh 8, vào chữ 5, ra 30 USD/triệu token), `batchFactor` 0,5, bảng token ra theo chất lượng × cỡ (dễ sửa), `capUsd` 2, `verified: false`.
- Chặn ngân sách: đã chi trong `chi-phi.json` + ước tính batch đang chờ + ước tính lần này > trần thì dừng trước khi gọi API. Đã thử: fixture 30 ảnh quality `max` bị từ chối (2,47 > 2 USD).
- `video/src/common/canh-anh.tsx` (`CanhAnh`): ảnh cover, máy đẩy/lia/xoay theo mốc giây, lớp phát sáng, nhãn có gạch nối nét đứt bám theo máy, thẻ "Ảnh minh họa"; dọc 1080×1920 và ngang 1920×1080. Không phụ thuộc mới. `npm run typecheck`: không có lỗi ở file mới (chỉ các lỗi cũ thiếu `public/*/timeline.json`). **Chưa render thử** (chưa có ảnh thật và chưa có composition dùng nó) — nên xem bằng studio khi có ảnh.
- `docs/video-anh-ai.md` + một dòng trong `CLAUDE.md`. Script npm `anh` (`node --env-file-if-exists=../.env ...`; Node 24 trên máy này hỗ trợ cờ).

## Kiểm tra với tài liệu OpenAI (23/12/2026)

Đã xác nhận:
- Batch nhận `/v1/images/generations` và `/v1/images/edits`, giảm 50%; tối đa 50.000 yêu cầu / 200 MB mỗi batch — https://developers.openai.com/api/docs/guides/batch
- Model `gpt-image-2.6-sunburst` / `-flare` (2.6 là mặc định của edits); cỡ 1024x1024, 1536x1024, 1024x1536 hoặc tuỳ ý bội số 16; chất lượng low/medium/high/xhigh/max; bảng token ra (2.6 medium: 1449 vuông, 1132 dọc/ngang) — https://developers.openai.com/api/docs/guides/image-generation
- Edits nhận JSON `images: [{file_id}|{image_url}]`; `usage` có `input_tokens_details.{text_tokens,image_tokens}` — https://developers.openai.com/api/reference/resources/images/methods/edit
- Giá 2.6: trực tiếp 8/5/30, batch 4/2,5/15 USD/triệu token (batch đúng nửa giá, đã xác nhận) — https://developers.openai.com/api/docs/pricing

Chưa xác nhận được (cần khoá): dòng batch cho `/generations` chạy thật; số token vào thực tế của ảnh gốc khi sửa (đang ước 1600); token ra thực tế so với bảng; `purpose: vision` cho file ảnh gốc trong batch (theo videohealth, chưa thử). Lưu ý: bảng trang hướng dẫn cho 2.6 medium ra 1132 token (≈0,034 USD live), cao hơn con số 924 của videohealth, nên ước tính 12 ảnh dọc medium qua batch ≈ 0,2–0,25 USD.

## Test

`npm test` trong `video/`: 136 test, 111 pass, 0 fail, 25 skipped (skip có sẵn: file nhạc/SFX cục bộ). Trong đó 13 test mới (`anh-batch.test.mjs`) cho chọn ảnh, dòng yêu cầu, đọc kết quả, ước tính, chặn ngân sách, kiểm tra `anh.json`, sổ chi phí.
`--dry-run` trên fixture (ngoài thư mục video thật, `--dir`): in yêu cầu `/generations` đúng (1 ảnh, ước 0,0172 USD), ảnh `from` thành `/edits` với `images:[{file_id}]` (0,0236 USD), không có khoá vẫn chạy; không dry-run mà thiếu khoá thì báo lỗi rõ.

## Lần chạy thật đầu tiên (khi chủ kênh có khoá)

1. Thêm `OPENAI_API_KEY=...` vào `.env` ở **gốc repo chính** (D:\Project\bsquyen\.env). Worktree không có `.env`; chạy từ checkout chính hoặc truyền `--env-file` tới file đó.
2. Tạo `<thư mục video>/anh.json` (mẫu trong `docs/video-anh-ai.md`), `npm run anh -- V0xx --dry-run`.
3. `npm run anh -- V0xx --live --limit 2` vẽ 2–3 ảnh rủi ro, xem ảnh, đối chiếu dòng mới trong `chi-phi.json` với bảng trong `gia-anh.json`; sửa số lệch, đặt `verified: true`.
4. `npm run anh -- V0xx` gửi batch; chạy lại để lưu; chạy lần nữa cho ảnh `from`. Bác sĩ duyệt từng ảnh.

## Việc còn mở

- Chưa có composition Remotion dùng `CanhAnh`; chưa render thử.
- Hậu xử lý ảnh (ví dụ chừa lề trên đầu như videohealth) không làm, chưa cần.

Status: DONE_WITH_CONCERNS
Summary: Pipeline, sổ chi phí, chặn ngân sách, CanhAnh, test (13 mới, 0 fail) và docs đã xong, đã push `feat/video-anh-ai`.
Concerns/Blockers: Chưa gọi API thật nên giá/token ước tính (`verified: false`), batch `/generations` và token ảnh gốc khi sửa chưa được đối chiếu; CanhAnh chưa render thử.
