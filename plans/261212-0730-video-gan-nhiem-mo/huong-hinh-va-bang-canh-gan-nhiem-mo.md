# Hướng hình và bảng cảnh V024 "Gan nhiễm mỡ" (16:9, 61 cảnh, 9 chương, 471,79 giây)

Ngày 12/12/2026. Bản thiết kế để chủ kênh xem trước khi dựng, chưa có mã. Kịch bản và giọng đã duyệt: `kich-ban-gan-nhiem-mo.md`; nguồn: `nguon-gan-nhiem-mo.md`. Khuôn: `plans/261211-1700-video-viem-gan-b/huong-hinh-va-bang-canh-viem-gan-b.md` (V023, chủ kênh đã duyệt) và phong cách `plans/261211-0013-video-benh-tieu-duong/huong-hinh-v2.md` (2D SVG phẳng "thế giới", máy quay Hermite, thị sai 4 đến 5 lớp, phụ đề một dòng không hộp, nền kem và hồng đào, không 3D, không nhân vật dẫn chuyện).

Mốc giây lấy từ `video/public/gan-nhiem-mo/timeline.json` (tổng 471,79 giây, tức `ceil(471,79 x 30)` = 14.154 khung ở 30 fps, cùng cách làm tròn V023). Chương bắt đầu: 0; 28,16; 65,31; 130,31; 187,94; 247,19; 305,27; 385,15; 431,64. Giữa cuối cảnh cuối chương và đầu chương sau luôn có khoảng nghỉ không lời 2,7 giây (2,4 giây `nghiSau` cộng 0,3 giây): đó là cửa sổ cho cầu nối. Tên tệp ghi dưới đây là ĐỀ XUẤT, chưa tồn tại.

## 0. Quyết định chủ kênh đã duyệt, áp dụng lại nguyên văn

1. **Virus không mắt, không biểu cảm, mọi video sau.** Gan nhiễm mỡ không do virus nên V024 **không có virus nào** (không `Virus`, `CoVang`, `ManhGhep`, `MaiChe` của V023). Nguyên tắc suy rộng: không vật nào gây bệnh có mắt hay nét mặt. Hạt mỡ và sợi sẹo chỉ chuyển động chứ không biểu cảm, không "tấn công", không "hả hê".
2. **Nhà có hai cửa sổ chấm mắt (`NhaGan`) giữ như V022 và V023.** Chỉ cho nhà vẻ "mệt" nhẹ (`ton`) ở mức viêm; không nhà nào khóc, nhắm mắt hay tối hẳn.
3. **Cảnh NGHIÊM trầm, không máu đỏ, SFX im ±2 giây, nhạc hạ** (mục 5). Hình nặng chỉ bằng giảm sắc (kem trầm, be xám ấm), không đen, không đỏ, không nhân vật.
4. **Cầu nối chương theo bảng `chuyen-chuong` riêng**, đề xuất ở mục 4.
5. Không hình cơ thể người thật, không máu, không kim, không nội tạng thật; mọi hình có người đi kèm nhãn "Hình minh họa".

## 1. Ý hình tổng thể

### 1.1 Ẩn dụ chính: "kho mỡ trong Thành phố gan"

Giữ nguyên **Thành phố gan** của V023: cơ thể là một con phố có sông (mạch máu), nhà máy lọc trên đồi, và những ngôi nhà sáng đèn là tế bào gan. Ý mới duy nhất, đúng một vật: **mỗi nhà có một "kho mỡ" bên hông**, là một bồn chứa tròn bằng kính có vạch mực, bên trong là các hạt mỡ tròn vàng bơ nhạt trôi chậm.

- Kho có mỡ là chuyện bình thường; "gan nhiễm mỡ" là khi **kho đầy quá mức**. Cả bốn mức đều đọc được bằng cách nhìn kho và nhà, không cần chữ.
- Mỡ không phải kẻ xấu: hạt mỡ không mắt, không nhìn, không đuổi, không "xâm chiếm"; chỉ tích lên từ từ rồi (khi chăm sóc) vơi đi. Không vẽ mỡ nhỏ giọt, bóng nhờn hay chảy loang (tránh gợi dầu mỡ ghê).
- Màu mỡ: vàng bơ nhạt `#F3DC97`, viền nâu mật mảnh `#B98F3A`. Khác hẳn màu "vàng da" ở c7-3 (đèn vàng cam đất): **hai màu không bao giờ cùng một khung**.

### 1.2 Bốn mức bằng hình (Chương 3, và vang lại ở Chương 1, 6, 8)

Một con phố, bốn đoạn từ trái sang phải; máy quay đi dọc theo lời (c3-2 đến c3-5). Phía trên đường là **thanh bốn mức** (biển gỗ treo 4 ô: "1 Mỡ", "2 Viêm", "3 Xơ hoá", "4 Xơ gan"), ô sáng lên đúng lúc lời nói tới. Đây là thẻ bảng thứ nhất trong tối đa 2 thẻ bảng của video (thẻ thứ hai là c6-2).

| Mức | Lời | Hình trên phố (nhà `NhaMo` = `NhaGan` + kho + trạng thái) | Tông | Không dùng |
|---|---|---|---|---|
| 1. Mỡ (c3-2) | gan có mỡ, hầu như chưa viêm | Nhà tươi, hai cửa sổ sáng bình thường; kho mỡ đầy khoảng 60 đến 70%, hạt trôi chậm | Kem, vàng bơ dịu | Quầng màu, hơi bốc |
| 2. Viêm, MASH (c3-3) | thêm viêm và tổn thương | Kho đầy sát mép, vài hạt trào lên; **quầng cam nhạt** `#D9753A` mờ lan quanh vài nhà, hơi ấm cam nhạt bốc nhẹ từ mái; nhà "mệt" (`ton`, cửa sổ lung linh yếu) | Ấm hơn, hơi gắt nhẹ | Đỏ, lửa, nhấp nháy báo động |
| 3. Xơ hoá (c3-4) | viêm kéo dài, mô gan dần thay bằng mô sẹo | **Sợi chỉ xám mảnh** chằng giữa các nhà như dây phơi (mô sẹo xen giữa mô lành); vài viên gạch xám ở chân tường (`TuongGach`, `xam` thấp); kho nhỏ lại, đục | Hơi nhạt màu | Dây thít, xích, lưới nhốt |
| 4. Xơ gan (c3-5, NGHIÊM) | sẹo nhiều, tổn thương vĩnh viễn, có thể có biến chứng | Gạch xám phủ nhiều thân tường, mặt đường sần nhạt; nhiều nhà nhạt màu nhưng **vẫn còn cửa sổ sáng yếu** (không tối hẳn); trên cao mờ hiện lá gan sần nhạt màu (chấm chấm phẳng, không nốt thật); không hạt mỡ bay, không nhân vật | Kem trầm, be xám ấm | Đen, đỏ, đầu lâu, hơi bốc, nhịp tim |

Nối ý: "gạch xám = mô sẹo" là cùng nghĩa với c3-6 của V023 (xơ gan do viêm gan B), nên người xem cả hai video đọc đúng ngay. Mức hai về mức một ở c3-7: mũi tên cong ngược, quầng cam tan, kho vơi, ô 2 mờ lại, ô 1 sáng (tông trấn an trở lại; nguồn "NIDDK"). Ở c3-6 ("nhiều năm, nhiều người dừng ở mức nhẹ"): máy quay lùi xa, thấy phần lớn nhà dừng ở đoạn 1, cột mốc nhỏ trên thanh nhích rất chậm, lịch lật chậm.

### 1.3 Bốn thế giới và một bảng thông tin

| Thế giới | Dùng cho | Ghi chú so với V023 |
|---|---|---|
| **P. Phố gan** (có kho mỡ) | Ch1, Ch3 (chiều muộn), Ch4 (buổi sáng), Ch6 (ban ngày), c8-4 (đêm) | Dựng lại từ `ch-a-pho-gan.tsx` (`PhoGanTheGioi`) và `ch-c-vat.tsx` (phố chiều muộn); thêm kho mỡ bên hông nhà. Ch4 ở lại phố thay cho "Ngã tư và bếp" của V023 (Ch4 V024 không có đường lây truyền, chỉ có yếu tố nguy cơ). |
| **G. Bàn giấy lịch sử** | Ch0, Ch2, c8-1 đến c8-3, c8-5 | Giữ bộ khung bàn, `LichNam`, `NhaKhoaHoc`, `ChuVietTay`, `ButChi`. Ch2 bàn về **tên gọi** (hộp hồ sơ, nhãn dán, kính hiển vi), nhẹ hơn Ch2 của V023. |
| **X. Trạm xét nghiệm** | Ch5 | Giữ `PhongXetNghiem`, `MayDoc`, `DongHoMen`, `ManHinhSA`, ống mẫu; bỏ ba trạm kháng nguyên và cổng ba đèn (đặc thù viêm gan B). |
| **B. Bảng thông tin** | Ch7 | Giữ cách V023 (bảng kem trầm, chip, biểu tượng hiện lần lượt, máy quay trôi 1 đến 2%). |

