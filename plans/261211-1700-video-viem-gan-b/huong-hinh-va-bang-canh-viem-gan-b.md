# Hướng hình và bảng cảnh V023 "Viêm gan B" (16:9, 60 cảnh, 9 chương)

Ngày 11/12/2026. Bản thiết kế để chủ kênh xem trước khi dựng, chưa có mã. Kịch bản đã duyệt: `kich-ban-viem-gan-b.md`; nguồn: `nguon-viem-gan-b.md`. Phong cách theo `plans/261211-0013-video-benh-tieu-duong/huong-hinh-v2.md` (2D SVG "thế giới", máy quay Hermite, thị sai 4 đến 5 lớp, vật ẩn dụ có hai chấm mắt, phụ đề một dòng không hộp, nền kem và hồng đào, không 3D, không nhân vật dẫn chuyện). Mốc giây chưa có: V023 chưa có `timeline.json`, mọi mốc hành động sẽ lấy theo chữ khoá (`tuKhoa`) sau khi tạo giọng.

## QUYẾT ĐỊNH CỦA CHỦ KÊNH (11/12/2026 tối) — GHI ĐÈ mọi chỗ khác trong tệp này

1. **Virus KHÔNG có mắt và không có biểu cảm.** Virus chỉ là hình dáng virus (hạt tròn tím có gai bo tròn), không chớp mắt, không ngơ ngác, không rụt rè, không cười. Mọi chỗ dưới đây ghi "hai chấm mắt", "chớp mắt", "mắt trung tính", "mắt ngơ ngác" đều bỏ; diễn đạt hành động của virus chỉ bằng chuyển động (lăn, trượt, co lại, biến mất). Các vật ẩn dụ khác (cờ, mảnh ghép kháng thể, con dấu...) giữ như thiết kế; "vật có mắt" chỉ còn áp dụng cho vật nào không phải virus.
2. Hình Blumberg: nhà khoa học nét mực, không dùng ảnh thật. (Duyệt)
3. Biểu tượng quan hệ tình dục ở c4-2: hai trái tim cách nhau kèm tam giác cảnh báo, không hình cơ thể. (Duyệt)
4. Cầu nối xuyên cửa sổ 4→5: làm (hạ xuống mờ qua màu kem chỉ khi thiếu công). (Duyệt)

Các tên tệp V022 nhắc dưới đây đã mở kiểm trong `D:\Project\bsquyen\.worktrees\dai\video\V022 - 2026-12-11 - benh-tieu-duong\canh-v2\` (và `video\src\dai\`). Tên tệp V023 là ĐỀ XUẤT, chưa tồn tại.

## 1. Tóm tắt hướng hình

Ý chung: **"Thành phố gan"**. Cơ thể là một con phố có sông (mạch máu) và những ngôi nhà sáng đèn (tế bào gan); lịch sử và phòng bệnh diễn ra trên **bàn giấy** và **trạm xét nghiệm**; lây truyền diễn ra ở **ngã tư** ngoài đời. Bốn thế giới, cộng một bảng thông tin cho Chương 7:

| Thế giới | Dùng cho | Vì sao |
|---|---|---|
| **P. Phố gan** (dựng lại từ bộ "Phố tế bào" của V022, đổi màu, nhà = tế bào gan, nhà máy lọc trên đồi thay xưởng tuỵ) | Ch1, Ch3, Ch6, đầu Ch8 (phố đêm) | Gan là cơ quan "làm việc thầm lặng": hình con phố có đèn nhà hợp ý "âm thầm nhiều năm", "viêm", "xơ" (gạch xám thay dần), "không đơn độc" (cửa sổ cùng sáng). Tái dùng nhiều nhất. |
| **G. Bàn giấy lịch sử** (V022, giữ nguyên bộ khung và đồ trên bàn) | Ch0, Ch2, cuối Ch8 | Lịch sử 1965, 1976, 1981, 1986 hợp lịch xé, huy chương, ống nghiệm vẽ mực. |
| **X. Trạm xét nghiệm** (phố buổi sáng với các trạm, như Ch5 của V022; thay đồng hồ ba vùng bằng "đèn" và "cổng ba đèn") | Ch5 | Ba xét nghiệm = ba trạm; bốn trạng thái = bốn khách đi qua cổng, thay cho bảng 3x4. |
| **N. Ngã tư và bếp nhà** (mới, lắp từ biển chỉ đường, hạt đậu, bếp và bàn ăn của V022) | Ch4 | Bốn đường lây = bốn biển ở ngã tư; "không lây" = con đường xanh dẫn tới bàn ăn gia đình. |

Vật ẩn dụ chính (bộ vật dùng chung, tệp `vat-gan.tsx` do người dựng khung làm trước, mục 4):

| Vật | Hình | Ý | Soát liên tưởng, kỳ thị, đáng sợ |
|---|---|---|---|
| **Virus** | Hạt tròn tím lavender `#8E7CC3`, gai ngắn đầu tròn bo, hai chấm mắt, không miệng; nhỏ hơn nhà và nhỏ hơn chữ trên hình | Khách không mời, rụt rè, không hả hê | Không nhọn, không đỏ, không to. **Biến mất hoặc rất nhỏ** ở mọi đoạn NGHIÊM (c3-6, c3-7, c6-6, c6-8, c6-9, c7-4). Hình tròn có gai bo, không giống bộ phận cơ thể. Không bao giờ gắn lên hình người (không đánh dấu ai là người bệnh). |
| **Cờ vàng** (HBsAg) | Lá cờ nhỏ cắm trên vỏ virus, `#F2B33D` viền navy | "Dấu hiệu bên ngoài" của virus, thứ xét nghiệm tìm | Cờ phẳng, vô hại. |
| **Mảnh ghép xanh ngọc / mái che xanh** (anti-HBs, vắc-xin) | Mảnh puzzle `#5FB5AA` vừa khớp lá cờ; nhiều mảnh ghép lại thành mái che trên ngôi nhà | Kháng thể và vắc-xin = "áo giáp" mềm; thay hình chữ Y | Không dùng hình Y, không khiên có gai. Virus chạm mái che thì trượt đi, không bị đánh. |
| **Con dấu lõi** (anti-HBc) | Con dấu tròn "đã gặp" in lên thẻ (dùng lại `ConDau`) | Dấu vết suốt đời, vắc-xin không để lại | Trừu tượng. |
| **Gạch xám** (xơ gan) | Viên gạch xám be thay dần viên gạch ấm trên tường nhà | Mô sẹo thay mô lành | Không đỏ, không cơ quan thật bị cắt, không mặt. |
| **Giọt tím nhạt** (máu, dịch cơ thể) | Giọt tròn pastel `#E9B8D6`, không đỏ | Chất mang virus | Không máu thật, không vết thương. Ở c7-4 "ra máu" chỉ bằng chữ và giọt cam đất nhỏ. |
| **Hạt đậu** (người) | Dáng hạt đậu không mặt, cả nhà khác kích cỡ; trẻ nhỏ là hạt đậu nhỏ quấn chăn | Con người, mẹ và bé tượng trưng | Không ai bị tô màu hoặc dấu riêng. Mẹ-bé: hạt đậu lớn bế hạt đậu nhỏ, không cảnh sinh. |

