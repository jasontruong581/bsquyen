# V050 "Bệnh thận mạn: bộ lọc lặng lẽ": kế hoạch cảnh (khổ ngang 1920x1080)

Giọng đã tạo: `public/benh-than-man/timeline.json`, **tổng 488,1 giây (8:08)**, 54 cảnh, 8 chương. Mốc dưới đây là **giây bắt đầu của lời đọc** theo timeline (cảnh nối cảnh cách nhau 0,3 giây, màn kết 2,4 giây). Dựng lại timeline nếu sửa lời đọc: giọng tạo lại đúng cảnh bị sửa (`npm run voice -- V050`).

Khuôn: khung bốn khe `canh-v2/` như V038, composition `V050-full-fb` (đốt phụ đề) và `V050-full-yt` (không phụ đề), theo `docs/video-dai-render.md`. Giọng điệu theo `docs/video-giong-dieu.md`: chủ đề là bệnh mạn, **không có nhân vật hoạt hình, không đùa**; tông ấm, trấn an. Chữ "Bản 1, Bản 2…" không dùng ở đâu cả (lời đọc, chữ trên hình); cần đánh số thì dùng "Giai đoạn 1…5" (đúng nghĩa y khoa).

Ảnh AI nằm ở `public/benh-than-man/anh/<file>` (đã mô tả ở `anh.json`, chưa vẽ). Mọi cảnh ảnh AI tự có thẻ "Ảnh minh họa" (`CanhAnh`). Kiểu chuyển động máy: `from`/`to` của `CanhAnh` (phóng 1,05 đến 1,25, dịch/lia ≤ 0,04 khung); luôn trôi nhẹ, không khung nào đứng yên quá 1 giây. Chuyển cảnh là cắt thẳng, không mờ dần.

## Chương YouTube (dán vào mô tả)

```
0:00 Mở đầu
0:37 Thận làm gì, bệnh thận mạn là gì
1:45 Vì sao thận yếu dần
2:37 Dấu hiệu và biến chứng
3:32 Chẩn đoán: hai xét nghiệm
5:03 Điều trị và sống chung với bệnh
6:43 Khi nào đi khám, khi nào đi cấp cứu
7:26 Lời kết
```

## Cảnh theo mốc giây

Kiểu: **ẢNH** = cảnh `CanhAnh` (ảnh AI + máy + nhãn gạch nối); **2D** = sơ đồ/thẻ/lưới vẽ bằng SVG trong Remotion. Hạng mục "nhãn" là nhãn có gạch nối trỏ vào điểm trên ảnh, hiện đúng chữ trong lời.

### Chương 0, Mở đầu (0:00)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c0-1 | 0:00.0 | ẢNH | `01-hai-qua-than`: đẩy máy chậm từ cả thân vào hai quả thận (scale 1,05 đến 1,25, y +0,02); lớp sáng đỏ nhẹ trên hai thận từ giây 3. Nhãn "Thận" ở lời "hai quả thận". |
| c0-2 | 0:08.7 | 2D | Lưới 10 hình người (bóng, không mặt); 9 người mờ dần khi đến chữ "9 trong 10", 1 người sáng. Dòng nguồn "CDC (Mỹ)". Không phải biểu đồ số, chỉ minh hoạ, ghi "Số liệu ở Mỹ". |
| c0-3 | 0:18.2 | ẢNH | `09-mau-xet-nghiem`: lia chậm từ ống máu sang cốc nước tiểu; nhãn "Xét nghiệm máu" (lời "một lấy máu") rồi "Xét nghiệm nước tiểu". |
| c0-4 | 0:27.5 | 2D | Mục lục: sáu dòng (Thận là gì, Nguyên nhân, Dấu hiệu, Chẩn đoán, Điều trị và sống chung, Khi nào đi khám) hiện lần lượt theo lời. |

