# CLAUDE.md

Website giới thiệu **BS.CKI Hạnh Quyên** — chuyên khoa Ung bướu & Chăm sóc giảm nhẹ.
Static site + Eleventy v3 (chỉ cho mục Kiến thức), deploy Vercel tại `bsquyen.vercel.app`.
Domain đã chốt: **bsquyen.com** (chưa mua — khi trỏ xong, chạy checklist đổi domain trong
`docs/website-placeholders-and-deploy-guide.md`).

## Lệnh

- `npm run build` — build Eleventy → `_site/`
- `npm run dev` — dev server có watch, dùng để preview output đã build
- `npm test` — test các script trong `scripts/` (giờ đăng Facebook, caption, bot duyệt PR, báo cáo tháng, quy tắc công cụ tầm soát); chạy tự động trên mọi PR (`.github/workflows/kiem-tra.yml`)

## Cấu trúc

- `index.html` + `css/` + `js/` + `assets/` — **bản chính thức** (phiên bản "Ấm áp"), được index
- `demo/`, `landing-mix/`, `landing-page-bundle/` — bản demo cho khách hàng, gắn `noindex` — **giữ lại, đừng xóa**
- `kien-thuc/*.md` — bài viết Kiến thức; layout ở `_includes/layouts/bai-viet.njk`, partials header/footer dùng chung
- `kien-thuc/chu-de.njk` + `_data/chuDe.js` — sinh 6 trang lọc `/kien-thuc/chu-de/<slug>/` từ bộ tag cố định
- `sitemap.njk` — sitemap tự sinh khi build (bài mới tự vào, kèm lastmod); trang lọc chủ đề chưa đưa vào (còn mỏng)
- `llms.njk` — sinh `llms.txt` khi build (bản đồ nội dung cho LLM, bài mới tự vào); đừng sửa `llms.txt` trong `_site/`
- `bsquyen/` — ảnh chân dung bác sĩ
- Kênh YouTube @hieudungykhoa: lịch, tiêu đề, mô tả, thẻ, chữ ảnh bìa của từng video ở `youtube/lich-dang.json`; job `dang-youtube.yml` mỗi ngày đăng sẵn video trong 17 ngày tới, hẹn công khai 17:30 — cách thêm video, sự cố ở `docs/tu-dong-dang-youtube.md`. Lệnh: `npm run yt-dang -- --list|--dry-run`, ảnh bìa `node scripts/tao-anh-bia-youtube.mjs`. `.env` và `secrets/` chứa OAuth client/token, đã git-ignore, **không bao giờ commit**.
- Báo cáo kênh: sáng thứ Hai `bao-cao-kenh.yml` mở issue "Báo cáo kênh tuần …" (YouTube Analytics + Facebook cùng một video, tiến độ kiếm tiền) — `docs/bao-cao-kenh.md`.
- Đo lường: Umami (`_includes/partials/do-luong.njk` + bản sao trong `index.html`, listener `js/do-luong.js`) — sự kiện và quy tắc ở `docs/do-luong.md`. Không gửi dữ liệu cá nhân lên analytics.
- Trang bài tự sinh (lúc build, trong `eleventy.config.js`): id cho mọi `##`, mục lục (≥4 mục), thời gian đọc, 3 bài liên quan cùng chủ đề. Nút chia sẻ ở `js/chia-se.js`
- Tìm kiếm `/kien-thuc/`: `js/tim-kiem.js` + chỉ mục `kien-thuc/tim-kiem.json.njk`, **tự hiện khi vượt 15 bài** (`_data/timKiem.js`); thử sớm bằng `$env:NGUONG_TIM_KIEM=0; npm run build` (PowerShell)
- Công cụ "Tôi nên tầm soát gì?" `/cong-cu/tam-soat/` (menu "Công cụ"): trang `cong-cu/tam-soat.njk`, quy tắc `js/tam-soat-quy-tac.js` — **chỉ theo bảng bác sĩ đã duyệt** ở `docs/quy-tac-cong-cu-tam-soat.md`; test so chữ trong code với bảng, sửa bảng thì sửa code cùng PR. Câu trả lời không rời trình duyệt.
- `video/` — pipeline dựng video dọc (Remotion, có `package.json` riêng, không build ra site): mỗi video một thư mục `video/V001 - 2026-11-25 - <slug>/` gồm `script.json` (lời đọc, khối `phat_am` đổi chữ viết tắt sang phiên âm cho TTS), `post.json` (có `id` và `slug`; hẹn tay từ nhánh thì thêm `da_hen` = id video Facebook trước khi merge để job không hẹn trùng), `canh/*.tsx` (hình riêng) và `out/` (ignore). Trong `video/` chạy `npm run voice -- V001` (nhận id hoặc slug; giọng VieNeu, cần biến môi trường `VIENEU_PYTHON`) rồi `npm run render -- V001` → `<thư mục video>/out/<slug>.mp4` + `khung-hinh.jpg` + `poster.jpg`; `npm test` chạy test phát âm và test danh mục nhạc/SFX; `npm run typecheck` kiểm kiểu, tự bỏ qua lỗi thiếu `public/<slug>/timeline.json` của video chưa đọc giọng trên máy (file đó do `npm run voice` sinh, git bỏ qua). Phần dùng chung ở `video/src/common/` (đã theo vùng an toàn Reels, `layout.ts`). Giọng điệu và ranh giới YMYL của video: `docs/video-giong-dieu.md`. Nhạc nền và SFX (chọn bài, ghi công, không lặp): `docs/video-nhac-sfx.md`. Render, kiểm tra và quy trình sau duyệt của video dài 16:9: `docs/video-dai-render.md` (cách chính là `npm run render:seek`, Remotion là dự phòng). Tự đánh giá video đã dựng (chép lời so với kịch bản, giọng/nền, độ to, nhịp hình, ảnh để xem): `npm run danh-gia -- <mp4> <thư mục video>`, cách cài và ngưỡng ở `docs/video-tu-danh-gia.md`
- `plans/` — plan đang chạy (không build ra site)

