# V048 "Làn da chống nắng ra sao?": kế hoạch cảnh (khuôn lai ảnh AI, dọc 1080x1920)

Mốc giây theo `public/da-chong-nang/timeline.json` (giọng Ngọc Linh, đã tạo 24/12/2026): tổng 92,6 giây (lời đọc đến 90,2 giây + 2,4 giây màn kết). Dài hơn 90 giây nên job đăng đi qua `/videos`, không qua API Reels (giống V036).
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, chừa lề phải 160 px, từ y 1450 trở xuống chỉ là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa" (`CanhAnh` tự hiện). Tối đa 2 thẻ chữ lớn cho cả video: dùng ở s5 và s9; mọi `tu_khoa` còn lại là huy hiệu nhỏ gắn lên hình.

Ảnh ở `anh.json` (đặt trong `public/da-chong-nang/anh/`). Ảnh khó vẽ thử trước: `02-mat-cat-da`, `03-tia-uv-vao-da` (có `from`), `04-te-bao-sac-to`.

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 6,6 | `01-da-duoi-nang` | đẩy vào 1,05 đến 1,25, lia nhẹ lên trái; lớp sáng ấm góc trên trái từ 0,0 | móc câu trong 3 giây đầu: chữ chạy phụ đề từ giây 0. Huy hiệu "DA ĐANG KÊU CỨU" lúc 6,2. `swoosh-core-01` ở 0,0, `riser-soft-01` tại 3,6 trước câu "Và vì sao…" |
| s2 | 6,9 đến 11,8 | `02-mat-cat-da` | lùi ra từ 1,3 về 1,0, lia từ trên xuống dưới theo lời đọc; nhãn gạch nối: "Biểu bì" 7,9, "Lớp bì" 8,1, "Lớp mỡ dưới da" 11,2 | nhãn đặt lệch hai bên để không chồng nhau (7,9 và 8,1 sát nhau: nhãn thứ hai chờ 0,3 giây); `pop-01` mỗi nhãn |
| s3 | 12,1 đến 20,7 | `03-tia-uv-vao-da` | đẩy chậm 1,0 đến 1,2 hướng lớp biểu bì rồi lia xuống lớp bì lúc 17,4; nhãn "UVB" 14,3 trỏ vào lớp ngoài, "UVA" 17,4 trỏ vào lớp sâu; lớp sáng tím theo từng tia | huy hiệu "UVB: CHÁY NẮNG" 14,3 và "UVA: LÃO HÓA" 17,4 (sát nhãn); `light-sweep-01` mỗi lần |
| s4 | 21,0 đến 28,1 | `04-te-bao-sac-to` | đẩy vào 1,1 đến 1,4 tập trung tế bào sao nâu; nhãn "Tế bào sắc tố" 22,8; lớp sáng nâu ấm tại tế bào 24,8 | huy hiệu "MELANIN" 24,8; `snap-fit-01` khi hạt melanin gắn |
| s5 | 28,3 đến 36,5 | `05-da-ram-nang` | lia ngang qua vệt rám, đẩy 1,05 đến 1,2 | **thẻ chữ lớn #1** "RÁM NẮNG = TỔN THƯƠNG" lúc 31,9 (giữ 3 giây); `thump-soft-01` một lần lúc 31,9, không SFX vui |
| s6 | 36,8 đến 45,3 | `06-dna-ton-thuong` | đẩy vào 1,1 đến 1,35 về đoạn xoắn bị hỏng; nhãn "DNA bị tổn thương" 39,8; lớp sáng đỏ nhạt nhấp nháy chậm tại chỗ hỏng | **vùng nghiêm**: "ung thư" ở 43,0 đến 43,2 (cách 2 giây trước và sau: 41,0 đến 45,2) chỉ im lặng hoặc `thump-soft-01`; không nhân vật, không SFX vui, không huy hiệu mới trong khung này |
| s7 | 45,5 đến 56,2 | `07-che-chan-nang` | trấn an ngay sau đoạn nặng: lia chậm qua món đồ, đẩy 1,0 đến 1,2 | huy hiệu "TRÁNH 10H – 16H" 49,9; nhãn gạch nối: "Bóng râm" 52,5, "Áo dài tay" 53,1, "Mũ rộng vành" 54,2, "Kính chống UV" 54,9 (hoặc biểu tượng 2D nhỏ cạnh ảnh); `chime-soft-01` ở 45,6 ("Tin tốt"), `pop-01` mỗi nhãn |
| s8 | 56,4 đến 68,9 | `09-lop-kem-tren-da` | đẩy vào 1,05 đến 1,25 lớp màng trên biểu bì; từ 64,3 lớp sáng tím mờ dần tại màng khi nói "97%" | huy hiệu "SPF 30+ PHỔ RỘNG" 61,1; số "97%" hiện 64,3 kèm dòng nguồn nhỏ "Nguồn: AAD" (quy tắc ghi nguồn số liệu); `thump-soft-01` ở 64,3 |
| s9 | 69,1 đến 77,6 | `08-boi-kem-chong-nang` | đẩy chậm 1,05 đến 1,25 theo bàn tay | **thẻ chữ lớn #2** "30 ML · 15 PHÚT · 2 GIỜ" lúc 70,9 (có thể tách 3 ý hiện lần lượt 70,9 / 73,8 / 75,3); `tick-core-01` mỗi ý, `chime-soft-01` cuối |
| s10 | 77,8 đến 85,5 | `11-soi-nuot-ruoi-da` | đẩy vào 1,0 đến 1,15; khung tròn như kính lúp | huy hiệu "BẤT THƯỜNG > 4 TUẦN: ĐI KHÁM" 83,9; giọng nghiêm vừa đủ, không SFX vui; `harp-sweep-01` chuyển cảnh ở 85,3 |
| s11 | 85,8 đến 90,2 (+2,4 kết) | `10-duong-co-bong-ram` rồi màn kết thương hiệu | đẩy chậm 1,0 đến 1,15, mờ dần sang màn kết thương hiệu lúc 90,2 | câu "Follow để hiểu rõ hơn về cơ thể mình nhé!" (phụ đề, 87,6 đến 90,2); `swell-heaven-01` sting kết; dòng "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." |

## Nhạc và SFX

- Nhạc chính `sci-fi-game` (Mixkit, không ghi công) từ 0,0; bài kết `digital-clouds` (Mixkit) vào từ giây 66 (`musicEnd="digital-clouds" musicEndAt={66}`, chéo 1,5 giây; `sci-fi-game` chỉ dài 87 giây và `digital-clouds` dài 66,9 giây nên đủ phủ đến 92,6). Mức `MUSIC_VOLUME` 0,08 giữ nguyên.
- Khớp quy tắc không lặp: `sci-fi-game` chỉ dùng làm bài chính ở V039 (cách 9 video); `digital-clouds` ở V042 và V053 (cách 6 và 5 video).
- Bản cục bộ hai bài Mixkit nằm ở `audio-local/music/` trên máy dựng; không commit.

## Điểm cần chú ý khi dựng

- Không có nhân vật hoạt hình: toàn bộ là ảnh và nhãn, nên quy tắc cười/đùa chỉ cần giữ giọng đọc và SFX.
- Nghe lại giọng đọc: "SPF" (ét pê ép), "UVA/UVB" (u vê a, u vê bê), "DNA" (đê en a), "30 ml" (ba mươi mi li lít), "97%" (chín mươi bảy phần trăm), "CDC" (xê đê xê, đã khai báo trong `phat_am`). Chưa nghe được ở đợt này.
- Ảnh 03 và 09 dùng `from` nên cần chạy lệnh vẽ hai lượt.
