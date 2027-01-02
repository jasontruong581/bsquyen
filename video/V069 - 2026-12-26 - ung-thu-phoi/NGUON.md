# V069 "Ung thư phổi" (khổ ngang, khuôn lai ảnh AI): nguồn số liệu, ảnh và âm thanh

khung: ngang

Ngày truy cập tất cả nguồn: **26/12/2026**. Khuôn theo `NGUON.md` của V056 và V054: mỗi câu hoặc số liệu trong lời đọc có một dòng, kèm nguồn và ý trích. Mã cảnh ở cột đầu trỏ tới `script.json`.

## Quy ước và giới hạn khi kiểm nguồn (đọc trước)

- **Trích nguyên văn** = chuỗi trong dấu ngoặc kép mà công cụ đọc trang trả về là câu trên trang. Công cụ đọc trang chạy qua một mô hình nhỏ chọn lọc, nên **chưa đối chiếu lại bằng mắt với trang gốc**. **"Suy ra"** = kết luận hoặc lời dẫn của kịch bản. **"Qua tóm tắt tìm kiếm"** = chỉ đọc đoạn tóm tắt của công cụ tìm kiếm: nguồn yếu hơn.
- **Số liệu GLOBOCAN (c0-1, c1-4 đến c1-6):** **đã tải và giải mã trực tiếp hai bảng thông tin PDF của IARC** (Việt Nam và ung thư phổi, thư viện pypdf, ngày 26/12/2026), không qua công cụ đọc trang. Bảng Việt Nam: "GLOBOCAN 2024 - September, 2026"; bảng ung thư phổi toàn cầu: "GLOBOCAN 2024 - 08.07.2026". Đối chiếu tại https://gco.iarc.who.int/today. Lời đọc dùng số **ước tính 2024**, không phải 2022 (bản 2022 từng ghi hơn 24.400 ca ở Việt Nam và hạng 3, **số hạng và số ca khác**; một số báo vẫn trích số cũ).
- **Số liệu Hoa Kỳ (SEER, ACS):** là số của **Hoa Kỳ**, lời đọc nói rõ; không suy cho Việt Nam. Tỷ lệ sống 5 năm là **số trung bình**, lời đọc có câu "không dự đoán được điều gì cho riêng một người".
- **Không mở được / không dùng:** trang ACS "Screening Recommendations for Lung Cancer" (HTTP 404; dùng USPSTF và tóm tắt tìm kiếm về hướng dẫn ACS 2023); trang WHO (403); văn bản Bộ Y tế về tầm soát (không tìm thấy, chỉ có lời một chủ tịch hội trên báo).
- **Cố ý không đưa vào lời đọc:** tên thuốc nhắm trúng đích hoặc miễn dịch cụ thể, tỷ lệ đột biến EGFR ở người châu Á hoặc Việt Nam (chỉ có báo đại chúng và bệnh viện tư, 39,3% ở một bệnh viện hoặc 74% ở nhóm châu Á không hút thuốc; **nguồn yếu**), tỷ lệ ung thư phổi ở người không hút thuốc (các nguồn lệch từ 10% đến 25%, IARC nói chưa rõ), tỷ lệ sống 5 năm "15%" của một bệnh viện (báo, không rõ nguồn), radon ở Việt Nam (chưa có số liệu), khói dầu mỡ nấu ăn nhiệt độ cao và khói bếp củi (chưa có nguồn đã đọc), thời gian chờ từng bước chẩn đoán.

## Danh sách nguồn chính

