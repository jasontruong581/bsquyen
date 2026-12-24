# Thẻ phong cách: Tế bào vi mô (thu nhỏ tỉ lệ)

Phóng từ cơ quan xuống mức tế bào, tế bào được phóng to để dễ thấy. Dùng khi ý chính là "ở mức rất nhỏ, chuyện xảy ra thế nào". Định dạng theo thẻ STYLE.md của repo demo `doorlessai/explainer-video`, nội dung viết lại, không chép hình.

**Một câu tóm cảnh:** người xem thấy camera lao từ cơ quan xuống một mạch li ti nơi các hồng cầu xếp hàng đi qua, hé lộ máu đi từng tế bào một qua mạch nhỏ.

## Bảng cảnh (khổ dọc 1080x1920, 30 fps)

| Giây | Camera | Việc xảy ra |
| --- | --- | --- |
| 0 – 3 | Toàn cơ quan, nền sâu | Một nhánh mạch nhỏ được ánh sáng nhấn |
| 3 – 7 | Lao vào nhánh, đổi tỉ lệ một lần | Ống thu hẹp dần; hồng cầu từ trôi tự do sang xếp hàng 1 – 2 tế bào |
| 7 – 12 | Đi song song dòng chảy, tầm thấp | Hồng cầu lõm hai mặt xoay nhẹ; 1 cụm chữ chính, ví dụ "Hồng cầu" |
| 12 – 16 | Lùi ra một chút, giữ | Thu về thấy cơ quan; giữ 1 s |

Chỉ đổi tỉ lệ một lần mỗi video; không cắt cứng, dùng chuyển động liên tục.

## Bảng màu

| Vai trò | Màu |
| --- | --- |
| Nền sâu | `#2A0D16` |
| Hồng cầu | `#D44A58` `#F08A8E` |
| Thành mạch li ti | `#CF7F7C` `#A8283A` |
| Hạt trôi (huyết tương, rất nhỏ) | `#F4DEC8` |
| Đèn đầu camera | `#FFF3E2` |

Hồng cầu có lõm ở giữa và gờ dày ở rìa; ánh sáng từ trên trái đủ hẹp để thấy chỗ lõm.

## Mốc cần xem lại sau khi render

- Hồng cầu nhỏ nhất vẫn đọc được là hình đĩa lõm, không thành chấm đỏ.
- Hồng cầu không đi xuyên thành ống, không đè nhau, không cháy sáng khi sát camera.
- Hạt trôi không to như quả bóng trắng (điểm yếu của cảnh thử hiện tại).
- `npm run check:trong`: khung không vượt 40% nền trống ở các mốc đổi tỉ lệ.

## Phạm vi y khoa

- Gắn nhãn **"Hình minh hoạ"** và nói rõ "tế bào được phóng to": kích thước, mật độ và tốc độ chỉ ước lệ.
- Không vẽ tế bào bất thường hay tế bào ung thư trong thẻ này; nếu cần, theo quy tắc nhân vật và âm thanh của `docs/video-giong-dieu.md`.
- Không nêu liều thuốc, không hứa kết quả điều trị. Số liệu (ví dụ thành phần máu) lấy từ nguồn uy tín như OpenStax Anatomy & Physiology và ghi nguồn trên hình.
