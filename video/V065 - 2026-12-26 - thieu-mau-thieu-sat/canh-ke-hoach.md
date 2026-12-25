# V065 "Thiếu máu thiếu sắt" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo 26/12/2026 (Ngọc Linh): tổng 83,60 giây (lời đọc đến 81,20 giây + 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Mốc ở `video/public/thieu-mau-thieu-sat/timeline.json` (file này không commit).
Chưa dựng code cảnh. Ảnh vẽ vào `video/public/thieu-mau-thieu-sat/anh/` (xem `anh.json`, 10 ảnh, ước tính 0,18 USD (dry-run), trần 2 USD; chạy `npm run anh -- V065` khi có khoá). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện), cảnh đầu dùng `moDau` + `MoDauManh`, màn kết `ManKetRuou`. Phụ đề y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền; thẻ chữ lớn tối đa 2, còn lại là huy hiệu nhỏ.

## Nhạc, SFX

- Nhạc chính `hazy-after-hours` (Mixkit, không ghi công, 72 s, vai "giải thích / số liệu"), bài kết `a-new-town` (CC0, `video/public/music/`) từ s8: `music="hazy-after-hours" musicEnd="a-new-town" musicEndAt={S(8) - 0.3}` (đổi bài trước giây 70 vì `hazy-after-hours` chỉ dài 72 s).
- SFX: `swoosh-core-01` 0,0 và `riser-soft-01` trước "Vì sao"; `pop-01`/`hard-pop-01` cho nhãn; `light-sweep-01` cho thẻ; `thump-soft-01` một lần cho con số chính ở s4; `tick-core-01`; `chime-soft-01` ở s8; `harp-sweep-01` + `bell-low-01` ở s9. Không có chữ "ung thư" trong lời.

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy / lớp phủ | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 6,54 | s1 | s1-cau-thang-met | mở đầu mạnh: cận bàn tay trên tay vịn rồi cắt ra cầu thang; đẩy chậm | `MoDauManh` "Mệt hoài, có thể do thiếu sắt?"; thẻ "THIẾU SẮT" |
| 6,79 đến 13,20 | s2 | s2-hong-cau, rồi s2-oxy-tren-hong-cau (từ "chở oxy") | hồng cầu trôi theo mạch; sau đó đẩy vào một hồng cầu có bọt oxy bám | nhãn "Hồng cầu", "Huyết sắc tố (hemoglobin)" |
| 13,45 đến 22,79 | s3 | s3-pin-yeu | pin: glow yếu thở nhịp chậm, vòng sáng mờ dần | thẻ "MÁU CHỞ ÍT OXY"; `tick-core-01` |
| 23,04 đến 35,00 | s4 | s4-phu-nu-tre-em | đẩy nhẹ vào bóng phụ nữ mang thai và bàn tay trẻ nhỏ | thẻ số "WHO: 30% · 37% · 40%" kèm ghi chú nhỏ "phụ nữ 15–49 tuổi · thai phụ · trẻ 6–59 tháng"; thanh ngang mọc theo lời; `thump-soft-01` |
| 35,25 đến 42,17 | s5 | s5-an-dam | lia chậm bát cháo | huy hiệu "NGƯỜI DỄ THIẾU SẮT"; bốn biểu tượng nhỏ hiện lần lượt (kinh nguyệt, thai kỳ, ăn dặm, mất máu) |
| 42,42 đến 53,18 | s6 | s6-thuc-pham-giau-sat, rồi s6-cam-ca-chua (từ "cam hay cà chua") | lia ngang bàn thức ăn; cam: đẩy vào giọt nước | thẻ "SẮT + VITAMIN C"; `pop-01` |
| 53,43 đến 63,54 | s7 | s7-vien-sat | đẩy nhẹ, glow đỏ cảnh báo nhạt | thẻ "KHÔNG TỰ UỐNG SẮT DÀI NGÀY"; `window-open-01` |
| 63,79 đến 73,80 | s8 | s8-xet-nghiem-mau | đẩy vào ống máu | thẻ "TÌM NGUYÊN NHÂN"; `chime-soft-01`; đổi nhạc kết |
| 74,05 đến 81,20 | s9 | s1-cau-thang-met (lùi ra, ánh sáng sáng dần) | lùi 1,3 về 1,05 | câu kết; `harp-sweep-01`, `bell-low-01` |
| 81,20 đến 83,60 | màn kết | thương hiệu | | dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" |

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s2-oxy-tren-hong-cau.png`: hồng cầu hình đĩa lõm hai mặt, không thêm cơ quan.
2. `s4-phu-nu-tre-em.png`: bóng đen, không mặt; kiểm kỹ.
3. `s1-cau-thang-met.png`: chỉ bàn tay và cầu thang, không vẽ mặt.