### 1.4 Tái dùng từ V023 và phải làm mới

| Nhóm | Tái dùng (import hoặc chép-sửa) | Làm mới |
|---|---|---|
| Nhà và phố | `NhaGan` (có `ton`, `xam`), `Gach`, `TuongGach`, `LaGan` (`viem`), `PhoGanTheGioi`, nền phố chiều muộn, phố đêm, `HangNguoi`, `HatDauNho`, `HatDauLon`, `HatDauBe` | **`KhoMo`** (bồn mỡ có mực 0 đến 1), **`HatMo`**, **`NhaMo`** (nhà + kho + quầng viêm + sợi sẹo + gạch xám theo `muc` 1 đến 4), **`SoiSeo`**, **`LaGanMo`** (lá gan có hạt mỡ, mức xơ gan sần nhạt), **`ThanhBonMuc`** (biển gỗ 4 ô + mũi tên ngược) |
| Bàn giấy | Bàn, `LichNam`/lịch xé, `NhaKhoaHoc` (nét mực, không chân dung), `ChuVietTay`, `ButChi`, tờ giấy co về/mở ra (`heSoNoi78`), `ManKetNgang` | **`HopHoSo`** (nhãn dán chồng nhau, mép nhãn cũ lộ), **`KinhHienVi`** + vòng thị trường mẫu mô (tế bào gan là ô tròn nhạt có hạt mỡ, vẽ phẳng), ba con dấu chữ vùng, phiếu khảo sát 10 ô |
| Xét nghiệm | `PhongXetNghiem`, ống mẫu, `MayDoc`, `DongHoMen`, `ManHinhSA` (đầu dò khối tay cầm bo tròn) | Thẻ "FIB-4", máy đo độ xơ cứng gan (không thương hiệu), **`AoGile`** (thân nét mực không đầu, không tay chân, dùng thay hình cơ thể) |
| Ch6, Ch7 | `DongHo24`/đồng hồ kim, `KeThuoc`, `HopThuoc`, `PhongKhamCua`, `NguoiVaoPhongKham`, `DauTichXanh`, bảng Ch7 (`ch-c-chuong7`, `DenCanhBao`, `IconXeCC`, `IconGiotCam`, bụng chướng, lú lẫn) | Kho vơi dần (dùng `KhoMo`), thang bậc, biểu tượng ăn uống chung chung, đôi giày |
| Cầu nối | `heSoNoi78`; tờ tranh Phố gan lớn dần (0→1); Phố gan co thành tờ giấy (1→2); `CuaSoXuyen` + `HienNha` (4→5) | Không có vật mới bắt buộc (xem mục 4) |
| **Bỏ hẳn** | `Virus`, `CoVang`, `ManhGhep`, `MaiChe`, `GiotTim`, Ngã tư và bếp (`ch-b-nga-tu-vat`), cổng ba đèn, `BaCongNhom` | |

Dùng chung giữa khe (do bước 0 làm, mục 4.3): **bộ biểu tượng chuyển hoá** (`bieu-tuong-gan-mo.tsx`): đồng hồ kim (cân nặng, vòng eo, BMI), giọt đường, ống mỡ máu có hạt vàng, đồng hồ huyết áp, trái tim, đôi giày, rau và cá, hộp thực phẩm trơn, ly trơn có ống hút, `AoGile`, `KinhHienVi`. Lý do: các biểu tượng này xuất hiện ở ít nhất hai khe (xem mục 4.3), tự vẽ riêng sẽ lệch nét.

### 1.5 Màu và chữ

Giữ bảng màu V022 và V023 (nền kem `#fbf1e1`, hồng đào, navy cho chữ). Cam đất `#C0561B` và `#D9753A` chỉ cho "viêm" nhạt, không đỏ báo động. Gạch xám be thay cho đen. Phụ đề do khung ghép vẽ (không tính vào chữ trên hình). Quy tắc chữ như V023: chữ trên hình tối đa 12% khung, **nhãn tối đa 2 cùng lúc** (một nhãn = một biển gồm tên và chú thích nhỏ), thẻ bảng tối đa 2 (c3-1 và c6-2), dòng nguồn tối thiểu 28 px, nhãn "Hình minh họa" cho mọi hình có người hay minh hoạ số.

Số và chữ được phép trên hình (đã đối chiếu `nguon-gan-nhiem-mo.md` và kịch bản): 1980, 20 (bệnh nhân), 2023, 6/2023, 25 đến trên 30%, 98%, 23, 3 đến 5%, 7 đến 10%, 150 phút mỗi tuần, 115, "bốn mức", "năm yếu tố", FIB-4, BMI, MASLD, NAFLD, NASH, MASH, MetALD. Không thêm số nào khác (không 61%, 66%, kPa, ngưỡng FIB-4, gam rượu, số Việt Nam).

## 2. Bảng 9 chương

Mốc theo `timeline.json`: "Bắt đầu" là đầu chương, "Hết lời" là cuối cảnh cuối. Mức tái dùng V023: cao, vừa, thấp.

| Ch | Tên | Bắt đầu – hết lời (giây) | Cảnh | Thế giới | Vật chính | Máy quay | Tái dùng V023 |
|---|---|---|---|---|---|---|---|
| 0 | Mở đầu | 0 – 25,46 | 4 | G | Bốn hạt đậu mờ nét chì, bóng lá gan chì có hạt mỡ, tờ kết quả siêu âm trống tên, tranh Phố gan | Lướt dọc bàn, kết bằng tờ tranh lớn dần lấp khung | Cao |
| 1 | Gan nhiễm mỡ là gì | 28,16 – 62,61 | 5 | P | Phố gan có kho mỡ đầy dần, lá gan mực, hai biển MASLD và NAFLD, biển số liệu, ba trạm | Lùi lên cao, trượt dọc sông, bay lên biển lớn | Cao (phố), vừa |
| 2 | Lịch sử tên gọi | 65,31 – 127,61 | 7 | G | Lịch xé 1980, kính hiển vi và mẫu mô, hộp hồ sơ với nhãn dán chồng, ba con dấu | Một cú máy liền trượt dọc bàn, mỗi mốc một cụm đồ | Cao (bàn), vừa |
| 3 | Cơ chế | 130,31 – 185,24 | 8 | P (chiều muộn) | Thanh bốn mức, bốn đoạn phố, mũi tên ngược, lá gan nối bốn biểu tượng | Trượt dọc bốn đoạn phố, lùi chậm ở mức bốn | Vừa; kho mỡ và bốn trạng thái là mới |
| 4 | Nguyên nhân và yếu tố nguy cơ | 187,94 – 244,49 | 8 | P (buổi sáng) | Lá gan mực với sợi chỉ, bốn biển yếu tố, khung hội chứng chuyển hoá, năm đèn, chuỗi xoắn, thang MASLD/MetALD, ô cửa sổ | Xoay chậm quanh quảng trường, lùi rồi đẩy xuyên cửa | Thấp |
| 5 | Chẩn đoán | 247,19 – 302,57 | 8 | X | Ống máu, đầu dò, hai cột men gan, màn hình siêu âm, FIB-4, máy đo xơ cứng, kính hiển vi, hai bàn tay | Lia dọc dãy trạm, không cắt | Cao (phòng, máy), vừa |
| 6 | Xử lý và phòng ngừa | 305,27 – 382,45 | 10 | P (ban ngày) | Kho vơi dần, thang bậc, rau cá, giày và đồng hồ, bàn ăn, kệ thuốc, lọ chung chung | "Một ngày trên con phố": đi dọc phố qua các trạm | Cao (kệ thuốc, phòng khám), vừa |
| 7 | Khi nào cần đi khám hoặc cấp cứu | 385,15 – 428,94 | 6 | B | Chip, biểu tượng hiện lần lượt, đồng hồ, "115" | Gần đứng (trôi 1 đến 2%), vật nảy nhẹ | Cao |
| 8 | Kết | 431,64 – 469,39 (đuôi tới 471,79) | 5 | G, P đêm, G | Trục 1980 đến nay, bốn biểu tượng, ba biểu tượng sáng, phố đêm, màn kết | Tờ giấy mở ra, trôi chậm, lùi toàn bàn | Cao |

