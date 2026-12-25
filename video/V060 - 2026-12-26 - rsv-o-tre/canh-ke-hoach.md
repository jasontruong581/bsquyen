# V060 "RSV ở trẻ nhỏ: khi cảm lạnh trở thành viêm tiểu phế quản": kế hoạch cảnh (khuôn lai bản 2, dọc 1080x1920)

Mốc giây theo `public/rsv-o-tre/timeline.json` (giọng Ngọc Linh, tạo 26/12/2026): lời đọc đến 78,3 giây, tổng 80,7 giây (kể cả 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Ngày đăng đề xuất 04/01/2027 17:30.
Chưa dựng code cảnh. Khi dựng: ảnh nằm trong vùng y 250 đến 1150, phụ đề y 1150 đến 1300, lề phải chừa 160 px, từ y 1450 trở xuống là nền (`video/src/common/layout.ts`). Mọi cảnh ảnh AI có thẻ "Ảnh minh họa" (`CanhAnh` tự hiện). Ảnh dùng bản độ sâu (`tao-do-sau.py`) cho parallax.
Mở đầu mạnh: `<CanhAnh moDau ...>` kèm `<MoDauManh text="Bé ho sổ mũi: cảm hay RSV?" />` (≤ 7 từ, chủ kênh duyệt). Thẻ chữ lớn tối đa 2 cho cả video: "THỞ NHANH · LÕM NGỰC · BỎ BÚ" (s5); "CẤP CỨU: GỌI 115" (s7). Các `tu_khoa` còn lại là huy hiệu nhỏ.

Ảnh ở `anh.json`. Ảnh nên vẽ thử trước (`--live --limit 3`) vì dễ sai giải phẫu hoặc dễ chen chữ: `06-tho-nhanh-lom-nguc` (thân trẻ sơ sinh trong suốt, da lõm giữa các xương sườn khi hít vào); `04-tieu-phe-quan-viem-bit` (mặt cắt tiểu phế quản bị đờm bít); `03-duong-tho-tre-nho`, `05-tim-phoi-tre-nguy-co` (thân trẻ sơ sinh cắt đầu).

| Cảnh | Giây | Hình | Chuyển động máy / lớp phủ | Ghi chú giọng điệu, SFX |
|---|---|---|---|---|
| s1 | 0,0 đến 7,8 | `01-ban-tay-be-nho` | mở đầu mạnh: cận ngón tay nhỏ rồi lùi ra; `MoDauManh` "Bé ho sổ mũi: cảm hay RSV?"; huy hiệu "RSV" sau 2,1 giây | `swoosh-core-01`; giọng dịu, không giật gân |
| s2 | 8,1 đến 16,1 | `02-virus-rsv-giot-ban` | đẩy vào hạt virus giữa giọt bắn; huy hiệu "MIỀN BẮC: THÁNG 10 → THÁNG 3" (bằng thanh thời gian 2D tô tháng 10 đến 3) | `pop-01` |
| s3 | 16,3 đến 23,4 | `03-duong-tho-tre-nho` rồi `04-tieu-phe-quan-viem-bit` (cắt lúc "dễ bị bít") | huy hiệu "VIÊM TIỂU PHẾ QUẢN"; nhãn "Tiểu phế quản bị bít" gắn vào chỗ đờm; lúc "nhỏ như ống hút" thêm vòng đo nhỏ 2D | `snap-fit-01` ở nhãn |
| s4 | 23,6 đến 29,9 | `05-tim-phoi-tre-nguy-co` | đẩy chậm; hàng thẻ biểu tượng 2D: dưới 6 tháng, sinh non, tim bẩm sinh, phổi mạn; huy hiệu "NGUY CƠ CAO HƠN" | `pop-03`, `click-01` |
| s5 | 30,1 đến 36,1 | `06-tho-nhanh-lom-nguc` | thẻ chữ lớn #1 "THỞ NHANH · LÕM NGỰC · BỎ BÚ" (≥ 2,5 giây); phía sau ảnh làm tối (`dim`); glow ở vùng lõm | `window-open-01`; giọng nghiêm |
| s6 | 36,3 đến 44,7 | `07-dem-nhip-tho` | ba thẻ số 2D theo lời: "< 2 THÁNG: ≥ 60", "2–11 THÁNG: ≥ 50", "≥ 1 TUỔI: ≥ 40" (nhịp thở mỗi phút), dòng nguồn nhỏ "WHO"; nhịp đếm 1 phút bằng vòng tròn quay | `tick-core-01` cho mỗi thẻ |
| s7 | 44,9 đến 50,3 | `08-cap-cuu-benh-vien-dem` | **vùng nghiêm**: thẻ chữ lớn #2 "CẤP CỨU: GỌI 115" (≥ 2,5 giây); không hiệu ứng vui | `thump-soft-01` một lần; ngay sau là s8 trấn an |
| s8 | 50,6 đến 58,7 | `09-nho-mui-nuoc-muoi` | nhạc đổi sang bài kết ở đầu cảnh; huy hiệu "ĂN UỐNG ÍT MỘT · NHỎ MŨI"; danh sách tick 3 ý (uống ít một, nhỏ muối sinh lý, hạ sốt đúng liều) | `harp-sweep-01`; `tick-soft-01` |
| s9 | 59,0 đến 66,6 | `10-khang-sinh-khong-tri-virus` rồi `12-oxy-ho-tro-tho` (cắt lúc "bệnh viện chủ yếu") | huy hiệu "KHÔNG TỰ DÙNG KHÁNG SINH"; dấu gạch chéo 2D trên vỉ thuốc | `hard-pop-01` |
| s10 | 66,8 đến 71,4 | `11-rua-tay-lau-do-choi` | đẩy chậm; biểu tượng rửa tay, lau đồ chơi, tránh nơi đông người, người ho tránh xa; huy hiệu "RỬA TAY · LAU ĐỒ CHƠI" | `pop-01`/`pop-03` đổi nhau |
| s11 | 71,7 đến 78,3 | `01-ban-tay-be-nho` (lùi ra, ánh ấm) rồi màn kết | câu kết; dòng "Ảnh minh họa. Thông tin tham khảo, không thay thế tư vấn của bác sĩ." | `swell-heaven-01` sting kết |

## Nhạc và SFX

- Chính `down-the-river` từ 0,0; bài kết `mountains` vào từ giây 50,6 (đầu cảnh s8, lúc lời chuyển sang việc nên làm): `<Mix music="down-the-river" musicEnd="mountains" musicEndAt={50.6} />`, chéo 1,5 giây. Giấy phép: Mixkit, không ghi công, chỉ cục bộ (`audio-local`, cần copy vào máy dựng). Caption không cần dòng ghi công.
- Quy tắc không lặp: down-the-river dài 68 giây, đủ phủ s1 đến s7; mountains (159 giây) phủ s8 đến hết. Cả hai chỉ nằm trong V045 và V050 (mountains, cách 10 video). Nhạc êm hợp chủ đề trẻ nhỏ.
- SFX theo cột cuối bảng; đổi giữa các SFX cùng nhóm, không lặp một SFX cho mọi nhãn. SFX không vui quanh chữ "tử vong", "ung thư" (cách 2 giây): chỉ `thump-soft-01` hoặc im lặng.

## Điểm cần chú ý khi dựng

- Câu kết đọc thành lời và hiện phụ đề: "Follow để hiểu rõ hơn về cơ thể mình nhé!". Màn kết dùng `ManKetRuou` với dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ. Nguồn: ..." theo `NGUON.md`.
- Mỗi thẻ chữ lớn giữ tối thiểu 2,5 giây, nằm trong vùng an toàn; thẻ trải hai cảnh thì bọc `LopPhu`.
- Ảnh không lặp quá 2 cảnh liền: ảnh dùng lại ở bảng trên đều cách ≥ 2 cảnh hoặc cắt cận vùng khác.
- Nghe lại giọng đọc sau khi dựng (xem kết quả kiểm tra phát âm trong báo cáo kịch bản).
