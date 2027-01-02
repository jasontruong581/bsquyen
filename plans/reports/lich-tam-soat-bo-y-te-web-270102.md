# Lịch tầm soát vú và cổ tử cung trên website theo Bộ Y tế (02/01/2027)

Nhánh `feat/lich-tam-soat-bo-y-te`, commit `5c46185`, đã push. Chưa tạo PR, chưa merge. **Bác sĩ cần duyệt trước khi lên web.**
Worktree: `D:\Project\bsquyen\.worktrees\lich-tam-soat-byt`.

## Nguồn

- **VU** = [QĐ 3898/QĐ-BYT, 18/12/2025](https://cdn.thuvienphapluat.vn/uploads/DanLuat-BanAn/2025/2/685061.pdf): mục II.3 (nhóm nguy cơ), III.2–III.5 (chỉ định khám, chụp, MRI), IV (lịch), Sơ đồ 1.
- **CTC** = [QĐ 3792/QĐ-BYT, 17/12/2024](https://bongsonhospital.com.vn/wp-content/uploads/2025/01/9-HD-DPKS-UTCTC-kem-QD3792.pdf): Phần 3, mục 2 (đối tượng và tần suất).

Cả hai là bản đăng lại. Nội dung đối chiếu trên PDF đã tải sẵn (chuyển sang chữ); địa chỉ lấy từ báo cáo nguồn trước, phiên này tôi không tải lại.

## Công cụ `/cong-cu/tam-soat/` (bảng và code sửa cùng lúc)

| Mã | Câu cũ | Câu mới | Nguồn |
|---|---|---|---|
| V1 (40–74 → **40–70**) | Nên trao đổi với bác sĩ về chụp nhũ ảnh định kỳ. Các hướng dẫn quốc tế lấy mốc 40 tuổi (USPSTF 2024: mỗi 2 năm từ 40 đến 74 tuổi). | Nên trao đổi với bác sĩ về tầm soát vú định kỳ. Theo Bộ Y tế, từ 40 đến 70 tuổi: mỗi năm một lần khám vú và chụp nhũ ảnh (X-quang vú); mô vú đặc thì siêu âm thêm. | VU |
| V2 (18–39 → **18–24**) | chữ giữ nguyên | chữ giữ nguyên | bài cũ |
| **V6 mới** (25–39) | (dùng V2) | Chưa cần chụp nhũ ảnh định kỳ. Theo Bộ Y tế, từ 25 đến 39 tuổi nên tự khám vú hằng tháng và được bác sĩ khám vú 1–3 năm một lần. Thấy bất thường thì đi khám ngay. | VU |
| V3 (18–39, nguy cơ cao) | Bạn thuộc nhóm nên tầm soát sớm hơn và kỹ hơn. Hãy mang thông tin… | Bạn thuộc nhóm nên tầm soát sớm hơn và kỹ hơn. Theo Bộ Y tế, phụ nữ nguy cơ cao tầm soát từ 25 tuổi, mỗi năm một lần; tuổi bắt đầu chụp nhũ ảnh và MRI tùy yếu tố nguy cơ. Hãy mang thông tin… | VU |
| V5 (40–**70**, nguy cơ cao) | Bạn thuộc nhóm nguy cơ cao hơn, nên được theo dõi kỹ hơn người bình thường; bác sĩ có thể đề nghị chụp thêm MRI tuyến vú xen kẽ với nhũ ảnh. Hãy mang… | Bạn thuộc nhóm nguy cơ cao hơn. Theo Bộ Y tế, nhóm này nên khám vú và chụp nhũ ảnh mỗi năm; bác sĩ có thể đề nghị chụp thêm MRI tuyến vú. Hãy mang… | VU |
| V4 (từ 75 → **từ 71**) | Sau 74 tuổi, bạn vẫn nên tầm soát vú khoảng 2–3 năm một lần; bác sĩ sẽ giúp chọn cách phù hợp. Nếu thấy thay đổi lạ… | Trên 70 tuổi, Bộ Y tế khuyên ngừng tầm soát vú khi tuổi thọ kỳ vọng dưới 10 năm, hoặc sức khỏe không cho phép điều trị ung thư vú; bác sĩ sẽ cùng bạn quyết định. Nếu thấy thay đổi lạ… | VU |
| C1 | Nên trao đổi với bác sĩ về tầm soát ung thư cổ tử cung và lặp lại đều đặn theo lịch. Tùy phương pháp, các hướng dẫn bắt đầu từ 21 tuổi (Pap) hoặc 30 tuổi (xét nghiệm HPV). | Nếu đã quan hệ tình dục, nên trao đổi với bác sĩ về tầm soát ung thư cổ tử cung. Theo Bộ Y tế: Pap hoặc VIA 3 năm một lần từ 21 tuổi, hoặc xét nghiệm HPV 5 năm một lần từ 25 tuổi. | CTC |
| C2 (25–65 → **21–65**) | Người suy giảm miễn dịch nên tầm soát sớm hơn và dày hơn (WHO: từ 25 tuổi, mỗi 3–5 năm). Hãy trao đổi… | Người suy giảm miễn dịch nên tầm soát dày hơn. Với người nhiễm HIV, Bộ Y tế khuyến cáo từ 21 tuổi (ưu tiên 25–49 tuổi), xét nghiệm HPV 3–5 năm một lần. Hãy trao đổi… | CTC |
| C4 (từ 66) | Sau 65 tuổi, bạn vẫn nên tầm soát cổ tử cung khoảng 2–3 năm một lần; bác sĩ sẽ giúp chọn cách phù hợp… | Sau 65 tuổi, theo Bộ Y tế, có thể ngừng tầm soát cổ tử cung nếu 2 lần liên tiếp đúng lịch trước đó đều âm tính; nếu chưa đủ, hãy hỏi bác sĩ… | CTC |

Bảng trong `docs/quy-tac-cong-cu-tam-soat.md` có thêm ghi chú "Chờ bác sĩ duyệt (02/01/2027)". Test đã cập nhật mốc tuổi.

## Bài viết (cả ba thêm `updated: 2027-01-02`)

| Bài, chỗ | Cũ | Mới | Nguồn |
|---|---|---|---|
| Vú, `description` | theo các hướng dẫn quốc tế hiện hành | theo hướng dẫn của Bộ Y tế | VU |
| Vú, "Ai nên tầm soát" | USPSTF: 2 năm/lần, 40–74; ACS: 40–44 tùy chọn, 45–54 hằng năm, từ 55 mỗi 1–2 năm | 25–39: tự khám hằng tháng, bác sĩ khám 1–3 năm/lần; 40–70: khám và nhũ ảnh mỗi năm, vú đặc thêm siêu âm; trên 70: ngừng khi tuổi thọ kỳ vọng dưới 10 năm hoặc không điều trị được | VU |
| Vú, xạ trị | khi còn nhỏ hoặc vị thành niên | trong độ tuổi 10–30 | VU |
| Vú, nguy cơ cao | không có con số | từ 25 tuổi, mỗi năm; gia đình/di truyền: nhũ ảnh sớm hơn 10 năm so với người trẻ nhất mắc bệnh, không trước 30, chậm nhất 40; xạ trị: sau 8 năm, không trước 25 | VU |
| Vú, MRI | có thể chỉ định MRI xen kẽ với nhũ ảnh | BRCA1/2 hoặc xạ trị ngực: nên chụp MRI mỗi năm, kết hợp nhũ ảnh | VU |
| Cổ tử cung, "Ai nên tầm soát" | WHO: HPV từ 30, 5–10 năm; USPSTF: Pap từ 21, 30–65 ba lựa chọn | 21–65 đã quan hệ tình dục, ưu tiên 30–49; Pap/VIA 3 năm từ 21; HPV 5 năm từ 25; sau 65 ngừng nếu 2 lần liên tiếp âm tính | CTC |
| Cổ tử cung, HIV | WHO: từ 25 tuổi, 3–5 năm | từ 21, ưu tiên 25–49, HPV 3–5 năm; sau 50 ngừng nếu 2 lần âm tính | CTC |
| Tự khám vú (hai chỗ) | từ khoảng 40 tuổi, nhũ ảnh định kỳ | 25–39 bác sĩ khám 1–3 năm/lần; 40–70 khám và nhũ ảnh mỗi năm | VU |
| Chú thích hình tóm tắt (vú, cổ tử cung) | không nói nguồn | ghi hình theo hướng dẫn của Hoa Kỳ, lịch Bộ Y tế ở phần trên | |

Thêm quyết định của Bộ Y tế vào `sources` của cả ba bài. Đã rà các bài còn lại và `index.html`: không thấy chỗ nào khác nêu lịch hai bệnh này.

## Merge có đăng lại Facebook không

Không. `dang-facebook.yml` chạy khi `kien-thuc/*.md` đổi, nhưng `scripts/dang-facebook.mjs` chỉ lấy tệp **thêm mới** (`git diff --diff-filter=A HEAD^ HEAD`). Ba bài là tệp sửa, job sẽ ghi "không có bài mới" và dừng. Nhánh không đụng `video/*/post.json`. PR sẽ có comment "Tóm tắt duyệt bài" tự động.

## Kiểm tra

- `npm test`: 122/122 đạt. `npm run build`: xong.
- Đọc chữ của ba trang trong `_site/`: lịch mới và ngày "Cập nhật 02/01/2027" hiện đúng. Chưa xem bằng trình duyệt, chưa bấm thử công cụ; gọi trực tiếp hàm quy tắc cho nữ 24, 30, 55, 70, 71 tuổi ra đúng mã.

## Còn phải quyết

1. **Đảo câu bác sĩ đã duyệt (PR #37):** V4 và C4 từng khuyên tầm soát tiếp 2–3 năm/lần. Văn bản Bộ Y tế nói khác nên đã thay. Bác sĩ cần xác nhận.
2. **Ảnh còn số cũ (chưa sửa):**
   - `assets/kien-thuc/tam-soat-ung-thu-vu-2.svg`: "40–74 tuổi, mỗi 1–2 năm", "theo USPSTF 2024 và ACS". Lệch rõ với chữ trong bài. `alt` cũng mô tả số cũ.
   - `assets/kien-thuc/tam-soat-ung-thu-co-tu-cung-2.svg`: "HPV mỗi 5 năm từ 30 tuổi", "phối hợp từ 30 tuổi". `alt` cũng vậy.
   - `assets/kien-thuc/tam-soat-ung-thu-vu-og.png`: không có số, nhưng ghi "theo hướng dẫn quốc tế".
   - Đề nghị vẽ lại hai SVG và ảnh OG trong cùng PR trước khi merge.
3. **`facebook` giữ nguyên theo yêu cầu:** bài cổ tử cung vẫn ghi "WHO khuyến cáo... từ 30 tuổi... 5–10 năm", bài vú ghi "các hướng dẫn quốc tế lấy mốc khoảng 40 tuổi". Bài đã đăng trên Facebook cũng vậy.
4. **Điều kiện nguy cơ cao của công cụ** gồm cả người thân ung thư buồng trứng. Văn bản Bộ Y tế chỉ liệt kê người thân bậc 1 mắc ung thư vú, gen, tiền sử bản thân, tổn thương tại chỗ, xạ trị. Tôi giữ nguyên điều kiện, nên câu "Theo Bộ Y tế" ở V3/V5 rộng hơn văn bản ở điểm này.
5. **Văn bản Bộ Y tế tự ghi hai mốc:** nguy cơ cao "sàng lọc từ 25 tuổi", còn nhũ ảnh cho nhóm gia đình "không trước 30". Bài viết ghi cả hai.
6. **Video:** V066 và V028 có thể đang đọc lịch khác website. Ngoài phạm vi, tôi không đụng.

## Cập nhật sau đó (cùng nhánh)

Phần này thay cho các mục 2 và 4 ở "Còn phải quyết".

- Hai hình tóm tắt trong bài đã đổi sang số Bộ Y tế, giữ bố cục cũ; `alt` và chú thích đã sửa. Hình cổ tử cung giữ "phối hợp: mỗi 5 năm từ 30 tuổi", đúng Phụ lục 6A của QĐ 3792. Bài viết thêm một dòng tương ứng.
- Ảnh OG ung thư vú đã tạo lại: "theo hướng dẫn Bộ Y tế".
- Công cụ V3, V5 và bài vú: phần người thân ung thư buồng trứng ghi theo [USPSTF 2019 về BRCA](https://uspstf.ahrq.gov/uspstf/recommendation/brca-related-cancer-risk-assessment-genetic-counseling-and-genetic-testing) (đã mở): nên **đánh giá nguy cơ gen**, không nêu tuổi tầm soát. Hai nguồn Mỹ dùng trước đó không hỗ trợ: trang ACS không nhắc ung thư buồng trứng. Câu mở đầu V3 đổi thành "cần được đánh giá kỹ hơn, có thể phải tầm soát sớm hơn". Nguyên văn câu mới nằm ở `docs/quy-tac-cong-cu-tam-soat.md`.
- Đã chụp hai trang đã build ở rộng 1280 và 390: chữ trong hình không tràn, trang không cuộn ngang. Dòng chú thích nguồn trong hình rất nhỏ trên điện thoại (kiểu chữ cũ).
- `npm test` 122/122, build xong.

## Bác sĩ cần xác nhận

1. **Từ 40 đến 70 tuổi:** khám vú và chụp X-quang vú **mỗi năm**. Trước đây web ghi 1–2 năm một lần. Đồng ý?
2. **Từ 25 đến 39 tuổi:** tự khám hằng tháng, bác sĩ khám vú 1–3 năm một lần. Đây là mục mới. Đồng ý?
3. **Trên 70 tuổi:** trước đây bác sĩ dặn vẫn tầm soát vú 2–3 năm một lần. Nay web ghi theo Bộ Y tế: ngừng nếu ước tính sống thêm dưới 10 năm hoặc không đủ sức điều trị. Đổi như vậy được không?
4. **Trên 65 tuổi (cổ tử cung):** trước đây bác sĩ dặn vẫn tầm soát 2–3 năm một lần. Nay web ghi: có thể ngừng nếu 2 lần gần nhất đúng hẹn đều bình thường. Đổi như vậy được không?
5. **Cổ tử cung:** chỉ nói cho người đã quan hệ tình dục. Pap hoặc VIA 3 năm một lần từ 21; HPV 5 năm một lần từ 25; làm cả hai 5 năm một lần từ 30. Đồng ý?
6. **Người nhiễm HIV:** bắt đầu tầm soát cổ tử cung từ 21 tuổi (trước ghi 25). Đồng ý?
7. **Gia đình có người ung thư buồng trứng:** Bộ Y tế không nhắc đến. Web ghi theo khuyến cáo của Mỹ: nên được đánh giá nguy cơ di truyền. Đồng ý?
8. **Bài đăng Facebook cũ** vẫn ghi số của Tổ chức Y tế Thế giới (HPV từ 30 tuổi, 5–10 năm). Có cần sửa bài đã đăng không?