## 3. Bảng cảnh (61 dòng)

Cột "Vật/chữ trên hình": chữ trong dấu ngoặc kép là nhãn; "(nguồn)" là dòng nguồn 28 px. Mọi hành động gắn mốc theo `tuKhoa` của từ trong `timeline.json` (khe không dùng `useCurrentFrame`). NGHIÊM = đúng cảnh kịch bản gắn nhãn `[NGHIÊM]`.

### Chương 0 (G, 0 – 25,46)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c0-1 | 0,00 – 6,17 | G | Bốn hạt đậu mờ nét chì xếp hàng trên tờ giấy; một hạt ấm lên bằng vầng sáng kem vàng, cuối cảnh vầng sáng lan nhẹ sang hạt bên cạnh | "Hình minh họa"; bút chì lăn tiền cảnh | Lướt một chiều. Không mặt. Vầng sáng không phải màu bệnh; đây là minh hoạ, không phải số đo. |
| c0-2 | 6,47 – 12,05 | G | Tờ nháp có bóng lá gan bằng chì thở nhẹ (1,5%), vài hạt mỡ vàng bơ nổi lên rồi lắng; ống máu trượt vào mép bàn tại "phát hiện", đôi giày tại "làm được ngay" | "Âm thầm" (viết tay) | Hai vật nảy vào đúng lúc lời nói. Lá gan phẳng, không mặt. |
| c0-3 | 12,35 – 20,59 | G | Chữ "Gan nhiễm mỡ" viết mực từng nét; phía sau mờ một tờ kết quả siêu âm trống tên người, có đúng hai chữ này | "Gan nhiễm mỡ" | 8 giây đủ để vẽ nét. Sau câu "vừa nghe bác sĩ nhắc", máy quay lùi nhẹ. Không tên bệnh nhân, không chữ ký. |
| c0-4 | 20,89 – 25,46 | G | Máy quay trôi tới tờ tranh Phố gan; cửa sổ sáng đèn; tờ tranh lớn dần lấp khung (cầu nối 0→1) | Không | Tông ấm cho câu "không có gì để làm bạn sợ". Khung cuối trùng khung đầu c1-1. |

### Chương 1 (P, 28,16 – 62,61)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c1-1 | 28,16 – 31,37 | P | Lùi lên cao; nét mực bao phố thành lá gan; kho mỡ bên hông các nhà đầy dần từ trái sang phải một đợt | "Gan" (khoảng 1 giây) | Chỉ 3,2 giây: một pha duy nhất. Lá gan phẳng nâu hồng nhạt, không mặt. |
| c1-2 | 31,67 – 38,06 | P | Phố yên, hầu hết nhà sáng bình thường (không triệu chứng); chuyển vào `AoGile` nét mực mảnh ở góc, một điểm sáng nhẹ phía trên bên phải | "Thường không triệu chứng" | Không hình cơ thể thật; áo gile không đầu, không tay chân, tỉ lệ cân đối. |
| c1-3 | 38,36 – 50,05 | P | Ở ngã ba, hai biển trên cột: biển cũ "NAFLD" bạc màu, biển mới "MASLD" sáng ấm, mũi tên hai chiều; cuối cảnh cả hai biển phủ lên cùng một ngôi nhà ("phần lớn cùng một bệnh") | "MASLD" (tên mới), "NAFLD" (tên cũ) | Hai nhãn, không nhãn thứ ba. Tên đầy đủ chỉ ở phụ đề. 11,7 giây: máy quay trượt từ biển này sang biển kia rồi lùi. |
| c1-4 | 50,35 – 58,64 | P | Bay lên cao, biển gỗ lớn trên đồi nhìn xuống cả phố nhiều nhà sáng đèn | "25 đến trên 30%", "người lớn trên thế giới"; (nguồn) "Hiệp hội Nghiên cứu Bệnh Gan Hoa Kỳ 2023; Hiệp hội Nghiên cứu Gan châu Âu 2024" | Thẻ số liệu duy nhất của chương. Nói rõ "trên thế giới": không gợi số Việt Nam. Không tô vùng nhà nào "bệnh". |
| c1-5 | 58,94 – 62,61 | P | Phố sáng lên; ba trạm ven đường lần lượt sáng: bếp, giày, đồng hồ kim | "Ăn uống", "Vận động", "Cân nặng" (lần lượt, tối đa 2) | Tin tốt, tông ấm. "Cân nặng" là đồng hồ kim, không phải cân có số kg. Cuối cảnh phố bắt đầu co thành tờ giấy (cầu nối 1→2). |

### Chương 2 (G, 65,31 – 127,61)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c2-1 | 65,31 – 75,42 | G | Tờ giấy Phố gan trượt khỏi khung; lịch xé tới 1980; kính hiển vi giữa bàn, vòng thị trường hiện mẫu mô; nhà khoa học nét mực (áo choàng, đầu trống) cạnh thẻ tên; hai hàng 20 lam kính nhỏ | "1980", "Mayo Clinic" (viết tay trên góc giấy), "Ludwig và cs.", "20 bệnh nhân" | Không ảnh tư liệu, không chân dung, không logo bệnh viện (cùng quyết định Blumberg ở V023). Mẫu mô là ô tròn nhạt có hạt mỡ, vẽ phẳng. "Giống gan do rượu" chỉ bằng chữ, không hình chai ly. |
| c2-2 | 75,72 – 80,68 | G | Mẫu mô vẫn trong thị kính; vài dấu hỏi nhỏ bay lên; hộp hồ sơ nhãn trống đặt cạnh | "Chưa có tên" | Nhãn hồ sơ trống, không tên người. |
| c2-3 | 80,98 – 85,39 | G | Bút chì viết lên nhãn hộp hồ sơ, hiện "NASH" cạnh mẫu mô | "NASH" | Trang trọng; stamp nhẹ. |
| c2-4 | 85,69 – 96,07 | G | Hộp hồ sơ lớn "NAFLD" mở nắp, hai ngăn: ngăn mẫu mô có mỡ không quầng; ngăn có quầng cam nhạt; chồng hồ sơ trống tên cao dần ("ghi nhận ngày càng nhiều") | "NAFLD", "Nhẹ: chưa viêm", "NASH: có viêm" | Tối đa 2 nhãn cùng lúc (NAFLD giữ, hai nhãn con thay nhau). Khung có mẫu mô viêm: không SFX vui. |
| c2-5 | 96,37 – 107,15 | G | Hai nhãn dán trên hộp: "Không do rượu" và "Fatty" nhàu mép, mờ dần, bong ra; tờ phiếu khảo sát 10 ô, hơn nửa ô được tích | "Không do rượu", "Fatty", "Hình minh họa"; (nguồn) "Đồng thuận 2023" | Không dấu X đỏ; nhãn bong bằng nhàu giấy. Phiếu chỉ minh hoạ "hơn một nửa", không ghi số. |
| c2-6 | 107,45 – 114,34 | G | Lịch xé tới tháng 6 năm 2023; ba con dấu tròn bằng chữ lần lượt đóng lên tờ đồng thuận | "6/2023", "Hoa Kỳ", "châu Âu", "Mỹ Latinh" | Ba huy hiệu chỉ ghi vùng, không logo, không viết tắt AASLD, EASL, ALEH (ALEH trong nguồn chỉ là bên cộng tác). Tối đa 2 nhãn cùng lúc. |
| c2-7 | 114,64 – 127,61 | G | Trên hộp hồ sơ: nhãn "MASLD" dán đè nhãn "NAFLD" (mép cũ vẫn lộ), rồi "MASH" đè "NASH"; con dấu "98%"; cuối cảnh để mép nhãn cũ lộ ("vẫn có thể gặp tên cũ trên hồ sơ") | "NAFLD sang MASLD", "NASH sang MASH", "98% (nhóm đối chiếu)" | Hiện lần lượt: cặp 1, cặp 2, rồi 98% (không quá 2 cùng lúc). Thẻ 98% nhỏ, giữ chữ "nhóm đối chiếu". 13 giây, máy quay trôi chậm. |