### Chương 1, Thận làm gì, bệnh thận mạn là gì (0:37)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c1-1 | 0:37.4 | ẢNH | `02-than-cat-doc`: đẩy vào chậm; nhãn "Vỏ thận", "Tháp thận", "Bể thận" (giữa cảnh), "Niệu quản" (cuối). Nguồn dưới ảnh: NIDDK. |
| c1-2 | 0:44.7 | ẢNH | `03-cau-than-bo-loc`: đẩy vào cầu thận; nhãn "Tiểu động mạch đến", "Tiểu động mạch đi", "Cầu thận"; chấm sáng chạy theo mạch (lớp phát sáng nhấp nháy theo nhịp). |
| c1-3 | 0:53.2 | ẢNH | `04-than-khoe-va-than-yeu`: lia từ quả khoẻ sang quả tổn thương; nhãn "Thận tổn thương, lọc kém hơn" ở lời "lọc kém hơn". |
| c1-4 | 1:01.5 | 2D | Trục thời gian ngang: chấm "Xét nghiệm lần 1 bất thường", vạch "hơn 3 tháng", chấm "Thử lại". Thẻ chữ lớn "Mạn = kéo dài". Dòng nguồn "KDIGO 2024". |
| c1-5 | 1:16.9 | 2D | Thẻ số lớn **788 triệu** người trưởng thành, đếm lên khi lời đọc con số; dòng nguồn "GBD 2023, The Lancet, 2025". SFX `thump-soft-01` một lần. |
| c1-6 | 1:26.4 | 2D | Thẻ số **12,8%** (khoảng 8,7 triệu người) kèm "Việt Nam, ước tính của Hội Lọc máu Việt Nam, 2026". Cùng kiểu thẻ với c1-5 để liền mạch. |
| c1-7 | 1:36.1 | ẢNH | `01-hai-qua-than` (lần hai): máy lùi ra từ hai quả thận (scale 1,25 về 1,05); không nhãn. |

### Chương 2, Vì sao thận yếu dần (1:45)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c2-1 | 1:45.3 | 2D | Hai biểu tượng lớn "Đái tháo đường" và "Tăng huyết áp" (giọt đường, cuộn mạch) với mũi tên về biểu tượng thận ở giữa. Nguồn "NIDDK". |
| c2-2 | 1:53.5 | ẢNH | `05-duong-huyet-cao` (3,1 giây): đẩy nhanh vào lòng mao mạch; lớp sáng hổ phách. |
| c2-3 | 1:56.9 | ẢNH | `06-mach-mau-ap-luc-cao` (4,6 giây): đẩy chậm vào thành mạch dày; vòng sáng đồng tâm nhịp chậm. Cắt thẳng từ c2-2. |
| c2-4 | 2:01.8 | 2D | Quay lại sơ đồ c2-1 (hai biểu tượng); thêm hai thẻ nhỏ "Xem thêm trên kênh: Đái tháo đường" và "Xem thêm trên kênh: Tăng huyết áp" khi nghe "video riêng". (Bỏ nếu lịch đăng đổi.) |
| c2-5 | 2:10.4 | 2D | Lưới 6 biểu tượng nguyên nhân khác (cầu thận, thận đa nang, sỏi, nhiễm trùng, thuốc độc thận, bệnh gan/tim) hiện lần lượt theo lời; thẻ nhỏ "Sỏi thận: có video ngắn trên kênh" ở cuối (bỏ nếu lịch đổi). |
| c2-6 | 2:23.0 | 2D | Bốn ô nguy cơ (đái tháo đường, tăng huyết áp, bệnh tim mạch, người nhà từng bị bệnh thận) hiện lần lượt, mỗi ô một biểu tượng. |
| c2-7 | 2:30.6 | ẢNH | `13-bac-si-tu-van`: đẩy chậm từ phía sau vai; nhãn "Hỏi bác sĩ về xét nghiệm thận". |

### Chương 3, Dấu hiệu và biến chứng (2:37)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c3-1 | 2:36.9 | 2D | Thanh tiến trình bệnh: đoạn đầu sáng dịu ghi "Giai đoạn đầu: thường chưa có triệu chứng", đoạn sau mờ. Nền ảnh `01-hai-qua-than` rất mờ phía sau. |
| c3-2 | 2:46.2 | 2D | Lưới 6 ô dấu hiệu (mệt mỏi, khó ngủ, nước tiểu có bọt, sụt cân, chán ăn, buồn nôn, chuột rút: gộp "chán ăn, buồn nôn" làm một ô) hiện theo lời. |
| c3-3 | 2:53.5 | ẢNH | `08-phu-chan`: đẩy vào mắt cá; nhãn "Phù"; bên phải ba chấm biểu tượng "Khó thở", "Ngứa da", "Tiểu đêm" hiện theo lời. |
| c3-4 | 3:02.7 | 2D | Hai thẻ chữ đối xứng: "Có dấu hiệu ≠ chắc chắn bệnh thận" và "Không dấu hiệu ≠ thận khoẻ", rồi "Xét nghiệm mới trả lời". |
| c3-5 | 3:12.7 | 2D | Biểu tượng thận ở giữa, bốn mũi tên toả ra tới "Thiếu máu", "Xương yếu", "Kali máu tăng", "Dễ nhiễm trùng". |
| c3-6 | 3:21.6 | 2D | Biểu tượng tim và thận nối nhau bằng mũi tên hai chiều; dòng "CDC: bệnh thận mạn làm tăng nguy cơ bệnh tim và đột quỵ". Thẻ nhỏ "Xem thêm trên kênh: Đột quỵ" (bỏ nếu lịch đổi). Giữ yên, **không SFX**. |

