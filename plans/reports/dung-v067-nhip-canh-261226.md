# V067 Sốt xuất huyết: dựng lại phần hình cho nhịp nhanh (26/12/2026)

Giọng, lời đọc, mốc thời gian và nhạc giữ nguyên (không đọc lại giọng, không sửa `script.json`). Chỉ làm lại phần hình của bản 16:9 dài 473,5 giây.

## Bảng trước và sau

Đo bằng ffmpeg `select='gt(scene,0.2)'` trên khung thu nhỏ 320 px, cùng một cách đo cho cả hai bản.

| Chỉ số | Bản cũ | Bản mới |
|---|---|---|
| Số lần đổi hình (cắt) | 36 | 154 |
| Số cảnh (đoạn giữa hai lần cắt) | 37 | 155 |
| Trung vị độ dài cảnh | 11,3 giây | 2,87 giây |
| Trung bình | 12,8 giây | 3,05 giây |
| Cảnh dài nhất | 28,8 giây | 7,73 giây |
| Cảnh trên 8 giây | 33 (tổng 399 giây trên 10 giây) | 0 |
| Số ảnh khác nhau | 18 | 76 (58 ảnh mới) |
| Chuyển động (chênh khung mỗi giây) | trung bình 2,56 (trung vị 2,31) | trung bình 3,01 (trung vị 2,81) |
| Độ trống: trung vị / p90 | 31,0% / 61,7% | 35,0% / 51,5% (sau đợt sửa 2) |
| LUFS tích hợp / true peak | -14,0 / -1,7 dBTP | -14,0 / -1,7 dBTP |
| Giọng trừ nền (trung vị) | 23,1 dB | 23,2 dB |
| Cửa sổ giọng–nền thấp nhất | 6,7 dB tại 468 giây | 6,7 dB tại 468 giây |
| WER bản mix | 9,1% | 9,1% |

Độ trống trung vị tăng nhẹ (31,0 lên 35,2%) vì mỗi cảnh giờ dành cột trái (x 70–910) cho thẻ chữ trên ảnh rõ; p90 giảm mạnh (61,7 xuống 51,8%) nên không còn khung gần như trống. Không có khung đen và không có đoạn đứng yên từ 3 giây.

## Cách dựng

- Mỗi cảnh lời đọc chia thành 2 đến 6 khung ảnh cắt thẳng theo từng câu hoặc ý: 158 khung, trung vị 2,84 giây, ngắn nhất 1,07 giây, dài nhất 5,25 giây. Mốc đổi ảnh bám theo từ trong `timeline.json` (0,15 giây trước từ đầu của ý mới), dữ liệu nằm trong `canh-lai/nhip.ts`.
- Bố cục: ảnh sáng rõ ở bên phải, thẻ chữ, số liệu và dòng nguồn ở cột trái; nhãn "Ảnh minh họa" vẫn hiện trên mọi ảnh. Ảnh đổi sau 1 đến 5 giây nên không thẻ nào nằm trên ảnh mờ quá 5 giây. Mọi chữ và số cũ đều giữ.
- Máy quay từng khung: đẩy vào hoặc lùi ra xen kẽ, có thị sai theo bản đồ sâu `.sau.png`.
- Ảnh dùng nhiều nhất: nguoiSot 25,6 giây (5,4%), truyenDich 4,3%, giuongMan 3,8%; không ảnh nào quá 6% thời lượng và không ảnh nào đứng liền hai cảnh trên 10 giây.
- Kế hoạch từng cảnh: mục "Nhịp cảnh bản 2" trong `canh-ke-hoach.md`.

## Ảnh mới và chi phí

