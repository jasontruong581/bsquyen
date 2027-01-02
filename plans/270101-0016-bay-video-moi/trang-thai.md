# Trạng thái để làm tiếp (cập nhật 01/01/2027, 05:10)

05:06: hai agent V070 và V072–V076 bị ngắt khoảng 02:30 vì hết hạn mức, đã kiểm phần đã làm và gọi chạy tiếp. Lô ảnh V050 đến 02:04 vẫn 0/29. Bàn duyệt chưa có trả lời mới. Lịch kế tiếp đã đặt: 10:06.

05:55: V073 dựng xong bản đầu, đang sửa phần 3D; V075, V076 đủ ảnh, đang dựng. **Lấy ảnh V072 (`batch_6b369237a61c8190b5e2b128780ad712`), V074 (`batch_6b3690f1650c81909f5b795045489a31`) và theo dõi lô V050 đang DỪNG:** một hook đã chặn lệnh đọc tệp khóa dù `hooks.privacy-block` vẫn là `false`. Không lách; chờ chủ kênh trả lời rồi mới chạy lệnh nào cần tệp khóa.

06:00: đoạn thử V070 đạt, agent đang dựng cả video (7:27, 89 ảnh, 1,5662 USD), không cần tệp khóa nữa.

10:06: **chủ kênh cho dùng khóa .env, không cần hỏi lại** (hết hiệu lực dòng DỪNG lúc 05:55). Lô V072 xong; V074 0/11, hạn 00:29 ngày 02/01; V050 0/29, hạn 17:53 ngày 01/01. V073, V075, V076 đã có bản dựng, V070 có bản 1080p lúc 08:35; cả hai agent được gọi tiếp để kiểm và bàn giao. Nếu lô V050 hết hạn mà thiếu ảnh: vẽ thẳng sẽ đắt gấp đôi và vượt mức 2 USD, phải hỏi chủ kênh. Lịch kế tiếp: 15:06.

10:09: lô V050 đã về đủ 29/29, agent V050 được gọi dựng tiếp vòng hai.

10:50: V073, V075, V076 đã lên bàn duyệt (thẻ `v073-rung-nhi`, `v075-tieu-dem-tuyen-tien-liet`, `v076-nhan-tuyen-giap`). V072 đang dựng.

11:00: V072 đã lên bàn duyệt (thẻ `v072-tam-dem-dot-quy`). Agent a52ee48e66fc6956b đã dừng; V074 chỉ còn chờ lô ảnh (giọng, bố cục, tim 3D xong, commit 0326e20). Ảnh về thì gọi lại agent này bằng SendMessage. Máy nghe "Nhồi máu cơ tim" thành "Nổi máu cơ tim", đọc lại 4 lần không khá hơn: ghi vào thẻ để chủ kênh nghe.

11:40: V070 dựng xong (7d8e178, 7:27), đã lên bàn duyệt: `v070-sau-dot-quy-p1`, `-p2`, `-p3` và `v070-bac-si-quyet` (9 điểm). Còn chạy: V050 vòng hai (a8a6432da2cb073dc), lệnh theo dõi ảnh V074. Nếu dựng V070 bằng Remotion thì dùng `--concurrency=1`.

11:55: V050 vòng hai xong, đã lên bàn duyệt: `v050-khuon-v056-p1`, `-p2`, `-p3`. Đã quét 89 ảnh V070 so với ảnh gốc, không ảnh nào hỏng (script `quet-lam-net.py` trong scratchpad; V072–V076 không phóng ảnh). Chỉ còn chạy: lệnh theo dõi ảnh V074. V045, V054 chờ chủ kênh xem V050.

15:06: không còn subagent nào chạy. Lô V074 vẫn 0/11 (hạn 00:29 ngày 02/01), lệnh theo dõi chạy nền đến khoảng 16:45. Nếu quá hạn mà thiếu ảnh: báo chi phí vẽ thẳng cho chủ kênh trước khi vẽ. Lịch kế tiếp đã đặt: 20:06.

20:06: bàn duyệt chưa có trả lời mới (39 thẻ chờ). Lô V074 vẫn 0/11. Lịch kế tiếp: 00:37 ngày 02/01, sau hạn của lô. Nếu lô hết hạn hẳn: vẽ thẳng các ảnh thiếu, khoảng 0,4 USD, trong trần 2 USD/video (đã báo chủ kênh, dừng nếu chủ kênh không đồng ý).

