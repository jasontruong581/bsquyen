---
phase: 2
title: "Kich ban 3 clip"
status: in-progress
priority: P1
effort: "4h"
dependencies: [1]
---

# Phase 2: Kịch bản 3 clip

## Overview

Định nghĩa schema `script.json`, rồi viết nội dung 3 clip rút từ
`kien-thuc/tam-soat-ung-thu-gan.md`. Đây là phase quyết định chất lượng — hình đẹp
không cứu được kịch bản sai hoặc vi phạm YMYL.

Kết thúc phase này, **kịch bản dạng chữ được gửi bác sĩ duyệt trước** khi làm phase 4–5.

## Requirements

- Functional: 3 file `video/scripts/tam-soat-ung-thu-gan-{01,02,03}.json` hợp lệ
  theo schema, có validator chạy được.
- Non-functional: mỗi clip 75–95 từ; qua checklist YMYL; mọi khẳng định y khoa
  truy được về chính bài gốc (không thêm dữ kiện mới không có nguồn).

## Architecture

### Schema `script.json`

Trường và ý nghĩa — chốt ở đây, phase 3 và 5 đọc theo:

| Trường | Kiểu | Ghi chú |
|---|---|---|
| `id` | string | `<slug-bài>-NN`, trùng tên file |
| `source` | string | đường dẫn bài gốc, để truy vết khi bài được cập nhật |
| `archetype` | enum | xem bảng archetype dưới |
| `title` | string | tên nội bộ, không hiện trên video |
| `voice` | object | `{ provider, name, rate }` — phase 3 dùng |
| `sentences[]` | array | `{ id, role, text }`. **Một câu = một đơn vị phụ đề = một mốc neo** |
| `shots[]` | array | `{ from, to, component, props }`, `from`/`to` là `sentences[].id` |

`role` nhận `hook` \| `body` \| `canh-bao-nguoc` \| `cta`. Trường này không chỉ để
chú thích — nó biến hai ràng buộc YMYL thành thứ kiểm được bằng máy.

Ràng buộc bất biến, validator phải bắt:

- `sentences[].id` duy nhất, dạng `s1, s2, …`, liên tục.
- `shots` phủ **hết** các câu, không chồng lấn, không hở.
- Tổng số từ trong `sentences[].text` nằm trong 75–95.
- Câu cuối cùng phải có `role: "cta"`, không phải câu khẳng định kết quả.
- Clip `archetype: "dau-hieu"` phải có ít nhất một câu `role: "canh-bao-nguoc"`.

Viết validator thành `video/scripts/validate.mjs` chạy độc lập bằng Node thuần —
không phụ thuộc Remotion, để chạy được trước khi cài xong mọi thứ.

### Bộ archetype

Cố định 5, mỗi bài chọn cái nào bài **thực sự có chất liệu**, không ép đủ số:

| Archetype | Dùng khi bài có | Nhịp mở đầu |
|---|---|---|
| `dau-hieu` | danh sách dấu hiệu cần đi khám | nêu triệu chứng cụ thể |
| `ai-can-tam-soat` | mốc tuổi hoặc nhóm nguy cơ rõ | câu hỏi "bạn có nằm trong nhóm…" |
| `hieu-lam` | phần gỡ hiểu lầm, câu bệnh nhân hay nói | câu trong ngoặc kép + "Không đúng." |
| `do-so-hon-ban-nghi` | mô tả thủ thuật + trấn an nỗi sợ | gọi tên nỗi sợ |
| `ban-lam-duoc-gi` | phần phòng ngừa chủ động | một hành động cụ thể |

### 3 clip của bài gan

Bài này có chất liệu cho đúng 3 (không phải 5):

| # | Archetype | Nội dung | Nguồn trong bài |
|---|---|---|---|
| 01 | `ai-can-tam-soat` | Ung thư gan khác các ung thư khác: nhóm nguy cơ rất rõ — viêm gan B/C, xơ gan. Nhịp 6 tháng. Chưa từng xét nghiệm viêm gan thì đó là bước đầu tiên | mục "Ai nên tầm soát và bao lâu một lần?" |
| 02 | `do-so-hon-ban-nghi` | Siêu âm gan: không đau, không gây mê, 10–15 phút, nhịn ăn vài giờ. Nỗi ngại thật là tâm lý "đang khỏe đi khám chi cho lo" | mục "Siêu âm bụng — phương pháp chủ lực" |
| 03 | `dau-hieu` | 4 dấu hiệu không đợi lịch tầm soát + **cảnh báo ngược bắt buộc** | mục "Dấu hiệu cần đi khám ngay" |

Clip 03 là clip rủi ro nhất về YMYL: liệt kê triệu chứng dễ gây hoang mang. Câu cảnh
báo ngược phải nằm **trong clip**, chiếm ít nhất 1 câu, không được đẩy xuống caption.

