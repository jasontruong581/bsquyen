# V043: bản mẫu tắt hiệu ứng xoay (31/12/2026)

Nhánh `feat/video-v043-ruou-bia-di-dau`, commit `3e63aaa`, đã push. Chưa mở PR, chưa merge, không đụng Release `video-ruou-bia-di-dau`, không đổi bàn duyệt.

## Đã đổi

Chỉ hai tệp:

1. `video/src/common/canh-anh.tsx`: chép nguyên từ worktree V056, chỉ thêm prop `tuyenTinh` (máy đi đều). Mặc định không đổi.
2. `canh-lai/canh.tsx` của V043:
   - Đổi tên import thành `CanhAnhGoc` và khai báo một hàm bọc `CanhAnh` với `parallax={false} tuyenTinh`. Các cảnh không phải sửa lời gọi.
   - Bỏ hai chỗ `rot` ở s3.
   - Chỉnh `from`/`to` cho êm ở s2 (cả hai ảnh), s4 (ảnh tế bào gan), s5, s6, s7 (ảnh xơ gan) và s9 (ảnh sau thẻ).
   - s9: thẻ "Rượu bia" phóng rất nhẹ 1,000 đến 1,035, vì nền tối 0,9 nên máy có đẩy cũng không thấy.
   - s11: máy đi tới hết video, không dừng sớm ở cuối lời.

Lời đọc, giọng, nhạc, SFX, phụ đề, thứ tự cảnh, mốc cắt và đoạn mở đầu giữ nguyên. Không có ảnh mới.

## Kết quả kiểm tra

| Kiểm tra | Kết quả |
|---|---|
| Độ dài | Hình 84,800 s, tiếng 84,800 s, 2544 khung, bằng bản cũ |
| Độ to | -14,0 LUFS, đỉnh -1,9 dBFS, LRA 2,0, bằng bản cũ |
| `blackdetect` | Một khung tối ở 57,37 s (khung đầu của thẻ "Rượu bia"). Bản cũ có đúng khung này. |
| Khung trắng (YMIN từ 230) | 0 |
| `check:trong` | 0 khung đen, 0 đoạn đứng yên từ 3 s. Trống trung vị 29,8 % (cũ 25,6 %), số khung trống trên 40 % là 12 (cũ 8). |
| `check:tre` (toàn video so với Remotion) | 0 khung trễ, SSIM trung bình 0,9873, thấp nhất 0,9795 |
| `kiem-moc-chu` | 0 lỗi |
| `npm run typecheck` | Không lỗi (bỏ qua 18 video chưa đọc giọng trên máy này) |
| `npm test` | 208/208 đạt |
| Lưới khung toàn video, đầu và cuối từng cảnh | Không thấy mép ảnh hay nền lộ ra. Dải tối ở khoảng 49,4–50,2 s là hiệu ứng trượt sang ảnh xơ gan có sẵn. |

Phần khung trống tăng nhẹ vì bỏ mức phóng thêm 1,09 nên nền tối quanh chủ thể lộ nhiều hơn. Tôi không phóng bù.

## Tệp ra