Màu: giữ bảng V022 (mục 2.1 của `huong-hinh-v2.md`). Cam đất `#C0561B` cho "viêm" nhạt, không đỏ báo động. Mọi hình có người đi kèm nhãn "Hình minh họa". Không dấu X đỏ ở Chương 4 (dấu tích xanh).

## 2. Bảng chương

Mức tái sử dụng V022: cao (lắp lại gần nguyên bộ vật), vừa, thấp (thế giới mới).

| Ch | Thế giới | Vật chính | Máy quay | Tái dùng V022 | Ranh vào chương này |
|---|---|---|---|---|---|
| 0 Mở đầu (4 cảnh) | G | Bản đồ vẽ mực với chấm tím nhạt, lá gan bằng chì, lọ vắc-xin, ống máu, virus nhỏ ló sau mép giấy | Lướt dọc bàn, kết bằng tờ tranh Phố gan lớn dần lấp khung | Cao (bàn giấy, `ChuVietTay`, `ButChi`; mẫu `ch-a-chuong0.tsx`) | đầu video |
| 1 Là gì (5) | P | Phố gan, nét mực hình lá gan, virus, biển cột mốc "6 tháng", biển số liệu | Lùi lên cao, trượt theo sông, bay lên bản đồ | Vừa (kit phố: `MachMau`, `NhaPho`, `XuongPho`, `HangNguoi`, `TienCanh`) | **Vật**: tờ tranh Phố gan lớn dần (như V022 ch0→1) |
| 2 Lịch sử (7) | G | Lịch xé, bản đồ Úc vẽ mực, virus vẽ mực có cờ, huy chương Nobel, ống nghiệm, dải giấy 1965→vắc-xin | Trượt một chiều dọc bàn, mỗi mốc một cụm đồ | Cao (`the-gioi-ban-giay.tsx`, `HuyChuong`, `ConDau`, `LichXe`) | **Vật**: Phố gan co thành tờ giấy trên bàn (như V022 ch1→2) |
| 3 Cơ chế (8) | P (chiều muộn) | Ngã ba "Người lớn / Trẻ nhỏ", cổng tỉ lệ, phao triệu chứng, gạch xám, kính lúp-đèn | Trượt theo hạt đậu qua cổng, lùi chậm khi "xơ gan", đứng gần yên ở c3-7 | Vừa (`ch-c-chuong3.tsx` phố chiều muộn, `Phao`, `LichTreo`) | dip-to-cream |
| 4 Lây truyền (7) | N | Ngã tư bốn biển, giọt tím, con đường xanh "không lây", cả nhà ăn cơm, cửa sổ sáng đèn | Xoay chậm quanh ngã tư, vào bếp, lùi ra hiên | Thấp (chỉ `BienChiDuong`, `BienGoTong`, `HangNguoi`, `BepNen`, `BanAn`, icon) | dip-to-cream |
| 5 Chẩn đoán (8) | X | Ba trạm (cờ, mảnh ghép, con dấu), cổng ba đèn, ba thiết bị, biển tuổi, ngã rẽ | Lia dọc dãy trạm, theo khách qua cổng, không cắt | Vừa (`ch-c-chuong5.tsx` bố cục trạm, `LichTreo`, `IconXetNghiem`) | **Vật**: máy quay xuyên ô cửa sổ sáng của c4-7 vào phòng xét nghiệm |
| 6 Xử lý (10) | P (ban ngày) | Mái che xanh lắp dần, đồng hồ 24 giờ, nôi, hộp thuốc, lịch 6 tháng, ba cổng nhóm | "Một ngày trên con phố": đi dọc phố qua các trạm, như Ch6 V022 | Cao (`ch-d-chuong6.tsx` mẫu, `DongHoTuong`, `TramThuoc`, `TramDo`, `TuLanh`, `ch-d-ve.tsx` icon) | dip-to-cream |
| 7 Cần biết (6) | B (bảng thông tin) | Biểu tượng phẳng, đồng hồ 24 giờ, "115" | Gần đứng (trôi 1 đến 2%), vật nảy nhẹ | Cao (`ch-d-chuong7.tsx`, icon `IconPhongCC`, `IconLuLan`, `IconBonChon`) | dip-to-cream kem trầm |
| 8 Kết (5) | P (đêm) rồi G | Phố đêm trên tờ giấy, dòng mực 1965 tới nay, lưới 100 ô sáng, màn kết | Lùi từ tờ tranh ra bàn, trôi chậm | Cao (`ch-a-chuong8.tsx`, `ch-a-pho-dem.tsx`, `ManKetNgang`) | **Vật**: tờ giấy co về 50% rồi mở thành tranh phố đêm (như V022 7→8) |

