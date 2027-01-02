# V028 "Ung thư vú" (khổ ngang): nguồn số liệu, ảnh và âm thanh

khung: ngang

Ngày truy cập tất cả nguồn: **18/12/2026**, trừ khi ghi khác. Khuôn theo `NGUON.md` của V025–V027: mỗi câu hoặc số liệu trong lời đọc có một dòng, kèm nguồn và câu trích nguyên văn (tiếng Anh, đúng chữ trong dấu ngoặc kép). Mã cảnh ở cột đầu trỏ tới `script.json`.

## Quy ước và giới hạn khi kiểm nguồn (đọc trước)

- **Trích nguyên văn** = chuỗi trong dấu ngoặc kép lấy từ trang đã mở thật. **"Suy ra"** = kết luận hoặc lời dẫn của kịch bản. **"Theo bài Kiến thức"** = câu dựa vào bài đã duyệt của site (BAI-1, BAI-2 ở bảng dưới), cần bác sĩ xác nhận lại trong video.
- **Không mở được / không dùng:**
  - Trang NHS "Breast cancer in women – symptoms": HTTP 404. Danh sách dấu hiệu lấy từ WHO, CDC và hai bài Kiến thức.
  - PubMed: bị chặn kiểm tra bot. Các bài lịch sử đọc tóm tắt qua Europe PMC (REST API).
  - Tỷ lệ BRCA trong ung thư vú: trang NCI chỉ có con số gộp cho **cả ung thư vú và buồng trứng** ("no more than 5% to 10% of breast and ovarian cancer cases overall"), nên lời đọc **không nêu phần trăm**.
  - Mốc tuổi có kinh "trước 12" và mãn kinh "sau 55": CDC chỉ ghi "early" và "at an older age", nên lời đọc chỉ nói "sớm", "muộn".
- **Cố ý không đưa vào lời đọc:**
  - Số ca và tử vong toàn cầu của WHO (2,4 triệu ca, 694 000 tử vong năm 2024): video ưu tiên số liệu Việt Nam.
  - Số tử vong ở Việt Nam (10 609 năm 2024, GLOBO-VN): để lời kết nhẹ nhàng, chỉ nhắc ý "phát hiện sớm giảm tử vong" của WHO. Bác sĩ có thể yêu cầu thêm.
  - Mốc tầm soát của ACS (40–44 tuỳ chọn, 45–54 mỗi năm, 55+ mỗi 1–2 năm): bài Kiến thức BAI-1 đã nêu đủ; video chỉ nêu USPSTF để gọn.
  - Câu "Halsted… không cải thiện sống còn" (ESS23): đúng theo nguồn nhưng dễ bị nghe thành "phẫu thuật vô ích". Lời đọc chỉ nói cuộc mổ được dùng gần một thế kỷ.
  - Liệu pháp nội tiết, hoá trị, thuốc nhắm trúng đích: ngoài phạm vi video (tập trung phát hiện sớm).
- **Trùng chủ đề:** reels V009 "Tự khám vú" đã có. Chương 5 của video này nói lại các bước tự khám ở khổ ngang, gọn hơn; không thay thế reels đó.

## Danh sách nguồn chính

