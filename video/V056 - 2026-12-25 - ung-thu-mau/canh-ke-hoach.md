# V056 Ung thư máu: kế hoạch cảnh (chưa dựng code)

Khổ ngang 1920x1080. Độ dài giọng **ước tính** khoảng 488 giây (08:08): 1.890 chữ, 41 cảnh, 8 chương, tỷ lệ 3,874 chữ/giây lấy từ V054 (1.910 chữ, 493,0 giây, đã gồm khoảng nghỉ). Mốc thật phải đọc từ `public/ung-thu-mau/timeline.json` sau `npm run voice -- V056` (giọng VieNeu Ngọc Linh); dựng thật dùng `makeTimeline`, đừng dán số trong file này vào code.

Quy ước: "ảnh NN" là ảnh AI trong `anh.json` (cảnh `CanhAnh`, mọi ảnh có thẻ "Ảnh minh họa"); "2D" là sơ đồ, nhãn, thẻ chữ, lưới biểu tượng dựng bằng Remotion (`khuon-lai.tsx`, `bieu-tuong.tsx`); điểm nhãn là phân số khung (x/y) hoặc `coords="anh"`. Đánh số kiểu "Bước", không dùng "Bản". **Cả video thuộc vùng nghiêm** (chủ đề ung thư; hai tin buồn là lý do làm video): không nhân vật hoạt hình, không đùa, SFX chỉ loại nhẹ (`tick-soft-01`, `window-open-01`, `thump-soft-01`, `chime-soft-01`, `bell-low-01`), không `pop-01`/`hard-pop-01`. Cảnh đánh dấu **N** là vùng nghiêm nhất (có tế bào bất thường hoặc số liệu sống còn): trong 2 giây trước và sau, không SFX, nhạc hạ nhẹ, hoạt ảnh chậm.

**Không hiện tên hay hình của hai người nổi tiếng ở bất cứ khung nào** (kể cả tên trong thẻ chữ, màn kết, thumbnail video). Thumbnail YouTube: ảnh 01 hoặc 03 và chữ "Ung thư máu là gì?", không chân dung.

## Mở đầu mạnh (ứng viên, chủ kênh duyệt)

`<CanhAnh moDau>` ở c0-1 (0,55 giây khung cận tủy xương, cắt sang khung rộng) kèm `<MoDauManh>` chữ to 1,9 giây đầu (≤ 7 từ): **"Ung thư máu là gì?"** (4 từ). Phương án dự phòng: "Vì sao máu bị bệnh?". Không giật gân, không tên người. Nhãn và chip của cảnh đầu hiện sau 2 giây.

## Danh sách chương cho YouTube (ước tính, sửa theo `timeline.json`)

```
00:00 Mở đầu
00:35 Ung thư máu là gì
01:48 Máu được tạo ra thế nào, và điều gì trục trặc
02:33 Dấu hiệu cần để ý
03:38 Chẩn đoán
04:38 Điều trị ở mức tổng quát
06:36 Nguyên nhân, nguy cơ và những hiểu lầm
07:28 Lời kết
```

## Nhạc nền theo chương

Toàn bộ **CC0 có tệp trong repo**, không có dòng ghi công trong caption. Chưa ai nghe thử nhóm bài này: nghe trên loa điện thoại trước khi chốt. Dùng `MixChuong` (chéo dần 1,5 giây), bài mới vào trước đầu chương 1,2 giây. Chương nói về bệnh nặng chỉ dùng bài ít giai điệu.

| Chương | Từ | Bài | Giấy phép / ghi chú |
|---|---|---|---|
| 0 Mở đầu, 1 Ung thư máu là gì | 00:00 | `budding-of-consciousness` | CC0 (mo-dau, tối giản mong manh); chạy liền hai chương |
| 2 Máu được tạo ra thế nào | 01:48 | `vaporware` | CC0 (giải thích, piano và pad nhẹ) |
| 3 Dấu hiệu cần để ý | 02:33 | `november-snow` | CC0 (lặng, downtempo); `dips` hạ ở c3-6 (thẻ cấp cứu) |
| 4 Chẩn đoán | 03:38 | `contemplation` | CC0 (rất lặng, không giai điệu) |
| 5 Điều trị | 04:38 | `deep-blue-ambient-piano` | CC0; hạ thêm -2,5 dB ở c5-5 đến c5-9 |
| 6 Nguyên nhân, nguy cơ | 06:36 | `another-august` | CC0 |
| 7 Lời kết | 07:28 | `a-new-town` (62 giây, đúng cho bài kết) | CC0 (thanh bình, hạc cầm) |