### Chương 4, Chẩn đoán: hai xét nghiệm (3:32)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c4-1 | 3:32.5 | ẢNH | `09-mau-xet-nghiem` (lần hai, góc khác): đẩy vào khay, lia nhẹ sang phải. |
| c4-2 | 3:38.8 | 2D | Luồng ba bước nằm ngang: "Lấy máu" → "Đo creatinine" → "Tính ra eGFR", hiện theo lời (mũi tên nối, không đánh số). |
| c4-3 | 3:47.6 | 2D | **Thước eGFR**: thanh ngang chia ba đoạn; từ 60 trở lên xanh dịu "Trong giới hạn bình thường", dưới 60 hổ phách "Có thể là bệnh thận", từ 15 trở xuống đỏ dịu "Suy thận". Con trỏ chạy theo lời. Nguồn "NIDDK". Không SFX ở chữ "suy thận" (cách 2 giây). |
| c4-4 | 4:00.8 | ẢNH | `07-albumin-ro-ri`: đẩy vào màng lọc; nhãn "Màng lọc", "Albumin (một loại protein)", "Nước tiểu"; hạt protein sáng vàng nhấp nháy khi lời nói "rò". |
| c4-5 | 4:14.4 | 2D | Thước **UACR**: một đoạn "30 mg/g trở xuống: bình thường" (xanh), phần còn lại hổ phách không số khác. Nguồn "NIDDK". |
| c4-6 | 4:19.4 | 2D | Bảng giai đoạn rút gọn (kiểu heat map KDIGO): năm cột "Giai đoạn 1" đến "Giai đoạn 5" (cột 5 ghi "dưới 15"), ba hàng mức albumin; màu từ dịu đến đậm dần theo nguy cơ. Chỉ nêu mốc "dưới 15", không nêu các mốc giữa (xem NGUON.md). Nguồn "KDIGO 2024". |
| c4-7 | 4:31.8 | ẢNH | `02-than-cat-doc` (lần hai): xoay nhẹ (rot ±2°), nhãn "Siêu âm thận" kèm "Xét nghiệm khác tìm nguyên nhân". |
| c4-8 | 4:40.3 | 2D | Lịch năm với dòng "Đái tháo đường: kiểm tra thận mỗi năm"; ba thẻ nhỏ "Tăng huyết áp", "Bệnh tim", "Người nhà bị bệnh thận" với dấu "hỏi bác sĩ bao lâu một lần". |
| c4-9 | 4:54.2 | 2D | Đường xu hướng đi xuống nhẹ qua ba chấm xét nghiệm, nhãn "So với lần trước". Ghi "Minh hoạ, không phải số liệu thật". |

