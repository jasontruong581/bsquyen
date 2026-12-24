# V053 "Loãng xương âm thầm": kế hoạch cảnh (chưa dựng code)

Khuôn lai ảnh AI, dọc 9:16 (1080x1920), `khuon: ngan-anh-ai` (tên tạm). Lời ở `script.json`, nguồn ở `NGUON.md`, ảnh ở `anh.json` (10 ảnh, hai ảnh sửa từ ảnh gốc). Giọng điệu: `docs/video-giong-dieu.md`; đoạn số liệu gãy xương (s7) nghiêm, s8 ngay sau đó là tin tốt.
Giọng VieNeu "Ngọc Linh": lời đọc 83,8 giây, tổng 86,2 giây (kể cả 2,4 giây màn kết). Ngày đăng 26/03/2027 17:30. Mốc lấy từ `public/loang-xuong/timeline.json` (mốc từng chữ nằm trong `words`).

## Nhạc và SFX (đã ghi vào tệp nhận nhạc)

- Chính `hazy-after-hours` (Mixkit, không ghi công), kết `digital-clouds` (Mixkit): `<Mix music="hazy-after-hours" musicEnd="digital-clouds" musicEndAt={45.5} />`, đổi bài ngay trước tin tốt (s8, 46,6 s), chéo 1,5 giây. Caption không cần dòng ghi công.
- Mọi bài đã dùng trong V035–V042; chọn bài cách xa nhất theo thứ tự đăng: `hazy-after-hours` dùng ở V041 (02/03) nên cách V053 mười một video; `digital-clouds` chỉ làm bài kết ở V042.
- SFX: `swoosh-core-01` ở 0,0; `light-sweep-01` ở ~3,2 (cắt sang cảnh tế bào); `pop-01` nhãn "Cấu trúc tổ ong" (8,8); `thump-soft-01` cho đỉnh "30 tuổi" (11,2); `window-open-01` cho chữ "LOÃNG XƯƠNG" (16,7); `pop-03` nhãn "Xương xốp, rỗng" (23,1); `hard-pop-01` "Xương hông" (35,0); `click-01` "Đốt sống" (35,8); s7 chỉ `thump-soft-01` một lần (38,8), không SFX vui; `chime-soft-01` mở tin tốt (46,7); `pop-03` (47,1) và `pop-01` (52,6) cho hai nhóm việc làm được; sáu thẻ nguy cơ s9 lần lượt `pop-01`, `pop-03`, `click-01`, `hard-pop-01`, `pop-01`, `click-01`; `window-open-01` mở s10 (66,1), `ping-01` ở 70,0; `tick-core-01`, `tick-soft-01`, `tick-core-01` cho ba ô tick s11 rồi `chime-02` (~77,0); `harp-sweep-01` mở s12 (78,1); `bell-low-01` sting kết (83,8).

## Cảnh theo giây

Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện). Điểm trỏ nhãn là phân số khung, ghi gần đúng, chốt khi có ảnh. Phụ đề y 1150–1300, hình chính y 250–1150.