Tóm tắt ranh: 4 ranh nối bằng vật (0→1, 1→2, 4→5, 7→8); 4 ranh dip-to-cream (2→3, 3→4, 5→6, 6→7; thêm 4→5 nếu cầu nối xuyên cửa sổ làm không kịp). Cắt cứng không dùng. Ranh 4→5 (xuyên cửa sổ) là ranh mới duy nhất; nếu thiếu công, hạ xuống dip-to-cream kem ấm sáng như V022. `chuyen-chuong.ts` của V022 gắn với `timeline.json` của V022: V023 tạo bảng ranh riêng.

## 3. Bảng cảnh (60 dòng)

Thế giới: P Phố gan, G Bàn giấy, X Trạm xét nghiệm, N Ngã tư và bếp, B Bảng thông tin. "Chữ" chỉ nhãn trên hình (phụ đề do khung ghép vẽ, không tính). Mọi con số chữ phải có trong `nguon-viem-gan-b.md`. NGHIÊM = không SFX, nhạc hạ 2 đến 3 dB, virus không có mặt hoặc rất nhỏ, không nét vui, theo `docs/video-giong-dieu.md`.

| Cảnh | TG | Hành động chính | Vật chuyển động | Chữ trên hình | Ghi chú an toàn |
|---|---|---|---|---|---|
| c0-1 | G | Bản đồ thế giới vẽ mực trải ra, máy quay lướt từ góc này sang góc kia | Chấm tím nhạt nở dần khắp bản đồ như đèn nhỏ; bút chì lăn tiền cảnh | "Hình minh họa" | Chỉ là minh họa, không phải số đo; không tô đỏ vùng nào |
| c0-2 | G | Tờ nháp có bóng lá gan bằng chì, thở nhẹ; lọ vắc-xin và ống máu trượt vào mép bàn đúng lúc "phòng ngừa", "phát hiện" | Lá gan phập phồng 1,5%; đèn bàn lung linh; hai vật nảy vào | "Âm thầm" (viết tay) | Lá gan phẳng, không mặt người |
| c0-3 | G | Chữ "Viêm gan B" viết bằng mực từng nét; virus nhỏ ló sau mép giấy, nhìn rồi lăn đi | Nét mực chạy; virus lăn, chớp mắt | "Viêm gan B" | Virus nhỏ hơn chữ, mắt trung tính, không cười |
| c0-4 | G | Máy quay trôi tới tờ tranh Phố gan có ô cửa sổ sáng đèn, tranh lớn dần lấp khung | Tranh lớn lên; hơi ấm của đèn | Không | Câu "không gì làm bạn sợ": cửa sổ sáng, tông ấm; khung cuối = khung đầu c1-1 |
| c1-1 | P | Máy quay lùi lên cao; đường mực vẽ bao con phố thành hình lá gan; vài nhà ngả cam nhạt (viêm) lan nhẹ | Virus nhỏ trôi theo sông mạch máu; hơi bốc từ nhà máy lọc | "Gan" (1,5 giây) | Lá gan nét phẳng, tô nâu hồng nhạt; cam đất không đỏ; không mặt người |
| c1-2 | P | Con đường ngắn có cột mốc "6 tháng"; virus đi qua vài nhà rồi các nhà sáng lại (cấp, ngắn hạn) | Lịch lật nhanh dưới cột mốc; đèn nhà tắt rồi bật | "Cấp", "6 tháng" | Nhà "hơi mệt" rồi tươi lại, không đáng sợ |
| c1-3 | P | Đường kéo dài tới chân trời; virus ở lại trước một nhà, lịch lật dài | Lịch lật chậm; thị sai lớp xa trôi | "Mạn" | Virus không cười, nhà mệt nhẹ, không đổ nát |
| c1-4 | P | Máy quay bay lên cao tới tấm biển thế giới; sau đó trượt sang khu "Tây Thái Bình Dương" trên bản đồ vẽ mực | Biển nảy lên; chấm sáng tụ tại khu đó | "240 triệu · 2024", nguồn "Tổ chức Y tế Thế giới" (28 px); "khoảng 5%" | Thẻ số liệu duy nhất nổi của chương; nhãn "Hình minh họa" cho bản đồ |
| c1-5 | P | Phố sáng lên, máy quay đi qua ba trạm ven đường theo lời | Đèn từng trạm bật; lọ vắc-xin, ống máu, kính lúp nảy nhẹ | "Vắc-xin", "Xét nghiệm", "Theo dõi" | Tin tốt, tông ấm; ba nhãn không đồng thời (tối đa 2) |
| c2-1 | G | Ruy băng chương kiểu giấy; lịch xé tới 1965; bản đồ nước Úc vẽ mực với một ống máu nhỏ; thẻ tên viết tay | Tờ lịch xé bay; nét mực vẽ dần; nhà khoa học nét mực (áo choàng) | "1965", "Baruch Blumberg", "Kháng nguyên Úc" | Không vẽ người bản địa, không chân dung giả; ống máu màu hổ phách |
| c2-2 | G | Mực nối nhãn "Kháng nguyên Úc" sang hình virus vẽ mực | Nét mực kéo dài; hình virus hiện dần | Không (nhãn đã có) | Virus vẽ mực kiểu bản vẽ khoa học |
| c2-3 | G | Hình virus phóng to, vỏ ngoài sáng viền, lá cờ vàng hiện trên vỏ; ống xét nghiệm nhỏ hiện cạnh | Vỏ sáng; cờ vẫy; ống nảy | "HBsAg: kháng nguyên bề mặt" | Giới thiệu cờ vàng, vật dùng lại ở Ch5 |
| c2-4 | G | Lịch xé tới 1976; huy chương Nobel lăn vào, ánh sáng đổ lên | Huy chương lăn, xoay (`HuyChuong` V022); lịch xé | "1976", "Giải Nobel Y học" | Trang trọng, không bi luỵ |
| c2-5 | G | Ống nghiệm huyết tương, giọt đục qua bộ lọc thành trong, ra một nhóm cờ nhỏ vào lọ; lọ "vắc-xin" sáng lên | Giọt chảy qua phễu; cờ nhỏ rơi vào lọ | "Tinh chế kháng nguyên" (viết tay) | Huyết tương vàng nhạt, không đỏ; không cảnh lấy máu |
| c2-6 | G | Hai tờ lịch: 1981 (lọ huyết tương), 1986 (bình ủ nấm men có bong bóng) | Bong bóng bình ủ; lịch xé | "1981", "1986", "Huyết tương", "Nấm men" | Không số nào ngoài hai mốc |
| c2-7 | G | Dải giấy cuộn ngang, máy quay chạy dọc theo từ 1965 tới lọ vắc-xin đầu tiên | Dải mực cuộn; lọ vắc-xin hiện cuối | "1965" (đầu dải) | Không ghi "hai mươi năm" lên hình |
| c3-1 | P | Ngã ba đường chiều muộn, hai nhánh; virus tới ngã ba | Hai biển nảy lên; virus nhìn hai hướng | "Người lớn", "Trẻ nhỏ" | Thay hình 2 nhánh bằng biển gỗ trong thế giới, không thẻ trắng |
| c3-2 | P | Nhánh người lớn: đàn 100 hạt đậu đi qua cổng vòm, đa số về nhà sáng đèn, 5 hạt rẽ sang lối dài | Hạt đậu nối đuôi; máy quay chạy theo | "95%", "5%", "Hình minh họa" | Không tô màu, không dấu hiệu "người bệnh"; chỉ khác lối đi |
| c3-3 | P | Hạt đậu nhỏ qua cổng thứ hai ("1 đến 5 tuổi") rồi bé quấn chăn qua cổng thứ ba (sơ sinh); tỉ lệ rẽ rộng dần | Cổng mở rộng dần; hạt nhỏ đi lẫm chẫm | "1 đến 5 tuổi: 30 đến 50%", "Sơ sinh: tới 90%", "Hình minh họa" | Bé tượng trưng, không mặt, nghiêm nhẹ, không SFX vui |
| c3-4 | P | Nhà không có dấu hiệu nào; rồi năm phao triệu chứng nối theo lời | Phao nảy; đèn nhà vẫn sáng | "Có thể không có triệu chứng" | Icon phẳng (`IconBonChon` v.v.), vàng da vẽ bằng đèn vàng, không mặt/da người |
| c3-5 | P | Lịch lật chậm nhiều năm; phố yên, đèn sáng; virus ngủ lặng | Lịch lật; mây và bóng nắng trôi | "Nhiều năm" | Tông chiều muộn, không đe doạ |
| c3-6 | P | NGHIÊM. Viên gạch xám thay dần gạch ấm trên tường một số nhà, loang thành mảng; máy quay lùi chậm; virus không còn trong khung | Gạch xám lan chậm; đèn nhà mờ dần | "Xơ gan", "15 đến 25%", nguồn "CDC" | Không SFX; nhạc hạ; không mặt, không cơ quan thật |
| c3-7 | P | NGHIÊM. Phố vẫn nhiều nhà sáng; ở rìa xa một ô cửa tối lặng; máy quay gần đứng | Chỉ hơi thở nền rất nhẹ | Không | Không tế bào bất thường, không nhân vật; chữ "ung thư" chỉ ở phụ đề; 2 giây trước và sau không SFX vui |
| c3-8 | P | Tin tốt: chùm đèn kính lúp quét dọc phố, các nhà sáng lần lượt | Chùm đèn trượt; chime nhẹ sau 2 giây | "Theo dõi" | Tông ấm trở lại; virus không xuất hiện |
| c4-1 | N | Hai bóng hạt đậu ở hai đầu cây cầu nhỏ; giọt tím nhạt chảy qua cầu, virus nhỏ đi theo, vào ô cửa bên kia | Giọt chảy; virus chớp mắt | "Máu và dịch cơ thể" | Giọt pastel, không đỏ, không vết thương; không mặt |
| c4-2 | N | Ngã tư: hai biển nảy lên "một", "hai" | Biển nảy; máy quay xoay chậm | "Từ mẹ sang con lúc sinh", "Quan hệ tình dục không an toàn" | Mẹ-bé: hạt đậu bế hạt nhỏ, một chấm virus nhảy qua. Quan hệ tình dục: hai trái tim đứng cách nhau kèm tam giác cảnh báo vàng; không hình cơ thể, không hai khối sát nhau |
| c4-3 | N | Hai biển nữa: ống tiêm trên khay và rack dụng cụ (dao cạo, bàn chải có lông, dụng cụ xăm dạng bút, khuyên) | Biển nảy; dụng cụ xoay nhẹ | "Dùng chung kim tiêm", "Dụng cụ dính máu" | Không kim chạm da, ống tiêm có vạch rõ và nghiêng; không máu, chỉ chấm pastel; không vật đơn thuần hình trụ dài đầu tròn |
| c4-4 | N | Con đường xanh thứ hai dẫn tới bàn ăn; các biểu tượng bật dần, virus tới vạch trượt nhẹ qua | Dấu tích xanh nảy; virus lướt qua như bong bóng xà phòng | "Không lây", chén đũa, bắt tay, ôm, ho | Dấu tích xanh, không X đỏ; không icon "hôn" (chỉ lời) |
| c4-5 | N | Máy quay vào bếp: cả nhà (ông bà, cha mẹ, con, kích thước khác nhau) ăn chung mâm, đũa chuyền, bé ôm bà | Hơi nóng; đũa gắp; bé dụi vào bà; đèn ấm | "Hình minh họa" | Không đánh dấu ai; không virus; không ai ngồi xa |
| c4-6 | N | Cạnh bàn ăn, trạm nhỏ: phiếu xét nghiệm và lọ vắc-xin; hạt đậu người thân bước tới | Hạt đậu đi; tích xanh nảy | "Xét nghiệm", "Vắc-xin" | Không cảnh tiêm; không ai bị đẩy ra |
| c4-7 | N | Ra hiên: ô cửa sổ sáng đèn, máy quay lùi rồi dừng; sau câu, tiến xuyên ô cửa sang Ch5 | Đèn lung linh nhẹ; máy quay trôi 1 đến 2% rồi xuyên cửa | "Không phải lỗi của ai" (viết tay) | Khung lặng có chủ ý; một câu một chữ viết tay, không thẻ |
| c5-1 | X | Máy quay ra khỏi ô cửa vào phòng xét nghiệm sáng; ống mẫu hồng đào đặt lên giá | Ống đặt xuống; hạt bụi sáng | "Xét nghiệm máu" | Ống mẫu hồng đào nhạt, không đỏ tươi |
| c5-2 | X | Trạm 1: máy đọc có đèn; lá cờ vàng trong ống phản ứng, đèn vàng sáng | Cờ vẫy; đèn nháy; virus nhỏ trong ống | "HBsAg", "Đang có virus" | Bình tĩnh, không chuông báo |
| c5-3 | X | Trạm 2: mảnh ghép xanh ngọc khớp vào lá cờ; đèn xanh sáng | Mảnh ghép trượt khít, "tách" nhẹ | "anti-HBs", "Đã khỏi hoặc đã có vắc-xin" | Xanh = an toàn |
| c5-4 | X | Trạm 3: con dấu tròn "đã gặp" đóng lên thẻ; ô "chỉ tiêm vắc-xin" để trống | Con dấu đóng; thẻ trượt | "anti-HBc", "Từng hoặc đang nhiễm" | Con dấu trừu tượng, không kèm mặt |
| c5-5 | X | Bốn hạt đậu khách lần lượt qua cổng ba đèn; đèn bật theo dấu ấn; trạng thái hiện ở cuối cổng | Hạt đậu đi qua; máy quay theo từng khách | Tối đa 2 nhãn cùng lúc: "Đang nhiễm", "Đã khỏi", "Miễn dịch nhờ vắc-xin", "Chưa miễn dịch" | Một trong 2 "thẻ bảng" cho phép; tổ hợp đèn phải đối chiếu bảng CDC mở lại (nguon c5-5); không màu báo động |
| c5-6 | X | Ba thiết bị theo lời: bình đo lượng virus, đồng hồ men gan, màn hình siêu âm có sóng | Cột lượng virus lên xuống; kim men gan; sóng chạy | "HBV DNA", "Men gan", "Siêu âm gan" | Đầu dò siêu âm vẽ dạng khối tay cầm bo tròn, không ống dài; không hình cơ thể |
| c5-7 | X | Phố sáng: hai biển lớn trên đường | Biển nảy; hạt đậu đi qua | "Từ 18 tuổi", "Thai kỳ", nguồn "CDC Hoa Kỳ" (28 px) | Thai kỳ chỉ bằng biển có bàn tay đặt lên trái tim nhỏ, không hạt đậu có bụng |
| c5-8 | X | Ngã rẽ: "chưa miễn dịch" tới trạm vắc-xin đèn bật; "đang nhiễm" tới trạm theo dõi đèn ấm | Đèn trạm bật; hạt đậu rẽ | "Chưa miễn dịch", "Đang nhiễm" | Không cổng chắn, không X; con đường tiếp tục |
| c6-1 | P | Trạm tiêm ven phố; lọ vắc-xin; mảnh mái che xanh đầu tiên đặt lên nhà nhỏ | Mảnh mái che hạ xuống; lọ nảy | "Vắc-xin", "Đủ các mũi" | Không kim vào da; không người đang tiêm |
| c6-2 | P | Nôi nhỏ, hạt đậu quấn chăn; đồng hồ lớn, kim chạy tới vạch | Kim chạy; mảnh mái che đáp xuống nôi | "24 giờ", nguồn "Tổ chức Y tế Thế giới" | Em bé tượng trưng, không mặt, không cảnh sinh |
| c6-3 | P | Các mảnh mái che kế tiếp lắp cách nhau bốn tờ lịch; mái che kín; virus lăn tới rồi trượt | Mảnh hạ; lịch lật; virus trượt (mắt ngơ ngác) | "Ít nhất 4 tuần" | Virus không bị đánh |
| c6-4 | P | Hạt đậu lớn bế hạt nhỏ; hộp "bảo vệ ngay sau sinh" đặt lên nôi; lọ thuốc cho mẹ trên kệ | Hộp trượt vào; kệ sáng | "Bảo vệ ngay sau sinh" | Tượng trưng, không mặt người bệnh, không tên thuốc |
| c6-5 | P | Trạm đường: hai biển tuổi; hạt đậu đi vào cửa phòng khám | Biển nảy; hạt đậu đi | "19 đến 59 tuổi: chưa tiêm", "60 tuổi trở lên: nếu có nguy cơ", "CDC" | Nhãn tối đa 2 cùng lúc |
| c6-6 | P | NGHIÊM. Phòng khám: tờ phiếu xét nghiệm; một nhà nhận hộp thuốc, một nhà không cần; đèn bình tĩnh | Hộp thuốc trượt; virus nhỏ co lại | "Thuốc kháng virus: bác sĩ chỉ định khi cần" | Không nêu tên thuốc, không SFX, mắt trung tính, không bác sĩ nhân vật |
| c6-7 | P | Biển dán lên hộp thuốc; kim đồng hồ lượng virus xuống thấp nhưng không về 0 | Kim giảm chậm; đèn nhà ổn định | "Kiểm soát, thường chưa khỏi hẳn" | Không hứa chữa khỏi (YMYL) |
| c6-8 | P | NGHIÊM. Trạm theo dõi: lịch treo ô theo nửa năm, màn hình siêu âm và ống máu AFP đặt cạnh nhau | Ô lịch tô dần; ống máu và màn hình nảy cùng lúc | "Siêu âm gan + AFP", "Khoảng 6 tháng", nguồn "Hiệp hội Nghiên cứu Bệnh Gan Hoa Kỳ" (28 px) | Không SFX; nhạc hạ; không mặt |
| c6-9 | P | NGHIÊM. Ba cổng nhóm ở ngã ba; hạt đậu đi qua từng cổng | Hạt đậu qua cổng; biển nảy | "Xơ gan: mọi tuổi", "Nam từ trên 40, nữ trên 50", "Người thân bậc một" | Nhóm do bác sĩ quyết định; không SFX; chữ có nguy cơ vượt 12% |
| c6-10 | P | Màn hình siêu âm và ống máu hợp thành dấu tích xanh; trạm theo dõi sáng đèn; trấn an | Dấu tích vẽ dần; đèn bật | Không | Tông ấm; SFX nhẹ được phép sau câu |
| c7-1 | B | Bảng gỗ nền kem trầm; một dòng "Hai tình huống" | Máy quay trôi 1 đến 2%; bảng nảy nhẹ | "Hai tình huống" | Giữ chữ to, không nhân vật |
| c7-2 | B | Khung 1: icon ống tiêm trên khay và lọ vắc-xin viền đứt (chưa tiêm) | Icon hiện lần lượt, mũi tên trượt tới đồng hồ | "Chưa tiêm vắc-xin" | Không kim chạm da; không SFX |
| c7-3 | B | Đồng hồ lớn, kim chạy; chữ thập cơ sở y tế sáng; hai lọ (vắc-xin và kháng thể) | Kim đồng hồ; lọ nảy | "24 giờ" | Hành động cụ thể, bình tĩnh |
| c7-4 | B | NGHIÊM. Khung 2: bốn dấu hiệu hiện dần (vàng da vàng mắt, bụng chướng, lú lẫn, ra máu) | Icon hiện lần lượt; đèn cảnh báo cam đất nhấp nháy mềm | Bốn nhãn ngắn, mỗi cái hiện riêng | Không SFX; không hình cơ thể, "ra máu" chỉ bằng chữ và giọt cam đất nhỏ |
| c7-5 | B | Số lớn "115" và icon xe cấp cứu | Số nảy; xe cấp cứu trượt | "115" | Sau đoạn nặng có việc cụ thể, đúng quy tắc |
| c7-6 | B | Nền ấm hơn; icon hỏi bác sĩ; bốn triệu chứng nhẹ mờ hiện rồi lùi | Icon nảy; chữ lùi | "Hỏi bác sĩ" | Chương kết bằng hành động nhẹ nhàng |
| c8-1 | P→G | Tờ giấy phố đêm lấp khung, lùi ra thấy bàn; dòng mực chạy từ hình kháng nguyên 1965 tới "ngày nay" qua bốn biểu tượng | Tờ giấy co; mực chạy; bốn icon nảy | "1965" | Phố đêm sáng đèn, tím ấm; nối bằng vật từ Ch7 |
| c8-2 | G | Xuống tờ số liệu: lưới 100 ô nhỏ, 27 ô sáng đèn, còn lại mờ | Ô sáng bật dần; máy quay trượt xuống | "27% đã được chẩn đoán (2024)", nguồn "Tổ chức Y tế Thế giới" (28 px) | Thẻ số liệu duy nhất của chương; "Hình minh họa"; không gắn "người bệnh" cho ô mờ |
| c8-3 | G | Lên tờ ghi chú: ống máu lớn dưới đèn bàn | Ống nảy; đèn bàn | "Một lần xét nghiệm" | Hành động cụ thể, giọng trấn an |
| c8-4 | P | Về tờ phố đêm; cửa sổ bật sáng dần, một nhà nhỏ tối sáng lên theo | Cửa sổ bật lần lượt; máy quay lùi chậm | Không | Không virus; "bạn không đơn độc" = nhà cùng sáng |
| c8-5 | G | Lùi toàn bàn, mờ dần sang màn kết thương hiệu (cảnh duy nhất được mờ) | Bàn lùi xa; màn kết | "Hiểu Đúng Y Khoa", dòng tham khảo, câu follow | Dòng thông tin tham khảo bắt buộc; dùng `ManKetNgang` |