Kiểm tra trước khi chốt: bài chính của V055 (video đăng liền trước) phải khác `budding-of-consciousness`; mỗi bài CC0 cần có ít nhất 3 video khác xen giữa hai lần dùng làm bài chính.

## Cảnh theo mốc giây (ước tính)

### Chương 0: Mở đầu (00:00)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c0-1 **N** | 0,0–9,6 | Ảnh 01 (tủy xương mặt cắt), `moDau` | Cận 0,55 giây rồi lùi ra; `MoDauManh` "Ung thư máu là gì?". Sau giây 2: máy đẩy rất chậm, nhạc vào nhỏ. Lời chia buồn: chỉ hình, không chữ. | - (im) |
| c0-2 | 9,6–25,3 | Ảnh 01 giữ, đẩy vào mô tủy | Bốn thẻ chữ hiện theo bốn câu hỏi: "Là gì?", "Dấu hiệu?", "Khám thế nào?", "Điều trị?" (`LuoiThe`, 4 ô nét mảnh). Cuối cảnh dòng nhỏ mờ: "Video không bàn về trường hợp của riêng ai". | tick-soft-01 mỗi thẻ (đổi window-open-01 cho thẻ cuối) |
| c0-3 | 25,3–35,9 | Ảnh 08 (người trẻ mệt, từ phía sau), tối dần | Một thẻ chữ nhỏ: "Dấu hiệu rất giống bệnh thường gặp". Máy trôi chậm, glow ấm mờ. Không SFX. | - (im) |

### Chương 1: Ung thư máu là gì (00:35)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c1-1 | 35,9–45,9 | Ảnh 03 (máu bình thường) mờ làm nền (`dim`, `blur`) | Tiêu đề thẻ "Ung thư máu = cách gọi chung". Ba thẻ lớn hiện lần lượt theo lời: "Bệnh bạch cầu", "U lympho", "Đa u tủy" (`LuoiThe` 3 ô). | window-open-01 (thẻ tiêu đề), tick-soft-01 ba thẻ |
| c1-2 | 45,9–60,9 | Giữ nền ảnh 03 | Mỗi thẻ hiện thêm dòng nhỏ: "Máu và tủy xương", "Hạch bạch huyết", "Tế bào trong tủy xương". Khi nói "tập trung vào bệnh bạch cầu", thẻ 1 sáng, hai thẻ kia mờ 40%. | tick-soft-01 |
| c1-3 | 60,9–71,5 | Sơ đồ 2D hai trục | Trục ngang: "Cấp tính (nhanh)" và "Mạn tính (chậm hơn)"; trục dọc: "Dòng tủy" và "Dòng lympho"; mỗi trục hiện theo lời. | window-open-01, tick-soft-01 |
| c1-4 | 71,5–79,8 | Lưới 2x2 trên sơ đồ trên | Bốn ô điền lần lượt khi đọc: "AML: cấp, dòng tủy", "ALL: cấp, dòng lympho", "CML: mạn, dòng tủy", "CLL: mạn, dòng lympho" (chữ viết tắt lớn, tên đầy đủ nhỏ). | tick-soft-01 mỗi ô (4 lần, nhẹ) |
| c1-5 | 79,8–91,6 | Ảnh 03, đẩy chậm | Hai thẻ số: "Trẻ em: ALL hay gặp nhất" và "Tuổi trung vị khi chẩn đoán: khoảng 68". Nguồn trên hình: "Hội Ung thư Hoa Kỳ; NCI SEER (2019–2023)". | thump-soft-01 một lần cho số 68 |
| c1-6 **N** | 91,6–108,4 | Sơ đồ 2D: thẻ số lớn nét mảnh | Hai thẻ nối tiếp. Thẻ 1: "Thế giới 2022: hơn 480.000 ca bệnh bạch cầu mới" (nguồn "GLOBOCAN 2022, IARC/WHO"). Thẻ 2: "Việt Nam: hơn 10.000 ca ung thư huyết học mới mỗi năm" kèm dòng nhỏ "gồm bạch cầu, u lympho, đa u tủy; theo báo cáo dẫn GLOBOCAN 2022". **Thẻ 2 làm riêng thành lớp có thể tắt** nếu bác sĩ không xác nhận số. Thẻ tắt hẳn trước khi phụ đề cảnh sau hiện. | thump-soft-01 một lần (thẻ 1); thẻ 2 im |

