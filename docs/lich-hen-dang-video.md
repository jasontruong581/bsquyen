# Lịch hẹn đăng video lên Facebook (cho máy NUC)

Tệp này do **máy render** ghi (nhánh `ops/lich-hen-dang`, không merge vào `main`). Máy NUC chỉ **đọc** tệp này và làm đúng các việc tới hạn. Cập nhật lần cuối: 22/12/2026 (thêm V028–V033).

## Quy tắc an toàn (bắt buộc)

- Không push lên `main`. Không merge bất kỳ PR video nào. Tuyệt đối không merge PR #96, #97, #98, #101, #102, #107, #108, #109, #110, #113: video đã hẹn đăng, merge sẽ đăng trùng lên Facebook. (#99 và #100 là PR hạ tầng và tài liệu, merge không đăng gì.)
- Không đăng video khi cột "Được chạy thật" chưa ghi **CÓ**. Dòng ghi KHÔNG hay CHỜ: chỉ báo cho chủ kênh, đừng chạy.
- Mỗi video chỉ đăng **một lần**. Trước khi chạy thật, kiểm `gh run list --workflow dang-reel.yml --limit 40` và tệp trạng thái bên dưới; nếu slug này đã có lần chạy thật thành công thì dừng và báo.
- Luôn chạy `dry_run=true` trước và đối chiếu giờ hẹn in ra với cột "Giờ hẹn". Lệch thì dừng, báo.
- Commit (nếu có) theo kiểu conventional, **không** ghi tên AI, không `Co-Authored-By`.
- Không in bí mật (token Facebook nằm trong secrets của GitHub, máy NUC không cần thấy).

## Cách đăng một video

Yêu cầu: `gh` đã đăng nhập vào repo `jasontruong581/bsquyen`.

1. Chạy thử (không gọi Facebook):
   `gh workflow run dang-reel.yml --ref <ref> -f slug=<slug> -f gio_hen="YYYY-MM-DD HH:MM" -f dry_run=true`
   rồi `gh run list --workflow dang-reel.yml --limit 1` lấy id và `gh run view <id> --log` đọc: caption, giờ hẹn, bình luận. Giờ hẹn phải đúng cột "Giờ hẹn" (giờ Việt Nam).
2. Nếu khớp, chạy thật:
   `gh workflow run dang-reel.yml --ref <ref> -f slug=<slug> -f gio_hen="YYYY-MM-DD HH:MM" -f dry_run=false`
   rồi đợi chạy xong (`gh run watch <id>`), đọc log xác nhận đã hẹn thành công.
3. Nếu job báo giờ hẹn nằm ngoài 28 ngày của Facebook: chưa tới cửa sổ, dừng, báo chủ kênh và đừng thử lại ngay.
4. Ghi kết quả vào tệp trạng thái (mục dưới) rồi báo chủ kênh bằng tiếng Việt, ngắn gọn: video nào, đã hẹn giờ nào, thành công hay lỗi.
5. Hẹn thật thành công thì thêm dòng `"da_hen": "<video_id>"` vào `post.json` của video đó **trên nhánh `ref`** (ngay sau dòng `ngay_dang`), commit `chore(video): mark <Vxxx> as manually scheduled (da_hen)` và push nhánh đó (không push `main`, không merge). Có `da_hen` thì PR của video merge được mà không đăng trùng; báo chủ kênh PR nào đã an toàn để merge.

## Bảng việc

Cửa sổ mở vào ngày "Mở cửa sổ", đúng giờ ghi ở cột "Giờ hẹn" (Facebook chỉ cho hẹn trong 28 ngày; "Mở cửa sổ" = ngày hẹn trừ 28 ngày). Từ V019 giờ hẹn là 17:30; NUC truyền gio_hen theo cột Giờ hẹn. V016 và V018 là 19:30 (đã hẹn trước khi đổi). Nhịp thử từ V019: một video mỗi 2 ngày, thử 3–4 tuần rồi so số liệu Meta Insights. Mỗi ngày kiểm bảng một lần (khoảng 20:05): làm các dòng đã tới ngày, chưa có trong trạng thái, và cột "Được chạy thật" là CÓ.

