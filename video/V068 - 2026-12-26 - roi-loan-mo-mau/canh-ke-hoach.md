# V068 Rối loạn mỡ máu: kế hoạch cảnh (chưa dựng code)

Khổ ngang 1920x1080. Độ dài giọng **thật**: 508,3 giây (08:28), 1.856 chữ, 41 cảnh, 8 chương, đọc từ `public/roi-loan-mo-mau/timeline.json` sau `npm run voice -- V068` (giọng VieNeu Ngọc Linh, đã gồm khoảng nghỉ). Mốc trong bảng dưới là mốc thật của lần đọc này; **nếu sửa lời hoặc đọc lại giọng thì mốc đổi**, dựng thật dùng `makeTimeline`, đừng dán số trong file này vào code.

Quy ước: "ảnh NN" là ảnh AI trong `anh.json` (cảnh `CanhAnh`, mọi ảnh có thẻ "Ảnh minh họa"); "2D" là sơ đồ, nhãn, thẻ chữ, lưới biểu tượng dựng bằng Remotion (`khuon-lai.tsx`, `bieu-tuong.tsx`); điểm nhãn là phân số khung (x/y) hoặc `coords="anh"`. Đánh số kiểu "Bước"/"Týp", không dùng "Bản". Mỗi ảnh tối đa 2 cảnh liền nhau (xen cảnh 2D hoặc ảnh khác). Chủ đề tim mạch, không phải ung thư; dùng SFX nhẹ. Cảnh **N** (số tử vong tim mạch ở c3-4) là chỗ nghiêm nhất: trong 2 giây trước và sau, không SFX, nhạc hạ nhẹ.

Mọi tên số liệu đều lấy từ `NGUON.md` cùng thư mục; thẻ số nào chưa được bác sĩ xác nhận (mục "Cần bác sĩ xác nhận" trong `NGUON.md`) **làm thành lớp riêng có thể tắt**.

## Mở đầu mạnh (ứng viên, chủ kênh duyệt)

`<CanhAnh moDau>` ở c0-1 (0,55 giây khung cận, cắt sang khung rộng) kèm `<MoDauManh>` chữ to 1,9 giây đầu (≤ 7 từ): **"Mỡ máu cao: sao không đau?"** (6 từ). Phương án dự phòng: "Chỉ xét nghiệm mới biết" (5 từ). Không giật gân, không tên người. Nhãn và chip của cảnh đầu hiện sau 2 giây.

## Danh sách chương cho YouTube (từ `timeline.json`)

```
00:00 Mở đầu
00:36 Mỡ máu là gì
01:25 LDL, HDL và triglyceride bằng lời đời thường
02:45 Mỡ máu và xơ vữa động mạch
03:52 Không triệu chứng, vậy khi nào xét nghiệm
05:14 Vì sao mỡ máu tăng, và lối sống
06:26 Thuốc statin và vì sao không tự ngưng
07:51 Lời kết
```

## Nhạc nền theo chương

Toàn bộ **CC0 có tệp trong repo**, không có dòng ghi công trong caption. Chưa ai nghe thử nhóm bài này cho video này: nghe trên loa điện thoại trước khi chốt. Dùng `MixChuong` (chéo dần 1,5 giây), bài mới vào trước đầu chương 1,2 giây. Bài chính của video: `another-august`; khác bài chính của V054 (`scp-x6x-hopes`), V056 (`budding-of-consciousness`) và của hai video còn lại trong lô V067–V069.

| Chương | Từ | Bài | Giấy phép / ghi chú |
|---|---|---|---|
| 0 Mở đầu, 1 Mỡ máu là gì | 00:00 | `november-snow` | CC0 (240 giây; downtempo lặng); bài chính |
| 2 LDL, HDL, triglyceride | 01:25 | `another-august` | CC0 (tĩnh lặng, hợp phần giải thích số liệu) |
| 3 Mỡ máu và xơ vữa | 02:45 | `deep-blue-ambient-piano` | CC0 (trầm, piano rộng); `dips` hạ ở c3-3 và c3-4 |
| 4 Không triệu chứng, khi nào xét nghiệm | 03:52 | `lifewave-2k` | CC0 (pad piano ấm, nhẹ) |
| 5 Vì sao tăng, và lối sống | 05:14 | `synthwave-421k` | CC0 (pad đều, thư giãn, tích cực nhẹ) |
| 6 Thuốc statin | 06:26 | `vaporware` | CC0 (piano và pad nhẹ; giải thích) |
| 7 Lời kết | 07:51 | `serenade-guitar` | CC0 (guitar ấm, thanh bình; đủ dài cho bài kết) |

Kiểm tra trước khi chốt: bài chính của video đăng liền trước (V067) phải khác `another-august`. Nhóm CC0 có tệp trong repo và chưa bị V062–V066 dùng chỉ còn 9 bài (V056 và V062–V066 đã lấy phần lớn), nên ba video trong lô này **dùng lại bài ở chương phụ** (không phải bài chính), mỗi bài 2–3 lần, không bao giờ hai lần trong cùng một video, và không bài nào thuộc danh sách V062–V066 đã dùng (sci-fi-game, digital-clouds, pop-06, just-keep-walking, vastness, icy-realm, hazy-after-hours, a-new-town, handel-la-paix). Muốn khác hơn nữa thì thêm bài CC-BY trong danh mục (phải ghi công trong caption) theo `docs/video-nhac-sfx.md`.

