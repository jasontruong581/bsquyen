# V067 Sốt xuất huyết: kế hoạch cảnh (chưa dựng code)

Khổ ngang 1920x1080. Độ dài giọng **thật**: 471,1 giây (07:51), 1.800 chữ, 42 cảnh, 8 chương, đọc từ `public/sot-xuat-huyet/timeline.json` sau `npm run voice -- V067` (giọng VieNeu Ngọc Linh, đã gồm khoảng nghỉ). Mốc trong bảng dưới là mốc thật của lần đọc này; **nếu sửa lời hoặc đọc lại giọng thì mốc đổi**, dựng thật dùng `makeTimeline`, đừng dán số trong file này vào code.

Quy ước: "ảnh NN" là ảnh AI trong `anh.json` (cảnh `CanhAnh`, mọi ảnh có thẻ "Ảnh minh họa"); "2D" là sơ đồ, nhãn, thẻ chữ, lưới biểu tượng dựng bằng Remotion (`khuon-lai.tsx`, `bieu-tuong.tsx`); điểm nhãn là phân số khung (x/y) hoặc `coords="anh"`. Đánh số kiểu "Bước"/"Týp", không dùng "Bản". Mỗi ảnh tối đa 2 cảnh liền nhau (xen cảnh 2D hoặc ảnh khác). Đây là chủ đề bệnh truyền nhiễm (không phải ung thư) nhưng có cảnh sốc và tử vong: dùng SFX nhẹ như video ung thư; cảnh **N** là vùng nghiêm nhất (số tử vong, huyết tương thoát ra, cấp cứu): trong 2 giây trước và sau, không SFX, nhạc hạ nhẹ, hoạt ảnh chậm.

Mọi tên số liệu đều lấy từ `NGUON.md` cùng thư mục; thẻ số nào chưa được bác sĩ xác nhận (mục "Cần bác sĩ xác nhận" trong `NGUON.md`) **làm thành lớp riêng có thể tắt**.

## Mở đầu mạnh (ứng viên, chủ kênh duyệt)

`<CanhAnh moDau>` ở c0-1 (0,55 giây khung cận, cắt sang khung rộng) kèm `<MoDauManh>` chữ to 1,9 giây đầu (≤ 7 từ): **"Sốt xuất huyết: khi nào nguy hiểm?"** (7 từ). Phương án dự phòng: "Hết sốt chưa phải hết bệnh" (6 từ). Không giật gân, không tên người. Nhãn và chip của cảnh đầu hiện sau 2 giây.

## Danh sách chương cho YouTube (từ `timeline.json`)

```
00:00 Mở đầu
00:34 Sốt xuất huyết là gì, và muỗi nào gây ra
01:58 Ba giai đoạn của bệnh
03:11 Dấu hiệu cảnh báo
04:04 Chăm sóc tại nhà: nên và không nên
05:17 Khi nào cần vào viện
06:09 Vắc-xin và phòng bệnh
07:13 Lời kết
```

## Nhạc nền theo chương

Toàn bộ **CC0 có tệp trong repo**, không có dòng ghi công trong caption. Chưa ai nghe thử nhóm bài này cho video này: nghe trên loa điện thoại trước khi chốt. Dùng `MixChuong` (chéo dần 1,5 giây), bài mới vào trước đầu chương 1,2 giây. Bài chính của video: `lifewave-2k`; khác bài chính của V054 (`scp-x6x-hopes`), V056 (`budding-of-consciousness`) và của hai video còn lại trong lô V067–V069.

| Chương | Từ | Bài | Giấy phép / ghi chú |
|---|---|---|---|
| 0 Mở đầu, 1 Sốt xuất huyết là gì | 00:00 | `lifewave-2k` | CC0 (180 giây, dài hơn hai chương), pad piano ấm; bài chính |
| 2 Ba giai đoạn | 01:58 | `vaporware` | CC0 (giải thích, piano và pad nhẹ) |
| 3 Dấu hiệu cảnh báo | 03:11 | `sirens-in-darkness` | CC0 (trầm, pad piano); `dips` hạ ở c3-4 và c3-6 |
| 4 Chăm sóc tại nhà | 04:04 | `serenade-guitar` | CC0 (guitar ấm, thư giãn) |
| 5 Khi nào cần vào viện | 05:17 | `contemplation` | CC0 (rất lặng, không giai điệu); hạ thêm -2,5 dB ở c5-4 |
| 6 Vắc-xin và phòng bệnh | 06:09 | `synthwave-421k` | CC0 (pad đều, thư giãn) |
| 7 Lời kết | 07:13 | `another-august` | CC0 (tĩnh lặng, ấm dần; đủ dài cho bài kết, vào từ đầu bài) |

