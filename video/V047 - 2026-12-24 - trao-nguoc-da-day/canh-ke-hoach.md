# V047 "Trào ngược dạ dày thực quản" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo: tổng 85,26 giây (10 cảnh, mốc ở `video/public/trao-nguoc-da-day/timeline.json`, file này không commit). Đăng 14/03/2027.
Chưa dựng code cảnh. Ảnh vẽ ở `video/public/trao-nguoc-da-day/anh/<file>` (xem `anh.json`). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện). Không đánh số, không dùng chữ "Bản".

## Nhạc, SFX

- Nhạc chính `down-the-river` (Mixkit, 68 s, không ghi công; V035 chỉ dùng nó làm bài kết) từ 0 s; bài kết `just-keep-walking` (Mixkit, không ghi công; V041 làm bài kết) bằng `musicEnd="just-keep-walking" musicEndAt={66.7}` (đúng cảnh lời khuyên hằng ngày s9). Hai bài đều là bản dùng lại, đã ghi trong `.nhac-da-chon.txt`; nếu phiên chính muốn tránh trùng thì thay bằng bài còn dư.
- Hai bài Mixkit nằm ở `public/audio-local/music/`, máy dựng cần copy từ máy đã có (xem `docs/video-nhac-sfx.md`).
- Đoạn nghiêm túc s7 và s8 (45,32 đến 66,89 s): chỉ `tick-soft-01` nhẹ cho từng dấu hiệu và `thump-soft-01` ở 57,4 và 64,8; không pop vui, không chime, không sparkle.
- SFX khác theo `docs/video-nhac-sfx.md`: `swoosh-core-01` + `riser-soft-01` cho hook, `pop-01`/`hard-pop-01` cho nhãn, `window-open-01` cho thẻ, `chime-soft-01` ở s9 ("Còn hằng ngày").

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 6,41 | s1 hook | AI `s1-nguc-rat-bong.png` | đẩy chậm 1,05 → 1,3 xuống đoạn cuối thực quản | thẻ chữ "RÁT BỎNG GIỮA NGỰC" ở 0,28 s; glow cam nhịp nhẹ ở đoạn cuối thực quản từ 1,5 s; `swoosh-core-01` 0,0; `riser-soft-01` ~4,5 |
| 6,66 đến 13,32 | s2 | AI `s2-thuc-quan-da-day.png` | lia từ trên xuống: họng, thực quản, dạ dày | nhãn Thực quản 8,22 (trỏ vào ống), Dạ dày 10,07 (trỏ vào túi dạ dày); `pop-01` 8,22; `hard-pop-01` 10,07 |
| 13,57 đến 21,29 | s3 | AI `s3-co-that-dong.png`; chồng lớp 2D vòng cơ đóng/mở khớp lời "mở cho thức ăn xuống, rồi đóng lại" (khoảng 18 đến 21 s) | đẩy vào chỗ nối | nhãn "Cơ thắt thực quản dưới" 16,20 (trỏ vào vòng cơ); bỏ thẻ chữ trùng nhãn (thẻ `tu_khoa` ở 19,18 không dùng); `pop-01` 16,2; `tick-core-01` 21,2 |
| 21,54 đến 29,93 | s4 | AI `s4-van-yeu-trao-nguoc.png` | đẩy chậm, hơi rung nhịp theo glow cam | thẻ "TRÀO NGƯỢC" ở 22,23; nhãn Van yếu 23,01 (trỏ vào vòng cơ lỏng); glow cam lan lên thực quản từ 24 s; `light-sweep-01` 22,23; `hard-pop-01` 23,01 |
| 30,18 đến 35,57 | s5 | (a) 30,18 đến 33,6: lưới 2D 3 biểu tượng lần lượt "THỪA CÂN", "MANG THAI", "HÚT THUỐC"; (b) 33,6 đến 35,57: AI `s5-thoat-vi-hoanh.png` khi nói "thoát vị hoành" | (a) thẻ hiện theo lời; (b) đẩy vào chỗ dạ dày chui qua cơ hoành | `window-open-01` mỗi biểu tượng; `tick-core-01` 35,4 |
| 35,82 đến 45,07 | s6 | AI `s6-nuoc-chua-len-hong.png` (35,82 đến 42,0) rồi thẻ thống kê 2D (42,0 đến 45,07) | ảnh: trôi chậm lên theo dịch cam | thẻ chữ "MỸ: ~20% BỊ TRÀO NGƯỢC MẠN TÍNH" ở 42,81 (không in viết tắt GERD, ghi nguồn "NIDDK"); biểu tượng nhỏ cho ợ nóng, nước chua, khó nuốt, ho, khàn giọng hiện theo lời ở (a); `thump-soft-01` 42,8 |
| 45,32 đến 57,16 | s7 báo động | AI `s7-dau-hieu-bao-dong.png` (45,32 đến 47) rồi danh sách 2D 5 dòng hiện lần lượt: "NUỐT NGHẸN, ĐAU KHI NUỐT", "NÔN DAI DẲNG", "SỤT CÂN KHÔNG RÕ LÝ DO", "NÔN RA MÁU HOẶC BÃ CÀ PHÊ", "ĐI NGOÀI PHÂN ĐEN" | ảnh: đẩy chậm; danh sách trượt vào từng dòng theo lời | thẻ "DẤU HIỆU BÁO ĐỘNG → ĐI KHÁM" ở 56,90 (phải hiện đủ trước 57,16); `tick-soft-01` mỗi dòng; giọng trầm, không SFX vui |
| 57,41 đến 66,89 | s8 đau ngực | AI `s8-dau-nguc-do-tim.png` | đẩy chậm, glow đỏ nhạt ở bên trái tim | thẻ lớn "GỌI 115" ở 64,79 (số 115 to, chữ đỏ rượu); lưới nhỏ 3 biểu tượng "KHÓ THỞ", "ĐAU LAN HÀM", "ĐAU LAN VAI, TAY" theo lời; `thump-soft-01` 57,4 và 64,8 |
| 67,14 đến 77,07 | s9 hằng ngày | AI `s9-ke-cao-dau-giuong.png` (67,14 đến 72,5), rồi lưới 2D 4 thẻ "GIẢM CÂN", "BỎ THUỐC LÁ", "KÊ CAO ĐẦU", "ĂN UỐNG" (72,5 đến 75,5), rồi thẻ "HỎI BÁC SĨ" | ảnh: đẩy nhẹ; lưới: thẻ hiện theo lời | thẻ chữ "KÊ CAO ĐẦU KHI NGỦ" ở 70,63 (trên ảnh giường); `chime-soft-01` 67,2; `window-open-01` mỗi thẻ |
| 77,32 đến 82,86 | s10 kết | AI `s2-thuc-quan-da-day.png` lùi ra, chồng logo "Hiểu Đúng Y Khoa" | lùi 1,3 → 1,05 | phụ đề câu kết "Follow để hiểu rõ hơn về cơ thể mình nhé!"; `harp-sweep-01` 77,3; `bell-low-01` ~82 |
| 82,86 đến 85,26 | màn kết | thương hiệu, dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" | | |

Phụ đề ở y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền.

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s3-co-that-dong.png`: vòng cơ ở chỗ nối thực quản dạ dày (hay vẽ thành van cơ học hoặc sai vị trí).
2. `s4-van-yeu-trao-nguoc.png`: cùng bố cục nhưng vòng cơ lỏng và dịch cam trào lên (nên vẽ sau ảnh 1, có thể dùng `from` để giữ bố cục).
3. `s5-thoat-vi-hoanh.png`: cơ hoành hình vòm, thực quản xuyên qua, dạ dày trên chui lên ngực.