### Chương 3 (P chiều muộn, 130,31 – 185,24)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c3-1 | 130,31 – 134,75 | P | Vào phố chiều muộn; biển gỗ treo cao dựng thanh bốn mức, bốn ô còn trống | Thanh 4 ô "1 Mỡ", "2 Viêm", "3 Xơ hoá", "4 Xơ gan" (chưa sáng) | Thẻ bảng thứ nhất. Chưa hiện đoạn phố nào, để lời "bốn mức" kịp nghe. |
| c3-2 | 135,05 – 141,30 | P | Đoạn phố 1: nhà tươi, kho mỡ vừa đầy, hạt trôi chậm; ô 1 sáng | "Mức 1: có mỡ" | Máy quay trượt sang phải theo lời. Màu dịu. |
| c3-3 | 141,60 – 149,68 | P | Đoạn phố 2: kho sát mép, hạt trào; quầng cam nhạt lan quanh vài nhà; nhà "mệt"; ô 2 sáng | "Mức 2: viêm", "MASH (trước gọi NASH)" | Cam nhạt, không đỏ. Nhà vẫn có chấm mắt trung tính. |
| c3-4 | 149,98 – 154,77 | P | Đoạn phố 3: sợi chỉ xám mảnh giữa các nhà, vài viên gạch xám chân tường; kho nhỏ lại; ô 3 sáng | "Mức 3: xơ hoá" | Phần cuối cảnh (từ 153,07) nằm trong vùng im SFX của c3-5. |
| c3-5 | 155,07 – 162,23 | P | **NGHIÊM.** Đoạn phố 4: gạch xám phủ nhiều tường, mặt đường sần nhạt, nhà nhạt màu còn cửa sổ sáng yếu; mờ trên cao lá gan sần nhạt màu; ô 4 sáng | "Mức 4: xơ gan" | Không nhân vật, không hạt mỡ bay. Máy quay lùi chậm. Nhạc hạ, SFX im 153,07 – 164,23. |
| c3-6 | 162,53 – 170,29 | P | Lùi xa thấy cả bốn đoạn: phần lớn nhà dừng ở đoạn 1; cột mốc nhỏ trên thanh nhích rất chậm; lịch lật chậm | "Nhiều năm" | Hai giây đầu còn trong vùng nghiêm; từ 164,23 tông trấn an trở lại, tick nhẹ được phép. |
| c3-7 | 170,59 – 175,23 | P | Mũi tên cong ngược từ nhà đoạn 2 về đoạn 1: quầng cam tan, kho vơi; ô 2 mờ, ô 1 sáng | "Giảm cân"; (nguồn) "NIDDK" | Tin tốt ngay sau mức bốn (đúng quy tắc trấn an trước, vui sau). SFX vui nhẹ được phép từ đây. |
| c3-8 | 175,53 – 185,24 | P | Lá gan nét mực ở giữa, bốn biểu tượng nối bằng sợi chỉ: giọt đường, đồng hồ huyết áp, ống mỡ máu, trái tim; câu "chăm sóc cả cơ thể" làm toàn bộ sợi chỉ sáng lên | "Tiểu đường type 2", "Huyết áp cao", "Mỡ máu", "Tim mạch" (lần lượt, tối đa 2) | 9,7 giây, tông ấm. Chữ "Tim mạch" không kèm chữ "tử vong". |

### Chương 4 (P buổi sáng, 187,94 – 244,49)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c4-1 | 187,94 – 192,06 | P | Lá gan mực lớn trên nền trời phố; nhiều sợi chỉ mảnh từ nhiều hướng cùng nối vào, không sợi nào đậm hơn | Không | "Không một thủ phạm duy nhất": không sợi nào được tô nổi. |
| c4-2 | 192,36 – 199,55 | P | Bốn biển gỗ bật dần: đồng hồ kim nghiêng; giọt đường; ống mỡ máu có hạt vàng; đồng hồ huyết áp | "Thừa cân hoặc béo phì", "Kháng insulin hoặc tiểu đường type 2", "Mỡ máu bất thường", "Huyết áp cao" | Tối đa 2 nhãn cùng lúc. **Không hình thân người** cho "thừa cân": chỉ đồng hồ kim. |
| c4-3 | 199,85 – 205,15 | P | Bốn biển thu lại gộp thành một khung gỗ; sợi chỉ nối vào lá gan đậm hơn một nấc | "Hội chứng chuyển hoá" | Không dấu cảnh báo đỏ. |
| c4-4 | 205,45 – 219,71 | P | Năm đèn trên một toà nhà tiêu chí, mỗi đèn một biểu tượng (cân nặng hoặc vòng eo; đường huyết; huyết áp; hai ống mỡ máu); lá gan có hạt mỡ ở giữa và **chỉ cần một đèn sáng** ("ít nhất một"); cuối cảnh biển BMI | "BMI từ 23 (người châu Á)"; (nguồn) "Hướng dẫn châu Âu 2024" | 14 giây dài: máy quay trượt dọc năm đèn, không đứng yên. Thẻ BMI là nhãn duy nhất nổi. Không thước dây trên cơ thể. |
| c4-5 | 220,01 – 224,37 | P | Chuỗi xoắn đơn giản, một đoạn sáng lên, sợi chỉ nối vào lá gan | "Gen" | Không hình gia đình, không đánh dấu người. |
| c4-6 | 224,67 – 229,38 | P | Hàng hạt đậu đủ cỡ đi qua phố; **mỗi hạt** có bóng lá gan nhỏ phía trên, nhiều hạt (cả nhỏ nhắn lẫn lớn) cùng ấm lên vàng bơ nhạt | "Hình minh họa" | Không đánh dấu riêng ai; không hạt nào vẽ to bất thường; không so sánh dáng. |
| c4-7 | 229,68 – 239,39 | P | Thang trượt trừu tượng ba nấc; thanh trượt chuyển dần; cuối cảnh hai vòng tròn chồng nhau ("bạn có thể có cả hai") | "MASLD", "MetALD", "Bệnh gan do rượu" | Không chai, ly, người say. Tối đa 2 nhãn cùng lúc. Không dấu X. |
| c4-8 | 239,69 – 244,49 | P | Cuối phố có một ngôi nhà ở nhỏ (ô cửa vuông, không phải nhà gan "mắt"), ô cửa sáng đèn, quầng ấm; chữ viết tay; sau câu máy quay lùi, dừng, rồi đẩy xuyên ô cửa (cầu nối 4→5) | "Không phải lỗi của ai" (viết tay) | Khung lặng có chủ ý. Nhà gan không dùng cho cầu nối vì cửa sổ của nó là "mắt": xuyên vào "mắt" dễ gây khó chịu. |

### Chương 5 (X, 247,19 – 302,57)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c5-1 | 247,19 – 252,21 | X | Ô cửa lộ ra phòng xét nghiệm sáng; ống mẫu hồng đào đặt lên giá; đầu dò siêu âm (khối tay cầm bo tròn) trên khay | "Xét nghiệm máu", "Chẩn đoán hình ảnh" | Ống mẫu hồng đào, không đỏ tươi. Đầu dò không ống dài. |
| c5-2 | 252,51 – 257,84 | X | Hai đồng hồ kim: một cao (men gan tăng), một bình thường kèm dấu hỏi nhỏ | "Men gan" | Dấu hỏi nhỏ, không chuông báo. |
| c5-3 | 258,14 – 264,46 | X | Màn hình siêu âm vẽ phẳng: vùng sáng trong lá gan là mỡ; vùng "viêm, xơ hoá" chỉ là dấu hỏi | "Thấy mỡ, chưa thấy mức xơ hoá" | Không hình cơ thể. |
| c5-4 | 264,76 – 273,37 | X | Ống máu nối tới thẻ "FIB-4"; kính lúp hướng vào lá gan nhỏ có sợi chỉ xám mảnh | "FIB-4" | Không ngưỡng số (đã cắt khỏi lời). Chỉ một thẻ. |
| c5-5 | 273,67 – 279,96 | X | Máy đo (khối tay cầm bo tròn, không thương hiệu) đặt trên `AoGile`, sóng nhẹ chạy tới lá gan nhỏ | "Đo độ xơ cứng gan" | Không kim. Không tên FibroScan (chủ kênh đã quyết). Không số kPa. |
| c5-6 | 280,26 – 287,90 | X | Hai biển ở lối vào trạm, lần lượt nảy lên | "Tiểu đường type 2", "Béo bụng kèm yếu tố nguy cơ chuyển hoá"; (nguồn) "Hướng dẫn châu Âu 2024" | Biển, không bảng. Không đánh dấu người cụ thể. |
| c5-7 | 288,20 – 295,94 | X | Kính hiển vi (cùng vật với Ch2) với mẫu mô; không kim | "Sinh thiết" | Mẫu mô: không SFX vui. Không hình kim, không máu. |
| c5-8 | 296,24 – 302,57 | X | Phòng sáng ấm; hai bàn tay nét mực (không mặt) cùng đỡ một lá gan nhỏ có ánh vàng nhạt | "Bắt đầu chăm sóc" | Tông ấm, kết chương bằng hành động. |

