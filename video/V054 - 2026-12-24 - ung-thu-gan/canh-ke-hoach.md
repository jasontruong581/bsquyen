# V054 Ung thư gan: kế hoạch cảnh (chưa dựng code)

Khổ ngang 1920x1080. Độ dài giọng 493.0 giây (08:13), 44 cảnh, 8 chương. Mốc lấy từ `public/ung-thu-gan/timeline.json` (giọng VieNeu Ngọc Linh, tạo ngày 24/12/2026); dựng thật đọc lại mốc từ `timeline.json`, đừng dán số trong file này vào code.

Quy ước: "ảnh NN" là ảnh AI trong `anh.json` (cảnh `CanhAnh`, mọi ảnh có thẻ "Ảnh minh họa"); "2D" là sơ đồ, nhãn, thẻ chữ, lưới biểu tượng dựng bằng Remotion; điểm nhãn là phân số khung (x/y). Tông ung thư theo `docs/video-giong-dieu.md` (quy tắc 2 và 7): cảnh đánh dấu **N** là vùng nghiêm (trong 2 giây trước và sau, không SFX vui, không hoạt ảnh vui; nhạc có thể hạ). Không có nhân vật hoạt hình, không đùa. Không đánh số kiểu kiểu số thứ tự cũ trên hình: cần đánh số thì dùng "Bước", "Thành phần" hoặc "Giai đoạn".

## Danh sách chương cho YouTube

```
00:00 Mở đầu
00:45 Gan và ung thư gan là gì
01:41 Ai có nguy cơ cao hơn
03:06 Dấu hiệu cần để ý
03:54 Tầm soát và chẩn đoán
05:20 Điều trị ở mức tổng quát
06:32 Giữ gan khoẻ và khi nào đi khám
07:33 Lời kết
```

## Nhạc nền theo chương

Bài chính của video: `scp-x6x-hopes` (ghi trong `.worktrees/.nhac-da-chon.txt`). Hai bài CC BY phải có trong caption (đã ghi trong `post.json`): "SCP-x6x (Hopes)", "Clear Air". Bài Mixkit chỉ ở `audio-local`.

| Chương | Từ | Bài | Giấy phép / ghi chú |
|---|---|---|---|
| 0 Mở đầu | 00:00 | `scp-x6x-hopes` | CC BY (ghi công caption) |
| 1 Gan và ung thư gan là gì | 00:45 | `scp-x6x-hopes` | giữ, chạy liền |
| 2 Ai có nguy cơ cao hơn | 01:41 | `vastness` | Mixkit |
| 3 Dấu hiệu cần để ý | 03:06 | `hazy-after-hours` | Mixkit |
| 4 Tầm soát và chẩn đoán | 03:54 | `pop-06` | Mixkit |
| 5 Điều trị ở mức tổng quát | 05:20 | `down-the-river` | Mixkit, hạ nhạc thêm -2,5 dB ở c5-5, c5-6 |
| 6 Giữ gan khoẻ và khi nào đi khám | 06:32 | `clear-air` | CC BY (ghi công caption) |
| 7 Lời kết | 07:33 | `mountains` | Mixkit |

Bài mới vào trước đầu chương 1,2 giây (như V038). Chuyển giữa chương 0 và 1 giữ nguyên `scp-x6x-hopes`.

## Cảnh theo mốc giây


