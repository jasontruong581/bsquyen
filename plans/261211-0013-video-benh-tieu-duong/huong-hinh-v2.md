# Hướng hình v2 cho V022 "Bệnh tiểu đường" (video dài 16:9)

Ngày 11/12/2026. Vai: cố vấn hướng hình (chỉ tư vấn, không dựng). Lời đọc và `timeline.json` giữ nguyên, nên bản thử v2 không cần tạo lại giọng.
Quy ước: câu nào không ghi "suy đoán" là điều đã xem trong ảnh khung hoặc trong mã. Mức công: nhỏ dưới 2 giờ, vừa 2–6 giờ, lớn trên 6 giờ (theo mục D của kế hoạch pipeline; con số giờ là suy đoán).

## TL;DR

Bản thử giống slide không phải vì thiếu chuyển động của vật (hạt glucose, chìa, hồng cầu đều có chạy), mà vì **máy quay đứng yên 76 giây, chủ thể nhỏ, mọi thứ bày sẵn như một sơ đồ, và bộ `src/dai/` là một bộ thẻ chữ**. Đề xuất: dựng 2 "thế giới" SVG lớn ("Phố tế bào" và "Bàn giấy lịch sử") với máy quay ảo Hermite, thị sai 4–5 lớp, vật ẩn dụ có hai chấm mắt, phụ đề không hộp; **không dùng 3D và không có nhân vật dẫn chuyện** trong bản thử v2. Làm lại đúng 76 giây trước, duyệt cảnh s3 trước tiên, rồi mới dựng 9 chương.

## 1. Chẩn đoán: vì sao bản thử giống slide

| # | Nguyên nhân | Bằng chứng đã xem | Kết luận về giả thuyết của người hỏi |
|---|---|---|---|
| 1 | Máy quay đứng yên suốt video | `canh/chia-khoa-insulin.tsx:170` vẽ cả Chương 1 (32 giây) trong một `<svg viewBox="0 0 1920 1080">` không có phép biến đổi camera; 5 ô đầu của `bang-khung-moi-6-giay.png` cùng một bố cục | Đúng, đây là nguyên nhân số một |
| 2 | Chủ thể nhỏ, nửa dưới khung bỏ trống | `khung-03`: mạch và nhà nằm trong y 220–640; hạt glucose bán kính 13 px, chìa khoá khoảng 100 px; `khung-07`: từ x 1250 sang phải trống hoàn toàn | Bổ sung (người hỏi chưa nêu) |
| 3 | Bày sẵn như sơ đồ, không có "phát hiện" | Từ giây 7, đĩa ăn, mạch, nhà, rồi tuỵ cùng hiện trong một mặt cắt ngang; người xem thấy hết trước khi lời kể tới | Bổ sung |
| 4 | Chữ ở khắp nơi | `khung-03` có 5 nhãn, dấu thương hiệu và phụ đề 2 dòng; s6 có 1 thẻ tên ảnh, 4 thẻ vai trò và dòng ghi công; s7 có 5 khối đóng khung (ngày, thẻ tên, nhãn "Hình minh họa", bảng đường huyết, phụ đề) | Đúng |
| 5 | Phụ đề là hộp trắng nặng, lặp nguyên văn lời đọc | `src/dai/phu-de-ngang.tsx:25` nền trắng 0,95, chữ 48 px đậm 800, tô màu từng chữ; hộp rộng tới khoảng 1600 px trong `khung-03` | Đúng |
| 6 | Không nhân vật, không cảm xúc | Hạt glucose là chấm tròn, chìa và nhà là hình biểu tượng; cậu bé ở s7 là hình người kiểu biển báo | Đúng |
| 7 | Chuyển cảnh là mờ dần | `chia-khoa-insulin.tsx:113` (`goc` mờ vào/ra), `canh/index.tsx:35` (nền mờ chéo); ô 6 của bảng khung là hai cảnh chồng mờ | Đúng |
| 8 | Nền phẳng, không lớp, không chiều sâu | `NenSang` là gradient xanh nhạt; không có lớp xa/gần nào trong 9 khung | Đúng |
| 9 | Bộ thành phần dùng chung là bộ thẻ | `src/dai/README.md`: `TheChuong`, `TheSoLieu`, `TheTen`, `MocThoiGian`, `AnhLichSu`, `PhuDeNgang` đều là thẻ; mục "Chưa có" ghi rõ chưa có nhãn ngang, đồ thị, cảnh 3D | Bổ sung: bộ khung đẩy người dựng về phía slide |

Điều cần bác bỏ một phần: bản thử **không** đứng yên hoàn toàn. Hạt chạy theo lời, ổ khoá rung, hơi bốc, hồng cầu trôi (đã đọc trong mã). Vì vậy thêm chuyển động vật là chưa đủ; phải đổi cách dàn cảnh và máy quay.