### Chương 6 (P ban ngày, 305,27 – 382,45)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c6-1 | 305,27 – 309,43 | P | Ba trạm ven phố sáng lên: bếp, đôi giày, đồng hồ kim; kho mỡ các nhà ở mức vừa | "Ăn uống", "Vận động", "Cân nặng" (lần lượt) | "Một ngày trên con phố": máy quay bắt đầu đi dọc phố. |
| c6-2 | 309,73 – 318,69 | P | Hai thẻ bảng: "3 đến 5%: giảm mỡ" kèm kho vơi một nấc; "7 đến 10%: giảm viêm" kèm quầng cam tan | "3 đến 5%: giảm mỡ", "7 đến 10%: giảm viêm"; (nguồn) "NIDDK; hướng dẫn châu Âu 2024" | Thẻ bảng thứ hai (cuối) của video. Không cân có số kg, không hình người gầy hay béo: chỉ % và kho. |
| c6-3 | 318,99 – 324,25 | P | Thang đi lên từng bậc nhỏ; một hạt đậu bước từng bậc; cạnh đó dốc gắt mờ nhạt | "Từ từ" | Không cảnh trượt ngã, không "thiếu dinh dưỡng" bằng hình người ốm. |
| c6-4 | 324,55 – 330,78 | P | Ba biểu tượng: rau và cá sáng (dấu tích xanh); hộp thực phẩm trơn lùi xa mờ dần; ly nước ngọt trơn có ống hút lùi xa mờ dần | "Ăn kiểu Địa Trung Hải", "Hạn chế thực phẩm chế biến sẵn", "Tránh đồ uống có đường" (tối đa 2 cùng lúc) | Biểu tượng chung chung, không nhãn hiệu, không logo; không X đỏ (lùi mờ thay vì gạch). |
| c6-5 | 331,08 – 338,97 | P | Đôi giày bước nhanh; đồng hồ kim quét một vòng | "150 phút mỗi tuần" | "Có lợi ngay cả khi chưa giảm cân": không cần hình thay đổi thân hình. |
| c6-6 | 339,27 – 346,73 | P | Một ly chung chung mờ dần ở xa; phố bình tĩnh | "Hạn chế rượu bia" | Vùng mềm: không SFX vui. Không chai nhãn hiệu, không hình người uống, không nặng lời. Có chữ "xơ gan" trong lời. |
| c6-7 | 347,03 – 356,34 | P | Bàn ăn ấm, phần ăn nhỏ vừa phải, một ly nước lọc; dấu tích xanh | "Điều độ" | Không gắn dịp nào, không đồ Tết. Không phán xét. |
| c6-8 | 356,64 – 362,18 | P | Ba biểu tượng (giọt đường, huyết áp, mỡ máu) nối vào lá gan và trái tim | Không (hoặc ba nhãn lần lượt) | Tông ấm. |
| c6-9 | 362,48 – 375,13 | P | Hạt đậu đi vào phòng khám; kệ hộp thuốc trơn không tên; ba biểu tượng ăn uống, vận động, cân nặng sáng lại ("vẫn là nền tảng") | "Thuốc: hỏi bác sĩ" | 12,7 giây: giữ chuyển động (hạt đậu đi, kệ, ba biểu tượng) để thẻ không đứng yên. Không tên thuốc, **không dòng nguồn FDA** (chủ kênh đã bỏ). |
| c6-10 | 375,43 – 382,45 | P | Lọ chung chung có dấu chấm than nhẹ cam đất chuyển thành biểu tượng bác sĩ (chữ thập và ống nghe); dấu tích xanh; kho vơi gần hết, ba nhà sáng đèn | Không | Lọ thảo dược là cây lá chung chung, không nhãn. Không nhân vật bác sĩ. SFX vui nhẹ được phép. |

### Chương 7 (B, 385,15 – 428,94)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c7-1 | 385,15 – 387,58 | B | Bảng gỗ nền kem trầm, một dòng | "Hai tình huống" | Trôi 1 đến 2%, bảng nảy nhẹ. 2,4 giây: chữ to, không gì khác. |
| c7-2 | 387,88 – 396,52 | B | **NGHIÊM.** Chip 1 "Đã được chẩn đoán xơ gan"; kính lúp lên lá gan nét mực; đường chỉ ghi "theo dõi định kỳ" | "Theo dõi định kỳ", thẻ nhỏ "Tầm soát ung thư gan" | Không SFX vui trong 2 giây trước và sau chữ "ung thư"; không hình tế bào lạ. Không chèn đường dẫn trong hình. |
| c7-3 | 396,82 – 406,64 | B | **NGHIÊM.** Đèn cảnh báo cam đất nhấp nháy mềm; bốn dấu hiệu hiện từng cái: vàng da vàng mắt; bụng chướng to nhanh; lú lẫn hoặc buồn ngủ bất thường; nôn ra máu hoặc phân đen | Bốn nhãn ngắn, mỗi cái hiện riêng | "Máu" và "phân đen" chỉ bằng chữ và một giọt cam đất nhỏ; **không icon phân**, không hình máu. Không SFX. |
| c7-4 | 406,94 – 410,54 | B | Số lớn "115" và xe cấp cứu trượt vào; mũi tên tới "cơ sở y tế" | "115" | Hành động cụ thể ngay sau đoạn nặng. 3,6 giây: một vật, không thêm nhãn. Vẫn trong vùng im SFX. |
| c7-5 | 410,84 – 420,24 | B | Chip 2 "Chưa từng kiểm tra gan"; bốn biểu tượng nhỏ (giọt đường; đồng hồ kim béo bụng; mỡ máu và huyết áp; men gan) ba chấm tới chữ | "Hỏi bác sĩ" | Tông bớt nghiêm. |
| c7-6 | 420,54 – 428,94 | B | Nền ấm hơn; hai biểu tượng nhỏ mờ hiện rồi lùi: mệt, tức vùng bụng trên bên phải | "Hỏi bác sĩ" | Chương kết bằng hành động nhẹ. Ghi chú "không riêng của gan nhiễm mỡ" chỉ ở lời. |

### Chương 8 (G rồi P đêm rồi G, 431,64 – 469,39)

| Cảnh | Mốc (giây) | TG | Hình chính | Vật/chữ trên hình | Máy quay, ghi chú an toàn |
|---|---|---|---|---|---|
| c8-1 | 431,64 – 442,40 | G | Tờ giấy co về 50% rồi mở ra lấp khung (cầu nối 7→8); dòng mực chạy từ 1980 tới nay qua bốn mốc: hồ sơ trống nhãn ("có tên"), tờ lịch "2023" (đổi tên), máy đo độ xơ cứng gan, lịch theo dõi | "1980", "2023", "đo độ xơ cứng gan", "theo dõi" (tối đa 2 cùng lúc) | Mốc 1980 và 2023 chỉ ghi chữ; hồ sơ không tên người. |
| c8-2 | 442,70 – 450,89 | G | Bốn biểu tượng (giọt đường, đồng hồ kim béo bụng, ống mỡ máu, huyết áp) nối tới chữ | "Hỏi về gan" | Không đánh dấu ai. |
| c8-3 | 451,19 – 457,49 | G | Ba biểu tượng sáng lần lượt: rau và cá, đôi giày, ly mờ | "Ăn uống cân bằng", "Vận động", "Hạn chế rượu bia" (tối đa 2 cùng lúc) | Tông ấm. |
| c8-4 | 457,79 – 462,52 | P (đêm) | Tờ Phố gan đêm lấp khung; cửa sổ bật sáng lần lượt, một nhà nhỏ sáng sau cùng; kho mỡ ở mức vừa | Không | Không virus, không vật lạ. "Không đơn độc" = nhà cùng sáng. Máy quay lùi chậm. |
| c8-5 | 462,82 – 469,39 | G | Lùi toàn bàn, mờ sang màn kết thương hiệu (cảnh duy nhất được mờ) | "Hiểu Đúng Y Khoa", dòng thông tin tham khảo, câu follow | `ManKetNgang`. Dòng tham khảo chỉ hiện sau khi phụ đề tắt. |

## 4. Ranh chương, vùng NGHIÊM, chia khe

### 4.1 Bảng ranh chương (`chuyen-chuong.ts` riêng của V024)