## Quy trình bài viết Kiến thức (QUAN TRỌNG)

- **Viết bài mới: dùng skill `bai-kien-thuc`** (`.claude/skills/bai-kien-thuc/`) — đã mã hoá
  cấu trúc, văn phong, ràng buộc YMYL và script tạo ảnh OG của các bài đã publish.
  Không dùng `/ckm:write:good` cho việc này (tốn >120k token/bài vì fan-out subagent).
- Mục tiêu 50–100 bài, ~2 bài/tháng. **Mỗi bài = 1 PR riêng** → bác sĩ duyệt nội dung trên Vercel preview URL → merge = xuất bản. Không bao giờ merge bài chưa được bác sĩ duyệt.
- Frontmatter bắt buộc: `title`, `description`, `date`, `tags`, `thumb` (ảnh card ở trang danh sách — SVG không chữ), `facebook` (caption cho bài đăng Facebook tự động — chỉ phần chữ, script tự nối link + hashtag); nên có `sources` (E-E-A-T) và `image` (ảnh OG riêng); thêm `updated` khi sửa đáng kể.
- Mỗi bài cần thêm ảnh Facebook `assets/kien-thuc/<slug>-fb.png` (script `tao-anh-facebook.mjs` trong skill). Bài đăng Facebook (caption + ảnh) **không nêu tên bác sĩ** — page mang thương hiệu riêng "Hiểu Đúng Y Khoa"; website và ảnh OG vẫn giữ tên.
- `tags`: chỉ dùng 6 tag cố định (Tầm soát · Dấu hiệu · Chăm sóc giảm nhẹ · Điều trị · Dinh dưỡng · Phòng ngừa) — không tạo tag mới.
- `cta`: `tam-soat` (mời nhắn Zalo) hoặc `tai-nha` (mời gọi/khám tại nhà); bỏ trống = CTA chung. Bảng suy ra tag/CTA theo cụm chủ đề ở `docs/chu-de-bai-viet.md`.
- Ảnh minh họa: lưu `assets/kien-thuc/<slug>-N.(svg|jpg)`, alt text rõ nghĩa, nén ≤200KB với ảnh raster; ảnh AI phải chú thích "Ảnh minh họa".
- Nội dung y tế là YMYL: không hứa hẹn kết quả điều trị, không dùng testimonial bệnh nhân (quy định quảng cáo y tế VN — site dùng section "Cam kết đồng hành" thay thế), giọng trấn an, có nguồn tham khảo.
- Mỗi PR bài viết có comment "Tóm tắt duyệt bài" tự động (caption Facebook như sẽ đăng, ảnh, link nguồn, câu dễ vướng YMYL) — chỉ gợi ý, không chặn merge. Chi tiết: `docs/duyet-bai-tren-pr.md`.
- Merge PR bài viết cũng kích hoạt job đăng Facebook (bài ảnh hẹn 19:30 giờ VN cùng ngày merge, merge sau 19:20 thì dời sang hôm sau; sửa/huỷ được trong Meta Business Suite). Setup token và xử lý sự cố: `docs/tu-dong-dang-facebook.md`.
- Ngày 1 hàng tháng tự mở issue "Báo cáo tháng" (bài mới, số liệu Facebook, job lỗi, bảng Umami điền tay) — `docs/bao-cao-thang.md`.

## Thông tin liên hệ chuẩn (single source of truth)

SĐT/Zalo `0776196601` (hiển thị `0776 196 601`) · Email `bsquyen1407@gmail.com` ·
Địa chỉ 297A Bùi Hữu Nghĩa, Phường Gia Định, TP.HCM · Giờ: T2–T6 17:00–19:30, T7–CN 9:00–17:00.
Khi thay đổi: làm theo mục "Thông tin liên hệ chính thức" trong `docs/website-placeholders-and-deploy-guide.md`.

## Git

- Không push thẳng `main` — luôn feature branch + PR, user merge thủ công.
- Conventional commits, không đề cập AI trong message.