**02/01 00:36, chủ kênh trả lời:**
- Lịch tầm soát: ưu tiên số của Bộ Y tế; chỗ nào Bộ Y tế không có hoặc quá chung chung thì lấy số của Mỹ; càng cụ thể càng tốt. Áp cho V028 (máy NUC tự hẹn tối 03/01, phải sửa xong hoặc giữ lại trước đó), V066, V071, công cụ tầm soát, 2 bài web.
- V056: **ĐÃ HẸN, đừng chạy lại.** Facebook 17:30 05/01 (video 1167732439406902); YouTube 17:30 11/01 (6RC7V5I8ZV8, chưa có ảnh bìa riêng vì kênh chưa được bật). Không merge hai nhánh V056 trước khi xem lại bảng lịch.
- Agent đang chạy từ 00:40: V028 rồi V066 (a2f3c3b6d98738791, báo cáo `sua-v028-v066-bo-y-te-270102.md`); V045, V054 và 6 mục sửa V050 (a8a6432da2cb073dc); V071 (aedb8c300db2830d4, `dung-v071-270102.md`, dừng cho phiên chính xem mốc số trước khi dựng). Khi ba video này rảnh máy: sửa V048, V049, V057–V065, V067–V069 theo `ra-noi-dung-video-con-lai-261231.md`, kèm bỏ xoay.
- 01:10, chủ kênh: **sửa mọi thứ cho xong hết, làm tới khi xong**; không mở video mới; kế hoạch số liệu ở `plans/270102-0115-so-lieu-hang-tuan/plan.md`, nhánh `ci/bao-cao-kenh-thu-tu` chờ merge trước tối 05/01.
- Web: xong (635ccd4), thẻ `web-lich-tam-soat-bo-y-te` chờ bác sĩ. Duyệt rồi mới hỏi tạo PR.
- 01:07: đã giao công cụ tầm soát và 2 bài web (worktree `lich-tam-soat-byt`, báo cáo `lich-tam-soat-bo-y-te-web-270102.md`); không PR, chờ bác sĩ. Lịch kế tiếp: 06:06.
- V050 duyệt cả 3 phần: làm tiếp V045, V054 (rồi V067–V069).
- Duyệt trên bàn: V072, V070 (9 điểm bác sĩ; 3 phần hình chưa bấm), `ra-noi-dung-video-ngan`, `ra-noi-dung-video-dai`. 9 thẻ tắt xoay V043–V055 ngắn mang ghi chú "Claude ghi lại từ phiên AllProject": hỏi lại chủ kênh một câu trước khi thay tệp Release.
- Lô V074 expired, 0/11. 00:46: agent a52ee48e66fc6956b đang vẽ thẳng 11 ảnh rồi dựng. Xong V074 thì gọi agent này sửa V057–V065.

- 01:30: **PR #133** (báo cáo kênh sang thứ Tư) đã tạo, kiểm tra đạt, chờ chủ kênh merge trước tối 05/01. V071 đã có giọng (7:58); phiên chính đã xem mốc số, yêu cầu sửa c6-3 (tuổi bắt đầu nhũ ảnh ở nhóm nguy cơ cao) và kiểm lại 6 nguồn Mỹ, rồi dựng tiếp (agent aedb8c300db2830d4). Lô ảnh V071 `batch_6b37e929e9f48190aa766610c8389f32`, 80 ảnh, hạn 00:58 ngày 03/01; không vẽ thẳng cả lô vì vượt trần 2 USD.

- 01:45: V071 đã sửa c6-3, kiểm đủ 6 nguồn Mỹ, viết xong mã cảnh (976ed78, giọng 8:13). Chỉ còn chờ lô ảnh; ảnh về thì gọi lại agent aedb8c300db2830d4 để xem ảnh và dựng (sau V028, V074, V045). Ghi vào thẻ duyệt: nghe chữ "loét" ở 1:01, 2:07, 6:11.