V023 thực tế có **ba ranh nối bằng vật (0→1, 1→2, 7→8), một ranh cửa sổ (4→5) và bốn ranh dip-to-cream (2→3, 3→4, 5→6, 6→7)**. Thứ tự thế giới của V024 gần như trùng V023 (G, P, G, P, P, X, P, B, G), nên giữ nguyên bảng, chỉ đổi cách thực hiện ở 4→5:

| Ranh | Giây | Kiểu | Thực hiện | Lý do / khác V023 |
|---|---|---|---|---|
| 0→1 | 28,16 | vật | Tờ tranh Phố gan (cửa sổ sáng) lớn dần lấp khung, không lớp phủ (khe A) | Y hệt V023; bàn giấy sang phố. Tranh nay có kho mỡ nhỏ. |
| 1→2 | 65,31 | vật | Phố gan co thành tờ giấy trên bàn (khe A vẽ cuối Ch1, khe B vẽ đầu Ch2; khung đầu Ch2 máy quay đúng HOME, 1,2 giây không trôi) | Y hệt V023. |
| 2→3 | 130,31 | dip kem | 14 vào / 12 ra khung, `#fbf1e1` | Bàn giấy sang phố chiều muộn. Tuỳ chọn nâng cấp ở 4.1b. |
| 3→4 | 187,94 | dip kem | 14 / 12, `#fbf1e1` | Phố chiều muộn sang phố buổi sáng. |
| 4→5 | 247,19 | cửa sổ | Khe B vẽ ô cửa nhà ở cuối c4-8; máy quay dừng tới hết lời (244,49), đẩy xuyên cửa khoảng 1,95 giây, phẳng `#fff3d9` tới 247,19; khe D vẽ phòng xét nghiệm lộ dần (copy `ch-d-cua-so.tsx`) | **Khác V023 ở chỗ nguồn:** cửa của một ngôi nhà ở (không phải nhà gan "mắt"). Khung cầu nối đã có mã ở V023 nên rẻ. Cờ `CAU_NOI_4_5_DA_CO_VAT` nên bật ngay khi khe D xong. |
| 5→6 | 305,27 | dip kem | 14 / 12 | Phòng xét nghiệm sang phố ban ngày; hai bàn tay (c5-8) sang ba biểu tượng (c6-1) đủ liền ý. |
| 6→7 | 385,15 | dip kem trầm | 12 / 10, `#f1e2c8` | Vào chương cấp cứu: ngắn, trầm. |
| 7→8 | 431,64 | vật | `heSoNoi78` ở khung ghép: cả khung co về 50% trên nền bàn `#E3CFA6` trong 18 khung cuối Ch7, mở ra 18 khung đầu Ch8 (c8-1 là tờ trục thời gian lấp khung) | Y hệt V023. Ranh này không SFX (nằm trong vùng im). |

**4.1b Nâng cấp tuỳ chọn, mặc định KHÔNG làm** (xem câu hỏi 6): (a) 2→3 bằng **thị kính**: vòng thị trường kính hiển vi cuối c2-7 phóng lớn, bên trong tế bào gan là những ngôi nhà và mở thành phố chiều muộn; hợp nghĩa (mẫu mô tên gọi sang cơ chế bên trong) và vật kính đã có ở Ch2, nhưng cần khe B và khe C phối hợp. (b) 3→4 bằng **lá gan giữ nguyên**: cuối c3-8 lá gan giữa và bốn biểu tượng lùi xa thành nhiều sợi chỉ của c4-1; rẻ nhưng cũng cần hai khe. Nếu làm cả hai, bảng thành 5 vật + 1 cửa sổ + 2 dip, lệch tỉ lệ V023 đã duyệt.

Khung cầu nối nằm trọn trong khoảng nghỉ 2,7 giây không lời; test của V023 (`chuyen-chuong.test.ts`) kiểm điều đó và không chồng nhau.

### 4.2 Vùng NGHIÊM và nhạc hạ

Đúng các cảnh `[NGHIÊM]` của kịch bản, đệm ±2 giây (`DEM_NGHIEM`):

| Vùng | Cảnh | Cảnh gốc (giây) | Vùng im SFX (giây) | Nhạc |
|---|---|---|---|---|
| N1 | c3-5 (mức bốn: xơ gan) | 155,07 – 162,23 | **153,07 – 164,23** | Hạ thêm 2,5 dB, mờ 0,5 giây hai mép |
| N2 | c7-2, c7-3 (xơ gan, ung thư gan; dấu hiệu cấp cứu) | 387,88 – 406,64 | **385,88 – 408,64** (liền một vùng vì c7-3 và c7-4 cách 0,3 giây) | Nhạc Ch7 đã hạ 2,5 dB trong bảng nhạc, KHÔNG hạ chồng |

Khuyến nghị mở rộng, giữ như V023: **toàn Chương 7 im SFX, từ 383,15 đến 433,64** (2 giây trước đầu Ch7 tới 2 giây sau đầu Ch8). Lý do: c7-4 ("115") nằm sẵn trong vùng N2; c7-5 và c7-6 chỉ là lời nhắc hỏi bác sĩ nên không cần tiếng; chương nghiêm đồng đều cho cả bảng thông tin. Ranh 6→7 và 7→8 không SFX.

Vùng mềm (không thuộc `[NGHIÊM]` nhưng có chữ "xơ gan" trong lời): **c6-6 (339,27 – 346,73) im SFX vui**, nhạc không hạ. Cảnh có mẫu mô hay viêm hiện trên màn hình (c2-4, c5-7): theo `docs/video-giong-dieu.md` mục 2, không SFX vui (chime, ding, levelup); pop và tick nhẹ vẫn được.

SFX vui (chime-soft, ding, levelup) chỉ từ c3-7 (sau 164,23, đã ở tin tốt "giảm cân") và từ c6-10 trở đi.

### 4.3 Chia bốn khe A đến D và bước 0

Khuôn V023 (A = Ch0, 1, 8; B = Ch2, 4; C = Ch3, 7; D = Ch5, 6) **còn hợp**. Ước lượng công tương đối (đơn vị tuỳ ý): Ch0 2, Ch1 3, Ch2 3, Ch3 6, Ch4 5, Ch5 4, Ch6 6, Ch7 3, Ch8 3, tổng 35.

| Khe | Chương | Cảnh, giây | Công | Lý do |
|---|---|---|---|---|
| A | 0, 1, 8 | 14, 105,5 | 8 | Cùng thế giới phố và bàn giấy; ba cầu nối vật 0→1, 1→2, 7→8 nằm ở A (và B cho đầu Ch2) |
| B | 2, 4 | 15, 124,3 | 8 | **Ch2 nhẹ hơn V023** (lịch sử tên gọi chỉ có kính hiển vi, hộp hồ sơ, lịch; không Nobel, ống nghiệm, bình ủ), bù bằng Ch4 nhiều biểu tượng và nhạy cảm; B giữ ô cửa 4→5 |
| C | 3, 7 | 14, 104,1 | 9 | Ch3 là trái tim của video (bốn mức) và cả hai vùng NGHIÊM nằm ở C, nên một người giữ cách xử lý im SFX; Ch7 chủ yếu tái dùng |
| D | 5, 6 | 18, 138,0 | 10 | Ch5 tái dùng trạm xét nghiệm; Ch6 nhiều biểu tượng và "kho vơi"; D vẽ phòng xét nghiệm đầu Ch5 |

Nếu D chậm: giao riêng c6-8 đến c6-10 (biểu tượng, thuốc, thảo dược) cho khe rảnh sớm, nhưng giữ cùng một tệp chương theo quy ước khe.

