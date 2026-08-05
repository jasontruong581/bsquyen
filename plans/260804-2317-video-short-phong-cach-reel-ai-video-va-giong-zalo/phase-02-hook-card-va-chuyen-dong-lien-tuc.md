---
phase: 2
title: "Hook card va chuyen dong lien tuc"
status: pending
priority: P1
effort: "6h"
dependencies: [1]
---

# Phase 2: Hook card và chuyển động liên tục

## Overview

Sửa góp ý "hình sơ sài, không thu hút" **bằng phần không tốn tiền**. Phase này có giá
trị kể cả nếu bác sĩ từ chối AI video ở phase 5 — nên làm trước, không chờ quyết định.

## Chẩn đoán: lỗi là chuyển động, không phải nét vẽ

Bản hiện tại mỗi shot fade vào rồi **đứng im 5–8 giây**. Đó là ngôn ngữ của ảnh minh
họa tĩnh trong bài viết — đúng cho trang web, sai cho feed. Người lướt feed đọc "không
có gì đang xảy ra" trong nửa giây rồi vuốt tiếp.

Ví dụ đắt nhất trong chính bài gan: **chùm sóng siêu âm là *sóng* mà mình vẽ nó bất
động**, và tổn thương được "phát hiện" nhưng không có gì nhấn vào đúng thời điểm giọng
nói tới. Nội dung đã có sẵn chuyển động, chỉ là chưa làm.

## Requirements

- Functional: hook card burn-in ở đầu mọi clip; không khung nào đứng im quá 2 giây.
- Non-functional: chuyển động phải **tiết chế** — nội dung ung bướu mà chữ nảy tưng
  tưng là lệch tông. Chuyển động để mắt không chán, không phải để gây chú ý bằng mọi giá.

## Architecture

### Hook card

Reel tham chiếu có, mình đang thiếu. Đặc điểm đọc được từ frame đầu của nó: khung trắng
bo góc, **viền gạch nhịp**, chữ **IN HOA đậm**, và **cụm khoá tô màu khác** (nó tô vàng;
mình dùng cam thương hiệu `#f26e21`).

Component mới `HookCard`, hiện **2–3 giây đầu** đè lên shot đầu tiên, rồi thu nhỏ hoặc
mờ đi. Nội dung lấy từ `script.json` — thêm trường `hookCard: { dong, nhanManh[] }`.

Đây cũng là thứ sửa nốt vấn đề ảnh bìa: frame 0 sẽ có chữ lớn đọc được ngay.

### Bốn loại chuyển động cần thêm

| Loại | Áp cho | Ghi chú |
|---|---|---|
| **Ken Burns** — zoom/pan chậm liên tục | Mọi shot có hình | Biên độ nhỏ (1.0 → 1.06 trong 6s). Đây là thứ xoá cảm giác "ảnh tĩnh" rẻ nhất |
| **Chuyển động nội tại** | `GanSieuAm` | Sóng siêu âm lan ra theo chu kỳ; tổn thương nhấp nháy nhẹ đúng lúc giọng nhắc |
| **Chữ vào theo cụm** | Phụ đề | Thay khối tĩnh đổi cả câu bằng từng cụm nhảy vào. Chưa có mốc cấp từ nên chia theo cụm đều trong khoảng câu — xấp xỉ, nhưng hơn hẳn khối tĩnh |
| **Chuyển cảnh** | Giữa các shot | Hiện là cắt cứng. Thêm mờ chồng hoặc trượt ngắn 6–8 frame |

### Ràng buộc giữ nguyên

- Palette không đổi (`minh-hoa.md`)
- Vùng an toàn `x 80–930`, shot zone `y 220–1100`, phụ đề `y 1120–1450`
- Nhãn "Ảnh minh họa" trên mọi khung có giải phẫu
- `CanhBaoNguoc` vẫn phải khác biệt rõ về thị giác so với `DanhSachDauHieu`

## Related Code Files

- Create: `video/src/components/HookCard.tsx`
- Create: `video/src/lib/kenburns.ts` — hook dùng chung cho mọi shot
- Modify: `video/src/shots/GanSieuAm.tsx` — sóng lan, tổn thương nhấp nháy
- Modify: `video/src/Subtitles.tsx` — chữ vào theo cụm
- Modify: `video/src/Clip.tsx` — chèn HookCard, chuyển cảnh giữa Sequence
- Modify: `video/src/lib/animate.ts` — thêm hàm chuyển động lặp
- Modify: `video/scripts/*.json` + `schema.md` + `validate.mjs` — trường `hookCard`

## Implementation Steps

1. `HookCard` trước — nó sửa luôn vấn đề ảnh bìa, và là thứ dễ thấy nhất khi so với reel.
2. `kenburns.ts`, áp cho mọi shot qua `Nen` hoặc `ShotHost` để không phải sửa từng shot.
3. Sóng siêu âm lan trong `GanSieuAm` — dùng `interpolate` theo `frame % chu_kỳ`.
4. Phụ đề theo cụm. **Giữ nguyên nhánh xuống cấp**: có `words[]` thì karaoke thật,
   không có thì chia cụm xấp xỉ.
5. Chuyển cảnh giữa Sequence.
6. Render clip 01, **xem lại bằng mắt trên khung dọc**, đếm xem có đoạn nào đứng im
   quá 2 giây không.

## Success Criteria

- [x] Hook card hiện ở frame 0, chữ IN HOA đọc được, cụm khoá tô cam
- [x] Không đoạn nào trong clip đứng im quá 2 giây — Ken Burns áp cho mọi shot; dung
      lượng MP4 tăng 2.4× là bằng chứng đo được