| Video | slug | ref | Giờ hẹn | Mở cửa sổ | Được chạy thật |
|---|---|---|---|---|---|
| V016 | lap-trai-tim | main | 10/01/2027 19:30 | 13/12/2026 | CÓ |
| V018 | lap-cot-song | feat/video-v018 | 13/01/2027 19:30 | 16/12/2026 | CÓ |
| V019 | lap-con-mat | feat/video-v019 | 15/01/2027 17:30 | 18/12/2026 | CÓ |
| V020 | lap-tai-trong | feat/video-v020 | 17/01/2027 17:30 | 20/12/2026 | CÓ |
| V021 | lap-qua-than | feat/video-v021 | 19/01/2027 17:30 | 22/12/2026 | CÓ |
| V022 | benh-tieu-duong | feat/video-dai-tieu-duong | 21/01/2027 17:30 (khung ngang) | 24/12/2026 | ĐÃ HẸN, đừng chạy lại: chủ kênh xác nhận 28/12/2026, máy render hẹn tay cùng ngày (run 52333849055, video_id 4803928889851567) |
| V023 | viem-gan-b | feat/video-viem-gan-b | 23/01/2027 17:30 (khung ngang) | 26/12/2026 | CÓ: chủ kênh xác nhận ngày 23/01/2027 ngày 24/12/2026; đã duyệt bản, đã có Release và PR #103 (không merge) |
| V025 | hp-va-ung-thu-da-day | feat/video-v024-hp | 25/01/2027 17:30 (khung ngang) | 28/12/2026 | CÓ: chủ kênh đã duyệt bản render 18/12/2026, đã có Release và PR #107 (không merge). Số V025 là số mới (trước là V024), tên nhánh giữ số cũ |
| V026 | ung-thu-dai-truc-trang | feat/video-v025-dai-truc-trang | 27/01/2027 17:30 (khung ngang) | 30/12/2026 | CÓ: chủ kênh đã duyệt bản render 18/12/2026, đã có Release và PR #108 (không merge). Số V026 là số mới (trước là V025), tên nhánh giữ số cũ |
| V027 | cham-soc-giam-nhe-va-kiem-soat-dau | feat/video-v026-cham-soc-giam-nhe | 29/01/2027 17:30 (khung ngang) | 01/01/2027 | CÓ: chủ kênh đã duyệt bản render 18/12/2026, đã có Release và PR #109 (không merge). Số V027 là số mới (trước là V026), tên nhánh giữ số cũ |
| V028 | ung-thu-vu | feat/video-v027-ung-thu-vu | 31/01/2027 17:30 (khung ngang) | 03/01/2027 | CÓ: chủ kênh đã duyệt bản render 22/12/2026, đã có Release và PR #110 (không merge). Số V028 là số mới (trước là V027), tên nhánh giữ số cũ |
| V029 | lap-la-phoi | feat/video-v029-lap-la-phoi | 02/02/2027 17:30 | 05/01/2027 | CÓ: chủ kênh đã duyệt bản render 22/12/2026, đã có Release; chưa có PR (không cần) |
| V030 | lap-khop-goi | feat/video-v030-lap-khop-goi | 04/02/2027 17:30 | 07/01/2027 | CÓ: chủ kênh đã duyệt bản render 22/12/2026, đã có Release; chưa có PR (không cần) |
| V031 | lap-co-hong | feat/video-v031-lap-co-hong | 08/02/2027 17:30 | 11/01/2027 | CÓ: chủ kênh đã duyệt bản render 22/12/2026, đã có Release; chưa có PR (không cần) |
| V024 | gan-nhiem-mo | feat/video-gan-nhiem-mo | 10/02/2027 17:30 (khung ngang, mùng 5 Tết) | 13/01/2027 | CÓ: chủ kênh đã duyệt bản làm lại hình (bỏ ẩn dụ nhà/phố, thêm gan 3D) 23/12/2026, đã có Release; chưa có PR (không cần) |
| V032 | lap-tuyen-tuy | feat/video-v032-lap-tuyen-tuy | 12/02/2027 17:30 | 15/01/2027 | CÓ: chủ kênh đã duyệt bản render 22/12/2026, đã có Release; chưa có PR (không cần) |
| V033 | lap-ban-tay | feat/video-v033-lap-ban-tay | 14/02/2027 17:30 | 17/01/2027 | CÓ: chủ kênh đã duyệt bản render 22/12/2026, đã có Release; chưa có PR (không cần) |
| V034 | hp-ben-trong | feat/video-v034-hp-ngan | 16/02/2027 17:30 | 19/01/2027 | CÓ: chủ kênh đã duyệt bản render 22/12/2026, đã có Release và PR #113 (không merge); video ngắn dọc khuôn mới |
| V035 | be-co-dot-quy | feat/video-v035-be-co | 18/02/2027 17:30 | 21/01/2027 | CÓ: chủ kênh đã duyệt bản sửa khung giật 23/12/2026, đã có Release; chưa có PR (không cần) |
| V036 | cuc-mau-dong | feat/video-v036-cuc-mau-dong | 20/02/2027 17:30 | 23/01/2027 | CÓ: chủ kênh đã duyệt bản render 23/12/2026, đã có Release; chưa có PR (không cần); 94,7 giây nên đăng qua /videos |
| V037 | tang-huyet-ap | feat/video-v037-tang-huyet-ap | 22/02/2027 17:30 (khung ngang) | 25/01/2027 | CÓ: chủ kênh đã duyệt bản render 23/12/2026, đã có Release; chưa có PR (không cần) |
| V038 | dot-quy | feat/video-v038-dot-quy | 24/02/2027 17:30 (khung ngang) | 27/01/2027 | CÓ: chủ kênh đã duyệt bản làm lại hình 23/12/2026, đã có Release; chưa có PR (không cần) |
| V039 | thuoc-giam-dau | feat/video-v039-thuoc-giam-dau | 26/02/2027 17:30 | 29/01/2027 | CÓ: chủ kênh đã duyệt bản render 23/12/2026, đã có Release; chưa có PR (không cần) |
| V040 | lap-da-day | feat/video-v040-lap-da-day | 28/02/2027 17:30 | 31/01/2027 | CÓ: chủ kênh đã duyệt bản render 23/12/2026, đã có Release; chưa có PR (không cần); 141,9 giây nên đăng qua /videos |
| V041 | mot-giot-mau | feat/video-v041-giot-mau | 02/03/2027 17:30 | 02/02/2027 | CÓ: chủ kênh duyệt hình 24/12/2026, đổi chữ "Bản N" thành "Thành phần N" theo góp ý, đã có Release; chưa có PR (không cần); 90,1 giây nên đăng qua /videos; video thử bộ 3D mới |
| V042 | mang-xo-vua | feat/video-v042-mang-xo-vua | 04/03/2027 17:30 | 04/02/2027 | CÓ: chủ kênh đã duyệt 24/12/2026 (đổi chữ "Bản N" thành "Bước N" theo góp ý), đã có Release; chưa có PR (không cần); video thử bộ 3D mới |
| V043 | ruou-bia-di-dau | feat/video-v043-ruou-bia-di-dau | 06/03/2027 17:30 | 06/02/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 84,8 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |
| V044 | soi-than | feat/video-v044-soi-than | 08/03/2027 17:30 | 08/02/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 83,9 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |
| V045 | benh-phoi-tac-nghen-man-tinh | feat/video-v045-benh-phoi-tac-nghen-man-tinh | 10/03/2027 17:30 | 10/02/2027 | CHƯA: chờ chủ kênh duyệt bản khuôn lai bản 2 |
| V046 | tuyen-giap | feat/video-v046-tuyen-giap | 12/03/2027 17:30 | 12/02/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 81,1 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |
| V047 | trao-nguoc-da-day | feat/video-v047-trao-nguoc-da-day | 14/03/2027 17:30 | 14/02/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 85,3 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |
| V048 | da-chong-nang | feat/video-v048-da-chong-nang | 16/03/2027 17:30 | 16/02/2027 | CHƯA: chờ chủ kênh duyệt bản khuôn lai bản 2 |
| V049 | viem-ruot-thua | feat/video-v049-viem-ruot-thua | 18/03/2027 17:30 | 18/02/2027 | CHƯA: chờ chủ kênh duyệt bản khuôn lai bản 2 |
| V050 | benh-than-man | feat/video-v050-benh-than-man | 20/03/2027 17:30 | 20/02/2027 | CHƯA: chờ chủ kênh duyệt bản khuôn lai bản 2 |
| V051 | bang-quang | feat/video-v051-bang-quang | 22/03/2027 17:30 | 22/02/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 82,0 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |
| V052 | duc-thuy-tinh-the | feat/video-v052-duc-thuy-tinh-the | 24/03/2027 17:30 | 24/02/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 85,9 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |
| V053 | loang-xuong | feat/video-v053-loang-xuong | 26/03/2027 17:30 | 26/02/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 86,2 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |
| V054 | ung-thu-gan | feat/video-v054-ung-thu-gan | 28/03/2027 17:30 | 28/02/2027 | CHƯA: chờ chủ kênh duyệt bản khuôn lai bản 2 |
| V055 | ngung-tho-khi-ngu | feat/video-v055-ngung-tho-khi-ngu | 30/03/2027 17:30 | 02/03/2027 | CÓ: chủ kênh đã duyệt bản khuôn lai bản 2 ngày 25/12/2026, đã có Release; chưa có PR (không cần); 87,2 giây, dưới 90 giây nên đăng Reel; video ngắn dọc khuôn lai (ảnh AI) |

