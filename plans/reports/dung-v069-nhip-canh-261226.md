# V069 "Ung thư phổi": làm lại nhịp cảnh (26/12/2026)

Lý do: chủ kênh phàn nàn nhịp hình quá chậm, người xem chán. Bản cũ chỉ có 18 ảnh cho 39 cảnh, mỗi ảnh giữ trung vị 13,9 giây, cú dài nhất 55 giây. Bản 2 giữ nguyên lời đọc, mốc thời gian và nhạc (không đọc lại giọng, không sửa `script.json`), chỉ làm lại lớp hình.

## Cách làm

- Mỗi câu (hoặc mỗi ý nếu câu dài) có một ảnh riêng, cắt thẳng ở đầu chữ đầu của câu (lùi 0,12 giây). Không dùng chuyển cảnh mờ dài; đẩy vào/lùi ra nhẹ xen kẽ.
- Thẻ chữ xếp thành cột bên trái (x 70, rộng 980, kết thúc trước dòng phụ đề), ảnh rõ ở bên phải. Ảnh chủ thể ở giữa được đẩy sang phải để chừa chỗ cho thẻ. Các cảnh nhiều thẻ đổi ảnh nền mỗi 3–5 giây, ảnh nền của thẻ không làm mờ (chỉ cảnh kết có làm tối nhẹ).
- Giữ nguyên mọi chữ, con số và dòng nguồn. Chỉ thêm tiêu đề cho các danh sách tick (ví dụ "Triệu chứng thường gặp", "Nguyên nhân khác", "Mặt trái của tầm soát", "Đi khám khi").
- Cảnh con số sống còn vẫn không có SFX. Nhãn "Ảnh minh họa" vẫn hiện.
- Kế hoạch từng cú hình: mục "Nhịp cảnh bản 2" trong `video/V069 - 2026-12-26 - ung-thu-phoi/canh-ke-hoach.md`. Dữ liệu cắt hình: `canh-lai/nhip.ts`, phần vẽ: `canh-lai/chung.tsx`.

## Bảng trước / sau

| Chỉ số | Trước (bản 1) | Sau (bản 2) |
|---|---|---|
| Số lần đổi hình (ffmpeg, scene > 0,2) | 26 | **151** (kế hoạch 159 cú; ffmpeg bỏ sót vài cú giữa hai ảnh tối giống nhau) |
| Số cú hình | 27 | 152 đo được / 159 theo kế hoạch |
| Cú trung vị | 13,9 s | **3,17 s** |
| Cú trung bình | 18,25 s | 3,24 s |
| Cú dài nhất | 55,4 s | **7,97 s** (117,7–125,7 s) |
| Cú > 8 s | 26 | **0** |
| Cú > 5,5 s | không đo | 6 (5,7 / 6,6 / 6,9 / 7,4 / 7,6 / 7,97 s, đều dưới 8 s; có thể là hai cú mà ffmpeg gộp) |
| Số ảnh | 18 | 80 (62 ảnh mới) |
| Chuyển động (chênh khung/giây) trung bình / trung vị | 2,47 / 2,00 | 2,54 / 2,26 |
| Độ trống trung vị / p90 | 39,3% / 63,1% | **37,1% / 56,0%** |
| LUFS tích hợp / true peak | −14,0 / −2,0 | −14,0 / −2,0 |
| Giọng − nền trung vị | 22,5 dB | 22,5 dB |
| Cửa sổ giọng − nền thấp nhất | 212 s, 8,7 dB | 212 s, 8,7 dB |
| WER bản mix | 5,6% | 5,6% |
| Thời lượng | 492,800 s | 492,800 s (tiếng 492,800 s) |
| Dung lượng 1080p | 331 MB | 386 MB |

Tiếng không đổi (cùng số đo, vì cùng timeline và nhạc). Tự đánh giá cũng báo 122 lần đổi cảnh mạnh (14,9/phút) và 161 thay đổi đáng kể (19,6/phút).

## Chi phí ảnh

