# V069 Ung thư phổi: kế hoạch cảnh (chưa dựng code)

Khổ ngang 1920x1080. Độ dài giọng **thật**: 490,4 giây (08:10), 1.948 chữ, 39 cảnh, 8 chương, đọc từ `public/ung-thu-phoi/timeline.json` sau `npm run voice -- V069` (giọng VieNeu Ngọc Linh, đã gồm khoảng nghỉ). Mốc trong bảng dưới là mốc thật của lần đọc này; **nếu sửa lời hoặc đọc lại giọng thì mốc đổi**, dựng thật dùng `makeTimeline`, đừng dán số trong file này vào code.

Quy ước: "ảnh NN" là ảnh AI trong `anh.json` (cảnh `CanhAnh`, mọi ảnh có thẻ "Ảnh minh họa"); "2D" là sơ đồ, nhãn, thẻ chữ, lưới biểu tượng dựng bằng Remotion (`khuon-lai.tsx`, `bieu-tuong.tsx`); điểm nhãn là phân số khung (x/y) hoặc `coords="anh"`. Đánh số kiểu "Bước"/"Týp", không dùng "Bản". Mỗi ảnh tối đa 2 cảnh liền nhau (xen cảnh 2D hoặc ảnh khác). **Cả video thuộc vùng nghiêm** (chủ đề ung thư): không nhân vật hoạt hình, không đùa, SFX chỉ loại nhẹ (`tick-soft-01`, `window-open-01`, `thump-soft-01`, `chime-soft-01`, `bell-low-01`, `tick-core-01`), không `pop-01`/`hard-pop-01`. Cảnh **N** là vùng nghiêm nhất (số liệu sống còn, tử vong, hoặc nhắc ung thư trực tiếp): trong 2 giây trước và sau, không SFX, nhạc hạ nhẹ, hoạt ảnh chậm.

Mọi tên số liệu đều lấy từ `NGUON.md` cùng thư mục; thẻ số nào chưa được bác sĩ xác nhận (mục "Cần bác sĩ xác nhận" trong `NGUON.md`) **làm thành lớp riêng có thể tắt**.

## Mở đầu mạnh (ứng viên, chủ kênh duyệt)

`<CanhAnh moDau>` ở c0-1 (0,55 giây khung cận, cắt sang khung rộng) kèm `<MoDauManh>` chữ to 1,9 giây đầu (≤ 7 từ): **"Ung thư phổi là gì?"** (5 từ). Phương án dự phòng: "Ho bao lâu thì cần khám?" (6 từ). Không giật gân, không tên người. Nhãn và chip của cảnh đầu hiện sau 2 giây.

## Danh sách chương cho YouTube (từ `timeline.json`)

```
00:00 Mở đầu
00:39 Ung thư phổi là gì, và con số
01:36 Nguyên nhân và yếu tố nguy cơ
02:40 Dấu hiệu cần để ý
03:35 Tầm soát bằng chụp CT liều thấp
04:54 Chẩn đoán và xác định giai đoạn
06:17 Điều trị ở mức tổng quát
07:31 Lời kết
```

## Nhạc nền theo chương

Toàn bộ **CC0 có tệp trong repo**, không có dòng ghi công trong caption. Chưa ai nghe thử nhóm bài này cho video này: nghe trên loa điện thoại trước khi chốt. Dùng `MixChuong` (chéo dần 1,5 giây), bài mới vào trước đầu chương 1,2 giây. Bài chính của video: `contemplation`; khác bài chính của V054 (`scp-x6x-hopes`), V056 (`budding-of-consciousness`) và của hai video còn lại trong lô V067–V069.

