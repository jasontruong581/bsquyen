# V045 "Bệnh phổi tắc nghẽn mạn tính (COPD)" (khổ ngang): nguồn số liệu, ảnh và âm thanh

khung: ngang

Ngày truy cập tất cả nguồn: **24/12/2026**, trừ khi ghi khác. Khuôn theo `NGUON.md` của V038: mỗi câu hoặc số liệu trong lời đọc có một dòng, kèm nguồn và câu trích (tiếng Anh/Việt). Mã cảnh ở cột đầu trỏ tới `script.json`.

## Quy ước và giới hạn khi kiểm nguồn (đọc trước)

- **Trích nguyên văn** = chuỗi trong dấu ngoặc kép mà công cụ đọc trang báo là câu gốc. Công cụ đọc trang trả về bản trích do mô hình nhỏ chọn lọc, nên chưa đối chiếu lại bằng mắt với trang gốc. **"Suy ra"** = kết luận hoặc lời dẫn của kịch bản.
- **Không mở được / không dùng:**
  - who.int (cả trang Việt Nam lẫn bản tin 15/11/2023) và emro.who.int: HTTP 403 / 502. Số liệu của Tổ chức Y tế Thế giới (COPD đứng thứ ba, khoảng 3,4 triệu ca tử vong năm 2023, khoảng 6% tử vong toàn cầu) lấy qua **kết quả tìm kiếm** (đoạn trích của chính trang fact sheet), **chưa mở trực tiếp**. Bác sĩ nên xem lại.
  - cdc.gov/copd/treatment, /prevention, /living-with: HTTP 404; lung.org: 404. Phần điều trị và phòng ngừa lấy từ NHLBI và NHS.
  - Trang `goldcopd.org/2025-gold-report/` chỉ là trang mục lục; tiêu chí spirometry của GOLD lấy qua kết quả tìm kiếm trên các PDF báo cáo GOLD (2025, 2026, 2027) và bài PMC11799884, **chưa mở PDF toàn văn**.
- **Số liệu lệch giữa các nguồn, cố ý không đưa vào lời đọc:**
  - Số người mắc ở Mỹ: NHLBI ghi "more than 14 million", CDC ghi "Nearly 16 million" (cập nhật 15/05/2024). Lời đọc không nêu số của Mỹ.
  - Việt Nam: báo Pháp Luật nêu 4,2% (người từ 40 tuổi, số liệu 2006–2007, công bố 2011) và khoảng 2,2 triệu người (mô hình quốc tế năm 2023); trang WHO Việt Nam (qua tìm kiếm) nêu 7,1% ở nam và 1,9% ở nữ từ 40 tuổi trở lên; Vietnamnet nêu khoảng 10% dân số. Lời đọc chỉ dùng 4,2% và nói rõ "đã cũ".
  - "Tỷ lệ phát hiện sớm khoảng 25%" (báo Pháp Luật, không nêu nguồn gốc): không dùng.
- **Cố ý không đưa vào lời đọc:** tên thuốc và liều. Vắc-xin chỉ nêu cúm, phế cầu, RSV, COVID.
- **Không nhắc "ung thư"** trong video này (quy tắc giọng điệu); NHLBI có nói người từng hút thuốc có nguy cơ cao hơn về bệnh khác, bỏ qua để giữ trọng tâm.
- **Trùng chủ đề trên kênh:** V003 "thuoc-la" và V005 "phoi-tam-soat" là video dọc cũ có liên quan; lời đọc không nhắc chúng.

## Danh sách nguồn chính