## Cảnh theo mốc giây (thật)

### Chương 0: Mở đầu (00:00)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c0-1 | 0,0–8,4 | Mỡ máu cao không đau, không ngứa, cũng không làm bạn mệt. Nó có thể âm thầm… | ảnh 01 | `moDau`: cận mặt cắt mạch máu 0,55 giây rồi lùi ra; `MoDauManh` chữ to 1,9 giây đầu. Sau giây 2: máy đẩy chậm, nhạc vào nhỏ. | - |
| c0-2 | 8,7–25,6 | Mỡ máu là gì? LDL, HDL và triglyceride khác nhau thế nào? Vì sao mỡ máu cao… | ảnh 01 | Đẩy vào, năm thẻ chữ theo năm câu hỏi: "Mỡ máu là gì?", "LDL, HDL, triglyceride?", "Liên quan tim, đột quỵ?", "Ai nên xét nghiệm?", "Thuốc dùng ra sao?" (`LuoiThe`). | tick-soft-01 mỗi thẻ |
| c0-3 | 25,9–35,7 | Và một tin tốt: mỡ máu là một trong những yếu tố nguy cơ mà chúng ta có thể… | ảnh 18 | Cửa sổ, bàn ăn sáng, tông ấm, trôi chậm. Thẻ nhỏ: "Mỡ máu kiểm soát được: lối sống và, khi cần, thuốc". | window-open-01 |

### Chương 1: Mỡ máu là gì (00:36)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c1-1 | 36,0–46,3 | Mỡ máu là cách gọi quen thuộc của các chất béo lưu thông trong máu, chủ yếu… | ảnh 16 | Ruy băng chương. Ảnh 16 (ống máu quay ly tâm). Nhãn gạch nối: "Cholesterol", "Triglyceride"; thẻ nhỏ "Rối loạn lipid máu". | window-open-01 |
| c1-2 | 46,6–64,3 | Cholesterol không phải là chất xấu hoàn toàn. Nó có trong mọi tế bào của cơ… | ảnh 12 | Ảnh 12 (bữa cơm: trứng, thịt, phô mai) làm nền mờ. Ba chip biểu tượng nét mảnh: hormone, vitamin D, chất hỗ trợ tiêu hoá; thẻ "Cơ thể tự làm đủ" rồi "Thức ăn thêm vào". | tick-soft-01 ba chip |
| c1-3 | 64,6–74,6 | Triglyceride là một loại chất béo trong máu mà cơ thể dùng làm năng lượng.… | ảnh 15 | Ảnh 15 (nước ngọt, đường). Thanh cân 2D: "Năng lượng nạp vào > đốt" → "Triglyceride dễ tăng". | tick-soft-01 |
| c1-4 | 74,9–84,9 | Vì chất béo không hoà tan trong máu, cholesterol được chở đi trong những hạt… | ảnh 03 | Ảnh 03 (hạt lipoprotein chở cholesterol). Nhãn: "Lipoprotein", "Chất béo + đạm"; hai chip lớn "LDL", "HDL" hiện cuối cảnh. | window-open-01 |

### Chương 2: LDL, HDL và triglyceride bằng lời đời thường (01:25)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c2-1 | 85,2–99,9 | Hãy hình dung mạch máu là con đường, còn lipoprotein là những chiếc xe chở… | ảnh 03 | Ảnh 03 đẩy chậm. Sơ đồ 2D: đường (mạch) – xe chở cholesterol; xe "LDL" bỏ lại cholesterol ở thành mạch (điểm nhãn ~0,6/0,5). Thẻ "LDL: cholesterol xấu". | tick-soft-01 |
| c2-2 | 100,2–115,4 | HDL thì giống xe thu gom: đưa bớt cholesterol thừa trở về gan để thải đi. Vì… | 2D | Sơ đồ 2D nền tối (nghỉ ảnh): xe thu gom "HDL" đưa cholesterol về gan. Thẻ "HDL cao: nguy cơ tim và đột quỵ thấp hơn (CDC)" và "Đừng nhìn riêng một chỉ số". | tick-soft-01 |
| c2-3 | 115,7–132,1 | Theo MedlinePlus của Thư viện Y khoa Quốc gia Hoa Kỳ, ở người trưởng thành,… | ảnh 06 | Ảnh 06 mờ làm nền + bảng 2D "mg/dL": "Toàn phần < 200", "LDL < 100", "HDL ≥ 60 tốt nhất; < 40 (nam), < 50 (nữ) thấp". Nguồn: "MedlinePlus". Mỗi dòng hiện theo lời. | tick-soft-01 mỗi dòng |
| c2-4 | 132,4–143,1 | Với triglyceride: dưới một trăm năm mươi là bình thường. Từ một trăm năm mươi… | 2D | Bảng 2D triglyceride: ba thanh màu dịu: "< 150 bình thường", "150–199 cận cao", "≥ 200 cao". Nguồn: "MedlinePlus". | tick-soft-01 ba lần |
| c2-5 | 143,4–155,9 | Một lưu ý thực tế: ở Việt Nam, nhiều phiếu xét nghiệm ghi theo đơn vị… | ảnh 06 | Ảnh 06 giữ. Thẻ lớn "mmol/L ≠ mg/dL"; dòng "Xem cột khoảng tham chiếu trên phiếu" (biểu tượng phiếu xét nghiệm 2D, không hiện số thật). | window-open-01 |
| c2-6 | 156,2–165,3 | Mục tiêu cụ thể của từng người do bác sĩ đặt, tuỳ nguy cơ tim mạch tổng thể:… | ảnh 14 | Ảnh 14 (cân sức khoẻ). Năm chip yếu tố: tuổi, huyết áp, tiểu đường, hút thuốc, tiền sử tim/đột quỵ; thẻ "Mục tiêu do bác sĩ đặt". | tick-soft-01 năm lần |