### Chương 2: Máu được tạo ra thế nào, và điều gì trục trặc (01:48)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c2-1 | 108,4–117,4 | Ảnh 01 → ảnh 02 (xương chậu có tủy đỏ) | Chéo dần 1,5 giây ở "ở trung tâm của nhiều xương". Nhãn gạch nối: "Tủy xương" (ảnh 01, điểm ~0,5/0,5), "Xương chậu" (ảnh 02). Ba chip biểu tượng hiện theo lời: hồng cầu (mang oxy), bạch cầu (chống nhiễm trùng), tiểu cầu (đông máu). | window-open-01, tick-soft-01 ba chip |
| c2-2 **N** | 117,4–128,5 | Ảnh 03 → ảnh 04 (tế bào non chen lấn, vẽ từ ảnh 03) | Chéo dần 2 giây giữ nguyên khung và màu, bắt đầu khi nói "bị biến đổi". Glow đỏ dịu quanh cụm tế bào non (điểm ~0,5/0,5). Nhãn: "Tế bào non bất thường". | - (im) |
| c2-3 **N** | 128,5–134,0 | Ảnh 04 giữ | Đẩy rất chậm. Mũi tên chảy (`flows`) từ cụm tế bào sang phải, nhãn nhỏ "Có thể tràn vào máu". | - (im) |
| c2-4 | 134,0–145,3 | Ảnh 04 làm nền mờ + ba cột 2D | Ba cột hiện lần lượt: "Thiếu hồng cầu → mệt, xanh xao", "Thiếu bạch cầu khoẻ → dễ nhiễm trùng", "Thiếu tiểu cầu → bầm tím, chảy máu". Nguồn: "Hội Ung thư Hoa Kỳ". | tick-soft-01 ba lần |
| c2-5 | 145,3–153,6 | Ảnh 03 sáng nhẹ lại | Thẻ chữ: "Thể mạn tính: có thể chưa có triệu chứng; phát hiện tình cờ khi xét nghiệm máu". | - |

### Chương 3: Dấu hiệu cần để ý (02:33)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c3-1 | 153,6–163,7 | Ảnh 08 (người trẻ mệt) + lưới 2D | Chương mở bằng ruy băng chương. Thẻ nhóm "Thiếu hồng cầu" với năm biểu tượng nét mảnh theo lời: mệt, yếu người, da xanh, hoa mắt, khó thở. | tick-soft-01 mỗi biểu tượng |
| c3-2 | 163,7–174,8 | Ảnh 06 (bầm tím) rồi ảnh 07 (gợi chảy máu chân răng) | Thẻ nhóm "Thiếu bạch cầu khoẻ": sốt, nhiễm trùng lâu khỏi (hai biểu tượng). Chéo sang ảnh 06 khi nói "bầm tím", nhãn "Bầm tím không rõ vì sao"; ảnh 07 khi nói "chảy máu chân răng", nhãn "Chảy máu cam, chân răng". Ảnh 07 chỉ gợi, không máu. | tick-soft-01 |
| c3-3 | 174,8–183,0 | Lưới 2D 5 biểu tượng | Đau xương/khớp, bụng đầy tức, hạch to, mồ hôi đêm, sụt cân (không nêu số cân). Nền ảnh 02 mờ. | tick-soft-01 (năm lần, rất nhẹ) |
| c3-4 | 183,0–194,9 | Ảnh 10 (bàn khám) mờ + biểu tượng mờ dần | Các biểu tượng của hai cảnh trước mờ đi; thẻ chữ giữa: "Không dấu hiệu nào là riêng của bệnh bạch cầu". Hai nhãn nhỏ kề thẻ: "Thiếu sắt", "Nhiễm virus" (ví dụ, nguồn: minh hoạ). Câu "phần lớn không bị ung thư máu": thẻ lớn thứ hai "Phần lớn người có các dấu hiệu này không bị ung thư máu". | window-open-01 |
| c3-5 | 194,9–210,6 | Ảnh 10 | Danh sách tick "Khi nào đi khám": "Kéo dài", "Không đỡ dù đã nghỉ", "Nhiều dấu hiệu cùng lúc". Sau đó mũi tên ba nấc: "Bác sĩ gia đình" → "Xét nghiệm" → "Chuyên khoa huyết học". | tick-core-01 mỗi dòng; chime-soft-01 cuối |
| c3-6 | 210,6–218,6 | Thẻ chữ số cấp cứu, 2D | Viền đỏ dịu, năm dòng: "Sốt cao, rét run", "Khó thở", "Chảy máu không cầm", "Đau đầu dữ dội", "Lú lẫn, nói ngọng, yếu một bên người". Dòng cuối: "Đi cấp cứu ngay". Không phụ đề đè lên thẻ. Nguồn: "Sức khoẻ & Đời sống; Hội Ung thư Hoa Kỳ". | bell-low-01 một tiếng khi thẻ hiện |