| Viết tắt | Nguồn | URL | Cập nhật / năm |
|---|---|---|---|
| NHLBI-COPD | NHLBI (NIH), COPD | https://www.nhlbi.nih.gov/health/copd | truy cập 24/12/2026 |
| NHLBI-CAUSES | NHLBI, COPD: Causes and Risk Factors | https://www.nhlbi.nih.gov/health/copd/causes | truy cập 24/12/2026 |
| NHLBI-SYM | NHLBI, COPD: Symptoms | https://www.nhlbi.nih.gov/health/copd/symptoms | truy cập 24/12/2026 |
| NHLBI-DX | NHLBI, COPD: Diagnosis | https://www.nhlbi.nih.gov/health/copd/diagnosis | truy cập 24/12/2026 |
| NHLBI-TX | NHLBI, COPD: Treatment | https://www.nhlbi.nih.gov/health/copd/treatment | truy cập 24/12/2026 |
| NHLBI-LIVE | NHLBI, COPD: Living With | https://www.nhlbi.nih.gov/health/copd/living-with | truy cập 24/12/2026 |
| CDC-ABOUT | CDC, About COPD | https://www.cdc.gov/copd/about/index.html | cập nhật 15/05/2024 |
| NHS-MAIN | NHS (Anh), COPD | https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/ | truy cập 24/12/2026 |
| NHS-SYM | NHS, COPD: Symptoms | https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/symptoms/ | truy cập 24/12/2026 |
| NHS-DX | NHS, COPD: Diagnosis | https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/diagnosis/ | truy cập 24/12/2026 |
| NHS-TX | NHS, COPD: Treatment | https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/treatment/ | truy cập 24/12/2026 |
| WHO-FS | WHO, Chronic obstructive pulmonary disease (COPD) fact sheet (qua kết quả tìm kiếm) | https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-(copd) | số liệu 2023 |
| GOLD | GOLD, báo cáo chiến lược toàn cầu (PDF 2025/2026/2027, qua tìm kiếm) và GOLD Science Committee, PMC11799884 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11799884/ | 2025 |
| UNDERDX | Determinants of underdiagnosis of COPD in national and international surveys (Chest 2015, PMID 25950276, qua tìm kiếm) | https://pubmed.ncbi.nlm.nih.gov/25950276/ | 2015 |
| BYT-2131 | Quyết định 2131/QĐ-BYT ngày 14/07/2026, Hướng dẫn chẩn đoán và điều trị bệnh phổi tắc nghẽn mạn tính (thay QĐ 2767 năm 2023). **Đọc qua bản đăng lại của trungtamthuoc.com, không phải cổng Bộ Y tế** | https://trungtamthuoc.com/bai-viet/huong-dan-chan-doan-va-dieu-tri-benh-phoi-tac-nghen-man-tinh-2026 | 2026 |
| CDC-FLU | CDC, People at Increased Risk for Flu Complications | https://www.cdc.gov/flu/highrisk/index.htm | 2024 |
| CDC-PCV | CDC, Pneumococcal Vaccine Recommendations | https://www.cdc.gov/pneumococcal/hcp/vaccine-recommendations/index.html | 25/02/2026 |
| CDC-PCV-RISK | CDC, Risk-based Pneumococcal Recommendations | https://www.cdc.gov/pneumococcal/hcp/vaccine-recommendations/risk-indications.html | 08/05/2026 |
| CDC-RSV | CDC, RSV Vaccine Guidance for Adults | https://www.cdc.gov/rsv/hcp/vaccine-clinical-guidance/adults.html | 24/02/2026 |

## Chương 0 "Mở đầu"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c0-1 | Tình huống ông leo cầu thang phải dừng, ho đờm buổi sáng; cả nhà tưởng do tuổi | NHS-SYM, NHLBI-SYM | NHS: "shortness of breath during or after activities you used to do easily, such as walking uphill"; "a cough that does not go away and has mucus (phlegm)". Cảnh dẫn, hư cấu minh hoạ. |
| c0-2 | Phổi tổn thương từ từ qua nhiều năm | NHLBI-COPD | "its symptoms often develop slowly but worsen over time". "Mà không ai để ý": lời dẫn. |
| c0-3 | Có cách phát hiện; có việc làm được để sống tốt hơn; tên bệnh, COPD | NHLBI-DX, NHLBI-TX | "The main test for COPD is spirometry."; điều trị: "Although there is no cure, treatments and lifestyle changes such as quitting smoking can help". "Sống tốt hơn" là lời dẫn, không hứa kết quả. |
| c0-4 | Lời dẫn nội dung video | Không cần nguồn | |

