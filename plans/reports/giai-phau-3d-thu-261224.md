# Báo cáo: bộ dựng giải phẫu 3D, máy đo khung trống, cảnh thử (24/12/2026)

Nhánh `feat/video-giai-phau-3d` (worktree `.worktrees/giai-phau`, tách từ origin/main bdc5295). Chưa mở PR.

## 1. Đã làm

| Hạng mục | File |
| --- | --- |
| Máy đo khung trống | `video/scripts/kiem-khung-trong.mjs` + test `kiem-khung-trong.test.mjs` (9 ca); lệnh `npm run check:trong -- <mp4\|id\|slug> [--cao 40] [--bang] [--nghiem]` |
| Bộ dựng giải phẫu R3F | `video/src/common/giai-phau/` (`ngau-nhien`, `ong-quet`, `mach-nhanh`, `dong-mau`, `hong-cau`, `lop-kinh`, `index`, `README.md`); test `video/scripts/giai-phau.test.mjs` (8 ca) |
| Cảnh thử `GiaiPhauThu` (lens tắt) và `GiaiPhauThuKinh` (lens bật) | `video/src/giai-phau-thu/` (`tai-san.ts`, `canh.tsx`, `index.tsx`, `entry.tsx`); đăng ký trong `video/src/Root.tsx` |
| Tài liệu | mục "Lên cảnh" trong `docs/video-giong-dieu.md`; 3 thẻ ở `docs/the-phong-cach/` (`noi-soi.md`, `mat-cat-mo.md`, `te-bao-vi-mo.md`) |

Mã chuyển thể từ demo MIT đều giữ dòng "Copyright (c) 2026 Crazy Mei" và thông báo MIT ở đầu file. Hạt giống cố định (mulberry32), không `Math.random`/`Date.now`; kết quả chỉ phụ thuộc `t`.

## 2. check:trong: baseline

Cách đo: lấy 1 khung mỗi 2 s, thu nhỏ 4x (để hạt phim và nhiễu nén không tính là chi tiết), chia khối 40x40 px gốc trong vùng nội dung (dọc: y 250–1150; 16:9: cả khung trừ lề 8%). Khối "trống" khi độ lệch chuẩn < 4,5 và gradient trung bình < 4. Khung đen (YAVG thấp) và đứng hình ≥ 3 s (freezedetect) cũng được báo.

| Video | Trung vị | p90 | Khung >40% | Đen | Đứng hình |
| --- | --- | --- | --- | --- | --- |
| V029 lap-la-phoi | 38,9% | 60,3% | 27/58 | 0 | 0 |
| V030 lap-khop-goi | 46,3% | 63,7% | 45/57 | 0 | 0 |
| V031 lap-co-hong | 43,2% | 69,1% | 31/60 | 0 | 0 |
| V032 lap-tuyen-tuy | 50,7% | 62,1% | 54/59 | 0 | 0 |
| V033 lap-ban-tay | 51,8% | 68,3% | 51/56 | 0 | 0 |
| V034 hp-ben-trong | 29,1% | 61,3% | 13/32 | 0 | 0 |
| V035 be-co-dot-quy | 52,2% | 64,4% | 30/44 | 0 | 0 |
| V036 cuc-mau-dong | 60,8% | 78,8% | 47/47 | 0 | 0 |
| V039 thuoc-giam-dau | 62,1% | 84,0% | 41/44 | 0 | 0 |
| V040 lap-da-day | 46,3% | 65,2% | 53/70 | 0 | 0 |

- Trung vị của 10 trung vị: khoảng 47,4%; riêng V029–V034 (đã đăng hoặc xong): 44,75%.
- Bỏ qua V037, V038 (video dài 16:9, ngoài danh sách yêu cầu). Không video nào trong danh sách bị thiếu file.
- Hiệu chỉnh bằng mắt trên khung V039 và V034: khung thưa (cơ quan trơn trên nền phẳng) cho 77–93%, khung dày (trường cầu) cho 0–3%. Ngưỡng 40% là mức tách hợp lý. Hạn chế: hình khối lớn tô bóng mượt vẫn bị tính là "trống" (do thiết kế: máy đo chi tiết, không đo diện tích nền thuần màu).
- Chú ý: đây là chỉ số tương đối giữa các video, không thay cho mắt người xem.

## 3. Cảnh thử (18 s, 1080x1920, 30 fps, không giọng, KHÔNG để đăng)

Nội dung: trong lòng mạch có hồng cầu, lùi ra thấy mạch chia nhánh trên cơ quan, rồi mặt cắt thành dạ dày. Nhãn "Hình minh hoạ" ở góc trái.

| | Lens tắt | Lens bật |
| --- | --- | --- |
| check:trong (trung vị / p90 / khung >40%) | 38,9% / 53,2% / 4 trên 9 | 35,5% / 51,5% / 4 trên 9 |
| check:tre (khung trễ trên 540) | 0; SSIM trung bình 0,9916, thấp nhất 0,9894 | 0; SSIM trung bình 0,9611, thấp nhất 0,9329 |
| Khung đen (blackdetect) | 0 | 0 |
| Khung trắng (YMIN ≥ 230) | 0/540 | 0/540 |
| YDIF (trung vị / lớn nhất / khung >3x trung vị) | 6,36 / 18,5 / 0 | 6,26 / 18,2 / 0 |
| Thời gian seek (tổng, p50 mỗi khung, lớn nhất) | 7,03 s, 9,9 ms, 53 ms | 7,37 s, 10,0 ms, 50 ms |
| Remotion (đối chiếu) | khoảng 58 s | khoảng 61 s |