**Bước 0** (người dựng khung, trước khi 4 khe bắt đầu, sở hữu các tệp dùng chung; thư mục `video/V024 - 2026-12-12 - gan-nhiem-mo/canh-v2/` chưa có):
- Khung ghép như V023: `moc-day-du.ts`, `day-du-chung.tsx`, `day-du-tong.tsx`, `entry-full.tsx`, `index.tsx`, `chuyen-chuong.ts` (bảng 4.1), `nhac-bang-day-du.ts` và `nhac-sfx-day-du.tsx` (bảng mục 5 và vùng 4.2), bốn khe rỗng `ch-a..d.tsx` với `chu-a..d.ts` và `ch-a..d-sfx.ts`, đăng ký `V024-full-fb`, `V024-full-yt` (14.154 khung), `KHE_CUA_CHUONG = ['A','A','B','C','B','D','D','C','A']`.
- **`vat-mo.tsx`**: `KhoMo`, `HatMo`, `NhaMo` (props mức 1 đến 4 liên tục), `SoiSeo`, `LaGanMo`, `ThanhBonMuc`; kèm tờ mẫu `mau-vat-mo.tsx` composition `V024-mau-vat`.
- **`bieu-tuong-gan-mo.tsx`**: bộ biểu tượng chuyển hoá (mục 1.4). Khe dùng chung: giọt đường, mỡ máu, huyết áp ở A (c8-2), B (c4-2, c4-4), C (c3-8, c7-5), D (c6-8); đôi giày ở A (c0-2, c1-5, c8-3) và D (c6-1, c6-5); `AoGile` ở A (c1-2) và D (c5-5); `KinhHienVi` ở B (Ch2) và D (c5-7).
- Quyết định đường dẫn: import trực tiếp các vật thuần từ V023 (`vat-gan.tsx`: `NhaGan`, `Gach`, `TuongGach`, `LaGan`, `HangNguoi`) và từ V022 (`src/dai`), nhưng **chép-sửa** mọi tệp V023 có mốc giây hay `T*` gắn timeline V023 (`ch-d-vat5.tsx`, `ch-d-vat6.tsx`, `ch-c-vat.tsx` dùng hằng từ `ch-d-moc.ts`/`ch-c-moc.ts`). Không sửa tệp V023 hay V022. Kiểm tsc vẫn đúng baseline (V023 từng cần chép `public\benh-tieu-duong*` và `public\viem-gan-b`; thư mục `public` của worktree V024 đã có đủ).
- Chữ trên hình: mỗi khe một `chu-x.ts` riêng (khoá tiền tố `a_..d_`), số mới phải có dòng trong `NGUON.md` của V024 (kiem-nguon.test quét).

## 5. Nhạc và SFX

Chỉ dùng nhạc CC0 hoặc CC BY có trong `video/public/music/danh-muc-nhac.json` và tệp đã commit (`soaring`, `sincerely`, `scp-x6x-hopes`, `clear-air`, `reawakening`, `mystery-bazaar`, `late-night-radio`, `handel-la-paix`). **Không Mixkit**, không `hope-piano` (không rõ giấy phép). Bảng này khác V023 ở mọi chương trừ Ch7 (bài cấp cứu cố định) để người xem hai video liền nhau không nghe lại cùng thứ tự; vẫn dùng đúng sáu bài CC BY của V023, nên **dòng ghi công trong caption giữ nguyên dòng đã dùng ở V023**.

| Ch | Bài | Nhóm | Giây (đổi bài vào sớm 1,2 giây, chéo dần 1,5 giây) | dB chỉnh (khởi điểm lấy từ V023, nghe lại) | Vì sao |
|---|---|---|---|---|---|
| 0 | clear-air | CC BY 4.0 | 0 – 28,16 | 0 | Guitar và piano ấm, không trống: "không có gì để làm bạn sợ" |
| 1, 2 | sincerely | CC BY 4.0 | 28,16 – 130,31 (chạy liền một bài, cùng dB) | 0 | Hoài niệm nhẹ, mức đều, hợp lịch sử tên gọi |
| 3 | scp-x6x-hopes | CC BY 4.0 | 130,31 – 187,94 | +1,5 | Piano và cello tối nhẹ, ít dải 1-4 kHz (không tranh giọng); hạ thêm 2,5 dB ở N1. Lưu ý catalog: "đừng dùng ở đoạn vui", nên từ c3-7 trở đi chỉ giữ mức thấp |
| 4 | reawakening | CC BY 4.0 | 187,94 – 247,19 | 0 | Piano và cello ấm, hy vọng, nhịp chậm 56: hợp "không phải lỗi của ai". Bản gốc rất nhỏ, kiểm tiếng nền |
| 5 | soaring | CC BY 4.0 | 247,19 – 305,27 | +2 | Pad gần như không tiếng gõ, ít chiếm giọng, hợp đoạn nhiều thuật ngữ (FIB-4, MASLD...). Thay thế nếu nghe không hợp: `mystery-bazaar` (+3,5 dB) |
| 6 | mystery-bazaar | CC BY 4.0 | 305,27 – 385,15 | +3,5 | Nhịp đều 75 BPM, thực dụng cho đoạn lối sống; âm sắc santur nghe thử có hợp. Thay thế: `late-night-radio` |
| 7 | handel-la-paix | CC0 | 385,15 – 431,64 | -2,5 (cả chương) | Như V023: organ lắng, chương cấp cứu |
| 8 | clear-air | CC BY 4.0 | 431,64 – 471,79 | 0 | **Cố ý lặp** bài mở đầu để khép vòng; bắt đầu từ đầu bài. Nếu chủ kênh không thích lặp: `late-night-radio` |

Ghi công cần có trong caption (đã có ở `post.json` V023, dán lại cho V024): `Nhạc: "Soaring", "Mystery Bazaar", "SCP-x6x (Hopes)", "Sincerely", "Clear Air", "Reawakening" – Kevin MacLeod (incompetech.com) – CC BY 4.0 (creativecommons.org/licenses/by/4.0/)`. `handel-la-paix` (CC0) không cần ghi công. Caption hiện tại của V024 (`post.json`) **chưa có** dòng này: phải thêm trước khi đăng. Nếu thay bài (late-night-radio), thêm "Late Night Radio" vào dòng.

SFX (chỉ id trong `public/sfx`, như V023; mỗi tiếng nhỏ, trung tính):

| Việc | SFX | Ghi chú |
|---|---|---|
| Nhãn, biển bật lên | `pop-01`, `pop-03` | nhẹ, v theo catalog |
| Lịch xé, mốc thời gian, tick | `tick-soft-01` | 1980, 6/2023, lịch c3-6 |
| Con dấu, nhãn dán | `stamp-impact-01` (nhẹ), `snap-fit-01` | NASH, ba con dấu c2-6, nhãn MASLD đè NAFLD |
| Hạt mỡ vào kho | `thump-soft-01` rất nhỏ hoặc không SFX | không dùng tiếng nước chảy hay `splash` (tránh gợi dầu mỡ) |
| Cầu nối vật 0→1, 1→2 | `swoosh-core-01` trước ranh | như V023 |
| Cửa sổ 4→5 | `window-open-01` sau câu cuối c4-8 | |
| Tin tốt (c3-7, c6-10) | `chime-soft-01`, `ding-01` | chỉ ngoài vùng im |
| Cuối video | `chime-soft-01` cách cuối 1,87 giây | như V023 |
| Không dùng | `riser-01`, `riser-soft-01`, `heartbeat-soft-01` ở cảnh nghiêm | tránh đe doạ; `heartbeat-soft-01` chỉ tuỳ chọn rất nhỏ ở "Tim mạch" (c3-8) |

## 6. Rủi ro hình và cách xử lý