| Viết tắt | Nguồn | URL | Cập nhật / năm |
|---|---|---|---|
| GCO-VN | IARC, Global Cancer Observatory, bảng thông tin **Việt Nam, GLOBOCAN 2024** | https://gco.iarc.who.int/media/globocan/factsheets/populations/704-viet-nam-fact-sheet.pdf | 2024 (bảng 09/2026) |
| GCO-LUNG | IARC, GCO, bảng thông tin **Ung thư phổi (khí quản, phế quản, phổi), GLOBOCAN 2024** | https://gco.iarc.who.int/media/globocan/factsheets/cancers/15-trachea-bronchus-and-lung-fact-sheet.pdf | 2024 (bảng 08/07/2026) |
| ACS-KEY | Hội Ung thư Hoa Kỳ, Key Statistics for Lung Cancer (sửa 13/01/2026) | https://www.cancer.org/cancer/types/lung-cancer/about/key-statistics.html | 01/2026 |
| ACS-WHAT | ACS, What Is Lung Cancer? | https://www.cancer.org/cancer/types/lung-cancer/about/what-is.html | truy cập 26/12/2026 |
| ACS-RISK | ACS, Risk Factors for Lung Cancer | https://www.cancer.org/cancer/types/lung-cancer/causes-risks-prevention/risk-factors.html | truy cập 26/12/2026 |
| ACS-SYM | ACS, Signs and Symptoms of Lung Cancer | https://www.cancer.org/cancer/types/lung-cancer/detection-diagnosis-staging/signs-symptoms.html | truy cập 26/12/2026 |
| ACS-DX | ACS, Tests for Lung Cancer | https://www.cancer.org/cancer/types/lung-cancer/detection-diagnosis-staging/how-diagnosed.html | truy cập 26/12/2026 |
| ACS-TX | ACS, Treating Non-Small Cell Lung Cancer | https://www.cancer.org/cancer/types/lung-cancer/treating-non-small-cell.html | truy cập 26/12/2026 |
| ACS-SCR | Hội Ung thư Hoa Kỳ, hướng dẫn tầm soát ung thư phổi cập nhật 11/2023 (Wolf và cộng sự, CA Cancer J Clin 2024; qua tóm tắt tìm kiếm của ASCO Post, EurekAlert, NPR) | https://pubmed.ncbi.nlm.nih.gov/38941769/ ; https://ascopost.com/articles/2023/12-december/american-cancer-society-releases-updated-lung-cancer-screening-guideline/ | 11/2023 (qua tóm tắt) |
| USPSTF | Lực lượng Đặc nhiệm Dịch vụ Dự phòng Hoa Kỳ, Lung Cancer: Screening (03/2021, hạng B) | https://uspstf.ahrq.gov/uspstf/recommendation/lung-cancer-screening | 09/03/2021 |
| SEER-LUNG | NCI SEER, Cancer Stat Facts: Lung and Bronchus Cancer | https://seer.cancer.gov/statfacts/html/lungb.html | SEER 21, sống 5 năm 2016–2022; tuổi trung vị 2019–2023 |
| GATS-VN | Điều tra Thuốc lá Người trưởng thành Toàn cầu (GATS) Việt Nam 2015, qua tóm tắt tìm kiếm của bài trên International Journal of Public Health và bảng của Tobacco Free Kids | https://www.tobaccofreekids.org/assets/global/pdfs/en/GATS_2015_Vietnam_Report.pdf | 2015 (qua tóm tắt) |
| IARC-AP | IARC, thông cáo báo chí số 221 (17/10/2013): ô nhiễm không khí ngoài trời là chất gây ung thư nhóm 1 | https://www.iarc.who.int/wp-content/uploads/2018/07/pr221_E.pdf | 17/10/2013 (đọc trực tiếp bằng pypdf) |
| NHANDAN | Báo Nhân Dân, "Chụp CT liều thấp để phát hiện sớm bệnh ung thư phổi" (lời Chủ tịch Hội Phổi Việt Nam; qua tóm tắt tìm kiếm) | https://nhandan.vn/post-764205.html | năm chưa rõ (nguồn yếu) |
| TEMEL | Temel và cộng sự, N Engl J Med 2010, chăm sóc giảm nhẹ sớm ở ung thư phổi không tế bào nhỏ di căn (qua tóm tắt tìm kiếm: PubMed, Cancer Research UK) | https://pubmed.ncbi.nlm.nih.gov/20818875/ | 2010 (qua tóm tắt) |

## Chương 0 "Mở đầu"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c0-1 | Ung thư phổi gây tử vong nhiều nhất ở Việt Nam, theo GLOBOCAN 2024 | GCO-VN | Bảng Việt Nam 2024: Lung, **số tử vong 21.340, hạng 1, 19,2%** (gan 13.664, hạng 2). Phần "nhiều điều để làm" là lời dẫn. |
| c0-2 | Các câu hỏi video trả lời | Không cần nguồn | Lời dẫn. |
| c0-3 | Dấu hiệu như ho thường có nhiều nguyên nhân thông thường; phần lớn người ho không bị ung thư phổi | ACS-SYM | "it's important to see your doctor right away so the cause can be found and treated, if needed," since most of these symptoms have other causes (công cụ tóm lại). "Phần lớn người ho không bị ung thư phổi" là suy ra từ đó; không có số. |

