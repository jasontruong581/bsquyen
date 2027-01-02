# Phase 2: chuẩn bị pipeline ảnh AI (khuôn lai)

## Khuôn lai trông thế nào

Theo video mẫu (kênh TBM, bẻ cổ gây đột quỵ; phân tích ở `plans/reports/nghien-cuu-video-mau-261223-1214-be-co-dot-quy-anh-ai.md`):

- 8–12 cảnh ảnh y khoa tả thực do AI vẽ (người nhìn từ sau, não và mạch máu, lòng mạch có hồng cầu, cục máu đông, tế bào). Chuyển động làm trong Remotion: đẩy máy chậm, lia, rung sáng, lớp phát sáng đỏ vẽ chồng; **không** dùng AI biến ảnh thành video (vượt ngân sách 2 USD).
- Phần còn lại dựng bằng Remotion như cũ: sơ đồ 2D (mặt cắt mạch máu, nhãn có gạch nối, mũi tên), lưới biểu tượng dấu hiệu, thẻ chữ lớn, phụ đề, giọng VieNeu, nhạc và SFX.
- Mỗi ảnh có nhãn "Ảnh minh họa".

## Việc cần làm

1. **Script `video/scripts/tao-anh.mjs <Vxxx>`**, dựa theo `videohealth/scripts/image-batch.ts` và `generate-images.ts`:
   - Đọc `<thư mục video>/anh.json`: `model`, `size` (dọc 1024x1536, ngang 1536x1024), `quality`, `style` (chuỗi tông chung: nền đỏ rượu tối, ánh sáng viền, tả thực y khoa, không chữ trên ảnh) và `items` (`file`, `prompt`, tuỳ chọn `from` khi cần sửa từ ảnh trước).
   - Lần chạy đầu gửi một batch cho các ảnh còn thiếu; lần sau in tiến độ, hoặc lưu ảnh vào `video/public/<slug>/anh/` khi batch xong. Ảnh đã có thì bỏ qua; xoá ảnh hỏng rồi chạy lại là vẽ lại đúng ảnh đó.
   - `--dry-run` in yêu cầu và chi phí ước tính, không gọi API. `--live --limit N` vẽ trực tiếp vài ảnh rủi ro để thử ý trước khi gửi cả lô.
   - **Chặn ngân sách:** cộng chi phí đã tiêu trong `chi-phi.json` với ước tính của lô sắp gửi; vượt 2 USD thì dừng và báo.
   - Đọc `OPENAI_API_KEY` từ `.env` ở gốc repo (`node --env-file`); không bao giờ in khoá.
2. **Sổ chi phí `<thư mục video>/chi-phi.json`** (commit được, không chứa bí mật): mỗi lô ghi thời điểm, chế độ (batch hay live), số ảnh, `input_tokens`, `output_tokens`, USD tính từ `video/gia-anh.json` (giá mỗi triệu token theo model, batch nửa giá).
3. **Cảnh ảnh trong Remotion `video/src/common/canh-anh.tsx`**: hiện một ảnh với chuyển động máy (đẩy vào, lia, xoay nhẹ) theo mốc giọng đọc, lớp phát sáng tuỳ chọn, nhãn có gạch nối dùng lại thành phần nhãn hiện có, nhãn "Ảnh minh họa". Có cả bản dọc và bản ngang.
4. **Test** cho phần thuần logic (chọn ảnh còn thiếu, dòng yêu cầu batch, đọc dòng kết quả, cộng chi phí, chặn ngân sách) chạy trong `npm test` của `video/`.
5. **Tài liệu `docs/video-anh-ai.md`**: cách viết `anh.json`, quy tắc prompt tránh sai giải phẫu, bước bác sĩ duyệt ảnh, sổ chi phí, cách thử ảnh rủi ro trước.
6. **Chạy thử thật** 2–3 ảnh của một chủ đề thử (sau khi chủ kênh đã thêm khoá), đối chiếu `usage` với giá, ghi giá đã xác nhận vào `gia-anh.json`.

## Kiểm trước khi viết code

- Trang tài liệu Batch API hiện tại: endpoint ảnh nào được hỗ trợ (`/v1/images/generations` và/hoặc `/v1/images/edits`; videohealth đang dùng `edits` trong batch).
- Model ảnh hiện tại và giá: videohealth dùng `gpt-image-2.6-sunburst`; gpt-image-1 đã ngừng ngày 23/10/2026.
- Ước tính từ sổ chi phí của videohealth: một ảnh chất lượng `medium` cỡ 1536x864 ra khoảng 924 token đầu ra, tức khoảng 0,03 USD gọi trực tiếp hoặc khoảng 0,014 USD qua batch nếu batch nửa giá. 12 ảnh cộng vẽ lại vẫn dưới 1 USD; chất lượng `high` cần đo lại.

## Phân công

Viết code giao subagent model sonnet làm trên worktree riêng (dặn dùng PowerShell); phiên chính duyệt và chạy thử.