### Chương 4: Chẩn đoán (03:38)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c4-1 | 218,6–231,5 | Ảnh 09 (ống máu) → ảnh 05 (kính hiển vi, phết máu) | Ảnh 09 đẩy chậm; nhãn "Công thức máu". Chéo sang ảnh 05 khi nói "soi phết máu", nhãn "Phết máu ngoại vi". | glass-metal-01 lúc chéo ảnh |
| c4-2 | 231,5–243,4 | Ảnh 09 + sơ đồ 2D hai bước | "Bước 1: Công thức máu", "Bước 2: Xét nghiệm chuyên sâu"; giữa hai bước nhãn "Riêng bước 1 chưa đủ để kết luận". Nguồn: "Dân trí (ThS.BS Nguyễn Duy Anh)". | tick-core-01 mỗi bước |
| c4-3 | 243,4–255,3 | Ảnh 11 (khay chọc hút) → ảnh 02 (xương chậu) | Ảnh 11 đẩy nhẹ, nhãn "Chọc hút và sinh thiết tủy xương". Chéo sang ảnh 02, glow dịu ở vùng sau xương chậu, nhãn "Thường lấy ở phía sau xương chậu". Không hình người đang bị chọc. | window-open-01 |
| c4-4 | 255,3–267,4 | Ảnh 12 (xét nghiệm di truyền) | Hai thẻ hiện: "Dấu ấn miễn dịch" và "Xét nghiệm di truyền", hai mũi tên hội tụ vào "Biết chính xác loại bệnh" rồi "Chọn hướng điều trị". Nguồn: "Hội Ung thư Hoa Kỳ". | tick-soft-01 |
| c4-5 | 267,4–278,3 | Ảnh 10 | Thẻ chữ: "Chưa có xét nghiệm tầm soát cho người khoẻ mạnh (bạch cầu cấp)"; dòng dưới: "Cách tốt nhất: đi khám khi dấu hiệu kéo dài". Nguồn: "Hội Ung thư Hoa Kỳ". | - |