## Chương 1 "Ung thư phổi là gì, và con số"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c1-1 | Ung thư phổi bắt đầu khi tế bào phổi hoặc phế quản thay đổi, nhân lên ngoài kiểm soát, tạo khối u | ACS-WHAT | Mô tả chung (công cụ đọc trang nêu cách ung thư phổi bắt đầu từ tế bào lót bề mặt phổi). Là kiến thức nền; bác sĩ xác nhận câu. |
| c1-2 | Hai nhóm: không tế bào nhỏ 80–85%, tế bào nhỏ 10–15%; phổ biến nhất là biểu mô tuyến, cũng là loại hay gặp nhất ở người không hút thuốc | ACS-WHAT | "About 80% to 85% of lung cancers are NSCLC." "About 10% to 15% of all lung cancers are SCLC."; adenocarcinoma is "the most common subtype of NSCLC" and "also the most common type of lung cancer seen in people who don't smoke." |
| c1-4 | GLOBOCAN 2024 toàn thế giới: hơn 2,6 triệu ca mới, hơn 1,8 triệu ca tử vong, đều đứng đầu | GCO-LUNG | Cases **2.637.005**, hạng 1 (ASR 23,9); Deaths **1.861.839**, hạng 1 (ASR 16,3). |
| c1-5 | Việt Nam: khoảng 23 nghìn ca mới, hạng 2 sau ung thư vú; khoảng 21.300 ca tử vong, hạng 1; nam giới: đứng đầu về ca mới | GCO-VN | Both sexes: Breast 25.711 (hạng 1), **Lung 23.085 (hạng 2, 13,0%)**; tử vong **Lung 21.340 (hạng 1, 19,2%)**; nam: **Lung 16.127 (hạng 1, 18,8%)**; nữ: Lung 6.958 (hạng 5, 7,6%). Lời đọc không nêu số nữ (đã gộp bớt). |
| c1-7 | Ở Hoa Kỳ số ca mới và tử vong giảm dần nhờ ít người hút thuốc hơn và tiến bộ phát hiện, điều trị | ACS-KEY | "continues to decrease," partly because more people are quitting smoking or not starting; deaths also falling, attributed to fewer people smoking and advances in early detection and treatment. |