## Chương 1 "COPD là gì, chuyện gì trong phổi"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c1-1 | Khí quản chia nhánh thành cây phế quản; túi khí ở tận cùng, oxy vào máu | NHLBI-COPD | "damage to the walls between many of the air sacs in the lungs" (xác nhận có túi khí). Mô tả giải phẫu phổ thông: kiến thức nền; bác sĩ xác nhận cách diễn đạt. |
| c1-2 | Túi khí khoẻ như bóng nhỏ đàn hồi, căng khi hít, xẹp khi thở ra | (kiến thức nền) | Suy ra từ NHLBI: khí phế thũng làm phổi "khó đẩy không khí ra ngoài". Hình ảnh "quả bóng" là ví von. |
| c1-3 | COPD là tình trạng do tổn thương đường thở hoặc các phần khác của phổi; hai dạng chính; nhiều người có cả hai | NHLBI-COPD | "is a condition caused by damage to the airways or other parts of the lung". COPD gồm emphysema và chronic bronchitis; "most people who have COPD have both, to varying degrees" (công cụ báo ý này, không phải nguyên văn). |
| c1-4 | Khí phế thũng: thành túi khí tổn thương, phổi khó đẩy khí ra | NHLBI-COPD | Emphysema "develops when there is damage to the walls between many of the air sacs in the lungs". "Mất độ đàn hồi" là cách diễn đạt của kịch bản (suy ra). |
| c1-5 | Viêm phế quản mạn: niêm mạc kích ứng viêm kéo dài, sưng, nhiều đờm đặc, hẹp lòng ống | NHLBI-COPD | Chronic bronchitis "is caused by repeated or constant irritation and inflammation in the lining of the airways" (công cụ nói thêm: tạo nhiều đờm đặc). "Lòng ống bị hẹp": suy ra. |
| c1-6 | Không khí đi ra khó hơn; thở dốc; phổi làm việc vất vả hơn | NHLBI-COPD | Suy ra từ hai câu trên. |
| c1-7 | CDC: nhóm bệnh nặng dần; NHS: chưa có cách chữa khỏi hẳn, có điều trị giúp dễ chịu hơn | CDC-ABOUT, NHS-MAIN | CDC: "a group of lung diseases that get worse over time". NHS: "There is no cure for chronic obstructive pulmonary disease (COPD)". "Giúp dễ chịu hơn": lời dẫn (NHLBI: "treatments and lifestyle changes … can help"). |