### Chương 3: Mỡ máu và xơ vữa động mạch (02:45)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c3-1 | 165,6–179,5 | Vì sao người ta quan tâm đến mỡ máu như vậy? Vì nó liên quan đến xơ vữa động… | ảnh 01 | Ruy băng chương. Chéo ảnh 01 (mạch bình thường) sang ảnh 02 (mảng xơ vữa) khi nói "tích tụ rồi cứng lại". Nhãn: "Mảng bám", "Lòng mạch hẹp dần". | window-open-01 |
| c3-2 | 179,8–191,9 | Nếu bạn đã xem video về mảng xơ vữa trên kênh, thì đây là phần tiếp nối. Theo… | ảnh 02 | Ảnh 02 giữ. Chip tiếp nối: "Video về mảng xơ vữa trên kênh" (chỉ hiện nếu video đó đã đăng trước V068, nếu chưa thì tắt chip này). Ba yếu tố: "Cholesterol cao", "Thói quen sống", "Gen". Nguồn: "NHLBI". | tick-soft-01 ba lần |
| c3-3 | 192,2–200,4 | Khi mạch hẹp hoặc bị tắc, máu mang oxy đến tim, não và các cơ quan giảm đi.… | ảnh 08 | Chéo ảnh 08 (tim, động mạch vành) → ảnh 09 (mạch máu não). Nhãn nhỏ: "Đau thắt ngực / nhồi máu cơ tim", "Đột quỵ". Hoạt ảnh chậm, màu dịu. `dips` hạ nhạc. | - (im) |
| c3-4 **N** | 200,7–213,0 | Theo Tổ chức Y tế Thế giới, bệnh tim mạch là nguyên nhân gây tử vong hàng đầu… | 2D | Thẻ số lớn nền tối, nét mảnh: "~19,8 triệu ca tử vong tim mạch (2022)", "85% do nhồi máu cơ tim và đột quỵ". Nguồn trên hình: "WHO". Chữ hiện chậm, không nảy. Tắt hẳn trước cảnh sau. | - (im, 2 giây trước và sau) |
| c3-5 | 213,3–222,9 | Xơ vữa phát triển rất chậm, qua nhiều năm, và mảng bám có thể bắt đầu hình… | ảnh 02 | Ảnh 02 sáng lại; thanh thời gian 2D "Nhiều năm" dịch dần: "Từ thời trẻ" → "Xơ vữa" → "Triệu chứng muộn". | tick-soft-01 |
| c3-6 | 223,2–232,3 | Tin tốt là phần lớn mọi người có thể phòng ngừa hoặc làm chậm xơ vữa bằng lối… | ảnh 18 | Chéo sang ảnh 18 sáng ấm. Thẻ "Lối sống lành mạnh: phòng hoặc làm chậm xơ vữa" và "Lối sống + thuốc: có thể giảm bớt". | chime-soft-01 |