### Chương 5: Điều trị ở mức tổng quát (04:38)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c5-1 | 278,3–289,4 | Ảnh 14 (phòng hóa trị) | Đẩy chậm, tông ấm, trấn an. Thẻ nhỏ: "Chỉ là bức tranh chung. Không thay lời bác sĩ." | window-open-01 (rất nhẹ) |
| c5-2 | 289,4–296,3 | Ảnh 14 | Nhãn "Hóa trị"; hai biểu tượng nhỏ: giọt truyền máu và kháng sinh ("Truyền máu, kháng sinh hỗ trợ"). | tick-soft-01 |
| c5-3 | 296,3–310,8 | Ảnh 13 (viên thuốc trong lòng bàn tay) + sơ đồ 2D | Sơ đồ thanh ngang: "Protein bất thường" (ổ khoá méo) bị "Thuốc nhắm trúng đích" (chìa) chặn lại; nhãn "CML". Dòng "Thuốc dạng uống mỗi ngày". Nguồn: "Hội Ung thư Hoa Kỳ". | tick-core-01 khi chặn |
| c5-4 | 310,8–317,0 | Sơ đồ 2D | Biểu tượng đồng hồ/lịch: "CLL giai đoạn sớm, chưa triệu chứng: theo dõi định kỳ". Nguồn: "NCI". | - |
| c5-5 **N** | 317,0–336,6 | Ảnh 15 (tế bào T) + ba bước 2D | Ba bước trên đáy ảnh: "Bước 1: Lấy tế bào T từ máu người bệnh", "Bước 2: Biến đổi trong phòng thí nghiệm", "Bước 3: Truyền trở lại". Nhãn gạch nối "Tế bào T", "Tế bào bệnh" (ảnh 15). Thẻ cuối: "Chỉ cho một số người; có thể có tác dụng phụ nghiêm trọng". Nhạc hạ -2,5 dB. | - (im) |
| c5-6 **N** | 336,6–353,6 | Ảnh 16 (túi tế bào gốc) | Ba bước nhỏ phía dưới: "Điều trị liều rất cao" → "Truyền tế bào gốc khoẻ của người hiến" → "Dựng lại tủy xương". Cuối cảnh thẻ: "Điều trị nặng, có biến chứng nghiêm trọng". | - (im) |
| c5-7 | 353,6–360,9 | Ảnh 17 (bàn tay đan nhau) | Chéo ấm từ ảnh 16 sang 17. Thẻ chữ ấm: "Điều trị hỗ trợ và chăm sóc giảm nhẹ: bớt khó chịu, bớt lo lắng, hỗ trợ cả gia đình". Hạt bụi trôi, máy gần như tĩnh. | - |
| c5-8 **N** | 360,9–375,8 | Sơ đồ 2D nền tối (không ảnh) | Thẻ số lớn một: "khoảng 69% còn sống sau 5 năm" với dòng "mọi loại bệnh bạch cầu, mọi lứa tuổi, 2016–2022"; nguồn "NCI SEER". Chữ hiện chậm, không nảy. Thẻ tắt hẳn trước khi cảnh sau hiện. | thump-soft-01 một lần |
| c5-9 **N** | 375,8–396,0 | Sơ đồ 2D hai thẻ, rồi ảnh 17 sáng dần | Hai thẻ nhỏ: "ALL ở trẻ em: khoảng 90%" và "AML ở trẻ em: 65–70%"; dòng "Số trung bình, không dự đoán cho riêng ai"; nguồn "Hội Ung thư Hoa Kỳ". Tới "y học đã tiến bộ": thẻ tắt, ảnh 17 sáng ấm dần (trấn an trước chương sau). | - (im); swell-heaven-01 nhẹ ở cuối cảnh |

### Chương 6: Nguyên nhân, nguy cơ và những hiểu lầm (06:36)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c6-1 | 396,0–403,7 | Ảnh 01 mờ nền | Thẻ chữ: "Đa số người bệnh: chưa rõ nguyên nhân". Nguồn: "Hội Ung thư Hoa Kỳ". | - |
| c6-2 | 403,7–421,0 | Lưới 2D 6 biểu tượng | Thuốc lá, benzen (can hoá chất), bức xạ, hóa/xạ trị trước đó, di truyền, bệnh máu mạn; mỗi ô một nhãn ngắn. Cuối cảnh dải chữ: "Có yếu tố nguy cơ ≠ chắc chắn bị bệnh". | tick-soft-01 sáu lần |
| c6-3 | 421,0–435,7 | Ảnh 17 mờ nền + hai thẻ lớn 2D | Thẻ 1: "Không lây" (biểu tượng hai người dùng chung mâm cơm, dấu tick). Thẻ 2: "Người bệnh không có lỗi". Giọng điệu ấm, không phán xét. | window-open-01, tick-core-01 |
| c6-4 | 435,7–448,1 | Danh sách tick 2D | Ba việc: "Không hút thuốc lá", "Tránh hóa chất độc hại (benzen) ở nơi làm việc", "Đi khám sớm khi dấu hiệu kéo dài". Nguồn: "Hội Ung thư Hoa Kỳ". | tick-core-01 mỗi dòng; chime-soft-01 cuối |

