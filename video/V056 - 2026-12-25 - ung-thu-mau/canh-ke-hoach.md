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

## Nhịp cảnh bản 2

Lý do: bản đầu mỗi cảnh lời đọc chỉ có một ảnh nên hình đứng lâu và ít hình. Bản 2 cắt mỗi cảnh thành nhiều **ca** (shot) ngắn, mỗi câu hoặc mỗi ý trong câu dài có một ảnh riêng khớp nội dung, đổi bằng cắt thẳng kèm chớp sáng ấm 0,2 giây. Lời đọc, mốc thời gian, nhạc và SFX giữ nguyên.

Quy tắc dàn trang:
- Thẻ chữ nằm ở MỘT bên khung (760 px), ảnh rõ chiếm bên kia; chỉ phía thẻ được phủ tối dần. Cột "Bên thẻ" là bên đặt thẻ (trái/phải) hoặc "-" nếu ảnh toàn khung.
- Thẻ đứng trong lớp riêng nên giữ nguyên khi ảnh phía sau đổi; ảnh đổi sau mỗi 1–5 giây.
- Cảnh nghiêm (c5-5, c5-6, c5-8, c5-9): biên độ máy một nửa, không SFX, nhịp ca dài hơn.
- Một ảnh dùng tối đa khoảng 6% thời lượng video; ảnh mới 19–84 (66 ảnh, một batch), ảnh cũ  1–18 dùng lại.
- Mã nguồn ca: canh-lai/nhip.tsx (Chuoi), mỗi cảnh ở canh-lai/canh-0-1.tsx, canh-2-4.tsx, canh-5-7.tsx; tên ảnh mới ở canh-lai/anh-moi.ts.