Lưu ý quan trọng: `docs/video-giong-dieu.md` mục "Chất lượng hình 2D" đã ghi đúng bài học này sau khi chủ kênh chê V003 "hơi sơ sài" (chủ thể 60–70% khung, một mô hình với camera liên tục, tối đa 2 thẻ chữ mỗi video, không khung nào đứng yên quá 1 giây). Bản thử V022 không theo các điểm 1, 2, 4, 5, 6 của mục đó. Khuôn mẫu camera 2D đã có sẵn trong repo: `video/V004 - 2026-11-26 - gan-tham-lang/canh/World.tsx:15-75`.

## 2. Sách phong cách

Ý chung: **"Thành phố trong cơ thể, vẽ như sách tranh"**. Cơ chế diễn ra trong một thế giới ấm, có lớp, có cư dân nhỏ; lịch sử diễn ra trên một bàn giấy kem có nét mực. Hai thế giới nối nhau bằng tờ giấy (thế giới cơ thể hoá ra là một hình vẽ trên bàn).

### 2.1 Bảng màu

| Vai trò | Mã | Dùng cho |
|---|---|---|
| Mực viền | `MAU.navy` (khoảng `#123B63`) | mọi đường viền và chữ; không dùng đen |
| Nền đời thường | `#FBF1E1`, lớp xa `#F3E2C8` | bếp, bàn ăn, phòng khám |
| Lòng mạch máu | `#FFE4DC` → `#F7C9C0`, thành mạch `#C9736B` | "dòng sông" mạch máu; hồng cầu `#D9605A` mờ 0,5, dạng đĩa tròn, không đỏ tươi |
| Glucose | `#FFB020`, viền `#C97A00` | hạt đường lục giác bo tròn |
| Insulin | `#1F6FB8`, sáng `#7DB7E8` | chìa khoá (giữ màu bản thử) |
| Tế bào (nhà) | tường `#FFF4DC`, mái `#F08A4B`, đèn `#FFD54A` | cửa sổ sáng = tế bào có năng lượng |
| Tuỵ (xưởng) | `#F2C063`, viền `#C98F2B` | xưởng đúc chìa |
| Ứ, cảnh báo | `#C0561B` | chỉ cam đất, không đỏ báo động |
| Giấy lịch sử | giấy `#F2E6CC`, giấy đậm `#E3CFA6`, mực nâu `#3B2A1E`, son `#C0392B` | bàn giấy; son chỉ cho vòng nhấn |
| Vùng bình thường | `#CFEBDD`, chữ `#2E7D5B` | dải "mức bình thường" |

Nền chuyển từ xanh rất nhạt sang tông kem và hồng đào có độ bão hoà vừa. Đây là thay đổi so với `README.md` ("nền sáng") và gợi ý kịch bản ("nền sáng hoặc xanh nhạt"), cần chủ kênh đồng ý (mục 7). Chương 7 chỉ hạ độ bão hoà, không tối.

### 2.2 Nhân vật và ẩn dụ

- **Không có nhân vật dẫn chuyện, không Nô-nô.** Giọng đọc đã là người dẫn; thêm mascot vào đề tài bệnh mạn tính dễ thành đùa trên bệnh và kịch bản đã ghi "không đùa".
- "Nhân vật" chính là vật ẩn dụ, có **hai chấm mắt và một nét mày, không miệng**: hạt glucose (tò mò, xếp hàng gõ cửa), chìa khoá insulin (mắt ở vòng chìa), ngôi nhà tế bào (hai cửa sổ là mắt, rèm chớp), xưởng tuỵ (ống khói thở). Mắt chớp một lần mỗi 3–5 giây.
- Ở đoạn nặng (đường ứ, biến chứng, cấp cứu): mắt trung tính hoặc lo, không vui, không tiếng vui (theo tinh thần quy tắc 2 và 3 của `docs/video-giong-dieu.md`).
- Người: dáng "hạt đậu" đơn giản. **Người bệnh không có mặt** (quy tắc 4), luôn kèm nhãn "Hình minh hoạ"; không kim đâm vào da, không máu, không nằm đau đớn. Nhà khoa học lịch sử vẽ bằng nét mực, nhận ra nhờ áo choàng và dáng, không vẽ chân dung giả.
- Nét: viền navy đầu tròn, vật chính 5 px, vật vừa 4 px, chi tiết 2,5 px; lớp xa không viền, nhạt dần. Tô phẳng cộng một mảng bóng, không gradient trừ bầu trời và ánh đèn.

### 2.3 Chuyển động

- Mọi mốc lấy từ `W()` trong `canh/moc.ts` như hiện nay; hành động chính rơi đúng chữ khoá (ví dụ "mở" thì chìa xoay).
- Vật vào khung bằng trượt hoặc nảy (`pop` đã có), có lấy đà và vọt quá nhẹ; không mờ dần cho vật chính.
- "Thở" luôn có: thân phồng 1,5% chu kỳ 2,5–4 giây, hạt trôi theo trường dòng chảy hình sin (không chạy 3 làn thẳng như `LANES` hiện nay), hơi bốc, đèn lung linh. Tối đa 3 chu kỳ nền cùng lúc cộng 1 hành động chính.
- Không nội suy tuyến tính; camera dùng Hermite, vật dùng smoothstep hoặc lò xo.

