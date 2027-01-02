# Plan 5 video ngắn 3D "lắp ráp cơ thể" (sau V028)

Ngày viết: 19/12/2026. Trạng thái: **chờ chủ kênh duyệt chủ đề và thứ tự**. Chưa viết kịch bản, chưa kiểm nguồn số liệu.

## Phong cách (theo V018–V021 và video mẫu đã phân tích)

- Khổ dọc 9:16, 1080x1920, khoảng 90–130 giây, khoảng 16 cảnh; quá 90 giây thì đăng qua `/videos` (Facebook vẫn hiện dạng Reel).
- Kể kiểu kỹ sư: "Hôm nay bạn lắp một ..., qua 7 bản". Mỗi "Bản N" thêm một bộ phận, sửa điểm yếu của bản trước. Hộp danh sách linh kiện ở góc tick dần, nhãn "BẢN N" ở góc trái trên.
- Mô hình giải phẫu thật từ **BodyParts3D (CC BY 4.0)**, xuất `.glb` như `video/public/mo-hinh/` (ghi công trong `GHI-CONG.txt` và caption). Phần không có trong bộ dữ liệu thì vẽ bằng code và ghi "hình minh hoạ".
- Nền xanh đậm, camera luôn chuyển động chậm, cắt lát vào bên trong khi cần. Nô-nô giữ **rất nhỏ** (branding), không đánh số series.
- Thẻ số liệu: số lớn, dòng nguồn nhỏ ngay trên hình; phóng đại thì có dòng "hình minh hoạ · vẽ to hơn thật".
- Khoảng 80% tò mò, giải trí và 20% thông tin. Cuối video có "Bạn có biết?" và một việc người xem làm được. Giữ ranh giới YMYL: không chẩn đoán, không hứa kết quả, không khuyên liều thuốc.
- Mỗi video khác nhạc (danh mục CC0/CC BY, `docs/video-nhac-sfx.md`), giọng VieNeu Ngọc Linh.

## Năm video đề xuất

Số liệu dưới đây là **gợi ý cần kiểm nguồn** (NIH, NHS, Mayo Clinic, WHO, sách giải phẫu) trước khi đưa vào kịch bản. Số nào không tìm được nguồn thì bỏ.

### 1. Lắp lá phổi: vì sao hút thuốc làm hụt hơi

- **Hook:** "Mỗi phút bạn thở khoảng 12–20 lần mà không cần nghĩ. Hôm nay bạn lắp cái máy thở đó, qua 7 bản."
- **Bản 1–7:** khí quản → hai phế quản gốc → cây phế quản chia nhánh → phế nang (túi khí, lưới mao mạch trao đổi O₂/CO₂) → màng phổi (hai lớp trượt) → cơ hoành (bơm hút) → lông chuyển và chất nhầy (máy quét bụi).
- **Bạn có biết:** diện tích bề mặt phế nang cỡ một sân tennis; khói thuốc làm tê liệt lông chuyển.
- **Việc làm được:** bỏ thuốc; khi nào nên hỏi bác sĩ về tầm soát ung thư phổi (nối bài `tam-soat-ung-thu-phoi`, `thuoc-la-va-ung-thu`).
- **Mô hình:** phổi, khí quản, phế quản, cơ hoành, lồng ngực (BodyParts3D có). Phế nang và lông chuyển vẽ bằng code.

### 2. Lắp khớp gối: vì sao gối kêu lục cục

- **Hook:** "Mỗi bước đi, gối chịu lực gấp mấy lần cân nặng của bạn. Hôm nay bạn lắp một cái bản lề chịu được điều đó."
- **Bản 1–7:** xương đùi và xương chày → sụn khớp (lớp trơn) → sụn chêm (đệm hình chữ C) → dây chằng chéo trước và sau → dây chằng bên → xương bánh chè và gân → bao khớp và dịch khớp.
- **Bạn có biết:** tiếng lục cục thường là bọt khí trong dịch khớp, phần lớn vô hại; đi kèm đau, sưng hay kẹt khớp mới cần đi khám.
- **Việc làm được:** giữ cân nặng, tập cơ đùi; dấu hiệu nên đi khám.
- **Mô hình:** xương, sụn chêm, dây chằng, gân bánh chè (BodyParts3D có phần lớn).

### 3. Lắp cổ họng: vì sao uống nước bị sặc