### Chương 0: Mở đầu (00:00)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c0-1 | 0.0–9.5 (00:00) | Ảnh 01 (gan khoẻ) | Đẩy chậm từ xa vào (scale 1,05 → 1,22), lớp sáng viền ấm. Chưa có nhãn. | swoosh-core-01 lúc ảnh vào; riser-soft-01 cuối cảnh |
| c0-2 **N** | 9.8–21.2 (00:09) | Ảnh 01 giữ, lia nhẹ sang phải | Máy trôi chậm; chữ "ung thư" xuất hiện trong lời: nhạc hạ nhẹ, không SFX vui. Nhãn gạch nối "Gan" chỉ vào thuỳ phải (t từ giây 4). | - (im) |
| c0-3 | 21.5–32.9 (00:21) | Sơ đồ 2D: lưới 6 biểu tượng nội dung | Sáu ô lần lượt hiện theo lời: gan, nguy cơ, dấu hiệu, tầm soát, điều trị, giữ gan khoẻ. Mỗi ô một biểu tượng nét mảnh, không chữ dài. | pop-01 (cạnh nhau, luân phiên hard-pop-01) |
| c0-4 | 33.2–44.8 (00:33) | Sơ đồ 2D: ba ô nối nhau | Hai ô cũ "Viêm gan B" và "Gan nhiễm mỡ" (khung mờ, ghi "video trước trên kênh") có mũi tên dẫn vào ô "Ung thư gan" sáng lên ở cuối. Không có người, không có hình tế bào. | window-open-01 (ô thứ ba), light-sweep-01 |

### Chương 1: Gan và ung thư gan là gì (00:45)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c1-1 | 45.1–49.5 (00:45) | Ảnh 02 (vị trí gan trong thân) | Đẩy vào vùng bụng trên phải (scale 1,05 → 1,3, y -0,04). Nhãn gạch nối: "Gan" (điểm 0,42/0,52), "Phổi phải" (0,40/0,36), "Xương sườn phải" (0,36/0,45), hiện lần lượt theo lời "dưới xương sườn", "ngay dưới phổi". | pop-01 mỗi nhãn (đổi hard-pop-01), snap-fit-01 khi vào cảnh |
| c1-2 | 49.8–61.5 (00:49) | Ảnh 03 (tiểu thuỳ gan) | Chuyển chéo (cross-dissolve 1 giây) từ ảnh 02 sang ảnh 03, đẩy chậm vào giữa tiểu thuỳ. Ba biểu tượng 2D bên phải lần lượt theo lời: dự trữ (kho), đông máu (giọt máu + dấu cộng), giải độc (bộ lọc). Nhãn gạch nối "Tĩnh mạch trung tâm", "Tế bào gan". | tick-soft-01 mỗi biểu tượng; glass-metal-01 lúc chuyển ảnh |
| c1-3 **N** | 61.8–69.9 (01:01) | Ảnh 03 → ảnh 04 (tế bào bất thường, đã vẽ từ ảnh 03) | Chéo dần 2 giây giữ nguyên khung và màu; phát sáng đỏ dịu quanh cụm tế bào lạ (glow ở 0,5/0,5) từ lúc nói "tế bào ... ngoài tầm kiểm soát". Không nhãn đùa, không hoạt ảnh vui. | - (im; chỉ thump-soft-01 một lần nếu cần) |
| c1-4 **N** | 70.2–78.6 (01:10) | Ảnh 04 giữ | Đẩy rất chậm. Thẻ chữ nhỏ ở góc, nền tối trong mờ: "Ung thư biểu mô tế bào gan (HCC)" (chữ hiện lúc đọc "tế bào gan"). | - (im) |
| c1-6 **N** | 78.9–88.7 (01:18) | Sơ đồ 2D: thẻ chữ lớn số 1 (có nguồn trên hình) | Bản đồ thế giới nét mảnh mờ; thẻ chữ giữa khung: "Ung thư gan: thứ 6 về số ca mới trên thế giới (2022)". Dòng nhỏ dưới: "Nguồn: GLOBOCAN 2022, IARC/WHO". Chữ hiện chậm, không hiệu ứng nảy. | thump-soft-01 một lần cho thẻ; không âm vui |
| c1-7 **N** | 89.0–101.5 (01:28) | Sơ đồ 2D: thẻ chữ lớn số 2 (có nguồn trên hình) | Hình Việt Nam nét mảnh; hai dòng: "Nam giới: nhiều nhất" và "Cả nam và nữ: thứ hai". Nguồn: "GLOBOCAN 2022, IARC/WHO". Cuối cảnh thẻ tắt hẳn trước khi phụ đề cảnh sau hiện. | - (im) |