- Trung vị khung trống thấp hơn baseline (47,4% và 44,75%) ở cả hai chế độ.
- So với cảnh 3D V034 (18 s đầu, cùng máy, `render:seek --seconds 18`): V034 chạy nguội 19,07 s (p50 12,4 ms), chạy nóng 7,64 s (p50 10,8 ms). Cảnh thử bằng khoảng 0,92x (tắt) và 0,96x (bật) thời gian V034, trong ngân sách +30%; lớp kính không tốn thêm đo được. Số đo nhiễu vì GPU dùng chung với các dự án khác (videobds, videodev) chạy cùng lúc.
- SSIM của chế độ bật thấp hơn vì đường ANGLE (Remotion) và Electron (seek) khác nhau về MSAA, mờ và hạt phim; không có khung trễ.

Đường dẫn (scratchpad, có thể bị dọn):
- mp4 lens tắt: `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\giai-phau\out-off\GiaiPhauThu.mp4`
- mp4 lens bật: `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\giai-phau\out-on\GiaiPhauThuKinh.mp4`
- Contact sheet (1 khung mỗi 1,5 s): `...\scratchpad\giai-phau\lien-kinh-tat-final.jpg` và `...\scratchpad\giai-phau\lien-kinh-bat-final.jpg` (cùng thư mục như trên).
- Nhật ký đo: `baseline-1.txt`, `final-seek.txt`, `final-do.txt` cùng thư mục.

Cách dựng lại: `npx remotion bundle src/giai-phau-thu/entry.tsx --out-dir=<dir>` rồi `node scripts/render-seek.mjs --bundle <dir> --comp GiaiPhauThu --out-dir <out>` (trong `video/`). Không tạo thư mục `V999…/post.json` để thử: merge `post.json` vào main sẽ kích hoạt job đăng Reel.

## 4. Vấn đề đã gặp và sửa

- Mạch ban đầu nằm ở mặt sau cơ quan; camera xuyên qua cơ quan khoảng giây 7–12. Đã đổi hướng gốc mạch và các mốc camera.
- Hồng cầu cháy sáng sát camera: giảm đèn đầu camera, bỏ làn giữa.
- Độ mờ thân ống bị bỏ qua khi seek (cờ `transparent` đổi sau khi shader biên dịch): giữ `transparent: true` cố định.
- Khung 0 tối hơn các khung sau (gán `scene.environment` trong `useEffect`): chuyển gán vào thân render; khung lệch đã mất.
- Máy đo bị hạt phim của lớp kính đánh lừa (22% thay vì ~56%): thêm bước thu nhỏ 4x và test hạt phim.
- Cảnh ban đầu quá trống (trung vị 55,7%): thêm đốm màu mô, lưới mao mạch, hạt trôi, camera gần hơn; còn 38,9%.

## 5. Điểm yếu còn lại

- Chỗ mạch chia nhánh còn "ống xếp chồng" (bậc bán kính nhìn thấy).
- Vệt sáng nhạt dọc tim ống trong suốt; thân ống nổi lên mặt cơ quan thành vòm tù ở cảnh rộng.
- Mảng nền tối phẳng lớn ở phía trên cảnh rộng.
- Cảnh 1 là cận cảnh dày đặc tế bào; hạt trôi nhìn như bóng trắng.
- Hình tô bóng mượt bị máy đo tính là "trống" (xem mục 2).
- `src/Root.tsx` không bundle được trên máy này vì thiếu `public/<slug>/timeline.json` của V001–V018; vì vậy cảnh thử có entry riêng `giai-phau-thu/entry.tsx`. `npx tsc --noEmit` luôn báo 18 lỗi TS2307 có sẵn do cùng nguyên nhân; không có lỗi mới từ file của tôi.
- Chưa có giọng, nhạc, SFX; chưa duyệt y khoa nội dung (cảnh thử chỉ để so hình).

## 6. Kiểm tra

- `video/`: `npm test` 140 ca, 115 đạt, 0 lỗi, 25 bỏ qua (có sẵn: danh mục nhạc).
- Gốc repo: `npm test` 122 đạt, 0 lỗi.
- `npx tsc --noEmit` (video): chỉ 18 lỗi có sẵn nói trên.

## 7. Câu hỏi mở cho chủ kênh

1. Chấm mù 1–5 trên 6 ảnh tĩnh (3 từ cảnh thử, 3 từ video đã đăng) trước khi quyết có dùng phong cách này không?
2. Thử đăng Reels với phong cách mới sau V053 hay chèn vào lịch hiện có?
3. `check:video` (8 mục) nằm ở đâu và đã đo diện tích trống chưa? Tôi không thấy lệnh này trong `video/package.json`; `check:trong` thêm mới, không thay thế.
4. Ngân sách +30% và chấm mù có là tiêu chí cuối không?
5. Có cần dựng lại timeline V002–V017 trên máy này để bundle được `Root.tsx`?