| Chương | Từ | Bài | Giấy phép / ghi chú |
|---|---|---|---|
| 0 Mở đầu, 1 Ung thư phổi là gì | 00:00 | `contemplation` | CC0 (120 giây; rất lặng, không giai điệu); bài chính |
| 2 Nguyên nhân và yếu tố nguy cơ | 01:36 | `november-snow` | CC0 (downtempo lặng) |
| 3 Dấu hiệu cần để ý | 02:40 | `sirens-in-darkness` | CC0 (trầm, pad piano); `dips` hạ ở c3-1 và c3-6 |
| 4 Tầm soát bằng CT liều thấp | 03:35 | `deep-blue-ambient-piano` | CC0 (trầm, piano rộng) |
| 5 Chẩn đoán và giai đoạn | 04:54 | `vaporware` | CC0 (piano và pad nhẹ); hạ thêm -2,5 dB ở c5-6 và c5-7 |
| 6 Điều trị ở mức tổng quát | 06:17 | `synthwave-421k` | CC0 (pad đều, thư giãn); hạ thêm ở c6-1 và c6-6 |
| 7 Lời kết | 07:31 | `serenade-guitar` | CC0 (guitar ấm, thanh bình) |

Kiểm tra trước khi chốt: bài chính của video đăng liền trước (V068) phải khác `contemplation`. Nhóm CC0 có tệp trong repo và chưa bị V062–V066 dùng chỉ còn 9 bài (V056 và V062–V066 đã lấy phần lớn), nên ba video trong lô này **dùng lại bài ở chương phụ** (không phải bài chính), mỗi bài 2–3 lần, không bao giờ hai lần trong cùng một video, và không bài nào thuộc danh sách V062–V066 đã dùng (sci-fi-game, digital-clouds, pop-06, just-keep-walking, vastness, icy-realm, hazy-after-hours, a-new-town, handel-la-paix). Muốn khác hơn nữa thì thêm bài CC-BY trong danh mục (phải ghi công trong caption) theo `docs/video-nhac-sfx.md`.

## Cảnh theo mốc giây (thật)

### Chương 0: Mở đầu (00:00)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c0-1 **N** | 0,0–16,5 | Ung thư phổi là loại ung thư gây tử vong nhiều nhất ở Việt Nam, theo ước tính… | ảnh 01 | `moDau`: cận phổi trong lồng ngực 0,55 giây rồi lùi ra; `MoDauManh` chữ to 1,9 giây đầu. Sau giây 2: máy đẩy rất chậm, nhạc vào nhỏ, không số liệu hiện lên hình trong cảnh này. | - (im) |
| c0-2 | 16,8–29,2 | Ung thư phổi bắt đầu từ đâu? Ai có nguy cơ? Dấu hiệu nào cần để ý? Ai nên… | ảnh 01 | Ảnh 01 đẩy vào. Năm thẻ chữ theo năm câu hỏi: "Bắt đầu từ đâu?", "Ai có nguy cơ?", "Dấu hiệu?", "Ai nên tầm soát?", "Chẩn đoán, điều trị?" (`LuoiThe`, nét mảnh). | tick-soft-01 mỗi thẻ |
| c0-3 | 29,5–39,6 | Và một điều quan trọng: các dấu hiệu của bệnh, như ho, thường có nhiều nguyên… | ảnh 18 | Cửa sổ sáng, tông ấm, trôi chậm. Thẻ nhỏ: "Phần lớn người bị ho không bị ung thư phổi". Cuối cảnh nhạc nhấc nhẹ lên. | window-open-01 |