## Chương 2 "Nguyên nhân và yếu tố nguy cơ"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c2-1 | Thuốc lá là nguyên nhân lớn nhất; khoảng 80% ca tử vong do ung thư phổi được cho là do hút thuốc; khói thuốc chứa nhiều chất gây ung thư | ACS-RISK | "About 80% of lung cancer deaths are thought to result from smoking." Vế "khói thuốc chứa nhiều chất gây ung thư" là kiến thức nền. |
| c2-2 | Việt Nam (GATS 2015): hơn 45% nam giới, khoảng 1% nữ giới hút thuốc; hít khói thuốc của người khác cũng có hại | GATS-VN, ACS-RISK | Qua tóm tắt tìm kiếm: hút thuốc chung 22,5%, **nam 45,3%, nữ 1,1%** (GATS 2015). ACS: "Secondhand smoke is the third most common cause of lung cancer in the United States." (lời đọc đã bỏ vế "thứ ba ở Hoa Kỳ" khi rút gọn.) **Số từ năm 2015; chưa kiểm GATS 2020 hay số mới hơn.** |
| c2-3 | Radon là nguyên nhân hàng đầu ở người không hút thuốc tại Hoa Kỳ; amiăng; hoá chất nghề nghiệp (asen, silic, khí thải diesel) | ACS-RISK | "radon is the second-leading cause of lung cancer in the United States," and the leading cause among people who don't smoke; "Asbestos workers are 'several times more likely to die of lung cancer.' Other workplace carcinogens include arsenic, silica, and diesel exhaust." **Radon ở Việt Nam: chưa có số liệu nào đã đọc.** |
| c2-4 | Ô nhiễm không khí ngoài trời xếp nhóm gây ung thư cho người (nhóm 1) từ 2013, đủ bằng chứng liên quan ung thư phổi; khói bếp than kém thông thoáng là mối quan tâm; có yếu tố nguy cơ không có nghĩa chắc chắn bị bệnh; người không hút thuốc vẫn mắc | IARC-AP, ACS-RISK | "classified outdoor air pollution as carcinogenic to humans (Group 1)"; "sufficient evidence that exposure to outdoor air pollution causes lung cancer"; (2010: 223.000 ca tử vong ung thư phổi trên thế giới do ô nhiễm không khí). **Bếp than:** chỉ có tóm tắt tìm kiếm ("Household coal combustion for cooking and heating is classified as a Group 1 carcinogen"), **chưa mở chuyên khảo IARC**. "Có yếu tố nguy cơ không có nghĩa chắc chắn bị bệnh" và "nhiều người không hút thuốc vẫn mắc" là lời dẫn, ý sau khớp ACS-WHAT (adenocarcinoma ở người không hút thuốc). Tiền sử gia đình và xạ trị ngực (ACS-RISK) đã **bỏ khỏi lời đọc khi rút gọn**. |
| c2-6 | Phòng ngừa: không hút thuốc, bỏ thuốc nếu đang hút, tránh khói thuốc, không gian thông thoáng; bỏ thuốc ở tuổi nào cũng có lợi | ACS-KEY, ACS-RISK | "more people are quitting smoking or not starting" liên quan số ca giảm. "Ở tuổi nào cũng có lợi" **giống V005 (`phoi-tam-soat`)**; chưa có câu trích đã đọc trong đợt này. |

## Chương 3 "Dấu hiệu cần để ý"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c3-1 | Hầu hết ung thư phổi chưa gây triệu chứng cho đến khi đã lan; nên tầm soát có ý nghĩa với nhóm nguy cơ cao | ACS-SYM | "Most lung cancers do not cause any symptoms until they have spread." Vế "nên tầm soát có ý nghĩa" là suy ra. |
| c3-2 | Ho kéo dài hoặc nặng thêm, ho ra máu/đờm màu gỉ sắt, đau ngực khi hít sâu, khàn tiếng, khó thở, thở khò khè mới | ACS-SYM | "A cough that does not go away or gets worse"; "Coughing up blood or rust-colored sputum"; "Chest pain that is often worse with deep breathing"; "Hoarseness"; "Shortness of breath"; "New onset of wheezing". |
| c3-3 | Viêm phế quản hoặc viêm phổi kéo dài hay tái đi tái lại, chán ăn, sụt cân, mệt; khi lan: đau xương, đau đầu, yếu/tê, vàng da, hạch cổ | ACS-SYM | "Infections such as bronchitis and pneumonia that don't go away or keep coming back"; loss of appetite, unexplained weight loss, tired or weak; spread: bone pain, headaches, weakness or numbness in an arm or leg, jaundice, swollen lymph nodes in the neck or above the collarbone. |
| c3-5 | Phần lớn dấu hiệu có nguyên nhân khác (viêm phế quản, hen, trào ngược, lao phổi); phần lớn người ho không bị ung thư phổi | ACS-SYM | ACS: most of these symptoms have other causes. **Danh sách "viêm phế quản, hen, trào ngược, lao phổi" là ví dụ của kịch bản** (viêm phế quản có trong ACS-SYM; lao phổi nêu vì phổ biến ở Việt Nam), không phải trích nguồn. |
| c3-6 | Đi khám khi ho kéo dài trên 3 tuần hoặc dấu hiệu kéo dài không rõ nguyên nhân (nhất là khi hút thuốc); đừng chờ lịch tầm soát; cấp cứu nếu ho ra máu nhiều, khó thở nặng | ACS-SYM | ACS: "it's important to see your doctor right away so the cause can be found and treated"; ACS không nêu "3 tuần". **"Ba tuần" lấy theo V005 (`phoi-tam-soat`) và kiến thức chung (NHS thường nêu ho trên 3 tuần), chưa có câu trích đã đọc trong đợt này.** "Ho ra máu nhiều, khó thở nặng" cần cấp cứu là lời khuyên an toàn (bác sĩ xác nhận). |