## 4. Phân chia cho 4 builder song song

Cách chia theo công (mới hay tái dùng), không theo thứ tự chương. V022 chia A: Ch0, 1, 8; B: Ch2, 4; C: Ch3, 5; D: Ch6, 7. V023 giữ A và B, đổi C và D vì Ch5 và Ch7 có khối lượng khác:

| Slot | Chương | Công ước (đơn vị tương đối, tổng 42) | Tệp sở hữu (đề xuất, tiền tố khe như `quy-uoc-builder-day-du.md`) |
|---|---|---|---|
| A | 0, 1, 8 (14 cảnh, 106 giây) | 10 | `ch-a.tsx` (export `PhanA`), `ch-a-*.tsx`, `chu-a.ts`; mẫu từ `ch-a-chuong0.tsx`, `ch-a-chuong8.tsx`, `ch-a-pho-dem.tsx` |
| B | 2, 4 (14 cảnh, 100 giây) | 11 (Ch2 nhẹ vì tái dùng, Ch4 nặng vì thế giới mới) | `ch-b.tsx` (`PhanB`), `ch-b-*`, `chu-b.ts`; Ch2 mẫu `ch-b-lich-su.tsx`, `ch-b-ve-giay.tsx` |
| C | 3, 7 (14 cảnh, 110 giây) | 10 | `ch-c.tsx` (`PhanC`), `ch-c-*`, `chu-c.ts`; Ch3 mẫu `ch-c-chuong3.tsx`, `ch-c-vat.tsx`; Ch7 mẫu `ch-d-chuong7.tsx` |
| D | 5, 6 (18 cảnh, 157 giây) | 11 | `ch-d.tsx` (`PhanD`), `ch-d-*`, `chu-d.ts`; Ch5 mẫu `ch-c-chuong5.tsx`, `ch-c-lab-may.ts`; Ch6 mẫu `ch-d-chuong6.tsx`, `ch-d-vat.tsx`, `ch-d-ve.tsx` |

