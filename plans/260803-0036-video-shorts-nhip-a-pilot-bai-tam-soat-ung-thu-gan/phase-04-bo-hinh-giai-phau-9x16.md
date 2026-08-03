---
phase: 4
title: "Bo hinh giai phau 9x16"
status: pending
priority: P1
effort: "6h"
dependencies: [2]
---

# Phase 4: Bộ hình giải phẫu 9:16

## Overview

Dựng các component hình cho đúng những `shots[].component` mà phase 2 đã liệt kê —
không nhiều hơn. Hình vẽ tay bằng SVG/JSX, không dùng AI sinh ảnh giải phẫu.

Phase này chạy song song được với phase 3 (cả hai chỉ phụ thuộc phase 2).

## Requirements

- Functional: mỗi tên component trong `shots[]` của 3 kịch bản có một component
  React tương ứng, nhận `props` và render trong khung 1080×1920.
- Non-functional: chỉ dùng palette trong
  `.claude/skills/bai-kien-thuc/references/minh-hoa.md`; mọi khung có giải phẫu
  hiện chữ "Ảnh minh họa"; nội dung nằm trong vùng an toàn `x 80–930 / y 220–1500`.

## Architecture

### Vì sao không dùng AI sinh ảnh

Giải phẫu do model sinh ra hay sai ở mức người thường không nhận ra nhưng bác sĩ
nhận ra ngay — sai số thuỳ gan, sai vị trí túi mật, sai tỉ lệ. Với nội dung YMYL
đứng tên một bác sĩ chuyên khoa, đây là rủi ro uy tín, không phải rủi ro thẩm mỹ.
Repo đã đi hướng SVG vẽ tay cho bài viết; video theo cùng chuẩn đó.

### Tái dùng được gì từ SVG hiện có

Đọc kỹ: SVG hiện tại là **ngang** (`760×440`, `760×320`), video là **dọc**. Tái dùng
được và không được:

| Tái dùng | Không tái dùng |
|---|---|
| Bảng palette (13 màu) | Layout A / Layout B — sai tỉ lệ hoàn toàn |
| Vốn hình: path cơ quan, đầu dò, chùm sáng, tổn thương, huy hiệu dấu tích | Toạ độ tuyệt đối trong các file cũ |
| Quy ước thứ tự vẽ (chùm sáng **trước** tổn thương) | Cỡ chữ (thiết kế cho màn hình, không phải điện thoại) |
| Bộ icon (chuông cảnh báo, ống nghiệm, vòng tuổi, cây gia đình) | |

Nói cách khác: chép *hình*, bỏ *khung*. Đừng cố nhồi 760×440 vào 1080×1920.

### Cấu trúc

```
video/src/
  theme.ts            ← palette + safe area + thang cỡ chữ, một nguồn duy nhất
  shots/
    HookTitle.tsx
    GanSieuAm.tsx     ← đầu dò + gan + tổn thương, dựng lại theo chiều dọc
    NhomNguyCo.tsx    ← thẻ xếp DỌC (bản 9:16 của layout 3 cột)
    DanhSachDauHieu.tsx
    CanhBaoNguoc.tsx  ← khung riêng, tông trấn an, tương phản với khung dấu hiệu
    Outro.tsx
  shots/index.ts      ← map tên → component, renderer tra bảng này
  components/
    AnhMinhHoaTag.tsx ← nhãn "Ảnh minh họa"
    SafeArea.tsx      ← dev-only overlay kẻ vùng an toàn
```

Cỡ chữ cho điện thoại: chữ chính **không nhỏ hơn 44px** ở khung 1080 rộng. Cỡ chữ
của SVG cũ (16–22px trên khung 760) quy ra đây là quá nhỏ, đọc không nổi trên feed.

### `CanhBaoNguoc` là component riêng, có chủ đích

Câu cảnh báo ngược của clip 03 phải **nhìn khác** phần liệt kê dấu hiệu — nền ấm,
không dùng màu cảnh báo. Nếu để cùng khung với danh sách triệu chứng, người xem lướt
sẽ chỉ nhớ chuỗi triệu chứng và bỏ qua câu trấn an. Đây là quyết định nội dung, không
phải trang trí.

## Related Code Files

- Modify: `video/src/theme.ts` — **đã tạo ở phase 1** (palette, vùng an toàn, thang
  cỡ chữ). Phase này mở rộng thêm nếu thiếu, không tạo lại.
- Create: `video/src/shots/*.tsx` + `video/src/shots/index.ts`
- Create: `video/src/components/AnhMinhHoaTag.tsx`, `SafeArea.tsx`
- Read (không sửa): `.claude/skills/bai-kien-thuc/references/minh-hoa.md`,
  `assets/kien-thuc/tam-soat-ung-thu-gan-1.svg`, `-2.svg`
- Modify: `video/src/Root.tsx` — đăng ký composition xem thử từng shot

## Implementation Steps

1. Viết `theme.ts` trước: palette, vùng an toàn, thang cỡ chữ. Mọi shot đọc từ đây,
   không hard-code màu.
2. Đăng ký một composition `ShotPreview` cho phép render thử một shot đơn lẻ ra PNG —
   xem nhanh hơn nhiều so với render cả clip.
3. Dựng từng shot theo danh sách phase 2. Với `GanSieuAm`, mở
   `assets/kien-thuc/tam-soat-ung-thu-gan-1.svg` để chép path gan và đầu dò, rồi
   bố trí lại theo chiều dọc.
4. Bật `SafeArea` overlay, render thử, xác nhận không có chữ nào chạm mép.
5. Tắt overlay, render PNG từng shot và **xem bằng mắt một lượt** — theo đúng quy ước
   "sửa tối đa 1 lượt" của `minh-hoa.md`. Ảnh minh họa cần rõ nghĩa, không cần hoàn hảo.

## Success Criteria

- [ ] Mọi `shots[].component` trong 3 kịch bản đều có component tồn tại; không có
      component thừa nào được dựng
- [ ] Render PNG từng shot, mắt thường đọc được ở kích thước điện thoại
- [ ] Không màu nào ngoài palette của `minh-hoa.md`
- [ ] Mọi shot có giải phẫu hiện nhãn "Ảnh minh họa"
- [ ] Bật `SafeArea`: không chữ/hình nào ra ngoài `x 80–930 / y 220–1500`
- [ ] Chữ chính ≥ 44px
- [ ] `CanhBaoNguoc` khác biệt rõ về thị giác so với `DanhSachDauHieu`

## Risk Assessment

- **Ước lượng effort dễ trượt.** Dựng lại hình theo chiều dọc là việc thiết kế thật,
  không phải chuyển đổi máy móc. 6h là ước tính cho ~6 shot; nếu qua 8h mà chưa xong
  thì cắt bớt shot (dùng lại `HookTitle` cho nhiều đoạn) thay vì kéo dài phase.
- **Trôi sang làm thư viện đa cơ quan.** Đã cắt khỏi phạm vi ở `plan.md`. Chỉ dựng
  cái 3 clip này cần.
- **Hình sai giải phẫu.** Bác sĩ duyệt ở cuối phase 5 là chốt chặn. Nếu không chắc
  về một chi tiết, vẽ trừu tượng hơn thay vì vẽ chi tiết sai.
</content>