## Chương 2 "Vì sao có COPD"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c2-1 | Hút thuốc là nguyên nhân thường gặp nhất; ba trong bốn người mắc đang hút hoặc từng hút | NHLBI-CAUSES | "Three out of four people who have COPD smoke or used to smoke." |
| c2-2 | Khói thuốc làm tổn thương niêm mạc, thành túi khí qua nhiều năm; không trách ai; nhiều người chỉ thấy triệu chứng khi đã bỏ thuốc lâu | NHLBI-CAUSES, NHLBI-COPD | "Most people who have COPD smoke or used to smoke." Cơ chế: suy ra từ mô tả hai dạng bệnh. Vế "đã bỏ từ lâu mới thấy triệu chứng" là suy ra từ cụm "used to smoke" và việc bệnh tiến triển chậm; **bác sĩ xác nhận**. Câu "không trách ai" là giọng điệu của kênh. |
| c2-3 | Khoảng một phần tư chưa từng hút; toàn cầu thuốc lá liên quan khoảng một nửa số ca | NHLBI-CAUSES, NHLBI-COPD | "Three out of four" (phần còn lại là một phần tư: suy ra). "tobacco is related to just half of all COPD cases" (toàn cầu). |
| c2-4 | Khói thuốc người khác, ô nhiễm không khí, khói bếp củi/than/nhiên liệu trong nhà thiếu thông gió, bụi và hoá chất nghề nghiệp | NHLBI-CAUSES | Công cụ tóm: khói thuốc thụ động, ô nhiễm không khí, "khói từ nấu ăn hoặc sưởi bằng nhiên liệu trong nhà không thông gió", "bụi và hóa chất nơi làm việc". Nguyên văn tiếng Anh chưa có từng chữ. |
| c2-5 | Một số ít do di truyền, thiếu một loại protein bảo vệ phổi; hen từ nhỏ làm tăng nguy cơ; triệu chứng thường từ 40 tuổi | NHLBI-CAUSES | "alpha-1 antitrypsin deficiency can also cause the disease" (NHLBI-COPD); "Examples include smoking in pregnancy or childhood asthma."; "Đa số người mắc COPD bắt đầu có triệu chứng khi từ 40 tuổi trở lên" (công cụ tóm lại). Lời đọc không nêu tên protein. |
| c2-6 | WHO: COPD đứng thứ ba về nguyên nhân tử vong thế giới, khoảng 3,4 triệu ca năm 2023 | WHO-FS | "COPD is the third leading cause of death worldwide, causing 3.4 million deaths in 2023, approximately 6% of all global deaths." (kết quả tìm kiếm trả đoạn này từ fact sheet; **chưa mở trực tiếp**). Bản cũ: 3,23 triệu năm 2019. Bác sĩ xem lại. |
| c2-7 | Bộ Y tế: nghiên cứu dịch tễ học năm 2009 ở Việt Nam, 4,2% người trên 40 tuổi mắc COPD; số đã cũ, COPD không hiếm | BYT-2131 | "Ở Việt Nam, nghiên cứu dịch tễ học của BPTNMT năm 2009 cho thấy tỷ lệ mắc ở người >40 tuổi là 4,2%." |
| c2-8 | COPD bị bỏ sót ở mức cao trên thế giới; nhiều người mắc mà chưa biết | UNDERDX, NHLBI-COPD | UNDERDX (kết quả tìm kiếm, tóm lại): "COPD underdiagnosis is universally high" (tác giả kết luận). NHLBI: "many people … don't know they have it" (công cụ báo ý, tiếng Anh gần đúng). |

## Chương 3 "Những dấu hiệu nên để ý"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c3-1 | Triệu chứng đến chậm, nặng dần; nhiều người tưởng do tuổi hoặc thiếu rèn luyện | NHS-SYM, NHLBI-COPD | NHS: triệu chứng thường xuất hiện từ từ và nặng dần theo thời gian (công cụ tóm). NHLBI: "its symptoms often develop slowly but worsen over time and can limit your ability to do routine activities". Vế "tưởng do tuổi già, thiếu rèn luyện" là lời dẫn của kịch bản. |
| c3-2 | Khó thở khi làm việc trước đây dễ, như đi lên dốc, leo cầu thang | NHS-SYM | "shortness of breath during or after activities you used to do easily, such as walking uphill". "Leo cầu thang" là ví dụ thêm (suy ra). |
| c3-3 | Ho dai dẳng, có đờm; thường là triệu chứng đầu tiên | NHS-SYM, NHLBI-SYM | NHS: "a cough that does not go away and has mucus (phlegm)". NHLBI: ho kéo dài hoặc ho nhiều đờm, "thường là triệu chứng đầu tiên" (công cụ tóm lại). |
| c3-4 | Khò khè, tức/nặng ngực, mệt, hay nhiễm trùng ngực | NHLBI-SYM, NHS-SYM | NHLBI: thở khò khè, tức hoặc nặng ngực, mệt mỏi. NHS: "frequent chest infections". |
| c3-5 | Đi khám nếu ho từ 3 tuần, khó thở khi làm việc nhẹ, hay nhiễm trùng phổi | NHS-MAIN, NHS-DX | "you've been coughing for 3 weeks or more"; NHS-DX: khó thở khi làm việc trước đây không tốn sức; ho từ 3 tuần trở lên; hay bị nhiễm trùng phổi. |
| c3-6 | Không phải ai có dấu hiệu này cũng bị COPD; chỉ bác sĩ chẩn đoán | NHLBI-SYM | "Not everyone who has these symptoms has COPD". |

