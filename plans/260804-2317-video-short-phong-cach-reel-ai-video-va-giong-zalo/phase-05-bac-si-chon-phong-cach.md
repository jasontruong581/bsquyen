---
phase: 5
title: "Bac si chon phong cach"
status: pending
priority: P1
effort: "2h"
dependencies: [4]
---

# Phase 5: Bác sĩ chọn phong cách

## Overview

Cổng quyết định. Bác sĩ xem hai biến thể và chọn một; sau đó mới chốt chuyện mua gói và
nhân rộng ra các clip còn lại.

Phase này ngắn về công sức nhưng là phase **quan trọng nhất** của plan: nó quyết định
tất cả những gì làm sau, và nó là quyết định của bác sĩ chứ không của người dựng.

## Requirements

- Functional: bác sĩ xem được cả hai biến thể trên điện thoại và trả lời chọn cái nào.
- Non-functional: câu hỏi đặt ra phải **trung tính** — không dẫn dắt bác sĩ về phía nào.

## Vì sao cần một phase riêng cho việc này

Câu hỏi ở đây không phải "cái nào đẹp hơn" mà là **"cái nào là bác sĩ"**. Biến thể B
bắt mắt hơn trên feed gần như chắc chắn. Nhưng nó có thể làm khán giả cảm nhận trang này
xem nhẹ căn bệnh — và người đang lo mình bị ung thư gan là đúng nhóm khán giả không nên
cảm thấy vậy.

Đó là đánh giá về thương hiệu chuyên môn và ranh giới nghề, không phải đánh giá thẩm mỹ.
Người duy nhất trả lời được là bác sĩ.

## Câu hỏi gửi bác sĩ

Gửi **hai video + ba câu hỏi**, không kèm ý kiến của người dựng:

1. Video nào bác sĩ thấy đúng là mình hơn?
2. Có khung nào bác sĩ thấy **không ổn về chuyên môn** hoặc **không ổn về cách thể hiện
   bệnh** không? Chỉ giúp em đúng giây thứ mấy.
3. Nếu người bệnh của bác sĩ xem video này, bác sĩ có e ngại điều gì không?

Câu 3 quan trọng nhất và dễ bị bỏ. Nó hỏi đúng thứ cần biết: video có làm hỏng quan hệ
với bệnh nhân không.

## Related Code Files

- Modify: `plans/260804-2317-.../phase-05-*.md` — ghi lại phản hồi nguyên văn
- Modify: `video/scripts/schema.md` — chốt phong cách thắng thành quy ước mặc định
- Xoá: biến thể thua (`-A.json` hoặc `-B.json`) sau khi chốt, để không ai dựng nhầm về sau

## Implementation Steps

1. Render lại cả hai biến thể bản cuối, kiểm một lượt trước khi gửi.
2. Gửi bác sĩ **kèm ba câu hỏi ở trên**, không kèm khuyến nghị.
3. Ghi phản hồi **nguyên văn** vào phase này — kể cả phần không thuận tai.
4. Nếu bác sĩ chọn được: xoá biến thể thua, ghi phong cách thắng vào `schema.md` thành
   quy ước, rồi mới bàn chuyện mua Google AI Pro.
5. Nếu bác sĩ **từ chối cả hai**: dừng nhánh AI video. Phase 1 và 2 đã cải thiện đáng kể
   mà không tốn tiền — chốt ở đó và bàn lại hướng hình. Đây là kết quả hợp lệ, không phải
   thất bại của plan.

## Success Criteria

- [ ] Bác sĩ đã xem cả hai biến thể trên điện thoại
- [ ] Có phản hồi cho cả ba câu hỏi, ghi nguyên văn vào phase này
- [ ] Chọn được một phong cách, **hoặc** từ chối cả hai với lý do ghi lại
- [ ] Biến thể thua đã xoá khỏi `scripts/`
- [ ] Phong cách thắng đã thành quy ước trong `schema.md`
- [ ] Chỉ mua gói **sau** khi có quyết định này

## Risk Assessment

- **Bác sĩ trả lời "cái nào cũng được".** Khả năng thật. Khi đó hỏi lại bằng câu 3 —
  câu về e ngại với bệnh nhân thường lôi ra được ý kiến thật.
- **Cám dỗ dẫn dắt bác sĩ về phía B** vì nó bắt mắt hơn và tốn công dựng hơn. Đừng.
  Gửi hai video, ba câu hỏi, không kèm bình luận.
- **Chậm phản hồi chặn tiến độ.** Chấp nhận. Chi phí chờ nhỏ hơn nhiều chi phí nhân rộng
  một phong cách rồi phải làm lại toàn bộ.