## Chương 4 "Tầm soát bằng chụp CT liều thấp"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c4-1 | Tầm soát là tìm bệnh ở người chưa triệu chứng; chụp CT ngực liều thấp, chỉ cho nhóm nguy cơ cao; X-quang thường không thay được | USPSTF, ACS-DX | USPSTF: "annual screening for lung cancer with low-dose computed tomography (LDCT)." ACS-DX: "A CT scan is more likely to find lung tumors than routine chest x-rays." "Nốt nhỏ dễ bị che khuất" là lời của V005 (đã bỏ khỏi lời V069 khi rút gọn). |
| c4-2 | Hoa Kỳ: 50–80 tuổi, ≥ 20 gói-năm, đang hút hoặc đã bỏ; gói-năm = số bao/ngày × số năm; 1 bao × 20 năm = 20 gói-năm | USPSTF, ACS-SCR | USPSTF: "Adults aged 50 to 80 years with a 20 pack-year smoking history who currently smoke or quit within the past 15 years." ACS 2023 (qua tóm tắt): "yearly screening ... 50 to 80 years old who smoke or formerly smoked and have a 20-year or greater pack-year history". **Giống tiêu chí của V005** (50–80 tuổi, 20 gói-năm, "đang hút hoặc đã bỏ thuốc"). Cách tính gói-năm giống V005. |
| c4-3 | USPSTF chỉ tính người đã bỏ thuốc trong vòng 15 năm; ACS 2023 không đặt giới hạn; bác sĩ cân nhắc từng người | USPSTF, ACS-SCR | "Screening should be discontinued once a person has not smoked for 15 years." ACS 2023: một ACS press release trích lời tác giả về việc **bỏ yêu cầu "years since quitting"**, nhưng một tóm tắt tạp chí lại viết "lowers ... the years since quitting threshold" nên **hai tóm tắt không khớp hoàn toàn về việc bỏ hẳn hay hạ ngưỡng; chưa đọc bản gốc CA Cancer J Clin 2024;74(1):50–81**. Lời đọc nói "không đặt giới hạn này"; xem mục bác sĩ. V005 **không nêu giới hạn 15 năm**, nên V069 bổ sung chi tiết này. |
| c4-4 | Chụp mỗi năm một lần; giảm tử vong khoảng 16% trong thử nghiệm lớn sau theo dõi kéo dài | USPSTF | "annual screening"; "Trial data showed a 16% relative reduction in lung cancer mortality in the NLST after extended follow-up." (theo công cụ đọc trang, **cần đối chiếu số 16% trên trang USPSTF**; số 20% ở báo cáo đầu của NLST là số khác, thời điểm khác). Lời đọc không nêu tên thử nghiệm. |
| c4-5 | Mặt trái: dương tính giả → thêm xét nghiệm; chẩn đoán thừa; tia X liều thấp; lo lắng; nốt phổi phần lớn lành tính, bác sĩ hẹn chụp lại; trao đổi lợi/hại trước khi quyết định | USPSTF | "Harms of screening can include false-positive results leading to unnecessary tests and invasive procedures."; overdiagnosis, radiation exposure, incidental findings, short-term distress. "Nốt phổi phần lớn lành tính, hẹn chụp lại" **theo V005**, chưa có câu trích đã đọc trong đợt này. |
| c4-7 | Việt Nam: theo Chủ tịch Hội Phổi Việt Nam, CT liều thấp đã được nêu trong hướng dẫn của Bộ Y tế từ 2018 nhưng thực hành còn hạn chế; hỏi bác sĩ | NHANDAN | Qua tóm tắt tìm kiếm: PGS.TS Nguyễn Viết Nhung, Chủ tịch Hội Phổi Việt Nam: sàng lọc bằng CT liều thấp "đã được đưa vào Hướng dẫn chẩn đoán và điều trị ung thư phổi không tế bào nhỏ của Bộ Y tế từ năm 2018", thực hành còn nhiều hạn chế. **Nguồn yếu: chưa đọc bài, chưa đọc hướng dẫn của Bộ Y tế; không tìm được ngưỡng đối tượng chính thức ở Việt Nam.** |