### Chương 2: Ai có nguy cơ cao hơn (01:41)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c2-1 | 101.8–114.6 (01:41) | Ảnh 01 → ảnh 05 (xơ gan, đã vẽ từ ảnh 01) | Chéo dần 2,5 giây ngay khi nói "xơ gan", cùng khung. Nhãn gạch nối "Nốt xơ và dải sẹo" (điểm 0,5/0,45) hiện lúc nói "sẹo hoá". Máy đẩy vào mặt gan. | light-sweep-01 lúc chéo ảnh |
| c2-3 | 114.9–126.8 (01:54) | Ảnh 06 (virus viêm gan B) | Đẩy chậm vào hạt virus tiêu điểm, lia nhẹ sang phải. Nhãn: "Virus viêm gan B" (hạt tiêu điểm), "Tế bào gan" (màng tế bào). Thẻ nhỏ góc dưới trái "Xem lại: video Viêm gan B trên kênh". Nhắc "châu Á và châu Phi": bản đồ 2D nhỏ thu góc phải, tô hai châu. | pop-01, window-open-01 (thẻ video) |
| c2-4 | 127.1–141.1 (02:07) | Ảnh 06 giữ + bản đồ 2D | Bản đồ góc phải đổi vùng tô: Bắc Mỹ, châu Âu, Nhật. Nhãn "Viêm gan C" thay "Viêm gan B". Biểu tượng viên thuốc + dấu tick nhỏ lúc nói "thuốc điều trị" (không tên thuốc). | pop-01, tick-core-01 |
| c2-5 **N** | 141.3–156.7 (02:21) | Ảnh 07 (gan nhiễm mỡ) → ảnh 05 | Chéo ảnh 07 → 05 giữa cảnh; sơ đồ 2D ba ô nối bằng mũi tên chạy dưới ảnh: "Gan nhiễm mỡ có viêm" → "Xơ gan" → "Ung thư gan" (ô cuối sáng dịu, không SFX vui). Thẻ nhỏ "Xem lại: video Gan nhiễm mỡ trên kênh". | snap-fit-01 mỗi mũi tên; ô cuối: không SFX |
| c2-6 | 157.0–162.4 (02:37) | Ảnh 05 giữ, lia | Biểu tượng 2D ly rượu nét mảnh + mũi tên tới gan. Không chữ cảnh báo to; chỉ nhãn "Rượu bia dùng nhiều, lâu năm". | pop-01 |
| c2-7 | 162.7–175.8 (02:42) | Lưới 2D 3 biểu tượng, rồi ảnh 08 (ngũ cốc mốc) | Ba biểu tượng lần lượt: điếu thuốc, cân/vòng bụng, giọt đường (tiểu đường). Đến "aflatoxin": chéo sang ảnh 08, đẩy chậm vào hạt mốc, nhãn "Nấm mốc / aflatoxin". | tick-soft-01 mỗi biểu tượng; light-sweep-01 sang ảnh 08 |
| c2-8 | 176.1–185.8 (02:56) | Ảnh 01 (gan khoẻ) sáng lên | Chéo từ ảnh 08 về ảnh 01, máy đẩy nhẹ, sáng ấm lên: tông trấn an. Không chữ. | harp-sweep-01 (nhẹ) |

### Chương 3: Dấu hiệu cần để ý (03:06)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c3-1 **N** | 186.1–195.9 (03:06) | Ảnh 01 hơi tối dần | Tối nhẹ ảnh, glow mờ ở thuỳ phải. Một thẻ chữ nhỏ trong cảnh: "Giai đoạn đầu: thường chưa có dấu hiệu". Không SFX. | - (im) |
| c3-2 | 196.2–209.8 (03:16) | Lưới 2D 7 biểu tượng dấu hiệu rồi ảnh 02 | Biểu tượng lần lượt theo lời: đau tức bụng trên phải, bụng chướng, khối dưới sườn, vàng da/vàng mắt, mệt, chán ăn, sụt cân. Cuối cảnh ảnh 02 hiện mờ phía sau, glow ở vùng hạ sườn phải (0,42/0,55). | tick-soft-01 mỗi biểu tượng (7 lần, nhẹ) |
| c3-3 | 210.1–222.7 (03:30) | Lưới 2D mờ + biểu tượng bác sĩ | Bảy biểu tượng mờ đi, ở giữa dấu hỏi nhẹ và biểu tượng ống nghe: "Nhiều bệnh khác cũng gây ra". Không chữ doạ. | window-open-01 (ống nghe) |
| c3-5 | 223.0–234.4 (03:42) | Ảnh 01 + mũi tên 2D | Nhãn "Theo dõi định kỳ" chỉ vào gan; mũi tên dẫn ra phía phải (sang chương tầm soát). | chime-soft-01 |