- 01:58: V028 xong bản Facebook (8cc51f6, nhánh `feat/video-v028-lich-bo-y-te`), thẻ `v028-lich-bo-y-te` chờ duyệt. Duyệt rồi thì trong worktree `v028-vu`: `node scripts/tai-video-len-release.mjs ung-thu-vu`, sau đó push nhánh này đè lên `feat/video-v027-ung-thu-vu`. **Chưa duyệt trước 20:05 ngày 03/01 thì phải giữ lại** (ô cuối dòng V028 trên `ops/lich-hen-dang`, cần chủ kênh đồng ý; cách làm ở báo cáo `sua-v028-v066-bo-y-te-270102.md`). Agent a2f3c3b6d98738791 đang làm V066, rồi bản YouTube 1440p của V028. Mô tả V028 trong `youtube/lich-dang.json` trên main còn câu cũ, cần PR.
- 02:12: V074 dựng xong (b9aa6f4), đang sửa một thẻ ("không thở BÌNH THƯỜNG") trước khi lên bàn; tệp xem cũ đã tải lên nhưng chưa có thẻ. Agent a52ee48e66fc6956b sửa V074 rồi V057–V059 (báo cáo `sua-v057-v065-270102.md`), sau đó gọi tiếp V060–V065. Lời của các video này viết không phụ thuộc thời điểm vì chỗ trống trong lịch đã qua Tết.
- 02:23: V066 theo Bộ Y tế xong (46eb712), đã thay vào thẻ `v066-ban-sua-lich-tam-soat`. Agent a2f3c3b6d98738791 đang dựng bản YouTube 1440p của V028.
- 02:56: agent a2f3c3b6d98738791 sửa lại thẻ nguy cơ cao ở 5:51 và caption V028 (tránh hiểu nhầm nhũ ảnh từ 25), dựng lại 1080p và 1440p, rồi làm V048, V049. Bản mới về thì thay tệp trong thẻ `v028-lich-bo-y-te`. **Mọi bản dựng bằng `render:seek` phải giải mã hết bằng `ffmpeg -v error -i <mp4> -f null -`** (V066 từng hỏng ở giây 87 mà các kiểm khác không thấy); đang quét 16 video cũ, gồm V056 đã hẹn.
- 03:20: quét 16 video + V050, V054: không tệp nào có khung hỏng; V056 thẻ chữ đọc rõ. V050 bản sửa số liệu (5ec1436) lên bàn: `v050-sua-so-lieu-p1..p3`. V054 (580e6ac) chưa lên bàn: đang đọc lại câu c4-2 cho khớp mốc 3 tháng. Agent a8a6432da2cb073dc: V054, rồi V067 (dừng báo), V068, V069. Lô ảnh V045 `batch_6b37e460cf38819097472dde75694299` (81 ảnh, gửi 00:37 ngày 02/01) cũng 0/81; phiên chính theo dõi, ảnh về thì nhắn agent này.
- 04:10: V054 (6492570) lên bàn: `v054-khuon-v056-p1..p3`, lời đã có mốc 3 tháng. **Kho tệp bàn duyệt đầy 1 GB:** đã xóa 5 tệp do phiên này tải lên và đã thay; còn trống khoảng 47 MB. Bản xem từ nay nén 960x540, `-crf 27`, khoảng 9–13 MB mỗi phần. Còn khoảng 24 tệp cũ không thẻ nào dùng (so `list_assets` với `reviews`), muốn xóa phải hỏi chủ kênh.
- 04:15: V028 bản sửa lần 2 (2b1b8bc, chữ 5:51 và caption) đã lên bàn, thẻ `v028-lich-bo-y-te` v2, chờ duyệt trước 18:00 ngày 03/01. Duyệt xong mới thay tệp Release và đẩy nhánh `feat/video-v027-ung-thu-vu`. Đã hỏi chủ kênh: có được giữ V028 trong bảng nếu chưa duyệt, xóa khoảng 24 tệp cũ trên bàn, thay Release 8 video ngắn; chưa có trả lời.
- 05:15: V048 bản bỏ xoay (0cd1529) lên bàn, chờ duyệt. V049 (b258db8) **chưa đưa lên**: thẻ chữ đè nhau từ khoảng giây 52,6 và tiêu đề "TIN TỐT" loé dưới nửa giây; đã giao lại tác tử V028/V048/V049 sửa, đồng thời rà cùng lỗi ở 9 video ngắn khác (chỉ đọc). Lô ảnh V045 vẫn 0/81 lúc 04:54, lệnh chờ đã chạy lại.
- 05:30: V067 bản b780dec **chưa đưa lên bàn**: nhãn đau bụng chỉ sai chỗ (phải chỉ vào gan), mũi tên còn sót, virus vẽ giống corona, c5-2 thiếu năm, c3-4 cần đọc lại. Đã giao tác tử sửa rồi làm tiếp V068. Khi lên bàn nhớ hỏi bác sĩ: "không đi tiểu quá 6 giờ" (QĐ 3848 xếp vào dấu hiệu cảnh báo) đang nằm chung thẻ "đi cấp cứu ngay".
- V074 (f2a6b4c) và V059 (5055ba4) đã lên bàn, chờ duyệt. V058 **chưa lên**: phải bỏ câu "người nhà dương tính" (tin mới hơn nói chỉ là kháng thể, WHO chờ mẫu thứ hai). V057 **chưa lên**: nhãn "Độc tố vẫn còn" chỉ sai chỗ; khi lên bàn nhớ ghi các câu đã cắt để còn dưới 90 giây. Cùng tác tử đang sửa hai video này rồi làm V060–V065.
- 05:40: V049 bản sửa (30d70ed) đã lên bàn, chờ duyệt. Rà thấy 7 chỗ đè chữ (V051, V052, V053, V055) và 4 tiêu đề loé (V046, V047, V048, V053); cùng tác tử đang sửa trên nhánh, **không** đụng Release. Chỉ thay Release khi chủ kênh đồng ý, và dùng bản mới sau đợt sửa này, không dùng bản bỏ xoay cũ. Xong V048 thì thay bản xem trên thẻ.
- 06:08: ba tác tử đều đang chạy, không bị ngắt. V048 còn vệt cắt ngang dưới ảnh lát cắt da: đang sửa, kiểm cùng lỗi ở 9 video ngắn; xong mới thay bản trên thẻ. V057 (0a38635), V058 (b0aeada), V067 (b7ff3d6) đã commit bản sửa, chờ tác tử báo và phiên chính xem khung hình. Lịch kế tiếp đã đặt: 11:06.
- V048 bản cuối (5889983, hết vệt cắt ngang) đã thay trên thẻ, chờ duyệt. Còn lại của đợt sửa chữ: V047 (có thêm vạch ngang), V046, V051, V052, V053, V055.
- V067 bản sửa (b7ff3d6) đã lên bàn: `v067-sot-xuat-huyet` (phần 1), `-p2`, `-p3`; bác sĩ quyết cách ghép "không đi tiểu quá 6 giờ". Tác tử đang dựng V068.
- 06:50: V068 (03237fa) đã lên bàn: `v068-roi-loan-mo-mau` (phần 1), `-p2`, `-p3`. V068 phải đăng sau V042 (04/03/2027). Tác tử a8a6432da2cb073dc đang làm V069. Kho bàn duyệt từng đầy hẳn; đã thay ba bản xem V070 (do phiên này tải) bằng bản nén, còn trống khoảng 29 MB. Cần thêm chỗ thì nén lại các bản xem do chính phiên này tải (kiểm bằng transcript hoặc sha256 trong scratchpad); tệp cũ của phiên khác phải chờ chủ kênh đồng ý.
- Lệnh chờ ảnh V045 (`cho-lo-v045.mjs`) chạy đến khoảng 06:50, V071 (`cho-lo-v071.mjs`) đến khoảng 07:30; hết lượt thì chạy lại. Cả hai lô đều 0 ảnh ở lần xem gần nhất.