### Chương 4: Không triệu chứng, vậy khi nào xét nghiệm (03:52)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c4-1 | 232,7–241,9 | Mỡ máu cao thường không gây triệu chứng. Theo NHS của Anh, bạn chỉ biết được… | ảnh 06 | Ruy băng chương. Ảnh 06 (ống máu) + thẻ lớn "Chỉ biết bằng xét nghiệm máu" (nguồn "NHS"). Biểu tượng người khoẻ + dấu "?". | window-open-01 |
| c4-2 | 242,2–255,7 | Xét nghiệm gọi là bộ mỡ máu, hay lipid profile, đo cholesterol toàn phần,… | ảnh 16 | Ảnh 16. Bốn ô 2D: "Cholesterol toàn phần", "LDL", "HDL", "Triglyceride" (tên "bộ mỡ máu"). Nhãn nhỏ: "Có thể cần nhịn ăn 8–12 giờ; hỏi trước". | tick-soft-01 bốn ô |
| c4-3 | 256,0–268,4 | Vậy ai nên xét nghiệm, và bao lâu một lần? Theo CDC Hoa Kỳ, người trưởng… | ảnh 17 | Ảnh 17 (thẻ hẹn khám trên bàn làm việc). Hai thẻ tần suất: "Mỗi 4–6 năm (CDC)" và "20–65 tuổi: khoảng 5 năm (MedlinePlus)". | tick-core-01 mỗi thẻ |
| c4-4 | 268,6–284,3 | Cần kiểm tra thường xuyên hơn nếu bạn có tiểu đường, bệnh tim, huyết áp cao,… | ảnh 12 | Ảnh 12 (bữa cơm gia đình) mờ làm nền. Danh sách tick: "Tiểu đường", "Bệnh tim", "Huyết áp cao", "Gia đình có người bệnh tim hoặc mỡ máu cao"; thẻ "Nam 45–65, nữ 55–65: 1–2 năm/lần". | tick-core-01 mỗi dòng |
| c4-5 | 284,6–296,1 | Trẻ em cũng cần được kiểm tra ít nhất một lần ở tuổi chín đến mười một, và… | 2D | Thanh tuổi 2D nền tối: hai mốc "9–11 tuổi" và "17–21 tuổi" (CDC); dòng nhỏ "Sớm hơn nếu gia đình có mỡ máu cao di truyền". | tick-soft-01 hai lần |
| c4-6 | 296,4–314,1 | Ở Việt Nam, một phân tích dữ liệu điều tra yếu tố nguy cơ bệnh không lây của… | 2D | Biểu đồ cột 2D ba mốc: "2010: ~4,5%", "2015: ~10,3%", "2020: ~15,6%". Dòng nhỏ: "Người 25–64 tuổi có cholesterol cao hoặc đang dùng thuốc; điều tra yếu tố nguy cơ bệnh không lây, Bộ Y tế (STEPS Việt Nam)". Cột hiện chậm. | thump-soft-01 một lần (cột cuối) |

### Chương 5: Vì sao mỡ máu tăng, và lối sống (05:14)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c5-1 | 314,4–327,2 | Mỡ máu tăng thường do nhiều lý do cùng lúc. Theo NHS và MedlinePlus, đó có… | ảnh 04 | Ruy băng chương. Ảnh 04 (đồ chiên rán, mỡ) + năm biểu tượng: chất béo bão hoà, ít vận động, thừa cân, thuốc lá, rượu bia. | window-open-01, tick-soft-01 |
| c5-2 | 327,5–338,4 | Có người ăn uống rất lành mạnh mà cholesterol vẫn cao vì di truyền. Một số… | ảnh 14 | Ảnh 14. Thẻ "Di truyền có thể làm cholesterol cao dù ăn lành mạnh". Năm biểu tượng bệnh/thuốc: tiểu đường kiểm soát kém, tuyến giáp, gan, thận, một số thuốc. | tick-soft-01 |
| c5-3 | 338,7–350,5 | Với triglyceride, các thay đổi hay giúp ích là kiểm soát cân nặng, vận động… | ảnh 15 | Ảnh 15 mờ nền. Danh sách tick: "Kiểm soát cân nặng", "Vận động đều", "Không hút thuốc", "Hạn chế đường, đồ tinh chế, rượu bia". | tick-core-01 mỗi dòng |
| c5-4 | 350,8–364,1 | Về ăn uống, hãy giảm chất béo bão hoà, có nhiều trong mỡ động vật, bơ, phô… | ảnh 05 | Ảnh 05 (cá, rau, hạt, ngũ cốc). Hai cột 2D: "Giảm: mỡ động vật, bơ, phô mai, kem, đồ chiên, dầu cọ, dầu dừa" và "Tăng: cá béo, rau, trái cây, hạt, ngũ cốc nguyên hạt" (không nêu tên nhãn hàng). | tick-soft-01 hai lần |
| c5-5 | 364,4–375,3 | Về vận động, NHS khuyên ít nhất một trăm năm mươi phút mỗi tuần ở mức vừa… | ảnh 07 | Ảnh 07 (giày thể dục buổi sáng). Thẻ số "150 phút/tuần, mức vừa phải" kèm ba biểu tượng: đi bộ nhanh, bơi, đạp xe. Nguồn: "NHS". | tick-core-01 |
| c5-6 | 375,6–385,7 | Bỏ thuốc lá, hạn chế rượu bia, và giữ cân nặng hợp lý cũng giúp. Thay đổi lối… | ảnh 13 | Ảnh 13 (điếu thuốc bẻ đôi) rồi chéo ảnh 14. Ba chip: "Bỏ thuốc lá", "Hạn chế rượu bia", "Giữ cân hợp lý"; thẻ "Cần thời gian; kiểm tra lại theo lịch hẹn". | tick-soft-01 |

