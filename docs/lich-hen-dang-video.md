# Lịch hẹn đăng video lên Facebook (cho máy NUC)

Tệp này do **máy render** ghi (nhánh `ops/lich-hen-dang`, không merge vào `main`). Máy NUC chỉ **đọc** tệp này và làm đúng các việc tới hạn. Cập nhật lần cuối: 18/12/2026.

## Quy tắc an toàn (bắt buộc)

- Không push lên `main`. Không merge bất kỳ PR video nào. Tuyệt đối không merge PR #96, #97, #98, #101, #102, #107, #108, #109: video đã hẹn đăng, merge sẽ đăng trùng lên Facebook. (#99 và #100 là PR hạ tầng và tài liệu, merge không đăng gì.)
- Không đăng video khi cột "Được chạy thật" chưa ghi **CÓ**. Dòng ghi KHÔNG hay CHỜ: chỉ báo cho chủ kênh, đừng chạy.
- Mỗi video chỉ đăng **một lần**. Trước khi chạy thật, kiểm `gh run list --workflow dang-reel.yml --limit 40` và tệp trạng thái bên dưới; nếu slug này đã có lần chạy thật thành công thì dừng và báo.
- Luôn chạy `dry_run=true` trước và đối chiếu giờ hẹn in ra với cột "Giờ hẹn". Lệch thì dừng, báo.
- Commit (nếu có) theo kiểu conventional, **không** ghi tên AI, không `Co-Authored-By`.
- Không in bí mật (token Facebook nằm trong secrets của GitHub, máy NUC không cần thấy).

## Cách đăng một video

Yêu cầu: `gh` đã đăng nhập vào repo `jasontruong581/bsquyen`.

1. Chạy thử (không gọi Facebook):
   `gh workflow run dang-reel.yml --ref <ref> -f slug=<slug> -f dry_run=true`
   rồi `gh run list --workflow dang-reel.yml --limit 1` lấy id và `gh run view <id> --log` đọc: caption, giờ hẹn, bình luận. Giờ hẹn phải đúng cột "Giờ hẹn" (giờ Việt Nam).
2. Nếu khớp, chạy thật:
   `gh workflow run dang-reel.yml --ref <ref> -f slug=<slug> -f dry_run=false`
   rồi đợi chạy xong (`gh run watch <id>`), đọc log xác nhận đã hẹn thành công.
3. Nếu job báo giờ hẹn nằm ngoài 28 ngày của Facebook: chưa tới cửa sổ, dừng, báo chủ kênh và đừng thử lại ngay.
4. Ghi kết quả vào tệp trạng thái (mục dưới) rồi báo chủ kênh bằng tiếng Việt, ngắn gọn: video nào, đã hẹn giờ nào, thành công hay lỗi.

## Bảng việc

Cửa sổ mở lúc 19:30 ngày "Mở cửa sổ" (Facebook chỉ cho hẹn trong 28 ngày). Mỗi ngày kiểm bảng một lần (khoảng 20:05): làm các dòng đã tới ngày, chưa có trong trạng thái, và cột "Được chạy thật" là CÓ.

| Video | slug | ref | Giờ hẹn | Mở cửa sổ | Được chạy thật |
|---|---|---|---|---|---|
| V016 | lap-trai-tim | main | 10/01/2027 19:30 | 13/12/2026 | CÓ |
| V018 | lap-cot-song | feat/video-v018 | 13/01/2027 19:30 | 16/12/2026 | CÓ |
| V019 | lap-con-mat | feat/video-v019 | 16/01/2027 19:30 | 19/12/2026 | CÓ |
| V020 | lap-tai-trong | feat/video-v020 | 19/01/2027 19:30 | 22/12/2026 | CÓ |
| V021 | lap-qua-than | feat/video-v021 | 22/01/2027 19:30 | 25/12/2026 | CÓ |
| V022 | benh-tieu-duong | feat/video-dai-tieu-duong | 23/01/2027 19:30 (khung ngang) | 26/12/2026 | CHỜ: chủ kênh chưa xác nhận ngày 23/01/2027 |
| V023 | viem-gan-b | feat/video-viem-gan-b | 30/01/2027 19:30 (khung ngang) | 02/01/2027 | CHỜ: đã duyệt bản, đã có Release và PR #103 (không merge); chờ chủ kênh xác nhận ngày 30/01/2027 |
| V025 | hp-va-ung-thu-da-day | feat/video-v024-hp | 02/02/2027 19:30 (khung ngang) | 05/01/2027 | CÓ: chủ kênh đã duyệt bản render 18/12/2026, đã có Release và PR #107 (không merge). Số V025 là số mới (trước là V024), tên nhánh giữ số cũ |
| V026 | ung-thu-dai-truc-trang | feat/video-v025-dai-truc-trang | 05/02/2027 19:30 (khung ngang) | 08/01/2027 | CÓ: chủ kênh đã duyệt bản render 18/12/2026, đã có Release và PR #108 (không merge). Số V026 là số mới (trước là V025), tên nhánh giữ số cũ |
| V027 | cham-soc-giam-nhe-va-kiem-soat-dau | feat/video-v026-cham-soc-giam-nhe | 09/02/2027 19:30 (khung ngang) | 12/01/2027 | CÓ: chủ kênh đã duyệt bản render 18/12/2026, đã có Release và PR #109 (không merge). Số V027 là số mới (trước là V026), tên nhánh giữ số cũ |
| V024 | gan-nhiem-mo | feat/video-gan-nhiem-mo | 10/02/2027 19:30 (khung ngang, mùng 5 Tết) | 13/01/2027 | KHÔNG: bản thử chờ chủ kênh duyệt; chưa có bản cuối, chưa có Release và PR |

Khi tới ngày ở dòng CHỜ hoặc KHÔNG mà chủ kênh chưa cập nhật tệp này: **chỉ báo, đừng chạy**. Máy render sẽ sửa cột "Được chạy thật" và `ref` khi chủ kênh duyệt.

Ghi chú: các video đăng qua `workflow_dispatch` với `ref` là nhánh PR chưa merge (mp4 nằm trong GitHub Release `video-<slug>`, không nằm trong git). Nếu có `gio_hen` khác với `ngay_dang` trong `post.json` thì máy render sẽ ghi thêm vào bảng; mặc định workflow lấy `ngay_dang` trong `post.json` lúc 19:30.

## Tệp trạng thái (máy NUC ghi)

Máy NUC ghi nhật ký vào nhánh riêng `ops/nuc-trang-thai`, tệp `docs/lich-hen-dang-video-trang-thai.md`: mỗi dòng gồm slug, thời điểm chạy, dry-run hay thật, id run, kết quả. Máy render đọc tệp này (không sửa). Nếu chưa có nhánh thì tạo từ `origin/main` rồi push nhánh đó (không PR).