Thư mục `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\8cae55bf-0587-5527-9953-ce708e60a503\scratchpad\v043\`:

- `v043-moi-720p.mp4` (13,3 MB)
- `v043-so-sanh-cu-moi.mp4` (19,4 MB; trái "CŨ", phải "MỚI", tiếng của bản mới)

Trong `D:\Project\bsquyen\.worktrees\v043\video\V043 - 2026-12-24 - ruou-bia-di-dau\out\`:

- `ruou-bia-di-dau.mp4`: bản mới 1080x1920.
- `ruou-bia-di-dau-ban-xoay.mp4`: bản cũ đã duyệt, được giữ lại.
- `khung-hinh.jpg` và `poster.jpg` đã được dựng lại theo bản mới.

## Cách lặp lại cho 19 video còn lại

1. Trong worktree của video, đổi tên bản mp4 đã duyệt bằng cách chép sang `<slug>-ban-xoay.mp4` trước khi render.
2. Chép `video/src/common/canh-anh.tsx` từ V043 (hoặc V056). Trước khi chép, so `diff` để chắc nhánh đó không có thay đổi riêng trong tệp này.
3. Trong tệp cảnh, thêm hàm bọc:
   `const CanhAnh = (p: CanhAnhProps) => <CanhAnhGoc {...p} parallax={false} tuyenTinh sangDeu={1.45} />;`
   `sangDeu` bù độ sáng của đèn quét đã mất khi tắt parallax. 1.45 là giá trị hiệu chỉnh cho V043; mỗi video phải so độ sáng từng cảnh với bản cũ của chính nó rồi chỉnh.
4. Tìm `rot:` và xoá.
5. Soát từng cảnh:
   - Cảnh có `blur`: chừa biên, tức `(scale-1)/2` phải lớn hơn độ lệch ít nhất khoảng 0,02.
   - Cảnh `from` gần bằng `to`: thêm đẩy hoặc lia nhẹ.
   - Cảnh ngắn có zoom trên khoảng 5 %/s hoặc lia trên khoảng 5 %/s: giảm biên độ.
6. Chạy `kiem-moc-chu`, `typecheck`, `npm test`, rồi `npm run render:seek -- Vxxx --entry "<thư mục>/canh-lai/entry.tsx"`.
7. Dựng bản đối chiếu bằng Remotion cho cả video (`--muted --gl=angle --concurrency=1`, tự giữ `.gpu.lock` và đặt giới hạn thời gian), rồi chạy `check:tre`.
8. Chạy `check:trong`, đo độ to, `blackdetect`, xem lưới khung và khung đầu, cuối của từng cảnh.

## Điểm dễ vấp

- Máy định vị bằng `at` bị kẹp ở `(scale-1)/2`. Mất mức 1,09 thì nhiều cú lia bị kẹp ngay mép, nên bố cục lệch so với bản cũ và `blur` để lộ viền mờ.
- Với `tuyenTinh`, cảnh có `end` dài hơn thời gian hiện hình sẽ chỉ đi một phần quãng đường. Ví dụ ảnh tim ở s9 hiện 2,5 s nhưng `end` kéo tới hết cảnh.
- Một video có thể gọi `CanhAnh` từ nhiều tệp. Cần bọc ở mọi tệp có import.
- Các video dùng `x`/`y` trực tiếp thay cho `at` không được kẹp tự động, phải soát mép kỹ hơn. V043 không có trường hợp này.
- Quầng sáng, mũi tên, nhãn tự bám theo máy, không phải chỉnh. Riêng nhãn cần xem lại khoảng cách tới điểm neo khi giảm `scale`.

## Bổ sung: tăng sáng cho bằng bản cũ

Chủ kênh đã nhận bản không xoay và yêu cầu sáng như bản cũ. Bản cũ sáng hơn vì shader parallax nhân màu với đèn quét (tới 1,5 lần) cộng nhịp "thở".

- Thêm prop `sangDeu` (mặc định 0, tức là không đổi gì) vào `canh-anh.tsx`. Khi parallax tắt, một lớp `color-dodge` nhân màu đúng bằng trung bình theo thời gian của đèn quét, đứng yên. Chữ, thẻ và phụ đề nằm trên lớp này nên không đổi.
- V043 dùng `sangDeu={1.45}`.
- Độ sáng trung bình từng cảnh so với bản cũ: từ -2,7 % đến +2,8 %, riêng cảnh trượt sang ảnh xơ gan (1,5 s) là -3,5 %. Trước khi tăng là -3 % đến -10 %.
- Độ bão hoà lệch dưới 3 %, riêng ảnh tế bào gan +4,1 %.
- Điểm trắng cháy (cả ba kênh từ 245) và độ chói (luma từ 235) gần bằng bản cũ. Số điểm ảnh có kênh đỏ chạm trần tăng ở vài cảnh gan (nhiều nhất từ 17 % lên 28 %). Nhìn khung đối chiếu không thấy khác rõ.
- Kiểm lại: 84,8 s; -14,0 LUFS, đỉnh -1,9; 0 khung đen (khung tối ở 57,37 s không còn); 0 khung trắng; 0 đoạn đứng yên; `check:trong` trống trung vị 27,4 %; `check:tre` 0 khung trễ, SSIM 0,9867; `typecheck`, `npm test` 208/208, `kiem-moc-chu` đạt.
- Tệp mới trong cùng thư mục scratchpad: `v043-moi-720p-sang.mp4`, `v043-so-sanh-cu-moi-sang.mp4`.

Cách đo độ sáng khi làm video khác: giải mã hai bản ở 135x240, 5 khung mỗi giây, so trung bình luma và độ bão hoà theo từng khoảng cảnh. Script mẫu: `scratchpad\v043\chk\luma.py` (thư mục tạm, có thể bị xoá khi khởi động lại).
