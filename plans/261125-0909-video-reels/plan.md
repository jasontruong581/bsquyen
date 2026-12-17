# Video Reels minh hoạ cho bài Kiến thức

Trạng thái: đang làm (cập nhật 17/12/2026).

## Cập nhật ngày 17/12/2026

**Cờ `da_hen` (PR #105, đã merge):** `post.json` nhận `"da_hen": "<id video Facebook>"` (hoặc `true`). Job push bỏ qua video có cờ này khi merge, chạy tay thật thì từ chối hẹn lại, cờ sai dạng thì job dừng. Lần hẹn tay thành công in sẵn dòng cần thêm. Chi tiết: `docs/tu-dong-dang-facebook.md`, mục *Video đã hẹn bằng tay*.

**Quy trình hẹn video từ 17/12/2026 (thay đoạn "Quy trình hẹn video từ 04/12/2026" bên dưới):** vẫn hẹn bằng chạy tay `dang-reel.yml` từ nhánh khi cửa sổ 28 ngày mở (dry-run trước). Hẹn xong thì commit `"da_hen": "<id>"` lên nhánh, rồi **merge PR bình thường** để `post.json` vào `main` và job bình luận đăng được link. Không còn PR "KHÔNG MERGE".

**Đã hẹn lịch trên page (đủ id, để ghi `da_hen` nếu cần):**

| Video | Đăng lúc | Id Facebook | Hẹn từ | Trạng thái PR |
|---|---|---|---|---|
| V013 lắp tử cung | 19:30 01/01/2027 | 2358588504953082 | `main` | đã merge |
| V014 lắp chiếc răng | 19:30 04/01/2027 | 1482569514005367 | `main` (run 48233714736) | đã merge |
| V015 lắp bộ não | 19:30 07/01/2027 | 1488415630056871 | `main` (run 48552993199) | đã merge |
| V016 lắp trái tim | 19:30 10/01/2027 | 1427791279197923 | `main` (run 49979930046, 17/12) | đã merge |
| V017 nổ gas, sơ cứu bỏng | đã đăng 12:00 05/12/2026 | 2362186181233391 | `feat/video-v017` | có `da_hen`, PR #106 chờ merge |
| V018 lắp cột sống | 19:30 13/01/2027 | 1319573940358815 | `feat/video-v018` (17/12) | có `da_hen`, PR #96 merge được |

**Còn phải hẹn (chạy tay sau 19:30 ngày mở cửa sổ, rồi thêm `da_hen` và merge):**

| Video | Ngày đăng | Nhánh / PR | Mở cửa sổ hẹn |
|---|---|---|---|
| V019 lắp con mắt | 16/01/2027 | `feat/video-v019` / #97 | 19/12/2026 |
| V020 lắp tai trong | 19/01/2027 | `feat/video-v020` / #98 | 22/12/2026 |
| V021 lắp quả thận | 22/01/2027 | `feat/video-v021` / #101 | 25/12/2026 |
| V022 bệnh tiểu đường (dài 16:9) | 23/01/2027 | `feat/video-dai-tieu-duong` / #102 | 26/12/2026 |
| V023 viêm gan B (dài 16:9) | 30/01/2027 | `feat/video-viem-gan-b` / #103 (base là nhánh V022) | 02/01/2027 |

V022 còn chờ nghe 10 cảnh giọng nghi vấn và duyệt y khoa các dòng nguồn "suy ra" (mô tả PR #102). #103 có base là nhánh V022, nên merge #102 trước.

### Quy trình làm video mới từ cloud (chủ kênh quyết định 17/12/2026)

Phiên Claude chạy trên cloud không có VieNeu (giọng) và không phải máy render chính, nên chia việc:

| Bước | Ở đâu | Việc |
|---|---|---|
| 1. Chữ | cloud | Brief, `script.json` (lời đọc, nhãn, `phat_am`), `post.json` (caption, `ngay_dang`), `NGUON.md`. |
| 2. Duyệt chữ | cloud | Chủ kênh duyệt lời đọc và caption trước khi dựng hình. |
| 3. Dựng code | cloud | `canh/*.tsx`, đăng ký trong `src/Root.tsx`. Kiểm bằng `npm run typecheck` và khung hình xem trước dựng từ timeline ước lượng (không commit, vì `public/<slug>/` bị gitignore). |
| 4. Push | cloud | Nhánh `feat/video-vNNN` lên GitHub, mở PR (chưa có mp4). |
| 5. Giọng + render | máy nhà | `git pull` nhánh, trong `video/`: `npm run voice -- VNNN`, `npm run render -- VNNN`, xem `out/khung-hinh.jpg` và mp4. Mốc chữ thật thay cho mốc ước lượng, hình tự khớp vì code tra mốc theo chữ (`W()`). |
| 6. Release | máy nhà | `node scripts/tai-video-len-release.mjs VNNN` (ở gốc repo). Sửa phát âm thì sửa `phat_am` trong `script.json`, chạy lại bước 5. |
| 7. Hẹn lịch | GitHub Actions | Khi cửa sổ 28 ngày mở: chạy tay `dang-reel.yml` từ nhánh (dry-run trước), thêm `da_hen`, merge PR. |

Lỗi hình chỉ thấy sau khi có giọng thật (nhãn lệch, cảnh hụt thời gian) thì báo lại phiên cloud kèm `khung-hinh.jpg`, sửa code trên cùng nhánh rồi render lại.

## Tiến độ và backlog (cập nhật lúc 23:45 ngày 05/12/2026)

Dòng 3D dài đã xong năm chủ đề chủ kênh chọn (V011 Gan, V012 Tiêu hoá, V013 Tử cung, V014 Răng, V015 Não) và thêm V016 Tim. Các PR video #83 đến #87 và #90 đã merge (cùng #91, thư mục plans); PR #92 (V016) và #93 (plan) đã merge ngày 04/12.

**Đã hẹn lịch trên page:** V011 (19:30 ngày 26/12, Reel 1800702921219613) và V012 (19:30 ngày 29/12, video 1282449091388002), chạy tay workflow `dang-reel.yml` ngày 03/12 vì lúc merge ngày 27/11 job từ chối do ngày đăng xa quá 28 ngày.

**V017 (video thời sự, 2D, 72,1 giây, "Nghi rò gas thì làm gì, sơ cứu bỏng, hít khói"):** làm ngày 05/12/2026 sau vụ nghi nổ khí gas ở TP.HCM sáng hôm đó. Video không nêu địa chỉ, nạn nhân hay nguyên nhân (chưa kết luận). Chủ kênh yêu cầu "làm và ship liền", nên hẹn bằng ô `gio_hen` lúc 12:00 ngày 05/12 (Reel 2362186181233391), chạy workflow từ nhánh `feat/video-v017` (commit `12c0659`), mp4 ở Release `video-no-gas-so-cuu`. Không mở PR vì merge sau khi hẹn sẽ hẹn trùng. Nguồn và các chỗ suy ra nằm trong `NGUON.md`. Đây là ngoại lệ của quy tắc 3 ngày.

**Quy tắc mốc hẹn giờ (sửa lại các ghi chú cũ ghi "từ sáng"):** job chỉ hẹn được khi 19:30 ngày `ngay_dang` cách lúc chạy tối đa 28 ngày. Mốc sớm nhất là 19:30 của ngày `ngay_dang` trừ 28 ngày, nên chỉ chạy hoặc merge sau giờ đó.

**Quy trình hẹn video từ 04/12/2026 (chủ kênh quyết định):** sau mỗi lần chủ kênh duyệt, Claude tự đặt `ngay_dang` theo quy tắc cách video trước 3 ngày lúc 19:30 (video kế tiếp: 13/01/2027), tải mp4 lên Release, rồi hẹn lịch bằng chạy tay workflow `dang-reel.yml` (dry-run trước). Video không cần merge PR; PR chỉ lưu mã nguồn và **không được merge sau khi đã hẹn** (nếu ngày đăng đã vào cửa sổ 28 ngày), vì job push chạy khi `post.json` mới vào `main` và script không chặn đăng trùng. Merge khi ngày đăng còn xa hơn 28 ngày thì job push bị từ chối và không hẹn gì (đã xảy ra với V011 đến V014 và V016), nên an toàn. Ngày đăng xa hơn 28 ngày thì hẹn khi đến mốc. Bài viết Kiến thức vẫn merge để chủ kênh kiểm tra. Đăng thêm lên YouTube tính sau.

### Cập nhật ngày 10/12/2026: các video đã dựng, chưa hẹn lịch

Mp4 nằm ở Release, mã nguồn ở nhánh và PR chỉ để lưu (không merge: merge sẽ kích hoạt đăng và hẹn trùng). Mỗi video hẹn bằng chạy tay `dang-reel.yml` sau 19:30 ngày đầu cửa sổ 28 ngày.

| Video | Ngày đăng | Nhánh / PR | Mở cửa sổ hẹn |
|---|---|---|---|
| V018 lắp cột sống (dựng lại) | 13/01/2027 | `feat/video-v018` / #96 | 16/12/2026 |
| V019 lắp con mắt | 16/01/2027 | `feat/video-v019` / #97 | 19/12/2026 |
| V020 lắp tai trong | 19/01/2027 | `feat/video-v020` / #98 | 22/12/2026 |
| V021 lắp quả thận | 22/01/2027 | `feat/video-v021` (chưa duyệt) | 25/12/2026 |

PR #99 (`feat/audio-da-dang`) là thư viện nhạc và SFX đa dạng từ V020, không có `post.json` nên merge an toàn; nhạc Mixkit chỉ để cục bộ ở `video/public/audio-local/`. Quy tắc ở `docs/video-nhac-sfx.md` (sau khi #99 merge).

### Backlog (việc còn treo)

| # | Việc | Khi nào | Ghi chú |
|---|------|---------|---------|
| 1 | ~~Hẹn lịch V013 (lắp tử cung, `ngay_dang` 01/01/2027)~~ | xong 20:00 ngày 04/12 | Facebook đã nhận lịch (video 2358588504953082, đăng 19:30 ngày 01/01/2027). |
| 2 | ~~Hẹn lịch V014 (lắp chiếc răng, 04/01/2027)~~ | xong 09/12 | Video 1482569514005367 (run 48233714736). |
| 3 | Hẹn lịch V015 (lắp bộ não, 07/01/2027) | sau 19:30 ngày 10/12 | **Xong lúc 20:09 ngày 10/12/2026**: dry-run đúng 19:30 ngày 07/01/2027, chạy thật từ `main` (run 48552993199), "Đã hẹn lịch: Video 1488415630056871". Sửa hoặc huỷ trong Meta Business Suite nếu cần. |
| 4 | ~~Hẹn lịch V016 (lắp trái tim, `ngay_dang` 10/01/2027) bằng chạy tay workflow từ `main`~~ | **xong 17/12** (Video 1427791279197923, run 49979930046) | Đã đặt nhắc 20:00. PR #92 đã merge ngày 04/12 và job push bị từ chối do quá 28 ngày nên chưa có bài nào được hẹn. Dry-run trước. mp4 đã có trên Release `video-lap-trai-tim`. |
| 5 | Chủ đề 3D còn lại: Cột sống, Mắt, Tai trong, Da, Thận, Bàn chân (xem `brief-3d-dai.md`) | sau 26/12 | Quyết định có làm thêm hay không sau khi có biểu đồ giữ chân người xem của V001 và V011 (đăng 26/12). |
| 6 | Bản gan chi tiết hơn (thay thế hoặc bổ sung V011) | sau 26/12 | V011 hiện là bản đơn giản đã được duyệt. |
| 7 | ~~Link bình luận đầu tiên của V017 chưa được đăng~~ | **xong 17/12**: cờ `da_hen` (#105), V017 có `da_hen` và PR #106; merge #106 là job bình luận đăng link | Ghi chú cũ: Job `binh-luan-reel` ghép Reel với `post.json` trên `main` (quét lúc 08:20, 20:20, 22:20 giờ VN) và đã bỏ qua V017 vì `post.json` chỉ có ở nhánh `feat/video-v017`. Hệ quả chung của quy trình không merge: Reel hẹn từ nhánh sẽ không có bình luận link. Merge nhánh để có bình luận thì job push hẹn trùng Reel (19:30 gần nhất đã qua nên dời sang ngày sau). Hướng sửa đề xuất: thêm cờ `da_hen` vào `post.json` để job push bỏ qua, rồi merge được an toàn; cần sửa `scripts/dang-reel.mjs` kèm test. |
| 8 | Xem số liệu V017 (tiếp cận, giữ chân) sau vài ngày | từ 08/12 | Quyết định có làm video tiếp nối (ví dụ sơ cứu bỏng chi tiết hơn) và có tiếp tục làm video thời sự không. |
| 9 | Chưa nghe lại giọng đọc V017 ("ga", "một một bốn", "một một năm", "hai mươi", "phô lô") | sớm | Video đã lên lịch; sửa hoặc huỷ trong Meta Business Suite nếu phát hiện lỗi. Lưu ý thêm: câu "khoá van bình gas trước rồi mới tắt bếp" lấy từ hướng dẫn của Cục Cảnh sát PCCC và CNCH nhưng có thể ngược thói quen người xem. |

### Việc nhỏ của V016 còn mở

- Trên hình ghi "≈ 7.571 LÍT" còn lời đọc nói "khoảng bảy nghìn lít"; chủ kênh chưa chọn đổi sang "≈ 7.500 LÍT". Đổi thì phải render lại và tải lại Release.
- Chưa ai nghe lại phát âm "oxy" (đọc "ô xi"), "nút xoang" và câu kết sau khi tạo giọng.
- Ý "thành thất trái dày hơn hẳn thất phải" chỉ dựa vào tài liệu của Đại học Minnesota (ghi trong `NGUON.md`); nên bổ sung một nguồn y khoa chính thống nếu có dịp.
- Vài khung zoom gần (khoảng giây 36 đến 40) tim bị cắt mép, và một số mép lát cắt hơi răng cưa.

## Tiến độ (cập nhật lúc 12:40 ngày 27/11/2026)

Chủ kênh đã merge #73 đến #82. Job đăng đã chạy thành công cả 9 lần: V002 đến V010 đều đã được hẹn giờ trên page.

- **V011 (lắp gan, 3D):** chủ kênh duyệt đăng bản hiện tại. mp4 đã lên Release `video-lap-gan`, mở **PR #83**, hẹn đăng 26/12. Bản gan chi tiết hơn để làm sau (backlog).
- **Quyết định mới về độ dài:** dòng video dài không cần gò 75–88 giây; nói đủ ý, khoảng 90–130 giây cũng được. Vì API Reels chỉ nhận tối đa 90 giây, đang sửa job (nhánh `feat/reel-video-dai`, worktree `bsquyen-wt-video`): video dài hơn 90 giây đăng qua `/{page-id}/videos`, và `article` trong `post.json` thành tuỳ chọn.
- **Job đăng video dài:** PR **#84** (nhánh `feat/reel-video-dai`). Đường `/videos` chưa chạy thật, nên lần đầu dùng phải kiểm tra trên Business Suite.
- **V012 (Tiêu hoá, 3D, 29/12):** chủ kênh đã duyệt ("tốt hơn V011"). 108,9 giây, nhánh `feat/video-v012`. mp4 đã lên Release `video-lap-tieu-hoa`, mở **PR #85**. Phải merge sau #83 và #84.
- **V013 (Tử cung và buồng trứng, 3D, 01/01/2027):** đã dựng, 91,8 giây, commit `a1b7a70` trên nhánh `feat/video-v013` (tách từ v012), gắn bài `tam-soat-ung-thu-co-tu-cung`. Đã đưa lên trang duyệt, chờ chủ kênh duyệt; chưa tải Release, chưa mở PR. Chỉ dùng hình sơ đồ trung tính, không có hình thân người, vì đề tài sức khoẻ sinh sản dễ bị bộ lọc nội dung của Meta hạn chế. Video không có chữ "ung thư".
- **V014 (Chiếc răng, 3D, 04/01/2027):** đã dựng, 109,3 giây, commit `5f14648` trên nhánh `feat/video-v014` (tách từ v013), không gắn bài viết (`post.json` không có `article`, cần #84 đã merge). Đã đưa lên trang duyệt cùng V013, chưa tải Release, chưa mở PR. Chủ kênh cho dựng tiếp trong lúc V013 chờ duyệt. Sau V014 là V015 Não (07/01/2027).
- **V013 và V014 đã duyệt (27/11, tối):** mp4 đã lên Release `video-lap-tu-cung` và `video-lap-chiec-rang`; mở **PR #86** (V013) và **PR #87** (V014). Thứ tự merge: #83 → #84 → #85 → #86 → #87. Mốc merge sớm nhất theo giới hạn 28 ngày: V013 từ sáng 04/12, V014 từ sáng 07/12.
- **Lưu ý kỹ thuật:** `tai-video-len-release.mjs` trên main hiện vẫn đòi `article` trong `post.json`; lỗi này chỉ hết sau khi #84 merge. Với V014 mình lấy tạm `reel-logic.mjs` từ nhánh #84 để tải lên, không commit.
- **V015 (Bộ não, 3D, 07/01/2027):** đã dựng, 116,7 giây, commit `f449aa9` trên nhánh `feat/video-v015` (tách từ v014), không gắn bài viết. Đã đưa lên trang duyệt, chờ chủ kênh duyệt; chưa tải Release, chưa mở PR. Đây là video cuối trong danh sách chủ kênh chọn (Gan, Tiêu hoá, Tử cung, Răng, Não). Sau khi duyệt: tải Release (cần lấy tạm `reel-logic.mjs` từ nhánh #84 nếu #84 chưa merge), push, mở PR sau #87, merge từ sáng 10/12.
- **Việc tiếp theo đề xuất:** chờ biểu đồ giữ chân người xem của V001 và 1–2 video 3D đầu tiên đăng lên (V011 ngày 26/12) rồi mới quyết có làm thêm video 3D (Tim, Cột sống, Mắt, Da, Thận trong `brief-3d-dai.md`) hay bản gan chi tiết hơn.
- **Giới hạn hẹn giờ 28 ngày:** job dừng nếu ngày đăng cách lúc merge quá 28 ngày. Mốc merge sớm nhất: V011 (26/12) từ sáng 28/11; V012 (29/12) từ sáng 01/12; V013 (01/01) từ sáng 04/12. Hai video Răng và Não nối tiếp theo cùng quy tắc.
- **Thứ tự merge còn lại:** #83 → #84 → #85 → PR V013.
- **Lưu ý lịch:** các ngày 29/11, 05/12 và 11/12 có cả Reel lẫn bài ảnh cùng hẹn lúc 19:30.

## Tiến độ (cập nhật lúc 01:15 ngày 27/11/2026)

V001 đã đăng ngày 26/11. Job bình luận link bài đã chạy thật thành công, nghĩa là token có quyền `pages_manage_engagement`.

Các video dưới đây đều đã có mp4 trên Release và có PR. Thứ tự merge: #73 (`ngay_dang`), rồi #74 đến #82 theo đúng thứ tự trong bảng. Các nhánh video xếp chồng nhau, theo thứ tự v002 → v003 → v004 → v006 → v007 → v008 → v009 → v005-2d → v010.

| Video | Ngày đăng | PR | Trạng thái |
|---|---|---|---|
| V002 | 29/11 | #74 | Đã duyệt |
| V003 | 02/12 | #75 | Đã duyệt |
| V004 | 05/12 | #76 | Đã duyệt |
| V005 | 08/12 | #81 | Đã duyệt bản 2D |
| V006 | 11/12 | #77 | Đã duyệt |
| V007 | 14/12 | #78 | Đã duyệt bản sửa (bản sửa nằm ở #80) |
| V008 | 17/12 | #79 | Đã duyệt bản sửa (bản sửa nằm ở #80) |
| V009 | 20/12 | #80 | Đã duyệt bản sửa |
| V010 | 23/12 | #82 | Chờ duyệt |

**V011 (video 3D, lắp gan, đăng 26/12)** đang chờ chủ kênh chọn hướng làm 3D. Code nằm ở nhánh `feat/video-v011`, tách từ v005-2d nên sẽ xung đột `Root.tsx` với v010. Khi chốt bản, rebase lên nhánh v010 rồi mới tải lên Release và mở PR.

**Dòng 3D dài:** chủ kênh chọn thứ tự Gan → Tiêu hoá → Tử cung → Răng → Não (brief ở `brief-3d-dai.md`). Hai chủ đề Răng và Não không có bài viết để gắn, nên phải sửa job đăng Reels cho chạy được khi `post.json` không có `article`.

Bên dưới là ghi chú tiến độ cũ.

Tạm dừng lúc 15:45 ngày 26/11/2026, theo yêu cầu chủ kênh; làm tiếp khoảng 18:00.

## Tiến độ (cập nhật lúc 15:45 ngày 26/11/2026)

Trang duyệt: https://claude.ai/artifact/VZtU3ZaMkMWm4eim2FsBzS. Lịch đăng 3 ngày một video, lúc 19:30.

| Video | Ngày đăng | Trạng thái |
|---|---|---|
| V001 HP và dạ dày | 26/11 | Đã hẹn đăng (Reel 1905167700653055). Job bình luận link chạy lúc 20:20, cần kiểm tra lại sau 20:20. |
| V002 Nuốt nghẹn | 29/11 | Đã duyệt. mp4 đã lên Release `video-nuot-nghen`. **PR #74 chờ merge, phải merge sau #73.** |
| V003 Thuốc lá | 02/12 | Đã duyệt. mp4 đã lên Release `video-thuoc-la`. **PR #75 chờ merge, phải merge sau #74.** |
| V004 Gan | 05/12 | Đã dựng và commit `4869baf` trên nhánh `feat/video-v004` (worktree `D:\Project\bsquyen-wt-video`). Agent bị dừng giữa chừng lúc đang sửa một lỗi nhỏ (có `\n` lọt vào mảng khoá). **Việc tiếp:** kiểm `git status`, chạy lại `npm run render -- V004`, soát khung hình, đưa lên trang duyệt. |
| V005 Phổi 3D + 2D | 08/12 | Đang dựng dở trong worktree `D:\Project\bsquyen-wt-v005`, nhánh `feat/video-v005`, **chưa commit**. Đã thêm thư viện 3D vào `video/package.json`, đã có thư mục V005. Agent dừng ở bước sửa `render.mjs` để render được từng bản (`--ban 3d`/`--ban 2d`). Có file nháp `video/scripts/_snap.mjs`, nhớ xoá trước khi commit. **Việc tiếp:** giao lại agent, đọc brief cùng mục "Phong cách 3D" trong `nang-chat-2d.md`, làm tiếp từ hiện trạng. |
| V006–V010 | 11/12–23/12 | Brief đã duyệt (`brief-v004-v010.md`). V008 dùng ẩn dụ "vặn nhỏ âm lượng"; V010 giữ chủ đề chăm sóc giảm nhẹ với tông nghiêm, ấm. Chưa dựng. |

Các PR đang mở: **#73** (trường `ngay_dang`), **#74** (V002), **#75** (V003). Thứ tự merge: #73, rồi #74, rồi #75. Các nhánh video xếp chồng theo thứ tự v002 → v003 → v004; nhánh v005 tách từ v003, nên khi gộp sẽ phải xử lý xung đột ở `Root.tsx`.

**Đang chờ chủ kênh:**
- Merge các PR theo đúng thứ tự trên.
- Gửi số liệu V001 (biểu đồ giữ chân người xem) sau 2–3 ngày.

## Mục tiêu

Dựng video dọc 45–90 giây từ bài Kiến thức, theo phong cách "hành trình bên trong cơ thể", rồi tự đăng thành Reels lên page "Hiểu Đúng Y Khoa". Bài đăng ảnh tĩnh trước đây gần như không có view, nên chuyển sang Reels.

## Quyết định đã chốt (chủ dự án, 25/11/2026)

- Pipeline nằm trong repo này, thư mục `video/`, không tách repo, để dùng chung job đăng Facebook.
- Giọng đọc VieNeu (`scripts/vieneu_tts.py` lấy từ repo videobds; chạy bằng `VIENEU_PYTHON`, là Python 3.13). Không dùng Edge TTS.
- Nội dung khoảng 80% giải trí và 20% thông tin. Chủ kênh tự duyệt video. Vẫn giữ các ranh giới tối thiểu: không hứa hẹn kết quả điều trị, không bịa số liệu, không nêu tên bác sĩ.
- Duyệt video, hình và giọng qua artifact "Bàn duyệt video" (db `reviews`, `project/status`, `log`; video tải lên asset của artifact).
- Phiên opus lên plan và duyệt; agent sonnet thực thi.

## Giai đoạn

| # | Việc | Nhánh | Phụ thuộc |
|---|------|-------|-----------|
| 1 | Chuyển bản nháp `D:\Project\bsquyen-video` vào `video/`, đổi giọng sang VieNeu, tách phần dùng chung, render lại, kèm mẫu 3 giọng | `feat/video-pipeline` | — |
| 2 | Job đăng Reels: tải mp4 từ GitHub Release, đăng Reel hẹn 19:30, bình luận link bài | `feat/dang-reels` | hợp đồng `post.json` bên dưới |
| 3 | Artifact Bàn duyệt video, đưa video HP lên duyệt | (artifact) | 1 |
| 4 | Agent đóng vai người xem mục tiêu đánh giá video, kết quả ghi vào artifact | — | 1, 3 |

## Hợp đồng chung giữa giai đoạn 1 và 2

- Mỗi video có thư mục `video/<slug>/`, chứa `script.json` (lời đọc, nhãn) và `post.json`:
  `{"slug": "hp-va-da-day", "article": "vi-khuan-hp-va-ung-thu-da-day", "caption": "…"}`.
  Caption chỉ có phần chữ, không nêu tên bác sĩ.
- File mp4 không đưa vào git. Tải lên GitHub Release có tag `video-<slug>`, tên file đính kèm `<slug>.mp4`.
- Đăng bài: khi `video/<slug>/post.json` được **thêm mới** vào `main` (tức merge PR video), job đăng Reel. Giống luồng bài viết, nghĩa là mỗi video là một PR và merge là xuất bản.

## Tiêu chí xong

- `npm run build` ở gốc repo không xuất gì từ `video/`. `npm test` vẫn xanh.
- Trong `video/`, chạy `npm run voice -- hp-va-da-day` rồi `npm run render -- hp-va-da-day` ra mp4 có giọng VieNeu và phụ đề khớp lời.
- Job đăng Reels có dry-run chạy được, có test cho phần thuần logic, có tài liệu setup.
- Chủ kênh duyệt video HP trên artifact.
