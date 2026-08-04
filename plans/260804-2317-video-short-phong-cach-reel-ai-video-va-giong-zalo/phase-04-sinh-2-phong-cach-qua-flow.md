---
phase: 4
title: "Sinh 2 phong cach qua Flow"
status: pending
priority: P1
effort: "1d"
dependencies: [3]
---

# Phase 4: Sinh 2 phong cách qua Flow

## Overview

Dựng **hai biến thể của cùng clip 01** để bác sĩ so trực tiếp. Cùng kịch bản, cùng giọng,
cùng phụ đề và hook card — **chỉ khác các shot AI**. Đó là điều kiện để so sánh có nghĩa.

Đây là phase duy nhất cần thao tác tay trong Flow. Claude viết prompt; user sinh và tải về.

## Requirements

- Functional: hai file `tam-soat-ung-thu-gan-01-A.mp4` và `-B.mp4`, khác nhau đúng ở
  phần shot AI.
- Non-functional: dùng **Flow free tier** (50 credit/ngày). Không mua gói trước khi
  bác sĩ chốt phong cách.

## Hai biến thể

| | **A — Người thật 3D** | **B — Nhân hoá** |
|---|---|---|
| Nhân vật | Người phụ nữ ngoài 40, bối cảnh sinh hoạt thật | Đồ vật nhân hoá có mắt/miệng, kiểu reel tham chiếu |
| Cảnh mẫu | Dừng trước cửa phòng khám; bữa cơm gia đình; bàn tay đặt lên vai | Đầu dò siêu âm có mắt; chai nước / hộp thuốc nhân hoá |
| Tông | Ấm, điện ảnh, đồng cảm | Vui, dễ thương, bắt mắt |
| Rủi ro | Ít nổi bật hơn trên feed | Có thể đọc thành xem nhẹ bệnh ung thư |

**Cả hai biến thể đều KHÔNG để AI vẽ giải phẫu.** Khung `GanSieuAm`, `DanhSachDauHieu`,
`CanhBaoNguoc` vẫn do Remotion vẽ tay ở cả A và B. Đây là ranh giới không thương lượng,
kể cả khi biến thể B thắng.

Biến thể B **không nhân hoá lá gan.** Một lá gan có mắt nói về ung thư gan là chỗ dễ
lệch tông nhất; nếu B thắng thì nhân hoá đồ vật ngoài cơ thể (đầu dò, lịch hẹn), không
nhân hoá cơ quan bị bệnh.

## Kiến trúc prompt

Theo cấu trúc trong `.claude/skills/ak-video/references/veo-prompt-guide.md`:

```
[SUBJECT] + [ACTION] + [SETTING] + [STYLE] + [CAMERA] + [LIGHTING] + [MOTION] + [CONSTRAINTS]
```

Ràng buộc riêng của dự án, phải có trong **mọi** prompt:

- `9:16 vertical` — Flow phải xuất dọc
- **Không chữ trong khung.** Chữ tiếng Việt do AI sinh sẽ sai dấu; mọi chữ do Remotion đè lên
- Bảng màu ấm khớp palette hiện có (nền `#fff9f4`, nhấn cam `#f26e21`) để không lệch
  tông với các khung vẽ tay ghép cạnh
- Bối cảnh **Việt Nam** — người Việt, nhà cửa đồ đạc Việt. Prompt mặc định của model
  hay ra bối cảnh phương Tây
- **Không blouse trắng, không ai đóng vai bác sĩ đưa lời khuyên.** Bác sĩ thật là bác
  sĩ Quyên; nhân vật AI không được thay mặt

### Giữ nhân vật nhất quán

Phần khó nhất. Veo nhận tối đa 3 ảnh tham chiếu. Quy trình: sinh **một** cảnh đạt trước,
trích một khung làm ảnh tham chiếu, dùng nó cho các shot còn lại.

Nếu vẫn trôi sau vài lần thử: **giảm xuống 1–2 shot AI mỗi clip** và để Remotion gánh
phần còn lại. Thà ít shot AI mà nhất quán, còn hơn ba shot mà nhân vật đổi mặt.

## Related Code Files

- Create: `video/public/shots/tam-soat-ung-thu-gan-01/nguon.md` — prompt, ngày, tier,
  số lần thử. **Commit file này**
- Create: `video/scripts/tam-soat-ung-thu-gan-01-A.json`, `-01-B.json`
- Modify: `video/src/lib/kichBan.ts` — thêm import cho hai biến thể
- Nhận từ user: MP4 vào `video/public/shots/tam-soat-ung-thu-gan-01/` (gitignore)

## Implementation Steps

1. Chọn **2–3 câu** của clip 01 hợp với shot AI nhất. Ứng viên: câu 1–2 (hook, cảnh
   người phân vân) và câu 6 (bước đầu tiên, cảnh đi xét nghiệm). Câu 3–5 nói về nhóm
   nguy cơ và siêu âm — **giữ vẽ tay**.
2. Viết prompt cho cả hai biến thể, ghi vào `nguon.md` trước khi sinh.
3. **Bàn giao cho user**: danh sách prompt + hướng dẫn xuất 9:16 + tên file cần đặt.
4. User sinh trong Flow, tải về, thả vào thư mục.
5. Kiểm tỉ lệ và thời lượng từng file trước khi ghép (`npx remotion ffprobe`).
6. Tạo hai `script.json` biến thể, render cả hai.
7. Cập nhật `make-review-page.mjs` để trang review đặt A và B **cạnh nhau**.

## Success Criteria

- [ ] Prompt của cả hai biến thể ghi trong `nguon.md` **trước khi** sinh
- [ ] Mọi MP4 nhận về là 9:16, không có chữ trong khung
- [ ] Khung giải phẫu ở cả A và B vẫn do Remotion vẽ — kiểm bằng cách xem `script.json`
      không có `AiShot` nào trỏ vào nội dung giải phẫu
- [ ] Nhân vật nhất quán trong từng biến thể; nếu không đạt thì đã giảm số shot AI và
      **ghi lại lý do**, không cố đấm
- [ ] Hai clip render được, đặt cạnh nhau trong trang review
- [ ] Chưa mua gói nào — vẫn trong free tier
- [ ] Không MP4 nào lọt vào git

## Risk Assessment

- **Nhân vật trôi giữa các shot.** Rủi ro cao nhất của cả plan. Phương án lùi đã ghi:
  giảm số shot AI. Đừng đốt credit để ép nhất quán.
- **Free tier hết credit giữa chừng.** 50/ngày; hai biến thể × 3 shot × vài lần thử có
  thể chạm trần trong một ngày. Chia làm hai ngày, hoặc sinh biến thể A trước.
- **Lệch tông khi ghép AI với hình vẽ tay.** Đây là lý do prompt phải ép bảng màu. Nếu
  ghép vào vẫn thấy vênh, cân nhắc cho toàn clip theo một hướng thay vì trộn.
- **Prompt ra bối cảnh phương Tây.** Model mặc định vậy. Nêu rõ "Vietnamese" trong prompt
  và kiểm từng khung nhận về.