### 2.4 Máy quay

- Mỗi thế giới là một nhóm SVG lớn hơn khung 3–4 lần; máy quay ảo có mốc `[t, x, y, zoom]`, nội suy Hermite để không khựng ở mốc, cộng trôi nhẹ liên tục (khoảng ±6 px, ±0,5% zoom).
- Thị sai 4–5 lớp với hệ số 0,15 (trời hoặc tường) / 0,4 (xa) / 0,7 (giữa) / 1,0 (chủ thể) / 1,3 (tiền cảnh lướt qua).
- Độ sâu giả: lớp xa và tiền cảnh **vẽ sẵn mềm** (không viền, tương phản thấp); chỉ dùng `blur` thật cho vài vật tiền cảnh nhỏ, vì blur trên vùng lớn có thể làm chậm render (suy đoán, phải đo).
- Mỗi cú máy 6–12 giây; cảnh lời dài hơn 12 giây thì chia hai cú. Máy quay chuyển động ít nhất 85% thời lượng; một cú được tính là "chuyển động" khi zoom đổi ít nhất 4% hoặc trượt ít nhất 3% bề ngang khung (ngưỡng của dự án tham khảo, `visual-direction-2d.md` mục 1.8).
- Chủ thể đang được nói tới chiếm 45–70% bề ngang khung.

### 2.5 Chuyển cảnh

Trong một chương: không cắt, không mờ; máy quay đi theo một vật (theo hạt glucose, theo chiếc chìa) hoặc zoom xuyên (đĩa ăn → lòng mạch → ổ khoá). Giữa hai thế giới: nối bằng vật (thế giới cơ thể lùi ra thành hình vẽ trên tờ giấy). Mờ dần chỉ dùng cho màn kết.

### 2.6 Chữ

| Loại | Quy tắc |
|---|---|
| Phụ đề | **Vẫn đốt cứng** (video ngang đăng Facebook, hay phát tắt tiếng; khán giả lớn tuổi) nhưng nhẹ: 1 dòng, tối đa khoảng 42 ký tự, 40 px đậm 700, chữ navy viền kem 8 px (kiểu `Nhan` hiện có), **không hộp**, đáy ở 94% chiều cao; không tô màu chạy từng chữ, chỉ tô cam thuật ngữ lần đầu xuất hiện. Dùng lại `chiaCumPhuDe` với `maxChars` nhỏ hơn. |
| Nhãn | Gắn vào toạ độ thế giới (đi theo máy quay), có đường dẫn vẽ dần, sống 1,5–3 giây, tối đa 2 nhãn cùng lúc; chỉ cho thuật ngữ mới (Glucose, Tế bào, Tuỵ, Insulin). Không lặp lại cả câu của lời đọc. |
| Thẻ số liệu | Chỉ khi là số liệu có dòng trong `NGUON.md`, kèm dòng nguồn từ 28 px; đặt trong thế giới (biển, tờ giấy), không phải thẻ trắng nổi. Bản thử chỉ có một: "Hơn 90%". |
| Thẻ chương | Dải ruy băng nhỏ góc trên trái, 2,5 giây, hiện trên cảnh đang chạy; không dùng thẻ giữa khung. |

### 2.7 Ảnh lịch sử

Ảnh đặt như một tấm ảnh in trên bàn giấy kem: viền giấy, nghiêng 1–2 độ, bóng phẳng, tông duotone navy–kem. Ken Burns chạy tới đúng người đang được nhắc tên; **vòng mực vẽ dần quanh người đó và tên viết tay có đường dẫn** thay cho chồng thẻ tên. Người không có trong ảnh (Macleod, Collip) hiện bằng biển cửa hoặc hình nét mực có nhãn "Hình minh hoạ". Ngày tháng dùng **lịch treo tường xé từng tờ** thay trục thời gian trong đoạn ngắn; trục gãy `MocThoiGian` để dành cho 2a và 2e dưới dạng dải giấy cuộn ngang theo máy quay. Dòng ghi công giữ nguyên quy tắc 28 px. Vân giấy nên là một ảnh PNG phủ tĩnh, không dùng bộ lọc nhiễu tính lại từng khung (suy đoán về chi phí).

### 2.8 Âm thanh

Foley nhỏ khớp hình: tiếng "tách" khi mở khoá, nước chảy rất nhẹ trong mạch, giấy sột soạt, bút chì khoanh ngày, tiếng xé lịch, whoosh mềm khi zoom xuyên. Không tiếng hài. Trong đoạn "đường ứ lại" và mọi đoạn nặng: chỉ nhạc nền hạ 2–3 dB, không SFX. Dùng tiếp danh mục có giấy phép hiện tại (`tick-core-01`, `thump-soft-01`, `swoosh-core-01`, `chime-soft-01`); tiếng mới phải qua kiểm giấy phép như đã làm.

## 3. Có dùng 3D không

