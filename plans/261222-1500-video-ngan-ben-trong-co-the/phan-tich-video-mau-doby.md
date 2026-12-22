# Phân tích 5 video mẫu của page "Doby - Bên Trong Cơ Thể" (cho dòng video ngắn)

Chủ kênh gửi ngày 22/12/2026, nhận xét: "hướng này cũng ok và khá viral". Mục tiêu: rút ra cách làm để dựng một dòng video ngắn của mình, không sao chép video của họ.

Không đưa mp4 và khung hình của họ vào git, vì repo công khai. Video, khung hình và lời thoại chép bằng máy chỉ nằm ở máy làm phân tích.

Cách làm:
- Xem khung hình, mỗi giây một khung (video 2: hai giây một khung).
- Đếm điểm cắt cảnh bằng ffmpeg (ngưỡng đổi cảnh 0,2).
- Chép lời đọc bằng Whisper `small`. Bản chép có lỗi chính tả (ví dụ "tế bảo", "tủy sương"), nhưng đủ để đo nhịp nói và đọc cấu trúc.
- Đo độ to bằng EBU R128.

## Số liệu

Page mới lập: cả 5 video đăng trong 8 ngày, từ 13/12 đến 20/12/2026.

| # | Video | Đăng | Dài | Lượt xem (tiêu đề) | Reaction |
|---|---|---|---|---|---|
| 1 | Ung thư máu là gì? | 17/12 | 84 s | 514K | 5,7K |
| 2 | Vì sao bị ung thư máu? (Tập 2) | 20/12 | 162 s | 180K | 2,2K |
| 3 | Tử cung, "nơi từng chứa bạn" (Bên Trong Cơ Thể #1) | 15/12 | 65 s | 179K | 3,6K |
| 4 | Chó dại cắn, virus đi đâu? | 18/12 | 57 s | 105K | 579 |
| 5 | Bụi rơi vào lỗ chân lông | 13/12 | 46 s | 70K | 410 |

Cột "Lượt xem" lấy theo tiêu đề Facebook. Trường `view_count` trong dữ liệu tải về thấp hơn, khoảng 45–60% số này: 231K, 83K, 113K, 68K, 39K. Có thể hai số đo hai thứ khác nhau.

Thông số kỹ thuật chung:
- Khung dọc 9:16, bản gốc 1440×2560 (video 2 là 1080×1920), 30 khung/giây.
- Âm lượng cả 5 video đều -14 LUFS.
- Mọi video đều có dòng chữ nhỏ "Thông tin tham khảo, không thay tư vấn y tế".

## Những điểm làm video của họ hút người xem

### 1. Câu mở trong 3 giây đầu: đưa ngay hình gây sốc nhất, nói thẳng một câu

- V1: "Đây là tế bào ung thư máu. Nó nhân lên trong tủy xương cô ấy." Hình mở là cận cảnh tế bào ung thư.
- V2: "Đây là tủy xương đang bị ung thư máu chiếm lấy."
- V3: "Trong cơ thể mẹ bạn có một nơi từng nở to gấp hàng trăm lần, chỉ để chứa bạn."
- V4: "Virus dại vừa vào tay anh ấy. Và nó đang bò lên não."
- V5: "Đây là chuyện xảy ra khi bụi rơi vào lỗ chân lông của bạn."

Video không mở bằng chào hỏi, tên kênh hay logo. Câu đầu có hai dạng: "Đây là…" kèm hình cận cảnh, hoặc một nhân vật đang gặp nguy.

### 2. Kể thành chuyện của một nhân vật, không giảng bài

- Có một nhân vật không tên: "cô ấy" (V1), "anh ấy" (V4), "mẹ bạn", "bạn" (V3, V5). Triệu chứng được kể thành chuyện xảy ra với người đó: "Hồng cầu ít đi. Cô ấy mệt kéo dài. Tiểu cầu ít đi. Cô ấy dễ bầm."
- Cấu trúc hay gặp là mở bằng kết cục, rồi tua lại: "Quay lại lúc mọi thứ bắt đầu" (V1), "Nhưng hãy tua lại" (V2), "Tua ngược lại" (V4). V5 có biểu tượng ⏩ ⏪ trên hình khi nhảy thời gian.
- Có cú lật hoặc câu chạm cảm xúc ở cuối:
  - V1: "Kẻ lấp kín tủy xương ấy không từ ngoài vào. Nó từng là tế bào của chính cô ấy."
  - V3: "Nơi đó từng là căn nhà đầu tiên của bạn."
  - V4: "Bệnh dại gần như không ai sống sót. Nhưng tiêm kịp thì phòng được."
- Video kết lại về đúng hình mở đầu, nên khi Reels phát lặp, người xem khó nhận ra chỗ nối. V1 làm rõ nhất: khung cuối là tế bào ung thư của khung đầu.

### 3. Lời đọc rất ngắn, nhịp đều

- Tốc độ nói đo được 3,3–3,7 từ/giây, đều ở cả 5 video.
- Mỗi câu chỉ 3–8 từ, nhiều câu chỉ 2–4 từ ("Một thành hai. Hai thành bốn.", "Anh ấy sốt."). Câu dài nhất cũng chỉ khoảng 15 từ.
- Để so: câu trong `script.json` của V018 thường 15–25 từ, và mỗi cảnh 2–3 câu.
- Video giữ ít thông tin: mỗi video chỉ một ý chính và 3–4 con số. V2 dài 162 giây, nhiều thông tin, có tỉ lệ reaction trên lượt xem thấp nhất trong nhóm 3 video có lượt xem cao.

### 4. Chữ trên hình: ba lớp, mỗi lớp một việc

1. **Phụ đề** ở khoảng 74–78% chiều cao khung, 2–4 từ mỗi lần hiện, chữ trắng đậm. Chỗ chữ đổi khoảng mỗi 1–2 giây, khớp từng cụm lời. V3 và V5 tô vàng từng từ đang đọc, kiểu karaoke.
2. **Từ khoá lớn** ở khoảng 20–25% chiều cao: chữ in hoa, gạch chân đỏ ("KHÔNG DỪNG", "KHÔNG CHẾT", "MỆT", "DỄ BẦM", "NHIỄM TRÙNG"). Mỗi từ khoá đứng khoảng 1–2 giây, đúng lúc lời đọc nói tới.
3. **Nhãn gọi tên bằng đường kẻ mảnh** chỉ vào vật ("Tế bào gốc", "Hồng cầu", "BỆNH BẠCH CẦU (LEUKEMIA)"). V3 và V5 dùng nhãn viên thuốc màu vàng ("BÃ NHỜN", "VỠ VÀO TRONG").

Có thêm thẻ chống hiểu lầm kiểu bìa cứng: "ĂN THIẾU CHẤT?" với dấu ✕ (V2), "TĂNG NGUY CƠ, KHÔNG PHẢI CHẮC CHẮN MẮC", "KHÔNG LÂY", "LỖI CHỈ Ở TẾ BÀO MÁU" (lỗi không truyền qua trứng hay tinh trùng). Các thẻ này giúp nội dung y khoa an toàn mà không làm chậm nhịp video.

### 5. Hình 3D: máy quay bay xuyên liền mạch, tế bào bóng đẹp

- V1 dài 84 giây mà chỉ có 1 lần cắt cảnh; V5 không cắt lần nào. Máy quay bay liên tục: lòng mạch, tủy, tế bào, nhân, DNA, rồi lùi ra. Nhờ vậy video trông như một chuyến đi, không như slide.
- V3 và V4 cắt nhiều hơn (khoảng mỗi 3–5 giây), vì xen hình 2D vào 3D.
- Chất liệu bóng, trong như thạch:
  - tế bào có màng trong suốt, nhân đỏ;
  - ánh sáng ấm, hạt bụi lấp lánh, nền mờ sâu;
  - màu theo chủ đề: đỏ cam cho máu, hồng tím cho DNA, xanh dương đậm cho giải phẫu (V3).
- Hình lát cắt kiểu sơ đồ (V5 là lỗ chân lông, V3 là tử cung): đơn giản, dễ hiểu, không ghê.
- Mô hình giải phẫu: V4 ghi Z-Anatomy (CC BY-SA 4.0, dựa trên BodyParts3D) và Brainder.org. Đây là cùng họ mô hình mình đã dùng từ V018.

### 6. Thương hiệu và giữ chân người xem

- Có tên series và số tập: "BÊN TRONG CƠ THỂ #1", "Ung thư máu – Tập 2". Tập 2 có thẻ cuối "TẬP SAU: UNG THƯ MÁU CHỮA THẾ NÀO?".
- Có mascot là một bác sĩ hoạt hình 2D đeo kính, xuất hiện ở thẻ cuối và trong cảnh phòng khám. Mascot nhỏ, không chiếm video.
- Khoảng giây 12–13 có viên nhắc "Theo dõi Doby để xem phần cơ thể tiếp theo". Viên nhắc hiện sớm, trước lúc người xem lướt đi.
- Caption có cấu trúc cố định:
  - câu móc kèm emoji;
  - 2–3 dòng tóm tắt;
  - dòng ✅ (ý yên tâm) và ⚠️ (khi nào đi khám);
  - lời rủ chia sẻ có người nhận cụ thể ("Gửi clip này cho mẹ bạn", "Gửi cho người hay tự nặn mụn");
  - một câu hỏi để người xem bình luận;
  - nguồn tham khảo, hashtag.
- Chủ đề chạm nỗi sợ đời thường (chó cắn, ung thư máu), cảm xúc gia đình (mẹ) hoặc thói quen (nặn mụn).

### 7. Ranh giới y khoa họ giữ (khớp với quy tắc YMYL của mình)

- Lời đọc nói rõ "tăng nguy cơ, không phải chắc chắn mắc" và "phần lớn trường hợp không phải lỗi của ai". Video chống tin đồn ("không lây", "không phải do ăn thiếu chất").
- Video kết bằng việc cần làm cụ thể: "mệt kéo dài, dễ bầm, hay sốt thì nên đi khám", "rửa vết thương bằng xà phòng và nước ít nhất 15 phút, đi tiêm vắc xin ngay".
- Không nêu tên thuốc, không hứa điều trị khỏi.
- Ghi nguồn trong caption (NCI, Mayo Clinic, WHO, CDC, MSD Manual, Viện Huyết học – Truyền máu Trung ương) và ghi công mô hình 3D.

## So với video của mình

| | Doby | Dòng video của mình hiện tại |
|---|---|---|
| Độ dài | 46–84 s (một tập dài 162 s) | Reels 3D 90–130 s, video dài 16:9 6–8 phút |
| Mở đầu | Hình gây sốc nhất kèm câu "Đây là…" trong 3 s | Câu hỏi hoặc "Hôm nay bạn làm kỹ sư…" |
| Kể chuyện | Nhân vật "cô ấy/anh ấy", tua lại, cú lật cuối, kết vòng về khung đầu | "Bản 1…N" hoặc tuyến tính, giảng giải |
| Câu đọc | 3–8 từ, 3,3–3,7 từ/s | 15–25 từ, nhiều câu mỗi cảnh |
| Phụ đề | 2–4 từ, đổi theo cụm, có karaoke | Theo câu, dài |
| Máy quay | Bay xuyên liền mạch | Có `camera-hermite.ts`, nhưng phần lớn là xoay quanh vật |
| Chất liệu | Bóng, trong, có hạt sáng và nền mờ sâu | Màu phẳng hơn |
| Series | Tên series, số tập, "Tập sau…" | Chưa có tên series trên hình |

## Đề xuất: dòng video ngắn mới của mình

Chỉ học cách làm. Không dùng tên "Bên Trong Cơ Thể" hay "Doby", không dùng mascot, câu chữ, hình của họ, và không làm lại đúng các chủ đề họ đã đăng theo cùng kịch bản.

**Khuôn video (45–75 giây, dưới 90 giây để đi đường đăng Reels):**

| Giây | Phần | Ghi chú |
|---|---|---|
| 0–3 | Câu móc kèm hình cận cảnh gây sốc nhất | "Đây là…" hoặc nhân vật đang gặp nguy |
| 3–12 | Diễn biến nhanh, rồi "Tua lại lúc mọi thứ bắt đầu" | Khoảng giây 10–12 hiện viên nhắc theo dõi page |
| 12–45 | Hành trình bên trong cơ thể, máy quay bay liền mạch | Từ khoá lớn gạch đỏ, nhãn gọi tên |
| 45–60 | Thẻ chống hiểu lầm, rồi "khi nào cần đi khám" | Phải có, để giữ ranh giới YMYL |
| 60–70 | Câu lật hoặc câu chạm cảm xúc, khung cuối lặp lại khung đầu | Thẻ "Tập sau…" nếu làm thành chuỗi |

**Ba chủ đề làm thử, đều có bài Kiến thức để gắn link ở bình luận đầu tiên:**
1. "Đây là vi khuẩn HP trong dạ dày bạn": hành trình từ chén nước chấm dùng chung đến niêm mạc; cú lật "hơn nửa người lớn mang nó mà không biết"; kết bằng việc xét nghiệm và điều trị theo bác sĩ.
2. "Cái polyp nhỏ này mất khoảng 10 năm để thành ung thư": tua lại 10 năm trong ruột già; kết bằng "nội soi cắt polyp là cắt luôn con đường đó". Gắn bài đi cầu ra máu hoặc bài tầm soát.
3. "Một điếu thuốc, khói đi đâu trong phổi bạn": bay từ khí quản xuống phế nang. Dùng lại mô hình của V029 (lá phổi).

Số liệu và câu chữ của cả ba vẫn đi qua `NGUON.md` và test kiểm nguồn như các video hiện tại.

## Việc kỹ thuật cần làm trong `video/`

| Việc | Mức khó | Ghi chú |
|---|---|---|
| Kịch bản câu ngắn (3–8 từ), thêm trường `tu_khoa` (từ khoá lớn) cho từng câu trong `script.json` | Dễ | Chỉ đổi cách viết và thêm một trường |
| Phụ đề theo cụm 2–4 từ, tô từng từ đang đọc | Vừa | Cần mốc thời gian từng từ. Bước đầu chia theo số ký tự trong câu. Muốn chính xác thì căn bằng faster-whisper trên chính file giọng VieNeu. Đã thử: faster-whisper cài và chạy được ở cloud. |
| Thành phần chữ: từ khoá lớn gạch đỏ, nhãn kẻ mảnh, thẻ ✕ chống hiểu lầm, viên nhắc theo dõi, thẻ "Tập sau" | Vừa | Đặt trong `src/common/`, theo vùng an toàn trong `layout.ts` |
| Máy quay bay xuyên liền mạch qua nhiều tầng (mạch, tế bào, nhân) | Vừa | Mở rộng `camera-hermite.ts` |
| Chất liệu tế bào bóng và trong, hạt sáng, nền mờ sâu | Khó, có rủi ro | three.js `MeshPhysicalMaterial` (transmission, clearcoat), thêm bloom và độ sâu trường ảnh (cần thêm thư viện postprocessing). Phải thử render trong Remotion trước, vì có thể chậm hoặc lỗi khi render không có GPU. |
| Khung cuối khớp khung đầu để video lặp liền mạch | Dễ | Quy ước khi dựng |
| Mẫu caption: móc, ✅, ⚠️, gửi cho ai, câu hỏi, nguồn | Dễ | Trong `post.json`; vẫn không nêu tên bác sĩ |

Thứ tự đề xuất:
1. Dựng một video thử trên khung có sẵn, gồm câu ngắn, phụ đề cụm, từ khoá và kết vòng. Phần này chưa cần chất liệu mới.
2. Đăng, so lượt xem và tỉ lệ xem hết với V019–V021.
3. Nếu tốt mới làm phần chất liệu và hậu kỳ (bloom, độ sâu trường ảnh).

## Câu hỏi chờ chủ kênh quyết định

- Đặt tên series là gì (ví dụ "Hành trình trong cơ thể"), có đánh số tập không?
- Có mascot không? Nếu có thì không dùng hình bác sĩ thật và không nêu tên bác sĩ, theo quy tắc page "Hiểu Đúng Y Khoa".
- Dòng ngắn mới chạy song song với dòng 3D "lắp" và dòng video dài 16:9, hay thay một phần lịch 2 ngày/video?
- Có đồng ý thêm thư viện hậu kỳ (bloom, độ sâu trường ảnh) sau khi video thử có kết quả không?
- Làm thử chủ đề nào trước trong ba chủ đề trên?