## Chương 5 "Chẩn đoán và xác định giai đoạn"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c5-1 | Bước đầu X-quang ngực, rồi CT nhạy hơn; chẩn đoán xác lập bằng xem mẫu tế bào hoặc mô phổi trong phòng xét nghiệm | ACS-DX | "A chest x-ray is usually the first test to look for abnormal areas in the lungs. A CT scan is more sensitive"; "The actual diagnosis of lung cancer is made by looking at a sample of lung cells in the lab." |
| c5-2 | Sinh thiết kim; nội soi phế quản; bác sĩ chọn cách an toàn phù hợp | ACS-DX | Needle biopsy (FNA, core); bronchoscopy "can often be biopsied during the procedure". (Lời đọc đã bỏ "xét nghiệm đờm" khi rút gọn.) |
| c5-3 | Mẫu mô xét nghiệm EGFR, ALK, PD-L1 giúp chọn thuốc nhắm trúng đích/miễn dịch; sinh thiết lỏng khi không sinh thiết được | ACS-DX | "EGFR is a protein that appears in high amounts on the surface of 10% to 20% of NSCLC cells"; ALK "about 5% of NSCLCs"; PD-L1 "score helps determine whether a patient may benefit from certain immunotherapy drugs"; "Liquid biopsies are done in cases where a tissue biopsy is not possible" or too dangerous. Lời đọc không nêu tỷ lệ 10–20% và 5% (số Hoa Kỳ; ở châu Á tỷ lệ EGFR cao hơn nhưng nguồn yếu). |
| c5-4 | PET/CT, cộng hưởng từ não khi cần; giai đoạn từ 1 đến 4 cho biết khối u lớn đến đâu và lan tới đâu | ACS-DX | "PET/CT ... mostly used for staging, to see whether and where cancer has spread"; "MRI is mainly used to check whether cancer has spread to the brain, spinal cord, or liver." Mô tả giai đoạn 1–4 là kiến thức nền (ung thư phổi tế bào nhỏ còn có cách chia "giai đoạn khu trú / lan rộng": lời đọc không nêu). |
| c5-6 | Hoa Kỳ 2016–2022: còn khu trú → khoảng 65% sống sau 5 năm; lan xa → khoảng 10% | SEER-LUNG | Khu trú **65,5%**; lan xa (distant) **10,5%** (SEER 21 trừ IL, 2016–2022, 5-year relative survival); tổng thể **29,5%**. |
| c5-7 | Chỉ khoảng một phần tư phát hiện khi còn khu trú, hơn một nửa đã lan xa; đây là số trung bình ở Hoa Kỳ, không dự đoán cho riêng ai | SEER-LUNG | Khu trú **24%** số ca (trang ghi 23,7% trong chữ, 24% trong bảng); regional 21%; distant **51%**; unknown 4%. Câu "không dự đoán cho riêng ai" là rào đón YMYL. |

