# V001 bản sửa (theo duyệt ngày 25/11/2026)

## Phản hồi của chủ kênh

- Chọn giọng **Ngọc Linh**.
- Phụ đề phải đặt cao hơn. Chữ "HP" ở giây 16 đọc kiểu tiếng Anh nghe không rõ, nên đọc theo phiên âm tiếng Việt.
- Cuối clip có giọng đọc "Follow để hiểu rõ hơn về cơ thể mình nhé".
- Làm cả 5 điểm của bài đánh giá người xem (`plans/reports/danh-gia-nguoi-xem-261125-hp-va-da-day.md`), nhưng **giữ tên V001**, không tạo V002.
- Hình 2D được giữ. Chủ đề nào cần thì làm thêm 3D bằng three.js (V001 không cần).
- Mỗi video một thư mục riêng, tên `V001 - ngày - chủ đề`.

## Thư mục

`video/V001 - 2026-11-25 - hp-va-da-day/` gồm:
- `script.json` (lời đọc), `post.json` (thông tin đăng).
- `canh/*.tsx`: phần hình riêng của video, chuyển từ `video/src/videos/hp-va-da-day/`.
- `out/` (ignore): mp4 và khung hình kiểm tra.

`post.json` thêm trường `"id": "V001"`. Slug `hp-va-da-day` giữ nguyên, dùng làm id Composition và tag Release `video-hp-va-da-day`.

## Phát âm

`script.json` có thêm khối `"phat_am": {"HP": "hát pê", "Follow": "phô lô"}`. Chữ hiển thị trên phụ đề vẫn là "HP" và "Follow". Khi gửi cho TTS thì thay bằng phiên âm, rồi gộp mốc thời gian các âm tiết phiên âm về lại một chữ hiển thị. Dùng "axit" (chính tả tiếng Việt) thay cho "acid" ở cả lời đọc lẫn nhãn.

## Kịch bản mới (mục tiêu khoảng 45 giây; HP là nhân vật phản diện dễ thương)

| Cảnh | Lời đọc (chữ hiển thị) | Nhãn lớn | Hình / nhân vật |
|---|---|---|---|
| s1 | Dạ dày ngâm axit cả ngày. Sao nó không tự tiêu hoá chính mình? | — | Giọng vào ngay giây 0, không có khoảng lặng đầu. Ngay khung đầu đã có chữ lớn và chuyển động mạnh: dạ dày có mặt, toát mồ hôi, ngồi trong bồn axit sủi bọt, kèm dấu hỏi bật ra. |
| s2 | Bí mật là một lớp nhầy, như chiếc áo mưa. Axit chỉ chạm được lớp ngoài. | ÁO MƯA NHẦY | Zoom vào thành dạ dày. Giọt axit bắn vào lớp nhầy rồi bật ra (tiếng ping). |
| s3 | Vi khuẩn rơi vào đây là tan. Trừ một kẻ lì đòn: vi khuẩn HP. | VI KHUẨN HP | Vi khuẩn xám rơi vào rồi tan. HP xuất hiện, có mắt và cười gian, bong bóng thoại "Chào cả nhà!". |
| s4 | Nó xoáy như cái mở nút chai, chui vào lớp nhầy, rồi tự quấn một lớp kiềm quanh mình cho khỏi bỏng. | LỚP KIỀM | HP xoáy chui xuống. Lớp kiềm quanh HP, axit tránh ra. Bong bóng thoại "Axit à? Chuyện nhỏ!". |
| s5 | Ở lì nhiều năm, nó làm niêm mạc viêm âm ỉ, mà thường chẳng đau gì. | VIÊM ÂM Ỉ | HP sinh thêm, tế bào đỏ lên và nhấp nháy. Bong bóng thoại "Ở đây vui ghê~". |
| s6 | Đa số người nhiễm không sao cả. Chỉ một số ít, niêm mạc viêm lâu năm mới biến đổi thành ung thư. | ĐA SỐ KHÔNG SAO | Phần lớn tế bào vẫn ổn, chỉ một tế bào sẫm màu. |
| s7 | Tin vui: diệt HP giúp giảm gần một nửa số ca ung thư dạ dày. Không về không, nhưng giảm rõ. | GIẢM GẦN 1/2 | HP la "Á á á!" rồi biến mất. Biểu đồ cột có dòng "không về 0", chữ nguồn đủ lớn để đọc. |
| s8 | HP còn tự khai nữa: nó ăn urê, ợ ra khí theo hơi thở. Thổi vào một túi nhỏ là bắt được. | TEST HƠI THỞ | HP ăn urê, ợ ra bong bóng CO₂, bong bóng thoại "Ợ… lộ rồi!". Chuyển sang túi thổi "không đau". |
| s9 | Xét nghiệm, điều trị đủ đợt theo bác sĩ, rồi kiểm tra lại. Follow để hiểu rõ hơn về cơ thể mình nhé! | — | 3 thẻ bước, rồi màn kết thương hiệu. |

Caption (`post.json`): "Dạ dày ngâm axit cả ngày mà không tự tiêu hoá chính mình. Vậy vi khuẩn HP sống nổi ở đó bằng cách nào, và vì sao thổi vào một túi nhỏ là bắt được nó? Bài đầy đủ ở phần bình luận."

## Bố cục an toàn cho Reels (khung 1080x1920)

- **Phụ đề:** đặt khoảng y 1150–1300 (60–68% chiều cao). Chừa lề phải ít nhất 160px cho cột nút like, bình luận, chia sẻ.
- **Watermark:** đặt ở y khoảng 170, không sát mép trên.
- **Nhãn lớn:** đặt ở y khoảng 260–380.
- **Hình quan trọng:** nằm trong vùng y 250–1150.
- **Từ y 1450 trở xuống:** chỉ để nền, vì Reels đặt tên page và caption ở đây.
- **Thẻ 3 bước:** đặt cao hơn, tránh cột nút bên phải.
- **Nhãn:** không được còn sót sang cảnh sau (sửa lỗi nhãn TEST HƠI THỞ dính vào cảnh 9).

## Âm thanh

- Có thêm tiếng ping khi axit bật ra, tiếng pop khi bong bóng thoại hiện, tiếng ding khi có tin vui.
- Nhạc nền giữ như cũ.