Thẻ theo từng cảnh (nội dung chữ giữ nguyên bản đầu):
- **c0-1**: (không thẻ, chỉ ảnh)
- **c0-2**: Ung thư máu là gì? · Dấu hiệu nào cần để ý? · Khám thế nào để biết chắc? · Điều trị ra sao? · Giải thích bằng ngôn ngữ dễ hiểu · Dựa trên các nguồn y khoa uy tín · Video không bàn về trường hợp của riêng ai
- **c0-3**: Dấu hiệu rất giống bệnh thường gặp · Phần lớn người có dấu hiệu không bị ung thư máu
- **c1-1**: Ung thư máu = cách gọi chung · Bệnh bạch cầu · U lympho · Đa u tủy
- **c1-3**: Hội Ung thư Hoa Kỳ
- **c1-5**: Ở trẻ em: ALL là loại hay gặp nhất · khoảng 68 · NCI SEER (2019–2023)
- **c1-6**: hơn 480.000 · gần 8.000 · GLOBOCAN, IARC/WHO (Global Cancer Observatory)
- **c2-1**: Hồng cầu: mang oxy · Bạch cầu: chống nhiễm trùng · Tiểu cầu: giúp máu đông
- **c2-2**: (không thẻ, chỉ ảnh)
- **c2-3**: (không thẻ, chỉ ảnh)
- **c2-4**: Thiếu hồng cầu · Thiếu bạch cầu khoẻ · Thiếu tiểu cầu · Hội Ung thư Hoa Kỳ
- **c2-5**: Thể mạn tính: tiến triển chậm, nhiều người chưa có triệu chứng · Có thể phát hiện tình cờ khi xét nghiệm máu vì lý do khác
- **c3-1**: Do thiếu hồng cầu · Mệt mỏi · Yếu người · Da xanh xao · Hoa mắt · Khó thở
- **c3-2**: Thiếu bạch cầu khoẻ · Hay sốt · Nhiễm trùng lâu khỏi, tái đi tái lại · Thiếu tiểu cầu: dễ bầm tím · Chảy máu cam hoặc chân răng, nhiều hoặc lặp lại
- **c3-3**: Đau xương hoặc khớp · Bụng đầy tức · Hạch to ở cổ, nách, bẹn · Đổ mồ hôi ban đêm · Sụt cân không rõ lý do
- **c3-4**: Không dấu hiệu nào là riêng của bệnh bạch cầu · Thiếu sắt · Nhiễm virus · Phần lớn người có các dấu hiệu này không bị ung thư máu
- **c3-5**: Khi nào nên đi khám · Dấu hiệu kéo dài · Không đỡ dù đã nghỉ ngơi · Nhiều dấu hiệu cùng lúc · Bác sĩ gia đình · Xét nghiệm · Chuyên khoa huyết học
- **c3-6**: Đi cấp cứu ngay nếu có · Sốt cao kèm rét run · Khó thở · Chảy máu không cầm được · Đau đầu dữ dội · Lú lẫn, nói ngọng, yếu một bên người · Hội Ung thư Hoa Kỳ; Sức khoẻ & Đời sống
- **c4-1**: Xem hình dạng tế bào, có tế bào non bất thường không
- **c4-2**: Bước 1: Công thức máu · Riêng công thức máu chưa đủ để kết luận · Bước 2: Xét nghiệm chuyên sâu · Dân trí (ThS.BS Nguyễn Duy Anh)
- **c4-3**: Bạch cầu cấp: thường cần xem mẫu tủy mới chẩn đoán
- **c4-4**: Dấu ấn miễn dịch · Xét nghiệm di truyền · Biết chính xác loại bệnh · Chọn hướng điều trị phù hợp · Hội Ung thư Hoa Kỳ
- **c4-5**: Chưa có xét nghiệm tầm soát cho người khoẻ mạnh (bạch cầu cấp) · Cách tốt nhất: đi khám khi dấu hiệu kéo dài · Hội Ung thư Hoa Kỳ
- **c5-1**: Chỉ là bức tranh chung. Không thay lời bác sĩ. · Quyết định do bác sĩ và người bệnh cùng bàn
- **c5-2**: Truyền máu · Kháng sinh hỗ trợ
- **c5-3**: CML: thuốc nhắm trúng đích · Có một protein bất thường làm tế bào phát triển mất kiểm soát · Thuốc uống mỗi ngày chặn đúng protein đó · Đa số người bệnh đáp ứng, thường kéo dài nhiều năm · Hội Ung thư Hoa Kỳ
- **c5-4**: CLL giai đoạn sớm, chưa có triệu chứng · Nhiều người chỉ cần theo dõi định kỳ · Khám định kỳ · Xét nghiệm máu · Điều trị khi cần · Viện Ung thư Quốc gia Hoa Kỳ (NCI)
- **c5-5**: Bước 1: Lấy tế bào T từ máu người bệnh · Bước 2: Biến đổi trong phòng thí nghiệm · Bước 3: Truyền trở lại · Chỉ cho một số người; có thể có tác dụng phụ nghiêm trọng
- **c5-6**: Ghép tế bào gốc (ghép tủy) · Điều trị liều rất cao · Truyền tế bào gốc khoẻ của người hiến · Dựng lại tủy xương · Điều trị nặng, có biến chứng nghiêm trọng
- **c5-7**: Điều trị hỗ trợ và chăm sóc giảm nhẹ · Bớt khó chịu, bớt lo lắng, hỗ trợ cả gia đình
- **c5-8**: Sống sau 5 năm: con số chung · khoảng 69% · NCI SEER
- **c5-9**: Ở trẻ em, kết quả khác hơn · khoảng 90% · 65–70% · Số trung bình của nhóm trẻ điều trị cách đây ít nhất 5 năm, không dự đoán cho riêng ai · Hội Ung thư Hoa Kỳ · Y học đã tiến bộ, người bệnh có nhiều lựa chọn hơn
- **c6-1**: Đa số người bệnh: chưa rõ nguyên nhân · Hội Ung thư Hoa Kỳ
- **c6-2**: Những yếu tố có thể làm tăng nguy cơ · Hút thuốc lá · Bức xạ liều cao · Một số hội chứng di truyền · Benzen (hóa chất) · Từng hóa trị hoặc xạ trị · Bệnh máu mạn tính · Có yếu tố nguy cơ không có nghĩa là chắc chắn bị bệnh
- **c6-3**: Ung thư máu không lây · Người bệnh không có lỗi
- **c6-4**: Chưa có cách phòng ngừa được chứng minh cho phần lớn các loại · Việc chủ động nhất · Không hút thuốc lá · Tránh hóa chất độc hại như benzen ở nơi làm việc · Đi khám sớm khi dấu hiệu kéo dài · Hội Ung thư Hoa Kỳ
- **c7-1**: Ung thư máu là tên gọi chung; bệnh bạch cầu là một nhóm · Đừng tự chẩn đoán, cũng đừng bỏ qua khi dấu hiệu kéo dài
- **c7-2**: Điều cần nhớ · Công thức máu: bước đầu · Chẩn đoán chắc chắn: bác sĩ huyết học · Điều trị nhiều hướng, kèm chăm sóc hỗ trợ
- **c7-3**: Một buổi khám cho câu trả lời chắc chắn hơn mọi nỗi lo · Chia sẻ video này cho người thân đang băn khoăn
Bảng ca (giờ theo lời đọc, giây):

