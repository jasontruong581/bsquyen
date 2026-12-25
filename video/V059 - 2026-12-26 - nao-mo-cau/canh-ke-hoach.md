# V059 "Viêm màng não do não mô cầu: ban xuất huyết và thử bằng ly": kế hoạch cảnh (khuôn lai bản 2, dọc 1080x1920)

Mốc giây theo `public/nao-mo-cau/timeline.json` (giọng Ngọc Linh, tạo 26/12/2026): lời đọc đến 80,4 giây, tổng 82,8 giây (kể cả 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Ngày đăng đề xuất 02/01/2027 17:30.
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, lề phải chừa 160 px, từ y 1450 trở xuống là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa" (`CanhAnh` tự hiện). Ảnh dùng bản độ sâu (`tao-do-sau.py`) cho parallax.
Mở đầu mạnh: `<CanhAnh moDau ...>` kèm `<MoDauManh text="Đốm tím không mất đi?" />` (≤ 7 từ, chủ kênh duyệt). Thẻ chữ lớn tối đa 2 cho cả video: "ĐỐM TÍM KHÔNG MẤT KHI ẤN" (s5); "ĐI CẤP CỨU NGAY" (s11). Các `tu_khoa` còn lại là huy hiệu nhỏ.

Ảnh ở `anh.json`. Ảnh nên vẽ thử trước (`--live --limit 3`) vì dễ sai giải phẫu hoặc dễ chen chữ: `07-thu-bang-ly` (cốc kính áp lên cẳng tay, đốm tím vẫn rõ); `08-ban-tren-da-sam-mau` (lòng bàn tay da sẫm, đốm mờ); `04-mang-nao-viem` (ba lớp màng não); `02-vi-khuan-mui-hong` (song cầu ở niêm mạc mũi họng).

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 7,0 | `01-dom-tim-tren-da` | mở đầu mạnh: cận một đốm tím rồi lùi ra; `MoDauManh` "Đốm tím không mất đi?"; huy hiệu "ĐỐM TÍM KHÔNG MẤT" sau 2,1 giây | `riser-soft-01` trước "Đó có thể là não mô cầu"; không đùa |
| s2 | 7,3 đến 15,4 | `02-vi-khuan-mui-hong` | đẩy vào niêm mạc mũi họng; nhãn "Mũi họng" ở chữ "họng"; biểu tượng 2D "1/10" nhỏ (một trong mười người mang vi khuẩn) | `pop-01` |
| s3 | 15,7 đến 22,4 | `03-vi-khuan-vao-mau` rồi `04-mang-nao-viem` (cắt gọn lúc "màng não") | nhãn "Màng não" gắn vào lớp màng đỏ; huy hiệu "CHỈ TRONG VÀI GIỜ" (không thẻ lớn) | `thump-soft-01` ở huy hiệu; vùng nghiêm vừa phải |
| s4 | 22,6 đến 32,0 | `05-co-cung-dau-nhuc` rồi `06-tay-chan-lanh-tim` | huy hiệu "SỐT · ĐAU ĐẦU · CỨNG GÁY"; lúc "Tay chân lạnh" cắt sang 06; "ban đỏ tím đến muộn hơn" bằng chữ nhấn | `click-01` |
| s5 | 32,2 đến 41,2 | `07-thu-bang-ly` | thẻ chữ lớn #1 "ĐỐM TÍM KHÔNG MẤT KHI ẤN" (giữ ≥ 2,5 giây); sau đó cắt sang `08-ban-tren-da-sam-mau` ở câu "Da sẫm màu" | `window-open-01` cho thẻ; `pop-03` khi sang da sẫm màu |
| s6 | 41,5 đến 49,5 | `09-binh-sua-khong-bu` | đẩy chậm; hai ô biểu tượng nhỏ (bỏ bú, quấy khóc / thóp phồng) hiện lần lượt; huy hiệu "ĐỪNG CHỜ CÓ BAN" | `tick-soft-01`; giọng nghiêm |
| s7 | 49,7 đến 56,0 | `12-truyen-khang-sinh` | **vùng nghiêm** (chữ "tử vong"): ảnh tĩnh nhịp chậm, không huy hiệu mới, không nhân vật; số liệu 10–15% hiện thành dòng nguồn nhỏ "CDC" | chỉ `thump-soft-01` hoặc im lặng; ngay sau là tin tốt (s8) |
| s8 | 56,3 đến 65,6 | `10-vac-xin-ong-tiem` | nhạc đổi sang bài kết ngay đầu cảnh; huy hiệu "ĐÃ CÓ VẮC XIN"; đẩy chậm vào lọ vắc xin | `harp-sweep-01` ở đầu cảnh; `chime-soft-01` ở "đã có vắc xin" |
| s9 | 65,8 đến 70,9 | `10-vac-xin-ong-tiem` (cắt cận khác: ống tiêm) | huy hiệu "HỎI BÁC SĨ VỀ VẮC XIN" | `tick-core-01` |
| s10 | 71,1 đến 74,5 | `02-vi-khuan-mui-hong` (cắt cận khác) hoặc nền mờ | một dòng chữ "Người tiếp xúc gần: có thể được cho kháng sinh phòng ngừa" | nhẹ, không SFX |
| s11 | 74,7 đến 80,4 | `11-cap-cuu-benh-vien-dem` rồi màn kết | thẻ chữ lớn #2 "ĐI CẤP CỨU NGAY"; câu kết; dòng "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." | `swell-heaven-01` sting kết |

## Nhạc và SFX

- Chính `hazy-after-hours` từ 0,0; bài kết `digital-clouds` vào từ giây 56,3 (đầu cảnh s8, lúc lời chuyển sang việc nên làm): `<Mix music="hazy-after-hours" musicEnd="digital-clouds" musicEndAt={56.3} />`, chéo 1,5 giây. Giấy phép: Mixkit, không ghi công, chỉ cục bộ (`audio-local`, cần copy vào máy dựng). Caption không cần dòng ghi công.
- Quy tắc không lặp: hazy-after-hours dài 72 giây, đủ phủ s1 đến s7 (khoảng 52 giây) trước khi chuyển sang digital-clouds (67 giây, phủ s8 đến hết). Cả hai chỉ nằm trong V045 (cách 14 video).
- SFX theo cột cuối bảng; đổi giữa các SFX cùng nhóm, không lặp một SFX cho mọi nhãn. SFX không vui quanh chữ "tử vong", "ung thư" (cách 2 giây): chỉ `thump-soft-01` hoặc im lặng.

## Điểm cần chú ý khi dựng

- Câu kết đọc thành lời và hiện phụ đề: "Follow để hiểu rõ hơn về cơ thể mình nhé!". Màn kết dùng `ManKetRuou` với dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: ..." theo `NGUON.md`.
- Mỗi thẻ chữ lớn giữ tối thiểu 2,5 giây, nằm trong vùng an toàn; thẻ trải hai cảnh thì bọc `LopPhu`.
- Ảnh không lặp quá 2 cảnh liền: ảnh dùng lại ở bảng trên đều cách ≥ 2 cảnh hoặc cắt cận vùng khác.
- Nghe lại giọng đọc sau khi dựng (xem kết quả kiểm tra phát âm trong báo cáo kịch bản).