### Chương 1: Ung thư phổi là gì, và con số (00:39)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c1-1 **N** | 39,9–46,2 | Ung thư phổi bắt đầu khi các tế bào ở phổi hoặc phế quản thay đổi, nhân lên… | ảnh 02 | Ruy băng chương. Chéo ảnh 02 (cây phế quản) sang ảnh 03 (nốt trong phế quản) khi nói "nhân lên ngoài tầm kiểm soát". Nhãn: "Phế quản", "Khối u". Glow dịu, chậm. | - (im) |
| c1-2 **N** | 46,5–60,6 | Có hai nhóm chính: ung thư phổi không tế bào nhỏ, chiếm khoảng tám mươi đến… | ảnh 04 | Ảnh 04 (tế bào bất thường) làm nền mờ. Hai thẻ lớn hiện lần lượt: "Không tế bào nhỏ ~80–85%" và "Tế bào nhỏ ~10–15%"; dòng nhỏ "Biểu mô tuyến: hay gặp nhất ở người không hút thuốc". Nguồn: "Hội Ung thư Hoa Kỳ". | tick-soft-01 hai lần |
| c1-4 **N** | 60,9–71,5 | Theo GLOBOCAN năm hai nghìn không trăm hai mươi tư, thế giới có hơn hai triệu… | 2D | Thẻ số lớn nền tối, nét mảnh: "Thế giới 2024: hơn 2,6 triệu ca mới, hơn 1,8 triệu ca tử vong; cả hai đứng đầu". Nguồn trên hình: "GLOBOCAN 2024, IARC". Chữ hiện chậm. | - (im) |
| c1-5 **N** | 71,8–85,1 | Ở Việt Nam, cũng theo ước tính này, có khoảng hai mươi ba nghìn ca mới trong… | 2D | Thẻ số lớn thứ hai: "Việt Nam 2024: ~23.000 ca mới (hạng 2, sau ung thư vú); ~21.300 ca tử vong (hạng 1)". Dòng nhỏ: "Nam giới: ung thư phổi đứng đầu số ca mới". Nguồn "GLOBOCAN 2024". **Thẻ làm riêng thành lớp có thể tắt** nếu bác sĩ muốn đổi số. Tắt hẳn trước cảnh sau. | thump-soft-01 một lần |
| c1-7 | 85,4–96,2 | Nhưng cũng có một xu hướng đáng nhớ: theo Hội Ung thư Hoa Kỳ, ở Hoa Kỳ số ca… | ảnh 01 | Chéo ảnh 01 sáng dần. Biểu tượng mũi tên xuống nét mảnh: "Hoa Kỳ: ca mới và ca tử vong giảm dần". Hai chip: "Ít người hút thuốc hơn", "Phát hiện và điều trị tiến bộ". Nguồn "Hội Ung thư Hoa Kỳ". | chime-soft-01 |

### Chương 2: Nguyên nhân và yếu tố nguy cơ (01:36)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c2-1 **N** | 96,5–106,6 | Nguyên nhân lớn nhất là thuốc lá. Theo Hội Ung thư Hoa Kỳ, khoảng tám mươi… | ảnh 05 | Ruy băng chương. Ảnh 05 (khói thuốc) đẩy chậm. Thẻ số "~80% ca tử vong do hút thuốc" (nguồn "Hội Ung thư Hoa Kỳ"). Không hình người hút thuốc, không logo. | - (im) |
| c2-2 | 106,9–117,6 | Ở nước ta, theo Điều tra Thuốc lá Người trưởng thành Toàn cầu năm hai nghìn… | ảnh 05 | Giữ ảnh 05 mờ. Hai cột 2D: "Nam hơn 45%", "Nữ khoảng 1%" (nguồn "GATS Việt Nam 2015"). Biểu tượng khói thuốc "Khói thuốc người khác cũng có hại". | tick-soft-01 |
| c2-3 | 117,9–131,1 | Ngoài thuốc lá còn có radon, một loại khí phóng xạ tự nhiên thoát ra từ đất… | 2D | Nền 2D tối: lưới năm biểu tượng nét mảnh: radon (đất đá), amiăng, asen, silic, khí thải diesel. Mỗi ô một nhãn ngắn. Dòng nhỏ "Radon: nguyên nhân hàng đầu ở người không hút thuốc tại Hoa Kỳ". | tick-soft-01 năm lần (rất nhẹ) |
| c2-4 | 131,4–150,1 | Ô nhiễm không khí ngoài trời đã được Cơ quan Nghiên cứu Ung thư Quốc tế xếp… | ảnh 07 | Chéo ảnh 07 (thành phố sương bụi) sang ảnh 06 (bếp than nhà chật). Thẻ "IARC xếp ô nhiễm không khí ngoài trời vào nhóm gây ung thư (2013)" và cuối cảnh dải chữ "Có yếu tố nguy cơ ≠ chắc chắn bị bệnh; người không hút thuốc vẫn có thể mắc". | window-open-01 |
| c2-6 | 150,4–159,9 | Về phòng ngừa, việc quan trọng nhất là không hút thuốc, bỏ thuốc nếu đang… | ảnh 18 | Chéo ảnh 06 sang ảnh 18 (cửa sổ thông thoáng). Danh sách tick: "Không hút thuốc", "Bỏ thuốc nếu đang hút", "Tránh khói thuốc người khác", "Không gian sống thông thoáng"; dải "Bỏ thuốc tuổi nào cũng có lợi". | tick-core-01 mỗi dòng; chime-soft-01 cuối |

