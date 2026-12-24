# V052 "Đục thủy tinh thể": kế hoạch cảnh (chưa dựng code)

Khuôn lai ảnh AI, dọc 9:16 (1080x1920), `khuon: ngan-anh-ai` (tên tạm, đặt tên khi dựng). Lời ở `script.json`, nguồn ở `NGUON.md`, ảnh ở `anh.json` (10 ảnh). Giọng điệu: `docs/video-giong-dieu.md` (chủ đề không có chữ nhạy cảm; vẫn không đùa trên người bệnh).
Giọng VieNeu "Ngọc Linh": lời đọc 83,5 giây, tổng 85,9 giây (kể cả 2,4 giây màn kết). Ngày đăng 24/03/2027 17:30. Mốc dưới đây lấy từ `public/duc-thuy-tinh-the/timeline.json` (mốc chữ chính xác dùng `words` trong file đó khi dựng).

## Nhạc và SFX (đã ghi vào tệp nhận nhạc)

- Chính `pop-06` (Mixkit, không ghi công), kết `late-night-radio` (CC BY, Kevin MacLeod): `<Mix music="pop-06" musicEnd="late-night-radio" musicEndAt={59} />`, chéo 1,5 giây ngay trước cảnh s10 (60,4 s). Caption đã có dòng ghi công `Late Night Radio`.
- Mọi bài đã dùng trong V035–V042 nên không thể "không trùng"; chọn bài cách xa nhất theo thứ tự đăng: `pop-06` (V042, đăng 04/03) cách V052 chín video, `late-night-radio` (V036, đăng 20/02) cách hơn 10 video.
- SFX (đổi giữa các nhãn, không dùng một âm cho mọi nhãn): `swoosh-core-01` ở 0,0; `riser-soft-01` ở 4,5; `pop-01` cho nhãn "Thể thủy tinh" (10,5); `hard-pop-01` cho "Con ngươi" (12,1); `window-open-01` cho "Protein vón cục" (17,2); `light-sweep-01` khi vào s4 (20,6); `thump-soft-01` cho "80 tuổi" (46,4); `pop-03`, `click-01`, `hard-pop-01`, `pop-01` cho bốn thẻ yếu tố nguy cơ (s7); `pop-03` cho nhãn "Thấu kính nhân tạo" (55,2); `harp-sweep-01` chuyển cảnh (60,4); `tick-core-01`, `tick-soft-01`, `tick-core-01` cho ba dấu tick (s11); `chime-soft-01` sau tick cuối (~74,5); `bell-low-01` sting kết (83,5).

## Cảnh theo giây

Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện). Điểm trỏ nhãn (x, y là phân số khung) ghi gần đúng, chốt sau khi có ảnh thật. Phụ đề ở y 1150–1300, hình chính trong y 250–1150, từ y 1450 trở xuống chỉ nền.