### Chương 5, Điều trị và sống chung với bệnh (5:03)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c5-1 | 5:02.6 | ẢNH | `04-than-khoe-va-than-yeu`: giữ cố định gần như ở quả thận khoẻ, trôi rất chậm; không SFX, không nhãn. |
| c5-2 | 5:09.6 | ẢNH | Cùng ảnh 04, tiếp chuyển động: lùi ra rồi sang quả khoẻ; nhãn "Bảo vệ phần thận còn lại". |
| c5-3 | 5:18.9 | ẢNH | `10-do-huyet-ap`: đẩy vào bắp tay có băng quấn; nhãn "Kiểm soát huyết áp". |
| c5-4 | 5:25.9 | 2D | Biểu tượng giọt máu, que thử/máy đo đường huyết, dòng "Đường huyết: theo mục tiêu bác sĩ đặt". |
| c5-5 | 5:31.1 | 2D | Ba biểu tượng (thuốc có đơn, thuốc không cần đơn, vitamin và thực phẩm bổ sung) gom về biểu tượng bác sĩ/dược sĩ, dòng "Báo bác sĩ, dược sĩ biết mọi thứ đang dùng". |
| c5-6 | 5:43.0 | 2D | Thẻ cảnh báo hổ phách: "Thuốc giảm đau, thuốc cảm không cần đơn: hỏi bác sĩ hoặc dược sĩ trước". Không nêu tên thuốc. |
| c5-7 | 5:50.5 | 2D | Hai biểu tượng: điếu thuốc gạch chéo ("Bỏ thuốc lá") và đồng hồ ("30 phút hoặc hơn, hầu hết các ngày, nếu bác sĩ cho phép"). Nguồn "NIDDK". |
| c5-8 | 6:00.0 | ẢNH | `11-bua-an-can-bang`: đẩy chậm từ trên xuống; nhãn "Ăn uống điều chỉnh theo giai đoạn". |
| c5-9 | 6:08.2 | ẢNH | Cùng ảnh 11, lia sang phải; bốn nhãn "Muối", "Kali", "Phốt pho", "Đạm" hiện lần lượt với dấu hỏi nhỏ, rồi thẻ "Mức riêng cho từng người: hỏi bác sĩ hoặc chuyên viên dinh dưỡng". Không nêu con số nào. |
| c5-10 | 6:21.1 | ẢNH | `12-may-loc-mau`: đẩy rất chậm; danh sách bên phải hiện theo lời: "Lọc máu bằng máy", "Lọc màng bụng", "Ghép thận", "Điều trị nâng đỡ". Dòng nguồn "NIDDK: dưới 15% chức năng". **Vùng NGHIÊM**: im SFX, nhạc hạ (xem dưới). |
| c5-11 | 6:36.0 | ẢNH | `13-bac-si-tu-van` (lần hai): lia ngược chiều lần đầu; nhãn "Theo dõi đều đặn". |

### Chương 6, Khi nào đi khám, khi nào đi cấp cứu (6:43)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c6-1 | 6:43.5 | 2D | Danh sách bốn dòng "Nên xét nghiệm thận nếu: đái tháo đường, tăng huyết áp, bệnh tim, người nhà bị bệnh thận". |
| c6-2 | 6:51.0 | 2D | Lưới 6 ô "Nên đi khám khi": mệt kéo dài, phù chân hoặc mặt, nước tiểu nhiều bọt, tiểu đêm nhiều, tiểu ra máu, ngứa da kéo dài. Màu hổ phách. |
| c6-3 | 7:00.1 | 2D | Biểu tượng tập hồ sơ và tờ danh sách thuốc, dòng "Tái khám đúng hẹn, mang kết quả cũ và danh sách thuốc". |
| c6-4 | 7:06.1 | 2D | Thẻ đỏ dịu "Gọi 115 hoặc đến cấp cứu ngay": năm dấu hiệu lần lượt (khó thở nhiều hoặc đau ngực; lú lẫn, lơ mơ; nôn liên tục; tiểu rất ít hoặc không tiểu được; yếu cơ nhiều, tim đập rất nhanh, rất chậm, không đều). **Vùng NGHIÊM.** |
| c6-5 | 7:18.9 | 2D | Giữ thẻ "115"; dòng "Đừng chờ lịch tái khám. Đừng tự cho uống thêm thuốc hay thực phẩm bổ sung." **Vùng NGHIÊM** đến hết cảnh. |

### Chương 7, Lời kết (7:26)

| Cảnh | Bắt đầu | Kiểu | Hình |
|---|---|---|---|
| c7-1 | 7:25.7 | ẢNH | `01-hai-qua-than` (lần ba): lùi ra từ hai thận, sáng dần. |
| c7-2 | 7:29.3 | 2D | Danh sách ba việc (hiện đúng nhịp "Một", "Hai", "Ba" trong lời): xét nghiệm eGFR và UACR; kiểm soát huyết áp và đường huyết; hỏi bác sĩ/dược sĩ trước khi dùng thuốc giảm đau, thực phẩm bổ sung. Dùng `tick-core-01` mỗi mục. |
| c7-3 | 7:43.6 | ẢNH | `02-than-cat-doc` (lần ba): trôi chậm, không nhãn. **Vùng NGHIÊM** (câu "chưa chữa khỏi được"). |
| c7-4 | 7:53.1 | 2D | Thẻ "Chia sẻ cho người thân" cùng biểu tượng chia sẻ; chạm nhẹ `pop-01`. |
| c7-5 | 7:59.0 | 2D | Màn kết: logo "Hiểu Đúng Y Khoa", dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ", phụ đề câu kết "Follow để hiểu rõ hơn về cơ thể mình nhé!". `chime-soft-01` ở cuối (màn kết 2,4 giây). |