| Giây | Cảnh | Hình và chuyển động |
|---|---|---|
| 0,0–3,2 | s1 | Ảnh `01-xuong-dui-cat-doc` (xương đùi cắt dọc): đẩy máy từ xa vào phần đầu xương, câu hỏi móc ở phụ đề. |
| 3,2–5,8 | s1 | Cắt sang ảnh `04-te-bao-pha-cu-xay-moi`: máy lia nhẹ từ tế bào phá (trái) sang tế bào xây (phải) đúng lúc nói "phá cũ xây mới"; glow ấm nhịp nhẹ như "đang sống"; "MÔ SỐNG" ở 3,9 s. Mốc cắt chốt theo chữ "Thật ra". |
| 6,0–10,6 | s2 | Ảnh `02-to-ong-xuong-khoe` đẩy vào chậm; nhãn "Cấu trúc tổ ong" ở 8,8 s trỏ vào lưới (~(0,5; 0,45)). |
| 10,8–16,3 | s3 | Sơ đồ 2D đường cong "độ chắc của xương theo tuổi": lên đến đỉnh rồi xuống nhẹ, không số trên trục; huy hiệu "~30 TUỔI" gắn vào đỉnh ở 11,2 s; dòng nguồn nhỏ trên hình (Mayo Clinic). Nền là ảnh `02` mờ 40%. Nếu bác sĩ bỏ câu s3 thì bỏ cảnh này (xem NGUON.md). |
| 16,6–19,6 | s4 | Ảnh `02` lại (hoặc giữ cảnh trước) với thẻ chữ lớn thứ nhất "LOÃNG XƯƠNG" ở 16,7 s. |
| 19,6–23,6 | s4 | Ảnh `03-to-ong-xuong-thung-lo` (sửa từ `02`, cùng góc máy): cắt chéo với tia sáng quét để thấy lưới thưa dần; đẩy vào các lỗ lớn; nhãn "Xương xốp, rỗng" ở 23,1 s trỏ vào một lỗ to. Mốc cắt chốt theo chữ "Những chiếc". |
| 23,8–29,4 | s5 | Ảnh `05-cot-song-khoe` trôi chậm, viền tối dần quanh khung, một đốt sống phát đỏ rất nhẹ như đang yếu mà chưa ai thấy; "ÂM THẦM" ở 28,9 s bằng phụ đề nhấn. Không SFX. |
| 29,6–34,8 | s6 | Ảnh `06-cot-song-xep-lun` (sửa từ `05`, cùng góc máy): máy đẩy vào đốt sống bị lún hình nêm, glow đỏ nhẹ ở đó khi nói "gãy xương". |
| 34,8–35,7 | s6 | Cắt sang ảnh `07-khop-hong`, nhãn "Xương hông" ở 35,0 s trỏ vào cổ xương đùi. |
| 35,7–36,9 | s6 | Về lại ảnh `06`, nhãn "Đốt sống" ở 35,8 s trỏ vào đốt lún; biểu tượng 2D cổ tay hiện ở 36,3 s. (Có thể thay bằng ba ô nhỏ cùng hiện, quyết khi dựng.) |
| 37,1–46,4 | s7 | Sơ đồ 2D: hàng ba biểu tượng người nữ (một người tô đỏ nhạt) và hàng năm biểu tượng người nam (một người tô), không mặt; "1/3 PHỤ NỮ" ở 38,8 s, "1/5 ĐÀN ÔNG" ở 40,6 s; thẻ chữ lớn thứ hai "TỪ 50 TUỔI TRỞ LÊN" cùng dòng nguồn "IOF". Nền ảnh `01` mờ 50%. Chỉ `thump-soft-01` một lần, nhạc không đổi. |
| 46,6–52,4 | s8 | Tin tốt: ảnh `10-thuc-pham-giau-canxi` đẩy chậm, "VIỆC LÀM ĐƯỢC" ở 47,1 s. Nhạc kết vào. |
| 52,4–57,4 | s8 | Ảnh `09-di-bo-buoi-sang` (người từ phía sau), "TẬP CHỊU LỰC" ở 52,6 s; sau đó hai biểu tượng nhỏ: điếu thuốc gạch chéo và ly rượu giảm mức. |
| 57,7–65,9 | s9 | Nền ảnh `07-khop-hong` mờ 50%; sáu thẻ biểu tượng 2D hiện lần lượt theo lời (lớn tuổi, sau mãn kinh, gầy, thuốc lá, rượu bia, ít vận động); "NHÓM NGUY CƠ" ở 57,8 s. Cuối cảnh thêm biểu tượng "hỏi bác sĩ" (kính lúp). |
| 66,1–73,1 | s10 | Ảnh `08-may-do-mat-do-xuong` đẩy từ xa vào; "ĐO MẬT ĐỘ XƯƠNG" ở 70,0 s. Không vẽ người nằm trên máy. |
| 73,4–77,8 | s11 | Nền ảnh `05`/`06` mờ; ba ô tick 2D: đau lưng vài tuần không đỡ, lưng còng dần, thấy mình thấp đi; "ĐI KHÁM" ở 73,5 s. |
| 78,1–83,8 | s12 | Ảnh `01` lần hai, máy lùi ra, glow ấm; đọc câu kết và "Follow để hiểu rõ hơn về cơ thể mình nhé!". |
| 83,8–86,2 | kết | Màn thương hiệu 2,4 giây, dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: NHS, MedlinePlus, IOF, BHOF." |

## Lưu ý dựng

- Hai thẻ chữ lớn: "LOÃNG XƯƠNG" (s4) và "1/3 · 1/5" (s7); các chữ khác là phụ đề nhấn hoặc nhãn trên hình.
- Ảnh dùng lại: `01` (s1 và s12), `02` (s2 và s4), `07` (s6 và nền s9).
- Ảnh `03` và `06` chỉ vẽ được sau khi `02` và `05` có file (xem báo cáo).
- Kiểm tra trước khi xuất: nghe lại phát âm "vitamin D" ("vi ta min đê") và "Follow".
