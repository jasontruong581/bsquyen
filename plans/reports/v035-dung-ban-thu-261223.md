# V035 "Bẻ cổ có gây đột quỵ không?" — dựng bản thử (23/12/2026)

Nhánh `feat/video-v035-be-co` (worktree `.worktrees/v035`), đã push, **không mở PR**. Commit: `8b0f92e`, `e4603f7`.

## Kết quả
- Video: `video/V035 - 2026-12-23 - be-co-dot-quy/out/be-co-dot-quy.mp4` (1080x1920, 30 fps, 88,40 s, 2652 khung, 53,8 MB, qp 23)
- Ảnh duyệt: `.../out/khung-hinh.jpg`, `.../out/poster.jpg` (thư mục `out/` bị git ignore)
- Thời gian dựng: `render:seek` khoảng 50–105 s (dựng hình 38–97 s, xuất tiếng 36 s song song), card RTX 2060, scale 1.

## Mỗi cảnh hiện gì
| Cảnh | Hình | Từ BodyParts3D hay vẽ bằng mã |
|---|---|---|
| s1 | Nhìn từ sau lưng, da trong mờ, đầu giật nghiêng 24° lúc "Rắc", cột sống cổ sáng đỏ rồi tắt, máy rung nhẹ; chữ "RẮC!" | da, cột sống, sọ, hàm: BP3D; ánh sáng đỏ: mã |
| s2 | Máy lao vào gáy, da mờ dần; chữ "ĐỘT QUỴ?" | BP3D |
| s3 | Cận một khớp giữa C4–C5 (toạ độ lấy từ chính xương): bao khớp, dịch khớp, vài bọt khí hình thành và dịch chuyển; nhãn "Dịch khớp", chữ "KHÍ TRONG KHỚP" | xương: BP3D; **bao khớp, dịch, bọt khí vẽ bằng mã** |
| s4–s5 | Lùi ra: cột sống cổ trong mờ, hai động mạch đốt sống đỏ luồn qua các lỗ ngang C6→C1, vào sọ, nhập thành động mạch thân nền sau não; nhãn "Động mạch đốt sống", "Lỗ trên đốt sống cổ", "Phía sau não"; chữ "2 ĐƯỜNG ỐNG" | động mạch, thân nền, nhánh sau, đại não, thân não, sọ: BP3D (đường tâm trích từ mô hình, dựng lại ống mịn, bán kính phóng to); **tiểu não, cầu não vẽ bằng mã** (BP3D không có) |
| s6 | Phóng vào một động mạch, cắt hé: áo ngoài (be), áo giữa (đỏ), lớp trong cùng (hồng bóng, mỏng); nhãn "Lớp trong cùng" | **vẽ bằng mã** |
| s7 | Cổ xoay 40° đột ngột, mạch căng thon lại, lớp trong rách một đoạn nhỏ; chữ "RẤT HIẾM" giữ nguyên | **vẽ bằng mã** (tư thế cổ: biến dạng da và uốn mạch trên mô hình BP3D) |
| s8 | Máu lách vào giữa các lớp, lớp trong phồng vào, lòng mạch hẹp; nhãn "Máu trong thành mạch", "Lòng mạch hẹp"; chữ "BÓC TÁCH ĐỘNG MẠCH" | **vẽ bằng mã** |
| s9 | Cục máu đông (hồng cầu trong lưới tơ huyết) hình thành ở chỗ rách, một mảnh bứt ra, trôi theo đường mạch thật lên sau não, mắc ở nhánh nhỏ; vùng phía sau tối đi; nhãn "Mạch máu não bị chặn", chữ "CỤC MÁU ĐÔNG" | đường mạch: BP3D; cục máu, vùng thiếu máu: **mã** |
| s10 | Trở lại cổ và mạch khoẻ, ánh sáng dịu; chữ "KHÔNG PHẢI" | BP3D |
| s11 | Vết rách lành; thẻ "người trẻ / trung niên" với hai hình người đơn giản | mã |
| s12 | Lưới 5 biểu tượng cảnh báo hiện đúng nhịp lời (đau dữ dội sau gáy, chóng mặt, nhìn đôi, đi loạng choạng, nói ngọng); thẻ đỏ "GỌI 115" nhấp sáng, dòng "Dấu hiệu có thể đến muộn, cả tuần sau" | SVG vẽ bằng mã |
| s13 | Người nghiêng cổ nhẹ hai bên, 4 lời khuyên hiện theo lời (✕ đừng bẻ thường xuyên/mạnh, ✓ giãn cơ nhẹ, ! bẻ hoài/đau thì đi khám, ✓ kể bác sĩ nếu vừa nắn cổ); dòng "Thông tin tham khảo…" chỉ ở s12–s13 | mã |
| s14 | Quay lại đúng khung mở đầu (SSIM khung đầu/cuối 0,9958, PSNR 49 dB), không có lớp phủ tạm | — |