### Chương 4: Tầm soát và chẩn đoán (03:54)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c4-1 | 234.7–242.8 (03:54) | Sơ đồ 2D: vòng tròn đồng tâm "nhóm nguy cơ cao" | Vòng lớn: mọi người (không tầm soát); vòng nhỏ sáng: nhóm nguy cơ cao. Nhãn gạch nối "Tầm soát = kiểm tra khi chưa có triệu chứng". | riser-soft-01 nhẹ, window-open-01 |
| c4-2 | 243.1–261.9 (04:03) | Sơ đồ 2D hai cột + đồng hồ/lịch 6 tháng | Cột 1 "Nguy cơ cao: viêm gan B mạn, viêm gan C mạn chưa điều trị"; cột 2 "Nguy cơ rất cao: xơ gan do viêm gan virus". Cuối cảnh biểu tượng lịch xoay nửa vòng "6 tháng / lần" với dòng "Siêu âm bụng + xét nghiệm dấu ấn trong máu". Nguồn trên hình: "Bộ Y tế, QĐ 3129/QĐ-BYT (2020)". | pop-01 (hai cột), tick-core-01 (lịch) |
| c4-4 | 262.2–275.6 (04:22) | Ảnh 09 (siêu âm gan) | Đẩy chậm từ đầu dò vào màn hình mờ (scale 1,05 → 1,3), lia sang trái. Nhãn: "Siêu âm gan" (đầu dò 0,45/0,55) rồi chéo sang ảnh 10, nhãn "Xét nghiệm AFP" (ống máu). Biểu tượng lịch "~6 tháng". Nguồn: "AASLD 2023". | swoosh-core-01 khi chéo, pop-01 mỗi nhãn |
| c4-5 | 275.9–292.4 (04:35) | Ảnh 10 (xét nghiệm máu) + sơ đồ 2D | Ảnh 10 đẩy nhẹ. Sơ đồ thanh AFP bên phải: hai thanh "Ung thư sớm vẫn có thể bình thường" và "Bệnh gan mạn có thể tăng". Không số. | tick-soft-01 |
| c4-6 | 292.7–301.9 (04:52) | Ảnh 09 giữ, lia | Hai biểu tượng 2D nhỏ: "Phụ thuộc người làm" và "Người béo phì khó nhìn rõ"; sau đó ảnh 11 vào mờ khi nói "chụp cắt lớp hoặc cộng hưởng từ". | pop-01 (hai lần, đổi hard-pop-01) |
| c4-7 **N** | 302.3–311.6 (05:02) | Ảnh 11 (máy MRI) → ảnh 12 (gan có khối u) | Ảnh 11 đẩy chậm vào đường hầm, nhãn "MRI" và "CT" (hai nhãn chuyển qua lại, CT bằng biểu tượng vòng máy). Cuối cảnh chéo sang ảnh 12 cắt dọc, glow dịu quanh khối u (0,6/0,5). Nhãn gạch nối "Khối u". | swoosh-core-01, light-sweep-01 |
| c4-8 | 311.9–320.6 (05:11) | Ảnh 03 (mô gan) trong khung kính hiển vi 2D | Biểu tượng kim nhỏ lấy mẫu rồi mẫu mô đưa vào khung tròn kính hiển vi (dùng ảnh 03 làm nội dung khung). Nhãn "Sinh thiết: lấy một mẫu nhỏ". Câu "có khi không cần": biểu tượng sinh thiết mờ đi. | tick-core-01, pop-01 |

