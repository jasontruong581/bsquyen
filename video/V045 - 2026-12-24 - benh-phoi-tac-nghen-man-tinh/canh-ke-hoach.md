# V045 COPD: kế hoạch cảnh (khổ ngang 16:9, khuôn lai ảnh AI)

Giọng Ngọc Linh, tổng **449,4 giây (7:29)**, 46 cảnh, 8 chương. Mốc lấy từ `timeline.json` (`public/benh-phoi-tac-nghen-man-tinh/`, không commit). Chưa dựng code cảnh ở đợt này.
Ảnh `NN-…` là ảnh AI trong `anh.json` (chưa vẽ), luôn có thẻ "Ảnh minh họa" (`CanhAnh`, `src/common/canh-anh.tsx`). "2D" = sơ đồ/biểu tượng SVG dựng trong Remotion. Toạ độ nhãn `(x, y)` là phân số khung, **chỉnh lại khi có ảnh thật**.
Ảnh dùng lại giữa các cảnh (01, 02, 05, 10, 13) đổi hướng máy để không giống nhau.

## Chương cho YouTube

```
0:00 Mở đầu
0:37 COPD là gì, chuyện gì trong phổi
1:40 Vì sao có COPD
3:04 Những dấu hiệu nên để ý
3:46 Chẩn đoán bằng cách nào
4:38 Điều trị và sống chung với COPD
5:54 Khi nào đi khám, khi nào cấp cứu
6:42 Lời kết
```

## Quy tắc giữ nguyên (docs/video-giong-dieu.md)

- Không có chữ "ung thư", "di căn", "giai đoạn muộn" trong video; vùng NGHIÊM chỉ là c2-6 (tử vong toàn cầu) và c6-4/c6-5 (cấp cứu): im SFX vui, nhạc hạ 2,5 dB ở c2-6; không nhân vật hoạt hình, không hình ảnh bệnh nhân.
- Không đánh số kiểu "Bản" (quy tắc mới của chủ kênh). Không đánh số ở đâu (nếu cần thì dùng "Dấu hiệu 1…4" ở lưới c3).
- Thẻ chữ và thẻ số: c0-3 (tên bệnh), c1-3 (hai dạng), c2-3 (ba trong bốn), c2-6 (3,4 triệu), c2-7 (4,2%), c3-5 (khi nào đi khám), c4-3 (ngưỡng 0,7), c4-5 (hỏi bác sĩ khi nào). Ngưỡng 2 thẻ/video là của Reels; video dài 16:9 (V038) dùng nhiều thẻ hơn, giữ ở mức này. Mọi thẻ số ghi nguồn nhỏ ở góc.
- Không tên thuốc, không liều, không tên thương hiệu thuốc hít; ống hít trong ảnh không chữ.
- Mỗi con số trên hình lấy từ `NGUON.md`; c2-6 và c2-7 và c4-3 là điểm một nguồn, ghi trên hình "Nguồn: …".

## Cảnh theo mốc giây