Lý do đổi: C làm hai chương đều có NGHIÊM (xơ gan, ung thư, cấp cứu) nên cùng một người giữ cách xử lý không SFX; D làm Ch5 và Ch6 có chung motif mái che xanh và mảnh ghép, và đều lắp từ bộ trạm/icon của V022.

Bước 0 (người dựng khung, trước khi 4 slot bắt đầu, sở hữu các tệp dùng chung):
- Thư mục V023 `canh-v2\` (cùng cấu trúc V022). Tệp khung đề xuất: `day-du-chung`, `day-du-tong`, `moc-day-du`, `entry-full`, `chuyen-chuong` (bảng ranh mục 2), `nhac-sfx-day-du` (bảng nhạc mục 6 và vùng im SFX ở các cảnh NGHIÊM). V022 không có `dong-bo-day-du` tương ứng vì V023 không có phần "đã duyệt dời timeline".
- **`vat-gan.tsx`** (bộ vật dùng chung): virus, cờ vàng, mảnh ghép, mái che, gạch xám, giọt tím, nhà gan (chỉnh màu `NhaPho`), lá gan mực. Slot chỉ đọc, thiếu vật thì báo lại.
- Quyết định đường dẫn dùng kit V022: nên import trực tiếp từ thư mục V022 (`the-gioi-pho`, `the-gioi-ban-giay`, `bien-va-nha`, `bua-an`, `ch-b-ve-giay`, `ch-c-vat`, `ch-d-vat`, `ch-d-ve`) khi không cần đổi, và chỉ sao chép-sửa tệp cảnh vào tiền tố khe của V023. Không sửa tệp V022.
- `chu-tren-hinh.ts` và `NGUON.md` dùng chung: giữ quy tắc khối khoá `a_..d_`; số liệu mới (ví dụ 240 triệu, 27%) phải có dòng trong bảng nguồn.

## 5. Rủi ro hình và giải pháp

| Rủi ro | Cảnh | Giải pháp |
|---|---|---|
| Giống slide | c5-5 (bảng 3 cột x 4 trạng thái), c6-9 (ba nhóm), c6-5 (hai biển tuổi), c5-7, c7-1 đến c7-6 (bảng thông tin), c1-4 (thẻ số liệu) | Biến bảng thành vật chuyển động: khách đi qua cổng ba đèn (c5-5), hạt đậu đi qua ba cổng (c6-9), biển gắn thế giới và nảy theo lời; thẻ số liệu là biển gỗ trong thế giới. Ch7: Chủ kênh đã chấp nhận hơi giống slide; cải thiện bằng icon hiện lần lượt, đồng hồ có kim chạy, đèn nhấp nháy mềm, máy quay trôi 1 đến 2%. |
| Chữ vượt 12% khung | c1-4, c5-5, c5-6, c6-9, c7-4, c8-2 | Hiện nhãn lần lượt, tối đa 2 cùng lúc; nhãn gắn toạ độ thế giới; không lặp câu lời đọc. V022 vượt ở Ch1, 7, 8: kiểm bằng phép đo DOM trước khi ghép. |
| Gợi liên tưởng xấu | c4-2 (quan hệ tình dục), c4-3 (ống tiêm, dụng cụ xăm), c5-6 (đầu dò siêu âm), c3-2 và c3-3 (trẻ nhỏ), c1-1 (lá gan) | Hai trái tim cách nhau cộng tam giác cảnh báo; ống tiêm có vạch, nghiêng, đặt trên khay; đầu dò vẽ khối tay cầm bo tròn; hạt đậu nhỏ quấn chăn không mặt; lá gan vẽ phẳng nâu hồng nhạt. Mỗi cảnh phải qua bước tự soát "hình trụ dài đầu tròn, hai khối tròn sát nhau" trước khi báo xong. |
| Kỳ thị ở Ch4 và Ch3 | c3-2, c4-4 đến c4-7, c8-2 | Không tô màu hay dấu cho một hạt đậu "người bệnh"; tích xanh thay X; cả nhà cùng mâm; ô mờ ở c8-2 là "chưa được chẩn đoán" chứ không phải "người bệnh". |
| Đáng sợ | Virus xuất hiện nhiều | Virus tím nhạt, nhỏ, mắt trung tính; vắng mặt ở mọi cảnh NGHIÊM; không bao giờ cười, hả hê. |
| Khó vẽ | c4-5 (bếp đông người), c4-3 (rack dụng cụ nhiều chi tiết), c5-5 (cổng ba đèn đồng bộ với ba nhãn), c2-1 (nhà khoa học nét mực không gán chân dung), c4-7 xuyên cửa sổ sang Ch5 | c4-5 dùng hạt đậu có sẵn, tối đa 5 người; c4-3 chỉ 4 dụng cụ; c5-5 dựng như cảnh có đường ray; c2-1 dùng dáng áo choàng và thẻ tên; c4-7 là ranh mới duy nhất, nếu thiếu công hạ thành dip-to-cream. |
| Khung lặng Ch7 và c4-7 | c7-2 đến c7-6, c4-7 | Giữ 1 đến 2% trôi, vật nảy nhẹ; chấp nhận cửa sổ 2 giây gần như đứng yên như V022 (ghi chú ở `ghep-day-du-v022-261211.md`). |
| Đúng số liệu | Tất cả thẻ số | Số trên hình chỉ trong nguon: 240 triệu, 2024, 5%, 6 tháng, 1965, 1976, 1981, 1986, 95%, 90%, 30 đến 50%, 15 đến 25%, 18, 24 giờ, 4 tuần, 19 đến 59, 60, 40, 50, 115, 27%. Lưới 100 ô ở c3-2 và c8-2 là "Hình minh họa". |
| Hình vắc-xin "chứa cờ" | c2-5, c5-4, c6-1 | Ý "vắc-xin chỉ dạy cơ thể nhận cờ, không để lại dấu lõi" là diễn giải hình, khớp với c5-4 ("người chỉ tiêm vắc-xin không có anti-HBc"). Bác sĩ duyệt cùng hình. |
| Nhạc Mixkit | Toàn video | Chỉ dùng cục bộ (như V022); bản đăng cần thay bằng bài có giấy phép. |

## 6. Đề xuất nhạc theo chương

Từ `video\public\music\danh-muc-nhac.json` (các bài V022 đã dùng: hazy-after-hours Ch0-1, sincerely Ch2-6, handel-la-paix Ch7, down-the-river Ch8). Chỉ đề xuất, chủ kênh nghe thử; đổi bài chéo dần 1,5 giây tại ranh chương như V022; lặp bài ngắn bằng chồng mép 1,5 giây.

| Ch | Bài đề xuất | Nhóm | Ghi chú |
|---|---|---|---|
| 0 | vastness | Mixkit, chỉ cục bộ | Bed tò mò, ít chiếm giọng |
| 1 đến 2 | pop-06 | Mixkit, chỉ cục bộ | Nhịp nhẹ ấm; Ch2 có thể giữ cùng bài |
| 3 | sincerely | CC BY 4.0, cần ghi công | Giải thích nhẹ; hạ 2 đến 3 dB ở c3-6 và c3-7 |
| 4 | clear-air | CC BY 4.0, cần ghi công | Guitar piano ấm, hợp "không phải lỗi của ai"; cân nhắc tiếp tục sincerely nếu muốn bớt dòng ghi công |
| 5 | hazy-after-hours | Mixkit, chỉ cục bộ | Bed phẳng cho đoạn thuật ngữ và số |
| 6 | sincerely | CC BY 4.0 | Hạ 2 đến 3 dB ở c6-6, c6-8, c6-9 |
| 7 | handel-la-paix, hạ thêm 2,5 dB | CC0, không cần ghi công | Giống V022 |
| 8 | reawakening | CC BY 4.0 | Piano và cello ấm, hy vọng; thay thế an toàn hơn về giấy phép: down-the-river (Mixkit) |

Ghi công cần dán vào caption khi dùng CC BY: "Sincerely", "Clear Air", "Reawakening" (Kevin MacLeod, incompetech.com, CC BY 4.0, theo `attributionText` trong danh mục). Bản đăng chỉ dùng Mixkit nếu chủ kênh chấp nhận; nếu không, thay vastness, pop-06, hazy-after-hours bằng `late-night-radio`, `scp-x6x-hopes`, `mystery-bazaar` (đều CC BY cần ghi công). Im SFX ở c3-6 đến c3-7, c6-6, c6-8 đến c6-9, toàn Ch7 (cộng 2 giây trước và sau); SFX vui chỉ từ c3-8, c6-10 trở đi.

## 7. Câu hỏi mở cho chủ kênh

1. **Virus có mắt không?** Mặc định: có, hai chấm mắt trung tính không miệng, nhỏ, biến mất ở mọi cảnh NGHIÊM. Nếu bác sĩ thấy làm nhẹ bệnh: bỏ mắt, giữ gai bo tròn và hạt thở nhẹ.
2. **Ảnh Blumberg?** Mặc định: không dùng ảnh người thật vì chưa có ảnh đã kiểm giấy phép; thay bằng nhà khoa học nét mực và thẻ tên viết tay "Baruch Blumberg". Nếu muốn ảnh thật: cần tìm ảnh có giấy phép trước (như ảnh Banting và Best ở V022, kèm dòng ghi công 28 px).
3. **Biểu tượng quan hệ tình dục ở c4-2?** Mặc định: hai trái tim cách nhau kèm tam giác cảnh báo, không hình cơ thể. Nếu thấy vẫn nhạy cảm: chỉ chữ trên biển gỗ, không icon.
4. **Ranh 4→5 xuyên cửa sổ có đáng công không?** Mặc định: làm nếu chủ kênh muốn thêm một cảnh nối bằng vật (4 ranh vật); nếu không, dip-to-cream kem ấm sáng như V022 (chỉ còn 3 ranh vật).