Kiểm tra trước khi chốt: bài chính của video đăng liền trước (V066) phải khác `lifewave-2k`. Nhóm CC0 có tệp trong repo và chưa bị V062–V066 dùng chỉ còn 9 bài (V056 và V062–V066 đã lấy phần lớn), nên ba video trong lô này **dùng lại bài ở chương phụ** (không phải bài chính), mỗi bài 2–3 lần, không bao giờ hai lần trong cùng một video, và không bài nào thuộc danh sách V062–V066 đã dùng (sci-fi-game, digital-clouds, pop-06, just-keep-walking, vastness, icy-realm, hazy-after-hours, a-new-town, handel-la-paix). Muốn khác hơn nữa thì thêm bài CC-BY trong danh mục (phải ghi công trong caption) theo `docs/video-nhac-sfx.md`.

## Cảnh theo mốc giây (thật)

### Chương 0: Mở đầu (00:00)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c0-1 | 0,0–10,2 | Đã cuối tháng mười hai, nhưng ở phía Nam, sốt xuất huyết vẫn chưa chịu nghỉ.… | ảnh 01 | `moDau`: cận muỗi 0,55 giây rồi lùi ra; `MoDauManh` chữ to 1,9 giây đầu. Sau giây 2: máy đẩy chậm, nhạc vào nhỏ. | - |
| c0-2 | 10,5–24,1 | Sốt xuất huyết là bệnh gì? Mỗi ngày bệnh diễn ra thế nào? Dấu hiệu nào là báo… | ảnh 01 | Đẩy vào, năm thẻ chữ theo năm câu hỏi: "Là bệnh gì?", "Diễn ra thế nào?", "Dấu hiệu báo động?", "Thuốc nào không dùng?", "Khi nào vào viện?" (`LuoiThe`). | tick-soft-01 mỗi thẻ |
| c0-3 | 24,4–34,7 | Và một điều quan trọng: phần lớn người mắc sốt xuất huyết hồi phục sau khoảng… | ảnh 17 | Giường có màn, tông ấm, trôi chậm. Thẻ chữ nhỏ: "Phần lớn người bệnh hồi phục sau khoảng một tuần". | window-open-01 |

### Chương 1: Sốt xuất huyết là gì, và muỗi nào gây ra (00:34)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c1-1 | 35,0–44,1 | Sốt xuất huyết, tên y khoa là sốt xuất huyết dengue, do virus dengue gây ra.… | ảnh 05 | Chéo từ ảnh 01 sang ảnh 05 khi nói "virus dengue". Nhãn: "Virus dengue", "Muỗi vằn Aedes" (điểm nhãn ~0,5/0,5 trên ảnh 05). | window-open-01 |
| c1-2 | 44,4–56,3 | Muỗi cái hút máu một người đang mang virus, rồi mang virus đi đốt người khác.… | ảnh 02 | Ảnh 02 đẩy chậm, hai mũi tên chảy: "Người mang virus" → muỗi → "Người khác". Cuối cảnh chéo ảnh 17, thẻ "Không lây qua ở chung, chăm sóc". | tick-soft-01 |
| c1-3 | 56,6–69,8 | Muỗi vằn thích sống gần người. Chúng đẻ trứng ở thành trong của các vật chứa… | ảnh 04 | Chéo ảnh 04 (chum vại) → ảnh 03 (lăng quăng). Bốn chip theo lời: "Chum vại", "Lọ hoa", "Lốp xe cũ", "Chén kê chân tủ". Thẻ số: "7–10 ngày: từ trứng đến muỗi"; biểu tượng mặt trời/trăng "Đốt cả ngày lẫn đêm". | tick-soft-01 bốn chip |
| c1-4 | 70,1–80,8 | Virus dengue có bốn týp. Mắc một týp thì được bảo vệ lâu dài trước chính týp… | ảnh 05 | Ảnh 05 làm nền mờ. Sơ đồ 2D bốn ô "Týp 1/2/3/4" (nhãn "Týp", không "Bản"); ô đã mắc sáng, ba ô còn lại sáng mờ. | tick-soft-01 bốn lần |
| c1-5 | 81,1–91,4 | Về con số: theo Tổ chức Y tế Thế giới, năm hai nghìn không trăm hai mươi tư… | ảnh 01 | Ảnh 01 làm nền mờ (`dim`, `blur`). Thẻ số lớn: "Hơn 14 triệu ca, 2024". Nguồn trên hình: "WHO". | thump-soft-01 một lần |
| c1-6 **N** | 91,7–106,9 | Ở nước ta, theo Viện Pasteur Thành phố Hồ Chí Minh, đến hết tuần bốn mươi tám… | 2D | Sơ đồ 2D nền tối, thẻ số nét mảnh: "Phía Nam, đến tuần 48/2026: hơn 135.000 ca; 32 ca tử vong (19 người lớn)". Dòng nhỏ: "Viện Pasteur TP.HCM, qua Tuổi Trẻ 23/12/2026". Cuối cảnh thẻ "Có ca týp 3 sau 7 năm". Chữ hiện chậm, không nảy. | - (im, từ 2 giây trước đến 2 giây sau) |
| c1-7 **N** | 107,2–118,4 | Nhìn tỷ lệ thì có phần trấn an: khoảng hai đến ba ca tử vong trên mười nghìn… | 2D | Thẻ so sánh 2D: "2–3 ca tử vong / 10.000 ca" và "Mục tiêu Bộ Y tế: dưới 9". Rồi thẻ nhỏ "Bệnh có thể nặng, kể cả người lớn khoẻ". | - (im) |