- 58 ảnh mới (số 19 đến 76), gửi **một batch duy nhất**, không dùng ảnh `from`. Phong cách (`style` trong `anh.json`) giữ nguyên; mỗi prompt mở đầu bằng "One single continuous scene, not a split panel or diptych"; không chữ trong ảnh, không mặt người, không cảnh máu me; người Việt chỉ thấy từ phía sau hoặc bàn tay.
- Chi phí ảnh mới: **1,0078 USD**. Tổng V067 (cũ + mới) theo sổ `chi-phi.json`: **1,3615 USD** sau đợt sửa 2 (đã gồm ảnh địa cầu vẽ lại), dưới mức 2,00 USD. Bản cũ 0,3363 USD.
- Đợt sửa 2: vẽ lại 1 ảnh địa cầu, 0,0174 USD (xem mục dưới); tổng ảnh mới là 59 lần vẽ, 1,0252 USD.
- Xem lại cả 58 ảnh qua bảng ảnh thu nhỏ và phóng to bốn ảnh (xe cấp cứu, kệ thuốc, túi thuốc, cửa cấp cứu): không có chữ, mặt người, ảnh chia đôi hay cảnh máu me, nên **0 ảnh phải vẽ lại** (không có lần vẽ lại nào).
- Bản đồ sâu `.sau.png` đã sinh cho đủ 76 ảnh.
- Ảnh nằm trong `video/public/sot-xuat-huyet/anh/` (git bỏ qua), nên không vào commit.

## Đợt sửa 2 (theo góp ý của chủ kênh khi xem lưới khung)

1. **Thẻ danh sách rỗng**: viết lại `DanhSachTick` riêng cho V067 trong `canh-lai/chung.tsx` (bản dùng chung ở `src/common/khuon-lai.tsx` không đụng tới, để các video khác không đổi). Thẻ chỉ hiện cùng mục đầu tiên và chỉ vẽ các mục đã được đọc, nên khung cao dần theo số mục, không còn khung lớn mà trống. Áp dụng cho mọi thẻ danh sách của V067: c3-4 ("Có thể đã bắt đầu sốc"), c4-6 ("Chăm sóc và theo dõi"), c6-2 ("Mười phút mỗi tuần"), c7-2 ("Bốn điều cần nhớ"). Các lưới chip mờ (LuoiThe) vẫn hiện đủ nhãn, không phải khung rỗng nên giữ.
2. **Thẻ "hơn 14 triệu"**: không bị mờ suốt thời gian hiện. Thẻ hiện lúc đọc "với hơn mười bốn triệu ca" (khoảng giây 88,5) và mờ dần vào trong 0,35 giây; khung chụp của lưới rơi đúng lúc thẻ đang hiện. Sau khi sửa, thẻ hiện cùng lúc đổi ảnh và đọc rõ từ giây 88,9 đến hết cảnh (91,5), khoảng 2,6 giây. Đã chụp lại các khung giây 88,7 / 89,5 / 91: chữ rõ.
3. **Ảnh địa cầu có lửa**: vẽ lại ảnh số 29 thành địa cầu yên tĩnh, vùng nhiệt đới sáng ấm nhẹ, không lửa, không chữ. Gửi một batch duy nhất cho đúng ảnh này (0,0174 USD), đạt ngay lần đầu, không cần vẽ lại lần hai. Bản đồ sâu `.sau.png` đã sinh lại; ảnh cũ cất ở scratchpad. Chỉnh máy quay để địa cầu hiện lớn hơn, lệch phải, nhường cột thẻ bên trái (mép trên địa cầu bị cắt một chút do khung 16:9).

Số đo lại sau đợt sửa 2 (cùng cách đo): 154 lần cắt, trung vị 2,87 giây, dài nhất 7,73 giây, không cảnh trên 8 giây; hình 473,500 giây bằng tiếng 473,500 giây; blackdetect 0; `check:tre` 0 khung trễ (SSIM trung bình 0,9868, thấp nhất 0,9764); `check:trong` 0 khung đen, 0 đoạn đứng yên ≥ 3 giây, độ trống trung vị 35,0% / p90 51,5%; `kiem-moc-chu` 0 lỗi; typecheck sạch; `npm test` 208 đạt. Đã xem lại lưới khung quanh các thẻ danh sách (16 khung ở các giây 85–91, 222–224, 309–317, 381–398, 445–454): không có khung rỗng, chữ không tràn.

## Kiểm tra