Mọi khung có nhãn "Hình minh hoạ" và watermark "HIỂU ĐÚNG Y KHOA" (khuôn V034 không có Nô-nô nên không thêm mascot; không thêm nút "Theo dõi" vì tác vụ không yêu cầu).

## Nhạc, SFX
- Nhạc chính `hazy-after-hours` (Mixkit, không cần ghi công; lần dùng chính gần nhất V031) chuyển sang `down-the-river` (Mixkit, lần gần nhất V025–V027) từ khoảng `S(12) − 0,4 s`. Cả hai chỉ có ở `video/public/audio-local/` (gitignore, Mixkit dùng cục bộ); không cần ghi công trong caption.
- SFX theo danh mục có sẵn; riêng **tiếng "rắc"**: danh mục chưa có nên tổng hợp mới `crack-soft-01` (tự tổng hợp bằng `scripts/tao-sfx-tong-hop.mjs crack-soft-01`, không vướng giấy phép, 0,34 s, mean −23,6 dB, peak −3,4 dB), dùng ở s1 và lúc rách s7. Tiếng ngọt/dễ thương không dùng ở s9.

## Kiểm tra
- `npm test`: 128/128 đạt (đã thêm `uoc-luong.test.mjs` vào script test).
- `npm run typecheck`: chỉ còn lỗi cũ "không tìm thấy timeline.json" của các video V001–V018 (máy này không có), không có lỗi mới.
- Âm lượng: −13,8 LUFS, LRA 1,8 LU, true peak/peak −1,9 dBFS (sau loudnorm của render-seek).
- Khung đen: 0 đoạn (`blackdetect`). Độ sáng trung bình mỗi khung 56–195 (không có khung trắng/đen).
- Khung muộn (nội dung cũ): không có công cụ `check:video`; thay bằng so SSIM 8 khung trong mp4 với khung `remotion still` cùng số: 0,970–0,985 (khớp). `check:tre` cần thêm bản render Remotion đầy đủ nên **chưa chạy**.
- Thời lượng: 88,400 s hình, 88,400 s tiếng, 2652 khung.

## 8+ khung đã soi và đã sửa
Đã xem các khung s1 (nhiều mốc), s2, s3 (4 khung), s4–s5, s6, s7, s8, s9 (4 khung), s10, s11, s12 (3 khung), s13, s14 và mọi ô của `khung-hinh.jpg`. Lỗi gặp và đã sửa:
1. Khung đầu trống (chỉ chữ): mô hình giữ khung nhả quá sớm → chỉ nhả khi mô hình đã nạp.
2. Đầu quá to, bị cắt: kéo máy lùi (56 → 80 cm).
3. Động mạch xám đen: mặt trước lưới ống quay vào trong → đổi chiều mặt tam giác.
4. Khớp s3 lệch vị trí: lấy lại toạ độ khớp C4–C5 từ chính mô hình xương.
5. Cận cảnh s8 bị lạc vì cổ đang xoay: máy quay đi theo chỗ rách đã uốn.
6. s9 bị sương não che kín và cầu tối quá to: não mờ hơn lúc cục trôi, thu nhỏ vùng thiếu máu.
7. Cục máu còn nằm lại sang s10 (cảnh khoẻ): ẩn đầu s10.
8. Nhãn "Lỗ trên đốt sống cổ" trỏ ra ngoài khung: chọn bên động mạch đang thấy; thẻ lời khuyên s13 tràn dòng và đè dòng miễn trừ: thu chữ, đẩy thẻ lên.

## Chưa chắc / cần người xem
- Đại não từ BP3D là các mảnh hồi rời nên nhìn như màng mờ, không phải bán cầu liền; đã cho mờ và chỉ dùng làm nền. Tiểu não, cầu não là khối vẽ tay.
- Bán kính động mạch phóng to (0,27 cm) cho dễ nhìn; có vài vết nối rất mảnh giữa các đoạn ống.
- Thẻ "NGƯỜI TRẺ" (chữ khoá) kéo dài sang đầu s12.
- Cảnh s6–s8 đúng giải phẫu về ý nhưng mặt cắt là minh họa; bác sĩ nên xem lại.
- `Root.tsx` đã đăng ký V035, nhưng bản thử dựng bằng mục vào tạm `video/entry-v035-nhap.tsx` (untracked, không commit) vì `Root.tsx` đầy đủ cần timeline của V001–V018 mà worktree không có. Trên máy dựng chính thức dùng `npm run render:seek -- V035` mặc định.
- Có sao chép vào worktree (gitignore, không commit) `public/*/timeline.json` của vài video cũ và `public/audio-local/`.
- File lấy từ nhánh V034: `src/common/khuon-ngan.tsx`, `src/common/camera-hermite.ts` (thêm `distAt`), `scripts/dung-timeline.*`, `scripts/uoc-luong.*`, `scripts/timeline-uoc-luong.ts`; nếu V034 merge trước sẽ trùng nội dung.
- Mô hình mới `co-mach-nao-day-du.glb` (3,7 MB) và ghi công đã cập nhật ở `video/public/mo-hinh/GHI-CONG.txt` và `NGUON.md`.
