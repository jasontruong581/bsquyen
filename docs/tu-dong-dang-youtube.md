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
`<slug>.srt`) trước mốc 17 ngày.** Thiếu một trong hai thì job **không đăng** (không rơi về bản Facebook đốt phụ đề): ghi cảnh báo kèm
lệnh cho máy render, và chỉ báo lỗi (mở issue) khi ngày đăng chỉ còn tối đa 3 ngày. Video quá hạn vẫn được đăng (công
khai sau 10 phút) và job báo lỗi để chủ kênh biết lịch bị lỡ. Video dài đăng **đúng ngày Facebook** (`ngay_yt` = `ngay_fb` khi đã bắt kịp).

## Thêm một video mới

1. Video đã có Release `video-<slug>` với `<slug>.mp4` (bước đưa video lên Release như mọi video).
2. Thêm một mục vào `youtube/lich-dang.json`: `id`, `slug`, `ngay_fb`, `loai` (`shorts` dọc ≤ 180 giây, hoặc `dai`
   ngang), `tieu_de` (≤ 70 ký tự, gây tò mò nhưng đúng nội dung), `mo_ta`, `the`, `bia` (chữ ảnh bìa), `duoc_chay`.
   `npm test` kiểm mọi quy tắc (mô tả dưới 3.000 ký tự, giới hạn của YouTube, ngày hợp lệ…).
3. Tạo và đẩy ảnh bìa: `node scripts/tao-anh-bia-youtube.mjs --slug=<slug> --len-release`.
4. **Video dài (bắt buộc):** máy render chạy `node scripts/tai-ban-youtube-len-release.mjs <slug>`: lệnh tìm bản YouTube 1440p
   không đốt phụ đề và file `.srt` trong `out/`, kiểm tra rồi đẩy lên Release với đúng tên `<slug>-youtube.mp4` và `<slug>.srt`.
   Hạn chót là sáng ngày `ngày đăng − 17`. Nên thêm mốc chương vào mục (`chuong`: `[["00:00","Mở đầu"],["01:10","…"],…]`, tối thiểu 3 mốc,
   mốc đầu `00:00`, cách nhau ≥ 10 giây): lấy từ `timeline.json`, hiện thành chương trên thanh tua của YouTube.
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

**Tình trạng token (02/01/2027):** secret `YOUTUBE_REFRESH_TOKEN` đã được cấp lại, có thêm quyền
`yt-analytics.readonly`; workflow này chạy thử với `dry_run` thành công. Chưa kiểm phần gọi YouTube Analytics.
Máy nào còn giữ `secrets/youtube-token.json` cũ thì file đó không có quyền mới: cần số liệu Analytics trên máy đó
thì chạy lại `npm run yt-token`.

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
