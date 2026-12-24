# V049 "Viêm ruột thừa: vì sao đau bụng phải?": kế hoạch cảnh (khuôn lai ảnh AI, dọc 1080x1920)

Mốc giây theo `public/viem-ruot-thua/timeline.json` (giọng Ngọc Linh, tạo 24/12/2026): tổng 87,2 giây (lời đọc đến 84,8 giây + 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels.
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, lề phải chừa 160 px, từ y 1450 trở xuống là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa". Thẻ chữ lớn tối đa 2 cho cả video: dùng ở s9 ("GỌI 115") và s10 ("KHÔNG CHƯỜM · KHÔNG TỰ UỐNG THUỐC"); các `tu_khoa` còn lại là huy hiệu nhỏ. Bốn bước đánh số "Bước 1 đến 4" (huy hiệu 1. TẮC, 2. SƯNG, NHIỄM TRÙNG, 3. ĐAU QUANH RỐN, 4. ĐAU DỒN XUỐNG PHẢI) chạy dọc video như chuỗi bước: có thể dựng thanh bước nhỏ ở mép trên khung, bước hiện tại sáng lên.

Ảnh ở `anh.json`. Ảnh khó vẽ thử trước: `02-ruot-thua-vi-tri` (vị trí manh tràng và ruột thừa), `03-tac-ruot-thua` (sỏi phân bịt miệng ruột thừa), `06-dau-lan-phuc-mac` (ruột thừa viêm chạm màng bụng). Ảnh 07 dùng `from` (cần lệnh vẽ hai lượt).

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 6,8 | `01-than-nguoi-dau-bung` | đẩy vào 1,05 đến 1,3 dần về vùng bụng dưới bên phải; lớp sáng ấm nhấp nháy ở rốn từ 0,1 rồi dịch xuống bụng phải lúc 1,4 (khớp "quanh rốn" rồi "bụng dưới bên phải") | móc câu: phụ đề từ giây 0; huy hiệu "RỐN → BỤNG PHẢI" 0,9; `swoosh-core-01` ở 0,0, `riser-soft-01` lúc 4,1 ("Cơn đau…") |
| s2 | 7,1 đến 13,1 | `02-ruot-thua-vi-tri` | lùi ra 1,25 về 1,0 rồi đẩy nhẹ vào ruột thừa; nhãn gạch nối "Ruột thừa" 7,2 và "Ruột già" khoảng 10,5 (nhãn theo từ "già," của lời) | `pop-01` mỗi nhãn; tả thực y khoa, đúng vị trí dưới bên phải |
| s3 | 13,4 đến 18,1 | `03-tac-ruot-thua` | đẩy vào 1,1 đến 1,35 vào chỗ tắc; nhãn "Cục phân cứng" 17,3; lớp sáng nâu tại cục phân | huy hiệu "1. TẮC" 14,1; `snap-fit-01` khi nhãn gắn; thanh bước: bước 1 sáng |
| s4 | 18,4 đến 24,4 | `04-ruot-thua-sung-viem` | đẩy vào 1,0 đến 1,25, rung sáng đỏ nhạt chậm theo nhịp (không dữ dội) | huy hiệu "2. SƯNG, NHIỄM TRÙNG" 19,0; vi khuẩn chỉ là chấm nhỏ trong ảnh, không nhân vật phản diện biết cười (giọng nghiêm); `thump-soft-01` ở 19,0 |
| s5 | 24,6 đến 32,0 | `05-dau-quanh-ron` | lia chậm lên xuống thân người, đẩy 1,05 đến 1,2; lớp sáng mờ rộng quanh rốn từ 25,3; nhãn "Quanh rốn" 30,4 | huy hiệu "3. ĐAU QUANH RỐN" 25,3; không SFX vui |
| s6 | 32,3 đến 42,4 | `06-dau-lan-phuc-mac` (đến 37,9) rồi `07-dau-bung-phai-duoi` (từ 37,9) | cảnh 06: đẩy vào 1,1 đến 1,3 vào điểm chạm; từ 37,9 chuyển (cắt gọn, không mờ chéo) sang 07, lớp sáng đỏ nhỏ ở bụng dưới bên phải bắt đầu nhịp tăng dần; nhãn "Bụng dưới bên phải" 39,4 | huy hiệu "4. ĐAU DỒN XUỐNG PHẢI" 33,3; câu "Ho cũng làm đau hơn" 41,3: hiệu ứng rung nhẹ 0,3 giây; `light-sweep-01` lúc 37,9 khi cơn đau dời chỗ |
| s7 | 42,6 đến 45,4 | lưới dấu hiệu 2D (không ảnh AI) | ba biểu tượng nét đơn giản: buồn nôn, chán ăn, nhiệt kế; hiện lần lượt 43,7 / 44,2 / 44,9 | huy hiệu "BUỒN NÔN · CHÁN ĂN · SỐT"; `pop-01`, `pop-03`, `click-01` đổi nhau, không dùng lặp một SFX |
| s8 | 45,7 đến 54,6 | `07-dau-bung-phai-duoi` (lại, đẩy sâu hơn) | đẩy chậm 1,2 đến 1,4; lớp sáng đỏ nhịp tăng | **vùng nghiêm**: chữ "vỡ" ở 49,1 (cách 2 giây: 47,1 đến 51,1) chỉ im lặng hoặc `thump-soft-01`; không nhãn mới; huy hiệu "ĐỪNG CHỜ" 46,0 phải tắt trước 47,1. Câu "Tin tốt" 51,1: `chime-soft-01` |
| s9 | 54,8 đến 62,6 | `08-cap-cuu-dem` | lia chậm vào cửa kính sáng, đẩy 1,05 đến 1,25 | **thẻ chữ lớn #1** "GỌI 115" lúc 62,1 (hiện cuối cảnh, có thể kéo sang đầu s10); ý trước đó "đến cơ sở cấp cứu ngay" (59,8) bằng huy hiệu nhỏ; `harp-sweep-01` lúc 54,8 (chuyển sang nhạc sáng) |
| s10 | 62,8 đến 71,0 | `09-khong-chuom-khong-thuoc` | đẩy chậm 1,0 đến 1,2; từ 63,8 hiện dấu gạch chéo đỏ 2D phủ lên tấm chườm điện, từ 65,2 dấu gạch chéo thứ hai phủ lên vỉ thuốc | **thẻ chữ lớn #2** "KHÔNG CHƯỜM · KHÔNG TỰ UỐNG THUỐC" lúc 63,8; `hard-pop-01` cho mỗi dấu gạch, `tick-soft-01` nhẹ |
| s11 | 71,2 đến 77,8 | `10-dung-cu-phau-thuat` | đẩy chậm 1,0 đến 1,2 | giọng trấn an; không dùng ảnh người; không hứa kết quả; `window-open-01` khi hiện dòng "Bác sĩ quyết định cách phù hợp" |
| s12 | 78,1 đến 84,8 (+2,4 kết) | `01-than-nguoi-dau-bung` (lặp lại, lùi ra) rồi màn kết thương hiệu | lùi ra 1,3 về 1,05; mờ sang màn kết lúc 84,8 | phụ đề cuối "Follow để hiểu rõ hơn về cơ thể mình nhé!" (82,0 đến 84,8); `swell-heaven-01` sting kết; dòng "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." |

## Nhạc và SFX

- Nhạc chính `mystery-bazaar` (Kevin MacLeod, CC BY 4.0, cần dòng ghi công ở caption: đã có trong `post.json`) từ 0,0; bài kết `clear-air` (Kevin MacLeod, CC BY 4.0, đã có trong caption) vào từ giây 54,8, đúng lúc lời chuyển sang việc nên làm (`musicEnd="clear-air" musicEndAt={54.8}`, chéo 1,5 giây). Chia nhạc như vậy giữ nhạc bí ẩn nhẹ ở đoạn cơ chế và sáng lên ở phần hành động.
- Khớp quy tắc không lặp: `mystery-bazaar` ở V040 (cách 9 video) và V055 (cách 6 video); `clear-air` ở V038 và V043 (cách 6 video).
- Hai bài này nằm ở `video/public/music/` (đã commit), không cần chép `audio-local`.

## Điểm cần chú ý khi dựng

- Chủ đề cấp cứu: giữ khung chữ "đến cấp cứu ngay / gọi 115" đủ lớn, đủ lâu (tối thiểu 2,5 giây) và nằm trong vùng an toàn.
- Hậu quả ("vỡ"): không ảnh máu me, không nhân vật cười; ảnh 04 giữ tả thực sạch, không rỉ mủ.
- Nghe lại giọng đọc: "115" (một một năm), từ "ruột thừa", "phúc mạc" không dùng, "vỡ". Chưa nghe được ở đợt này.
- Ảnh người ở 01 và 05 chỉ là thân người trong suốt, cắt đầu và tay chân, không mặt.
