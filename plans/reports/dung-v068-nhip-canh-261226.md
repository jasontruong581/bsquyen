# V068 "Rối loạn mỡ máu": dựng lại hình cho nhịp nhanh hơn (26/12/2026)

Giọng đọc, kịch bản, mốc thời gian và nhạc giữ nguyên, không đọc lại giọng. Chỉ làm lại hình. Nhánh `feat/video-v068-roi-loan-mo-mau`, commit `fbab3c6`, đã push, không mở PR.

## Trước và sau

| Chỉ số | Bản cũ | Bản mới |
|---|---|---|
| Số lần đổi hình (ffmpeg, scene > 0,2) | 37 | 136 (khung dựng thật: 138) |
| Khung trung vị | 12,43 s | 3,67 s |
| Khung dài nhất | 43,2 s | 8,8 s (khung cuối có màn kết 8,7 s; một khung đo 8,8 s ở 204,3 s là hai khung thật, xem rủi ro) |
| Số khung dài hơn 8 s | 36 | 2 theo ffmpeg (màn kết và khung nói trên); theo bảng dựng chỉ còn màn kết |
| Số ảnh khác nhau | 18 | 74 |
| Chuyển động (tự đánh giá, trung bình) | 2,58 | 4,68 |
| Độ trống trung vị / p90 | 34,8% / 55,9% | 27,5% / 45,7% (43/255 khung > 40%) |
| LUFS tích hợp | -14,0 | -14,0 (true peak -2,0 dBTP) |
| Giọng trừ nền, trung vị | 22,5 dB | 22,4 dB |
| WER bản mix | 19,9% | 19,8% (lệch chủ yếu ở chữ viết tắt tiếng Anh, giọng không đổi) |
| Thời lượng hình / tiếng | bằng nhau | 510,700 s / 510,700 s |

Khung dài nhất trong bảng dựng (không tính màn kết) là 7,0 s ở giây 301,3. Ảnh dùng nhiều nhất là ảnh 08 (25 s, 5,0% thời lượng), dưới ngưỡng 6%. Không có cặp khung liền kề dùng cùng một ảnh quá 10 s.

## Cách dựng

- Bỏ cấu trúc "một cảnh một đoạn lời". Cả video là một dãy 138 khung cắt theo từ (`cut(id, từ, lần)` trong `canh-lai/chung.tsx`), mỗi khung một ảnh ứng với câu hoặc ý đang nói. Bảng khung đầy đủ nằm ở mục "Nhịp cảnh bản 2" trong `canh-ke-hoach.md`.
- Bố cục: ảnh rõ nét một phía (chủ thể lệch phải), thẻ chữ ở cột trái; nhiều thẻ trong một câu thì ảnh đổi theo từng ý. Không còn thẻ nằm trên ảnh bị làm mờ hoặc tối.
- Giữ toàn bộ chữ, con số và dòng nguồn. Thẻ "Nam 45–65, nữ 55–65" tách thành hai thẻ. Nhãn "Ảnh minh họa" vẫn hiện.
- Dùng đẩy máy, xoay nhẹ và thị sai theo bản đồ sâu; không dùng ảnh `from`, mọi tạo cảnh khác nhau làm bằng cắt và phóng trong code.
- Sửa bốn lỗi chọn từ mốc khi tự soát: `hoặc` (c3-3), `phụ` (c6-5), `ăn` (c5-4) và `bốn` (c4-6, lỗi này có cả ở bản cũ, thanh biểu đồ xuất hiện sai chỗ).

## Chi phí ảnh

- 56 ảnh mới (19–74), vẽ một mẻ: 0,9712 USD. Vẽ lại 1 ảnh: 0,0174 USD. Ảnh mới tổng cộng 0,9886 USD.
- Tổng V068: 1,3074 USD (ảnh cũ 0,3188), dưới trần 2,00 USD. Số ảnh mới 56 (≤ 70).
- `chi-phi.json` đã cập nhật trên máy nhưng KHÔNG đưa vào commit, theo yêu cầu. File này đang được git theo dõi từ commit cũ, nên bản trong kho vẫn ghi số cũ 0,3188.

## Ảnh vẽ lại

Một ảnh: `64-tap-duong-sinh.png`. Lần đầu thấy rõ mặt nghiêng của người tập, trái quy tắc không có mặt. Viết lại lời nhắc thành bóng người đứng quay lưng ngược sáng và vẽ lại trong một mẻ riêng (giới hạn là 8 ảnh). Kết quả: các hình người là bóng đen ngược sáng, không thấy mặt.