## Chương 6 "Điều trị ở mức tổng quát"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c6-1 | Chỉ giới thiệu bức tranh chung; mỗi loại, mỗi giai đoạn, mỗi người một khác; người bệnh và bác sĩ cùng bàn; không ai hứa trước kết quả | Không cần nguồn | Lời rào đón YMYL. |
| c6-2 | Lựa chọn điều trị tuỳ giai đoạn, loại ung thư, đặc điểm phân tử, sức khoẻ chung; thường phối hợp | ACS-TX | Treatment choice rests mainly on the cancer's "stage (extent)"; overall health, lung function, "certain traits of the cancer itself"; "Several of these are often used together." (Công cụ đọc trang ghi không nêu đặc điểm phân tử riêng; ACS-DX nêu xét nghiệm gen và PD-L1 để chọn thuốc.) |
| c6-3 | Phẫu thuật cho một số người giai đoạn sớm (bác sĩ phẫu thuật lồng ngực); xạ trị dùng riêng hoặc phối hợp | ACS-TX | "Surgery: Performed by a thoracic surgeon."; "Radiation therapy: Listed as a standard option." "Một số người ở giai đoạn sớm" là suy ra (bác sĩ xác nhận). |
| c6-4 | Hóa trị; thuốc nhắm trúng đích (EGFR, ALK); liệu pháp miễn dịch giúp hệ miễn dịch nhận ra và tiêu diệt tế bào ung thư | ACS-TX, ACS-DX | "Chemotherapy, targeted drug therapy, and immunotherapy: Medicines usually given by a medical oncologist."; "Targeted drugs can treat cancers with EGFR gene changes." Câu mô tả cơ chế miễn dịch theo định nghĩa của ACS ở các trang khác (đã dùng ở V056: "help a person's own immune system recognize and destroy cancer cells more effectively"). |
| c6-6 | Chăm sóc giảm nhẹ song song từ đầu: bớt khó thở, bớt đau, bớt lo lắng, hỗ trợ gia đình; một nghiên cứu nhỏ: chăm sóc giảm nhẹ sớm có chất lượng sống tốt hơn | ACS-TX, TEMEL | ACS-TX: "you can still get supportive care to help with pain or other symptoms". Temel 2010 (qua tóm tắt): 151 bệnh nhân (74 chăm sóc thông thường, 77 kèm chăm sóc giảm nhẹ sớm); FACT-L **98,0 so với 91,5**; triệu chứng trầm cảm **16% so với 38%**; **sống trung vị 11,6 so với 8,9 tháng**: lời đọc **cố ý không nêu số sống còn** (nghiên cứu nhỏ, không làm mù, chưa coi là quy luật). "Ngay từ đầu chứ không chỉ giai đoạn cuối" là quan điểm của chuyên khoa (bác sĩ xác nhận). |
| c6-7 | Điều trị đã thay đổi nhiều với thuốc nhắm trúng đích và miễn dịch; chỉ bác sĩ điều trị trả lời được | Không cần nguồn | Lời dẫn; không nêu số. |

## Chương 7 "Lời kết"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c7-1 đến c7-3 | Nhắc lại ý chính; khám khi ho trên 3 tuần; hỏi về CT liều thấp; bỏ thuốc; chăm sóc người thân; chia sẻ; câu "Follow" | Như chương 1–6 | Lời tóm tắt, không có số liệu mới. |

## Cần bác sĩ xác nhận

1. **Tiêu chí tầm soát (c4-2, c4-3, c7-2):** giữ **đúng như V005** (50–80 tuổi, ≥ 20 gói-năm, đang hút hoặc đã bỏ), nhưng V069 thêm chi tiết "USPSTF tính người bỏ thuốc dưới 15 năm, ACS 2023 không đặt giới hạn". **Hai tóm tắt về ACS 2023 không khớp hẳn** (bỏ hẳn hay hạ ngưỡng). Bác sĩ đối chiếu bản gốc và quyết định giữ câu c4-3 hay đổi thành "đang hút hoặc đã bỏ thuốc chưa lâu" cho khớp V005.
2. **Hướng dẫn tại Việt Nam (c4-7):** chỉ có lời một chủ tịch hội trên báo (qua tóm tắt tìm kiếm). Bác sĩ cho biết thực tế ở Việt Nam (đối tượng, giá, nơi chụp) và có muốn bỏ câu về năm 2018.
3. **"Ho kéo dài trên ba tuần" (c3-6, c7-2):** theo V005; ACS không nêu số tuần. Bác sĩ xác nhận ngưỡng.
4. **Số liệu SEER (c5-6, c5-7):** của Hoa Kỳ; tông video có chấp nhận đưa số tỷ lệ sống ở chương chẩn đoán không (`docs/video-giong-dieu.md`: nặng nhưng trấn an). Nếu bỏ: xoá c5-6, c5-7 và thay bằng một câu "kết quả khác nhau theo giai đoạn".
5. **Nguy cơ môi trường (c2-3, c2-4):** radon, amiăng, hoá chất nghề nghiệp là số liệu Hoa Kỳ; "khói bếp than" qua tóm tắt tìm kiếm. Bác sĩ chọn nêu hay bỏ phần radon (chưa có số liệu Việt Nam).
6. **Người không hút thuốc (c1-2, c2-4):** lời đọc chỉ nói biểu mô tuyến "hay gặp nhất ở người không hút thuốc" (ACS) và "người không hút thuốc vẫn mắc", không nêu tỷ lệ. Bác sĩ có muốn thêm câu về nữ giới ở châu Á (nguồn hiện có là nguồn yếu).
7. **"Giảm tử vong khoảng 16%" (c4-4):** đối chiếu trên trang USPSTF; số của báo cáo đầu của thử nghiệm NLST thường được trích là khoảng 20%. Nếu không chắc, đổi thành "giúp giảm tử vong" không kèm số.
8. **Ung thư phổi tế bào nhỏ:** lời đọc **không nói riêng** về ung thư phổi tế bào nhỏ (đã bỏ để gọn thời lượng và vì chưa đọc trang ACS về loại này). Nếu bác sĩ muốn thêm một câu, cần nguồn.
9. **Chăm sóc giảm nhẹ (c6-6):** câu "ngay từ đầu chứ không chỉ ở giai đoạn cuối" và dẫn nghiên cứu Temel 2010; bác sĩ ung bướu và giảm nhẹ thay bằng câu của mình nếu cần. Cố ý không nêu kết quả sống còn.
10. **Tên thuốc:** lời đọc không nêu tên thuốc nào. Giữ nguyên hay có tên chung (ví dụ "nhóm ức chế EGFR") trên thẻ hình?
11. **GLOBOCAN (c0-1, c1-4, c1-5):** số 2024 trong bảng IARC cập nhật 07–09/2026. Bản 2022 cho Việt Nam khác (hạng 3, hơn 24.400 ca). Người kiểm có thể mở https://gco.iarc.who.int/today.
12. **Ngày đăng:** `post.json` **không có `ngay_dang`** (chủ kênh/điều phối đặt).

