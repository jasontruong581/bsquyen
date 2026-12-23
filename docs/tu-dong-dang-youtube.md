# Tự động đăng video lên YouTube (@hieudungykhoa)

Mỗi ngày lúc 09:07 giờ VN, GitHub Actions đăng sẵn các video có "ngày YouTube" trong **17 ngày tới** (biến
`DANG_SAN_NGAY` trong workflow), tối đa 6 video mỗi lần: upload ở chế độ riêng tư kèm hẹn công khai lúc 17:30 đúng ngày của video, nên YouTube tự công khai đúng
giờ. Đăng sẵn như vậy giúp một ngày job lỗi cũng không làm lỡ video. Không cần máy bật hay task scheduler nào.
Chạm giới hạn upload 24 giờ của YouTube thì job dừng và lần sau làm tiếp; chỉ báo lỗi khi video của chính ngày
hôm nay (hoặc đã quá hạn) chưa lên được.

- Workflow: `.github/workflows/dang-youtube.yml`
- Script: `scripts/dang-youtube.mjs` (lịch và kiểm quy tắc ở `scripts/youtube-lich.mjs`)
- Lịch, tiêu đề, mô tả, thẻ, chữ ảnh bìa: `youtube/lich-dang.json`
- Ảnh bìa: `scripts/tao-anh-bia-youtube.mjs`

## Lịch

`ngày YouTube = max(ngày Facebook, ngày YouTube của video trước + 1 ngày)`, xếp theo ngày Facebook, bắt đầu từ
`bat_dau` trong bảng. YouTube chạy mỗi ngày một video cho đến khi bắt kịp Facebook, từ đó trùng ngày Facebook.
Xem lịch đã tính và video nào đã có trên kênh: `npm run yt-dang -- --list`.

Mỗi lần chạy chỉ đăng video **đã duyệt** (`duoc_chay: true`), **chưa có trên kênh** (nhận diện bằng thẻ
`bsq-<slug>` gắn trên mỗi video) và có ngày YouTube từ hôm nay đến 17 ngày tới. Video đã đăng sẵn không tự cập nhật
khi sửa bảng: chạy `npm run yt-dang -- --dong-bo` (thêm `--dry-run` để xem trước) để cập nhật tiêu đề, mô tả, thẻ của video đã
đăng cho khớp bảng. Lệnh chỉ đụng trường `snippet`, giờ hẹn công khai giữ nguyên; sửa tay trong Studio sẽ bị ghi đè. **Video dài phải có bản YouTube trên Release (`<slug>-youtube.mp4`,
`<slug>.srt`) trước mốc 17 ngày**; chưa có thì job đăng tạm bản Facebook đốt phụ đề. Video quá hạn vẫn được đăng (công
khai sau 10 phút) và job báo lỗi để chủ kênh biết lịch bị lỡ.

## Thêm một video mới

1. Video đã có Release `video-<slug>` với `<slug>.mp4` (bước đưa video lên Release như mọi video).
2. Thêm một mục vào `youtube/lich-dang.json`: `id`, `slug`, `ngay_fb`, `loai` (`shorts` dọc ≤ 180 giây, hoặc `dai`
   ngang), `tieu_de` (≤ 70 ký tự, gây tò mò nhưng đúng nội dung), `mo_ta`, `the`, `bia` (chữ ảnh bìa), `duoc_chay`.
   `npm test` kiểm mọi quy tắc (mô tả dưới 3.000 ký tự, giới hạn của YouTube, ngày hợp lệ…).
3. Tạo và đẩy ảnh bìa: `node scripts/tao-anh-bia-youtube.mjs --slug=<slug> --len-release`.
4. Video dài: nếu có bản YouTube (1440p, không đốt phụ đề) thì đẩy thêm lên cùng Release với đúng tên
   `<slug>-youtube.mp4` và `<slug>.srt`; không có thì dùng tạm bản Facebook.
5. Đặt `duoc_chay: true` sau khi chủ kênh duyệt tiêu đề và mô tả (nội dung y tế công khai).

Muốn đăng sớm hơn lịch (vd đăng sẵn cả đợt): `npm run yt-dang -- --den-ngay=2027-01-10 --toi-da=6` chạy trên máy có
`secrets/youtube-token.json`, hoặc chạy tay workflow với `den_ngay` và `toi_da`. Tối đa 6 video mỗi lần chạy, và kênh mới chỉ nhận khoảng 6 video mỗi 24 giờ (xem mục sự cố).

## Chuẩn bị một lần

Bốn secret trong repo (Settings → Secrets and variables → Actions):

| Secret | Lấy ở đâu |
|---|---|
| `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET` | OAuth client loại **Desktop app** trong Google Cloud Console (đang để ở `.env` trên máy chủ kênh) |
| `YOUTUBE_REFRESH_TOKEN` | `npm run yt-token` (chọn đúng kênh @hieudungykhoa), giá trị ở `secrets/youtube-token.json` |
| `YOUTUBE_CHANNEL_ID` | `UCKqbhQ8hydH6MNJNyDfDzZQ`: script dừng nếu token không thuộc kênh này |

`.env` và `secrets/` đã nằm trong `.gitignore`; không bao giờ commit chúng. Màn hình đồng ý OAuth phải ở trạng thái
**In production**, nếu để Testing thì refresh token hết hạn sau 7 ngày.

## Chạy tay

Actions → **Đăng video lên YouTube** → Run workflow. Mặc định `dry_run` bật (chỉ in video sẽ đăng); phải tự tắt
mới upload thật. Input: `slug`, `den_ngay`, `toi_da`, `anh_bia`.

## Khi có sự cố

Job tự chạy lỗi thì mở issue `[job-loi] dang-youtube` (có link lần chạy); lần sau chạy không lỗi issue tự đóng.

| Triệu chứng | Nguyên nhân và cách xử lý |
|---|---|
| `invalid_grant` khi đổi token | Refresh token bị thu hồi hoặc hết hạn: kiểm màn hình OAuth đang In production, chạy lại `npm run yt-token` và cập nhật secret `YOUTUBE_REFRESH_TOKEN` |
| `Token thuộc kênh …, không phải kênh định đăng` | Token cấp nhầm kênh: chạy lại `npm run yt-token`, chọn đúng @hieudungykhoa |
| Cảnh báo "Kênh chưa được bật ảnh bìa riêng" (403) | Kênh chưa xác minh điện thoại. Video vẫn lên, chưa có ảnh bìa riêng. Xác minh trong YouTube Studio rồi chạy `anh_bia` (hoặc `npm run yt-dang -- --anh-bia`) để đặt bù |
| `... quá hạn` | Lịch bị lỡ nhịp (job không chạy hoặc lỗi nhiều ngày). Video vẫn được đăng; nếu muốn dời lịch các video chưa đăng thì ghi đè `ngay_yt` trong bảng |
| `uploadLimitExceeded` | YouTube giới hạn số video mỗi 24 giờ của kênh mới. Đo ngày 23/12/2026: 6 video lên được, video thứ 7 trong 24 giờ bị từ chối. Script dừng ngay, chờ khoảng 24 giờ rồi chạy lại, đừng chạy lại liên tục. Job hằng ngày (1 video/ngày) không chạm giới hạn này |
| Video lên trùng | Danh sách kênh cập nhật chậm khoảng 20–60 giây sau mỗi lần upload. Không chạy hai lần liên tiếp; workflow đã xếp hàng để không chồng lên nhau |

Hạn mức API: mỗi video tốn khoảng 1.600 trên 10.000 đơn vị mỗi ngày, một video mỗi ngày dùng khoảng 16%.