Ghi chú soát các ảnh còn lại (không vẽ lại): ảnh 34 công nhân ở xa không rõ mặt; ảnh 21 người đàn ông quay lưng; ảnh 42, 54 màn hình thiết bị trống; ảnh 72 nhãn lọ trống; ảnh 57 có cờ Việt Nam không có chữ; ảnh 31 có hình trái tim phủ lên con đường, giữ lại làm ẩn dụ.

## Kiểm tra

- Thời lượng hình bằng thời lượng tiếng (510,700 s); blackdetect 0 đoạn.
- `check:tre` (60 giây đầu, so với bản Remotion): 1800 khung, trễ 0, SSIM trung bình 0,9864.
- `check:trong`: khung đen 0, đoạn đứng yên ≥ 3 s: 0 (độ trống trung vị 27,5%).
- `kiem-moc-chu`: 0 lỗi. `npm run typecheck`: không lỗi. `npm test` trong `video/`: 208 đạt, 0 lỗi.
- Soát mắt: 80 ô lưới trên toàn video (4 lưới 20 ô) và các khung chụp đầu; chữ không tràn, không nhãn đè phụ đề, ảnh khớp lời. Thẻ "Hạn chế rượu bia" ở khung 3-19 đang nhạt dần lúc chụp (hiệu ứng mờ trước khi đổi khung), không phải lỗi.

## Tệp

- 1080p mới: `D:\Project\bsquyen\.worktrees\v068\video\V068 - 2026-12-26 - roi-loan-mo-mau\out\v068-day-du-facebook-1080p.mp4`
- Bản cũ giữ lại: `...\out\v068-day-du-facebook-1080p-ban-cu.mp4`
- Bản xem trước 960x540, 30,88 MB: `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\khuon-lai\v068-xem.mp4` (bản xem trước cũ đổi tên thành `v068-xem-cu.mp4` cùng thư mục)
- Số liệu tự đánh giá và các lưới khung: `...\scratchpad\v068-nhip\tu-danh-gia\` (`bao-cao.md`, `luoi-01..04.jpg`)

## Commit

`fbab3c6 feat(video): faster shot pacing for V068 with more images` gồm `anh.json`, `canh-ke-hoach.md`, `canh-lai/*`. Không có `.env`, `chi-phi.json`, `public/`, `out/`. Ảnh không nằm trong git (thư mục `public/` bị bỏ qua), như commit cũ.

## Rủi ro còn lại

- Ảnh nằm ở `public/roi-loan-mo-mau/anh/` trên máy này, không có trong git. Muốn dựng lại ở nơi khác phải vẽ lại hoặc chép thư mục này.
- ffmpeg không phát hiện cắt giữa quả địa cầu và trái tim ở giây 208,7 (hai khung nền tối giống màu), nên số đo ghi 8,8 s cho khung ở 204,3 s. Khung thật là 4,4 s + 4,4 s (đã xem ảnh, cắt có xảy ra). Nếu người duyệt muốn số đo sạch, có thể đổi ảnh một trong hai khung.
- `check:tre` chỉ đo 60 giây đầu theo hướng dẫn; phần còn lại không đo so với bản Remotion.
- Khung đầu có thẻ chữ mờ dần trên nền sáng (địa cầu) trong 0,35 s cuối khung; đọc được nhưng tương phản thấp trong khoảnh khắc đó.
- Phần hình dùng nhiều khung ngắn (6 khung < 1,5 s, nhỏ nhất 0,9 s ở giây 375,4): theo từng từ trong liệt kê, có thể thấy gấp nhưng khớp lời.
- Giọng và nhạc không đổi nên LUFS và WER không đổi; điểm yếu cũ về chữ viết tắt (LDL, HDL, triglyceride) trong bản mix vẫn còn.

Status: DONE_WITH_CONCERNS
Summary: V068 dựng lại thành 138 khung (trung vị 3,7 s, khung thật dài nhất 7,0 s trước màn kết) với 74 ảnh; mọi kiểm tra đạt; chi phí ảnh mới 0,9886 USD, tổng 1,3074 USD; đã commit và push.
Concerns/Blockers: ảnh chỉ nằm trên máy (git bỏ qua); `chi-phi.json` chưa commit theo yêu cầu; ffmpeg đo một khung 8,8 s do bỏ sót một lần cắt tối-tối; `check:tre` chỉ đo 60 giây đầu.