### Chương 6: Thuốc statin và vì sao không tự ngưng (06:26)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c6-1 | 386,0–396,4 | Nếu thay đổi lối sống chưa đủ, bác sĩ có thể kê thuốc. Nhóm thuốc phổ biến… | ảnh 10 | Ruy băng chương. Ảnh 10 (viên thuốc, ly nước). Thẻ "Statin: nhóm thuốc phổ biến"; dòng nhỏ "Không nêu tên thuốc: bác sĩ chọn thuốc và liều". Không hộp thuốc, không nhãn hàng. | window-open-01 |
| c6-2 | 396,8–407,2 | Statin làm cơ thể sản xuất ít cholesterol hơn, giúp ngăn cholesterol tích tụ… | ảnh 10 | Giữ ảnh 10, đẩy chậm. Sơ đồ 2D: "Gan" làm ra ít cholesterol hơn → "Ít tích tụ ở thành mạch". Nhãn nhỏ "1 viên mỗi ngày, thường dùng lâu dài (NHS)". | tick-soft-01 |
| c6-3 | 407,5–421,2 | Thuốc thường được cân nhắc cho người có nguy cơ tim mạch cao, như người tiểu… | 2D | Nền 2D tối: bốn ô nhóm nguy cơ cao: tiểu đường, bệnh thận mạn, mỡ máu cao di truyền, đã từng bệnh tim mạch. Thẻ "Quyết định theo nguy cơ tổng thể, không chỉ một con số". | tick-soft-01 bốn lần |
| c6-4 | 421,5–434,6 | Tác dụng phụ có thể gặp gồm đau đầu, chóng mặt, buồn nôn, mệt, đầy hơi, táo… | ảnh 10 | Ảnh 10 mờ nền. Danh sách chip tác dụng phụ (đau đầu, chóng mặt, buồn nôn, mệt, đầy hơi, táo bón/tiêu chảy, đau cơ, khó ngủ); cuối cảnh thẻ "Báo bác sĩ sớm, nhất là đau cơ nhiều". Giọng trấn an: "có thể đổi thuốc hoặc liều". | tick-soft-01 (nhẹ) |
| c6-5 | 434,9–447,4 | Một số lưu ý khác: bưởi và nước ép bưởi có thể làm tăng tác dụng phụ của một… | 2D | 2D nền tối: thẻ "Bưởi, nước ép bưởi: hỏi bác sĩ/dược sĩ" và thẻ "Mang thai hoặc dự định mang thai: không dùng, báo bác sĩ" (biểu tượng nét mảnh). | window-open-01 |
| c6-6 | 447,7–461,3 | Và điều quan trọng nhất: đừng tự ngưng thuốc, đừng tự tăng giảm liều, kể cả… | ảnh 11 | Ảnh 11 (hộp chia thuốc theo tuần). Vòng cấm đỏ dịu cạnh ba dòng: "Không tự ngưng", "Không tự tăng giảm liều", "Dù thấy khoẻ hoặc xét nghiệm đã đẹp"; "Hỏi bác sĩ/dược sĩ trước khi dừng" (NHS). | bell-low-01 một lần (nhẹ) |
| c6-7 | 461,6–471,3 | Ngoài statin còn có những thuốc khác, và có thể phối hợp, tuỳ từng người.… | ảnh 11 | Giữ ảnh 11. Thẻ "Có thể phối hợp thuốc khác, tuỳ người", "Không thay thuốc đã kê bằng sản phẩm quảng cáo", "Vẫn giữ lối sống lành mạnh". | tick-core-01 ba lần |

### Chương 7: Lời kết (07:51)

| Cảnh | Mốc (giây) | Lời (trích) | Hình | Chuyển động, nhãn | SFX |
|---|---|---|---|---|---|
| c7-1 | 471,6–483,4 | Tóm lại, mỡ máu cao không có triệu chứng nhưng làm tăng nguy cơ xơ vữa, nhồi… | ảnh 18 | Ruy băng chương. Ảnh 18. Ba chip: "LDL cao: cần hạ", "HDL cao: có lợi", "Triglyceride cao: nên kiểm soát". | harp-sweep-01 (chuyển chương) |
| c7-2 | 483,7–492,6 | Cách duy nhất để biết là xét nghiệm máu. Ăn uống, vận động và bỏ thuốc lá… | ảnh 07 | Ảnh 07 (giày buổi sáng). Danh sách tick: "Xét nghiệm máu: cách duy nhất", "Ăn uống, vận động, bỏ thuốc lá", "Thuốc: đúng và đều, không tự ngưng". | tick-core-01 mỗi dòng |
| c7-3 | 492,9–508,3 | Nếu bạn chưa bao giờ xét nghiệm mỡ máu, hoặc đã lâu rồi, đây là lúc hợp lý để… | ảnh 17 | Ảnh 17 mờ → màn kết `ManKetRuou`. "Follow để hiểu rõ hơn về cơ thể mình nhé!" hiện đúng lúc đọc; dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ". Tên page "Hiểu Đúng Y Khoa", không tên bác sĩ. Nhãn "Ảnh minh họa" ở mọi ảnh AI. | chime-soft-01 + swell-heaven-01 |

## Ảnh AI theo đoạn lời