| Viết tắt | Nguồn | URL | Cập nhật / năm |
|---|---|---|---|
| WHO-BC | WHO, Breast cancer (fact sheet) | https://www.who.int/news-room/fact-sheets/detail/breast-cancer | 03/07/2026 |
| NCI-WHAT | National Cancer Institute, What Is Breast Cancer? | https://www.cancer.gov/types/breast/what-is-breast-cancer | 02/12/2025 |
| NCI-TYPES | National Cancer Institute, Types of Breast Cancer | https://www.cancer.gov/types/breast/breast-cancer-types | 02/12/2025 |
| NCI-TREAT | National Cancer Institute, Breast Cancer Treatment (PDQ), Patient Version | https://www.cancer.gov/types/breast/patient/breast-treatment-pdq | không thấy ngày trên trang |
| NCI-MALE | National Cancer Institute, Male Breast Cancer Treatment (PDQ), Patient Version | https://www.cancer.gov/types/breast/patient/male-breast-treatment-pdq | 13/10/2026 |
| NCI-SCR | National Cancer Institute, Breast Cancer Screening (PDQ), Patient Version | https://www.cancer.gov/types/breast/patient/breast-screening-pdq | 02/12/2025 |
| NCI-PREV | National Cancer Institute, Breast Cancer Prevention (PDQ), Patient Version | https://www.cancer.gov/types/breast/patient/breast-prevention-pdq | 02/12/2025 |
| NCI-BEN | National Cancer Institute, Benign and Precancerous Breast Lumps and Conditions | https://www.cancer.gov/types/breast/causes-risk-factors/benign-breast-lumps | 02/12/2025 |
| CDC-SYM | CDC, Symptoms of Breast Cancer | https://www.cdc.gov/breast-cancer/symptoms/index.html | rà soát 22/09/2026 |
| CDC-RF | CDC, Breast Cancer Risk Factors | https://www.cdc.gov/breast-cancer/risk-factors/index.html | rà soát 22/09/2026 |
| NHS-MEN | NHS, Breast cancer in men | https://www.nhs.uk/conditions/breast-cancer-in-men/ | rà soát 24/03/2024 |
| BYT25 | Bộ Y tế, "Hướng dẫn sàng lọc phát hiện sớm ung thư vú", Quyết định 3898/QĐ-BYT ngày 18/12/2025 (PDF, đối chiếu 02/01/2027) | văn bản Bộ Y tế | 2025 |
| USPSTF24 | U.S. Preventive Services Task Force, Breast Cancer: Screening (Final Recommendation Statement) | https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/breast-cancer-screening | 30/04/2024 |
| GREB21 | Grebić D và cs. Surgical treatment for breast cancer and axillary metastases: historical perspective. Acta Med Hist Adriat 2021;19(1):125-136 (PMID 35212210), tóm tắt qua Europe PMC | https://europepmc.org/article/MED/35212210 | 2021 |
| ESS23 | Esserman LJ và cs. When Less Can Be More… AMAROS Trial. J Clin Oncol 2023;41(12):2144-2150 (PMID 36848617), tóm tắt qua Europe PMC | https://europepmc.org/article/MED/36848617 | 2023 |
| LIU26 | Liu YH và cs. More than 130 years of breast cancer surgery and clinical practice in China. Zhonghua Wai Ke Za Zhi 2026;64(1):16-20 (PMID 41292387), tóm tắt tiếng Anh qua Europe PMC | https://europepmc.org/article/MED/41292387 | 2026 |
| CHEN17 | Chen TH và cs. Clarifying the debate on population-based screening for breast cancer with mammography. Medicine (Baltimore) 2017;96(3):e5684 (PMID 28099330), tóm tắt qua Europe PMC | https://europepmc.org/article/MED/28099330 | 2017 |
| SHEN05 | Shen Y và cs. Role of detection method in predicting breast cancer survival: analysis of randomized screening trials. J Natl Cancer Inst 2005;97(16):1195-1203 (PMID 16106024), tóm tắt qua Europe PMC | https://europepmc.org/article/MED/16106024 | 2005 |
| FISH02 | Fisher B và cs. Twenty-year follow-up of a randomized trial comparing total mastectomy, lumpectomy, and lumpectomy plus irradiation for the treatment of invasive breast cancer. N Engl J Med 2002;347(16):1233-1241 (PMID 12393820), tóm tắt qua Europe PMC | https://europepmc.org/article/MED/12393820 | 2002 |
| GLOBO-VN | IARC, GLOBOCAN 2024, Viet Nam fact sheet (PDF) | https://gco.iarc.who.int/media/globocan/factsheets/populations/704-viet-nam-fact-sheet.pdf | tài liệu ghi "GLOBOCAN 2024 - September, 2026" |
| BAI-1 | Bài Kiến thức: Tầm soát ung thư vú: Tự khám, siêu âm hay nhũ ảnh? | /kien-thuc/tam-soat-ung-thu-vu/ | 01/08/2026 |
| BAI-2 | Bài Kiến thức: Sờ thấy khối ở vú: Tự khám đúng cách và nên làm gì tiếp theo? | /kien-thuc/tu-kham-vu-dung-cach/ | 06/10/2026 |

