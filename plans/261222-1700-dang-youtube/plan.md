---
title: "Đăng video lên kênh YouTube @hieudungykhoa, cùng nhịp với Facebook"
description: "Tự động đăng video lên YouTube mỗi ngày một video để đuổi kịp lịch Facebook, rồi đăng cùng ngày. Tái dùng cách làm của repo videobds."
status: pending
priority: P2
branch: main
tags: [video, youtube, tu-dong-dang, oauth]
created: 2026-12-22
---

# Kế hoạch: đăng YouTube @hieudungykhoa

Trạng thái: chỉ là kế hoạch, chưa viết mã, chưa động vào kênh. Cách làm tham chiếu: repo `videobds` (`scripts/youtube-auth.mjs`, `youtube-token.mjs`, `youtube-upload.mjs`, `chay-job.ps1`, mục "Hai máy" trong `CLAUDE.md`).

## Kết quả mong muốn

- Mỗi ngày một video lên kênh, theo đúng thứ tự Facebook đã đăng, cho đến khi ngày YouTube bắt kịp ngày Facebook; từ đó mỗi video lên YouTube **cùng ngày** với Facebook.
- Chạy tự động, lỗi thì báo ra nơi chủ kênh thấy (lỗi im lặng là sự cố đã xảy ra ở videobds, gần ba tuần mới phát hiện).

## Ngoài phạm vi

- Không đổi quy trình Facebook, không merge PR video nào.
- Không làm playlist, bình luận CTA, số liệu YouTube trong đợt này (xem "Làm sau").

## Quy tắc xếp lịch

Xếp video theo thứ tự ngày đăng Facebook. Ngày YouTube của video thứ k:

`ngay_yt(k) = max(ngay_fb(k), ngay_yt(k-1) + 1 ngày)`

Giờ công khai cố định 17:30 giờ VN. Video upload ở trạng thái riêng tư kèm `publishAt`, nên có thể upload sớm hơn giờ công khai.

Ví dụ bắt đầu 26/12/2026 (V001 lên ngày 26/12): V001–V016 và V017 lên mỗi ngày một video, V016 ngày 11/01, **V018 ngày 13/01 trùng Facebook**, từ đó cùng ngày. Bắt đầu sớm hay muộn thì ngày bắt kịp dịch theo. V024 chưa được duyệt nên chưa vào lịch.

## Các pha

| Pha | Nội dung | Đạt khi |
|---|---|---|
| [1](phase-01-tai-khoan-va-thu-nghiem.md) | Chốt tài khoản OAuth, token, kiểm tra kênh, **thử một video để biết dự án Google có bị khoá riêng tư không** | **Xong 23/12**: video thử tự công khai đúng giờ, dự án không bị khoá |
| [2](phase-02-du-lieu-video-va-tai-san.md) | Bảng lịch và metadata YouTube cho từng video, đưa bản YouTube của video dài lên Release | **Bảng đã soạn** (`youtube/lich-dang.json`, 33 video, `duoc_chay: false` hết), chờ chủ kênh duyệt. Bản YouTube của video dài (1440p, `.srt`, ảnh bìa) chưa có: máy render chưa đẩy lên Release |
| [3](phase-03-script-upload.md) | Script upload, tính ngày, kiểm quy tắc độ dài, test | **Xong**: `scripts/dang-youtube.mjs`, `youtube-lich.mjs`, 14 test; kiểm bằng kênh thật (chỉ đọc), upload riêng tư, phụ đề, nhận diện theo thẻ |
| [4](phase-04-chay-tu-dong-va-tai-lieu.md) | Workflow chạy mỗi ngày, cảnh báo lỗi, tài liệu, chạy đuổi kịp | Hai tuần liên tiếp không lỗi, YouTube và Facebook cùng ngày |

Mỗi pha một PR riêng (không push `main`).

## Rủi ro chính

| Rủi ro | Giảm thiểu |
|---|---|
| Dự án Google chưa qua kiểm duyệt thì YouTube khoá video tải bằng API ở chế độ riêng tư, `publishAt` không công khai được | Thử ở pha 1 trước khi viết gì thêm. Dùng lại dự án Google của videobds nếu nó đã được duyệt. Nếu chưa: nộp mẫu "Audit and Quota Extension" và trong lúc chờ dùng phương án tải qua YouTube Studio |
| Refresh token hết hạn sau 7 ngày | Màn hình đồng ý OAuth phải ở trạng thái In production |
| Upload nhầm kênh | Script kiểm channel id của token khớp id kênh @hieudungykhoa trước mỗi lần upload |
| Tiêu đề trên 100 ký tự hoặc mô tả trên 5.000 byte làm hỏng cả lô (đã xảy ra ở videobds) | Kiểm trong test; video lỗi chỉ bị bỏ qua kèm cảnh báo, không chặn video khác |
| Kênh mới chưa xác minh số điện thoại: không tải ảnh bìa riêng, giới hạn số video 24 giờ | Chủ kênh xác minh điện thoại ở pha 1; trần 6 video mỗi 24 giờ như videobds |
| Nội dung y tế (YMYL) | Tiêu đề, mô tả đi theo caption đã duyệt: không nêu tên bác sĩ, không hứa hẹn kết quả, có dòng "thông tin tham khảo" |

## Cần chủ kênh trả lời trước khi làm

1. Client ID và secret đang nằm ở đâu (xem pha 1, mục Phát hiện)?
2. Dự án Google Cloud nào: dùng lại dự án của videobds hay dự án mới?
3. Đồng ý giờ công khai cố định 17:30 cho mọi video, và ngày bắt đầu đuổi kịp?

## Làm sau

Playlist, bình luận CTA từ kênh, số liệu YouTube vào báo cáo tháng (đã có sẵn mã mẫu ở videobds: `youtube-playlist.mjs`, `youtube-binh-luan.mjs`, `theo-doi.mjs`).
