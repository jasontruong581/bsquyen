# V061 "Cúm hay cảm lạnh: khác nhau thế nào": kế hoạch cảnh (khuôn lai bản 2, dọc 1080x1920)

Mốc giây theo `public/cum-hay-cam-lanh/timeline.json` (giọng Ngọc Linh, tạo 26/12/2026): lời đọc đến 78,1 giây, tổng 80,5 giây (kể cả 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Ngày đăng đề xuất 06/01/2027 17:30.
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, lề phải chừa 160 px, từ y 1450 trở xuống là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa" (`CanhAnh` tự hiện). Ảnh dùng bản độ sâu (`tao-do-sau.py`) cho parallax.
Mở đầu mạnh: `<CanhAnh moDau ...>` kèm `<MoDauManh text="Cúm hay cảm lạnh?" />` (≤ 7 từ, chủ kênh duyệt). Thẻ chữ lớn tối đa 2 cho cả video: "CÚM: ĐỘT NGỘT" (s2); "KHÓ THỞ · TỨC NGỰC: ĐI KHÁM NGAY" (s6). Các `tu_khoa` còn lại là huy hiệu nhỏ.

Ảnh ở `anh.json`. Ảnh nên vẽ thử trước (`--live --limit 3`) vì dễ sai giải phẫu hoặc dễ chen chữ: `03-den-xe-tai-trong-suong-mu` (đèn xe tải trong sương, ẩn dụ "ập đến"); `08-khang-sinh-khong-tri-cum` (vỉ thuốc và hạt virus cúm: dễ ra ảnh kỳ); `06-ba-the-he-ban-tay` (ba bàn tay).

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 6,7 | `01-dau-giuong-cam-cum` | mở đầu mạnh: cận hộp khăn giấy rồi lùi ra; `MoDauManh` "Cúm hay cảm lạnh?"; huy hiệu "CÚM HAY CẢM LẠNH?" sau 2,1 giây | `swoosh-core-01`; `riser-soft-01` trước "chỉ xét nghiệm mới phân biệt được" |
| s2 | 6,9 đến 13,3 | `02-mui-nghet-cam-lanh` rồi `03-den-xe-tai-trong-suong-mu` (cắt cứng lúc "Cúm ập đến như xe tải") | thẻ chữ lớn #1 "CÚM: ĐỘT NGỘT" lúc xe tải; hai nhãn nhỏ "Cảm lạnh: từ từ" và "Cúm: vài giờ" | `swoosh-core-01` lúc cắt sang xe tải (vui nhẹ được, đây là phần cơ chế) |
| s3 | 13,5 đến 18,1 | `04-dau-moi-toan-than` | đẩy chậm; glow cam ở vai và chân; huy hiệu "SỐT · ĐAU MỎI NGƯỜI" | `pop-03` |
| s4 | 18,4 đến 21,9 | `05-phoi-viem-bien-chung` | đẩy vào đáy phổi; huy hiệu "CÚM CÓ THỂ BIẾN CHỨNG NẶNG"; giọng chuyển nghiêm | `thump-soft-01` |
| s5 | 22,2 đến 29,9 | `06-ba-the-he-ban-tay` | huy hiệu "NHÓM NGUY CƠ CAO"; năm thẻ biểu tượng 2D hiện lần lượt (65 tuổi trở lên, dưới 5 tuổi, mang thai/mới sinh, bệnh mạn tính, suy giảm miễn dịch), dòng nguồn nhỏ "Bộ Y tế" | `pop-01`/`pop-03`/`click-01` đổi nhau |
| s6 | 30,1 đến 34,9 | `07-cap-cuu-benh-vien-dem` | **vùng nghiêm vừa**: thẻ chữ lớn #2 "KHÓ THỞ · TỨC NGỰC: ĐI KHÁM NGAY" (≥ 2,5 giây) | `window-open-01`; sau đó tin tốt ở s7 (kháng sinh vô tác dụng là thông tin, không phải tin xấu) |
| s7 | 35,2 đến 44,0 | `08-khang-sinh-khong-tri-cum` | dấu gạch chéo 2D lên vỉ thuốc ở "kháng sinh vô tác dụng"; huy hiệu "KHÁNG SINH KHÔNG TRỊ CÚM"; thanh "trong 2 ngày đầu" 2D | `hard-pop-01` cho dấu gạch |
| s8 | 44,2 đến 49,4 | `09-nghi-ngoi-uong-nuoc` | đẩy chậm vào ly nước và cốc trà; ba biểu tượng nghỉ ngơi, uống nước, hạ sốt | `tick-soft-01`; giọng nhẹ nhõm |
| s9 | 49,7 đến 60,3 | `10-tiem-vac-xin-cum` | nhạc đổi sang bài kết ở đầu cảnh; huy hiệu "TIÊM VẮC XIN CÚM MỖI NĂM"; con số 40–60% hiện trong thẻ số lớn kèm nguồn "CDC" nhỏ (không phải thẻ chữ lớn) | `harp-sweep-01`; `chime-soft-01` |
| s10 | 60,5 đến 66,4 | `11-ban-an-tet-dong-nguoi` | lia chậm trên bàn tiệc; huy hiệu "DỊP TẾT: DỄ LÂY HƠN"; nguồn "Cục Phòng bệnh, Bộ Y tế" | `pop-01` |
| s11 | 66,7 đến 72,3 | `12-rua-tay-deo-khau-trang` | đẩy chậm; ba biểu tượng che miệng khi ho, rửa tay, khẩu trang khi ốm, và một biểu tượng "đừng thăm người già, em bé" | `tick-core-01` |
| s12 | 72,6 đến 78,1 | `01-dau-giuong-cam-cum` (lùi ra, ánh ấm) rồi màn kết | câu kết; dòng "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." | `swell-heaven-01` sting kết |

## Nhạc và SFX

- Chính `serenade-guitar` (CC0, trong repo) từ 0,0; bài kết `lifewave-2k` (CC0, trong repo) vào từ giây 49,7 (đầu cảnh s9, lúc lời chuyển sang việc nên làm): `<Mix music="serenade-guitar" musicEnd="lifewave-2k" musicEndAt={49.7} />`, chéo 1,5 giây. Cả hai không cần ghi công, không cần copy `audio-local`.
- Quy tắc không lặp: serenade-guitar làm bài chính ở V047 (cách 14 video); lifewave-2k làm bài chính ở V057 (cách 4 video) nhưng ở đây chỉ làm bài kết. Không dùng pop-06 vì V063 đã lấy làm bài chính (chỉ cách 2 video). serenade-guitar dài 129 giây phủ s1 đến s8; lifewave-2k (180 giây) phủ s9 đến hết.
- SFX theo cột cuối bảng; đổi giữa các SFX cùng nhóm, không lặp một SFX cho mọi nhãn. SFX không vui quanh chữ "tử vong", "ung thư" (cách 2 giây): chỉ `thump-soft-01` hoặc im lặng.

## Điểm cần chú ý khi dựng

- Câu kết đọc thành lời và hiện phụ đề: "Follow để hiểu rõ hơn về cơ thể mình nhé!". Màn kết dùng `ManKetRuou` với dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: ..." theo `NGUON.md`.
- Mỗi thẻ chữ lớn giữ tối thiểu 2,5 giây, nằm trong vùng an toàn; thẻ trải hai cảnh thì bọc `LopPhu`.
- Ảnh không lặp quá 2 cảnh liền: ảnh dùng lại ở bảng trên đều cách ≥ 2 cảnh hoặc cắt cận vùng khác.
- Nghe lại giọng đọc sau khi dựng (xem kết quả kiểm tra phát âm trong báo cáo kịch bản).