| Cảnh | Mốc (giây, mm:ss) | Hình | Chuyển động / nhãn | SFX |
|---|---|---|---|---|
| c0-1 | 0,0–8,3 (0:00) | Ảnh 01 người già nhìn từ sau, tay vịn lan can | Đẩy chậm scale 1,05→1,22, trôi nhẹ sang phải; ruy băng chương "Mở đầu" | `swoosh-core-01` lúc ảnh vào |
| c0-2 | 8,6–15,6 | Ảnh 01 tiếp | Máy trượt xuống vai, gáy (y +0,04), thêm lớp phát sáng đỏ rất nhẹ ở ngực (nhấp nháy chậm theo nhịp thở) | không |
| c0-3 | 15,9–25,5 | Ảnh 02 cây phế quản | Đẩy vào từ toàn cảnh; tới "COPD" hiện thẻ chữ lớn "Bệnh phổi tắc nghẽn mạn tính (COPD)" | `window-open-01` lúc hiện thẻ |
| c0-4 | 25,8–36,7 | 2D: lưới 6 biểu tượng (là gì · nguyên nhân · dấu hiệu · chẩn đoán · điều trị · cấp cứu) | Từng ô hiện theo lời (mỗi ô một cụm), ô đang nói sáng lên, các ô còn lại mờ 40% | `riser-soft-01` trước câu đầu; `pop-01` / `hard-pop-01` / `window-open-01` luân phiên cho 6 ô |
| c1-1 | 37,0–46,2 (0:37) | Ảnh 02 | Đẩy từ toàn cảnh xuống nhánh phế quản phải (scale 1,0→1,7, tâm (0,45; 0,55)); nhãn "Khí quản" (0,50; 0,12) lúc "khí quản", "Phế quản" (0,36; 0,42) lúc "cây phế quản", "Túi khí" gợi bằng chấm sáng cuối cảnh | `pop-01` mỗi nhãn |
| c1-2 | 46,5–55,5 | Ảnh 03 túi khí khoẻ | Đẩy vào chậm; lớp phát sáng hồng "thở" (nhấp theo hít/thở, chu kỳ 4 giây); nhãn "Túi khí (phế nang)" (0,52; 0,45) | `pop-01` |
| c1-3 | 55,8–66,8 | 2D: thẻ hai ngăn "Khí phế thũng" và "Viêm phế quản mạn tính", nền ảnh 02 làm tối 70% | Hai ngăn trượt vào lần lượt theo lời; câu "nhiều người có cả hai": hai ngăn nối bằng dấu "+" | `window-open-01`, `window-open-01` |
| c1-4 | 67,1–73,7 (1:07) | Ảnh 04 khí phế thũng (từ ảnh 03) + ô nhỏ góc trên trái ảnh 03 (ảnh nhỏ "Khoẻ mạnh") | Đẩy vào; nhãn "Thành túi khí bị phá" (0,45; 0,5) lúc "thành của nhiều túi khí", "Các túi gộp thành khoang lớn" (0,6; 0,4); ô nhỏ có viền trắng mảnh | `glass-metal-01` nhẹ ở nhãn đầu |
| c1-5 | 74,0–81,9 | Ảnh 05 mặt cắt phế quản viêm | Đẩy chậm vào lòng ống; ba nhãn: "Thành sưng, viêm" (0,25; 0,3), "Đờm đặc" (0,55; 0,55), "Lòng ống hẹp lại" (0,5; 0,5); lớp phát sáng đỏ ở thành ống | `pop-01`, `hard-pop-01`, `pop-01` |
| c1-6 | 82,2–88,4 | Ảnh 06 phổi bị căng | Lia từ trên xuống dưới (y −0,05→+0,05) theo "thở dốc"; nhịp phồng nhẹ lớp phủ | không |
| c1-7 | 88,7–99,4 (1:29) | Ảnh 06 tiếp | Kéo ra toàn cảnh (scale 1,25→1,05); không nhãn, không SFX quanh câu "chưa có cách chữa khỏi hẳn"; nguồn nhỏ "CDC; NHS" cuối cảnh | `chime-soft-01` khi hết chương (sau 2 giây câu cuối) |
| c2-1 | 99,7–107,5 (1:40) | Ảnh 07 đường thở có khói | Đẩy chậm vào lớp niêm mạc; nhãn "Lông chuyển" (0,4; 0,6) và "Hạt khói" (0,65; 0,35) | `swoosh-core-01` chuyển chương |
| c2-1 (phụ) | ~104–107 | 2D: hàng 4 biểu tượng người, 3 tô khói xám (hút/từng hút) và 1 để trống, góc phải dưới ảnh 07 | Hiện lúc "ba trong bốn"; nguồn "NHLBI (NIH)" | `tick-core-01` ×3 |
| c2-2 | 107,8–118,0 | Ảnh 07 tiếp | Lia chậm sang phải; không nhãn; không chữ (câu "không phải để trách ai" cần yên) | không |
| c2-3 | 118,3–127,9 | 2D: hàng 4 người (1 ô sáng "chưa từng hút") rồi thanh nửa "Toàn cầu: thuốc lá liên quan khoảng một nửa số ca" | Hàng người hiện trước, thanh nửa chạy từ 0 đến 50% theo lời "một nửa"; nguồn "NHLBI" | `tick-soft-01`, `thump-soft-01` ở mốc 50% |
| c2-4 | 128,2–137,7 | Ảnh 08 bếp củi, khói | Lia ngang từ phải sang trái theo luồng khói; nhãn "Khói bếp củi, than" (0,45; 0,3), "Bụi, hoá chất nơi làm việc" gợi bằng thẻ nhỏ góc dưới phải lúc "bụi hay hoá chất" | `pop-01` |
| c2-5 | 138,0–148,0 | 2D: ba ô "Di truyền (hiếm)", "Hen suyễn từ nhỏ", "Triệu chứng từ tuổi 40" | Ba ô hiện lần lượt, biểu tượng SVG đơn giản (chuỗi xoắn, hạt phấn/đường thở, lịch) | `window-open-01` ×3 |
| c2-6 | 148,4–157,2 (2:28) **NGHIÊM** | Ảnh 02 làm tối 70%, mờ nhẹ; thẻ số lớn "3,4 triệu" | Thẻ hiện một lần, đứng yên 2 giây rồi dịch lên nhẹ; phụ đề: "COPD: nguyên nhân tử vong thứ ba thế giới (2023)"; nguồn "Tổ chức Y tế Thế giới" | `thump-soft-01` một lần; nhạc hạ −2,5 dB (cả cảnh và 2 giây hai bên); không SFX khác |
| c2-7 | 157,5–173,5 | Ảnh 10 (bác sĩ nghe phổi, nhìn lưng bệnh nhân) làm tối 50% + thẻ số "4,2%" | Thẻ: "4,2% người từ 40 tuổi trở lên (Việt Nam, số liệu 2006–2007, công bố 2011)"; chú thích nhỏ "số liệu đã cũ"; nguồn "Báo Pháp Luật dẫn nghiên cứu trong nước" | `thump-soft-01` |
| c2-8 | 173,8–183,4 | 2D: hàng 10 người, vài người mờ dần kèm biểu tượng dấu hỏi nhỏ ("chưa biết mình có bệnh") | Mờ dần từng người theo lời "bị bỏ sót"; không số liệu | không |
| c3-1 | 183,7–192,9 (3:04) | Ảnh 01 (quay lại ông cụ) | Đẩy chậm từ phía sau; ruy băng chương "Những dấu hiệu nên để ý"; nhãn gợi ý "Do tuổi già?" (0,5; 0,35) lúc "tưởng đó là do tuổi già", biến mất ngay | `swoosh-core-01` |
| c3-2 | 193,2–199,0 | 2D lưới 2×2 "Dấu hiệu" mở: ô 1 "Khó thở khi gắng sức" sáng (biểu tượng người leo dốc) | Lưới giữ nguyên qua c3-3 và c3-4; ô nào đang nói thì sáng | `pop-01` |
| c3-3 | 199,3–206,9 | Lưới tiếp, ô 2 "Ho dai dẳng, có đờm" | | `hard-pop-01` |
| c3-4 | 207,2–211,8 | Lưới tiếp, ô 3 "Khò khè, tức ngực, mệt" và ô 4 "Hay nhiễm trùng ngực" | Hai ô hiện kế tiếp | `pop-01`, `pop-01` |
| c3-5 | 212,0–220,2 | 2D: thẻ "Đi khám nếu" 3 dòng: "Ho từ 3 tuần trở lên", "Khó thở khi làm việc nhẹ", "Hay nhiễm trùng phổi" (nguồn: NHS) | Dòng hiện theo lời, biểu tượng lịch ở dòng 1 | `window-open-01`, `tick-core-01` ×3 |
| c3-6 | 220,6–226,2 | Ảnh 10 | Đẩy vào lưng bệnh nhân, ống nghe; nhãn "Chỉ bác sĩ mới chẩn đoán được" (0,5; 0,75) cuối câu | `chime-soft-01` khi hết chương |
| c4-1 | 226,5–236,9 (3:46) | Ảnh 09 máy đo chức năng hô hấp | Đẩy chậm vào ống thổi; ruy băng chương "Chẩn đoán bằng cách nào"; nhãn "Ống thổi" (0,5; 0,5) lúc "một ống nối với máy" | `swoosh-core-01`, `pop-01` |
| c4-2 | 237,2–246,7 | 2D: đồ thị minh hoạ "khí thổi ra theo thời gian": hai đường cong, "Bình thường" (đi lên nhanh rồi nằm ngang) và "Đường thở hẹp" (đi lên chậm, luôn nằm dưới); trục đứng "Lượng khí đã thổi ra" | Hai đường vẽ dần; dòng chữ nhỏ "Sơ đồ minh hoạ, không phải số đo thật"; lúc "hít thuốc mở đường thở rồi đo lại" đường thứ hai nhích lên một chút | `tick-soft-01` |
| c4-3 | 247,0–257,3 | Đồ thị tiếp + thẻ "Giây đầu / tổng lượng khí thổi ra < 0,7" | Đánh dấu giây đầu tiên trên trục; thẻ hiện cuối cảnh; nguồn "Bộ Y tế, QĐ 2131/QĐ-BYT (2026)" | `window-open-01` |
| c4-4 | 257,6–268,9 | 2D 3 ô: "X-quang ngực", "Chụp cắt lớp", "Hỏi bệnh: hút thuốc, nghề nghiệp, gia đình" (biểu tượng SVG phổi mờ, lát cắt, bảng câu hỏi) | Ba ô hiện lần lượt; chú thích "tìm bệnh khác, không chẩn đoán COPD" | `pop-01` ×3 |
| c4-5 | 269,3–277,6 | 2D: thẻ "Hỏi bác sĩ về đo chức năng hô hấp nếu:" ba dòng "Từ 40 tuổi trở lên", "Từng hút thuốc hoặc hít khói bụi nhiều năm", "Hay ho hoặc khó thở" | Ba dòng tick lần lượt | `tick-core-01` ×3 |
| c5-1 | 277,9–286,9 (4:38) | Ảnh 13 hai người lớn tuổi đi dạo | Đẩy chậm từ xa, ánh sáng ấm; ruy băng chương "Điều trị và sống chung với COPD" | `harp-sweep-01` chuyển chương |
| c5-2 | 287,2–298,5 | 2D: biểu tượng điếu thuốc gạch chéo kèm bàn tay nâng đỡ | Hiện chậm; nhãn "Bỏ thuốc: việc chính để cải thiện COPD (NHS)" | `pop-01` |
| c5-3 | 298,8–308,6 | Ảnh 11 ống hít, làn sương | Đẩy vào làn sương; nhãn "Mở rộng đường thở" (0,6; 0,45), "Nhờ bác sĩ chỉ cách dùng" (0,3; 0,7) | `pop-01` ×2 |
| c5-4 | 308,9–317,7 | 2D 3 ô "Tập luyện", "Học về bệnh", "Kỹ thuật thở" + dòng "Ở Anh thường 6 đến 8 tuần (NHS)" | Ba ô lần lượt; thanh thời gian 6–8 tuần chạy dưới | `snap-fit-01` ×3 |
| c5-5 | 318,1–330,4 | 2D 3 ống tiêm "Cúm", "COVID", "Phế cầu" + dòng "Hỏi bác sĩ về lịch tiêm" | Mỗi ống hiện theo từ khoá | `pop-01` ×3 |
| c5-6 | 330,7–342,9 | Ảnh 13 làm tối 55% + lưới 4 biểu tượng: "Tránh khói, bụi", "Ở trong nhà khi ô nhiễm", "Vận động", "Rau quả, cá" | Lưới hiện theo lời, ảnh nền trôi nhẹ | `tick-soft-01` ×4 |
| c5-7 | 343,1–353,4 | 2D: bình oxy, kèm ngọn lửa và điếu thuốc bị gạch chéo | Biểu tượng gạch chéo hiện lúc "không bao giờ hút thuốc hoặc để lửa"; nhãn "Oxy dễ cháy" | `hard-pop-01`; không SFX vui |
| c6-1 | 353,8–364,0 (5:54) | Ảnh 05 phế quản viêm, góc khác (lia từ trái sang phải) | Lớp phát sáng đỏ nhấp nháy chậm; nhãn "Đờm vàng, xanh" (0,5; 0,55) lúc "đờm chuyển màu"; ruy băng chương "Khi nào đi khám, khi nào cấp cứu" | `swoosh-core-01` |
| c6-2 | 364,3–370,6 | 2D 4 ô "Nhiễm trùng phổi", "Cảm lạnh, cúm", "Khói, mùi nồng", "Không khí lạnh, ô nhiễm" | Hiện nhanh theo lời | `pop-01` ×4 |
| c6-3 | 371,0–381,2 | Ảnh 10 | Lia chậm; thẻ nhỏ "Hỏi trước bác sĩ: kế hoạch xử trí đợt bùng phát" lúc "hỏi bác sĩ từ trước" | `window-open-01` |
| c6-4 | 381,5–392,3 (6:21) **NGHIÊM** | Ảnh 12 móng tay xanh bên trái; bên phải danh sách 5 dấu hiệu viền đỏ, tiêu đề "Gọi 115" | Dòng 2 ("Môi, móng tay xanh hoặc xám") sáng lúc nói, ảnh 12 đẩy vào đầu ngón tay; 5 dòng hiện theo lời: khó thở nhiều/không nói nổi; môi, móng tay xanh hoặc xám; lú lẫn; tức ngực, đau lan; tim đập rất nhanh | `thump-soft-01` một lần ở tiêu đề; nhạc hạ −2,5 dB |
| c6-5 | 392,5–401,9 | 2D: xe cấp cứu và xe máy bị gạch chéo; dòng "Gọi 115 · Đừng tự chạy xe đưa đi" | Hai biểu tượng hiện theo lời | `hard-pop-01` |
| c7-1 | 402,2–408,7 (6:42) | Ảnh 01 | Kéo ra từ cận cảnh về toàn cảnh (scale 1,25→1,05), nhịp chậm hơn c0-1; ruy băng chương "Lời kết" | `harp-sweep-01` |
| c7-2 | 409,0–417,5 | Ảnh 09 | Đẩy chậm vào máy đo; nhãn "Đo chức năng hô hấp" (0,5; 0,55) | `pop-01` |
| c7-3 | 417,8–426,4 | Ảnh 13 | Lia từ trái sang phải theo hai người đi; ba biểu tượng nhỏ lúc "thuốc", "tránh khói bụi", "tiêm vắc-xin" | `tick-core-01` ×3 |
| c7-4 | 426,6–434,0 | Ảnh 13 tiếp | Đẩy chậm vào hai bóng người; nhãn "Bác sĩ hỗ trợ bỏ thuốc" (0,45; 0,6) | `chime-02` nhẹ |
| c7-5 | 434,4–440,4 | Ảnh 13 tiếp | Kéo ra; biểu tượng chia sẻ góc phải | `sparkle-02` nhẹ |
| c7-6 | 440,6–449,4 | 2D: khung kết thương hiệu "Hiểu Đúng Y Khoa", dòng "Thông tin chỉ để tham khảo, không thay thế tư vấn của bác sĩ", câu "Follow để hiểu rõ hơn về cơ thể mình nhé!" | Hiện cùng phụ đề; khung kết không tính vào giới hạn nền trống | `bell-low-01` hoặc `swell-heaven-01` sting kết |