## Chương 4 "Chẩn đoán bằng cách nào"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c4-1 | Đo chức năng hô hấp là xét nghiệm chính; hít sâu thổi mạnh; đo lượng khí và tốc độ | NHLBI-DX | "The main test for COPD is spirometry."; "measures how much air you breathe out and how fast you can blow air out." |
| c4-2 | Phát hiện bệnh trước khi triệu chứng được nhận ra; có khi hít thuốc mở đường thở rồi đo lại | NHLBI-DX | Công cụ báo: xét nghiệm "có thể phát hiện bệnh trước khi triệu chứng được nhận ra"; hít thuốc mở đường thở rồi làm lại để so sánh trước/sau. Nguyên văn tiếng Anh chưa có. |
| c4-3 | Bộ Y tế: tỉ số FEV1/FVC thấp hơn 0,7, đo sau test giãn phế quản | BYT-2131 | Bảng chẩn đoán phân biệt: "Rối loạn thông khí tắc nghẽn không phục hồi hoàn toàn: FEV1/FVC < 70% sau test hồi phục phế quản". Lời đọc diễn đạt "lượng khí thổi ra trong giây đầu tiên / tổng lượng khí thổi ra". |
| c4-4 | X-quang, cắt lớp không chẩn đoán COPD nhưng tìm bệnh khác; bác sĩ hỏi hút thuốc, nghề nghiệp, tiền sử gia đình | NHLBI-DX, NHS-DX | NHLBI: X-quang "không chẩn đoán được COPD, nhưng giúp tìm các bệnh khác có liên quan"; CT phát hiện khối u, tràn dịch, viêm phổi. NHS: GP hỏi bạn có hút thuốc không và làm nghề gì. "Trong nhà có ai bị bệnh phổi không": NHLBI nêu tiền sử gia đình. Lời đọc không nhắc "khối u". |
| c4-5 | Từ 40 tuổi, đã hút thuốc hoặc hít khói bụi nhiều năm, hay ho/khó thở: hỏi bác sĩ về đo chức năng hô hấp | NHLBI-DX, NHLBI-CAUSES | NHLBI-DX nêu các yếu tố đáng lưu ý (hút thuốc, khói thụ động, ô nhiễm, hoá chất, bụi, khó thở tăng dần, ho kéo dài, tiền sử gia đình). Mốc "40 tuổi" lấy từ NHLBI-CAUSES. Lời khuyên "hỏi bác sĩ" là lời dẫn; **chưa có nguồn khuyến cáo sàng lọc chính thức**. |