| Cảnh | Thời gian | Dài (s) | Lời đọc / ý | Ảnh | Bên thẻ |
|---|---|---|---|---|---|
| c0-1 | 0.0–3.7 | 3.7 | Những tin buồn gần đây về người trẻ qua | 01-tuy-xuong-mat-cat | - |
| c0-1 | 3.7–6.6 | 2.9 | người giật mình và muốn hiểu rõ hơn về | 19-tin-tuc | - |
| c0-1 | 6.6–8.7 | 2.2 | Xin gửi lời chia buồn đến các gia đình. | 20-ne-trang | - |
| c0-2 | 8.7–10.2 | 1.4 | Ung thư máu là gì? | 03-mau-binh-thuong | trái |
| c0-2 | 10.2–11.7 | 1.6 | Dấu hiệu nào cần để ý? | 08-nguoi-tre-met-moi | trái |
| c0-2 | 11.7–13.2 | 1.5 | Khám thế nào để biết chắc? | 09-ong-mau-xet-nghiem | trái |
| c0-2 | 13.2–14.5 | 1.3 | Điều trị ra sao? | 14-phong-hoa-tri | trái |
| c0-2 | 14.5–16.6 | 2.1 | Video trả lời bằng ngôn ngữ dễ hiểu, | 10-ban-kham-huyet-hoc | phải |
| c0-2 | 16.6–18.5 | 1.9 | dựa trên các nguồn y khoa uy tín. | 33-ban-ho-so | phải |
| c0-2 | 18.5–20.8 | 2.3 | Video không bàn về trường hợp của riêng ai, | 21-cua-rieng-tu | phải |
| c0-2 | 20.8–24.0 | 3.2 | vì thông tin về bệnh của mỗi người thuộc | 17-gia-dinh-dong-hanh | phải |
| c0-3 | 24.0–28.8 | 4.7 | Và một điều quan trọng: các dấu hiệu của | 08-nguoi-tre-met-moi | trái |
| c0-3 | 28.8–31.9 | 3.1 | phần lớn người có những dấu hiệu đó không | 22-pho-dong | trái |
| c0-3 | 31.9–34.6 | 2.8 | Mục tiêu là hiểu đúng, không phải để lo | 18-binh-minh-hy-vong | - |
| c1-1 | 34.6–37.5 | 2.8 | Ung thư máu là cách gọi quen thuộc trong | 03-mau-binh-thuong | phải |
| c1-1 | 37.5–39.5 | 2.0 | chứ không phải tên của một bệnh duy nhất. | 23-balam-kinh | phải |
| c1-1 | 39.5–44.2 | 4.7 | Người ta thường dùng tên này cho ba nhóm | 01-tuy-xuong-mat-cat | phải |
| c1-1 | 44.2–48.6 | 4.4 | Bệnh bạch cầu, tiếng Anh là leukemia, bắt nguồn | 03-mau-binh-thuong | phải |
| c1-1 | 48.6–51.3 | 2.7 | U lympho bắt đầu chủ yếu ở hạch bạch | 24-hach-bach-huyet | phải |
| c1-1 | 51.3–54.8 | 3.5 | Đa u tủy là ung thư của một loại | 02-xuong-chau-tuy | phải |
| c1-1 | 54.8–58.4 | 3.5 | Mỗi nhóm có diễn tiến và cách điều trị | 10-ban-kham-huyet-hoc | phải |
| c1-1 | 58.4–60.0 | 1.7 | tập trung vào bệnh bạch cầu. | 05-phet-mau-kinh-hien-vi | phải |
| c1-3 | 60.0–65.0 | 5.0 | Bệnh bạch cầu được chia theo tốc độ: thể | 04-mau-te-bao-non-chen-lan | phải |
| c1-3 | 65.0–67.3 | 2.2 | còn thể mạn tính tiến triển chậm hơn. | 25-man-tinh-rai-rac | phải |
| c1-3 | 67.3–68.8 | 1.6 | Và chia theo loại tế bào bị bệnh, | 05-phet-mau-kinh-hien-vi | phải |
| c1-3 | 68.8–70.8 | 2.0 | thuộc dòng tủy hoặc dòng lympho. | 26-hai-dong-te-bao | phải |
| c1-3 | 70.8–72.8 | 2.0 | Ghép lại, ta có bốn loại chính: | 09-ong-mau-xet-nghiem | phải |
| c1-3 | 72.8–75.1 | 2.3 | bạch cầu cấp dòng tủy, AML. | 27-aml | phải |
| c1-3 | 75.1–77.4 | 2.4 | Bạch cầu cấp dòng lympho, ALL. | 28-all | phải |
| c1-3 | 77.4–79.8 | 2.4 | Bạch cầu mạn dòng tủy, CML. Và | 29-cml | phải |
| c1-3 | 79.8–82.0 | 2.2 | bạch cầu mạn dòng lympho, CLL. | 30-cll | phải |
| c1-5 | 82.0–83.8 | 1.8 | Bệnh gặp ở mọi lứa tuổi. | 31-gia-dinh-ba-the | trái |
| c1-5 | 83.8–86.7 | 2.9 | Ở trẻ em, ALL là loại hay gặp nhất. | 32-tre-cam-but | trái |
| c1-5 | 86.7–88.1 | 1.4 | Tính chung mọi lứa tuổi, | 22-pho-dong | trái |
| c1-5 | 88.1–91.7 | 3.5 | theo dữ liệu giám sát ung thư của Viện | 33-ban-ho-so | trái |
| c1-5 | 91.7–94.3 | 2.6 | tuổi trung bình khi chẩn đoán là khoảng sáu | 17-gia-dinh-dong-hanh | trái |
| c1-6 | 94.3–99.3 | 5.1 | Theo ước tính GLOBOCAN năm 2022 của Cơ quan | 34-qua-dia-cau | phải |
| c1-6 | 99.3–103.1 | 3.8 | thế giới có hơn bốn trăm tám mươi nghìn | 35-thanh-pho-dem | phải |
| c1-6 | 103.1–107.8 | 4.7 | Ở Việt Nam, theo bản ước tính mới hơn | 36-sai-gon-hoang-hon | phải |
| c1-6 | 107.8–110.2 | 2.4 | gần tám nghìn ca ung thư huyết học mới, | 51-phong-cho-dong-ho | phải |
| c1-6 | 110.2–113.2 | 3.0 | gồm cả bệnh bạch cầu, u lympho và đa | 24-hach-bach-huyet | phải |
| c2-1 | 113.2–115.1 | 1.9 | Máu được tạo ra ở tủy xương, | 01-tuy-xuong-mat-cat | - |
| c2-1 | 115.1–118.4 | 3.2 | một mô mềm ở trung tâm của nhiều xương. | 02-xuong-chau-tuy | - |
| c2-1 | 118.4–119.7 | 1.3 | hồng cầu mang oxy, | 37-hong-cau | phải |
| c2-1 | 119.7–121.3 | 1.6 | bạch cầu chống nhiễm trùng, và | 38-bach-cau-nuot-vk | phải |
| c2-1 | 121.3–122.7 | 1.4 | tiểu cầu giúp máu đông. | 39-tieu-cau-bit-vet | phải |
| c2-2 | 122.7–128.0 | 5.3 | Ở bệnh bạch cầu, một tế bào máu non | 40-te-bao-non-bien-doi | - |
| c2-2 | 128.0–130.7 | 2.7 | Những tế bào bất thường này không trưởng thành | 04-mau-te-bao-non-chen-lan | - |
| c2-2 | 130.7–133.0 | 2.4 | nên không làm được việc của bạch cầu bình | 41-khoe-va-bat-thuong | - |
| c2-3 | 133.0–134.9 | 1.8 | Chúng tích tụ, chen lấn, | 42-tuy-chat-day | - |
| c2-3 | 134.9–137.4 | 2.5 | khiến tủy xương khó làm ra đủ tế bào | 01-tuy-xuong-mat-cat | - |
| c2-3 | 137.4–138.8 | 1.5 | và có thể tràn vào máu. | 04-mau-te-bao-non-chen-lan | - |
| c2-4 | 138.8–140.9 | 2.1 | Hậu quả là ba thứ cùng thiếu. | 03-mau-binh-thuong | phải |
| c2-4 | 140.9–143.0 | 2.0 | Thiếu hồng cầu gây mệt và xanh xao. | 43-tay-xanh-xao | phải |
| c2-4 | 143.0–145.2 | 2.2 | Thiếu bạch cầu khoẻ làm dễ nhiễm trùng. | 44-nguoi-nam-sot | phải |
| c2-4 | 145.2–147.4 | 2.3 | Thiếu tiểu cầu gây bầm tím và chảy máu. | 06-bam-tim-canh-tay | phải |
| c2-4 | 147.4–150.1 | 2.6 | Đó là lý do các dấu hiệu của bệnh | 08-nguoi-tre-met-moi | phải |
| c2-5 | 150.1–154.0 | 4.0 | Ở thể mạn tính, bệnh tiến triển chậm nên | 45-nguoi-khoe-vuon | trái |
| c2-5 | 154.0–157.9 | 3.9 | và bệnh có thể được phát hiện tình cờ | 09-ong-mau-xet-nghiem | trái |
| c3-1 | 157.9–162.2 | 4.2 | Các dấu hiệu thường gặp, theo Hội Ung thư | 10-ban-kham-huyet-hoc | phải |
| c3-1 | 162.2–163.7 | 1.6 | chia theo ba nhóm vừa nói. | 03-mau-binh-thuong | phải |
| c3-1 | 163.7–165.4 | 1.7 | Do thiếu hồng cầu: mệt mỏi, | 08-nguoi-tre-met-moi | phải |
| c3-1 | 165.4–168.2 | 2.8 | yếu người, da xanh xao, hoa mắt, khó thở. | 43-tay-xanh-xao | phải |
| c3-2 | 168.2–172.5 | 4.4 | Do thiếu bạch cầu khoẻ: hay sốt, hay bị | 44-nguoi-nam-sot | trái |
| c3-2 | 172.5–176.0 | 3.5 | Do thiếu tiểu cầu: dễ bầm tím mà không | 06-bam-tim-canh-tay | trái |
| c3-2 | 176.0–179.1 | 3.1 | chảy máu cam hoặc chảy máu chân răng nhiều | 07-chay-mau-chan-rang | trái |
| c3-3 | 179.1–181.7 | 2.5 | Ngoài ra có thể có đau xương hoặc đau | 47-dau-goi | phải |
| c3-3 | 181.7–184.4 | 2.8 | bụng đầy tức, hạch to ở cổ, nách hoặc | 24-hach-bach-huyet | phải |
| c3-3 | 184.4–187.3 | 2.9 | đổ mồ hôi ban đêm, và sụt cân không | 48-phong-ngu-dem | phải |
| c3-4 | 187.3–191.4 | 4.1 | Xin nhấn mạnh: không dấu hiệu nào trong số | 10-ban-kham-huyet-hoc | phải |
| c3-4 | 191.4–194.2 | 2.7 | Chúng có thể đến từ rất nhiều nguyên nhân | 49-van-phong-met | phải |
| c3-4 | 194.2–196.0 | 1.8 | như thiếu sắt hay nhiễm virus. | 50-thuc-pham-sat | phải |
| c3-4 | 196.0–199.0 | 3.1 | Phần lớn người có các dấu hiệu này không | 22-pho-dong | phải |
| c3-5 | 199.0–202.1 | 3.0 | Vậy khi nào nên đi khám? Khi dấu hiệu | 51-phong-cho-dong-ho | trái |
| c3-5 | 202.1–204.2 | 2.2 | không cải thiện dù đã nghỉ ngơi, hoặc có | 08-nguoi-tre-met-moi | trái |
| c3-5 | 204.2–207.8 | 3.5 | nhiều dấu hiệu cùng lúc, như vừa mệt, vừa | 43-tay-xanh-xao | trái |
| c3-5 | 207.8–208.7 | 1.0 | dễ bầm tím. | 06-bam-tim-canh-tay | trái |
| c3-5 | 208.7–211.3 | 2.5 | Bạn có thể bắt đầu từ bác sĩ gia | 52-phong-kham-dau-ngo | trái |
| c3-5 | 211.3–213.2 | 1.9 | Bác sĩ sẽ chỉ định xét nghiệm và | 09-ong-mau-xet-nghiem | trái |
| c3-5 | 213.2–215.3 | 2.2 | chuyển đến chuyên khoa huyết học nếu cần. | 53-giay-chuyen-khoa | trái |
| c3-6 | 215.3–218.0 | 2.7 | Hãy đi cấp cứu ngay nếu sốt cao kèm | 54-xe-cap-cuu | phải |
| c3-6 | 218.0–220.0 | 2.0 | khó thở, chảy máu không cầm được, | 55-mat-na-oxy | phải |
| c3-6 | 220.0–223.8 | 3.8 | đau đầu dữ dội, hoặc lú lẫn, nói ngọng, | 56-tay-om-dau | phải |
| c4-1 | 223.8–225.5 | 1.7 | Chẩn đoán thường bắt đầu giản dị, | 46-lay-mau | - |
| c4-1 | 225.5–227.1 | 1.6 | bằng xét nghiệm công thức máu, | 09-ong-mau-xet-nghiem | - |
| c4-1 | 227.1–229.9 | 2.7 | đếm số lượng hồng cầu, bạch cầu và tiểu | 57-may-dem-mau | - |
| c4-1 | 229.9–234.5 | 4.6 | Bác sĩ cũng có thể soi phết máu dưới | 05-phet-mau-kinh-hien-vi | - |
| c4-1 | 234.5–236.3 | 1.8 | có tế bào non bất thường hay không. | 04-mau-te-bao-non-chen-lan | trái |
| c4-2 | 236.3–238.7 | 2.3 | Nhưng công thức máu chỉ là bước đầu. | 09-ong-mau-xet-nghiem | phải |
| c4-2 | 238.7–241.5 | 2.8 | Riêng kết quả này chưa đủ để kết luận | 10-ban-kham-huyet-hoc | phải |
| c4-2 | 241.5–244.4 | 2.9 | vì chỉ số bất thường còn có thể do | 49-van-phong-met | phải |
| c4-2 | 244.4–247.9 | 3.5 | Khi bất thường, bác sĩ sẽ chỉ định thêm | 58-ban-xet-nghiem | phải |
| c4-3 | 247.9–252.8 | 4.9 | Xét nghiệm quyết định là chọc hút và sinh | 11-chon-hut-tuy-xuong | - |
| c4-3 | 252.8–254.6 | 1.8 | thường ở phía sau xương chậu, | 02-xuong-chau-tuy | - |
| c4-3 | 254.6–256.3 | 1.7 | rồi soi dưới kính hiển vi. | 59-lam-tuy-kinh | - |
| c4-3 | 256.3–260.1 | 3.9 | Với bệnh bạch cầu cấp, chưa xem mẫu tủy | 05-phet-mau-kinh-hien-vi | phải |
| c4-4 | 260.1–263.4 | 3.3 | Mẫu tủy còn dùng để làm xét nghiệm dấu | 12-xet-nghiem-di-truyen | trái |
| c4-4 | 263.4–264.8 | 1.3 | xét nghiệm di truyền. | 60-adn | trái |
| c4-4 | 264.8–267.7 | 2.9 | Nhờ đó biết chính xác đó là loại bệnh | 26-hai-dong-te-bao | trái |
| c4-4 | 267.7–269.9 | 2.2 | và bác sĩ chọn được hướng điều trị phù | 61-tu-van-hai-nguoi | trái |
| c4-4 | 269.9–271.9 | 2.0 | vì mỗi loại có cách điều trị riêng. | 62-thuoc-nhieu-dang | trái |
| c4-5 | 271.9–275.2 | 3.2 | Cũng nên biết: hiện chưa có xét nghiệm tầm | 10-ban-kham-huyet-hoc | phải |
| c4-5 | 275.2–277.9 | 2.8 | giúp phát hiện sớm bệnh bạch cầu cấp ở | 22-pho-dong | phải |
| c4-5 | 277.9–281.7 | 3.7 | Cách tốt nhất để biết sớm là đi khám | 52-phong-kham-dau-ngo | phải |
| c5-1 | 281.7–285.6 | 4.0 | Về điều trị, xin nói ngay: video chỉ giới | 14-phong-hoa-tri | trái |
| c5-1 | 285.6–288.4 | 2.7 | Mỗi loại bệnh, mỗi độ tuổi, mỗi người một | 31-gia-dinh-ba-the | trái |
| c5-1 | 288.4–291.0 | 2.7 | Quyết định luôn do bác sĩ và người bệnh | 61-tu-van-hai-nguoi | trái |
| c5-1 | 291.0–293.1 | 2.1 | và không ai có thể hứa trước kết quả. | 63-cua-so-chieu-toi | trái |
| c5-2 | 293.1–296.6 | 3.4 | Hóa trị là nền tảng của điều trị nhiều | 64-tui-truyen | - |
| c5-2 | 296.6–299.6 | 3.1 | Người bệnh thường cần thêm truyền máu và kháng | 14-phong-hoa-tri | phải |
| c5-3 | 299.6–303.0 | 3.4 | Với CML có một bước ngoặt là thuốc nhắm | 65-chia-khoa | trái |
| c5-3 | 303.0–307.6 | 4.6 | Tế bào CML có một protein bất thường làm | 66-protein-bat-thuong | trái |
| c5-3 | 307.6–310.3 | 2.8 | và thuốc dạng uống chặn đúng protein đó. | 13-thuoc-uong-hang-ngay | trái |
| c5-3 | 310.3–313.8 | 3.4 | Theo Hội Ung thư Hoa Kỳ, đa số người | 45-nguoi-khoe-vuon | trái |
| c5-3 | 313.8–316.0 | 2.2 | và đáp ứng thường kéo dài nhiều năm. | 67-cap-gia-ben-ho | trái |
| c5-4 | 316.0–319.0 | 3.1 | Với CLL ở giai đoạn sớm và chưa có | 30-cll | phải |
| c5-4 | 319.0–322.2 | 3.2 | nhiều người chỉ cần theo dõi định kỳ, chưa | 09-ong-mau-xet-nghiem | phải |
| c5-5 | 322.2–324.4 | 2.2 | Với một số người bệnh ALL, | 28-all | - |
| c5-5 | 324.4–326.9 | 2.6 | còn có liệu pháp miễn dịch và liệu pháp | 15-te-bao-t-car-t | - |
| c5-5 | 326.9–328.6 | 1.6 | tế bào T của chính người bệnh được | 68-lay-te-bao-t | trái |
| c5-5 | 328.6–331.2 | 2.7 | biến đổi trong phòng thí nghiệm để nhận ra | 69-phong-nuoi-cay | trái |
| c5-5 | 331.2–332.7 | 1.5 | rồi truyền trở lại. | 70-truyen-te-bao | trái |
| c5-5 | 332.7–337.6 | 4.9 | Liệu pháp này dành cho một số người đã | 14-phong-hoa-tri | trái |
| c5-5 | 337.6–341.3 | 3.7 | không phải ai cũng phù hợp, và có thể | 15-te-bao-t-car-t | trái |
| c5-6 | 341.3–344.3 | 3.0 | Ghép tế bào gốc tạo máu, thường gọi là | 16-ghep-te-bao-goc | phải |
| c5-6 | 344.3–347.9 | 3.6 | là lựa chọn cho một số người bệnh. Sau | 71-phong-cach-ly | phải |
| c5-6 | 347.9–351.5 | 3.6 | tế bào gốc khoẻ của người hiến được truyền | 72-te-bao-goc-vao-tuy | phải |
| c5-6 | 351.5–354.4 | 2.9 | Đây là điều trị nặng, có thể có biến | 10-ban-kham-huyet-hoc | phải |
| c5-6 | 354.4–357.5 | 3.0 | nên chỉ cân nhắc khi bác sĩ thấy lợi | 73-can-thang-bang | phải |
| c5-7 | 357.5–360.9 | 3.4 | Song song luôn có điều trị hỗ trợ và | 74-dieu-duong-chinh-goi | trái |
| c5-7 | 360.9–365.2 | 4.2 | giúp người bệnh bớt khó chịu, bớt lo lắng, | 17-gia-dinh-dong-hanh | trái |
| c5-8 | 365.2–368.4 | 3.2 | Kết quả khác nhau rất nhiều theo từng loại | 31-gia-dinh-ba-the | phải |
| c5-8 | 368.4–372.1 | 3.7 | Theo dữ liệu giám sát ung thư của Viện | 33-ban-ho-so | phải |
| c5-8 | 372.1–375.5 | 3.4 | giai đoạn 2016 đến 2022, | 75-con-duong-ruong | phải |
| c5-8 | 375.5–379.3 | 3.8 | khoảng sáu mươi chín phần trăm người mắc bệnh | 76-mam-cay-non | phải |
| c5-8 | 379.3–381.7 | 2.4 | tính chung mọi loại bệnh và mọi lứa tuổi. | 31-gia-dinh-ba-the | phải |
| c5-9 | 381.7–384.3 | 2.5 | Ở trẻ em, theo Hội Ung thư Hoa Kỳ, | 32-tre-cam-but | trái |
| c5-9 | 384.3–387.3 | 3.0 | con số này của ALL nay vào khoảng chín | 77-tre-xep-khoi | trái |
| c5-9 | 387.3–390.4 | 3.2 | của AML từ sáu mươi lăm đến bảy mươi | 17-gia-dinh-dong-hanh | trái |
| c5-9 | 390.4–394.4 | 3.9 | Đây là số trung bình của nhóm trẻ được | 75-con-duong-ruong | trái |
| c5-9 | 394.4–396.8 | 2.4 | không dự đoán được điều gì cho riêng một | 63-cua-so-chieu-toi | trái |
| c5-9 | 396.8–399.2 | 2.4 | Điều có thể nói là y học đã tiến | 78-phong-sang | trái |
| c5-9 | 399.2–401.4 | 2.1 | và người bệnh có nhiều lựa chọn hơn trước. | 18-binh-minh-hy-vong | trái |
| c6-1 | 401.4–403.7 | 2.3 | Nhiều người hỏi vì sao lại bị ung thư | 63-cua-so-chieu-toi | phải |
| c6-1 | 403.7–408.5 | 4.8 | Câu trả lời thành thật là với đa số | 01-tuy-xuong-mat-cat | phải |
| c6-2 | 408.5–411.1 | 2.6 | Một số yếu tố làm tăng nguy cơ đã | 12-xet-nghiem-di-truyen | trái |
| c6-2 | 411.1–412.1 | 1.0 | hút thuốc lá, | 79-thuoc-la-bop-nat | trái |
| c6-2 | 412.1–413.8 | 1.7 | tiếp xúc lâu dài với benzen, | 80-hoa-chat | trái |
| c6-2 | 413.8–414.9 | 1.2 | bức xạ liều cao, | 81-may-xa-tri | trái |
| c6-2 | 414.9–417.0 | 2.1 | từng hóa trị hoặc xạ trị vì bệnh khác, | 64-tui-truyen | trái |
| c6-2 | 417.0–418.3 | 1.3 | một số hội chứng di truyền | 60-adn | trái |
| c6-2 | 418.3–419.8 | 1.4 | và bệnh máu mạn tính. | 57-may-dem-mau | trái |
| c6-2 | 419.8–422.7 | 2.9 | Có yếu tố nguy cơ không có nghĩa là | 18-binh-minh-hy-vong | trái |
| c6-2 | 422.7–424.8 | 2.2 | và nhiều người bị bệnh không có yếu tố | 45-nguoi-khoe-vuon | trái |
| c6-3 | 424.8–426.6 | 1.7 | Có hai hiểu lầm cần gỡ. | 10-ban-kham-huyet-hoc | phải |
| c6-3 | 426.6–428.5 | 2.0 | Thứ nhất, ung thư máu không lây: | 22-pho-dong | phải |
| c6-3 | 428.5–432.1 | 3.5 | bạn không thể bị bệnh vì ăn chung, ở | 82-bua-com-chung | phải |
| c6-3 | 432.1–433.9 | 1.9 | Thứ hai, người bệnh không có lỗi: | 17-gia-dinh-dong-hanh | phải |
| c6-3 | 433.9–439.1 | 5.2 | ngoài hút thuốc lá, chưa có thói quen ăn | 50-thuc-pham-sat | phải |
| c6-4 | 439.1–444.4 | 5.3 | Hiện chưa có cách nào được chứng minh để | 63-cua-so-chieu-toi | trái |
| c6-4 | 444.4–445.6 | 1.2 | không hút thuốc lá, | 79-thuoc-la-bop-nat | trái |
| c6-4 | 445.6–448.1 | 2.5 | tránh hóa chất độc hại như benzen ở nơi | 80-hoa-chat | trái |
| c6-4 | 448.1–450.5 | 2.4 | và đi khám sớm khi có dấu hiệu kéo | 52-phong-kham-dau-ngo | trái |
| c7-1 | 450.5–452.8 | 2.3 | Tóm lại, ung thư máu là tên gọi chung, | 03-mau-binh-thuong | phải |
| c7-1 | 452.8–455.2 | 2.4 | và bệnh bạch cầu là một nhóm bệnh trong | 05-phet-mau-kinh-hien-vi | phải |
| c7-1 | 455.2–458.5 | 3.3 | Mệt, xanh xao, sốt, bầm tím rất giống nhiều | 08-nguoi-tre-met-moi | phải |
| c7-1 | 458.5–460.0 | 1.5 | nên đừng tự chẩn đoán, | 19-tin-tuc | phải |
| c7-1 | 460.0–462.2 | 2.2 | và cũng đừng bỏ qua khi chúng kéo dài. | 51-phong-cho-dong-ho | phải |
| c7-2 | 462.2–464.1 | 1.9 | Công thức máu là bước đầu đơn giản, | 09-ong-mau-xet-nghiem | trái |
| c7-2 | 464.1–466.7 | 2.6 | còn chẩn đoán chắc chắn cần bác sĩ huyết | 53-giay-chuyen-khoa | trái |
| c7-2 | 466.7–468.6 | 1.8 | Điều trị ngày nay có nhiều hướng, | 62-thuoc-nhieu-dang | trái |
| c7-2 | 468.6–470.0 | 1.4 | cùng chăm sóc hỗ trợ. | 74-dieu-duong-chinh-goi | trái |
| c7-2 | 470.0–472.2 | 2.2 | Nếu bạn đang chăm sóc người thân mắc bệnh, | 83-chao-cho-nguoi-than | trái |
| c7-2 | 472.2–474.5 | 2.3 | xin nhớ rằng bạn và người bệnh không đơn | 17-gia-dinh-dong-hanh | trái |
| c7-3 | 474.5–477.0 | 2.5 | Nếu bạn đang lo vì một dấu hiệu nào | 63-cua-so-chieu-toi | trái |
| c7-3 | 477.0–480.1 | 3.1 | một buổi khám sẽ cho câu trả lời chắc | 10-ban-kham-huyet-hoc | trái |
| c7-3 | 480.1–483.1 | 3.0 | Hãy chia sẻ video này cho người thân đang | 84-hai-nguoi-xem-dien-thoai | trái |
| c7-3 | 483.1–492.1 | 9.0 | Thông tin trong video chỉ để tham khảo, không | 18-binh-minh-hy-vong | trái |