## Chương 0 "Mở đầu"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c0-1 | Tình cờ sờ thấy chỗ cộm khi tắm; "có phải ung thư không?" | BAI-2 | Theo bài Kiến thức: "bàn tay tình cờ chạm vào một chỗ cộm cộm ở vú" ; "'Có phải ung thư không?' là câu hỏi đầu tiên hiện ra". Lời dẫn. |
| c0-2 | Phổ biến nhất ở phụ nữ Việt Nam; năm 2024 hơn 25.700 ca mới | GLOBO-VN | Bảng cả hai giới: Breast xếp hạng 1, số ca mới 25 711 (14,5%); ở nữ xếp hạng 1 (28,1%). Đọc từ bản PDF đã lưu khi làm V026. "Hơn 25.700" làm tròn xuống. |
| c0-3 | Phần lớn khối sờ thấy là lành tính; phát hiện sớm có nhiều lựa chọn điều trị hơn | WHO-BC, BAI-1 | "Most breast lumps are not cancer." ; theo bài Kiến thức: "Phát hiện sớm mở rộng lựa chọn điều trị". |
| c0-4 | Lời dẫn nội dung video | Không cần nguồn | |

## Chương 1 "Ung thư vú là gì"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c1-1 | Thuỳ, tiểu thuỳ tạo sữa, ống dẫn sữa đến núm vú; mô mỡ tạo hình dáng | NCI-WHAT | "The female breast contains lobes, lobules, and ducts that produce and transport milk to the nipple." ; "Lobules are tiny glands that make milk." ; "Fatty tissue gives the breast its shape" |
| c1-2 | Hệ bạch huyết, hạch bạch huyết lọc dịch; nhiều hạch ở hố nách | NCI-WHAT | "The lymphatic system, including lymph nodes, filter lymph". Ý "nhiều hạch ở hố nách": trang chỉ có trong chú thích hình (không phải thân bài). **Cần bác sĩ xác nhận** (kiến thức giải phẫu cơ bản). |
| c1-3 | Tế bào phát triển không kiểm soát, tạo khối u | NCI-WHAT | "cells in the breast grow without control, creating a mass called a tumor" |
| c1-4 | Loại thường gặp nhất bắt đầu từ tế bào lót ống dẫn sữa; loại tiểu thuỳ ít gặp hơn | NCI-TYPES | Về ung thư biểu mô ống tuyến xâm lấn: "It is the most common breast cancer diagnosis." ; về ung thư tiểu thuỳ xâm lấn: "It grows more slowly and is less common than invasive ductal carcinoma." |
| c1-5 | Khoảng 99% ở phụ nữ, nam giới khoảng 0,5 đến 1%; nam giới có mô vú nên cũng có thể mắc, dù hiếm | WHO-BC, NCI-MALE, NHS-MEN | "Approximately 99% of breast cancers occur in women and 0.5–1% of breast cancers occur in men." ; "men can get breast cancer because they also have breast tissue where cancer can start." ; "Anyone can get breast cancer. It's rare in men." |

## Chương 2 "Lịch sử"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c2-1 | Năm 1894, Halsted công bố đoạn nhũ tận gốc: cắt vú, hạch nách, hai lớp cơ ngực | LIU26, GREB21 | "Halsted reported radical mastectomy to treat breast cancer in 1894." ; "Halsted in 1894, involving the resection of the breast, regional lymph nodes, pectoralis major and minor." |
| c2-2 | Dùng gần một thế kỷ; quan niệm "cắt càng rộng càng an toàn" | ESS23, LIU26 | "The Halsted radical mastectomy, first popularized in 1894, was performed for almost a century" ; LIU26 mô tả xu hướng chuyển từ "maximal resection" sang "minimal effective treatment". Câu "người ta tin rằng…" là **suy ra** từ hai ý này. |
| c2-3 | Năm 1963 ở New York, thử nghiệm Health Insurance Plan, khoảng 62.000 phụ nữ, có và không có tầm soát; đầu tiên trong loạt thử nghiệm ngẫu nhiên về nhũ ảnh | CHEN17, SHEN05 | "the Health Insurance Plan trial in 1963 to the UK age trial in 1991" ; "The HIP trial randomly assigned approximately 62,000 women to screening and control groups." ; "Health Insurance Plan (HIP) of New York". Ý "đầu tiên trong loạt" **suy ra** từ CHEN17 (loạt thử nghiệm được liệt kê bắt đầu từ HIP 1963). |
| c2-4 | Năm 1976, thử nghiệm so sánh cắt toàn bộ vú với cắt bỏ khối u, có hoặc không kèm xạ trị | FISH02 | "In 1976, we initiated a randomized trial to determine whether lumpectomy with or without radiation therapy was as effective as total mastectomy" |
| c2-5 | Sau 20 năm theo dõi 1.851 phụ nữ (1851), ba nhóm không khác biệt có ý nghĩa về sống còn; cắt khối u kèm xạ trị vẫn phù hợp khi bờ diện cắt sạch | FISH02 | Tiêu đề "Twenty-year follow-up" ; "A total of 1851 women" ; "No significant differences were observed among the three groups of women with respect to disease-free survival, distant-disease-free survival, or overall survival." ; "Lumpectomy followed by breast irradiation continues to be appropriate therapy … provided that the margins of resected specimens are free of tumor" |
| c2-6 | Ngày nay hai loại phẫu thuật chính; giai đoạn bệnh là yếu tố quan trọng khi chọn điều trị | NCI-TREAT | "lumpectomy and mastectomy, the two main types of surgery used" ; "The stage of breast cancer is an important factor in determining which type of treatment may work best for you." |
| c2-7 | Nước thu nhập cao: tử vong giảm 40% từ những năm 1980 đến 2020; năm 2021 WHO đặt mục tiêu giảm 2,5% mỗi năm | WHO-BC | "Age-standardized breast cancer mortality in high-income countries dropped by 40% between the 1980s and 2020." ; sáng kiến Global Breast Cancer Initiative lập năm 2021: "reducing global breast cancer mortality by 2.5% per year" |