Khi tới ngày ở dòng CHỜ hoặc KHÔNG mà chủ kênh chưa cập nhật tệp này: **chỉ báo, đừng chạy**. Máy render sẽ sửa cột "Được chạy thật" và `ref` khi chủ kênh duyệt.

Ghi chú: các video đăng qua `workflow_dispatch` với `ref` là nhánh PR chưa merge (mp4 nằm trong GitHub Release `video-<slug>`, không nằm trong git). Cột "Giờ hẹn" là nguồn sự thật cho giờ: NUC truyền `-f gio_hen="YYYY-MM-DD HH:MM"` (đổi từ cột "Giờ hẹn", giờ Việt Nam) ở cả lần dry-run và lần chạy thật. `ngay_dang` trong `post.json` đã khớp ngày ở bảng; nếu không truyền `gio_hen` thì workflow lấy `ngay_dang` lúc 19:30, sai giờ.

## Tệp trạng thái (máy NUC ghi)

Máy NUC ghi nhật ký vào nhánh riêng `ops/nuc-trang-thai`, tệp `docs/lich-hen-dang-video-trang-thai.md`: mỗi dòng gồm slug, thời điểm chạy, dry-run hay thật, id run, kết quả. Máy render đọc tệp này (không sửa). Nếu chưa có nhánh thì tạo từ `origin/main` rồi push nhánh đó (không PR).