### Chương 2: Ba giai đoạn của bệnh (01:58)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c2-1 | 118,7–127,7 | Bệnh thường được chia làm ba giai đoạn: giai đoạn sốt, giai đoạn nguy hiểm,… | ảnh 06 | Ảnh 06 đẩy chậm. Ba thẻ ngang theo lời: "1 Sốt", "2 Nguy hiểm", "3 Hồi phục" (`LuoiThe`, đánh số kiểu Bước, không "Bản"). | window-open-01 (thẻ tiêu đề), tick-soft-01 ba thẻ |
| c2-2 | 128,0–138,7 | Giai đoạn sốt thường kéo dài từ hai đến bảy ngày. Người bệnh sốt cao đột… | ảnh 06 | Giữ ảnh 06. Thanh thời gian "Ngày 1–7": đoạn sốt tô màu; năm biểu tượng triệu chứng: sốt cao, đau đầu, đau cơ khớp, sau hốc mắt, ban. | tick-soft-01 |
| c2-3 | 139,0–148,6 | Giai đoạn nguy hiểm thường bắt đầu từ khoảng ngày thứ ba đến ngày thứ bảy của… | ảnh 07 | Đường cong 2D "Nhiệt độ" tụt xuống; ô cảnh báo "Hạ sốt ≠ khỏi bệnh" bật sáng tại ngày 3–7. Nền ảnh 07 mờ. | window-open-01 |
| c2-4 **N** | 148,9–163,9 | Ở giai đoạn này, phần nước của máu, gọi là huyết tương, có thể thoát ra khỏi… | ảnh 07 → ảnh 08 | Chéo dần 2 giây từ ảnh 07 (mạch bình thường) sang ảnh 08 (rò huyết tương, vẽ từ ảnh 07), giữ nguyên khung. Nhãn: "Huyết tương thoát ra". Ba hệ quả hiện chậm: "Máu cô đặc", "Huyết áp có thể tụt", "Dễ chảy máu". Dòng cuối "1–2 ngày". | - (im) |
| c2-5 | 164,2–177,4 | Tin tốt là khi nhận ra sớm và được điều trị đúng, đa số người bệnh vượt qua… | ảnh 08 | Ảnh 08 sáng nhẹ lại. Thẻ "Nhận biết sớm + bù dịch kịp thời: nguy cơ tử vong dưới 0,5%". Nguồn "CDC Hoa Kỳ". | tick-soft-01 |
| c2-6 | 177,8–191,4 | Sau đó là giai đoạn hồi phục: phần nước đã thoát ra được cơ thể hấp thu lại,… | ảnh 06 | Ảnh 06 sáng ấm dần. Thanh thời gian "Hồi phục": bạch cầu lên trước, tiểu cầu lên sau (hai đường 2D). Thẻ "Mệt có thể kéo dài vài ngày". | chime-soft-01 cuối cảnh |