## Chương 5 "Điều trị và sống chung với COPD"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c5-1 | Chưa chữa khỏi hẳn; điều trị đúng và đổi thói quen giúp thở dễ hơn, sinh hoạt tốt hơn | NHLBI-COPD, NHS-MAIN | "Although there is no cure, treatments and lifestyle changes such as quitting smoking can help". NHS: "There is no cure for chronic obstructive pulmonary disease (COPD)". "Thở dễ hơn, sinh hoạt tốt hơn": lời dẫn, không hứa kết quả. |
| c5-2 | Bỏ thuốc là điều chính để cải thiện COPD; bác sĩ hỗ trợ bỏ thuốc | NHS-MAIN, NHS-TX | "it's the main thing you can do to improve COPD". "Bác sĩ có thể hỗ trợ": lời dẫn chung (suy ra). Không nêu tên thuốc hỗ trợ bỏ thuốc. |
| c5-3 | Thuốc hít mở rộng đường thở, có loại giảm viêm; bác sĩ quyết định; nhờ chỉ cách dùng ống hít | NHLBI-TX, NHS-TX | "Bronchodilators relax the muscles around your airways, opening them up to help make breathing easier."; "Steroids help reduce the inflammation or swelling in your airways that makes it hard to breathe."; "Ask your provider to show you the correct way to use your inhaler." Không nêu tên thuốc hay liều. |
| c5-4 | Phục hồi chức năng phổi: có người hướng dẫn, gồm tập luyện, học về bệnh, kỹ thuật thở; tập ngoại trú 6–8 tuần, khoảng 3 buổi mỗi tuần, mỗi buổi khoảng 20–30 phút | NHLBI-TX, BYT-2131 | NHLBI: "a supervised program that includes exercise training, health education, and breathing techniques." Bộ Y tế: PHCN hô hấp ngoại trú "bao gồm > 20 buổi tập hay kéo dài 6 – 8 tuần với > 3 buổi tập mỗi tuần hoặc 2 buổi tại cơ sở y tế và 1 buổi tập tại nhà có giám sát. Mỗi buổi tập khoảng 20 - 30 phút". Bản chữ trang đăng lại ghi "> 3 buổi", nhiều khả năng là "≥ 3" bị mất gạch; lời đọc nói "khoảng 3 buổi". |
| c5-5 | Tiêm vắc-xin: cúm mỗi năm; phế cầu cho người COPD từ 19 tuổi (chưa tiêm bao giờ: 1 mũi PCV20 hoặc PCV21; nếu PCV15 thì thêm PPSV23 sau ít nhất 1 năm); RSV 1 mũi cho người COPD từ 50 tuổi; hỏi bác sĩ, hỏi thêm COVID | CDC-FLU, CDC-PCV, CDC-PCV-RISK, CDC-RSV, NHLBI-LIVE | CDC cúm: người mắc bệnh phổi mạn tính (gồm COPD) là nhóm nguy cơ cao, "everyone 6 months and older to get a flu vaccine every year". Phế cầu: "Administer PCV15, PCV20, or PCV21 for all adults 50 years or older"; người 19–49 tuổi mắc bệnh phổi mạn tính (gồm COPD): 1 liều PCV15/20/21, sau PCV15 tiêm PPSV23 ít nhất 1 năm sau. RSV: "Adults ages 50–74 at increased risk" (nêu rõ COPD) và mọi người từ 75 tuổi, 1 liều duy nhất. COVID: NHLBI "getting regular COVID-19, flu, and pneumonia shots". Bộ Y tế (BYT-2131) chỉ ghi "thực hiện theo hướng dẫn của Bộ Y tế" nên dùng số của Mỹ. |
| c5-6 | Tránh khói thuốc, khói bếp, bụi; ô nhiễm ở trong nhà, máy lọc không khí; vận động; ăn rau quả, ngũ cốc nguyên hạt, cá | NHLBI-LIVE | "Stay away from lung irritants"; "Stay indoors when air quality is poor and consider using an air filter."; "physical activity can strengthen the muscles that help you breathe"; "Eating a healthy diet with fresh fruits and vegetables, whole grains, and fish may also help protect your lungs." Lời đọc dùng "có thể giúp bảo vệ" đúng mức độ của nguồn. |
| c5-7 | Một số người cần thở oxy; oxy dễ cháy, không hút thuốc hoặc để lửa; phẫu thuật chỉ cho số ít khi thuốc chưa đủ | NHLBI-TX, NHS-TX | "Oxygen poses a fire risk, so you should never smoke or use flammable materials when using oxygen."; phẫu thuật "usually considered only when serious symptoms don't improve with medicine" (công cụ tóm). NHS: phẫu thuật hiếm khi được áp dụng. Lời đọc không nêu tên kỹ thuật phẫu thuật. |