## Ảnh

Ảnh minh họa do AI vẽ (tả thực y khoa, không chữ trên ảnh, không mặt người, mọi ảnh có thẻ "Ảnh minh họa"), bác sĩ duyệt từng ảnh trước khi đăng. Xem `anh.json` (18 ảnh, 1 ảnh vẽ từ ảnh khác) và `canh-ke-hoach.md`. Ảnh dễ sai giải phẫu cần xem kỹ: 01 (phổi phải 3 thuỳ, trái 2 thuỳ, khí quản), 02 (cây phế quản), 03 (khối u trên nhánh phế quản, vẽ từ 02), 04 (tế bào bất thường), 10 (màn hình phim CT: đảm bảo không có chữ hay số), 13 và 14 (thuốc nhắm trúng đích và tế bào T: chỉ là minh họa). Ước tính chi phí khoảng 0,32 USD (17 ảnh tạo mới + 1 ảnh sửa theo đơn giá thật của V054: 0,0174 USD/ảnh tạo, 0,0236 USD/ảnh sửa); trần 2 USD. Chưa gọi API (người điều phối vẽ).

## Âm thanh

Chỉ dùng **nhạc CC0 có tệp trong repo, chưa bị V062–V066 dùng** (không ghi công, caption không có dòng "Nhạc"); chọn trước khi dựng, nghe thử trên loa điện thoại. Bài chính (chương 0–1): `contemplation`; không trùng bài chính của V054 (`scp-x6x-hopes`), V056 (`budding-of-consciousness`), V067 (`lifewave-2k`) và V068 (`november-snow`). Chi tiết theo chương trong `canh-ke-hoach.md`; cả video thuộc **vùng nghiêm** (ung thư): SFX chỉ loại nhẹ. Phiên âm cần nghe lại sau khi tạo giọng: GLOBOCAN, CT, PET/CT, EGFR, ALK, PD-L1, DNA, radon, amiăng, asen, silic, diesel, X-quang. Kết quả kiểm giọng bằng Whisper ghi trong `plans/reports/kich-ban-v067-v069-261226.md`.

## Cập nhật tiêu chí tầm soát trong lời kết (c7-2, 02/01/2027)

- c7-2 nêu đủ tiêu chí theo USPSTF 2021 (https://uspstf.ahrq.gov/uspstf/recommendation/lung-cancer-screening): 50–80 tuổi, từ 20 gói-năm, đang hút hoặc bỏ chưa quá 15 năm. Thẻ ghi thêm: Hội Ung thư Hoa Kỳ không giới hạn số năm bỏ thuốc.
- Không tìm được văn bản Bộ Y tế Việt Nam có tiêu chí tuổi và gói-năm cụ thể, nên dùng số của Hoa Kỳ.