### Chương 3: Dấu hiệu cần để ý (02:40)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c3-1 **N** | 160,2–169,6 | Điều cần biết đầu tiên: theo Hội Ung thư Hoa Kỳ, hầu hết ung thư phổi chưa… | ảnh 03 | Ruy băng chương. Ảnh 03 mờ làm nền. Thẻ lớn "Hầu hết chưa có triệu chứng đến khi bệnh đã lan" (nguồn ACS) → "Vì vậy: tầm soát nhóm nguy cơ cao". Nhạc hạ nhẹ (`dips`). | - (im) |
| c3-2 | 169,9–179,8 | Khi có triệu chứng, thường gặp là ho kéo dài hoặc nặng thêm, ho ra máu hoặc… | ảnh 08 | Ảnh 08 (người ho về đêm, từ phía sau). Sáu biểu tượng nét mảnh theo lời: ho kéo dài, ho ra máu/đờm gỉ sắt, đau ngực khi hít sâu, khàn tiếng, khó thở, khò khè mới. Không hình ho ra máu, chỉ biểu tượng. | tick-soft-01 sáu lần (rất nhẹ) |
| c3-3 | 180,1–192,6 | Viêm phế quản hoặc viêm phổi kéo dài hay tái đi tái lại, chán ăn, sụt cân… | 2D | Lưới 2D hai nhóm: "Thường gặp": viêm phế quản/phổi tái diễn, chán ăn, sụt cân không rõ lý do, mệt mỏi; "Khi bệnh lan": đau xương, đau đầu, yếu/tê một bên, vàng da, hạch cổ. Nền ảnh 02 mờ. | tick-soft-01 |
| c3-5 | 192,9–201,3 | Xin nhấn mạnh: phần lớn các dấu hiệu này có nguyên nhân khác, như viêm phế… | ảnh 08 | Ảnh 08 sáng nhẹ lại. Bốn chip nguyên nhân khác: "Viêm phế quản", "Hen", "Trào ngược dạ dày", "Lao phổi". Thẻ lớn "Phần lớn người bị ho không mắc ung thư phổi". | window-open-01 |
| c3-6 **N** | 201,6–215,3 | Vậy khi nào đi khám? Khi ho kéo dài trên ba tuần, hoặc có bất kỳ dấu hiệu nào… | ảnh 08 | Ảnh 08 giữ. Thẻ "Ho > 3 tuần, hoặc dấu hiệu kéo dài không rõ nguyên nhân: đi khám", rồi thẻ cấp cứu viền đỏ dịu: "Ho ra máu nhiều", "Khó thở nặng → cấp cứu". Không phụ đề đè lên thẻ. | bell-low-01 một tiếng khi thẻ cấp cứu hiện |