### Chương 7: Lời kết (07:28)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c7-1 | 448,1–459,7 | Ảnh 18 (bình minh ở công viên) | Chéo từ ảnh 17 sang 18, sáng ấm. Chip: "Ung thư máu = tên gọi chung; bệnh bạch cầu là một nhóm". | harp-sweep-01 (chuyển chương) |
| c7-2 | 459,7–472,4 | Ảnh 17 + danh sách tick 2D | Ba dòng: "Công thức máu: bước đầu", "Chẩn đoán chắc chắn: bác sĩ huyết học", "Điều trị nhiều hướng, kèm chăm sóc hỗ trợ". Câu "không đơn độc": chỉ hình. | tick-core-01 mỗi dòng |
| c7-3 | 472,4–488,1 | Ảnh 10 mờ → màn kết `ManKetRuou` | Câu "Follow để hiểu rõ hơn về cơ thể mình nhé!" hiện đúng lúc đọc; dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ". Tên page "Hiểu Đúng Y Khoa", không tên bác sĩ, **không tên người nổi tiếng**. Ghi nhãn "Ảnh minh họa" ở mọi ảnh AI. | chime-soft-01 + swell-heaven-01 (sting kết) |

## Ảnh AI theo đoạn lời

| Ảnh | Dùng ở cảnh | Ghi chú |
|---|---|---|
| 01-tuy-xuong-mat-cat.png | c0-1, c0-2, c2-1, c6-1 | ảnh mở đầu và ảnh thumbnail; khó: mặt cắt xương đùi |
| 02-xuong-chau-tuy.png | c2-1, c3-3 (nền), c4-3 | khó: đúng xương chậu, không mặt |
| 03-mau-binh-thuong.png | c1-1 đến c1-5 (nền), c2-2, c2-5 | ảnh gốc của ảnh 04 |
| 04-mau-te-bao-non-chen-lan.png | c2-2, c2-3, c2-4 | vẽ từ ảnh 03; khó |
| 05-phet-mau-kinh-hien-vi.png | c4-1 | không chữ trên lam kính |
| 06-bam-tim-canh-tay.png | c3-2 | chỉ cánh tay, không mặt, không máu |
| 07-chay-mau-chan-rang.png | c3-2 | chỉ gợi (bàn chải, khăn giấy), không máu |
| 08-nguoi-tre-met-moi.png | c0-3, c3-1 | từ phía sau, khung Việt Nam |
| 09-ong-mau-xet-nghiem.png | c4-1, c4-2 | ống máu không nhãn |
| 10-ban-kham-huyet-hoc.png | c3-4, c3-5, c4-2, c4-5, c7-3 | không người, không chữ |
| 11-chon-hut-tuy-xuong.png | c4-3 | khay dụng cụ, không bệnh nhân |
| 12-xet-nghiem-di-truyen.png | c4-4 | không màn hình có chữ |
| 13-thuoc-uong-hang-ngay.png | c5-3 | chỉ bàn tay, không bao bì |
| 14-phong-hoa-tri.png | c5-1, c5-2 | không người bệnh |
| 15-te-bao-t-car-t.png | c5-5 | khó: tế bào T gắn vào tế bào bệnh |
| 16-ghep-te-bao-goc.png | c5-6 | túi không nhãn |
| 17-gia-dinh-dong-hanh.png | c5-7, c5-9, c6-3, c7-1, c7-2 | chỉ bàn tay; **quá 2 cảnh liền ở c5-7 và c5-9**: xen bằng thẻ 2D ở c5-8 (đã có), cắt cận vùng khác ở c7-2 |
| 18-binh-minh-hy-vong.png | c7-1 | từ phía sau, xa |

Ước tính chi phí ảnh: 17 ảnh tạo mới × 0,0174 + 1 ảnh sửa × 0,0236 ≈ 0,32 USD (batch, chất lượng medium, 1536x1024; đơn giá lấy từ `chi-phi.json` của V054), trần 2 USD. Vẽ thử trực tiếp 3 ảnh rủi ro trước: 01, 04, 15 (`npm run anh -- V056 --live --limit 3`, giá đủ ≈ 0,1 USD), rồi gửi batch. Sau khi có ảnh: `scripts/tao-do-sau.py` để tạo `.sau.png` (parallax).