Thẻ chữ lớn/biểu đồ: c1-4, c1-5, c1-6, c4-3, c4-5, c4-6 (video dài, nhiều hơn mức 2 của video dọc, nhưng đều là một con số hoặc một sơ đồ). Mọi cảnh 2D có biểu tượng chuyển động nhẹ (nhịp thở, hạt bay) để khung không đứng yên quá 1 giây.

## Nhạc

Toàn bộ **không phải ghi công** (Mixkit và CC0), nên caption chỉ có dòng nguồn y khoa. Bản cục bộ Mixkit: copy `audio-local/` vào `video/public/` của worktree dựng (`docs/video-nhac-sfx.md`). Bài chính: `handel-la-paix` (CC0, 160 giây; đã ghi vào `.nhac-da-chon.txt`).

| Giờ | Bài | Chương / lý do | dB thêm |
|---|---|---|---|
| 0:00 đến 1:44 | `handel-la-paix` (CC0) | Mở đầu, thận là gì: trang nghiêm nhẹ, ấm (ngắn hơn bài 160 giây nên không cần lặp) | 0 |
| 1:44 đến 2:36 | `sci-fi-game` | Nguyên nhân: bí ẩn nhẹ, lạnh | 0 |
| 2:36 đến 3:31 | `pop-06` | Dấu hiệu: ấm, đều | +0,5 |
| 3:31 đến 4:40 | `hazy-after-hours` | Chẩn đoán, số liệu: lặng, ổn định (bài 72 giây, vừa đủ); hạ thêm ở c4-3 | 0 |
| 4:40 đến 5:43 | `digital-clouds` | Hai xét nghiệm đã xong, chuyển sang việc làm được: nhẹ, tích cực (bài 67 giây, vừa đủ) | 0 |
| 5:43 đến 6:42 | `mountains` (cắt từ giây 8 như danh mục) | Sống chung với bệnh: hy vọng, sáng; **hạ 2,5 dB ở c5-10** | 0 |
| 6:42 đến 7:24 | `down-the-river` | Khi nào đi khám/cấp cứu: chậm, suy ngẫm, không giai điệu nổi bật | 0, hạ 2,5 dB ở c6-4 và c6-5 |
| 7:24 đến hết | `just-keep-walking` | Kết sáng, khuyến nghị đi khám | 0 |

Chéo dần 1,5 giây giữa các bài, bài mới vào trước đầu chương 1,2 giây (`VAO_SOM` như V038). Bài chính khác V035 đến V042; `mountains`, `down-the-river`, `just-keep-walking` đã dùng làm bài kết hoặc bài chương ở các video trước (cách xa), không phải bài chính.

## SFX (theo bảng của `docs/video-nhac-sfx.md`)

- Nhãn trên ảnh: xoay vòng `pop-01`, `hard-pop-01`, `window-open-01`; tick giữa `tick-core-01`, `tick-soft-01`.
- c0-1: `swoosh-core-01` khi máy vào; c1-5 và c1-6: `thump-soft-01` một lần cho con số chính (đừng dùng `drum-subtle-01`).
- Thẻ hiện: `light-sweep-01`; thước eGFR và UACR: `tick-soft-01` khi con trỏ qua mốc.
- c7-2: `tick-core-01` mỗi việc; c7-5: `chime-soft-01`.
- **Vùng NGHIÊM, im SFX** (đệm 2 giây trước và sau, như `NHOM_CANH_NGHIEM` của V038): c3-6 (tim và đột quỵ), c5-10 (suy thận nặng, lọc máu, ghép thận), c6-4 đến c6-5 (cấp cứu), c7-3 ("chưa chữa khỏi"). Nhạc hạ 2,5 dB ở c5-10, c6-4 và c6-5.

## Việc cần chốt khi dựng (đợt dựng)

1. Ảnh chưa vẽ (phiên chính vẽ sau khi chủ kênh cho phép). Mốc máy và nhãn trên có thể chỉnh theo bố cục ảnh thật.
2. Nghe lại giọng: các chữ viết tắt (xi kây đi, i gi ép a, du ây xi a, ca đi gô, xê đê xê, Lan xét), các số (788, 12,8%, 8,7, 60, 30, 15, 9 trong 10) và "mg/g". Cảnh nào lệch thì sửa `phat_am` và tạo lại giọng cảnh đó. Chưa nghe thử trong đợt này.
3. Bác sĩ duyệt danh sách dấu hiệu cấp cứu (c6-4) và các điểm trong `NGUON.md`, mục "Cần bác sĩ xác nhận", trước khi dựng bản cuối.