### Chương 4: Tầm soát bằng chụp CT liều thấp (03:35)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c4-1 | 215,6–226,5 | Tầm soát là tìm bệnh ở người chưa có triệu chứng. Với ung thư phổi, phương… | ảnh 09 | Ruy băng chương. Ảnh 09 (máy CT). Nhãn: "CT ngực liều thấp"; thẻ "Chỉ cho nhóm nguy cơ cao"; chip nhỏ "X-quang phổi thường không thay được". | window-open-01 |
| c4-2 | 226,8–241,8 | Theo khuyến cáo của Hoa Kỳ, nhóm nên tầm soát là người từ năm mươi đến tám… | ảnh 09 | Ảnh 09 giữ cận khác. Ba chip tiêu chí: "50–80 tuổi", "≥ 20 gói-năm", "Đang hút hoặc đã bỏ". Ví dụ hiện sau: "1 bao/ngày × 20 năm = 20 gói-năm". Nguồn "USPSTF 2021". | tick-core-01 ba lần |
| c4-3 | 242,1–254,7 | Một chi tiết cần lưu ý: Lực lượng Đặc nhiệm Dịch vụ Dự phòng Hoa Kỳ chỉ tính… | ảnh 10 | Ảnh 10 (bác sĩ xem phim CT, không thấy mặt). Hai cột so sánh: "USPSTF: bỏ thuốc ≤ 15 năm" và "ACS (2023): không giới hạn năm bỏ thuốc". Dòng "Bác sĩ cân nhắc từng người". Hai cột làm riêng thành lớp (nếu bác sĩ không xác nhận ACS 2023 thì tắt cột 2). | tick-soft-01 |
| c4-4 | 255,0–264,8 | Chụp mỗi năm một lần. Theo Lực lượng Đặc nhiệm, tầm soát ở nhóm nguy cơ cao… | ảnh 10 | Giữ ảnh 10. Thẻ "Mỗi năm một lần" và thẻ "Giảm tử vong ~16% (USPSTF, theo dõi kéo dài)". Chữ nhỏ "Trong thử nghiệm lớn, nhóm nguy cơ cao". | thump-soft-01 một lần |
| c4-5 | 265,1–281,1 | Tầm soát cũng có mặt trái: kết quả dương tính giả dẫn đến thêm xét nghiệm,… | 2D | Nền 2D tối: bốn chip mặt trái: "Dương tính giả → thêm xét nghiệm", "Chẩn đoán khối u vốn không hại", "Tia X liều thấp", "Lo lắng". Thẻ trấn an cuối cảnh: "Nốt phổi: phần lớn lành tính, thường hẹn chụp lại". | window-open-01, chime-soft-01 cuối |
| c4-7 | 281,4–294,0 | Ở Việt Nam, theo Chủ tịch Hội Phổi Việt Nam, chụp CT liều thấp đã được nêu… | ảnh 09 | Ảnh 09 sáng nhẹ. Thẻ: "Việt Nam: CT liều thấp có trong hướng dẫn Bộ Y tế từ 2018, thực hành còn hạn chế" (nguồn nhandan.vn qua Chủ tịch Hội Phổi VN: nguồn phụ, chờ bác sĩ xác nhận) và "Hỏi bác sĩ: mình có thuộc nhóm nguy cơ cao không?". | tick-soft-01 |

### Chương 5: Chẩn đoán và xác định giai đoạn (04:54)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c5-1 | 294,3–307,9 | Khi nghi ngờ, bước đầu thường là chụp X-quang ngực, rồi chụp cắt lớp vi tính,… | ảnh 09 | Ruy băng chương. Ảnh 09 → bước 2D "X-quang ngực" → "Cắt lớp vi tính". Dòng "Hình ảnh chỉ gợi ý; chẩn đoán xác lập bằng mẫu tế bào hoặc mô" (nguồn ACS). | window-open-01 |
| c5-2 | 308,2–318,3 | Mẫu có thể lấy bằng sinh thiết kim, hoặc nội soi phế quản, đưa ống soi qua… | ảnh 11 | Chéo ảnh 11 (ống nội soi phế quản) sang ảnh 12 (mẫu mô trên lam kính). Hai chip: "Sinh thiết kim", "Nội soi phế quản". Không hình người bệnh. | tick-soft-01 |
| c5-3 | 318,6–337,6 | Mẫu mô còn được dùng để tìm đặc điểm phân tử của khối u: gen EGFR, gen ALK,… | ảnh 12 | Ảnh 12 + ba thẻ 2D: "EGFR", "ALK", "PD-L1" kèm dòng "Giúp chọn thuốc nhắm trúng đích hoặc miễn dịch". Nhãn nhỏ "Sinh thiết lỏng: tìm DNA khối u trong máu". | tick-core-01 ba lần |
| c5-4 | 337,9–349,5 | Để biết bệnh đã lan hay chưa, tuỳ trường hợp bác sĩ có thể chỉ định chụp… | ảnh 10 | Ảnh 10. Hai chip "PET/CT", "MRI não" và thang 2D bốn bậc "Giai đoạn 1 → 4: khối u lớn đến đâu, đã lan tới đâu". | tick-soft-01 |
| c5-6 **N** | 349,8–366,2 | Con số sau đây cho thấy vì sao phát hiện sớm được nhấn mạnh. Theo chương… | 2D | Nền 2D tối, hai thanh nét mảnh: "Còn khu trú: khoảng 65% sống sau 5 năm" và "Đã lan xa: khoảng 10%". Dòng nhỏ: "Hoa Kỳ, giai đoạn chẩn đoán 2016–2022; NCI SEER". Chữ hiện chậm, không nảy. Tắt hẳn trước cảnh sau. | thump-soft-01 một lần |
| c5-7 **N** | 366,5–376,8 | Hiện chỉ khoảng một phần tư số ca được phát hiện khi còn khu trú, và hơn một… | 2D | Thẻ 2D tiếp nối: "~1/4 phát hiện khi còn khu trú", "hơn 1/2 đã lan xa". Dòng nhỏ lớn hơn: "Số trung bình, không dự đoán cho riêng ai". Nguồn "NCI SEER". | - (im) |

