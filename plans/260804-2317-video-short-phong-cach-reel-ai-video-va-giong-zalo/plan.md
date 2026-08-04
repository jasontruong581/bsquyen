---
title: "Video short phong cach reel - AI video va giong Zalo"
description: "Đổi phong cách video short sang kiểu reel: giọng Zalo miền Nam, hook card, chuyển động liên tục, và shot AI sinh qua Google Flow. Remotion thành lớp lắp ghép."
status: pending
priority: P1
effort: "3-4d"
tags: [video, remotion, ai-video, marketing]
created: 2026-08-04
blockedBy: []
---

# Video short phong cach reel - AI video va giong Zalo

## Overview

Plan trước (`260803-0036-video-shorts-nhip-a-pilot`) đã dựng xong pipeline và ra 3 clip
chạy được. **User xem và bác bỏ về mặt hình ảnh:**

1. Hình minh họa sơ sài, không thu hút
2. Giọng đọc đều, dễ gây buồn ngủ
3. Muốn giống reel <https://www.facebook.com/reel/901857555551859>

Plan này sửa cả ba. Nó **không đập đi** plan trước: hợp đồng `timing.json`, bảng shot,
lớp phụ đề, validator kịch bản, pipeline render đều giữ nguyên. Cái đổi là **nguyên liệu
hình** và **nguồn giọng**.

## Phân tích reel tham chiếu (đo thực tế 2026-08-04)

| | |
|---|---|
| Thời lượng | **24.4 giây** (clip hiện tại: 29–34s) |
| Khung | 9:16, không có text track → phụ đề burn-in |
| Tương tác | 174K reaction · 1.6K comment · 7.7K share |
| Kỹ thuật hình | **AI sinh video 3D kiểu Pixar** — nhân vật người CGI + đồ vật nhân hoá có mắt/miệng/tay |
| Cấu trúc chữ | **Hook card burn-in ở đầu** (khung trắng bo góc, viền gạch nhịp, IN HOA, cụm khoá tô vàng). Các frame sau không có phụ đề |
| Nhân vật | Nhất quán qua nhiều cảnh — phần khó nhất, cần ảnh tham chiếu |

Ba thứ mình đang thiếu so với nó: **hook card**, **chuyển động liên tục**, **nhịp nhanh**.

## Điều chỉnh một phán đoán cũ

Ở brainstorm ban đầu mình loại AI sinh video vì "giải phẫu do AI vẽ hay sai". Lý do đó
**vẫn đúng và vẫn được giữ** — nhưng nó chỉ áp cho *hình giải phẫu*, còn mình đã loại
cả *cảnh sinh hoạt có cảm xúc*, là đúng vùng AI mạnh. Đó là loại quá rộng.

Kiến trúc mới phân vai theo đúng ranh giới đó:

| Nội dung | Ai dựng | Vì sao |
|---|---|---|
| Cảnh bối cảnh/cảm xúc (người, gia đình, phòng khám) | **AI (Flow)** | Chỗ AI mạnh, và không có dữ kiện y khoa nào để sai |
| Giải phẫu, con số, khung cảnh báo ngược | **Remotion vẽ tay** | Sai một chi tiết là sai chuyên môn dưới tên bác sĩ |
| Hook card, phụ đề, outro, toàn bộ timing | **Remotion** | Cần tất định và khớp mốc giọng |

## Quyết định đã chốt

| # | Quyết định | Căn cứ |
|---|---|---|
| 1 | Giọng **Zalo TTS, speaker_id 1 (South women 1)** | Đo: 24.23s ở speed 1.0 — trùng nhịp reel tham chiếu |
| 2 | **Speed 1.0**, không đẩy lên 1.2 | 1.0 đã nhanh hơn edge-tts 1.20×, đúng thứ user muốn. 1.2 ra 19.2s (1.51×) — quá nhanh cho nội dung ung bướu |
| 3 | Sinh video qua **Google Flow (thủ công)**, không qua API | User chọn dùng theo gói. Credit của gói là Flow credit, không dùng được cho API |
| 4 | **Dùng Flow free tier trước** (50 credit/ngày), mua AI Pro sau khi bác sĩ chốt phong cách | Không trả tiền cho phong cách chưa được duyệt |
| 5 | Dựng **cả hai phong cách** để bác sĩ chọn | User quyết. Chi phí vòng đầu gấp đôi nhưng quyết định dựa trên thứ xem được |
| 6 | Remotion nhúng MP4 bằng `<OffthreadVideo>` | Giữ nguyên lớp lắp ghép và timing đã có |

## Chi phí

Nhu cầu: 6 clip/tháng × 3 shot × 3–4 lần thử ≈ **60 lượt sinh/tháng**.

| Gói | Credit | Đủ không |
|---|---|---|
| Flow free | 50/ngày ≈ 1.500/tháng | Đủ cho giai đoạn thử nghiệm |
| **Google AI Pro $19.99** | 1.000 → ~100 Lite / ~50 Fast | **Đủ.** Đây là mức nên mua |
| Ultra | 10.000–25.000 | Thừa xa |

## Ràng buộc YMYL — thêm hai điều cho AI video

Giữ nguyên toàn bộ mục YMYL của plan trước, cộng:

