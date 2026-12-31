# V066 "Tầm soát ung thư cổ tử cung" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Sửa 31/12/2026: viết lại s5 (tổng mới 97,3 giây, trên 90 giây nên đăng qua /videos); các mốc sau s4 trong bảng dưới là mốc cũ, lệch khoảng +10 giây.

Giọng đã tạo 26/12/2026 (Ngọc Linh): tổng 86,19 giây (lời đọc đến 83,79 giây + 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Mốc ở `video/public/tam-soat-ung-thu-co-tu-cung/timeline.json` (file này không commit).
Chưa dựng code cảnh. Ảnh vẽ vào `video/public/tam-soat-ung-thu-co-tu-cung/anh/` (xem `anh.json`, 10 ảnh, ước tính 0,18 USD (dry-run), trần 2 USD; chạy `npm run anh -- V066` khi có khoá). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện), cảnh đầu dùng `moDau` + `MoDauManh`, màn kết `ManKetRuou`. Phụ đề y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền; thẻ chữ lớn tối đa 2, còn lại là huy hiệu nhỏ.

## Nhạc, SFX

- Nhạc chính `handel-la-paix` (CC0, `video/public/music/`, 159,9 s, vai "kết lắng / suy ngẫm") cả video, không bài kết; giọng điệu trấn an. Nếu thấy buồn quá, `musicGainDb` -1,5 và nghe thử đoạn s9.
- Đề tài ung thư trực tiếp: SFX tối giản. `swoosh-core-01` 0,0 và `riser-soft-01` nhẹ trước câu hỏi hook; `pop-01` cho nhãn Pap/HPV; `light-sweep-01` cho thẻ; **không SFX vui** trong 2 s quanh "ung thư", "tiền ung thư" (chỉ `thump-soft-01` hoặc im); `chime-soft-01` ở "có thể điều trị" (s7, tin tốt); `harp-sweep-01` + `bell-low-01` ở s9. Không nhân vật, không cười.

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy / lớp phủ | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 6,73 | s1 | s1-co-tu-cung | mở đầu mạnh: cận cổ tử cung phát sáng rồi cắt ra toàn cảnh; đẩy chậm | `MoDauManh` "Phát hiện từ khi chưa thành ung thư?"; thẻ "PHÁT HIỆN TỪ KHI CHƯA THÀNH UNG THƯ" sau 2,1 s |
| 6,98 đến 17,34 | s2 | s2-virus-hpv, rồi s2-te-bao-mien-dich (từ "tự dọn sạch") | hạt virus trôi gần bề mặt mô; miễn dịch: bạch cầu bao quanh và nuốt hạt | huy hiệu "HPV" |
| 17,59 đến 27,22 | s3 | s3-te-bao-bien-doi, rồi s3-con-duong-dai (từ "15 đến 20 năm") | tế bào: lia từ nửa đều sang nửa bất thường, không rung, không SFX; đường dài: đẩy chậm về phía mặt trời mọc | thẻ "15–20 NĂM: CƠ HỘI TẦM SOÁT"; tin tốt ngay sau đoạn tế bào bất thường |
| 27,47 đến 37,61 | s4 | s4-ban-chai-lay-mau, rồi s4-kinh-hien-vi (từ "Xét nghiệm HPV") | lia nhẹ trên khay; kính hiển vi: đẩy vào mẫu | nhãn "Xét nghiệm Pap", "Xét nghiệm HPV" |
| 37,86 đến 59,31 | s5 | s5-phong-kham (tối 0,55, mờ) | đẩy chậm, đi đều | chip "BAO LÂU LÀM MỘT LẦN?", "Khi kết quả bình thường", bảng USPSTF và bảng WHO, nguồn; `tick-soft-01` theo từng dòng |
| 49,62 đến 57,34 | s6 | s6-vacxin | đẩy nhẹ, lá chắn sáng thở nhịp | thẻ "ĐÃ TIÊM VẮC XIN VẪN CẦN TẦM SOÁT"; `window-open-01` |
| 57,59 đến 69,44 | s7 | s7-nam-tay | đẩy rất chậm, ánh ấm | không thẻ lớn; `chime-soft-01` ở "có thể điều trị"; nghiêm, ấm |
| 69,69 đến 76,33 | s8 | s5-phong-kham (cắt cận khu vực ghế khám) | lia chậm | thẻ "BẤT THƯỜNG: ĐI KHÁM SỚM"; `tick-core-01` |
| 76,58 đến 83,79 | s9 | s7-nam-tay (lùi ra) | lùi 1,3 về 1,05 | câu kết "Rủ mẹ, chị, bạn gái cùng đi nhé" rồi "Follow ..."; `harp-sweep-01`, `bell-low-01` |
| 83,79 đến 86,19 | màn kết | thương hiệu | | dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" |

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s1-co-tu-cung.png`: tử cung hình quả lê, hai vòi trứng, hai buồng trứng, cổ tử cung ở đáy (hay vẽ sai thứ tự).
2. `s3-te-bao-bien-doi.png` và `s2-virus-hpv.png`: mô học và virus dễ sai; chỉ cần "trông đúng loại", không chữ.
3. `s7-nam-tay.png`: chỉ bàn tay, không mặt.
