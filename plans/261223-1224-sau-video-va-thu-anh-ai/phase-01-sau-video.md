# Phase 1: sáu video V035–V040 (cách làm hiện tại)

## Thứ tự và lịch (nhịp 2 ngày, 17:30)

Video trước là V034, đăng 16/02/2027. Facebook chỉ cho hẹn trong 28 ngày, nên cột "Mở cửa sổ" là ngày đăng trừ 28 ngày.

| Số | Mã | Chủ đề | Khổ | Khuôn | Ngày đăng | Mở cửa sổ |
|---|---|---|---|---|---|---|
| V035 | N1 | Bẻ cổ có gây đột quỵ không? | Dọc | Bên trong cơ thể | 18/02/2027 | 21/01/2027 |
| V036 | N4 | Cục máu đông: từ vết đứt tay đến đột quỵ | Dọc | Bên trong cơ thể | 20/02/2027 | 23/01/2027 |
| V037 | D1 | Tăng huyết áp, "kẻ giết người thầm lặng" | Ngang 16:9 | Video bệnh dài | 22/02/2027 | 25/01/2027 |
| V038 | D2 | Đột quỵ: BE-FAST, "thời gian là não" | Ngang 16:9 | Video bệnh dài | 24/02/2027 | 27/01/2027 |
| V039 | N2 | Viên thuốc giảm đau đi đâu trong cơ thể | Dọc | Bên trong cơ thể | 26/02/2027 | 29/01/2027 |
| V040 | N5 | Lắp dạ dày: vì sao axit không tự ăn mình | Dọc | Lắp ráp (Bản 1..N) | 28/02/2027 | 31/01/2027 |

N1, N4, D1 và D2 là một chuỗi mạch máu, đột quỵ và huyết áp: caption video sau gợi lại video trước ("xem lại video cục máu đông"). Lịch này là đề xuất; khi chủ kênh duyệt từng video thì chốt `ngay_dang`.

## Ranh giới nội dung riêng của từng video

- **N1 bẻ cổ:** bóc tách động mạch đốt sống (vertebral artery dissection) là biến chứng **hiếm**. Không gây hoảng sợ, không nói "bẻ cổ là đột quỵ". Phải có nguồn (hội thần kinh, NIH, NHS hoặc tạp chí đột quỵ) cho chữ "hiếm" và các dấu hiệu cần đi cấp cứu. Không nhắm vào nghề nắn chỉnh cột sống.
- **N4 cục máu đông:** đông máu là cơ chế bảo vệ; chỉ nói chuyện cục máu đông "đi lạc". Không khuyên thuốc chống đông.
- **D1 tăng huyết áp:** đo huyết áp tại nhà đúng cách; ngưỡng lấy theo hội tim mạch có nguồn; thuốc chỉ nói "hỏi bác sĩ", không nói liều, không khuyên tự ngừng thuốc.
- **D2 đột quỵ:** BE-FAST và "gọi 115 ngay" phải chính xác tuyệt đối. Không hướng dẫn sơ cứu dân gian (chích máu đầu ngón tay): nếu nhắc thì chỉ để nói "đừng làm", và phải có nguồn.
- **N2 thuốc giảm đau:** không nêu liều, không so thương hiệu; chỉ nói "dùng đúng liều ghi trên hộp hoặc theo bác sĩ", gan và thận xử lý thuốc.
- **N5 dạ dày:** nối V025 và V034 (HP); mô hình dạ dày lấy từ BodyParts3D.

## Quy trình mỗi video

Như V018–V034: kiểm nguồn (`NGUON.md`), viết `script.json`, chủ kênh duyệt chữ, tạo giọng, dựng cảnh, bản thử, chủ kênh duyệt qua artifact, render bản cuối (video 3D render bằng `render:seek` theo `docs/video-dai-render.md`), tải lên Release, thêm dòng vào bảng NUC. Video dài: FB 1080p + YT 1440p + `.srt`. Mỗi video khác nhạc (`docs/video-nhac-sfx.md`). Mỗi video một nhánh, không merge PR đã hẹn đăng.