## Related Code Files

- Create: `video/scripts/schema.md` — mô tả schema, là tài liệu tham chiếu cho phase 3/5
- Create: `video/scripts/validate.mjs`
- Create: `video/scripts/tam-soat-ung-thu-gan-01.json`
- Create: `video/scripts/tam-soat-ung-thu-gan-02.json`
- Create: `video/scripts/tam-soat-ung-thu-gan-03.json`
- Read (không sửa): `kien-thuc/tam-soat-ung-thu-gan.md`,
  `.claude/skills/bai-kien-thuc/SKILL.md` (mục Văn phong + YMYL)

## Implementation Steps

1. Viết `schema.md` + `validate.mjs` trước, kèm 4 ràng buộc bất biến ở trên.
2. Đọc lại bài gốc, rút nội dung cho từng clip. **Không thêm dữ kiện y khoa mới** —
   nếu thấy thiếu thì rút gọn ý, đừng bịa thêm.
3. Viết `sentences[]`: câu ngắn, đọc thành tiếng nghe tự nhiên. Ngôi "bạn". Giữ
   đúng văn phong của bài (em dash, thuật ngữ Việt trước / quốc tế trong ngoặc).
4. Điền `shots[]` với tên component **dự kiến** — phase 4 sẽ hiện thực đúng các tên này.
   Danh sách component ở đây là đầu vào của phase 4, nên viết cho đủ và ổn định.
5. Chạy validator cho cả 3 file.
6. Tự soát checklist YMYL, rồi **xuất bản nháp dạng chữ gửi bác sĩ** (3 kịch bản,
   mỗi cái vài dòng) và **dừng chờ duyệt** trước khi bắt đầu phase 4.

## Success Criteria

- [x] `node video/scripts/validate.mjs` báo hợp lệ cho cả 3 file
- [x] Mỗi clip 75–95 từ
- [x] Mỗi câu khẳng định y khoa đối chiếu được với một đoạn trong bài gốc
- [x] Clip 03 có câu cảnh báo ngược nằm trong `sentences[]`
- [x] Cả 3 clip kết bằng CTA mời hỏi/khám, không hứa kết quả
- [x] Không testimonial, không giá, không liều thuốc, không so sánh hạ thấp
- [x] Danh sách component trong `shots[]` đã cố định — phase 4 không phải đoán
- [ ] Bản nháp chữ đã gửi bác sĩ; **có phản hồi duyệt trước khi sang phase 4**
      ← bản nháp đã soạn xong (`kich-ban-gui-bac-si.md`), **chưa gửi, chưa có phản hồi**

## Kết quả thực tế (2026-08-03)

| Clip | Archetype | Token | Ước thời lượng |
|---|---|---|---|
| 01 | `ai-can-tam-soat` | 93 | ~27.9s |
| 02 | `do-so-hon-ban-nghi` | 89 | ~26.7s |
| 03 | `dau-hieu` | 94 | ~28.2s |

**7 component cho phase 4:** `HookTitle`, `NhomNguyCo`, `GanSieuAm`, `TheDonY`,
`DanhSachDauHieu`, `CanhBaoNguoc`, `Outro`. Đã gộp ba thẻ "icon + chữ ngắn" thành
một `TheDonY` nhận prop `icon` thay vì dựng ba component gần giống nhau.

Ngân sách 75–95 token được **đo lại bằng thực nghiệm** chứ không giữ theo ước lượng
ban đầu: `vi-VN-HoaiMyNeural` ở `+0%` đọc 3.33 token/giây (94 token → 28.26 giây).
Con số trong plan trùng khớp, không phải sửa.

Validator đã được kiểm ngược bằng 4 vi phạm cố ý (bỏ câu cảnh báo ngược, câu cuối
không phải CTA, shot bỏ sót câu, vượt ngân sách) — bắt được cả 4.

Clip 03 lược một dấu hiệu của bài gốc ("sờ thấy khối vùng bụng trên bên phải") vì
ngân sách 30 giây. Đã nêu rõ trong bản gửi bác sĩ để bác sĩ quyết có đổi không.

## Risk Assessment

- **Nén mất sắc thái.** 30 giây ép người viết bỏ mệnh đề điều kiện, mà mệnh đề điều
  kiện chính là chỗ an toàn y khoa nằm. Xử lý: thà bỏ hẳn một ý còn hơn giữ ý ở
  dạng cụt. Nếu một ý không nói trọn trong 30 giây thì nó không thuộc về clip nào cả.
- **Kịch bản trôi khỏi bài gốc khi bài được cập nhật.** Trường `source` là để truy
  vết; chưa tự động hoá kiểm tra ở nhịp A (YAGNI với 3 clip).
- **Duyệt muộn chặn tiến độ.** Chấp nhận: duyệt chữ rẻ hơn nhiều so với render lại
  cả 3 clip.
</content>