## Chương 3 "Ai có nguy cơ cao hơn"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c3-1 | Tuổi là yếu tố mạnh nhất; phần lớn ca được phát hiện ở phụ nữ từ 50 tuổi | BAI-1, CDC-RF | Theo bài Kiến thức: "Nguy cơ ung thư vú tăng dần theo tuổi — đây là yếu tố mạnh nhất" ; "Most breast cancers are found in women who are 50 years old or older." |
| c3-2 | Có kinh sớm, mãn kinh muộn, không sinh con / sinh con đầu muộn, không cho con bú, nội tiết thay thế kéo dài | BAI-1, CDC-RF | Theo bài Kiến thức: "có kinh sớm, mãn kinh muộn, không sinh con hoặc sinh con đầu muộn, không cho con bú, dùng liệu pháp nội tiết thay thế kéo dài sau mãn kinh" ; CDC-RF liệt kê "Reproductive history", "Taking hormones." |
| c3-3 | Mẹ, chị em gái, con gái từng mắc; đột biến BRCA1 hoặc BRCA2; cần tư vấn di truyền | BAI-1, CDC-RF, WHO-BC | Theo bài Kiến thức: "có mẹ, chị em gái hoặc con gái từng mắc ung thư vú" ; "nhóm này cần tư vấn di truyền và kế hoạch theo dõi riêng" ; WHO-BC nêu đột biến nguy cơ cao "BRCA1, BRCA2 and PALB-2". |
| c3-4 | Khoảng 80% ca ở phụ nữ không có yếu tố nguy cơ đặc biệt ngoài giới và tuổi | WHO-BC | "Approximately 80% of breast cancers occur in women with no specific risk factors other than sex and age." |
| c3-5 | Trong nhà chưa ai mắc không phải lý do bỏ tầm soát | BAI-1 | Theo bài Kiến thức: "Không có tiền sử gia đình là điều đáng mừng, nhưng không phải lý do để bỏ tầm soát." |
| c3-6 | Cân nặng sau mãn kinh, vận động, rượu bia, cho con bú, không hút thuốc | NCI-PREV, CDC-RF, BAI-1 | "Women who take part in physical exercise have a lower risk of breast cancer." ; "Breastfeeding for at least several months after childbirth." ; "reducing or eliminating alcohol consumption and maintaining a healthy weight." ; CDC-RF: "Being overweight or having obesity after menopause." ; theo bài Kiến thức: "Không hút thuốc lá, kể cả hút thụ động." |