- Lô 62 ảnh mới (một lô duy nhất, ghi cả danh sách vào `anh.json` trước khi vẽ, không dùng ảnh `from`): 1,0756 USD.
- Lô vẽ lại 6 ảnh (một lần duy nhất): 0,1044 USD.
- Thêm trong phiên này: **1,1800 USD**. Tổng ảnh V069: **1,4988 USD** (trần 2,00; gồm 0,3188 USD của bản 1).
- Giới hạn: 62/70 ảnh mới, 6/8 ảnh vẽ lại. Ước tính ảnh dùng lâu nhất khoảng 25 s (5%), dưới trần 6%. Chưa kiểm từng cặp cú liền kề dùng cùng một ảnh.

## Ảnh vẽ lại (6) và lý do

Tôi xem lại cả 62 ảnh mới trên lưới ảnh nhỏ, 6 ảnh sai chủ thể nên vẽ lại, viết lại lời nhắc thành "ảnh chụp thật, không phải ảnh giải phẫu":

| Ảnh | Lỗi |
|---|---|
| 28 | thận nằm giữa đám đông |
| 29 | gan nằm trong hành lang |
| 39 | phổi lơ lửng trong xưởng |
| 42 | mô hình thận trên bàn tạp chí |
| 44 | thân người tiêu hoá trong phòng khách |
| 58 | cái cân với trái cây và thuốc |

Bản cũ của 6 ảnh này chuyển vào thư mục loại bỏ trong scratch, không dùng. Hai ảnh 41 (ống khói với thân người trong suốt có phổi) và 71 (người ngồi cửa sổ, phổi in trên áo) giữ lại vì chấp nhận được.

## Kiểm tra

| Hạng mục | Kết quả |
|---|---|
| Thời lượng hình = thời lượng tiếng | đạt: 492,800 s cả hai |
| blackdetect | 0 đoạn đen |
| `npm run check:trong` | 0 khung đen, 0 đoạn đứng yên ≥ 3 s (246 khung; 99 khung trống > 40%) |
| `kiem-moc-chu` | 0 lỗi |
| `npm run typecheck` | không có lỗi |
| `npm test` (trong `video/`) | 208/208 đạt |
| `npm run check:tre` (60 giây đầu, dựng lại bản Remotion mốc) | **0 khung trễ**, SSIM trung bình 0,9861, thấp nhất 0,9784 |
| Nhịp (ffmpeg, đúng lệnh trong yêu cầu) | 151 lần đổi, trung vị 3,17 s, dài nhất 7,97 s, không cú nào > 8 s |

Ghi chú check:tre: lần đầu báo 3 khung trễ (351, 356, 357) vì bản Remotion mốc có khung đen/trắng do tải ảnh chưa kịp (bản seek ở các khung đó đúng). Sau khi sửa thẻ, tôi dựng lại bản mốc và chạy lại: 0 khung trễ.

## Sửa sau phản hồi của chủ kênh (commit 1f6ac0)

1. **Biểu đồ hút thuốc (c2-2, khoảng giây 107–125)**: chữ "hơn 45%" và "Nam giới" hiện bằng font serif vì BieuDoCot không nằm trong thẻ nào để thừa kế font. Đã đặt font Be Vietnam Pro (FONT của khuôn) cho cả biểu đồ. Nhân tiện thu thấp biểu đồ (y 340, cao 230) để nhãn "hơn 45%" không còn đè lên thẻ tiêu đề phía trên, và đường đáy chỉ hiện cùng cột đầu (trước đó có đường kẻ trơ trọi trên ảnh quán nước khoảng 6 s). Đã xem lại khung tĩnh và lưới khung.
2. **Thẻ danh sách rỗng**: viết lại DanhSachTick trong canh-lai/thanh-phan.tsx cho cả 10 chỗ dùng trong V069 (c0-1, c2-4, c3-3, c4-2, c4-5, c5-4, c6-6 và các cảnh khác). Khung chỉ hiện cùng mục đầu tiên, mỗi mục chỉ vẽ khi tới lượt, nên khung cao dần theo số mục đã hiện. Không còn khung chỉ có tiêu đề. Các thẻ CotThe/TheChu đã chỉ hiện khi có nội dung.

