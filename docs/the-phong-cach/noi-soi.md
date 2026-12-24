# Thẻ phong cách: Nội soi (đi trong lòng ống)

Camera đi dọc lòng một ống rỗng (mạch máu, ruột, thực quản) như đầu ống nội soi, rồi lùi ra để thấy ống nằm ở đâu trên cơ quan. Dùng khi ý chính là "đi đâu, qua đâu". Định dạng theo thẻ STYLE.md của repo demo `doorlessai/explainer-video`, nội dung viết lại, không chép hình.

**Một câu tóm cảnh:** người xem thấy hồng cầu trôi trong lòng mạch rồi lùi ra thấy mạch chia nhánh trên cơ quan, hé lộ đường máu đi nuôi cơ quan.

## Bảng cảnh (khổ dọc 1080x1920, 30 fps, khoảng 18 s)

| Giây | Camera | Việc xảy ra |
| --- | --- | --- |
| 0 – 5 | Trong lòng ống, lia dọc trục, tầm nhìn thấp, hơi rung nhẹ | Hồng cầu trôi qua hai bên, thành ống có vân và nếp; đèn đầu camera ấm, có sương xa |
| 5 – 8 | Lùi ra khỏi miệng ống, thân ống mờ dần để thấy bên trong | Ống trong suốt dần, hồng cầu vẫn trôi (1 cụm chữ chính: tên ống) |
| 8 – 14 | Quay quanh cơ quan, kéo xa | Mạch chia nhánh bám mặt cơ quan, nhánh càng xa càng nhỏ; nhấn một nhánh bằng đường chỉ |
| 14 – 18 | Đi vào mặt cắt (xem thẻ mặt cắt mô) | Giữ khung cuối 1 s |

## Bảng màu (dùng trong cảnh thử `video/src/giai-phau-thu/`)

| Vai trò | Màu |
| --- | --- |
| Nền sâu, sương xa | `#2A0D16` |
| Thành ống, vùng sáng | `#F3C2B8` `#FFB9A8` |
| Thành ống, vùng tối | `#7A3A3A` `#A8283A` |
| Hồng cầu | `#D44A58` `#F08A8E` |
| Đèn đầu camera (sáng, ấm) | `#FFF3E2` |

## Mốc cần xem lại sau khi render

- 1 – 3 s: hồng cầu không chạm hay xuyên qua camera; không cháy sáng khi sát đèn.
- 5 – 8 s: lúc ống mờ dần không bị mất độ mờ đột ngột và không nhấp nháy.
- 11 – 14 s: camera không xuyên qua cơ quan; mạch không nổi khỏi mặt cơ quan.
- Chạy `npm run check:trong` (trong `video/`): trung vị khung trống không cao hơn mức nền các video 3D đã đăng.

## Phạm vi y khoa

- Gắn nhãn **"Hình minh hoạ"** suốt video; kích thước, tốc độ máu và màu là ước lệ.
- Không nêu liều thuốc, không hứa kết quả điều trị, không đưa số đo cá nhân.
- Hồng cầu, bạch cầu, tiểu cầu chỉ để minh hoạ dòng chảy, không vẽ tế bào bệnh; số liệu (nếu có) ghi nguồn trên hình (ví dụ OpenStax Anatomy & Physiology, chương về máu).
- Giọng điệu theo `docs/video-giong-dieu.md`; cảnh có chữ "ung thư", "di căn" thì không có SFX vui.