## Chương 6 "Khi nào đi khám, khi nào cấp cứu"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c6-1 | Đợt bùng phát: triệu chứng đột ngột nặng hơn; thở khó hơn, tức ngực, sốt, ho/khạc đờm nhiều hơn, đờm vàng hoặc xanh | NHLBI-SYM | "can lead to a sudden worsening of symptoms" (flare-up); dấu hiệu: thở khó hơn, tức ngực, sốt, ho/khạc đờm nhiều hơn, đờm vàng hoặc xanh (công cụ tóm). |
| c6-2 | Nguyên nhân hay gặp của đợt bùng phát: nhiễm trùng phổi, cảm lạnh, cúm, khói, mùi nồng, không khí lạnh, ô nhiễm | NHLBI-SYM, NHS-SYM | NHLBI: yếu tố kích hoạt gồm mùi, không khí lạnh, ô nhiễm, cảm lạnh, cúm, nhiễm trùng phổi. NHS: hít phải khói, mùi nồng từ chất tẩy rửa/nước hoa, thời tiết thay đổi. |
| c6-3 | Triệu chứng nặng lên thì gọi bác sĩ; hỏi từ trước kế hoạch xử trí đợt bùng phát; không tự ý dùng thuốc ngoài chỉ định | NHLBI-LIVE, NHLBI-TX | "Call your healthcare provider if you notice that your symptoms are worsening"; "Be sure to discuss a plan with your provider for treating a flare-up". Vế "đừng tự ý dùng thuốc ngoài chỉ định" là lời khuyên chung (suy ra). |
| c6-4 | Gọi cấp cứu khi: khó thở nhiều hoặc không nói nổi; môi/móng tay xanh hoặc xám; lú lẫn; tức ngực, đau lan tay/lưng/cổ/hàm; tim đập rất nhanh | NHLBI-SYM, NHS-SYM | NHLBI (khi gọi 911): khó thở hoặc khó nói; môi hoặc móng tay xanh/xám, "a sign of a low oxygen level in your blood"; không tỉnh táo; nhịp tim rất nhanh. NHS (999/A&E): "you have severe difficulty breathing"; "your lips or skin are turning very pale, blue or grey"; "you feel suddenly confused"; ngực tức/nặng; đau lan sang tay, lưng, cổ hoặc hàm. Số **115** là đường dây cấp cứu ở Việt Nam. |
| c6-5 | Đừng tự chạy xe máy/lái xe nhà đưa đi; gọi xe cấp cứu hoặc nhờ người khác đưa | NHS-MAIN, NHS-SYM | "Do not drive yourself to A&E." Vế "đừng chạy xe máy đưa người bệnh đi" là lời dẫn thích nghi cho Việt Nam (suy ra), cùng ý với V038. |

## Chương 7 "Lời kết"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c7-1 | Nhớ ông cụ leo cầu thang; thở dốc và ho kéo dài không nên bỏ qua vì nghĩ do tuổi | NHS-SYM | Lời dẫn, quay lại cảnh c0-1. |
| c7-2 | Hay ho kéo dài, khó thở khi làm việc nhẹ, từng hút thuốc hoặc hít khói bụi: đi khám, hỏi đo chức năng hô hấp | NHS-DX, NHLBI-DX | Như c3-5 và c4-5. |
| c7-3 | Đã chẩn đoán: dùng thuốc đúng hướng dẫn, tránh khói bụi, tiêm vắc-xin, vận động trong khả năng, nhớ dấu hiệu cấp cứu | NHLBI-LIVE, NHLBI-TX | Như chương 5 và 6. |
| c7-4 | Đang hút thuốc: bỏ thuốc là điều quan trọng nhất; nhờ bác sĩ giúp | NHS-MAIN | "it's the main thing you can do to improve COPD". |
| c7-5 | Chia sẻ cho người thân | Không cần nguồn | |
| c7-6 | Lời kết, khuyến cáo tham khảo, câu Follow | Không cần nguồn | |