## Nhạc (docs/video-nhac-sfx.md)

Bài mới vào trước đầu chương 1,2 giây; bài trước mờ dần chéo 1,5 giây. Mức riêng từng bài đã chuẩn hoá sẵn.

| Chương | Đoạn (giây) | Bài | Giấy phép |
|---|---|---|---|
| 0–1 | 0–98,5 | `soaring` (chính) | CC BY 4.0, Kevin MacLeod, ghi một dòng trong caption |
| 2 | 98,5–182,5 | `vastness` (88 giây, đủ dài) | Mixkit, không ghi công |
| 3 | 182,5–225,3 | `down-the-river` | Mixkit |
| 4 | 225,3–276,7 | `hazy-after-hours` | Mixkit |
| 5 | 276,7–352,6 | `just-keep-walking` (100 giây) | Mixkit |
| 6 | 352,6–401,0 | `sci-fi-game`, hạ 2,5 dB ở c6-4 và c6-5 | Mixkit |
| 7 | 401,0–449,4 | `digital-clouds` (kết, 67 giây) | Mixkit |

- Bài chính `soaring` không trùng bài chính của V035–V042 (hazy-after-hours, late-night-radio, sci-fi-game, pop-06, mystery-bazaar) và không trùng bài chính của V043–V055 đã nhận trong `.nhac-da-chon.txt`. Các bài chương khác đã xuất hiện ở V035–V042 (hầu hết catalog đã dùng), nhưng không phải bài chính của hai video liền trước/sau.
- Chương 2 dùng `vastness` thay vì `hazy-after-hours` vì `hazy-after-hours` chỉ dài 72 giây, ngắn hơn chương (84 giây).

