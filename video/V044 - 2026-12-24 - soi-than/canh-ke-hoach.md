# V044 "Sỏi thận hình thành thế nào?" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo: tổng 83,85 giây (9 cảnh, mốc ở `video/public/soi-than/timeline.json`, file này không commit). Đăng 08/03/2027.
Chưa dựng code cảnh. Ảnh vẽ ở `video/public/soi-than/anh/<file>` (xem `anh.json`). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện). Đánh số bằng "Bước 1 đến 4" (một quá trình), không dùng chữ "Bản".

## Nhạc, SFX

- Nhạc chính `sincerely` (CC BY, Kevin MacLeod) cả video, vào dần từ 0 s; bài kết `reawakening` (CC BY) bằng `musicEnd="reawakening" musicEndAt={58.6}` (đúng lúc cảnh phòng sỏi s8 bắt đầu, sau đoạn cảnh báo). Caption đã có dòng ghi công cho cả hai bài.
- Đoạn cảnh báo s7 (53,35 đến 58,80 s): giọng trấn an, không có chữ ung thư; chỉ `thump-soft-01` một lần ở 53,4 s, không pop vui.
- SFX khác theo `docs/video-nhac-sfx.md`: `swoosh-core-01` + `riser-soft-01` cho hook; `window-open-01` cho thẻ "Bước"; `pop-01` và `hard-pop-01` đổi phiên cho nhãn; `tick-core-01` khi hết mỗi bước; `chime-soft-01` ở "Còn phòng sỏi" (59,05 s).

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 6,31 | s1 hook | AI `s1-vien-soi-nho.png` | đẩy chậm 1,05 → 1,35 vào viên sỏi | thẻ chữ "BẰNG HẠT CÁT" ở 1,11 s; glow đỏ nhạt ở viên sỏi từ 1,5 s; `swoosh-core-01` 0,0; `riser-soft-01` ~4,3 |
| 6,56 đến 16,02 | s2 Bước 1 | AI `s2-than-cat-doc.png` (6,56 đến 10,3) rồi `s2-nuoc-tieu-khoang-chat.png` (10,3 đến 16,02) | ảnh 1: đẩy vào bể thận; ảnh 2: trôi chậm ngang | thẻ "BƯỚC 1: KHOÁNG CHẤT TRONG NƯỚC TIỂU" ở 6,66; nhãn Thận 7,27 (trỏ vào vỏ thận), Canxi 10,98 (trỏ vào một hạt); `window-open-01` 6,66; `pop-01` 7,27; `hard-pop-01` 10,98; `tick-core-01` 15,9 |
| 16,27 đến 21,66 | s3 Bước 2 | AI `s3-ket-lai-thanh-hat.png` | đẩy vào hạt cứng đang hình thành | thẻ "BƯỚC 2: KẾT LẠI THÀNH HẠT CỨNG" ở 16,37; glow ở hạt từ 18 s; `window-open-01` 16,37; `tick-core-01` 21,5 |
| 21,91 đến 28,52 | s4 Bước 3 | AI `s4-ba-co-soi.png` | lia dọc từ trên xuống (nhỏ → to) theo ba nhãn | thẻ "BƯỚC 3: LỚN DẦN" ở 22,01; nhãn Hạt cát 24,66 (trỏ nhóm trên), Hạt đậu 25,96 (nhóm giữa), Bóng golf 28,27 (nhóm dưới); `window-open-01` 22,01; `pop-01` 24,66; `hard-pop-01` 25,96; `pop-01` 28,27 |
| 28,77 đến 42,91 | s5 | (a) 28,77 đến 34,5: sơ đồ 2D lưới 4 thẻ biểu tượng "CANXI", "AXIT URIC", "STRUVITE", "CYSTINE", thẻ canxi tô sáng "PHỔ BIẾN NHẤT" khi nói "sỏi canxi"; (b) 34,5 đến 42,91: AI `s5-soi-canxi.png` | (a) thẻ hiện lần lượt theo lời; (b) đẩy vào viên sỏi | (b) thẻ chữ "CANXI KHÔNG PHẢI THỦ PHẠM" ở 38,28; thẻ nhỏ "Nguồn: NIDDK" cạnh thẻ; `window-open-01` mỗi thẻ ở (a) |
| 43,16 đến 53,10 | s6 Bước 4 | AI `s6-duong-tiet-nieu.png` (43,16 đến 47,6) rồi `s6-soi-ket-nieu-quan.png` (47,6 đến 53,10) | ảnh 1: lia từ thận xuống bàng quang; ảnh 2: đẩy vào chỗ sỏi kẹt | thẻ "BƯỚC 4: ĐI XUỐNG ĐƯỜNG TIỂU" ở 43,26; nhãn Niệu quản 44,85, Sỏi kẹt 48,26 (trỏ vào viên sỏi); glow đỏ nhẹ ở sỏi kẹt từ 48,3; `window-open-01` 43,26; `pop-01` 44,85; `hard-pop-01` 48,26 |
| 53,35 đến 58,80 | s7 báo động | AI `s7-dau-lung-hong.png`; sau đó lưới 2D 4 biểu tượng (đau dữ dội, nước tiểu có máu, buồn nôn, sốt hoặc ớn lạnh) hiện theo lời | đẩy chậm, không rung; glow đỏ ấm ở hông | thẻ "ĐI KHÁM NGAY" ở 57,92 (phải hiện đủ trước 58,8); chỉ `thump-soft-01` 53,4; không pop vui, không chime |
| 59,05 đến 71,70 | s8 phòng sỏi | AI `s8-ly-nuoc.png` (59,05 đến 65) rồi lưới 2D hai thẻ "ĂN BỚT MẶN", "ĐỪNG QUÁ NHIỀU ĐẠM ĐỘNG VẬT" (65 đến 69) rồi thẻ "HỎI BÁC SĨ" (69 đến 71,7) | ảnh ly: đẩy nhẹ 1,0 → 1,15 | thẻ "UỐNG ĐỦ NƯỚC" ở 60,84; thẻ mặn và đạm theo chữ "mặn", "đạm"; thẻ "HỎI BÁC SĨ" theo chữ "hỏi"; `chime-soft-01` 59,1; `window-open-01` mỗi thẻ |
| 71,95 đến 81,45 | s9 kết | nền AI `s1-vien-soi-nho.png` làm mờ; biểu đồ cột 2D hai cột (11 % nam, 6 % nữ) kèm nguồn "NIDDK (Mỹ)", sau đó lùi về thương hiệu | cột mọc lên theo lời ở 74,61; lùi máy 1,35 → 1,05 ở câu Follow | thẻ chữ "MỸ: 11% NAM · 6% NỮ" ở 74,61; phụ đề câu kết "Follow để hiểu rõ hơn về cơ thể mình nhé!"; `harp-sweep-01` ~78; `bell-low-01` ~81 |
| 81,45 đến 83,85 | màn kết | thương hiệu, dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" | | |

Phụ đề ở y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền.

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s2-than-cat-doc.png`: lát cắt thận (vỏ, tháp tuỷ, bể thận, niệu quản, mạch rốn thận).
2. `s6-duong-tiet-nieu.png`: hai thận, hai niệu quản, bàng quang đúng vị trí và đối xứng.
3. `s6-soi-ket-nieu-quan.png`: ống niệu quản có một viên sỏi, giãn phía trên, hẹp phía dưới. (Dễ sai thêm: `s4-ba-co-soi.png` vì vật so sánh đúng cỡ.)