### Chương 5: Điều trị ở mức tổng quát (05:20)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c5-1 | 320.9–328.9 (05:20) | Ảnh 13 (đội ngũ y tế) | Đẩy chậm vào cụm đèn mổ, tông ấm, trấn an. Không nhãn. | harp-sweep-01 (chuyển chương), swoosh-core-01 |
| c5-2 | 329.1–338.4 (05:29) | Sơ đồ 2D: ba vòng tròn giao nhau | "Giai đoạn ung thư", "Gan còn làm việc đến đâu", "Sức khoẻ chung" giao nhau ở "Chọn điều trị". Nhãn gạch nối từng vòng. Nguồn trên hình: "Hội Ung thư Hoa Kỳ". | pop-01 ba lần luân phiên; snap-fit-01 khi giao nhau |
| c5-3 | 338.7–354.0 (05:38) | Ảnh 12 (gan có khối u) + ảnh 13 | Ảnh 12 đẩy vào khối u; ba nhãn gạch nối lần lượt theo lời: "Cắt phần gan có khối u", "Ghép gan", "Đốt khối u nhỏ". Lúc nói "phẫu thuật" ảnh 13 mờ hiện góc dưới phải như khung nhỏ. | pop-01 mỗi nhãn, snap-fit-01 |
| c5-5 **N** | 354.3–370.8 (05:54) | Sơ đồ 2D: mạch nuôi khối u + hai biểu tượng thuốc | Cắt ngang mạch máu 2D: dòng máu tới khối u bị chặn dần bằng chấm bít (nút mạch). Hai biểu tượng "Thuốc nhắm trúng đích" (mũi nhắm) và "Thuốc miễn dịch" (khiên + tế bào), không tên thuốc. Cảnh nói "ung thư": nhạc hạ, không SFX vui. | - (im) |
| c5-6 **N** | 371.1–381.0 (06:11) | Ảnh 13 + thẻ chữ ấm | Thẻ chữ thanh lịch: "Chăm sóc giảm nhẹ: bớt đau, bớt mệt, hỗ trợ cả gia đình". Máy dừng gần như tĩnh nhưng có hạt bụi trôi. Không SFX. | - (im) |
| c5-7 | 381.3–392.0 (06:21) | Ảnh 01 sáng dần | Chéo từ ảnh 13 sang ảnh 01, sáng ấm dần: tin tốt, hành động cụ thể trước phần giữ gan khoẻ. | swell-heaven-01 nhẹ ở cuối cảnh |

### Chương 6: Giữ gan khoẻ và khi nào đi khám (06:32)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c6-1 | 392.3–403.9 (06:32) | Ảnh 14 (tiêm vắc xin) | Đẩy chậm vào lọ thuốc; nhãn "Vắc xin viêm gan B", dòng nhỏ "Hỏi bác sĩ về lịch tiêm của bạn". Nguồn: "Hội Ung thư Hoa Kỳ". | pop-01, chime-soft-01 |
| c6-2 | 404.2–416.2 (06:44) | Sơ đồ 2D ba bước + ảnh 06 mờ nền | Chuỗi mũi tên: "Nhiễm viêm gan B hoặc C" → "Khám và điều trị theo chỉ định" → "Chậm tổn thương gan, giảm nguy cơ". Không tên thuốc. | snap-fit-01 mỗi mũi tên |
| c6-4 | 416.5–423.5 (06:56) | Biểu tượng 2D ly rượu | Ly rượu thu nhỏ dần, dấu "hạn chế"; nhãn "Càng ít càng tốt". Giọng điệu nhẹ, không phán xét. | tick-core-01 |
| c6-5 | 423.8–434.2 (07:03) | Lưới 2D 4 biểu tượng, chớp ảnh 08 | Cân nặng hợp lý, đường huyết, không thuốc lá, tránh thực phẩm mốc (ảnh 08 hiện mờ ở ô cuối). Mỗi ô một tick xanh. | tick-core-01 mỗi ô; chime-soft-01 cuối |
| c6-6 | 434.5–443.2 (07:14) | Lưới 2D 5 biểu tượng "Đi khám sớm" | Vàng da/mắt, đau tức hạ sườn phải kéo dài, khối ở bụng, sụt cân không rõ lý do, nôn kéo dài. Khung viền xanh/ấm (không đỏ). | tick-soft-01 mỗi ô |
| c6-7 | 443.5–453.3 (07:23) | Thẻ chữ số 3 (cấp cứu), 2D | Viền đỏ dịu, ba dòng: "Nôn ra máu", "Phân đen sẫm", "Đột ngột lú lẫn, nói ngọng". Dòng cuối: "Gọi cấp cứu. Không tự lái xe." Nguồn: "NHS". Không phụ đề đè lên thẻ. | bell-low-01 một tiếng khi thẻ hiện |

