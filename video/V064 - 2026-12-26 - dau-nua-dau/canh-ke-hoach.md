# V064 "Đau nửa đầu (migraine)" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo 26/12/2026 (Ngọc Linh): tổng 82,68 giây (lời đọc đến 80,28 giây + 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Mốc ở `video/public/dau-nua-dau/timeline.json` (file này không commit).
Chưa dựng code cảnh. Ảnh vẽ vào `video/public/dau-nua-dau/anh/` (xem `anh.json`, 10 ảnh, ước tính 0,18 USD (dry-run), trần 2 USD; chạy `npm run anh -- V064` khi có khoá). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện), cảnh đầu dùng `moDau` + `MoDauManh`, màn kết `ManKetRuou`. Phụ đề y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền; thẻ chữ lớn tối đa 2, còn lại là huy hiệu nhỏ.

## Nhạc, SFX

- Nhạc chính `vastness` (Mixkit, không ghi công, 88 s, vai "mở đầu / vì sao"), bài kết `icy-realm` (CC0, `video/public/music/`) ở s8-s9: `music="vastness" musicEnd="icy-realm" musicEndAt={S(8) - 0.3}`. Hạ nhạc 2,5 dB ở s6 (dấu hiệu nguy hiểm).
- SFX: `swoosh-core-01` 0,0 và `riser-soft-01` trước "Đó có phải"; `pop-01`/`hard-pop-01` cho nhãn; `light-sweep-01` cho thẻ; `tick-core-01` giữa các ý; s6 chỉ `thump-soft-01`; `chime-soft-01` ở "điều trị giúp kiểm soát"; `harp-sweep-01` + `bell-low-01` ở s9.

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy / lớp phủ | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 8,55 | s1 | s1-dau-nhoi-mot-ben | mở đầu mạnh: cận thái dương phát sáng rồi cắt ra toàn đầu; vòng xung lan | `MoDauManh` "Đau đầu hay đau nửa đầu?"; thẻ "ĐAU NỬA ĐẦU" ở "migraine." |
| 8,80 đến 18,05 | s2 | s2-nao-mach-mau | lia theo mạch máu, vùng cam đập nhịp | nhãn "Dây thần kinh", "Mạch máu" |
| 18,30 đến 26,70 | s3 | s3-phong-toi, rồi s3-anh-sang-choi (từ "sợ ánh sáng") | phòng tối: trôi chậm; ánh sáng: chói tăng rồi tắt | thẻ "CƠN KÉO DÀI 4 GIỜ – 3 NGÀY" ở "4" |
| 26,95 đến 35,83 | s4 | s4-aura | cung sáng răng cưa lan từ góc khung ra giữa, đẩy nhẹ | thẻ "AURA: DẤU HIỆU BÁO TRƯỚC"; `light-sweep-01` |
| 36,08 đến 45,86 | s5 | s5-yeu-to-khoi-phat, rồi s5-nhat-ky (từ "Ghi nhật ký") | lia từ cà phê sang bát phở bỏ dở; nhật ký: đẩy vào trang trống | chip "STRESS · BỎ BỮA · CAFFEINE" |
| 46,11 đến 57,81 | s6 | s6-cap-cuu | đẩy rất nhẹ, đèn đỏ ở xa nhấp chậm | thẻ "DẤU HIỆU NGUY HIỂM: CẤP CỨU" giữ tối thiểu 2,5 s; nhạc hạ; `window-open-01` |
| 58,06 đến 67,24 | s7 | s7-thuoc-giam-dau | đẩy nhẹ, glow đỏ cảnh báo nhạt | thẻ "KHÔNG LẠM DỤNG THUỐC GIẢM ĐAU" ở "hai" |
| 67,49 đến 75,47 | s8 | s8-ban-bac-si | lia chậm bàn làm việc | thẻ "ĐIỀU TRỊ GIÚP KIỂM SOÁT"; `chime-soft-01`; đổi nhạc kết |
| 75,72 đến 80,28 | s9 | s1-dau-nhoi-mot-ben (lùi ra, vòng xung tắt dần) | lùi 1,3 về 1,05 | câu kết; `harp-sweep-01`, `bell-low-01` |
| 80,28 đến 82,68 | màn kết | thương hiệu | | dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" |

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s1-dau-nhoi-mot-ben.png`: đầu trong suốt không có mắt mũi miệng (AI hay vẽ mặt người); nếu có mặt, xóa và vẽ lại.
2. `s4-aura.png`: trừu tượng, không có đồ vật; kiểm không chữ.
3. `s2-nao-mach-mau.png`: não nhìn từ bên trái, không sọ.