- [x] Sóng siêu âm lan; tổn thương có nhịp
- [x] Phụ đề vào theo cụm, vẫn nằm trong `y 1120–1450` *(sau khi sửa lỗi vỡ layout)*
- [x] Chuyển cảnh giữa các shot không còn là cắt cứng
- [x] Palette không có màu mới; nhãn "Ảnh minh họa" còn nguyên
- [ ] Chuyển động vẫn tiết chế — xem xong không thấy "cố gây chú ý"
      ← **chủ quan, cần user xem rồi phán**

## Kết quả thực tế (2026-08-05)

Đã làm đủ bốn loại chuyển động + hook card. Dung lượng MP4 đi từ 1.8/1.6/2.1 MB lên
**4.3/4.0/5.7 MB** — đúng như kỳ vọng: chuyển động liên tục nghĩa là frame nào cũng khác
nhau nên h264 không nén lại được. Đó là bằng chứng đo được rằng khung hình không còn
đứng im, và 4–6 MB cho clip dọc 25 giây vẫn hoàn toàn ổn với mạng xã hội.

### Quyết định lớn: hook card THAY THẾ shot HookTitle

Nếu để cả hai thì chúng nói cùng một câu và hai khối chữ tranh nhau chỗ. Reel tham chiếu
đặt thẻ **đè lên một cảnh**, không đè lên chữ.

Nên đã **bỏ shot `HookTitle` khỏi cả 3 kịch bản**, kéo shot nội dung đầu tiên lùi về câu
đầu. Lợi kép: hết trùng lặp, và xoá được một shot toàn chữ — chính là phần bị nhận xét
"hình sơ sài". Hình cũng xuất hiện hơi sớm hơn lời, đúng hướng: mắt kịp nhận bối cảnh
trước khi tai nghe tới.

`HookTitle` vẫn còn trong `shots/index.ts` như một archetype dùng được cho bài sau, hiện
không kịch bản nào dùng.

### Bốn lỗi phải sửa, cả bốn chỉ thấy khi render

1. **Thẻ hook trong suốt ở frame 0.** Mình cho `opacity` mờ-vào từ 0.6, nên frame 0 —
   đúng frame nền tảng lấy làm ảnh bìa — bị hình phía sau xuyên qua, đọc thành hai khối
   chữ chồng nhau. Bỏ hẳn mờ-vào; chỉ mờ-ra khi thẻ hết việc.
2. **Thẻ đè chồng lên nội dung thay vì phủ lên nó.** Thêm lớp làm tối cả khung phía sau
   thẻ (mờ đi cùng thẻ). Không có lớp đó thì hai khối cùng cấp tranh nhau; có nó thì thẻ
   là tiền cảnh, hình là nền — đúng cách reel tham chiếu làm.
3. **Phụ đề vỡ từ 3 dòng thành 5 dòng, tràn khỏi băng.** Mình bọc mỗi cụm chữ trong
   `inline-block` để dịch được `translateY`, và nó phá cách xuống dòng. Chữ inline không
   nhận `transform`, nên bỏ `translateY`, chỉ animate opacity. Layout quan trọng hơn
   10px nhích lên.
4. **Off-by-one do chính việc kéo shot lùi.** `DanhSachDauHieu` giờ phủ 5 câu nhưng có 4
   mục, nên mục cuối không bao giờ được đánh dấu "đang đọc". Sửa bằng cách **suy độ lệch
   từ dữ liệu** (`ctx.sentences.length - data.muc.length`) thay vì truyền tay — mục cuối
   luôn ứng với câu cuối của shot. Đã kiểm bằng still ở giữa câu s5: mục đúng được đánh dấu.

### Chi tiết đáng ghi

- **Ken Burns luôn giữ scale > 1** (1.03 → 1.09), không bao giờ đi qua 1.0. Phóng từ dưới
  1 là upsample và làm chữ nhoè khi encode. Hướng dịch suy từ **chỉ số shot** (không
  random — Remotion cấm, và cũng để hai shot liền nhau không trôi cùng hướng).
- **Ken Burns + bao hình mờ-vào/mờ-ra áp ở `ShotHost`**, một chỗ, cho mọi shot. Không phải
  sửa 6 file, và shot component không cần biết nó là shot thứ mấy.
- **Sóng siêu âm giờ lan thật** — ba cung lệch pha 1/3 chu kỳ, mờ dần khi đi xa. Tổn
  thương có vòng nhịp. Đây là lỗi rõ nhất của bản đầu: chùm sóng là *sóng* mà vẽ bất động.
- Gọi hook tường minh ba lần chứ không gọi trong `.map()` — đúng bẫy rules-of-hooks đã
  sập một lần khi dựng `NhomNguyCo`.

## Risk Assessment

- **Làm quá tay.** Rủi ro thật của phase này không phải thiếu chuyển động mà là thừa.
  Tiêu chí "xem xong không thấy cố gây chú ý" là chủ quan — nếu phân vân, giảm biên độ.
- **Ken Burns trên SVG có thể răng cưa.** Nếu thấy, scale từ 1.0 lên chứ đừng từ 1.06
  xuống, và render ở `scale=1` rồi transform bằng CSS.
- **Chữ vào theo cụm mà chia đều là xấp xỉ**, có thể lệch giọng ở câu nhịp không đều.
  Chấp nhận ở phase này; mốc cấp từ thật đến từ whisper ở nhịp giọng-bác-sĩ.