| Ảnh | Dùng ở cảnh | Ghi chú |
|---|---|---|
| 01-mach-mau-cat-ngang.png | c0-1, c0-2, c3-1 | tạo mới |
| 02-mang-xo-vua.png | c3-1, c3-2, c3-5 | vẽ từ ảnh 01 (ảnh sửa, giữ nguyên khung và màu) |
| 03-hat-lipoprotein.png | c1-4, c2-1 | tạo mới |
| 04-thuc-an-chien-ran-mo.png | c5-1 | tạo mới |
| 05-ca-rau-hat-ngu-coc.png | c5-4 | tạo mới |
| 06-ong-mau-xet-nghiem.png | c2-3, c2-5, c4-1 | tạo mới |
| 07-giay-the-duc-buoi-sang.png | c5-5, c7-2 | tạo mới |
| 08-tim-dong-mach-vanh.png | c3-3 | tạo mới |
| 09-mach-mau-nao.png | c3-3 | tạo mới |
| 10-vien-thuoc-ly-nuoc.png | c6-1, c6-2, c6-4 | tạo mới |
| 11-hop-chia-thuoc-tuan.png | c6-6, c6-7 | tạo mới |
| 12-bua-com-gia-dinh.png | c1-2, c4-4 | tạo mới |
| 13-dieu-thuoc-gay-doi.png | c5-6 | tạo mới |
| 14-can-suc-khoe-thuoc-day.png | c2-6, c5-2, c5-6 | tạo mới |
| 15-nuoc-ngot-duong.png | c1-3, c5-3 | tạo mới |
| 16-ong-mau-ly-tam.png | c1-1, c4-2 | tạo mới |
| 17-the-hen-kham-ban-lam-viec.png | c4-3, c7-3 | tạo mới |
| 18-cua-so-bang-trai-cay-sang.png | c0-3, c3-6, c7-1 | tạo mới |

Ước tính chi phí ảnh: 17 ảnh tạo mới × 0,0174 + 1 ảnh sửa × 0,0236 ≈ 0,32 USD (batch, chất lượng medium, 1536x1024; `node scripts/tao-anh.mjs V068 --dry-run` cho giá chính xác theo `video/gia-anh.json`), trần 2 USD. Ảnh sửa phải chờ ảnh gốc xong. Sau khi có ảnh: `scripts/tao-do-sau.py` để tạo `.sau.png` (parallax). **Chưa vẽ ảnh nào**: việc vẽ do phiên điều phối giữ khoá API.


## Nhịp cảnh bản 2

Lý do: chủ kênh phản hồi video dài nhịp chậm, ít hình. Bản 2 giữ nguyên giọng, kịch bản, mốc thời gian và nhạc; chỉ dựng lại hình.

- Cảnh không còn gắn với ranh giới đoạn lời: toàn bộ video là một dãy 138 khung hình cắt theo mốc từ (`cut(id, từ, lần)` trong `canh-lai/chung.tsx`), mỗi khung một ảnh riêng ứng với câu hoặc ý đang nói.
- Trung vị 3,7 giây một khung, khung dài nhất 7,0 giây (trừ khung cuối có màn kết 8,7 giây). Ảnh chiếm nhiều nhất là ảnh 08 (25 giây, 5,0% thời lượng).
- Mỗi khung: ảnh rõ nét một phía (chủ thể lệch phải), thẻ chữ ở cột trái. Nhiều thẻ trong một câu thì ảnh phía sau đổi theo từng ý (4–5 giây). Ảnh chuyển động bằng đẩy máy, xoay nhẹ và thị sai theo bản đồ sâu.
- Giữ nguyên toàn bộ chữ, con số và dòng nguồn của bản 1. "Nam 45–65, nữ 55–65" tách thành hai thẻ.
- Ảnh mới: 56 ảnh (19–74), vẽ một mẻ; ảnh 64 vẽ lại một lần vì lộ mặt nghiêng. Không dùng ảnh `from`. Chi phí ảnh mới 0,9886 USD, tổng V068 1,3074 USD.
- Bảng khung (số thứ tự, giây bắt đầu, độ dài giây, ảnh):

