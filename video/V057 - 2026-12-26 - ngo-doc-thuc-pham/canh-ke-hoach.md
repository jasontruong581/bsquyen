# V057 "Ngộ độc thực phẩm: vi khuẩn làm gì trong bụng": kế hoạch cảnh (khuôn lai bản 2, dọc 1080x1920)

Mốc giây theo `public/ngo-doc-thuc-pham/timeline.json` (giọng Ngọc Linh, tạo 26/12/2026): lời đọc đến 86,8 giây, tổng 89,2 giây (kể cả 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Ngày đăng đề xuất 29/12/2026 17:30.
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, lề phải chừa 160 px, từ y 1450 trở xuống là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa" (`CanhAnh` tự hiện). Ảnh dùng bản độ sâu (`tao-do-sau.py`) cho parallax.
Mở đầu mạnh: `<CanhAnh moDau ...>` kèm `<MoDauManh text="Vi khuẩn làm gì trong bụng?" />` (≤ 7 từ, chủ kênh duyệt). Thẻ chữ lớn tối đa 2 cho cả video: "MẤT NƯỚC" (s6, nghiêm); "ĐI VIỆN NGAY" (s8). Các `tu_khoa` còn lại là huy hiệu nhỏ.

Ảnh ở `anh.json`. Ảnh nên vẽ thử trước (`--live --limit 3`) vì dễ sai giải phẫu hoặc dễ chen chữ: `05-nau-chin-doc-to-van-con` (nồi nấu với cửa sổ cắt ngang: vi khuẩn xám, hạt độc tố còn sáng); `03-vi-khuan-bam-niem-mac-ruot` (nhung mao ruột, vi khuẩn bám); `08-pha-oresol` (không chữ trên gói).

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 7,0 | `01-ban-tiec-do-an-de-lau` (cận cảnh miếng bánh mì rồi lùi ra toàn bàn) | mở đầu mạnh: 0,55 giây cận lệch, cắt cứng sang khung rộng; `MoDauManh` "Vi khuẩn làm gì trong bụng?"; huy hiệu "NGỘ ĐỘC TẬP THỂ" sau 2,1 giây | `swoosh-core-01` ở 0,0; `riser-soft-01` trước "Mình vào bụng". Không nêu tên tiệm, địa phương, số người cụ thể. |
| s2 | 7,3 đến 15,1 | `02-vi-khuan-tren-thuc-an` | đẩy vào mặt thức ăn; nhãn "Tụ cầu vàng" gắn vào cụm cầu khuẩn khi đọc "tụ cầu vàng" | `pop-01` cho nhãn; vui nhẹ ở "khách sạn năm sao của vi khuẩn" (phần cơ chế) |
| s3 | 15,3 đến 23,4 | `03-vi-khuan-bam-niem-mac-ruot` | đẩy vào nhung mao, glow đỏ nhạt ở vùng viêm; huy hiệu "1. NHIỄM KHUẨN"; nhãn "Niêm mạc ruột" theo chữ "ruột" | `snap-fit-01` khi huy hiệu gắn; không nhân vật cười |
| s4 | 23,6 đến 32,7 | `04-tu-cau-vang-tiet-doc-to` rồi `05-nau-chin-doc-to-van-con` (cắt gọn lúc "Nấu chín") | huy hiệu "2. ĐỘC TỐ"; ở 05 đẩy vào cửa sổ cắt ngang, hạt độc tố nhấp nháy nhịp chậm | `light-sweep-01` lúc cắt sang 05; `tick-soft-01` khi hạt sáng hiện |
| s5 | 33,0 đến 39,0 | `06-bung-quan-dau` | đẩy chậm vào dạ dày và ruột co thắt; huy hiệu "NÔN · ĐAU BỤNG · TIÊU CHẢY" | giọng bình thản, không SFX vui |
| s6 | 39,3 đến 47,0 | `07-coc-nuoc-can` | **vùng nghiêm**: thẻ chữ lớn #1 "MẤT NƯỚC"; ba dấu hiệu (khô miệng, tiểu ít, chóng mặt) hiện lần lượt bằng thẻ biểu tượng 2D (`LuoiThe`) | `thump-soft-01` một lần ở thẻ lớn; không đùa; thẻ phải tắt trước khi chuyển cảnh |
| s7 | 47,3 đến 54,7 | `08-pha-oresol` | đẩy chậm vào ly đang khuấy; huy hiệu "UỐNG TỪNG NGỤM NHỎ"; nhạc đổi sang bài kết (chéo 1,5 giây) ngay đầu cảnh | `harp-sweep-01` ở đầu cảnh (tin tốt, hành động); `tick-core-01` cho mỗi ý |
| s8 | 54,9 đến 62,2 | `09-cap-cuu-benh-vien-dem` | lia vào cửa kính sáng; thẻ chữ lớn #2 "ĐI VIỆN NGAY"; danh sách tick 5 dấu hiệu (ra máu, sốt cao, không giữ được nước, quá 3 ngày, mất nước) bằng `DanhSachTick` | `window-open-01` cho thẻ; tick đổi giữa `tick-core-01`, `tick-soft-01`; giữ thẻ tối thiểu 2,5 giây |
| s9 | 62,5 đến 67,3 | `10-khang-sinh-thuoc-cam-tieu-chay` | đẩy chậm; dấu gạch chéo đỏ 2D phủ lên vỉ thuốc lúc "đừng tự mua" | `hard-pop-01` cho dấu gạch |
| s10 | 67,6 đến 75,9 | `11-tach-do-song-do-chin` | đẩy chậm; năm biểu tượng (giữ sạch, tách sống chín, nấu kỹ, nhiệt độ, nước sạch) hiện lần lượt theo lời; huy hiệu "5 ĐIỀU AN TOÀN"; dòng nguồn nhỏ "WHO" | `pop-01`/`pop-03` đổi nhau cho từng biểu tượng |
| s11 | 76,2 đến 80,8 | `12-tu-lanh-cat-do-an` | đẩy chậm vào kệ; không chữ lớn | giọng nhẹ nhõm, vui nhẹ được |
| s12 | 81,0 đến 86,8 | `01-ban-tiec-do-an-de-lau` (lần hai, lùi ra, ánh ấm) | lùi ra 1,3 về 1,05; sang màn kết; dòng cuối "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." | `swell-heaven-01` sting kết |

## Nhạc và SFX

- Chính `lifewave-2k` từ 0,0; bài kết `icy-realm` vào từ giây 47,3 (đầu cảnh s7, lúc lời chuyển sang việc nên làm): `<Mix music="lifewave-2k" musicEnd="icy-realm" musicEndAt={47.3} />`, chéo 1,5 giây. Giấy phép: CC0, không ghi công (cả hai nằm trong repo). Caption không cần dòng ghi công.
- Quy tắc không lặp: lifewave-2k làm bài chính ở V044 (cách 13 video); icy-realm làm bài kết ở V044 (cách 13 video). Bài kết icy-realm dài 81,5 giây, đủ phủ từ s7 đến hết.
- SFX theo cột cuối bảng; đổi giữa các SFX cùng nhóm, không lặp một SFX cho mọi nhãn. SFX không vui quanh chữ "tử vong", "ung thư" (cách 2 giây): chỉ `thump-soft-01` hoặc im lặng.

## Điểm cần chú ý khi dựng

- Câu kết đọc thành lời và hiện phụ đề: "Follow để hiểu rõ hơn về cơ thể mình nhé!". Màn kết dùng `ManKetRuou` với dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: ..." theo `NGUON.md`.
- Mỗi thẻ chữ lớn giữ tối thiểu 2,5 giây, nằm trong vùng an toàn; thẻ trải hai cảnh thì bọc `LopPhu`.
- Ảnh không lặp quá 2 cảnh liền: ảnh dùng lại ở bảng trên đều cách ≥ 2 cảnh hoặc cắt cận vùng khác.
- Nghe lại giọng đọc sau khi dựng (xem kết quả kiểm tra phát âm trong báo cáo kịch bản).
