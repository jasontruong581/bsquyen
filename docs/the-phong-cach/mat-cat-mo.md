# Thẻ phong cách: Mặt cắt mô (cắt ngang thành cơ quan)

Cắt ngang thành một cơ quan rỗng (dạ dày, ruột, mạch lớn) để thấy các lớp xếp chồng. Dùng khi ý chính là "thành có mấy lớp, lớp nào làm gì". Định dạng theo thẻ STYLE.md của repo demo `doorlessai/explainer-video`, nội dung viết lại, không chép hình.

**Một câu tóm cảnh:** người xem thấy một lát cắt qua thành dạ dày, các lớp lộ ra lần lượt từ trong ra ngoài, hé lộ thành dạ dày gồm nhiều lớp chứ không phải một lớp.

## Bảng cảnh (khổ dọc 1080x1920, 30 fps)

| Giây | Camera | Việc xảy ra |
| --- | --- | --- |
| 0 – 3 | Ba phần tư, nhìn cả cơ quan nguyên vẹn | Mặt ngoài sáng, mạch bám trên mặt |
| 3 – 6 | Tiến tới mép cắt, xoay chậm | Mặt cắt hiện dần; 1 cụm chữ chính: tên lớp đầu tiên |
| 6 – 11 | Đứng gần mặt cắt, lia dọc theo các lớp | Mỗi 3,5 – 5 s nhấn một lớp: niêm mạc, dưới niêm mạc, cơ, thanh mạc; lớp không nói tới mờ 30 – 40% |
| 11 – 14 | Nhìn thẳng mặt cắt, giữ | Giữ 1 s cho mắt đọc đủ các lớp trước khi chuyển |

## Bảng màu (dùng trong cảnh thử `video/src/giai-phau-thu/`)

| Vai trò | Màu |
| --- | --- |
| Mặt ngoài cơ quan | `#E58A90` `#F4DEC8` |
| Lớp trong (niêm mạc, có nếp) | `#C0505A` `#EE9AA0` |
| Lớp giữa | `#CF7F7C` `#F0BDA8` |
| Mạch trong thành | `#D8606E` `#E0606A` |
| Nền | `#2A0D16` |

Viền cắt giữ một vệt sáng ấm mảnh để tách lớp; mỗi lớp khác nhau về màu hoặc độ nhám (ít nhất 3 lớp có thể phân biệt khi tắt màu).

## Mốc cần xem lại sau khi render

- Mép giữa hai lớp không có răng cưa hay chớp (z-fighting) khi camera xoay.
- Nếp niêm mạc đủ sáng; không có mảng đen lớn trên mặt cắt.
- Khung cuối hiện đủ các lớp, nhãn nằm ngoài vùng giao diện Reels (y từ 1450 trở xuống chỉ là nền).

## Phạm vi y khoa

- Gắn nhãn **"Hình minh hoạ"**; độ dày từng lớp và số lớp vẽ theo sơ đồ giải phẫu cơ bản, không là tỉ lệ thật.
- Không nêu liều thuốc, không hứa kết quả điều trị, không so sánh "trước/sau điều trị" trên mô.
- Không vẽ tổn thương hay khối u trong thẻ này; nếu bài nói về bệnh nặng, tách sang cảnh trầm và theo quy tắc 2 giây quanh chữ "ung thư".
- Nguồn tham chiếu cho giải phẫu: giáo trình giải phẫu tiêu hoá (ví dụ NCBI Bookshelf, StatPearls "Anatomy, Abdomen and Pelvis: Stomach"); ghi nguồn khi có số liệu.