Sau sửa đã dựng lại 1080p, chạy lại mọi phép kiểm trong bảng trên, dựng lại bản Remotion mốc, xem lại lưới toàn bài, lưới 96–133 s (biểu đồ) và lưới 160–215 s (thẻ danh sách), làm lại bản xem (31,25 MB). Số đo chuyển động và âm lượng lấy từ lần tự đánh giá trước (tiếng không đổi, hình chỉ đổi thẻ); chưa chạy lại 	u-danh-gia.mjs sau sửa.

## Duyệt bằng mắt

- Lưới toàn bài 24 ô (4x6, 270 px) và hai lưới chi tiết (160–215 s, đoạn cũ dài 55 s; 437–492 s, đoạn kết). Chữ không tràn, thẻ không đè phụ đề, ảnh khớp lời đọc.
- Tám khung tĩnh ở cảnh nhiều thẻ nhất (c2-1, c2-2, c3-3, c4-2, c4-5, c5-4, c6-6, c7-3) cũng ổn.

## Tệp

- 1080p mới: `D:\Project\bsquyen\.worktrees\v069\video\V069 - 2026-12-26 - ung-thu-phoi\out\v069-day-du-facebook-1080p.mp4`
- 1080p cũ: `…\out\v069-day-du-facebook-1080p-ban-cu.mp4`
- Bản xem trước 960x540 (hai lượt x264, AAC 96k, 31,25 MB, làm lại sau sửa): `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\khuon-lai\v069-xem.mp4`; bản xem trước cũ: `…\scratchpad\khuon-lai\v069-xem-cu.mp4`
- Tự đánh giá: `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\v069-nhip\tu-danh-gia\bao-cao.md`

## Commit

`634a35b` — `feat(video): faster shot pacing for V069 with more images`, và `f1f6ac0` — `fix(video): show V069 list cards only with their first item and use the template font in the bar chart`, đã đẩy lên `feat/video-v069-ung-thu-phoi`. Commit đầu gồm `anh.json`, `canh-ke-hoach.md`, `canh-lai/*` (`canh-0-1.tsx`, `canh-2-4.tsx`, `canh-5-7.tsx`, `chung.tsx`, `nhip.ts`). Không commit `.env`, `public/`, `out/`; `chi-phi.json` vẫn đang sửa chưa commit theo dặn. Không mở PR, không merge.

## Rủi ro còn lại

1. Nhịp rất nhanh (trung vị 3,2 s). Đúng ngưỡng yêu cầu nhưng người duyệt nên xem thử; nếu thấy dồn dập, có thể gộp các cú ngắn (ngắn nhất kế hoạch là 1,0 s ở c0-1) mà không cần vẽ lại ảnh.
2. (đã xử lý) Thẻ danh sách không còn khung rỗng.
3. (đã xử lý) `check:tre` đã về 0.
4. Thẻ chữ ở cột trái đè lên phần ảnh ở một số khung (ảnh chủ thể được đẩy sang phải để tránh, nhưng một vài ảnh vẫn chạm mép thẻ).
5. Vài ảnh nền tối gần nhau khiến ffmpeg bỏ sót cú cắt, nên số đo ffmpeg thấp hơn số cú thật (150 so với 159).
6. `render:seek` không nhận `--load-timeout` ở bản này (báo lỗi tuỳ chọn lạ); không cần vì render không bị hết hạn tải trang.

Status: DONE_WITH_CONCERNS
Summary: Đã sửa font biểu đồ và thẻ danh sách rỗng, dựng lại 1080p (151 lần đổi hình, trung vị 3,17 s, dài nhất 7,97 s), mọi phép kiểm đạt, check:tre về 0; commit f1f6ac0 đã đẩy.
Concerns/Blockers: nhịp trung vị 3,2 s có thể quá dồn; chưa chạy lại 	u-danh-gia.mjs sau sửa (tiếng không đổi).