- **Hook:** "Thức ăn và không khí đi chung một cửa, vậy mà mỗi ngày bạn nuốt hàng trăm lần không sặc. Bí mật nằm ở một cái nắp."
- **Bản 1–7:** khoang miệng và lưỡi (đẩy miếng ăn) → hầu (ngã tư) → nắp thanh quản (cửa sập) → thanh quản và dây thanh → khí quản (đường khí) → thực quản (đường ăn, sóng nhu động) → phản xạ ho (lính gác).
- **Bạn có biết:** lúc nuốt, hơi thở ngưng chừng một giây; nói cười khi đang nuốt dễ sặc.
- **Việc làm được:** ăn chậm, ngồi thẳng; nuốt nghẹn kéo dài hoặc sụt cân thì đi khám (nối bài `nuot-nghen-nuot-vuong`).
- **Mô hình:** lưỡi, hầu, thanh quản, nắp thanh quản, thực quản, khí quản.

### 4. Lắp tuyến tuỵ: cái nhà máy nhỏ giữ đường huyết

- **Hook:** "Sau bữa cơm, đường trong máu tăng lên, rồi tự hạ xuống. Ai làm việc đó? Một cơ quan dài cỡ bàn tay nằm sau dạ dày."
- **Bản 1–7:** thân tuỵ (đầu, thân, đuôi, vị trí sau dạ dày) → ống tuỵ đổ vào tá tràng → men tiêu hoá (phần ngoại tiết) → tiểu đảo tuỵ → tế bào beta và insulin ("chìa khoá" mở cửa tế bào) → glucagon (rút đường từ kho) → vòng điều hoà sau bữa ăn.
- **Bạn có biết:** tiểu đảo tuỵ chỉ chiếm một phần rất nhỏ khối tuỵ.
- **Việc làm được:** xét nghiệm đường huyết định kỳ; nối video V022 tiểu đường.
- **Mô hình:** tuỵ, tá tràng, dạ dày, lách (BodyParts3D có). Tiểu đảo và tế bào vẽ bằng code.

### 5. Lắp bàn tay: vì sao ngón áp út khó duỗi một mình

- **Hook:** "Thử úp bàn tay xuống bàn, gập ngón giữa lại, rồi nhấc ngón áp út lên. Khó, đúng không? Câu trả lời nằm trong cách bàn tay được lắp ráp."
- **Bản 1–7:** xương cổ tay → xương bàn tay → đốt ngón → khớp ngón cái đối diện (cầm nắm) → gân gấp (cáp kéo) → gân duỗi và dải nối giữa các gân → ống cổ tay và dây thần kinh giữa.
- **Bạn có biết:** cơ điều khiển ngón tay phần lớn nằm ở cẳng tay, nối vào ngón bằng gân dài.
- **Việc làm được:** tê tay về đêm, yếu cầm nắm kéo dài thì đi khám (hội chứng ống cổ tay), không tự chẩn đoán.
- **Mô hình:** xương bàn tay, cơ và gân cẳng tay (BodyParts3D có). Dải nối gân vẽ bằng code.

## Thứ tự và lịch (đề xuất)

Nhịp 2 ngày, 17:30. Đã có lịch đến V028 (31/01/2027); 10/02/2027 là V024 gan nhiễm mỡ; 06/02/2027 là mùng 1 Tết.

| Thứ tự | Video | Ngày đăng đề xuất | Lý do |
|---|---|---|---|
| 1 | Lá phổi | 02/02/2027 | Rất phổ biến, nối thuốc lá và ung thư phổi |
| 2 | Khớp gối | 04/02/2027 | Ai cũng tò mò, giải trí cao |
| 3 | Cổ họng | 08/02/2027 | Bỏ qua mùng 1 Tết; đề tài nhẹ, hợp dịp ăn uống |
| 4 | Tuyến tuỵ | 12/02/2027 | Sau V024 (10/02), nối dòng bệnh chuyển hoá |
| 5 | Bàn tay | 14/02/2027 | Có trò "thử ngay" ở hook, dễ chia sẻ |

Số video (V029 trở đi) gán lúc bắt đầu dựng từng video, để không trùng với video dài đang làm song song.

## Quy trình mỗi video

1. Kiểm nguồn số liệu, ghi `NGUON.md`; viết `script.json` (khối `phat_am` cho chữ viết tắt, thuật ngữ).
2. Chủ kênh duyệt chữ.
3. Xuất mô hình BodyParts3D cần dùng sang `.glb`, cập nhật `GHI-CONG.txt`.
4. Dựng cảnh three.js theo khuôn V018–V021, lồng giọng, render bản thử, chủ kênh duyệt qua artifact.
5. Render bản cuối, tải Release, thêm vào bảng NUC (`docs/lich-hen-dang-video.md`).

## Câu hỏi chờ chủ kênh

- Duyệt 5 chủ đề này, hay đổi chủ đề nào?
- Lịch trên có ổn không (bỏ mùng 1 Tết, chừa ngày V024)?
- Làm tuần tự từng video (duyệt từng cái), hay viết cả 5 kịch bản trước rồi duyệt một lượt?
