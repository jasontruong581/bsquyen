# V063 "Gout: tinh thể urat trong khớp" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo 26/12/2026 (Ngọc Linh): tổng 80,16 giây (lời đọc đến 77,76 giây + 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Mốc ở `video/public/gout/timeline.json` (file này không commit).
Chưa dựng code cảnh. Ảnh vẽ vào `video/public/gout/anh/` (xem `anh.json`, 11 ảnh, ước tính 0,19 USD (10 ảnh gốc 0,175 + 1 ảnh sửa), trần 2 USD; chạy `npm run anh -- V063` khi có khoá). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện), cảnh đầu dùng `moDau` + `MoDauManh`, màn kết `ManKetRuou`. Phụ đề y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền; thẻ chữ lớn tối đa 2, còn lại là huy hiệu nhỏ.

## Nhạc, SFX

- Nhạc chính `pop-06` (Mixkit, không ghi công, 83 s, vai "giải thích / mở đầu"), bài kết `just-keep-walking` (Mixkit) ở s8-s9: `music="pop-06" musicEnd="just-keep-walking" musicEndAt={S(8) - 0.3}`. Mixkit chỉ có ở `audio-local/`.
- SFX: `swoosh-core-01` 0,0 và `riser-soft-01` trước "Cùng xem"; `pop-01`/`hard-pop-01` cho nhãn; `light-sweep-01` cho thẻ; `tick-core-01` giữa s5 và s6; `chime-soft-01` ở "Tin vui" (s7); `harp-sweep-01` + `bell-low-01` ở s9. Video không có chữ "ung thư"; vẫn không SFX vui ở cảnh nhiễm trùng khớp (s6).

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy / lớp phủ | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 8,96 | s1 | s1-ngon-chan-cai, rồi s1-ban-tiec-tet | mở đầu mạnh: khung cận lệch sang ngón khác rồi cắt ra ngón chân cái sưng đỏ; sau đó cắt sang bàn tiệc, đẩy nhẹ | `MoDauManh` "Vì sao ngón chân sưng đỏ?"; thẻ "GOUT" ở "gout." |
| 9,21 đến 16,40 | s2 | s2-tinh-the-urat, rồi s2-khop-ngon-chan-cai (từ "lắng quanh khớp") | tinh thể: đẩy vào, kim sáng lên lần lượt; khớp: đẩy vào khe khớp | nhãn "Axit uric", "Tinh thể urat" trỏ vào kim tinh thể |
| 16,65 đến 25,96 | s3 | s3-khop-viem (vẽ bằng `from` s2-khop-ngon-chan-cai, cần chạy `npm run anh` hai lượt) | glow đỏ ấm đập nhịp ở bao khớp; bạch cầu bao quanh tinh thể | thẻ "VIÊM KHỚP"; nhãn "Ngón chân cái" |
| 26,21 đến 35,90 | s4 | s4-bia-hai-san, rồi s4-nuoc-ngot (từ "nước ngọt") | lia từ bia sang đĩa hải sản, rồi sang ly nước ngọt | thẻ "BIA RƯỢU · NỘI TẠNG · HẢI SẢN" ở "bia"; câu đùa nhẹ "Mùa Tết thì đúng quá rồi!" (phần cơ chế, được phép) |
| 36,15 đến 45,30 | s5 | s5-than | đẩy vào cặp thận, hạt hổ phách chảy theo niệu quản | không thẻ lớn; nhãn nhỏ "Thận" nếu còn chỗ |
| 45,55 đến 54,14 | s6 | s6-kham-chan | đẩy rất nhẹ, giọng nghiêm | thẻ "SỐT + KHỚP ĐAU: ĐI KHÁM"; không SFX vui; `window-open-01` |
| 54,39 đến 65,68 | s7 | s7-thuoc | đẩy nhẹ; glow ấm | thẻ "KHÔNG TỰ DÙNG THUỐC"; `chime-soft-01` ở "Tin vui" |
| 65,93 đến 73,03 | s8 | s8-nuoc-uong | lia nhẹ từ jug sang rau củ | chip "UỐNG ĐỦ NƯỚC · BỚT BIA RƯỢU"; `light-sweep-01`; đổi sang nhạc kết |
| 73,28 đến 77,76 | s9 | s1-ngon-chan-cai (lùi ra) | lùi 1,3 về 1,05; ngón chân hết đỏ (glow tắt) | câu kết + `harp-sweep-01`, `bell-low-01` |
| 77,76 đến 80,16 | màn kết | thương hiệu | | dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" |

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s2-khop-ngon-chan-cai.png`: xương bàn chân và đốt gần của ngón cái đối diện nhau qua khe khớp (hay vẽ thừa xương).
2. `s3-khop-viem.png`: ảnh dùng `from`, phải giữ nguyên bố cục ảnh gốc; xem sau khi vẽ lượt hai.
3. `s5-than.png`: đúng hai thận, hai niệu quản.