- 07:45: V057, V058 (bản v2) **chưa lên bàn**: V057 bảng đè chữ "ĐI VIỆN NGAY" (giây 53,5), chấm "Salmonella" bị phụ đề che (giây 11,7); V058 nhãn "Phổi" loé (giây 37,7). Đã giao a52ee48e66fc6956b sửa, chờ tệp `v057-540-v3.mp4`, `v058-540-v3.mp4`, và rà cùng lỗi ở V059–V065. Lệnh chờ ảnh: V045 chạy đến khoảng 08:50, V071 đến khoảng 09:30; cả hai vẫn 0 ảnh.

- V069 (c958f08) đã tải lên bàn: `v069-ung-thu-phoi` (phần 1), `-p2`, `-p3`. Kho bàn duyệt còn khoảng 65 MB sau khi thay ba bản xem `v050-khuon-v056-p1..p3` bằng bản nén. Cần thêm chỗ thì nén tiếp các bản so sánh tắt xoay ngày 31/12 do phiên này tải (13–20 MB mỗi tệp); đừng nén V054, V067, V068, các bản đó đã nhỏ. Tác tử a8a6432da2cb073dc đã xong, chờ ảnh V045 thì gọi lại.

- 08:05: bản sửa chữ V052 (403518f), V055 (81a51dc), V048 (5889983) đã xem và đạt; bản 1080p và sha256 ở báo cáo `sua-v028-v066-bo-y-te-270102.md`. V046, V047, V051, V053 còn nhãn bị đè hoặc loé, đã giao lại a2f3c3b6d98738791, chờ `vNNN-540-v4.mp4`. V043, V044 không đổi. Release **chưa thay**, chờ chủ kênh đồng ý. Nhánh V047 và V048 cùng sửa `video/src/common/canh-anh.tsx` (`dai`, `nenMep`): khi merge phải giữ cả hai.