### Chương 6: Điều trị ở mức tổng quát (06:17)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c6-1 **N** | 377,1–389,0 | Về điều trị, xin nói ngay: video chỉ giới thiệu bức tranh chung. Mỗi loại ung… | ảnh 18 | Ruy băng chương. Ảnh 18 sáng nhẹ. Thẻ nhỏ: "Bức tranh chung. Không thay lời bác sĩ." Giọng ấm. | window-open-01 (rất nhẹ) |
| c6-2 | 389,3–397,6 | Lựa chọn điều trị phụ thuộc chủ yếu vào giai đoạn, loại ung thư, đặc điểm… | 2D | Nền 2D: bốn chip yếu tố quyết định: "Giai đoạn", "Loại ung thư", "Đặc điểm phân tử", "Sức khoẻ chung". Dòng "Thường phối hợp nhiều phương pháp". | tick-soft-01 bốn lần |
| c6-3 | 397,9–410,6 | Phẫu thuật cắt bỏ khối u là lựa chọn cho một số người ở giai đoạn sớm, do bác… | ảnh 15 | Chéo ảnh 15 (phòng mổ trống, không người) sang ảnh 16 (máy xạ trị). Nhãn: "Phẫu thuật: một số người ở giai đoạn sớm", "Xạ trị: tia năng lượng cao". Không hình mổ. | tick-soft-01 hai lần |
| c6-4 | 410,9–426,4 | Hoá trị dùng thuốc diệt tế bào ung thư trên toàn cơ thể. Thuốc nhắm trúng… | ảnh 13 | Chéo ảnh 13 (viên thuốc nhắm trúng đích, không bao bì) sang ảnh 14 (tế bào miễn dịch nhận ra tế bào bệnh). Ba nhãn: "Hoá trị", "Thuốc nhắm trúng đích (EGFR, ALK)", "Liệu pháp miễn dịch". | tick-core-01 ba lần |
| c6-6 **N** | 426,7–441,3 | Song song luôn có chăm sóc giảm nhẹ, giúp người bệnh bớt khó thở, bớt đau,… | ảnh 17 | Ảnh 17 (bàn tay nắm tay), ấm. Chip: "Chăm sóc giảm nhẹ: bớt khó thở, bớt đau, bớt lo; hỗ trợ cả gia đình; ngay từ đầu". Dòng nhỏ: "Nghiên cứu nhỏ, NEJM 2010: chất lượng sống tốt hơn". Không số liệu sống còn. | - (im) |
| c6-7 | 441,6–451,5 | Điều trị ung thư phổi đã thay đổi nhiều trong những năm gần đây, với thuốc… | ảnh 14 | Chéo sang ảnh 14 sáng ấm. Thẻ: "Điều trị đã thay đổi nhiều", "Phù hợp với bạn: chỉ bác sĩ điều trị trả lời được". Không hứa hẹn. | chime-soft-01 |