### Chương 3: Dấu hiệu cảnh báo (03:11)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c3-1 | 191,7–202,7 | Dấu hiệu cảnh báo là những dấu hiệu cho biết bệnh có thể đang chuyển nặng.… | ảnh 09 | Ruy băng chương. Thẻ lớn "Hết sốt chưa phải hết bệnh"; khung "1–2 ngày sau khi hết sốt" (nguồn CDC). Nền ảnh 09 mờ. | window-open-01 |
| c3-2 | 203,0–213,0 | Bạn cần đi khám ngay nếu có đau bụng, hoặc ấn vào bụng thấy đau, nhất là vùng… | ảnh 09 | Ảnh 09 (tay ấn bụng) rõ lên. Ba biểu tượng nét mảnh: "Đau bụng, đau bên phải dưới sườn", "Nôn từ 3 lần/24 giờ", "Không ăn uống được". | tick-soft-01 ba lần |
| c3-3 | 213,3–221,0 | Chảy máu cam, chảy máu chân răng, nôn ra máu, đi ngoài phân đen hoặc có máu.… | ảnh 10 | Ảnh 10 (chấm xuất huyết cánh tay, không máu chảy). Lưới 2D: chảy máu cam, chân răng, nôn ra máu, phân đen; li bì, bứt rứt. | tick-soft-01 (rất nhẹ) |
| c3-4 **N** | 221,3–227,6 | Tay chân lạnh, thở nhanh, tiểu rất ít hoặc không tiểu, là dấu hiệu có thể đã… | 2D | Thẻ cấp cứu 2D viền đỏ dịu: "Tay chân lạnh", "Thở nhanh", "Tiểu rất ít / không tiểu" → "Đi cấp cứu ngay". Không phụ đề đè lên thẻ. `dips` hạ nhạc. | bell-low-01 một tiếng khi thẻ hiện |
| c3-5 | 227,9–237,2 | Một điều thực tế: những dấu hiệu này có thể đến vào ban đêm hoặc cuối tuần.… | ảnh 14 | Ảnh 14 (hành lang bệnh viện đêm), tông ấm trấn an. Thẻ: "Biết trước bệnh viện gần nhà nhất" và "Đừng chờ đến sáng". | window-open-01 |
| c3-6 **N** | 237,4–244,5 | Sốt xuất huyết thể nặng là một cấp cứu y tế. Nhưng khi người bệnh được đưa… | ảnh 14 | Ảnh 14 giữ, đẩy chậm. Thẻ chữ: "Thể nặng là cấp cứu. Đến viện đúng lúc, nguy cơ giảm nhiều". Nhạc hạ nhẹ. | - (im) |

### Chương 4: Chăm sóc tại nhà: nên và không nên (04:04)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c4-1 | 244,8–256,8 | Nhiều người bị sốt xuất huyết nhẹ được chăm sóc tại nhà, dưới sự hướng dẫn và… | ảnh 11 | Ruy băng chương. Ảnh 11 (ly nước oresol, vỉ thuốc). Thẻ: "Chưa có thuốc kháng virus đặc hiệu" → "Giảm triệu chứng, bù nước, theo dõi". | window-open-01, tick-soft-01 |
| c4-2 | 257,1–268,1 | Khi sốt cao hoặc đau, thuốc được khuyên dùng là paracetamol, đúng liều bác sĩ… | ảnh 11 | Thẻ "Paracetamol: đúng liều" với dấu tick xanh; cảnh báo nhỏ "Quá liều có hại cho gan". Không hiện tên hãng thuốc. | tick-core-01 |
| c4-3 | 268,4–282,8 | Không dùng aspirin, ibuprofen, và các thuốc cùng nhóm chống viêm không… | 2D | Nền 2D tối (nghỉ ảnh để không quá hai cảnh liền một ảnh). Vòng cấm đỏ dịu quanh bốn nhãn chữ: "Aspirin", "Ibuprofen", "Diclofenac", "Meloxicam" (chữ, không hình hộp thuốc). Thẻ "Có thể làm chảy máu nặng hơn". | bell-low-01 một lần (nhẹ) |
| c4-4 | 283,1–296,9 | Một lưu ý dễ bỏ sót: một số thuốc cảm cúm hoặc thuốc giảm đau tổng hợp có sẵn… | ảnh 11 | Thẻ: "Đọc kỹ nhãn thuốc cảm cúm, giảm đau tổng hợp" và "Không tự truyền dịch tại nhà". Nền ảnh 11 mờ. | tick-soft-01 |
| c4-5 | 297,2–307,2 | Hãy cho người bệnh uống nhiều nước: nước lọc, nước oresol pha đúng hướng dẫn,… | ảnh 11 | Ba biểu tượng: nước lọc, oresol đúng hướng dẫn, nước trái cây; thẻ "Chưa có dấu hiệu cảnh báo: uống đủ nước thường là đủ" (CDC). | tick-core-01 ba lần |
| c4-6 | 307,5–317,4 | Cho người bệnh nghỉ ngơi nhiều, nằm màn kể cả ban ngày. Và theo dõi: lý tưởng… | ảnh 06 | Ảnh 06 (người nằm màn). Danh sách tick: "Nghỉ ngơi", "Nằm màn cả ban ngày", "Được đánh giá lại mỗi ngày", "Đừng chỉ ngồi chờ hết sốt". | tick-core-01 mỗi dòng |