- 08:20: V057 (b375f41) và V058 (94ecdae) bản v3 đã xem, đạt, đã thay trên thẻ, chờ duyệt. V058: trước ngày đăng phải kiểm lại số ca. V059 (4428958) bản v3 cũng đạt, đã thay trên thẻ. V060–V065 đang dựng. Kho còn khoảng 52 MB.

- 08:55: V046 (e111fef), V047 (dec6bf1), V051 (cfc7239), V053 (768e226) bản v4 đã xem, đạt. Sáu thẻ `v046/v047/v051/v052/v053/v055-ban-cuoi` đã lên bàn, chờ đồng ý thay Release. Khi thay: dùng bản 1080p trong worktree, sha256 ở mục v4 (V046, V047, V051, V053) và mục trước đó (V052, V055) của `sua-v028-v066-bo-y-te-270102.md`; V043, V044 dùng bản tắt xoay. Kho bàn duyệt còn khoảng 48 MB, đủ cho V060–V065. Cần thêm thì nén các bản so sánh tắt xoay ngày 31/12 do phiên này tải.

V061 và V065 bản sửa (540p v2) đã lên bàn duyệt sáng 02/01 (thẻ version 2). V060, V062, V063, V064: agent a52ee48e66fc6956b đang sửa hình thành v3 (dòng cuối danh sách chớp, thẻ đơn vị cồn tràn viền, phụ đề che dòng SỐT CAO CỨNG CỔ, tách thẻ 'có bé không sốt'); xong thì xem khung, tải lên, cập nhật bốn thẻ (version 1), ghi câu đổi theo plans/reports/sua-v057-v065-270102.md.

V060, V062, V063, V064 bản v3 đã xem khung và lên bàn duyệt lúc ~10:00 ngày 02/01 (thẻ version 2). Như vậy V057–V065 đều xong, chỉ chờ duyệt. Còn lại: V045 và V071 chờ lô ảnh; V028 chờ duyệt trước 18:00 ngày 03/01.

- 11:10 ngày 02/01: bàn duyệt chưa có quyết định mới, V028 vẫn chờ, PR #133 chưa merge. Không agent nào bị ngắt. V072 đã duyệt nhưng bảng lịch kín đến 30/03; chỗ trống kế tiếp 01/04/2027 (mở cửa sổ 04/03), cần hỏi chủ kênh ngày rồi mới tạo Release và thêm dòng. Lịch kế tiếp đã đặt: 16:06.

- 14:15 ngày 02/01: lô ảnh V071 về đủ 80/80, đã gọi agent aedb8c300db2830d4 xem ảnh và dựng (bản xem ba phần ở scratchpad\v071\v071-p1..p3.mp4). Xong thì phiên chính xem khung rồi lập thẻ V071, nhớ ghi nghe chữ 'loét' (1:01, 2:07, 6:11). Lô V045 vẫn 0/81. V028: chủ kênh đã hỏi cần thay gì, đã giải thích, chưa trả lời ok hay giữ lại.

