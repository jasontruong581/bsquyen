# V056 "Ung thư máu": chuẩn bị đăng (31/12/2026)

Chưa đăng, chưa hẹn, chưa tạo Release, không PR, không merge. Chỉ push hai nhánh git. Còn chờ bác sĩ xác nhận.

## Việc cần quyết trước: ngày 05/01 trên YouTube đã có video

- Theo bảng lịch, **V011 (lap-gan) đã nằm ở 05/01 lúc 17:30 trên YouTube**. Job hằng ngày đã đăng sẵn tới V020 (17/01), nên tôi suy ra V011 đã được hẹn trên kênh (chưa kiểm trực tiếp trên YouTube).
- Test của repo quy định mỗi ngày một video. Tôi giữ đúng ngày chủ kênh đã chốt (`ngay_yt: 2027-01-05`), nên `npm test` trên `feat/youtube-v056` đạt **121/122**, lỗi "V056 không sau V014". Tôi không sửa test. Commit đã được push ở trạng thái này.
- Tôi cũng ghi `ngay_yt: 2027-01-09` cho V015 để bảng giữ đúng ngày V015 đang hẹn (nếu không bảng tự tính lại thành 07/01).
- Nếu bỏ hai dòng `ngay_yt` thì test theo luật cũ sẽ tính V056 vào 09/01, V015 thành 10/01, V016 thành 11/01. Ngày 09/01 thực tế cũng đã có V015 trên kênh.

Lựa chọn cho chủ kênh:
1. **Giữ 05/01** (hai video cùng giờ hôm đó): đăng bằng cách chạy tay workflow từ nhánh, như mục "Lệnh" dưới đây, không cần merge. Khi muốn merge thì phải quyết việc nới test.
2. **Đổi giờ hoặc ngày YouTube**: cần sửa bảng, và có thể cả test.

## Đã làm