### Chương 5: Khi nào cần vào viện (05:17)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c5-1 | 317,7–328,7 | Người bệnh sẽ được xem xét nhập viện nếu có dấu hiệu cảnh báo, nếu bệnh nặng,… | ảnh 13 | Ruy băng chương. Ảnh 13 (đo huyết áp). Hai nhóm thẻ: "Có dấu hiệu cảnh báo / bệnh nặng" và năm biểu tượng nhóm nguy cơ cao: thai kỳ, trẻ nhỏ, người cao tuổi, tiểu đường/tim mạch, bệnh thận. | window-open-01, tick-soft-01 |
| c5-2 | 329,0–342,1 | Hướng dẫn mới của Bộ Y tế, ban hành đầu tháng mười hai, nêu rõ người cao tuổi… | ảnh 14 | Ảnh 14 giữ cận khác (hành lang). Thẻ số: "Người cao tuổi: nhập viện và tử vong cao hơn 3–5 lần" (nguồn "Bộ Y tế, QĐ 3848/QĐ-BYT, 12/2026" — chờ bác sĩ xác nhận). Dòng "Đi khám sớm hơn". | thump-soft-01 một lần |
| c5-3 | 342,4–353,8 | Ở bệnh viện, nền tảng của điều trị là bù dịch đúng lượng và đúng lúc. Nếu… | ảnh 12 | Ảnh 12 (bộ truyền dịch), nhãn "Bù dịch đúng lượng, đúng lúc". Bốn chỉ số theo dõi chạy ngang: mạch, huyết áp, nước tiểu, xét nghiệm máu (biểu tượng 2D). | tick-soft-01 bốn lần |
| c5-4 **N** | 354,1–363,6 | Nếu có sốc hoặc chảy máu nặng, người bệnh được điều trị tích cực hơn, có thể… | ảnh 12 | Ảnh 12 đẩy chậm. Thẻ "Sốc hoặc chảy máu nặng: điều trị tích cực, có thể ở hồi sức". Dòng "Phát hiện sớm là điều cốt lõi". Nhạc hạ nhẹ. | - (im) |
| c5-5 | 363,9–369,5 | Vào viện không có nghĩa là hết cách. Nhập viện sớm khi có dấu hiệu cảnh báo… | ảnh 14 | Chéo ảnh 12 sang ảnh 14 sáng ấm dần (hành lang buổi sáng). Thẻ "Vào viện sớm = để bệnh không nặng thêm". | chime-soft-01 |

