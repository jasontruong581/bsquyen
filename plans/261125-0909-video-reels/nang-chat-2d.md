# Nâng chất hình 2D (áp dụng từ video ngày 05/12)

## Vì sao

Chủ kênh nhận xét V003 "hơi sơ sài" (26/11/2026). So với video mẫu "Bs Y khoa", có 3 điểm thua:

1. **Hình nhỏ:** chủ thể chỉ chiếm khoảng 1/3 khung.
2. **Hình giản lược:** dáng người chỉ là khối màu, cơ quan là hình bầu dục.
3. **Nhiều chỗ chuyển cảnh mờ dần và thẻ chữ chen vào**, thay vì một mô hình với camera chạy liên tục.

## Quy tắc mới

Các quy tắc này sẽ được đưa vào `docs/video-giong-dieu.md` cùng PR của video ngày 05/12.

1. **Cỡ chủ thể:** cơ quan hoặc cảnh chính chiếm 60–70% chiều ngang khung, trong vùng an toàn y 250–1150. Có thể tràn ra ngoài khung khi zoom gần.
2. **Một mô hình, camera liên tục:** cả video dựa trên một mô hình chính, các bộ phận được thêm hoặc tách dần. Camera zoom, pan, xoay. Không mờ dần sang cảnh khác, trừ khi chuyển hẳn sang một mô hình khác (tối đa một lần mỗi video).
3. **Chi tiết giải phẫu:** mỗi cơ quan có ít nhất 3 lớp (viền, mảng chuyển màu, vùng sáng và bóng). Có cấu trúc bên trong khi zoom vào, ví dụ phế quản và phế nang, nếp niêm mạc, thớ cơ. Phần không nói tới thì làm mờ 30–40% (như video mẫu) để nhấn phần đang nói.
4. **Nền có không gian:** gradient nhẹ, hạt bay chậm, viền mờ của cơ thể phía sau. Không để nền trơn một màu.
5. **Thẻ chữ và biểu đồ:** tối đa 2 cái mỗi video. Ưu tiên đặt nhãn ngay trên hình, có đường chỉ tới bộ phận, thay vì một khung riêng che hình.
6. **Chuyển động phụ:** cơ quan luôn có nhịp nhẹ (phổi phập phồng, mạch máu chảy, nhu động). Không có khung nào đứng yên quá 1 giây.
7. **Tự kiểm:** so khung hình với video mẫu (`D:\Project\sample  video downfacebook\Gdata\BsY khoa\`). Nếu một khung bất kỳ có hơn 40% diện tích là nền trống, trừ vùng dành cho giao diện Reels bên dưới, thì phải sửa.

## Phong cách 3D theo video mẫu của chủ kênh

Video mẫu ở `D:\Project\sample  video downfacebook\mau-3d\mau-3d.mp4`, dài 81 giây, chủ đề "lắp ráp lồng ngực". Phân tích ngày 26/11/2026:

- **Hình khối:** 3D hoạt hình dựng từ khối cơ bản, không phải mô hình giải phẫu thật. Xương sườn là ống uốn theo đường cong, cột sống là chồng khúc trụ có đĩa xanh nhạt, xương ức là khối dẹt. Phổi là khối bo mềm màu hồng, tim là khối đỏ.
- **Chất liệu:** màu phẳng kiểu tô bóng hoạt hình (toon). Mọi vật có **viền đen dày** (làm bằng cách vẽ thêm một lớp vỏ lật ngược phía sau). Vật đổ bóng mềm xuống mặt nền, nền gradient xanh dọc khung.
- **Cách kể:** lắp ráp từng bộ phận. Bộ phận bay vào và tự ghép, camera xoay quanh mô hình chậm và liên tục, không cắt cảnh. Nhóm bộ phận được tô màu riêng (ví dụ xanh lá cho "7 cặp sườn thật", cam cho "sườn giả"). Bộ phận đang nói tới thì rõ, phần khác làm trong suốt. Nhãn có đường chỉ tới đúng chỗ.
- **Chữ:** nhãn lớn màu cam hoặc đỏ viền trắng, ví dụ "24 XƯƠNG SƯỜN", "TRỐNG TRẢI!", "CHÚC MỪNG!". Phụ đề trắng viền đen hiện từng cụm ở khoảng 75% chiều cao. Cuối video là màn follow.
- **Cách làm cho V005:** dựng bằng `@remotion/three` và three.js. Khí quản là ống có các vòng sụn. Cây phế quản là ống phân nhánh sinh bằng code. Phổi là khối bo mềm, làm trong suốt khi camera đi vào bên trong. Phế nang là chùm cầu nhỏ. Máy CT là một vòng xuyến. Không cần tải mô hình bên ngoài. Nếu sau này cần mô hình thật thì chủ kênh đã đồng ý dùng cả giấy phép CC BY-SA (ngày 26/11).

## Thử 3D (song song)

- **Chủ đề:** phổi và đường thở.
- **Cách làm:** dùng mô hình giải phẫu miễn phí có giấy phép rõ (ghi nguồn và giấy phép vào thư mục video), dựng bằng `@remotion/three`, rồi so cạnh nhau với bản 2D cùng kịch bản trên trang duyệt.
- **Chờ:** video mẫu 3D của chủ kênh (đang ở Google Drive, cần mở quyền chia sẻ) để xác định phong cách.