## Cần bác sĩ xác nhận

1. **Số liệu WHO** (c2-6: đứng thứ ba, khoảng 3,4 triệu ca năm 2023): lấy qua kết quả tìm kiếm, who.int chặn công cụ đọc (403). Điểm một nguồn.
2. **4,2% người trên 40 tuổi ở Việt Nam** (c2-7): đã đổi sang dẫn Bộ Y tế (QĐ 2131), nghiên cứu năm 2009. Trang WHO Việt Nam nêu số khác (7,1% nam, 1,9% nữ).
3. **Ngưỡng "tỉ số dưới 0,7"** (c4-3): đã đổi sang dẫn Bộ Y tế (QĐ 2131). Câu trong văn bản nằm ở bảng chẩn đoán phân biệt, ghi "test hồi phục phế quản".
4. **"Nhiều người chỉ thấy triệu chứng khi đã bỏ thuốc từ lâu"** (c2-2): suy ra, không phải câu trích.
5. **Tiêm vắc-xin** (c5-5): lịch theo CDC Hoa Kỳ (cúm, phế cầu, RSV). Lịch và loại vắc-xin có ở Việt Nam (PCV20, PCV21, RSV) bác sĩ xác nhận.
6. **Mốc "ho từ 3 tuần trở lên là đi khám"** (c3-5): theo NHS (Anh); có phù hợp thực hành ở Việt Nam?
7. **Lời khuyên "từ 40 tuổi, từng hút thuốc hoặc hít khói bụi nhiều năm, hay ho/khó thở thì hỏi về đo chức năng hô hấp"** (c4-5, c7-2): chưa có nguồn khuyến cáo sàng lọc chính thức; đây là lời dẫn.
8. **Phục hồi chức năng phổi** (c5-4): số theo Bộ Y tế (QĐ 2131) cho chương trình ngoại trú.
9. **Không nêu tên thuốc, liều, tên thuốc hỗ trợ bỏ thuốc; không hứa kết quả điều trị.**

## Ảnh

Ảnh minh hoạ do AI vẽ (khuôn lai, `anh.json`), có thẻ "Ảnh minh họa", không có chữ trên ảnh, không có mặt người bệnh. Bác sĩ duyệt từng ảnh trước khi đăng (`docs/video-anh-ai.md`). Phần còn lại là sơ đồ SVG tự dựng, không cần nguồn.

## Âm thanh

Nhạc chương 0–1 "Odyssey" và chương 2 "Northern Glade" – Kevin MacLeod (incompetech.com), CC BY 4.0: mỗi bài một dòng trong caption. Các bài khác là Mixkit Music Free, không ghi công (`docs/video-nhac-sfx.md`, catalog `video/public/music/danh-muc-nhac.json`). Hiệu ứng: SFX trong catalog (`danh-muc-sfx.json`), không SFX vui quanh cảnh c2-6 và các cảnh về tử vong.

## Thẻ hình sửa ngày 02/01/2027

| Cảnh | Thẻ | Nguồn |
|---|---|---|
| c5-5 | "Cúm: tiêm mỗi năm" | CDC Hoa Kỳ: "Everyone 6 months and older should get a flu vaccine every season" |

## Ghi chú 02/01/2027

- Đã đối chiếu nguyên văn QĐ 2131/QĐ-BYT ngày 14/07/2026 cho c2-7 (4,2%, năm 2009), c4-3 (FEV1/FVC < 70%), c5-4 (6–8 tuần, 20–30 phút) qua bản đăng lại trên trungtamthuoc.com (không phải cổng Bộ Y tế).
- Vắc-xin: Bộ Y tế không nêu lịch cụ thể trong văn bản này nên dùng CDC Hoa Kỳ.
- Không còn dẫn Báo Pháp Luật và GOLD trong lời đọc, hình và caption. Các ghi chép cũ về hai nguồn này ở trên chỉ là lịch sử kiểm nguồn.