### Chương 6: Vắc-xin và phòng bệnh (06:09)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c6-1 | 369,8–378,6 | Về phòng bệnh, có hai trụ cột: tránh muỗi đốt, và diệt muỗi từ khi còn là… | ảnh 03 | Ruy băng chương. Ảnh 03 (lăng quăng, làm nền). Thẻ lớn "10 phút mỗi tuần" kèm đồng hồ 2D. | window-open-01 |
| c6-2 | 378,9–390,5 | Mười phút đó làm gì? Đậy kín hoặc thả cá vào lu, vại, thùng chứa nước. Lật úp… | ảnh 15 | Chéo ảnh 15 (sân nhà, chậu cây, lốp xe) sang ảnh 16 (tay đổ nước đĩa chậu). Danh sách tick: "Đậy kín / thả cá", "Lật úp vật không dùng", "Thau rửa chum vại", "Thay nước bình hoa", "Đổ nước chén kê chân tủ, máng xối, lốp xe". | tick-core-01 năm dòng |
| c6-3 | 390,8–399,8 | Để tránh muỗi đốt: ngủ nằm màn, kể cả ban ngày với trẻ nhỏ, mặc quần áo dài… | ảnh 17 | Ảnh 17 (giường màn) rồi cắt cận ảnh 15 ở góc cửa sổ. Bốn biểu tượng: nằm màn, áo dài tay, kem/xịt chống muỗi, lưới cửa sổ. | tick-soft-01 bốn lần |
| c6-4 | 400,1–413,7 | Còn vắc-xin? Vắc-xin sốt xuất huyết đã được Bộ Y tế cấp phép ở Việt Nam từ… | ảnh 18 | Ảnh 18 (ống tiêm, vắc-xin). Thẻ: "Cấp phép tại Việt Nam từ 2024", "Từ 4 tuổi", "2 mũi, cách 3 tháng". Nguồn hình: "Bộ Y tế; báo chí dẫn" (nguồn phụ). | window-open-01, tick-soft-01 |
| c6-5 | 414,0–426,1 | Bộ Y tế nhấn mạnh phối hợp vắc-xin với diệt muỗi là cách hiệu quả nhất để… | ảnh 18 | Ảnh 18 giữ. Thẻ "Vắc-xin + diệt muỗi: hiệu quả nhất"; dòng "Hỏi bác sĩ hoặc cơ sở tiêm chủng theo tuổi và sức khoẻ". | tick-soft-01 |
| c6-6 | 426,4–432,9 | Một lần nữa: vắc-xin không thay thế việc diệt lăng quăng và tránh muỗi đốt,… | ảnh 15 | Cắt sang ảnh 15 sáng ấm. Thẻ "Vắc-xin không thay diệt lăng quăng" và "Đã tiêm, sốt vẫn cần đi khám". | tick-core-01 |

### Chương 7: Lời kết (07:13)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c7-1 | 433,2–443,5 | Tóm lại, sốt xuất huyết là bệnh do virus dengue, lây qua muỗi vằn, diễn ra… | ảnh 17 | Ảnh 17 trôi chậm. Ba chip: "Virus dengue", "Muỗi vằn", "3 giai đoạn"; khung nhấn mạnh "Hạ sốt ≠ hết bệnh". | harp-sweep-01 (chuyển chương) |
| c7-2 | 443,8–455,3 | Hãy nhớ bốn điều. Uống đủ nước. Chỉ dùng paracetamol, không dùng aspirin hay… | ảnh 11 | Ảnh 11 mờ, danh sách tick bốn dòng: "Uống đủ nước", "Chỉ paracetamol", "Biết dấu hiệu cảnh báo, đi khám ngay", "10 phút/tuần diệt lăng quăng". | tick-core-01 mỗi dòng |
| c7-3 | 455,6–471,1 | Nếu bạn đang sốt, hoặc đang chăm người thân sốt, hãy đi khám sớm, đừng tự… | ảnh 01 | Ảnh 01 mờ → màn kết `ManKetRuou`. "Follow để hiểu rõ hơn về cơ thể mình nhé!" hiện đúng lúc đọc; dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ". Tên page "Hiểu Đúng Y Khoa", không tên bác sĩ. Nhãn "Ảnh minh họa" ở mọi ảnh AI. | chime-soft-01 + swell-heaven-01 |

## Ảnh AI theo đoạn lời