| Sản phẩm | Vị trí (dưới `D:\Project\bsquyen\.worktrees\`) | Ghi chú |
|---|---|---|
| Bản Facebook | `v056\video\V056 - 2026-12-25 - ung-thu-mau\out\ung-thu-mau.mp4` | Bản sao của `v056-day-du-facebook-1080p.mp4` (cùng mã băm, 504,733 s, 1920x1080, 258 MB). Không render lại. |
| Bản YouTube | cùng thư mục, `v056-day-du-youtube-1440p.mp4` | 2560x1440, 473 MB, dựng bằng `render:seek` |
| Phụ đề | cùng thư mục, `v056-day-du-youtube.srt` | 291 dòng, theo mốc đã chèn quãng lặng (`moc.ts`) |
| Ảnh bìa | `yt-v056\youtube\anh-bia\ung-thu-mau-poster.jpg` | Mặt cắt xương và tủy, chữ "UNG THƯ MÁU / DẤU HIỆU CẦN BIẾT", không có người |
| Mục YouTube | `yt-v056\youtube\lich-dang.json` | Nhánh `feat/youtube-v056`, commit 833af3a, `duoc_chay: false` |
| Nhánh video | `feat/video-v056-ung-thu-mau`, commit 3b2b47e | `ngay_dang: 2027-01-05`, sửa mục 12 của `NGUON.md`; đã push cả 3a96b37. `chi-phi.json` để nguyên, chưa commit. |

`out\khung-hinh.jpg` và `poster.jpg` nay là của bản 1440p; ảnh của bản 1080p lưu ở `khung-hinh-facebook.jpg` và `poster-facebook.jpg`. Đừng xoá hai worktree trước khi đăng.

Repo không có `npm run srt` trên nhánh này. Tôi dùng script tạm, gọi `toSrtTheoCum` của nhánh V038 trên timeline đã dời.

## Kiểm tra bản 1440p

| Kiểm tra | Kết quả |
|---|---|
| Độ dài hình / tiếng | 504,7333 s / 504,7337 s, 15142 khung |
| Độ to / đỉnh | -14,0 LUFS / -1,7 dBFS (true peak) |
| Khung đen / trắng | quét đủ 15142 khung (thu về 320 px): 0 đoạn đen, 0 khung trắng |
| Khung trễ | 60 s đầu so với Remotion cùng tỉ lệ: 0/1800, SSIM 0,9888 (thấp nhất 0,9807) |
| Xem hình | đã xem `khung-hinh.jpg` (mỗi 3 s, cả video), không thấy bất thường |
| SRT so với tiếng | Whisper tại 0, 33, 113, 228, 409, 460, 488 s: trung vị độ lệch đầu dòng từ -0,18 đến +0,06 s, lớn nhất 0,33 s |

`npm test` trên nhánh YouTube: 121/122 (lỗi nêu trên). Trước khi ghim ngày: 122/122.

**Chạy thử YouTube bằng script thật: chưa làm được.** Script báo thiếu `YOUTUBE_CLIENT_ID`/`SECRET` dù đã nạp `.env` của thư mục chính bằng `--env-file` (tôi không mở tệp). Thay vào đó tôi chạy thử ngoại tuyến bằng chính hàm của `youtube-lich.mjs`: mục hợp lệ, công khai 05/01 17:30, tiêu đề 38 ký tự, mô tả 1256 ký tự; `duoc_chay: false` thì không được chọn.

**Chạy thử Facebook (trên máy, không gọi Facebook): đạt.** Giờ hẹn 17:30 05/01/2027, 504,7 s nên đăng qua `/videos`.

## Lệnh sau khi bác sĩ xác nhận (PowerShell)

Nếu bác sĩ yêu cầu sửa số liệu hoặc lời thì dừng: phải đọc giọng và render lại, các tệp trên không còn dùng được.

**Bước 1, đẩy lên Release (repo công khai).** Nên xong trong ngày 04/01.

```powershell
Set-Location D:\Project\bsquyen\.worktrees\v056
node scripts/tai-video-len-release.mjs ung-thu-mau
node scripts/tai-ban-youtube-len-release.mjs ung-thu-mau
Set-Location D:\Project\bsquyen\.worktrees\yt-v056
node scripts/tao-anh-bia-youtube.mjs --slug=ung-thu-mau --len-release
```

**Bước 2, Facebook.** Chạy chậm nhất **17:00 ngày 05/01** (script từ chối khi còn dưới 10 phút, và còn phải tải tệp 258 MB).

```powershell
gh workflow run dang-reel.yml --ref feat/video-v056-ung-thu-mau -f slug=ung-thu-mau -f gio_hen="2027-01-05 17:30" -f dry_run=true
gh run list --workflow dang-reel.yml --limit 1
gh run view <id> --log    # kiểm caption và giờ 17:30 05/01
gh workflow run dang-reel.yml --ref feat/video-v056-ung-thu-mau -f slug=ung-thu-mau -f gio_hen="2027-01-05 17:30" -f dry_run=false
```

Chỉ chạy thật một lần. Xong thì thêm `"da_hen": "<video_id>"` vào `post.json` trên nhánh rồi push.

**Bước 3, YouTube (không merge).** Nên chạy trong ngày 04/01, để YouTube kịp xử lý bản 1440p. Muộn nhất 17:00 ngày 05/01; chạy sau 17:20 thì video công khai trễ hơn 17:30.

```powershell
Set-Location D:\Project\bsquyen\.worktrees\yt-v056
# sửa "duoc_chay": false thành true ở mục V056 trong youtube\lich-dang.json
git commit -am "feat(youtube): enable scheduling for V056 after doctor confirmation"
git push
gh workflow run dang-youtube.yml --ref feat/youtube-v056 -f slug=ung-thu-mau -f dry_run=true
gh workflow run dang-youtube.yml --ref feat/youtube-v056 -f slug=ung-thu-mau -f dry_run=false
```

Đường khác là merge `feat/youtube-v056` để job hằng ngày tự đăng. Không nên: test đang lỗi, và job hẹn 09:07 nhưng ba ngày gần đây chạy khoảng 16:13–16:24 giờ VN, sát giờ công khai.

## Những điểm khác có thể cản ngày 05/01

- Bảng hẹn trên `ops/lich-hen-dang` không có dòng V056, nên máy NUC sẽ không tự hẹn. Phải hẹn tay theo bước 2.
- Facebook: ngày 05/01 nằm trong giới hạn 28 ngày, không thấy gì cản.

## Cần bác sĩ xác nhận

- Số liệu chương 1: tuổi trung vị khi chẩn đoán khoảng 68 (SEER); hơn 480.000 ca bạch cầu mới trên thế giới năm 2022 (số này mới lấy qua tóm tắt tìm kiếm); gần 8.000 ca ung thư huyết học mới ở Việt Nam năm 2024 (cộng tay bốn dòng GLOBOCAN).
- Các mục 1–11 của "Cần bác sĩ xác nhận" trong `NGUON.md`.

## Ghi chú nhỏ

`NGUON.md` mục "Âm thanh" ghi nhạc chương 5 là `deep-blue-ambient-piano`, nhưng bản đã duyệt dùng `sirens-in-darkness`. Cả hai đều CC0 nên không ảnh hưởng ghi công. Tôi chưa sửa dòng này.