| # | Bắt đầu | Dài | Ảnh |
|---|---|---|---|
| 0 | 0.00 | 3.13 | 01-mach-mau-cat-ngang.png |
| 1 | 3.13 | 2.37 | 19-gio-cat.png |
| 2 | 5.50 | 3.06 | 06-ong-mau-xet-nghiem.png |
| 3 | 8.56 | 1.36 | 16-ong-mau-ly-tam.png |
| 4 | 9.92 | 4.01 | 03-hat-lipoprotein.png |
| 5 | 13.93 | 3.65 | 08-tim-dong-mach-vanh.png |
| 6 | 17.58 | 2.09 | 21-ghe-cho-kham.png |
| 7 | 19.67 | 1.96 | 10-vien-thuoc-ly-nuoc.png |
| 8 | 21.63 | 4.09 | 22-sach-y-khoa.png |
| 9 | 25.72 | 4.92 | 18-cua-so-bang-trai-cay-sang.png |
| 10 | 30.64 | 2.47 | 23-di-bo-nhanh.png |
| 11 | 33.11 | 2.75 | 24-tach-tra-am.png |
| 12 | 35.86 | 3.71 | 16-ong-mau-ly-tam.png |
| 13 | 39.57 | 3.25 | 25-tinh-the-giot-dau.png |
| 14 | 42.82 | 3.62 | 26-ong-huyet-tuong-duc.png |
| 15 | 46.44 | 5.85 | 27-te-bao.png |
| 16 | 52.29 | 3.85 | 18-cua-so-bang-trai-cay-sang.png |
| 17 | 56.14 | 3.14 | 28-gan.png |
| 18 | 59.28 | 5.18 | 29-trung-thit-pho-mai.png |
| 19 | 64.46 | 4.33 | 30-bat-com-nong.png |
| 20 | 68.79 | 3.66 | 15-nuoc-ngot-duong.png |
| 21 | 72.45 | 2.29 | 15-nuoc-ngot-duong.png |
| 22 | 74.74 | 2.01 | 20-dau-noi-tren-nuoc.png |
| 23 | 76.75 | 5.19 | 03-hat-lipoprotein.png |
| 24 | 81.94 | 3.10 | 03-hat-lipoprotein.png |
| 25 | 85.04 | 2.05 | 31-con-duong-hoang-hon.png |
| 26 | 87.09 | 3.94 | 32-xe-tai-cho-thung.png |
| 27 | 91.03 | 5.10 | 33-xe-un-u-ven-duong.png |
| 28 | 96.13 | 3.90 | 02-mang-xo-vua.png |
| 29 | 100.03 | 3.23 | 34-xe-thu-gom.png |
| 30 | 103.27 | 4.75 | 28-gan.png |
| 31 | 108.01 | 5.27 | 08-tim-dong-mach-vanh.png |
| 32 | 113.28 | 2.25 | 35-manh-ghep.png |
| 33 | 115.53 | 5.33 | 06-ong-mau-xet-nghiem.png |
| 34 | 120.86 | 5.65 | 36-pipet-xet-nghiem.png |
| 35 | 126.51 | 5.72 | 16-ong-mau-ly-tam.png |
| 36 | 132.23 | 3.55 | 37-ong-huyet-tuong-trong.png |
| 37 | 135.78 | 3.45 | 38-ong-huyet-tuong-hoi-duc.png |
| 38 | 139.23 | 3.99 | 26-ong-huyet-tuong-duc.png |
| 39 | 143.22 | 5.19 | 39-tay-cam-to-giay.png |
| 40 | 148.41 | 3.76 | 40-kinh-lup-to-giay-trang.png |
| 41 | 152.17 | 3.90 | 41-tay-bac-si.png |
| 42 | 156.07 | 4.25 | 17-the-hen-kham-ban-lam-viec.png |
| 43 | 160.32 | 1.72 | 42-may-huyet-ap-may-duong.png |
| 44 | 162.04 | 3.37 | 13-dieu-thuoc-gay-doi.png |
| 45 | 165.41 | 2.76 | 01-mach-mau-cat-ngang.png |
| 46 | 168.17 | 4.57 | 02-mang-xo-vua.png |
| 47 | 172.74 | 3.80 | 25-tinh-the-giot-dau.png |
| 48 | 176.54 | 3.10 | 43-mach-hep-vong-xo.png |
| 49 | 179.64 | 4.48 | 02-mang-xo-vua.png |
| 50 | 184.12 | 5.21 | 26-ong-huyet-tuong-duc.png |
| 51 | 189.33 | 2.74 | 12-bua-com-gia-dinh.png |
| 52 | 192.07 | 5.68 | 08-tim-dong-mach-vanh.png |
| 53 | 197.75 | 1.95 | 08-tim-dong-mach-vanh.png |
| 54 | 199.70 | 4.59 | 09-mach-mau-nao.png |
| 55 | 204.29 | 4.43 | 45-qua-dia-cau.png |
| 56 | 208.72 | 4.40 | 08-tim-dong-mach-vanh.png |
| 57 | 213.12 | 2.49 | 19-gio-cat.png |
| 58 | 215.61 | 2.69 | 46-tre-em-di-hoc.png |
| 59 | 218.30 | 4.70 | 06-ong-mau-xet-nghiem.png |
| 60 | 223.00 | 5.38 | 48-xe-dap-sang-som.png |
| 61 | 228.38 | 4.12 | 11-hop-chia-thuoc-tuan.png |
| 62 | 232.50 | 2.45 | 49-gian-co-buoi-sang.png |
| 63 | 234.95 | 3.76 | 16-ong-mau-ly-tam.png |
| 64 | 238.71 | 3.34 | 49-gian-co-buoi-sang.png |
| 65 | 242.05 | 3.15 | 06-ong-mau-xet-nghiem.png |
| 66 | 245.20 | 5.11 | 50-may-phan-tich-mau.png |
| 67 | 250.31 | 5.58 | 51-dia-trong-nhin-an.png |
| 68 | 255.89 | 2.70 | 17-the-hen-kham-ban-lam-viec.png |
| 69 | 258.59 | 4.82 | 52-nam-cuon-so.png |
| 70 | 263.41 | 5.09 | 53-cap-doi-cong-vien.png |
| 71 | 268.50 | 3.49 | 54-may-do-duong-huyet.png |
| 72 | 271.99 | 5.60 | 42-may-huyet-ap-may-duong.png |
| 73 | 277.59 | 2.33 | 55-ong-ngoi-ban-tra.png |
| 74 | 279.92 | 4.48 | 56-ba-cham-vuon.png |
| 75 | 284.40 | 5.05 | 46-tre-em-di-hoc.png |
| 76 | 289.45 | 2.86 | 47-hoc-sinh-ban-hoc.png |
| 77 | 292.31 | 3.94 | 44-chuoi-adn.png |
| 78 | 296.25 | 5.00 | 57-pho-xe-may-hoang-hon.png |
| 79 | 301.25 | 6.98 | 58-quan-nuong-via-he.png |
| 80 | 308.23 | 3.25 | 71-lo-thuoc-tron.png |
| 81 | 311.48 | 2.82 | 04-thuc-an-chien-ran-mo.png |
| 82 | 314.30 | 6.13 | 12-bua-com-gia-dinh.png |
| 83 | 320.43 | 1.01 | 04-thuc-an-chien-ran-mo.png |
| 84 | 321.44 | 1.49 | 14-can-suc-khoe-thuoc-day.png |
| 85 | 322.93 | 1.90 | 59-ly-bia-gat-tan.png |
| 86 | 324.83 | 2.48 | 44-chuoi-adn.png |
| 87 | 327.31 | 4.18 | 05-ca-rau-hat-ngu-coc.png |
| 88 | 331.49 | 2.95 | 54-may-do-duong-huyet.png |
| 89 | 334.44 | 4.11 | 60-than-va-gan.png |
| 90 | 338.55 | 5.06 | 14-can-suc-khoe-thuoc-day.png |
| 91 | 343.61 | 3.88 | 15-nuoc-ngot-duong.png |
| 92 | 347.49 | 3.16 | 61-dau-olive-bo.png |
| 93 | 350.65 | 3.78 | 62-mo-heo-thit-ba-chi.png |
| 94 | 354.43 | 3.91 | 04-thuc-an-chien-ran-mo.png |
| 95 | 358.34 | 2.17 | 63-ca-thu-ca-hoi.png |
| 96 | 360.51 | 3.74 | 05-ca-rau-hat-ngu-coc.png |
| 97 | 364.25 | 4.66 | 07-giay-the-duc-buoi-sang.png |
| 98 | 368.91 | 1.26 | 23-di-bo-nhanh.png |
| 99 | 370.17 | 1.73 | 48-xe-dap-sang-som.png |
| 100 | 371.90 | 3.53 | 64-tap-duong-sinh.png |
| 101 | 375.43 | 0.94 | 13-dieu-thuoc-gay-doi.png |
| 102 | 376.37 | 1.31 | 59-ly-bia-gat-tan.png |
| 103 | 377.68 | 5.23 | 14-can-suc-khoe-thuoc-day.png |
| 104 | 382.91 | 2.96 | 17-the-hen-kham-ban-lam-viec.png |
| 105 | 385.87 | 3.57 | 74-tay-bac-si-ghi-chep.png |
| 106 | 389.44 | 2.65 | 10-vien-thuoc-ly-nuoc.png |
| 107 | 392.09 | 4.51 | 71-lo-thuoc-tron.png |
| 108 | 396.60 | 3.47 | 28-gan.png |
| 109 | 400.07 | 2.79 | 01-mach-mau-cat-ngang.png |
| 110 | 402.86 | 4.46 | 10-vien-thuoc-ly-nuoc.png |
| 111 | 407.32 | 4.02 | 54-may-do-duong-huyet.png |
| 112 | 411.34 | 2.21 | 60-than-va-gan.png |
| 113 | 413.55 | 4.42 | 08-tim-dong-mach-vanh.png |
| 114 | 417.97 | 3.36 | 35-manh-ghep.png |
| 115 | 421.33 | 3.30 | 65-nguoi-dau-dau.png |
| 116 | 424.63 | 3.70 | 66-dau-giuong-ban-dem.png |
| 117 | 428.33 | 4.13 | 41-tay-bac-si.png |
| 118 | 432.46 | 2.31 | 67-xoa-bop-bap-chan.png |
| 119 | 434.77 | 5.58 | 68-buoi-nua-qua.png |
| 120 | 440.35 | 2.10 | 69-tay-duoc-si.png |
| 121 | 442.45 | 5.08 | 70-bung-bau-tay-om.png |
| 122 | 447.53 | 4.50 | 11-hop-chia-thuoc-tuan.png |
| 123 | 452.03 | 2.92 | 49-gian-co-buoi-sang.png |
| 124 | 454.95 | 6.45 | 69-tay-duoc-si.png |
| 125 | 461.40 | 4.25 | 71-lo-thuoc-tron.png |
| 126 | 465.65 | 3.03 | 72-ke-thuc-pham-chuc-nang.png |
| 127 | 468.68 | 5.07 | 64-tap-duong-sinh.png |
| 128 | 473.75 | 3.56 | 02-mang-xo-vua.png |
| 129 | 477.32 | 3.77 | 03-hat-lipoprotein.png |
| 130 | 481.09 | 2.44 | 25-tinh-the-giot-dau.png |
| 131 | 483.53 | 2.54 | 06-ong-mau-xet-nghiem.png |
| 132 | 486.07 | 3.59 | 05-ca-rau-hat-ngu-coc.png |
| 133 | 489.66 | 3.06 | 11-hop-chia-thuoc-tuan.png |
| 134 | 492.72 | 3.40 | 21-ghe-cho-kham.png |
| 135 | 496.12 | 2.40 | 17-the-hen-kham-ban-lam-viec.png |
| 136 | 498.52 | 3.44 | 73-chuyen-dien-thoai.png |
| 137 | 501.96 | 8.72 | 41-tay-bac-si.png |