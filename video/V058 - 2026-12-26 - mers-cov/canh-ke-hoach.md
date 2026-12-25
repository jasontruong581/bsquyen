# V058 "MERS-CoV là gì, vì sao Bộ Y tế cảnh báo": kế hoạch cảnh (khuôn lai bản 2, dọc 1080x1920)

Mốc giây theo `public/mers-cov/timeline.json` (giọng Ngọc Linh, tạo 26/12/2026): lời đọc đến 81,5 giây, tổng 84,0 giây (kể cả 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Ngày đăng đề xuất 31/12/2026 17:30.
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, lề phải chừa 160 px, từ y 1450 trở xuống là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa" (`CanhAnh` tự hiện). Ảnh dùng bản độ sâu (`tao-do-sau.py`) cho parallax.
Mở đầu mạnh: `<CanhAnh moDau ...>` kèm `<MoDauManh text="MERS-CoV là gì?" />` (≤ 7 từ, chủ kênh duyệt). Thẻ chữ lớn tối đa 2 cho cả video: "CHƯA CÓ CA Ở VIỆT NAM" (s2); "KHÔNG HOANG MANG · KHÔNG CHỦ QUAN" (s11). Các `tu_khoa` còn lại là huy hiệu nhỏ.

Ảnh ở `anh.json`. Ảnh nên vẽ thử trước (`--live --limit 3`) vì dễ sai giải phẫu hoặc dễ chen chữ: `01-virus-corona-gai` (hạt virus với vương miện gai, không nhầm với hạt COVID quá cụ thể); `02-ca-benh-tan-cuong` (quả địa cầu tối, một chấm đỏ phía tây bắc Trung Quốc, không đường biên, không chữ); `08-chua-co-vac-xin` (giá lọ rỗng).

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 7,1 | `01-virus-corona-gai` | mở đầu mạnh: cận một gai rồi lùi ra thấy cả hạt virus; `MoDauManh` "MERS-CoV là gì?"; huy hiệu "MERS-CoV" sau 2,1 giây | `swoosh-core-01` ở 0,0; giọng bình tĩnh, không giật gân |
| s2 | 7,3 đến 13,7 | `02-ca-benh-tan-cuong` | **vùng nghiêm** quanh chữ "tử vong": thẻ chữ lớn #1 "CHƯA CÓ CA Ở VIỆT NAM" hiện sau câu tử vong (cách ≥ 2 giây); nhãn "Tân Cương" gắn vào chấm đỏ | không SFX ở chữ "tử vong"; `chime-soft-01` nhẹ khi thẻ "Việt Nam" hiện |
| s3 | 13,9 đến 21,7 | `03-lac-da-mot-buou` | đẩy vào con lạc đà, bụi bay chậm; nhãn "Lạc đà một bướu" ở chữ "lạc"; chú thích "2012" nhỏ | `pop-01` cho nhãn |
| s4 | 21,9 đến 29,1 | `04-lay-gan-trong-benh-vien` | đẩy dọc hành lang; huy hiệu "LÂY HẠN CHẾ" | `tick-soft-01` |
| s5 | 29,3 đến 35,7 | `05-phoi-viem-sot-ho-kho-tho` | đẩy vào hai phổi, glow đỏ nhạt ở đáy phổi; ba biểu tượng sốt, ho, khó thở hiện lần lượt (`LuoiThe`) | `pop-03`, `click-01` đổi nhau |
| s6 | 36,0 đến 44,4 | `06-nguoi-lon-tuoi-benh-nen` | **vùng nghiêm** (chữ "tử vong"): không biểu tượng vui, huy hiệu "NGƯỜI LỚN TUỔI · BỆNH NỀN" tắt trước chữ "tử vong" 2 giây; dòng nguồn nhỏ "Số ca ghi nhận, WHO" nếu hiện con số | chỉ `thump-soft-01` hoặc im lặng |
| s7 | 44,7 đến 50,0 | `07-kiem-soat-cua-khau` | lia dọc hành lang sân bay, huy hiệu "TĂNG GIÁM SÁT"; nhạc đổi sang bài kết ở đầu cảnh s8 | `light-sweep-01` |
| s8 | 50,3 đến 56,3 | `08-chua-co-vac-xin` | đẩy vào giá lọ rỗng; huy hiệu "CHƯA CÓ VẮC XIN" | `window-open-01`; nhạc kết vào (`harp-sweep-01`) |
| s9 | 56,5 đến 65,4 | `09-rua-tay-xa-phong` rồi `10-khau-trang-nhiet-ke` (cắt ở "đeo khẩu trang") | huy hiệu "RỬA TAY · CHE MIỆNG KHI HO"; lạc đà dùng lại ảnh `03` (cắt cận khác) ở câu "lạc đà" cuối cảnh, thêm dấu gạch chéo 2D lên ly sữa | `pop-01`; `hard-pop-01` cho dấu gạch |
| s10 | 65,6 đến 74,5 | `11-theo-doi-suc-khoe-14-ngay` | đẩy chậm; huy hiệu "THEO DÕI 14 NGÀY"; danh sách tick: đeo khẩu trang, gọi trước khi đến, khai lịch sử đi lại | `tick-core-01`, `tick-soft-01` |
| s11 | 74,8 đến 81,5 | `01-virus-corona-gai` (lùi ra, ánh ấm) rồi màn kết | thẻ chữ lớn #2 "KHÔNG HOANG MANG · KHÔNG CHỦ QUAN"; câu kết "Follow để hiểu rõ hơn…"; dòng "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." | `swell-heaven-01` sting kết |

## Nhạc và SFX

- Chính `vastness` từ 0,0; bài kết `just-keep-walking` vào từ giây 50,3 (đầu cảnh s8, lúc lời chuyển sang việc nên làm): `<Mix music="vastness" musicEnd="just-keep-walking" musicEndAt={50.3} />`, chéo 1,5 giây. Giấy phép: Mixkit, không ghi công, chỉ cục bộ (`audio-local`, cần copy vào máy dựng). Caption không cần dòng ghi công.
- Quy tắc không lặp: vastness và just-keep-walking: chưa dùng làm bài chính ở V043–V056 (just-keep-walking chỉ nằm trong V045). Đoạn s2 và s6 có chữ "tử vong": nhạc ít giai điệu, không SFX vui trong 2 giây quanh chữ đó.
- SFX theo cột cuối bảng; đổi giữa các SFX cùng nhóm, không lặp một SFX cho mọi nhãn. SFX không vui quanh chữ "tử vong", "ung thư" (cách 2 giây): chỉ `thump-soft-01` hoặc im lặng.

## Điểm cần chú ý khi dựng

- Câu kết đọc thành lời và hiện phụ đề: "Follow để hiểu rõ hơn về cơ thể mình nhé!". Màn kết dùng `ManKetRuou` với dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: ..." theo `NGUON.md`.
- Mỗi thẻ chữ lớn giữ tối thiểu 2,5 giây, nằm trong vùng an toàn; thẻ trải hai cảnh thì bọc `LopPhu`.
- Ảnh không lặp quá 2 cảnh liền: ảnh dùng lại ở bảng trên đều cách ≥ 2 cảnh hoặc cắt cận vùng khác.
- Nghe lại giọng đọc sau khi dựng (xem kết quả kiểm tra phát âm trong báo cáo kịch bản).