- **Không để AI sinh hình giải phẫu.** Gan, khối u, đầu dò, quy trình thủ thuật — vẽ tay
  bằng SVG như cũ. AI chỉ dựng người và bối cảnh.
- **Mắt người duyệt từng khung AI trước khi ghép.** Việc sinh video là thủ công qua Flow
  nên điều này xảy ra tự nhiên — đừng tự động hoá mất nó.
- Nhân vật AI **không được mặc blouse trắng đóng vai bác sĩ đưa lời khuyên**, và không
  được dựng cảnh gợi ý kết quả điều trị. Bác sĩ thật là bác sĩ Quyên, không phải nhân vật.

## Goals

| # | Goal | Priority |
|---|------|----------|
| 1 | Clip 01 dựng lại theo phong cách reel, ~24 giây | P1 |
| 2 | Hai biến thể phong cách (người thật 3D / nhân hoá) để bác sĩ so | P1 |
| 3 | Giọng Zalo miền Nam thay edge-tts, hợp đồng `timing.json` không đổi | P1 |
| 4 | Hook card + chuyển động liên tục, áp cho mọi clip kể cả không dùng AI | P1 |
| 5 | Không tiêu đồng nào trước khi bác sĩ chốt phong cách | P2 |

## Phases

| # | Phase | Status |
|---|-------|--------|
| 1 | [Phase 1: Giong Zalo TTS](./phase-01-giong-zalo-tts.md) | Pending |
| 2 | [Phase 2: Hook card va chuyen dong lien tuc](./phase-02-hook-card-va-chuyen-dong-lien-tuc.md) | Pending |
| 3 | [Phase 3: Ha tang nhung AI video](./phase-03-ha-tang-nhung-ai-video.md) | Pending |
| 4 | [Phase 4: Sinh 2 phong cach qua Flow](./phase-04-sinh-2-phong-cach-qua-flow.md) | Pending |
| 5 | [Phase 5: Bac si chon phong cach](./phase-05-bac-si-chon-phong-cach.md) | Pending |

Phụ thuộc: 1 → 2 → 3 → 4 → 5. Phase 1 và 2 **miễn phí và cải thiện được ngay** kể cả
nếu sau đó bác sĩ từ chối AI video — nên làm trước, không chờ quyết định nào.

## Bảo mật

API key Zalo đã lộ trong transcript hội thoại ngày 2026-08-04. **Phải thu hồi và tạo key
mới** sau khi thử nghiệm xong. Key đọc từ biến môi trường `ZALO_TTS_KEY`, không bao giờ
ghi vào file được commit. `.gitignore` đã chặn `.env` và `.env.*`.

## Success Criteria

- [ ] Clip 01 mới dài 23–26 giây, giọng Zalo South women 1
- [ ] Có hook card ở đầu, đọc được ở frame 0
- [ ] Không khung nào đứng im quá 2 giây
- [ ] Hai biến thể phong cách render được, chỉ khác nhau ở các shot AI
- [ ] Khung giải phẫu và khung cảnh báo ngược vẫn do Remotion vẽ, không phải AI
- [ ] `timing.json` giữ nguyên hợp đồng — đổi producer không sửa renderer
- [ ] `npm run build` ở root vẫn sạch, không MP4/audio/key nào lọt vào git
- [ ] Bác sĩ xem hai biến thể và chọn được một

## Rủi ro

| Rủi ro | Mức | Xử lý |
|---|---|---|
| Nhân vật AI không nhất quán giữa các shot | **Cao** | Đây là phần khó nhất. Dùng ảnh tham chiếu (Veo nhận tối đa 3). Nếu vẫn trôi, cắt xuống 1–2 shot AI/clip và để Remotion gánh phần còn lại |
| Phong cách nhân hoá bị bác sĩ đánh giá là xem nhẹ bệnh | Trung bình | Chính là lý do phase 5 tồn tại. Biến thể "người thật 3D" là phương án lùi có sẵn |
| Sinh thủ công qua Flow không scale khi lên 10+ clip/tháng | Trung bình | Chấp nhận ở giai đoạn này. Nếu nhịp tăng, xét lại chuyện trả API |
| Giọng Zalo free tier giới hạn request/ngày | Thấp | Mỗi clip ~9 request. Chưa gặp giới hạn khi thử. Có retry sẵn |
| Ghép video AI với hình vẽ tay bị lệch tông | Trung bình | Chốt bảng màu và ánh sáng trong prompt; hình vẽ tay giữ nguyên palette hiện có |

## Open Questions

1. Speed giọng cuối cùng — chờ user nghe 3 file mẫu đã gửi rồi chốt (1.0 hay 1.1).
2. Nhạc nền: reel tham chiếu có "original audio". Chưa quyết, vẫn để mở như plan trước.

## Liên quan

Nối tiếp `plans/260803-0036-video-shorts-nhip-a-pilot-bai-tam-soat-ung-thu-gan/`
(4/5 phase xong). Plan đó vẫn là nguồn tham chiếu cho hợp đồng dữ liệu, ràng buộc YMYL,
và các bẫy kỹ thuật đã ghi (font data URI, `spawnSync shell: true`, frame 0).