### Chương 7: Lời kết (07:33)

| Cảnh | Mốc (giây) | Hình | Chuyển động và nhãn | SFX |
|---|---|---|---|---|
| c7-2 | 453.6–464.8 (07:33) | Ảnh 01 + danh sách tick 2D | Ảnh 01 mờ nền; danh sách hiện: viêm gan B, viêm gan C, xơ gan, gan nhiễm mỡ, rượu bia nhiều → mũi tên "Hỏi bác sĩ về theo dõi định kỳ". | tick-core-01 mỗi dòng |
| c7-3 | 465.1–474.5 (07:45) | Ảnh 13 hoặc 2D bàn tay nắm | Đẩy chậm; hạt sáng ấm. Câu "không cô đơn": chỉ hình, không chữ. | harp-sweep-01 |
| c7-4 | 474.8–483.8 (07:54) | Ảnh 09 + nút chia sẻ 2D | Ảnh 09 đẩy nhẹ; biểu tượng chia sẻ xuất hiện góc phải. | pop-01 |
| c7-5 | 484.1–490.6 (08:04) | Màn kết thương hiệu (nền ảnh 01 mờ) | Câu "Follow để hiểu rõ hơn về cơ thể mình nhé!" hiện đúng lúc đọc; dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ". Tên page "Hiểu Đúng Y Khoa", không tên bác sĩ. Ghi nhãn "Ảnh minh họa" ở mọi ảnh AI. | chime-soft-01 + swell-heaven-01 (sting kết) |

## Ảnh AI theo đoạn lời

| Ảnh | Dùng ở cảnh | Ghi chú |
|---|---|---|
| 01-gan-binh-thuong.png | c0-1, c0-2, c2-8, c3-1, c3-5, c5-7, c7-2, c7-5 | ảnh gốc của ảnh 05 |
| 02-gan-vi-tri.png | c1-1, c3-2 | khó: đúng vị trí gan, phổi, sườn |
| 03-tieu-thuy-gan.png | c1-2, c1-3, c4-8 | ảnh gốc của ảnh 04 |
| 04-te-bao-bat-thuong.png | c1-3, c1-4 | vẽ từ ảnh 03 |
| 05-xo-gan.png | c2-1, c2-5, c2-6 | vẽ từ ảnh 01; khó |
| 06-virus-viem-gan.png | c2-3, c2-4, c6-2 |  |
| 07-gan-nhiem-mo.png | c2-5 |  |
| 08-ngu-coc-moc.png | c2-7, c6-5 |  |
| 09-sieu-am-gan.png | c4-4, c4-6, c7-4 | màn hình siêu âm không chữ |
| 10-xet-nghiem-mau.png | c4-4, c4-5 | ống máu không nhãn |
| 11-may-chup-mri.png | c4-6, c4-7 |  |
| 12-gan-co-khoi-u.png | c4-7, c5-3 | khó: một khối u rõ viền trong thuỳ phải, không nhiều máu |
| 13-doi-ngu-y-te.png | c5-1, c5-3, c5-6, c5-7, c7-3 | không thấy mặt người |
| 14-tiem-vac-xin.png | c6-1 | lọ thuốc không chữ |

Chi phí: xem báo cáo của đợt chữ (dry-run 12 ảnh gọi thẳng `/v1/images/generations`, ảnh 04 và 05 chờ ảnh gốc rồi vẽ ở lượt sau).