| Ảnh | Dùng ở cảnh | Ghi chú |
|---|---|---|
| 01-muoi-vang-tren-da.png | c0-1, c0-2, c1-1, c1-5, c7-3 | tạo mới |
| 02-muoi-hut-mau.png | c1-2 | tạo mới |
| 03-lang-quang-trong-nuoc.png | c1-3, c6-1 | tạo mới |
| 04-chum-vai-nuoc-dong.png | c1-3 | tạo mới |
| 05-virus-dengue.png | c1-1, c1-4 | tạo mới |
| 06-nguoi-sot-nam-man.png | c2-1, c2-2, c2-6, c4-6 | tạo mới |
| 07-mach-mau-binh-thuong.png | c2-3, c2-4 | tạo mới |
| 08-ro-ri-huyet-tuong.png | c2-4, c2-5 | vẽ từ ảnh 07 (ảnh sửa, giữ nguyên khung và màu) |
| 09-tay-an-bung.png | c3-1, c3-2 | tạo mới |
| 10-cham-xuat-huyet-canh-tay.png | c3-3 | tạo mới |
| 11-ly-nuoc-oresol-vi-thuoc.png | c4-1, c4-2, c4-4, c4-5, c7-2 | tạo mới |
| 12-bo-truyen-dich.png | c5-3, c5-4, c5-5 | tạo mới |
| 13-do-huyet-ap.png | c5-1 | tạo mới |
| 14-hanh-lang-benh-vien-dem.png | c3-5, c3-6, c5-2, c5-5 | tạo mới |
| 15-san-nha-chau-cay-lop-xe.png | c6-2, c6-3, c6-6 | tạo mới |
| 16-tay-do-nuoc-dia-chau.png | c6-2 | tạo mới |
| 17-giuong-man-chong-muoi.png | c0-3, c1-2, c6-3, c7-1 | tạo mới |
| 18-vac-xin-ong-tiem.png | c6-4, c6-5 | tạo mới |

Ước tính chi phí ảnh: 17 ảnh tạo mới × 0,0174 + 1 ảnh sửa × 0,0236 ≈ 0,32 USD (batch, chất lượng medium, 1536x1024; `node scripts/tao-anh.mjs V067 --dry-run` cho giá chính xác theo `video/gia-anh.json`), trần 2 USD. Ảnh sửa phải chờ ảnh gốc xong. Sau khi có ảnh: `scripts/tao-do-sau.py` để tạo `.sau.png` (parallax). **Chưa vẽ ảnh nào**: việc vẽ do phiên điều phối giữ khoá API.

## Nhịp cảnh bản 2 (dựng lại phần hình cho nhịp nhanh)

Giọng, lời, mốc thời gian và nhạc giữ nguyên. Mỗi cảnh cắt thành nhiều khung ảnh cắt thẳng theo từng câu hoặc ý (157 khung, trung vị 2,9 giây, ngắn nhất 1,1 giây, dài nhất 5,3 giây). Thẻ chữ, số liệu và dòng nguồn đặt ở cột trái (x 70–910), ảnh sáng rõ ở bên phải; ảnh đổi sau mỗi 1–5 giây nên thẻ không nằm trên một ảnh mờ quá 5 giây. Mốc đổi ảnh bám theo từ trong `timeline.json` qua `W(id, tiền tố, lần)` trong `canh-lai/nhip.ts` (dữ liệu thuần), dựng bằng `Anh` trong `canh-lai/chung.tsx`.

Ảnh mới 19–76 (58 ảnh, một batch duy nhất) nằm cuối `anh.json`; ảnh 01–18 giữ nguyên.