## Ảnh khó cần vẽ thử trước (`--live --limit 3`)

1. **06-phoi-bi-cang**: phổi căng + cơ hoành phẳng, phân thùy trái 2, phải 3; dễ sai tỉ lệ hoặc số thùy.
2. **04-khi-phe-thung** (dùng `from` 03): túi khí gộp thành khoang lớn; dễ chỉ ra ảnh túi khí vỡ nát kiểu gore hoặc không đổi gì so với 03. Cần vẽ 03 trước.
3. **09-do-chuc-nang-ho-hap**: thiết bị y tế bịa (máy, ống, nút), dễ có chữ trên máy.
4. **05-viem-phe-quan-man** và **12-mong-tay-xanh**: nhóm thứ hai (mặt cắt thành ống, màu xanh xám da tay phải tinh tế), thử khi còn ngân sách.

Ước tính chi phí (`node scripts/tao-anh.mjs V045 --dry-run`, không nạp `.env`, không gọi mạng): 12 ảnh batch (không `from`) 0,2105 USD; thêm ảnh 04 (sửa từ 03) khoảng 0,02 USD; **tổng khoảng 0,23 USD**, dưới trần 2 USD. Vẽ trực tiếp (`--live`) giá gấp đôi, khoảng 0,45 USD cho 13 ảnh.