### Chương 7: Lời kết (07:31)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c7-1 | 451,8–460,0 | Tóm lại, ung thư phổi là ung thư gây tử vong hàng đầu ở Việt Nam. Thuốc lá là… | ảnh 18 | Ruy băng chương. Ảnh 18. Ba chip: "Gây tử vong hàng đầu ở Việt Nam", "Thuốc lá: lớn nhất, không phải duy nhất", "Người không hút thuốc vẫn có thể mắc". | harp-sweep-01 (chuyển chương) |
| c7-2 | 460,3–471,0 | Ho kéo dài trên ba tuần, ho ra máu, sụt cân không rõ lý do là những dấu hiệu… | ảnh 08 | Ảnh 08 sáng nhẹ, danh sách tick: "Ho > 3 tuần", "Ho ra máu", "Sụt cân không rõ lý do" → "Đi khám"; "50–80 tuổi, hút thuốc nhiều năm: hỏi về CT liều thấp". | tick-core-01 mỗi dòng |
| c7-3 | 471,3–490,4 | Nếu bạn đang hút thuốc, bỏ thuốc là việc đáng làm nhất, ở tuổi nào cũng có… | ảnh 17 | Ảnh 17 mờ → màn kết `ManKetRuou`. Câu "bạn không đơn độc": chỉ hình. "Follow để hiểu rõ hơn về cơ thể mình nhé!" hiện đúng lúc đọc; dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ". Tên page "Hiểu Đúng Y Khoa", không tên bác sĩ. Nhãn "Ảnh minh họa" ở mọi ảnh AI. | chime-soft-01 + swell-heaven-01 |

## Ảnh AI theo đoạn lời

| Ảnh | Dùng ở cảnh | Ghi chú |
|---|---|---|
| 01-phoi-trong-long-nguc.png | c0-1, c0-2, c1-7 | tạo mới |
| 02-cay-phe-quan.png | c1-1, c3-3 | tạo mới |
| 03-not-trong-phe-quan.png | c1-1, c3-1 | vẽ từ ảnh 02 (ảnh sửa, giữ nguyên khung và màu) |
| 04-te-bao-bat-thuong.png | c1-2 | tạo mới |
| 05-khoi-thuoc-la.png | c2-1, c2-2 | tạo mới |
| 06-bep-than-nha-chat.png | c2-4, c2-6 | tạo mới |
| 07-thanh-pho-suong-bui.png | c2-4 | tạo mới |
| 08-nguoi-ho-dem.png | c3-2, c3-5, c3-6, c7-2 | tạo mới |
| 09-may-chup-ct.png | c4-1, c4-2, c4-7, c5-1 | tạo mới |
| 10-bac-si-xem-phim-ct.png | c4-3, c4-4, c5-4 | tạo mới |
| 11-noi-soi-phe-quan.png | c5-2 | tạo mới |
| 12-mau-mo-lam-kinh.png | c5-2, c5-3 | tạo mới |
| 13-thuoc-nham-trung-dich.png | c6-4 | tạo mới |
| 14-te-bao-mien-dich-nhan-ra.png | c6-4, c6-7 | tạo mới |
| 15-phong-mo-trong.png | c6-3 | tạo mới |
| 16-may-xa-tri.png | c6-3 | tạo mới |
| 17-tay-nam-tay-cham-soc.png | c6-6, c7-3 | tạo mới |
| 18-cua-so-gat-tan-sach.png | c0-3, c2-6, c6-1, c7-1 | tạo mới |

Ước tính chi phí ảnh: 17 ảnh tạo mới × 0,0174 + 1 ảnh sửa × 0,0236 ≈ 0,32 USD (batch, chất lượng medium, 1536x1024; `node scripts/tao-anh.mjs V069 --dry-run` cho giá chính xác theo `video/gia-anh.json`), trần 2 USD. Ảnh sửa phải chờ ảnh gốc xong. Sau khi có ảnh: `scripts/tao-do-sau.py` để tạo `.sau.png` (parallax). **Chưa vẽ ảnh nào**: việc vẽ do phiên điều phối giữ khoá API.