## Chương 4 "Dấu hiệu"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c4-1 | Giai đoạn sớm thường không đau; "tôi vẫn khỏe, không đau gì cả" | WHO-BC, BAI-1 | "a breast lump or thickening, often without pain" ; theo bài Kiến thức: "Câu thường nghe nhất trong phòng khám là 'tôi vẫn khỏe, không đau gì cả'". |
| c4-2 | Khối hoặc vùng dày lên ở vú hay hố nách | WHO-BC, CDC-SYM | "a breast lump or thickening" ; CDC-SYM: new lump in the breast or underarm (armpit); thickening or swelling of part of the breast. |
| c4-3 | Da lõm như bị kéo, sần vỏ cam, đỏ | WHO-BC, BAI-1 | "dimpling, redness, pitting or other changes in the skin" ; theo bài Kiến thức: "Da vú lõm xuống như bị kéo vào trong, dày lên và sần như vỏ cam, đỏ". |
| c4-4 | Núm vú tụt, đóng vảy, trợt; dịch tự chảy, lẫn máu, một bên | WHO-BC, BAI-1, BAI-2 | "change in nipple appearance or the skin surrounding the nipple (areola)" ; "abnormal or bloody fluid from the nipple." ; theo bài Kiến thức: "dịch lẫn máu, tự chảy không cần bóp, và chỉ ở một bên". |
| c4-5 | Thay đổi kích thước, hình dạng; hạch nách hay trên xương đòn sưng lâu | WHO-BC, BAI-1 | "change in size, shape or appearance of the breast" ; theo bài Kiến thức: "Hạch vùng nách hoặc trên xương đòn sưng lâu không xẹp". |
| c4-6 | Không đồng nghĩa ung thư; phần lớn lành tính (u nang, u sợi tuyến); bằng tay không phân biệt chắc được | WHO-BC, CDC-SYM, NCI-BEN, BAI-2 | "Most breast lumps are not cancer." ; "these symptoms can happen with other conditions that are not cancer." ; "A variety of benign (not cancer) conditions can cause lumps or lumpiness in the breast." ; theo bài Kiến thức: "chỉ bằng bàn tay thì không ai phân biệt chắc chắn được khối nào lành, khối nào không". |

## Chương 5 "Tự khám vú"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c5-1 | Không để tự chẩn đoán, mà để biết "bình thường" của mình | BAI-2 | Theo bài Kiến thức: "Mục tiêu của tự khám không phải là tự chẩn đoán, mà là biết rõ 'bình thường' của chính mình". |
| c5-2 | Từ 25 tuổi, tự khám mỗi tháng một lần, sau khi sạch kinh 5 ngày; đã mãn kinh chọn ngày cố định | BYT25, BAI-2 | "Khuyến cáo tự khám vú hàng tháng sau sạch kinh 5 ngày đối với mọi phụ nữ từ 25 tuổi trở lên." ; mãn kinh, theo bài Kiến thức: "chọn một ngày cố định mỗi tháng". |
| c5-3 | Nhìn gương ba tư thế; chú ý thay đổi mới | BAI-2 | Theo bài Kiến thức: "hai tay buông xuôi; hai tay chống hông và ép nhẹ … rồi hai tay giơ cao qua đầu" ; "điều cần chú ý là thay đổi mới". |
| c5-4 | Nằm ngửa, bụng ba ngón giữa, vòng tròn nhỏ, ba mức lực; phạm vi tới hố nách | BAI-2 | Theo bài Kiến thức: "phần bụng của ba ngón giữa" ; "vòng tròn nhỏ cỡ đồng xu, ấn với ba mức lực" ; "từ xương đòn xuống tới nếp dưới vú, từ giữa xương ức sang tận hố nách". |
| c5-5 | Không thay thế tầm soát; không còn được xem là xét nghiệm tầm soát khi làm một mình | NCI-SCR, BAI-1 | "breast self-exams are not an adequate breast cancer screening test on their own." ; theo bài Kiến thức: "không còn xem tự khám vú là một phương pháp tầm soát". |