- Thời lượng hình 473,500 giây, tiếng 473,500 giây: khớp.
- `blackdetect`: 0 đoạn đen.
- `npm run check:tre` (60 giây đầu, seek so với Remotion): 1800 khung, **0 khung trễ**, SSIM trung bình 0,9868, thấp nhất 0,9764.
- `npm run check:trong`: 0 khung đen, 0 đoạn đứng yên từ 3 giây.
- `kiem-moc-chu.mjs`: 0 lỗi. Mọi mốc trong `nhip.ts` cũng được kiểm khi nạp (hàm `W` ném lỗi nếu không thấy chữ).
- `npm run typecheck`: không có lỗi. `npm test` trong `video/`: 208 đạt, 0 hỏng.
- Tự đánh giá (`tu-danh-gia.mjs`): số liệu như bảng trên; xem lưới 24 ô toàn video và các lưới 20 ô của công cụ: chữ không tràn, nhãn không đè phụ đề, ảnh khớp lời. Một số thẻ chụp đúng lúc đang hiện nên trông mờ.
- Đã soát tay các chỗ ffmpeg không bắt được cắt (nêu ở mục rủi ro).

## Tệp

- Bản 1080p mới: `D:\Project\bsquyen\.worktrees\v067\video\V067 - 2026-12-26 - sot-xuat-huyet\out\v067-day-du-facebook-1080p.mp4` (bản cũ sao lưu ở `out\v067-day-du-facebook-1080p-ban-cu.mp4`; hai bản trung gian `v067-ban-render-1.mp4` và `v067-ban-render-2.mp4` cũng nằm trong `out/`, được git bỏ qua).
- Bản xem trước 960x540, 31,5 MB: `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\khuon-lai\v067-xem.mp4` (bản cũ đổi tên thành `v067-xem-cu.mp4` cùng thư mục).
- Báo cáo tự đánh giá và các lưới ảnh: `...\scratchpad\v067-nhip\tu-danh-gia\`.
- Commit `34b6d93` trên nhánh `feat/video-v067-sot-xuat-huyet`, đã `git push`: `anh.json`, `canh-ke-hoach.md`, `canh-lai/*` (thêm `nhip.ts`, viết lại `chung.tsx`, `canh-0-1.tsx`, `canh-2-4.tsx`, `canh-5-7.tsx`). Không commit `.env`, `chi-phi.json` (còn sửa trong cây làm việc), `public/`, `out/`. Không mở PR, không merge.

## Rủi ro còn lại

- Ngưỡng ffmpeg 0.2 hơi gắt với bộ ảnh cùng tông đỏ rượu tối: trong 158 khung đã lên kế hoạch, 154 lần cắt được phát hiện. Số còn lại là cắt thật nhưng điểm cảnh dưới 0,2 (khoảng 0,13 đến 0,19), ví dụ ở khoảng giây 72 và 75. Không có đoạn nào bị gộp quá 8 giây sau khi chỉnh. Nếu tiêu chí đo bằng ngưỡng thấp hơn thì số cắt còn cao hơn.
- Một vài khung rất ngắn (1,1 đến 1,4 giây): c0-2, c2-1 (hai khung), c2-2, c5-1, c5-2. Đây là những câu ngắn dồn nhiều ý; nếu chủ kênh thấy dồn dập thì gộp lại ở `nhip.ts`.
- Cắt lại ảnh ở c1-6 (đoạn "týp ba") dùng ảnh kháng thể quanh virus; chủ kênh nên liếc qua khoảng giây 100 đến 107 khi duyệt.
- Dựng 1080p bị chờ khóa GPU dùng chung khá lâu (có lần hơn 40 phút) vì các video khác cùng dựng; không ảnh hưởng chất lượng.
- Chưa đụng tới bản YouTube 1440p (`V067-full-yt`); nếu cần phải dựng lại bằng cùng entry.

Status: DONE
Summary: V067 dựng lại hình với 154 lần cắt, trung vị 2,87 giây, cảnh dài nhất 7,73 giây, 76 ảnh (58 mới, một batch, 1,0078 USD, tổng 1,3441 USD), giọng và nhạc giữ nguyên, mọi kiểm tra đạt.
Concerns/Blockers: ffmpeg ngưỡng 0,2 bỏ sót vài cắt thật ở ảnh cùng tông tối; vài khung ngắn 1,1 đến 1,4 giây; chưa dựng lại bản YouTube 1440p.