- 14:35 ngày 02/01: lô ảnh V045 về đủ 81/81, đã gọi agent a8a6432da2cb073dc xem ảnh và dựng (bản xem ở scratchpad\v045\v045-p1..p3.mp4), dùng chung khóa GPU với V071. Không còn lô ảnh nào phải chờ, không cần chạy lại lệnh theo dõi. Kho bàn duyệt còn khoảng 14 MB (ước tính): trước khi tải V071 và V045 (khoảng 60 MB) phải nén và thay các bản so sánh tắt xoay ngày 31/12 do phiên này tải.

- 14:50 ngày 02/01: đã nén và thay chín bản so sánh tắt xoay ngày 31/12 (V043 hai tệp, V044, V046, V047, V051, V052, V053, V055), xóa bản nặng cũ. Kho bàn duyệt trống khoảng 101 MB, đủ cho V071 và V045. Bản gốc còn trong scratchpad tat-xoay và v043.

- 15:58 ngày 02/01: V045 bản 3e4b939 dựng xong, giải mã sạch, **chưa lên bàn**: đã đọc QĐ 2131/QĐ-BYT ngày 14/07/2026 (COPD) và giao lại agent a8a6432da2cb073dc đổi ba chỗ sang số Bộ Y tế (ngưỡng 0,7; phục hồi 6–8 tuần, 20–30 phút mỗi buổi; 4,2% năm 2009), xác minh lịch vắc xin CDC, sửa dòng 'Tức ngực' hiện sớm. Chờ v045-p1-v2..p3-v2.mp4. Nghe lại: 'Hãy gọi', 'môi', 'đau lan' ở đoạn cấp cứu. V071: agent aedb8c300db2830d4 vẫn đang dựng.

- 16:05 ngày 02/01: V071 (cb535fa, 8:31) đã giải mã sạch, xem khung đạt, lên bàn: `v071-tam-soat-theo-tuoi` (phần 1), `-p2`, `-p3`, chờ duyệt. Bàn duyệt chưa có quyết định mới. Kho còn khoảng 65 MB (ước tính), đủ cho V045. Chỉ còn V045 đang sửa (agent a8a6432da2cb073dc, chờ v045-p1-v2..p3-v2.mp4; thẻ cũ `v045-copd` version 4, trạng thái changes). Lịch kế tiếp: 21:06.

- 16:30 ngày 02/01: V045 v2 (0c7a8d8) giải mã sạch, xem khung đạt trừ **biểu đồ thổi khí c4-2/c4-3 vẽ ngược** (đường thở hẹp cao hơn bình thường ở giây đầu). Đã giao agent a8a6432da2cb073dc sửa, chờ `scratchpad\v045\v045-p2-v3.mp4`; phần 1 và 3 dùng bản v2. **Chưa lên bàn.** Khi lập thẻ: cập nhật `v045-copd` (version 4) làm phần 1, thêm `-p2`, `-p3`; ghi bác sĩ xem lại số WHO (thứ ba, 3,4 triệu ca năm 2023) vì who.int chặn công cụ đọc (403), và các điểm trong báo cáo `dung-v045-v054-270102.md`.

- 16:35 ngày 02/01: V045 (c7b0e57, biểu đồ đã sửa) lên bàn: `v045-khuon-v056-p1`, `-p2`, `-p3`, chờ duyệt; thẻ cũ `v045-copd` giữ nguyên làm lịch sử. **Mọi video đang làm đã sửa xong và lên bàn, không agent nào còn chạy.** Kho bàn duyệt còn khoảng 33 MB (ước tính). Còn lại chỉ chờ chủ kênh và bác sĩ: V028 trước 18:00 ngày 03/01, PR #133 trước tối 05/01, các thẻ duyệt, ngày đăng V072, đồng ý thay Release, đồng ý xóa tệp cũ trên bàn. Lịch 21:06 chỉ để đọc quyết định mới.

- 21:10 ngày 02/01: bàn duyệt chưa có quyết định mới, V028 vẫn chờ, PR #133 chưa merge. Không còn việc dở nên không đặt lịch 01:06; lịch kế tiếp 11:06 ngày 03/01 để nhắc V028.