| Giây | Cảnh | Hình và chuyển động |
|---|---|---|
| 0,0–8,8 | s1 | Ảnh `01-ong-kinh-may-anh` (nửa kính trong, nửa mờ sương). Đẩy máy chậm scale 1,05→1,25, lia nhẹ sang nửa mờ. Câu hỏi móc 3 giây đầu hiện bằng phụ đề lớn. Từ khoá "ĐỤC DẦN" ở 6,5 s, nửa mờ tối thêm một nấc lúc đó. |
| 9,1–13,6 | s2 | Ảnh `02-mat-cat-doc` (mặt cắt mắt). Máy bắt đầu toàn cảnh rồi đẩy về thể thủy tinh (scale 1,0→1,35, dịch về điểm thể thủy tinh ~(0,5; 0,42)). Nhãn "Thể thủy tinh" ở 10,5 s trỏ vào thể thủy tinh; nhãn "Con ngươi" ở 12,1 s trỏ vào lỗ giữa mống mắt (~(0,40; 0,40)). |
| 13,6–15,5 | s2 | Cắt sang ảnh `03-the-thuy-tinh-trong` ("hội tụ ánh sáng"): tia sáng vàng hội tụ một điểm, lớp glow vàng chạy theo tia (`glow` nhấp nháy nhẹ). Mốc cắt chốt theo chữ "hội tụ" trong `words`. |
| 15,8–20,3 | s3 | Ảnh `04-protein-von-cuc`. Lia ngang từ trái (sợi trong, đều) sang phải (vón cục) trong 4 giây. Nhãn "Protein vón cục" ở 17,2 s trỏ vào cụm xám trắng bên phải (~(0,7; 0,5)). |
| 20,6–27,1 | s4 | Ảnh `05-the-thuy-tinh-duc` (sửa từ `03`). Đẩy vào vùng đục giữa thể thủy tinh; glow trắng sữa tăng dần ở vùng đục; tia sáng bên phải mờ đi. Thẻ chữ lớn thứ nhất "ĐỤC THỦY TINH THỂ" ở 22,5 s (một trong hai thẻ chữ của video). |
| 27,3–33,7 | s5 | Ảnh `06-nhin-qua-kinh-mo`. Máy đẩy nhẹ và rung sáng nhẹ (hiệu ứng mờ nhòe tăng dần). Cột bốn biểu tượng nhỏ cạnh trái (y 300–900) hiện lần lượt theo lời: nhòe, màu nhạt, chói, quầng sáng; glow nhấp nháy quanh đèn lúc "quầng sáng" (33,3 s). Không có chữ lớn. |
| 34,0–39,3 | s6 | Ảnh `05` làm mờ 40%, thanh trượt 2D "tiến triển" chạy rất chậm từ trong sang đục (không số liệu) trong suốt cảnh; từ khoá "TIẾN TRIỂN CHẬM" ở 37,9 s. Không khung nào đứng yên quá 1 giây (máy trôi nhẹ). |
| 39,6–45,8 | s7 | Ảnh `07-nguoi-lon-tuoi-duoi-nang` (người từ phía sau), đẩy chậm. Bốn thẻ biểu tượng 2D (tuổi, giọt máu tiểu đường, điếu thuốc, mặt trời) hiện lần lượt trên ảnh theo lời, thẻ "tuổi tác" sáng trước (41,2 s). |
| 46,1–50,4 | s8 | Nền ảnh `07` mờ 50%. Sơ đồ 2D hàng người nhỏ (biểu tượng, không mặt): đa số hàng đổi sang màu "đã bị hoặc đã mổ" khi đọc "tám mươi". Thẻ chữ lớn thứ hai "80 TUỔI: ĐA SỐ ĐÃ BỊ HOẶC ĐÃ MỔ" ở 46,4 s, dòng nguồn nhỏ "NEI/NIH". `thump-soft-01` một lần. |
| 50,6–56,5 | s9 | Ảnh `08-the-thuy-tinh-nhan-tao` đẩy từ xa vào; "PHẪU THUẬT" ở 52,6 s; nhãn "Thấu kính nhân tạo" ở 55,2 s trỏ vào đĩa trong suốt (~(0,5; 0,4)). |
| 56,5–60,2 | s9 | Sơ đồ 2D hai ô: "đục nhẹ: theo dõi" và "ảnh hưởng sinh hoạt: bàn với bác sĩ nhãn khoa" (biểu tượng mắt và kính lúp, không mặt người). Không hứa kết quả mổ, không số tỉ lệ thành công. |
| 60,4–64,5 | s10 | Ảnh `09-kinh-ram-non-rong-vanh`, `harp-sweep-01` chuyển cảnh, nhạc kết vào. Phụ đề nhấn "KÍNH RÂM + NÓN" ở 62,7 s. |
| 64,5–69,0 | s10 | Ảnh `10-kham-mat` đẩy từ xa vào; "60+: KHÁM MẮT" nhấn ở 65,2 s bằng phụ đề (không thêm thẻ chữ thứ ba). |
| 69,2–75,4 | s11 | Ảnh `10` lùi nhẹ; ba ô tick 2D hiện lần lượt: nhìn mờ, chói, quầng sáng quanh đèn; rồi "ĐI KHÁM MẮT" ở 72,2 s. Cảnh nghiêm vừa đủ, không SFX vui. |
| 75,6–83,5 | s12 | Ảnh `01-ong-kinh-may-anh` lần hai, lần này lùi ra (scale 1,25→1,05) như ống kính được lau, thể thủy tinh thì không (không cần hiệu ứng "lau"). Câu "Follow để hiểu rõ hơn về cơ thể mình nhé!" đọc và hiện phụ đề. |
| 83,5–85,9 | kết | Màn thương hiệu "Hiểu Đúng Y Khoa" 2,4 giây, dòng nhỏ "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: NEI/NIH, NHS." |

## Lưu ý dựng

- Ảnh dùng lại: `01` (s1 và s12). Ảnh 10 cảnh tương ứng 10 ảnh trong `anh.json`; `05` cần có `03` trước (xem mục ảnh khó trong báo cáo).
- Không vẽ mặt người bệnh; `07` chỉ thấy lưng.
- Kiểm tra trước khi xuất: nghe lại phát âm "protein" (đã đổi thành "prô tê in") và "Follow"; kiểm bố cục an toàn Reels.