Khuyến nghị: **không dùng 3D trong bản thử v2**; cả video tối đa 1 cảnh 3D, quyết sau khi xem v2.

| Điều đã kiểm | Kết quả |
|---|---|
| Mô hình sẵn có | `D:\Project\bsquyen-wt-v021\video\public\mo-hinh\` chỉ có `than-day-du.glb` (thận, niệu quản, mạch); **không có tuỵ** |
| Tuỵ vẽ bằng mã | `V012 .../canh-3d/giai-phau.ts:233` `buildPancreas()`: một ống lượn sóng dọc đường cong, kiểu toon; đủ làm bối cảnh, không đủ làm cảnh "đắt" |
| Camera 3D | `src/common/camera-hermite.ts` viết cho three.js và `project()` gắn cứng 1080x1920; cần sửa mới dùng cho khung ngang |
| Chi phí render 3D | Không tìm thấy số giây/khung của video 3D trong các báo cáo đã đọc; chưa đo. Bản 2D hiện tại là 0,071 giây/khung |
| Kinh nghiệm dự án tham khảo | `visual-direction-2d.md:3`: bản nháp 3D khối đơn giản bị chấm chủ thể 4/10 ("như mô hình đất nặn"), chủ kênh chọn đổi sang 2D phẳng và chỉ giữ vài cảnh 3D cơ chế |

Lý do: lỗi "slide" là lỗi dàn cảnh, không phải thiếu chiều thứ ba; 3D toon đặt giữa 2D sách tranh dễ lệch phong cách; một cảnh 3D đẹp cần tải và chuyển mô hình tuỵ BodyParts3D (bộ dữ liệu có tuỵ là suy đoán, chưa kiểm), ghi công CC BY 4.0, mức công lớn. Nếu sau v2 chủ kênh vẫn muốn một cảnh "wow": đặt ở Chương 3, zoom từ tuỵ vào đảo tuỵ và tế bào beta (10–12 giây), nền cùng màu giấy và phủ cùng vân giấy, vào ra bằng cắt khớp hình trên cùng một vật.

## 4. Hướng hình từng chương

Motif xuyên suốt: **chiếc chìa khoá xanh** (insulin) và **ánh đèn trong cửa sổ** (tế bào có năng lượng). Ba thế giới dùng lại: "Phố tế bào" (chương 1, 3, 6, 8), "Bàn giấy lịch sử" (chương 0, 2, 8), "Phòng khám" (chương 4, 5, 7).

- **Chương 0, Mở đầu.** Bàn giấy trong ánh đèn: cuộn giấy cói Ebers trải ra, một nét mực chạy dọc ba nghìn năm rồi dừng ở tờ lịch tháng 1 năm 1922. Cảnh đắt: ống tiêm trên bàn sáng lên và bóng của nó đổ thành hình chiếc chìa khoá. Cảm xúc: tò mò, trang trọng, câu "không có gì để làm bạn sợ" đi với hình cửa sổ sáng đèn.
- **Chương 1, Tiểu đường là gì.** Một cú máy gần như liền qua "Phố tế bào": bữa ăn, dòng sông mạch máu, dãy nhà khoá cửa, xưởng tuỵ trên đồi. Cảnh đắt: chìa xoay trong ổ, cửa mở, đèn các cửa sổ bật lần lượt. Cảm xúc: ấm, dễ hiểu; phần "đường ứ lại" thì lặng xuống. Chi tiết ở mục 5.
- **Chương 2, Lịch sử.** Máy quay trượt một chiều từ trái sang phải dọc bàn giấy dài, mỗi thời kỳ là một cụm đồ vật và ảnh in, chú thích bằng nét mực. Cảnh đắt: lịch xé từ 11 đến 23 tháng 1, lọ chiết xuất đục trở nên trong, đường vẽ tay rơi vào dải xanh. Đoạn 2c: giấy sẫm lại, một chiếc đĩa gần trống, không người. Đoạn Aretaeus và thí nghiệm trên chó: chỉ đồ vật và chữ viết tay, không mổ xẻ. Cảm xúc: kính trọng, không bi luỵ.
- **Chương 3, Cơ chế.** Trở lại đúng con phố của Chương 1 lúc chiều muộn. Type 1: những "lính gác" tròn nhầm lẫn dán niêm phong lên lò đúc chìa (không đánh phá), băng chuyền chìa thưa dần rồi dừng. Type 2: ổ khoá rỉ, xưởng tăng ca, khói nhiều, đèn xưởng chập chờn vì mệt. Cảnh đắt: lùi lên thành bản đồ thành phố, ba khu xa (mắt, thận, bàn chân) có kênh nhỏ bị bồi lắng dần. Không vẽ cơ thể người bệnh. Cảm xúc: nghiêm, không nhân vật nào vui.
- **Chương 4, Nguyên nhân.** Thay bảng ba cột bằng một bàn cân trong phòng khám: quả cân yếu tố nguy cơ đặt lên từng quả theo lời; "ăn đường" là viên đường được chuyển sang ngăn "không trực tiếp gây bệnh". Cảnh đắt: câu "Bệnh không phải là lỗi của người mắc" đứng một mình trên khung lặng, chỉ có ô cửa sáng đèn. Cảm xúc: cởi bỏ mặc cảm.
- **Chương 5, Chẩn đoán.** Máy quay trượt dọc bàn xét nghiệm qua ba trạm; mỗi con số (126, 6,5%, 200) hiện trên một thước đo ba vùng màu có dòng nguồn ADA. Cảnh đắt: kim thước dừng ở vùng giữa "tiền tiểu đường" và một lối rẽ sáng lên. Đây là chương được phép nhiều chữ số nhất. Cảm xúc: rõ ràng, bình tĩnh.
- **Chương 6, Xử lý.** "Một ngày trên con phố": bốn trụ cột là bốn nơi máy quay đi qua (bếp, công viên, tủ thuốc, bàn đo); chiếc chìa khoá quay lại dưới dạng bút tiêm, không kỳ thị ("cần insulin không phải thất bại" đi với cửa mở, đèn sáng). Danh sách khám định kỳ là tờ lịch dán tủ lạnh được đánh dấu dần. Cảm xúc: chủ động, làm được.
- **Chương 7, Hai tình huống.** Ngoại lệ có chủ ý: máy quay gần như đứng (trôi 1–2%), ít vật, chữ to, vì đây là thông tin cấp cứu phải đọc được. Đồng hồ 15 phút, gói đường 15 gam, số 115. Không nhân vật có mắt, không SFX. Cảm xúc: nghiêm, vững.
- **Chương 8, Kết.** Máy quay lùi từ con phố ra tờ giấy trên bàn, dòng mực ba nghìn năm chạy tới "hôm nay". Cảnh đắt: phố về đêm, hầu hết cửa sổ sáng; con số "hơn 4 trên 10 chưa biết mình mắc" hiện bằng 10 hình người không mặt, 4 hình có dấu hỏi, kèm nguồn IDF. Cảm xúc: yên tâm, "bạn không đơn độc".

## 5. Danh sách cảnh cho bản thử v2 (76 giây, mã cảnh theo `script.json`)

Thế giới A "Phố tế bào" (khoảng 6400x2400 đơn vị): bàn ăn ở trái, dòng sông mạch máu chạy ngang giữa, dãy nhà tế bào bên bờ phải, xưởng tuỵ trên đồi phía trên. Thế giới B "Bàn giấy lịch sử" (khoảng 5000x1400): ảnh in, dụng cụ chiết xuất, lịch tường, tờ biểu đồ.

| Cảnh | Ý hình | Máy quay (đầu → cuối, loại) | Lớp thị sai | Vật và chuyển động | Chữ và thời điểm | Chuyển sang cảnh sau | Công |
|---|---|---|---|---|---|---|---|
| s1 (0–7) | Bữa ăn tan thành hạt đường rồi nhảy vào dòng máu | Cận đĩa ăn zoom 1,6 → theo hạt đầu tiên sang phải, lùi về 1,1 rồi chúi xuống cửa mạch (đẩy theo vật) | tường bếp 0,15; bàn 0,7; đĩa và hạt 1,0; hơi nóng và mép bát 1,3 | Thức ăn vỡ thành hạt lục giác có mắt, nảy khỏi đĩa theo đường cong | Ruy băng "Chương 1 · Tiểu đường là gì" 0,2–3,0 giây; nhãn "Glucose (đường)" có đường dẫn tại `T.glucose`, 2,5 giây | Zoom xuyên cửa mạch tại `T.blood` | vừa |
| s2 (7–14) | Đi cùng hạt đường trong lòng mạch, tới dãy nhà khoá cửa | Trượt ngang liên tục theo hạt → tại `T.but` nâng lên qua thành mạch cắt lớp, lộ dãy nhà → đẩy vào ổ khoá | vân thành mạch xa 0,4; hồng cầu 0,7; hạt 1,0; gờ thành mạch gần 1,3 | Hạt loé sáng ở "năng lượng"; tới cửa thì xếp hàng, gõ nhẹ; cửa sổ nhà tối | Nhãn "Tế bào" tại `T.cell`, 2 giây | Giữ cận ổ khoá (ổ khoá khoảng 25% khung) | lớn |
| s3 (14–22) | Xưởng tuỵ đúc chìa; chìa về mở cửa, đèn bật | Lia nhanh 0,5 giây lên xưởng tuỵ trên đồi → theo một chiếc chìa xuôi dòng về cửa → cận ổ khoá | trời 0,15; đồi 0,4; xưởng 0,7; chìa và cửa 1,0; lá cây tiền cảnh 1,3 | Băng chuyền thả chìa xanh có mắt; chìa lấy đà, xoay trong ổ đúng `T.open`; cửa mở, hạt ùa vào, cửa sổ sáng lần lượt | Nhãn "Tuỵ" tại `T.pancreas` 1,5 giây; thẻ nhỏ "Insulin" đi theo chiếc chìa, đổi thành "Insulin: chìa khoá" tại `T.key` | Máy quay bắt đầu lùi ra ngay trên khung này | lớn |
| s4 (22–32) | Thiếu chìa hoặc ổ khoá rỉ: đường ứ đầy sông | Lùi chậm một mạch zoom 1,4 → 0,7, trôi sang trái để thấy cả xưởng lẫn dãy nhà | như s3, thêm lớp sương cam nhạt trên sông | Băng chuyền chậm rồi trống (`T.lack`); một chìa thử ổ rỉ, rung, không mở (`T.respond`); hạt dồn kín sông, nước ngả hổ phách (`T.pile`); đèn nhà mờ; mắt trung tính | Biển gỗ cắm bờ sông "Tiểu đường: đường huyết quá cao" tại `T.thatIs` (vật trong thế giới, không phải thẻ trắng) | Tiếp tục lùi lên cao | vừa |
| s5 (32–38,8 và 2,4 giây nghỉ) | Ba dạng bệnh và tỉ lệ type 2 | Lùi tiếp thành góc nhìn rộng; trong 2,4 giây nghỉ lùi hẳn ra, cả con phố thành hình vẽ trên một tờ giấy | phố 1,0; mép giấy và mặt bàn hiện dần | Ba biển chỉ đường "Type 1", "Type 2", "Thai kỳ" nảy lên theo lời; hàng 10 hình người không mặt, 9 hình đổi màu cam tại `T.n90` | Số "Hơn 90%" đếm lên, dòng nguồn IDF từ 28 px (thẻ số liệu duy nhất) | Nối bằng vật: tờ giấy nằm trên bàn giấy lịch sử | vừa |
| s6 (41,5–55,8; hai cú máy) | 6a: ảnh Banting và Best trên bàn; 6b: Collip tinh chế | 6a: trượt tới ảnh in, đẩy 1,0 → 1,15 kèm Ken Burns tới từng người. 6b tại `T.doctor`: trượt phải sang bộ bình lọc vẽ mực | mặt bàn 0,7; ảnh và giấy 1,0; bút và lọ mực tiền cảnh 1,3 | Vòng mực vẽ dần quanh từng người khi đọc tên; biển cửa "Phòng thí nghiệm GS. Macleod · Toronto"; 6b: giọt đục qua phễu lọc thành trong, rơi vào lọ nhỏ | Ruy băng "Chương 2 · Lịch sử"; "Toronto · 1921"; tên viết tay có đường dẫn (Banting, Best, Macleod, Collip), mỗi tên 2–3 giây; dòng ghi công ảnh suốt lúc ảnh hiện | Trượt phải theo lọ chiết xuất tới lịch tường | vừa |
| s7 (56–66) | Mũi tiêm đầu tiên 11/01/1922, hiệu quả ít | Từ lịch tường hạ xuống hình vẽ giường bệnh, đẩy chậm 1,0 → 1,12 | tường 0,4; lịch và hình vẽ 1,0; rèm tiền cảnh 1,3 | Bút chì khoanh ngày 11 (`T.d11`); cậu bé không mặt ngồi trên giường, khay có lọ và ống tiêm (không cảnh tiêm); đường vẽ tay trên tờ biểu đồ hạ nhẹ (`T.lowered`) | "Tháng 1 · 1922" trên lịch; "Leonard Thompson, 14 tuổi" viết tay; nhãn "Hình minh hoạ"; "Hình minh hoạ, không phải số đo" dưới biểu đồ | Lịch bắt đầu xé | vừa |
| s8 (66–74,1) | Ngày 23/01: chiết xuất tinh hơn, đường huyết về bình thường | Theo các tờ lịch bay, rồi lùi dần 1,12 → 0,85 để thấy cả bàn | như s7; tờ lịch bay ngang tiền cảnh 1,3 | 12 tờ lịch xé bay; khoanh ngày 23 (`T.d23`); lọ trong của 6b trượt vào khay; đường vẽ rơi vào dải xanh (`T.normal`); ô cửa trong hình vẽ sáng đèn (motif) | Hai dòng viết tay có dấu tích: "Đường huyết: về mức bình thường", "Ceton: biến mất" (`T.gone`) | Bàn giấy mờ nhẹ làm nền cho màn kết | vừa |
| Kết (74,1–76,5) | Thẻ thương hiệu trên nền bàn giấy đã lùi xa | Trôi rất chậm | bàn giấy mờ; thẻ | `ManKetNgang` giữ nguyên nội dung | "Hiểu Đúng Y Khoa", câu mời follow, dòng tham khảo | hết | nhỏ |

Cần kiểm trước khi dựng s6: vị trí từng người trong ảnh theo chú thích của nguồn ảnh (để vòng mực không khoanh nhầm), và ảnh đã cắt có chú chó hay không; nếu có thì Ken Burns hạ xuống chú chó ở chữ "thử nghiệm trên chó", không vẽ thêm gì.

### Tái dùng và viết mới

| Hạng mục | Nguồn | Ghi chú |
|---|---|---|
| Mốc theo lời `T`, `sm`, `win`, `kf`, `pop` | `V022/canh/moc.ts` | Giữ nguyên, vì lời đọc không đổi |
| Chữ trên hình | `V022/canh/chu-tren-hinh.ts` | Giữ một chỗ duy nhất cho chữ; bớt các chuỗi không còn dùng |
| `layout-ngang` (`W`, `H`, `SAFE_NGANG`, `MAU`), `DauThuongHieu`, `ManKetNgang` | `src/dai/` | Giữ |
| `AnhLichSu`, `photo-card-math` (`kenBurnsAt`, `imagePlacement`) | `src/dai/` | Dùng phần toán và ghi công; thêm kiểu khung "ảnh in trên giấy" |
| `countUp`, `formatVi`, `seriesPoints` | `src/dai/chart-math.ts` | Cho "Hơn 90%" và đường vẽ tay |
| `chiaCumPhuDe`, `srt` | `src/dai/` | Phụ đề nhẹ mới dùng lại bộ chia cụm |
| `Mix`, `useFonts`, `FONT` | `src/common/` | Giữ |
| Hình ổ khoá, chìa, hạt glucose, tuỵ | `V022/canh/chia-khoa-insulin.tsx` | Dùng làm điểm xuất phát, vẽ lại to và có mắt; bỏ bố cục một khung |
| `TheChuong`, `TheTen`, `TheSoLieu`, `MocThoiGian`, `PhuDeNgang` | `src/dai/` | Không dùng trong bản thử v2 (để lại cho chương 5, 7 và 2a/2e) |
| `camera-hermite.ts` | `src/common/` | Không dùng: chỉ cho three.js, gắn cứng 1080x1920 |
| **Mới:** máy quay 2D `WorldCamera` (mốc `[t,x,y,zoom]` Hermite, trôi nhẹ, `toScreen`) | Khái quát từ `V004 .../canh/World.tsx:15-75`; tham khảo `camAt` ở `videogeneralknowledge/src/flat/flat-math.ts:43` | vừa; hàm thuần, có test, kèm hàm tính "phần trăm thời gian camera chuyển động" |
| **Mới:** lớp thị sai `Layer f` | Ý từ `videogeneralknowledge/src/flat/kit.tsx:25` | nhỏ |
| **Mới:** bộ nhân vật vật thể (mắt chớp, thở, lấy đà), hạt theo trường dòng chảy | viết mới | vừa |
| **Mới:** nhãn có đường dẫn gắn toạ độ thế giới; phụ đề nhẹ; ruy băng chương | viết mới | nhỏ mỗi thứ |
| **Mới:** nét mực (vòng khoanh, chữ viết tay vẽ dần), vân giấy, ảnh in, lịch xé | viết mới | vừa |
| **Mới:** thế giới A "Phố tế bào", thế giới B "Bàn giấy lịch sử" | viết mới trong `V022/canh/` | phần lớn công nằm ở đây |

Tổng bản thử v2: 2 cảnh lớn, 6 vừa, 1 nhỏ, cộng bộ khung mới khoảng 4 hạng mục vừa. Ước 35–50 giờ công dựng (suy đoán); phần bộ khung và hai thế giới dùng lại được cho cả 9 chương.

## 6. Tiêu chí đạt và rủi ro

| # | Tiêu chí đo được | Cách kiểm |
|---|---|---|
| 1 | Máy quay chuyển động ít nhất 85% thời lượng (trừ màn kết) | Hàm thuần tính từ mốc camera, có test |
| 2 | Không cửa sổ 2 giây nào mà hình ngoài vùng phụ đề gần như không đổi | So hai khung cách nhau 2 giây bằng ffmpeg trên toàn video |
| 3 | Diện tích chữ (kể cả phụ đề) không quá 12% khung ở mọi thời điểm; tối đa 2 nhãn cùng lúc | Đo trên tờ lưới 1 khung mỗi 2 giây |
| 4 | Thẻ đóng khung nổi: tối đa 1 trong 76 giây (số "Hơn 90%"), cộng màn kết | Đếm theo scenemap |
| 5 | Mỗi cú máy có ít nhất 4 lớp thị sai; chủ thể chiếm 45–70% bề ngang | Soát mã và tờ lưới |
| 6 | Từ s1 đến s5 không có lần mờ chéo nào; cả bản thử có đúng 1 lần nối giữa hai thế giới, bằng vật | Soát mã |
| 7 | Luôn có ít nhất 2 chuyển động cùng lúc (máy quay và một vật), không quá 3 chu kỳ nền cộng 1 hành động chính | Soát tờ lưới dày ở 3 đoạn ngẫu nhiên |
| 8 | Tắt tiếng và ẩn phụ đề, người chưa đọc kịch bản vẫn kể lại được ý Chương 1 | Chủ kênh xem bản tắt tiếng |
| 9 | Khung có chữ "tiểu đường" hoặc cảnh đường ứ: không nhân vật nào có nét vui, không SFX | Tua khung theo cách của `docs/video-giong-dieu.md` |
| 10 | Render 1080p không quá 0,15 giây/khung; `check:video --wide` đạt | Báo cáo render |
| 11 | Chủ kênh so cạnh nhau với bản v1 và không còn gọi là "thuyết trình" | Bàn duyệt video |

Ba rủi ro lớn nhất:

1. **Phình khối lượng.** Giữ mức này cho 11,5 phút nghĩa là khoảng 70–100 cú máy (suy đoán), gấp nhiều lần công của bản v1. Giảm: chỉ 3 thế giới dùng lại; dựng bộ khung trước; bản thử v2 là cổng quyết định; cân nhắc lại câu hỏi số 1 của kịch bản (rút còn 7–8 phút); chương 5 và 7 được phép gần với thẻ hơn.
2. **Ẩn dụ đi quá sự thật hoặc làm nhẹ bệnh.** Mắt dễ thương ở đoạn nặng, "lính gác" type 1 trông như bạo lực, ổ khoá "rỉ" bị hiểu là lỗi người bệnh. Giảm: chỉ dùng ẩn dụ chìa khoá mà kịch bản đã dẫn nguồn CDC; mắt trung tính và tắt SFX ở đoạn nặng; không mặt người bệnh; nhãn "Hình minh hoạ"; bác sĩ duyệt hình trên PR như duyệt lời; câu "không phải lỗi của người mắc" có khung riêng.
3. **Hiệu năng và lỗi hình.** Thế giới lớn nhiều nút SVG, blur và bộ lọc vân giấy có thể đẩy thời gian render lên nhiều lần (suy đoán). Giảm: đo một đoạn 5 giây của s2 trước khi dựng hết; không vẽ nhóm nằm ngoài khung nhìn của camera; lớp xa vẽ sẵn mềm thay cho blur; vân giấy là ảnh tĩnh; một tiến trình render mỗi lúc như quy định.

Rủi ro phụ: phụ đề nhỏ hơn có thể khó đọc với người lớn tuổi trên điện thoại; kiểm bằng cách xem bản 720p trên điện thoại trước khi chốt cỡ 40 px.

## 7. Khuyến nghị cuối

Thứ tự làm:

1. Chủ kênh trả lời 5 câu bên dưới (có sẵn mặc định, không trả lời thì theo mặc định).
2. Dựng bộ khung: `WorldCamera`, `Layer`, phụ đề nhẹ, nhãn có đường dẫn, kèm test và hàm đo tiêu chí 1.
3. **Dựng cảnh s3 trước làm mẫu phong cách** (8 giây: xưởng tuỵ, chìa mở cửa, đèn bật), gửi chủ kênh 1 đoạn clip và 3 khung. Đây là điểm dừng rẻ nhất để đổi hướng.
4. Sau khi s3 được chấp nhận: dựng nốt s1, s2, s4, s5, rồi thế giới bàn giấy (s6–s8), đo tiêu chí mục 6, đặt cạnh bản v1.
5. Chỉ sau khi bản thử v2 đạt mới lập scenemap 9 chương; lúc đó cập nhật mục D của kế hoạch pipeline và ghi vào `src/dai/README.md` rằng mục "Chất lượng hình 2D" của `docs/video-giong-dieu.md` áp dụng cho cả video dài.

Điều cần chủ kênh quyết:

| # | Câu hỏi | Mặc định đề xuất | Điều gì sẽ đổi khuyến nghị |
|---|---|---|---|
| 1 | Có nhân vật dẫn chuyện không? | Không; vật ẩn dụ có hai chấm mắt là đủ | Nếu chủ kênh muốn gương mặt thương hiệu cho cả loạt bệnh, thử một nhân vật nhỏ ở video sau, không ở đề tài này |
| 2 | Vật ẩn dụ có mắt (hạt đường, chìa, nhà) có hợp giọng "không đùa" không? | Có, mắt không miệng, trung tính ở đoạn nặng | Nếu bác sĩ thấy làm nhẹ bệnh: bỏ mắt, giữ thở và lấy đà |
| 3 | Có 3D không? | Không trong v2; tối đa 1 cảnh đảo tuỵ ở Chương 3, quyết sau khi xem v2 | Nếu v2 đạt mà vẫn thiếu một cảnh "wow" |
| 4 | Phụ đề đốt cứng hay chỉ tệp SRT? | Đốt cứng kiểu nhẹ, không hộp | Nếu nền đăng chính là YouTube thì bỏ đốt cứng, dùng SRT |
| 5 | Đổi nền từ xanh nhạt sang kem và hồng đào ấm? | Đổi | Nếu chủ kênh muốn giữ nhận diện xanh nhạt: giữ sắc xanh cho trời và phòng khám, vẫn phải có lớp và độ bão hoà |

Câu hỏi còn mở: độ dài cuối cùng của video (11–12 phút hay 7–8 phút) ảnh hưởng trực tiếp tới tổng công của hướng hình này và nên chốt trước khi lập scenemap 9 chương.