| Rủi ro | Cảnh | Giải pháp |
|---|---|---|
| Hình cơ thể, "bụng" | c1-2, c5-5 | `AoGile` nét mực không đầu, không tay chân, tỉ lệ cân đối, không bụng phệ; điểm sáng chỉ là điểm sáng. Máy đo đặt lên áo gile, không lên người. |
| Đánh dấu "người bệnh" | c0-1, c4-6, c3-2 | c0-1: vầng sáng không phải màu bệnh, lan sang hạt bên cạnh, kèm "Hình minh họa". c4-6: nhiều hạt cùng ấm lên, không dáng nào bị đánh dấu riêng. Hạt đậu không mặt. |
| Đổ lỗi, chê người béo ở yếu tố nguy cơ | c4-2, c4-4, c4-6, c6-2 | "Thừa cân hoặc béo phì" chỉ là đồng hồ kim, không thân người; không cân có số kg, không thước dây, không so sánh dáng, không hình người to hay gầy quá mức; thẻ chỉ ghi %. c4-8 chốt "không phải lỗi của ai". |
| Mỡ gợi "dầu mỡ ghê", hay lẫn màu vàng da | Toàn video, c7-3 | Hạt mỡ tròn pastel `#F3DC97`, không nhỏ giọt, không bóng nhờn; vàng da ở c7-3 là đèn cam đất; hai màu không chung khung. |
| Xơ gan rùng rợn | c3-5, c7-2 | Giảm sắc (kem trầm, be xám ấm), không đen, không đỏ, cửa sổ nhà còn sáng yếu; lá gan sần là chấm phẳng, không nốt thật; không nhân vật, không hơi bốc, không nhịp tim; nhạc hạ, SFX im. |
| Rượu bia | c4-7, c6-6, c8-3 | Không chai, không nhãn hiệu, không người uống: thang trượt trừu tượng (c4-7), ly trơn mờ dần (c6-6, c8-3); lời khuyên dịu, không X đỏ. |
| Thức ăn phán xét | c6-4, c6-7 | Biểu tượng chung chung: rau và cá; hộp trơn không nhãn; ly nước ngọt trơn có ống hút, không logo; lùi mờ thay vì gạch X; bàn ăn c6-7 phần vừa phải, không đồ Tết, không dịp nào. |
| Biểu tượng cân nặng | c1-5, c6-1, c8-2 | Đồng hồ kim thay cân điện tử có số. |
| Thuốc và thực phẩm chức năng | c6-9, c6-10 | Hộp trơn không tên, lọ thảo dược là cây lá chung chung; không tên thuốc, không liều, không dòng nguồn FDA. |
| Cơ quan và thủ thuật thật | c2-1, c5-3, c5-5, c5-7 | Mẫu mô vẽ phẳng, không ảnh tư liệu; đầu dò khối tay cầm bo tròn, không ống dài; **không hình kim sinh thiết, không máu**; không tên thương hiệu máy đo (không FibroScan). Cảnh mẫu mô và viêm: không SFX vui. |
| Tên riêng và logo | c2-1, c2-6 | "Mayo Clinic" chỉ chữ viết tay; "Ludwig và cs." là nhà khoa học nét mực, không chân dung; ba huy hiệu chỉ ghi vùng, không logo hiệp hội. |
| Hồ sơ y tế | c0-3, c2-2 đến c2-7, c8-1 | Hồ sơ và tờ kết quả luôn trống tên, không chữ ký, không số. |
| Nhà "mắt" và xuyên cửa sổ | c4-8 | Cầu nối 4→5 xuyên cửa nhà ở (không phải nhà gan có chấm mắt) để tránh cảm giác xuyên vào "mắt". |
| Giống slide | c1-4, c3-1, c4-4, c6-2, c6-9, Ch7 | Biến biển và thẻ thành vật trong thế giới (biển gỗ, thanh bốn mức treo trên đường, năm đèn toà nhà); c6-9 giữ chuyển động 12,7 giây; Ch7 chủ kênh đã chấp nhận, cải thiện bằng biểu tượng hiện lần lượt và máy quay trôi 1 đến 2%. |
| Chữ vượt 12% khung, quá nhiều tên | c1-3, c2-4, c2-7, c4-7, c6-4 | Nhãn tối đa 2 cùng lúc, hiện lần lượt; kiểm bằng phép đo DOM trước khi ghép. |
| Đúng số liệu | c1-4, c2-1, c2-7, c4-4, c6-2 | Chỉ số trong mục 1.5. "25 đến trên 30%" ghi rõ "trên thế giới"; "98%" ghi "nhóm đối chiếu"; "20 bệnh nhân" chỉ là hàng 20 lam kính, không hình người. |
| Cảnh khó vẽ | c2-1, c3-3 đến c3-5, c4-4 | c2-1 dựng từ vật có sẵn (lịch, nhà khoa học nét mực) cộng kính hiển vi mới; bốn trạng thái nhà do một `NhaMo` duy nhất theo `muc`, không vẽ bốn nhà riêng; c4-4 là năm ô đèn cố định. |
| Cảnh đứng yên | c3-5, c4-8, c7-1 đến c7-6 | Máy quay lùi liên tục (c3-5); cửa sổ gần đứng yên tối đa 2 giây ở Ch7 và c4-8 như V022, V023. |

## 7. Câu hỏi mở cho chủ kênh (mỗi câu có đề xuất mặc định)

1. **Ẩn dụ chính "kho mỡ bên hông mỗi nhà"** (bồn kính vàng bơ, đầy dần theo mức). Mặc định: dùng. Phương án khác: hạt mỡ nằm ngay trong nhà, nhìn qua cửa sổ (đỡ vật, nhưng khó đọc mức).
2. **Mức 3 và 4 dùng sợi chỉ xám và gạch xám** (lặp nghĩa "gạch xám = mô sẹo" của V023). Mặc định: lặp, để hai video đọc cùng một ngôn ngữ hình.
3. **c0-1 bốn hạt đậu mờ, một hạt ấm lên** rồi lan sang hạt bên cạnh. Mặc định: như vậy, kèm "Hình minh họa". Phương án khác: bốn ô cửa sổ, một ô sáng (không hình người).
4. **c1-2 dùng `AoGile` nét mực thay hình cơ thể** để chỉ "bụng phía trên bên phải". Mặc định: dùng. Phương án khác: chỉ lá gan nét mực, mô tả vị trí bằng lời.
5. **Ba huy hiệu hiệp hội ở c2-6 chỉ ghi vùng** (Hoa Kỳ, châu Âu, Mỹ Latinh), không viết tắt AASLD, EASL, ALEH (nguồn ghi ALEH là bên cộng tác). Mặc định: chỉ ghi vùng.
6. **Nâng cầu nối 2→3 (thị kính) hoặc 3→4 (lá gan giữ nguyên) từ dip lên vật?** Mặc định: không; giữ tỉ lệ V023 đã duyệt (3 vật, 1 cửa sổ, 4 dip), cửa sổ 4→5 lấy cửa nhà ở.
7. **Nhạc: bảng khác V023 ở mọi chương trừ Ch7; Ch0 và Ch8 cùng `clear-air` để khép vòng.** Mặc định: giữ, nghe thử Ch5 (`soaring`) và Ch6 (`mystery-bazaar`); nếu không hợp thì thay bằng `mystery-bazaar` và `late-night-radio`. Caption dùng nguyên dòng ghi công của V023.
8. **c6-6, c4-7 rượu bia:** ly trơn mờ dần (c6-6) và thang trừu tượng (c4-7). Mặc định: như vậy. Phương án khác: chỉ chữ, không hình ly.
9. **c7-3 "nôn ra máu hoặc phân đen":** chỉ chữ và một giọt cam đất nhỏ, không icon phân. Mặc định: như vậy.
10. **Chữ trên hình giữ nguyên MASLD, NAFLD, NASH, MASH, MetALD, FIB-4, BMI** (phụ đề cũng hiện chữ gốc; lời đọc dùng `phat_am`). Mặc định: giữ.

## Điều cần bác sĩ nhìn trước khi dựng

- Bốn mức bằng hình (mục 1.2) là cách đơn giản hoá của kịch bản; kho mỡ đầy rồi vơi (c3-7, c6-2) là diễn hoạ ý "giảm cân giảm mỡ và viêm", không phải đo lường.
- c2-5: phiếu khảo sát 10 ô chỉ minh hoạ "hơn một nửa" (nguồn ghi 61% và 66%, đã cắt khỏi lời).
- c3-3: nhãn "MASH (trước gọi NASH)" khớp lời đọc.
- c5-3: "Thấy mỡ, chưa thấy mức xơ hoá" khớp quyết định lời nói "thường thấy được mỡ" ở mục duyệt y khoa số 10 của `nguon-gan-nhiem-mo.md`.

## Quyết định của chủ kênh (12/12/2026 sau 09:57)

- Ẩn dụ "kho mỡ" + gạch xám cho xơ hoá, không virus, không đỏ, không người: **chấp nhận**.
- c1-2 dùng áo gile nét mực, "thừa cân" chỉ là đồng hồ kim, rượu bia là ly trơn mờ dần, thức ăn là biểu tượng chung: **chấp nhận**.
- Cầu nối chương: **giữ đúng bảng V023**, riêng 4→5 dùng cửa nhà ở thay cửa sổ nhà gan; không nâng 2→3, 3→4.
- Nhạc V024 theo bảng đề xuất: chủ kênh chấp nhận **nhưng có xung đột phát hiện sau đó**: lúc đổi nhạc Mixkit của V023 sang CC, V023 (bản dựng lại) dùng các bài Soaring, Mystery Bazaar, SCP-x6x (Hopes) trùng với đề xuất Ch3, Ch5, Ch6 của V024. Quy tắc "mỗi video một bộ nhạc khác" yêu cầu chọn lại các chương trùng cho V024 khi V023 chốt xong (đừng cứng nhắc theo bảng Nhạc ở trên).
- Các câu hỏi mở còn lại (ba huy hiệu hiệp hội ở c2-6 chỉ ghi vùng, không viết tắt AASLD/EASL/ALEH; c0-1 bốn hạt đậu): dùng mặc định đã nêu trong tài liệu.