| Cảnh | Khung (ảnh theo thứ tự, giây) |
|---|---|
| c0-1 | muoi (4,2) → pho (3,5) → sanNha (2,7) |
| c0-2 | virus (1,8) → nguoiSot (1,8) → chamXH (1,6) → banTayThuoc (3,1) → hanhLang (1,4) → sach (4,3) |
| c0-3 | phongSang (4,5) → nhietKe (3,3) → giuongMan (2,7) |
| c1-1 | ongMau (3,2) → virus (1,8) → muoi (4,3) |
| c1-2 | muoiHut (4,8) → tayNguoiNha (3,8) → giuongMan (3,7) |
| c1-3 | langQuang (4,3) → chumVai (1,6) → lopXe (2,1) → nongNong (3,3) → anhTrang (2,2) |
| c1-4 | virus (1,9) → khangThe (3,0) → virus (2,8) → nguoiSot (3,3) |
| c1-5 | diaCau (2,8) → dayGiuong (4,7) → diaCau (3,0) |
| c1-6 | maiNha (4,6) → dayGiuong (2,9) → hanhLang (3,7) → virus (4,3) |
| c1-7 | binhMinh (5,0) → ongNghe (2,3) → phongKhach (4,2) |
| c2-1 | nhietKe (2,8) → anBung (1,1) → phongSang (1,3) → nguoiSot (4,1) |
| c2-2 | nhietKe (2,8) → omDau (2,8) → bopTay (2,1) → chamXH (1,3) → chao (1,9) |
| c2-3 | remNang (4,4) → nhietKe (3,3) → anBung (2,1) |
| c2-4 | machBt (3,6) → roRi (2,4) → dongHoHA (2,8) → dongHoCat (3,1) → truyenDich (3,5) |
| c2-5 | batMach (2,9) → phongSang (2,1) → sach (3,4) → truyenDich (5,2) |
| c2-6 | remNang (1,8) → roRi (4,0) → machBt (2,8) → nguoiSot (2,9) → phongKhach (2,6) |
| c3-1 | hanhLang (4,2) → dongHoCat (4,9) → nguoiSot (2,2) |
| c3-2 | anBung (3,8) → gan (2,3) → chauNhua (4,2) |
| c3-3 | giayAn (1,9) → cuaTam (2,8) → nguoiSot (3,3) |
| c3-4 | tayLanh (1,9) → cocTrong (1,6) → giuongDay (3,1) |
| c3-5 | anhTrang (4,5) → dienThoai (2,2) → hanhLang (2,9) |
| c3-6 | xeCapCuu (3,3) → cuaCapCuu (4,1) |
| c4-1 | phongAm (2,9) → doHA (2,8) → oresol (4,3) → rotNuoc (2,2) |
| c4-2 | banTayThuoc (4,0) → quayThuoc (2,5) → thuocDo (2,0) → gan (2,8) |
| c4-3 | haiThuoc (2,6) → keThuoc (5,3) → roRi (4,3) → giuongMan (2,5) |
| c4-4 | hopThuoc (4,2) → oresol (3,1) → hopThuoc (2,9) → truyenDich (3,9) |
| c4-5 | rotNuoc (2,1) → oresol (1,8) → nuocCam (2,7) → rotNuoc (3,7) |
| c4-6 | giuongMan (3,0) → batMach (4,0) → nguoiSot (3,1) |
| c5-1 | giuongCot (3,3) → manHinh (2,4) → bungBau (1,1) → tayTreGia (1,6) → banDau (2,9) |
| c5-2 | kyVB (3,3) → tayCuGia (4,3) → tayTreGia (1,2) → phongAm (2,0) → doHA (2,6) |
| c5-3 | truyenDich (3,9) → chao (2,7) → buongNho (2,4) → ongMau (2,7) |
| c5-4 | manHinh (2,0) → giuongCot (3,5) → batMach (1,9) → dongHoCat (2,4) |
| c5-5 | hlSang (2,0) → truyenDich (3,9) |
| c6-1 | giuongMan (2,6) → langQuang (2,2) → sanNha (4,4) |
| c6-2 | luNuoc (4,7) → xoUp (1,9) → luNuoc (2,0) → lopXe (3,3) |
| c6-3 | giuongMan (3,4) → xitMuoi (3,2) → luoiCuaSo (2,8) |
| c6-4 | vacXin (2,6) → kyVB (3,7) → tayTreGia (2,0) → bongCon (1,8) → kyVB (3,8) |
| c6-5 | vacXin (2,7) → sanNha (3,6) → tuVan (1,7) → hlSang (4,4) |
| c6-6 | doNuoc (4,2) → nguoiSot (2,6) |
| c7-1 | virus (3,1) → muoiHut (2,8) → anBung (2,4) → nguoiSot (2,4) |
| c7-2 | oresol (2,3) → banTayThuoc (4,5) → hanhLang (2,6) → doNuoc (2,4) |
| c7-3 | nhietKe (2,8) → hlSang (3,2) → chiaSe (3,1) → sach (4,1) → muoi (4,8) |

Ảnh dùng nhiều nhất: nguoiSot 25,6 giây (5,4%), truyenDich 20,3 giây (4,3%), giuongMan 17,8 giây (3,8%), virus 15,6 giây (3,3%), nhietKe 15,0 giây (3,2%), hanhLang 14,9 giây (3,1%), muoi 13,4 giây (2,8%), sach 11,7 giây (2,5%). Tổng 76 ảnh khác nhau, không ảnh nào quá 6% thời lượng.