## Chương 6 "Tầm soát"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c6-1 | Tầm soát khi chưa có triệu chứng, tìm tổn thương nhỏ hơn ngưỡng sờ thấy | BAI-1 | Theo bài Kiến thức: "Tầm soát dành cho người chưa có triệu chứng" ; "Tầm soát nhằm tìm ra tổn thương khi nó còn nhỏ hơn ngưỡng mà bàn tay có thể sờ thấy." |
| c6-2 | Nhũ ảnh là X-quang liều thấp; thấy nốt vôi hoá rất nhỏ | NCI-SCR, BAI-1 | "A mammogram is an x-ray picture of the breast." ; theo bài Kiến thức: "phim X-quang tuyến vú với liều tia rất thấp" ; "nhũ ảnh phát hiện được cả những nốt vôi hóa rất nhỏ — dấu hiệu có thể xuất hiện trước khi hình thành khối u rõ rệt". |
| c6-3 | Bộ Y tế 2025 (QĐ 3898), nguy cơ trung bình: 25 đến 39 tuổi khám vú lâm sàng 1 đến 3 năm một lần | BYT25 | "Từ 25 đến 39 tuổi: Tự khám vú hàng tháng và khám lâm sàng 1-3 năm/lần." |
| c6-4 | 40 đến 70 tuổi: khám vú và chụp nhũ ảnh mỗi năm; trên 70 tuổi cân nhắc theo sức khỏe | BYT25 | "Từ 40 -70 tuổi: Sàng lọc 1 năm/lần gồm khám lâm sàng, chụp X-quang tuyến vú, kết hợp siêu âm với phụ nữ có mô vú đặc." ; "Trên 70 tuổi: dừng sàng lọc khi tuổi thọ kỳ vọng dưới 10 năm hoặc phụ nữ mắc các vấn đề về sức khoẻ không thể thực hiện được các biện pháp điều trị ung thư vú." Lời đọc nói gọn là "xem sức khỏe từng người". |
| c6-5 | Ép nhẹ vài giây; còn kinh thì hẹn sau khi sạch kinh | BAI-1 | Theo bài Kiến thức: "ép nhẹ và giữ trong vài giây" ; "hãy hẹn chụp vào thời điểm sau khi kỳ kinh vừa kết thúc, khi vú ít căng nhất". |
| c6-6 | Siêu âm không dùng tia X, có ích khi vú đặc (hay gặp ở phụ nữ châu Á); không thấy tốt vôi hoá nhỏ; bổ sung, không thay thế | BAI-1, NCI-SCR | Theo bài Kiến thức: "Siêu âm không dùng tia X" ; "Vú đặc thường gặp ở phụ nữ trẻ và ở phụ nữ châu Á" ; "không phát hiện tốt các nốt vi vôi hóa" ; "Siêu âm vú — bổ sung, không thay thế". NCI-SCR về vú đặc: "it is not known whether additional, or supplemental, screening with MRI leads to better health outcomes". |
| c6-7 | Nguy cơ cao (người thân bậc 1, BRCA, xạ trị ngực lúc 10 đến 30 tuổi): tầm soát từ 25 tuổi, mỗi năm một lần; tuổi chụp nhũ ảnh do bác sĩ hẹn | BYT25 | "Bắt đầu sàng lọc từ 25 tuổi với lịch sàng lọc 1 năm/lần, khám lâm sàng, chụp X-quang vú, có thể chụp cộng hưởng từ vú" ; "Có tiền sử xạ trị vùng ngực ở độ tuổi 10 đến 30." ; với tiền sử gia đình, X-quang vú bắt đầu "10 năm trước khi người trẻ nhất trong gia đình bị, không trước 30 tuổi hoặc bắt đầu chậm nhất ở tuổi 40" nên lời đọc để bác sĩ hẹn tuổi chụp. |

## Chương 7 "Khi nào đi khám sớm"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c7-1 | Đã có bất thường thì không chờ lịch hẹn, dù lần trước bình thường | BAI-1, BAI-2, WHO-BC | Theo bài Kiến thức: "Nếu đã có bất thường thì không chờ đến kỳ hẹn" ; "dù kết quả lần tầm soát trước bình thường" ; "People with an abnormal breast lump should seek medical care, even if the lump does not hurt." |
| c7-2 | Đau hay không không phải thước đo | BAI-2 | Theo bài Kiến thức: "Đau hay không không phải thước đo để quyết định có đi khám hay không." |
| c7-3 | Sưng, nóng, đỏ, đau kèm sốt (hay khi cho con bú): khám trong ngày; có thể viêm, áp xe | BAI-2 | Theo bài Kiến thức: "vú sưng, nóng, đỏ, đau kèm sốt — hay gặp khi đang cho con bú — thì nên đi khám trong ngày, vì có thể là viêm hoặc áp xe tuyến vú cần xử trí sớm". |
| c7-4 | Không tự xoa bóp, nặn, chườm, đắp lá, bôi thuốc | BAI-2 | Theo bài Kiến thức: "Tự xoa bóp, nặn, chườm, đắp lá hay bôi thuốc lên khối — dễ gây viêm, làm thay đổi triệu chứng và kéo dài thời gian trước khi được chẩn đoán." |
| c7-5 | Hỏi bệnh, khám, siêu âm hoặc nhũ ảnh tuỳ tuổi; sinh thiết kim là thủ thuật nhỏ, kết quả có thể lành tính | BAI-2 | Theo bài Kiến thức: "bác sĩ sẽ hỏi bệnh và khám vú trước, rồi thường chỉ định chẩn đoán hình ảnh tùy độ tuổi" ; "Sinh thiết kim là thủ thuật nhỏ, gây tê tại chỗ" ; "kết quả hoàn toàn có thể là lành tính". |
| c7-6 | Khám vú là việc thường quy; có thể đề nghị người thân hoặc nhân viên y tế nữ ở cùng | BAI-2 | Theo bài Kiến thức: "Khám vú là việc thường quy của bác sĩ; bạn hoàn toàn có thể đề nghị có người thân hoặc nhân viên y tế nữ ở cùng." |

