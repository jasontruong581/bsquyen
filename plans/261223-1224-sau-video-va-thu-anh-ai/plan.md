# Sáu video V035–V040, rồi thử khuôn lai ảnh AI (13 video)

Ngày viết: 23/12/2026. Chủ kênh đã duyệt danh sách và hướng B (lai ảnh AI) cùng ngày.

## Mục tiêu

1. Làm 6 video theo cách hiện tại (3D code, Remotion, giọng VieNeu): 4 video ngắn N1, N2, N4, N5 và 2 video dài D1, D2.
2. Chuẩn bị trước pipeline ảnh AI (OpenAI image, gửi qua Batch API), rồi sau khi xong 6 video thì thử 10 video ngắn và 3 video dài theo khuôn lai.
3. So số liệu giữa khuôn lai và khuôn 3D để quyết định có đổi hướng hay không.

## Ràng buộc

- Ảnh AI: dùng OpenAI image, mọi lô ảnh gửi qua Batch API (rẻ bằng nửa giá gọi trực tiếp). Chỉ gọi trực tiếp (`--live`) cho vài ảnh rủi ro, cần thử trước.
- Ngân sách tối đa **2 USD mỗi video**, tính cả ảnh vẽ lại. Script phải ước tính chi phí trước khi gửi và từ chối nếu vượt mức.
- Khoá `OPENAI_API_KEY` do chủ kênh tự thêm vào `D:\Project\bsquyen\.env` (đã git-ignore). Không in, không commit khoá.
- Ảnh AI phải được bác sĩ duyệt về giải phẫu và có nhãn "Ảnh minh họa". Ranh giới YMYL giữ như cũ.
- Tham khảo cách làm của repo `D:\Project\videohealth`: `scripts/image-batch.ts`, `scripts/generate-images.ts`, `scripts/cost-ledger.ts`, `docs/pipeline-guide.md` mục "Generating the art".

## Các phase

| Phase | Nội dung | Trạng thái |
|---|---|---|
| [1](phase-01-sau-video.md) | Sáu video V035–V040: thứ tự, lịch, nối caption | Chưa bắt đầu |
| [2](phase-02-chuan-bi-anh-ai.md) | Pipeline ảnh AI: script batch, sổ chi phí, cảnh ảnh trong Remotion, tài liệu | Chưa bắt đầu (chạy song song phase 1 được) |
| [3](phase-03-thu-va-do.md) | Thử 13 video khuôn lai, đo và quyết định | Chờ phase 1 và 2 |

## Tiêu chí xong

- Phase 1: 6 video được duyệt, có Release, có dòng trong bảng hẹn NUC.
- Phase 2: chạy thử một lô 2–3 ảnh thật qua Batch API, sổ chi phí ghi đúng số token và số USD, có cảnh ảnh dựng được trong Remotion, `npm test` đạt.
- Phase 3: có bảng so số liệu và đề xuất giữ hoặc đổi hướng, gửi chủ kênh.

## Câu hỏi mở

- Giá đang tra trên trang giá của OpenAI ngày 23/12/2026: gpt-image-2.6 là 8 USD/1 triệu token ảnh đầu vào, 30 USD/1 triệu token ảnh đầu ra; giá batch có vẻ bằng một nửa nhưng chưa xác nhận. Phải kiểm lại bằng lần chạy thử đầu tiên (đọc `usage`).
