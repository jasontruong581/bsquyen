# Trạng thái dòng video bệnh dài 16:9 (bàn giao, 13/12/2026)

Bản ghi để mở phiên mới sau vài ngày. Không build ra site. Nhánh `ops/lich-hen-dang` không merge vào `main`.

## Đã xong, đã đẩy lên GitHub

| Video | Nhánh | PR | Release (mp4 Facebook 1080p) | Trạng thái |
|---|---|---|---|---|
| V022 tiểu đường | `feat/video-dai-tieu-duong` | #102 (KHÔNG MERGE) | `video-benh-tieu-duong` | Đã duyệt. Chờ chủ kênh xác nhận ngày 23/01/2027. |
| V023 viêm gan B | `feat/video-viem-gan-b` | #103 (KHÔNG MERGE, base là nhánh V022) | `video-viem-gan-b` | Đã duyệt bản cuối (nhạc CC BY đã nghe). Chờ xác nhận ngày 30/01/2027. |
| V024 gan nhiễm mỡ | `feat/video-gan-nhiem-mo` | chưa mở | chưa có | Đã dựng **bản thử** đầy đủ, chờ chủ kênh duyệt (thẻ "V024 Gan nhiễm mỡ: duyệt bản thử đầy đủ" trên bàn duyệt Reels). |

Bản YouTube 1440p (không phụ đề đốt) và tệp `.srt` của V022 và V023 nằm trên máy render, thư mục `out/` của từng video (không lên Release, không vào git).

## Quyết định đã chốt

- Hiệu ứng âm của V018–V023 giữ nguyên như đã duyệt (6 tiếng nguồn chưa rõ từ V001 trong V023: pop-01, pop-03, ding-01, ping-01, click-01, splash-01). Bản thay hiệu ứng nguồn rõ cho V023 còn ở nhánh cục bộ `wip/v023-sfx-ro-nguon` trên máy render (chưa đẩy), dùng lại nếu sau này cần.
- V024 chỉ dùng hiệu ứng nguồn rõ (tự tổng hợp hoặc ElevenLabs), có test cấm id nguồn chưa rõ và Mixkit.
- Nhạc V024 khác V023 ở mọi chương, đều CC BY (Kevin MacLeod), đã ghi công trong `post.json`: Ch0 Mystery Bazaar, Ch1–2 Clear Air, Ch3 Soaring, Ch4 SCP-x6x (Hopes), Ch5 Sincerely, Ch6 Reawakening, Ch7 Late Night Radio, Ch8 Clear Air. **Chưa ai nghe.**
- V024: 25 điểm y khoa đã duyệt; giọng đã duyệt; nói chung chung về thuốc ("bác sĩ quyết định"), không nêu tên máy đo, không thêm số liệu Việt Nam.
- Ngày đăng V024: mùng 5 Tết, thứ Tư 10/02/2027 19:30 (06/02 trùng mùng 1 Tết). Cửa sổ hẹn Facebook mở 13/01/2027.

## Việc còn lại (theo thứ tự)

1. **Chủ kênh duyệt bản thử V024** (hình, giọng, nhạc Ch0 và Ch7, ranh 4→5, các câu dựa trên EASL/AASLD ở c1-4, c4-4, c6-2, c7-2 đối chiếu `NGUON.md`). Điểm hình nhỏ còn lại: giây 65 đổi tờ giấy cắt cứng; c7-5/c7-6 bảng thưa; c8-1 nhãn "đo độ xơ cứng gan" xuống dòng; c5-1 ống mẫu chạm bảng hiệu; hạt đậu có thân giống bóng người nhỏ.
2. Sau khi duyệt: dựng bản cuối Facebook 1080p (~17–22 phút) rồi hậu kỳ âm thanh (loudnorm hai lượt ra WAV, giới hạn -3 dB, AAC 192k), YouTube 1440p (`--scale=1.3333333333333333`), `npm run srt -- V024`, tải Release `video-gan-nhiem-mo`, đẩy nhánh, mở PR "KHÔNG MERGE" (base `feat/video-viem-gan-b`), chạy thử `dang-reel.yml` (không bao giờ `dry_run=false` khi chưa được phép).
3. Chủ kênh xác nhận ngày đăng: V022 23/01/2027, V023 30/01/2027; dãy V025–V031 (ngày 13/02/2027 cũ chỉ cách V024 ba ngày, cần chốt lại, gợi ý mỗi tuần một video).
4. Cập nhật bảng `docs/lich-hen-dang-video.md` (cột "Được chạy thật" chuyển CÓ khi chủ kênh xác nhận) và đẩy `git push origin ops/lich-hen-dang:ops/lich-hen-dang`.
5. Hàng đợi tiếp theo: V025 tăng huyết áp, V026 đột quỵ, V027 dạ dày/H. pylori, V028 bệnh thận mạn, V029 ung thư gan hoặc đại trực tràng, V030 COPD và thuốc lá, V031 rối loạn mỡ máu. Xem `plans/261212-0656-y-tuong-video-benh-dai/`.

## Lịch hẹn đăng (xem bảng đầy đủ ở `lich-hen-dang-video.md`)

Máy NUC chạy việc hẹn lặp hằng ngày ~20:05 và đọc bảng đó. **Cron nhắc việc cũ chỉ sống trong phiên cũ và mất khi tắt phiên.** Mốc gần nhất: V016 mở cửa sổ 13/12/2026 (đăng 10/01/2027 19:30), rồi V018 16/12, V019 19/12, V020 22/12, V021 25/12, V022 26/12 (chờ xác nhận). Nếu việc hẹn trên NUC chưa chạy thì phải đăng tay bằng quy trình trong `lich-hen-dang-video.md`.

## Quy tắc nhớ

- Không merge PR video (#96, #97, #98, #101, #102, #103): merge có thể đăng trùng. Không push `main`.
- Commit conventional, không dòng AI (`Co-Authored-By`, `Claude-Session`, "Generated with Claude Code").
- Một tiến trình dựng nặng mỗi lúc (khoá `.render.lock`); PowerShell cho agent vì Bash tool hỏng.
- Kế hoạch, kịch bản, nguồn và hướng hình V024: `plans/261212-0730-video-gan-nhiem-mo/` (bản sao trong nhánh này); báo cáo từng khe nằm trong thư mục `plans/reports/` của máy render (chưa vào git).