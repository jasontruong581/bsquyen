# Kế hoạch sửa video dài, khác biệt pipeline dài/ngắn, tình trạng dự án (26/12/2026)

Bối cảnh: chủ kênh chấm V056 bản khuôn v3 "tốt hơn", góp ý chuyển chương quá nhanh (muốn dừng 1–3 s).
Từ 26/12 tạm ngưng làm video mới, chờ số liệu rồi mới quyết hướng.

## 1. Pipeline dài và ngắn: từ giờ tách hai khuôn

Phần lõi vẫn chung: kịch bản `script.json`, giọng VieNeu Ngọc Linh, ảnh AI vẽ theo batch, Remotion và `src/common`.
Khác nhau ở khuôn dựng. Các quy tắc của video dài là prop opt-in, không đổi mặc định chung, nên video ngắn giữ nguyên.

| | Video ngắn (Reels/Shorts) | Video dài (khuôn v3, thử ở V056) |
|---|---|---|
| Khung | Dọc 1080x1920, theo vùng an toàn Reels | Ngang 16:9, 1920x1080 cho Facebook, bản YouTube 1440p kèm `.srt` |
| Độ dài | ~80–90 s; dưới 90 s đăng Reel, dài hơn đăng qua /videos | ~8 phút |
| Nhịp cảnh | Nhanh, giữ người xem trong 3 s đầu; giữ như khuôn lai v2 đã duyệt | Trung vị ~4 s/cảnh (tối thiểu 2,5 s, tối đa 7 s), cắt cứng trong chương |
| Chuyển chương | Không có chương | **Dừng ~2 s ở mỗi chương** (đang làm): giữ hình, hiện băng tên chương, nhạc thở; hòa tan 15–20 khung |
| Máy quay | Có thể động mạnh hơn | Không parallax, không lắc, không xoay; đẩy/kéo 1,5–3 %/s, lia ≤2,5 %/s, zoom tối đa 1,15, mỗi cảnh một chuyển động |
| Ảnh | Vài chục ảnh AI cộng 3D/chữ động | ~100 ảnh cho 8 phút, mỗi ảnh dùng tối đa 2 lần, phóng ×2 bằng Real-ESRGAN, chủ thể đặt ở 1/3 đối diện thẻ chữ |
| Thẻ chữ | Chữ lớn giữa khung | Thẻ một bên, nền tối dần phía thẻ; danh sách tối đa 3 dòng, hộp mọc theo từng ý |
| Render | `npm run render` | `npm run render:seek` (khoá GPU chung), Remotion là dự phòng |
| Bàn duyệt | Một thẻ | Chia 3 phần 960x540 (giới hạn 32 MiB/file), thẻ đặt `wide: true` |
| Ngân sách ảnh | ≤2 USD/video (thực tế ~0,2–0,3) | ≤2 USD/video (V056: 1,85 USD) |

## 2. Kế hoạch sửa video dài

| Bước | Việc | Trạng thái |
|---|---|---|
| 0 | V056: chèn khoảng lặng ~2 s ở mỗi ranh giới chương (ghép lại âm thanh có sẵn, không đọc lại giọng), dời phụ đề và cue theo, render, kiểm tra, đưa lên bàn 3 phần | Agent đang làm |
| 1 | Chủ kênh duyệt V056 → ghi khuôn v3 vào `docs/video-dai-render.md` (quy tắc máy quay, nhịp, dừng chương, ảnh) | Chờ bước 0 |
| 2 | V067 Sốt xuất huyết, V068 Rối loạn mỡ máu, V069 Ung thư phổi: áp khuôn v3. Tắt parallax, giảm nhịp từ 2,9–3,7 s về ~4 s (chủ yếu dùng lại ảnh có sẵn, giữ cảnh lâu hơn), thêm dừng chương, render lại, đưa lên bàn | Chờ bước 1. Ước tính 0–0,4 USD/video nếu cần vẽ lại vài ảnh |
| 3 | V056 bản cuối: bản YouTube 1440p + `.srt`, Release, chọn ngày đăng | Chờ duyệt |
| — | Các video dài đã duyệt và đã hẹn (V022, V023, V025–V028, V024, V037, V038): **không làm lại lúc này**; chờ số liệu giữ chân người xem rồi mới tính | Giữ nguyên |

Bản V067–V069 trên bàn duyệt hiện là bản nhịp nhanh, chưa theo khuôn v3: chủ kênh không cần duyệt ba bản này.

## 3. Tình trạng và buffer (theo `docs/lich-hen-dang-video.md`, nhánh `ops/lich-hen-dang`)

Lịch đăng 2 ngày/video lúc 17:30 (V016 và V018 lúc 19:30).

**Đã duyệt, có lịch:**
- V016 (10/01/2027) đến V055 (30/03/2027).
- Gồm 9 video dài khung ngang: V022 21/01 (ngày còn chờ chủ kênh xác nhận), V023 23/01, V025 25/01, V026 27/01, V027 29/01, V028 31/01, V024 10/02, V037 22/02, V038 24/02.

**Có ô lịch, chưa duyệt bản (khuôn lai v2, đang ở bàn duyệt):**

| Video | Ngày giữ chỗ |
|---|---|
| V045 Bệnh phổi tắc nghẽn mạn tính | 10/03 |
| V048 Da chống nắng | 16/03 |
| V049 Viêm ruột thừa | 18/03 |
| V050 Bệnh thận mạn | 20/03 |
| V054 Ung thư gan | 28/03 |

Nếu chưa duyệt kịp thì ô trống; job chỉ đăng video có "Được chạy thật = CÓ".

**Chưa có lịch (đã dựng):**
- V056 (dài, chờ bản có dừng chương).
- V057–V066: 10 video ngắn, chờ duyệt.
- V067–V069: dài, sẽ làm lại theo khuôn v3.

**Buffer:**
- Từ hôm nay (26/12/2026) đến video cuối đã có lịch (30/03/2027) là **~3 tháng (~94 ngày)** nội dung đã duyệt. Trừ 5 ô chờ duyệt thì vẫn liên tục đến hết tháng 2, rồi thưa dần trong tháng 3.
- Nếu duyệt thêm V056–V069 (14 video) thì thêm ~28 ngày, lịch kéo tới khoảng **cuối tháng 4/2027**.
- Tạm ngưng làm video mới là an toàn: không có ô trống trong ~2 tháng tới.

**Điểm số liệu nên chờ trước khi quyết hướng:**
- Báo cáo kênh sáng thứ Hai hằng tuần (YouTube Analytics + Facebook).
- Mốc so sánh dài/ngắn hợp lý: sau khi V022/V023/V025 lên sóng (21–25/01/2027) khoảng 2 tuần, tức đầu tháng 2/2027.
- Chỉ số cần nhìn:
  - tỉ lệ xem trung bình (%) và người còn xem ở phút 1 và phút 3 của video dài;
  - người còn xem sau 3 s của video ngắn;
  - lượt xem/người theo dõi mới trên mỗi video;
  - so khuôn lai ảnh AI (V043 trở đi, đăng từ 06/03) với 3D cũ.

**Việc tồn khác:**
- Nhánh `feat/video-tu-danh-gia` (công cụ tự đánh giá video) chưa có PR.
- Bàn duyệt đã gỡ video của các thẻ đã duyệt để giải phóng dung lượng; chữ và quyết định duyệt vẫn còn.