## Chương 8 "Kết"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c8-1 | Tử vong giảm khi phát hiện và điều trị sớm | WHO-BC | "Mortality is reduced when breast cancer cases are detected and treated early." |
| c8-2 | Giai đoạn sớm gần như im lặng; nhiều lựa chọn điều trị, kể cả bảo tồn | BAI-1 | Theo bài Kiến thức: "Ung thư vú giai đoạn sớm gần như im lặng" ; "u nhỏ, chưa di căn hạch thì bác sĩ có nhiều phương án hơn, trong đó có khả năng phẫu thuật bảo tồn tuyến vú". |
| c8-3 | Ba việc: từ 25 tuổi tự khám mỗi tháng; 40 đến 70 tuổi khám vú và chụp nhũ ảnh mỗi năm; đi khám khi thay đổi | BYT25, BAI-2 | Tóm tắt các ý đã dẫn ở c5-2, c6-4, c7-1. |
| c8-4 | Mang tiền sử gia đình đến buổi khám | BAI-1 | Theo bài Kiến thức: "Hãy mang tiền sử gia đình cụ thể đến gặp bác sĩ để có kế hoạch riêng." |
| c8-5 | Lời nhắc tham khảo, không thay thế tư vấn bác sĩ; Follow | Không cần nguồn | |

## Điểm cần bác sĩ duyệt kỹ

1. c1-2: "nhiều hạch nằm ở vùng hố nách". Nguồn NCI chỉ nhắc trong chú thích hình.
2. c2-2: câu "người ta tin rằng cắt càng rộng thì càng an toàn" là cách kể chuyện suy ra, không trích nguyên văn.
3. c2-3: gọi HIP là "thử nghiệm đầu tiên trong loạt thử nghiệm ngẫu nhiên về chụp nhũ ảnh" (suy ra từ CHEN17).
4. c2-5: nêu kết quả "ba nhóm không khác biệt có ý nghĩa về sống còn" của thử nghiệm 1976. Đây là kết quả lịch sử, không phải lời hứa cho từng người; lời đọc nói tiếp rằng chọn cách điều trị tuỳ giai đoạn (c2-6).
5. c5-2, c6-3, c6-4, c6-7, c8-3: lịch tầm soát theo Bộ Y tế (QĐ 3898/QĐ-BYT, 18/12/2025), đổi ngày 02/01/2027 theo quyết định của chủ kênh (thay cho USPSTF).
6. c8-2: "bác sĩ có nhiều lựa chọn điều trị nhất, kể cả phẫu thuật bảo tồn" thay cho câu "điều trị hiệu quả nhất" trong bài Kiến thức, để tránh nghe như hứa hẹn kết quả.
7. Không nêu số tử vong ở Việt Nam (xem phần quy ước).

## Ảnh và âm thanh

- Hình: dựng bằng code (khung bốn khe như V025–V027), dùng hình vẽ biểu tượng (sơ đồ thuỳ, ống dẫn sữa, bàn tay, gương, máy chụp nhũ ảnh). **Không dùng ảnh chụp ngực thật hay ảnh người bệnh.** Chân dung Halsted: không dùng ảnh thật, chỉ vẽ biểu tượng.
- Nhạc và SFX: chọn khi dựng code, theo `docs/video-nhac-sfx.md`. Bài mở đầu phải khác bài mở đầu của V027 (`late-night-radio`). Ghi công CC BY sẽ thêm vào caption khi dựng.