- 23:45 ngày 02/01: **chủ kênh đồng ý V028, đã thay xong, đừng chạy lại.** Release `video-ung-thu-vu` có `ung-thu-vu.mp4` mới (sha256 53eb1bac…), nhánh `feat/video-v027-ung-thu-vu` ở 2b1b8bc. Máy NUC tự hẹn khoảng 20:05 ngày 03/01 cho 17:30 ngày 31/01. Chủ kênh yêu cầu commit hết lên git và **tạm dừng tới thứ Tư 06/01**. `chi-phi.json` của 17 nhánh V045–V069 và ghi chép `plans/` (nhánh `docs/video-ghi-chep-270102`, chưa có PR) đã đẩy lên.

**Việc thứ Tư 06/01:**
1. Kiểm V028 đã được hẹn đúng bản mới chưa (nhánh `ops/nuc-trang-thai`), và V056 đã đăng Facebook 17:30 ngày 05/01.
2. Xem PR #133 đã merge chưa. Chưa merge thì báo cáo không tự chạy sáng thứ Tư.
3. Đọc quyết định mới trên bàn duyệt, làm theo thẻ đã duyệt (thay Release, đặt ngày).
4. Viết trang phân tích đầu tiên theo `plans/270102-0115-so-lieu-hang-tuan/plan.md`, đề xuất 2–3 chủ đề.
5. V028 bản YouTube: cần bản 1440p và phụ đề trên Release trước khoảng 14/01, và PR sửa `mo_ta` trong `youtube/lich-dang.json`.
6. Hỏi ngày đăng V072 (trống gần nhất 01/04/2027).
Hạn mức của chủ kênh làm mới mỗi 5 giờ; từ 02/01: 01:00, 06:00, 11:00, 16:00, 21:00. Nếu bị ngắt, đọc tệp này rồi làm tiếp.

## Đang chạy (subagent của phiên chính)

| Việc | Agent | Báo cáo |
|---|---|---|
| V072–V076: đọc giọng, vẽ ảnh cả năm; dựng V073 làm mẫu rồi dừng cho phiên chính xem | a52ee48e66fc6956b | `plans/reports/dung-v072-v076-270101.md` |
| V070: giọng, ảnh, mã, đoạn thử 60 giây rồi dừng | aedb8c300db2830d4 | `plans/reports/dung-v070-270101.md` |
| V050 vòng hai: đã dừng, chờ lô ảnh `batch_6b36344028b08190a48b9a5ad7701722` (29 ảnh, hạn khoảng 18:15 ngày 01/01). Không gửi lại lô. Ảnh về thì gọi lại agent bằng SendMessage | a8a6432da2cb073dc | `plans/reports/dung-v050-khuon-v3-261231.md` |

Lệnh kiểm trạng thái lô V050: script `cho-lo-anh-v050.mjs` trong scratchpad của phiên, chạy nền, mỗi lượt tối đa 115 phút.

## Thứ tự làm tiếp

1. V050: ảnh về, dựng, kiểm, xem khung hình, đưa lên bàn duyệt (3 phần, `wide: true`).
2. V073: phiên chính xem mẫu, rồi cho dựng V072, V074, V075, V076; mỗi video một thẻ kèm điểm bác sĩ cần quyết.
3. V070: xem đoạn thử, rồi dựng cả video.
4. V071: chờ bác sĩ trả lời thẻ `lich-tam-soat-bo-y-te`. Trước khi đọc giọng, đổi "nửa chục năm" thành "cứ 5 năm, một lần" và kiểm bằng Whisper.
5. V045, V054, V067–V069: chờ chủ kênh xem V050.

## Chờ chủ kênh và bác sĩ

- `lich-tam-soat-bo-y-te`: trả lời trước tối 03/01 nếu muốn sửa V028.
- `v056-bac-si-xac-nhan`: trước 03/01; ngày đăng V056 (Facebook 05/01, YouTube 11/01) chưa được đồng ý.
- 8 thẻ so sánh tắt xoay, `v066-ban-sua-lich-tam-soat`, `ra-noi-dung-video-ngan`, `ra-noi-dung-video-dai`.

Không tạo Release, không hẹn đăng, không merge khi chưa có duyệt.
