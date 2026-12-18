# V023 "Viêm gan B" (khổ ngang): nguồn số liệu, ảnh và âm thanh

khung: ngang

Ngày truy cập tất cả nguồn: **11/12/2026**, trừ khi ghi khác. Khuôn theo `NGUON.md` của V022 (kịch bản đã duyệt ngày 11/12/2026): mỗi câu hoặc số liệu trong lời đọc có một dòng, kèm nguồn, URL, ngày cập nhật của trang và câu trích nguyên văn (tiếng Anh, đúng chữ trong dấu ngoặc kép). Mã cảnh ở cột đầu trỏ tới `kich-ban-viem-gan-b.md`.

## Quy ước và giới hạn khi kiểm nguồn (đọc trước)

- **Trích nguyên văn** = chuỗi trong dấu ngoặc kép lấy từ trang đã mở thật. **"Tóm tắt"** = công cụ đọc trang chỉ trả lời bằng lời tóm tắt, không có câu trích từng chữ: coi như chưa kiểm từng chữ, cần người duyệt đối chiếu. **"Suy ra"** = kết luận của kịch bản từ các nguồn đã nêu, không có câu nguyên văn nói thẳng.
- **Trang fact sheet của WHO (who.int) và trang Nobel (nobelprize.org, api.nobelprize.org) trả về HTTP 403 khi tải tự động, nên KHÔNG mở được trang gốc.** Không dùng cách vòng. Cách xử lý:
  - Số liệu toàn cầu của WHO lấy từ tài liệu WHO **"Global hepatitis report 2026: Situation and response" (information sheet, 2 trang)**, mở và trích chữ được từ bản PDF đặt trên https://kosovoteam.un.org/sites/default/files/2026-07/Global-hepatitis-report-2026-information-sheet_eng_1.pdf (siêu dữ liệu tệp: sửa lần cuối 24/04/2026). Đây là tài liệu của WHO nhưng không phải trang fact sheet; con số khớp với câu của fact sheet hiện hành mà công cụ tìm kiếm trả về (xem dưới).
  - Câu của fact sheet hiện hành (kết quả tìm kiếm cho thấy bản ngày 10/06/2026, chưa xác nhận được trên trang gốc): "WHO estimates that 240 million people were living with chronic hepatitis B infection in 2024, with 0.9 million new infections each year. In 2024, hepatitis B resulted in an estimated 1.1 million deaths". Mục này chỉ là bằng chứng phụ, chưa phải kiểm trên trang gốc.
  - Khuyến cáo liều sơ sinh "trong 24 giờ" của WHO chỉ có qua kết quả tìm kiếm (fact sheet và tóm tắt văn bản quan điểm WHO 2017). Bản CDC (trang đã mở) khớp ý. **Việc cần làm trước khi dựng: mở trang fact sheet WHO bằng trình duyệt, đối chiếu mục "Prevention" (liều sơ sinh), ngày cập nhật, và số 240 triệu.**
  - Nobel 1976: dùng hai bài tổng quan đã mở (Huzair và Sturdy 2017; Kramvis 2023). Việc ghi "Y học" lấy từ kết quả tìm kiếm của trang Nobel, chưa mở được.
- Ngưỡng, khuyến cáo xét nghiệm và tiêm là của Mỹ (CDC, AASLD) hoặc WHO; chưa đối chiếu hướng dẫn Bộ Y tế Việt Nam (chủ kênh đã quyết không bắt buộc).
- Không có số liệu riêng của Việt Nam trong lời đọc. Các số liệu Việt Nam đã kiểm nhưng không dùng nằm ở mục cuối.

## Quyết định của chủ kênh (11/12/2026)

- **Số liệu WHO đã duyệt:** 240 triệu người nhiễm mạn năm 2024; khoảng 5% dân số khu vực Tây Thái Bình Dương; 27% đã được chẩn đoán. Việc mở trang fact sheet WHO gốc (đang 403 khi tải tự động) vẫn chưa làm được; nguồn dùng là tài liệu WHO Global hepatitis report 2026.
- **Hôn không lây** (c4-4) theo khuyến cáo của CDC: đã duyệt. Ghi chú về nước bọt trong dòng c4-4 giữ lại để người duyệt biết.
- **Tỉ lệ thành mạn tính ở trẻ** (c3-3, người lớn khoảng 5%, trẻ 1 đến 5 tuổi 30 đến 50%, sơ sinh tới 90%) theo CDC Pink Book: đã duyệt.
- **Mức khẩn Chương 7** ("đến cơ sở y tế ngay, nặng thì gọi 115", c7-4, c7-5): chấp nhận.
- **Bỏ số liệu riêng của Việt Nam.** Lời đọc chỉ giữ câu "Tây Thái Bình Dương, nơi có Việt Nam, khoảng 5%" (c1-4); các số Việt Nam đã kiểm (ung thư gan GLOBOCAN, tỉ lệ nhiễm mô hình hoá) nằm ở mục "Dữ kiện đã kiểm nhưng không đưa vào lời đọc" và không dùng.
- **Tầm soát ung thư gan** (c6-8 đến c6-10) giữ nguyên ở Chương 6; sẽ làm một tập riêng về sau.
- **Không dùng ảnh tư liệu Blumberg.** Cảnh c2-1 dùng hình minh hoạ giọt máu; thẻ tên chỉ ghi "Baruch Blumberg".
- **Nguồn quốc tế (WHO, CDC, AASLD, NIDDK...) là đủ**, không bắt buộc đối chiếu hướng dẫn Bộ Y tế Việt Nam.
- **Ngày đăng dự kiến:** 30/01/2027 (`post.json`).

## Danh sách nguồn chính

| Viết tắt | Nguồn | URL | Cập nhật / năm |
|---|---|---|---|
| WHO-GHR26 | WHO, Global hepatitis report 2026, information sheet | https://kosovoteam.un.org/sites/default/files/2026-07/Global-hepatitis-report-2026-information-sheet_eng_1.pdf | tệp sửa 24/04/2026; số liệu năm 2024 |
| WHO-FS | WHO, Hepatitis B fact sheet (KHÔNG mở được, chỉ qua tìm kiếm) | https://www.who.int/news-room/fact-sheets/detail/hepatitis-b | tìm kiếm cho thấy 10/06/2026 |
| CDC-About | CDC, About Hepatitis B | https://www.cdc.gov/hepatitis-b/about/index.html | rà soát 10/11/2026 |
| CDC-Clin | CDC, Clinical Overview of Hepatitis B | https://www.cdc.gov/hepatitis-b/hcp/clinical-overview/index.html | rà soát 02/11/2026 |
| CDC-Test | CDC, Hepatitis B Testing | https://www.cdc.gov/hepatitis-b/testing/index.html | rà soát 02/11/2026 |
| CDC-Dx | CDC, Diagnosis and Testing (dành cho nhân viên y tế) | https://www.cdc.gov/hepatitis-b/hcp/diagnosis-testing/index.html | trang không nêu ngày |
| CDC-Vax | CDC, Hepatitis B Vaccination | https://www.cdc.gov/hepatitis-b/vaccination/index.html | rà soát 05/11/2026 |
| CDC-Care | CDC, Clinical Care of Hepatitis B | https://www.cdc.gov/hepatitis-b/hcp/clinical-care/index.html | rà soát 09/11/2026 |
| CDC-Pink | CDC, Pink Book, chương 10 Hepatitis B (ấn bản 14, 2021) | https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-10-hepatitis-b.html | trang ghi 09/05/2024; chính trang nói khuyến cáo tiêm có thể đã cũ |
| CDC-Global | CDC, Fast Facts: Global Hepatitis B Vaccination | https://www.cdc.gov/global-hepatitis-b-vaccination/data-research/index.html | trang ghi 30/07/2024 |
| NIDDK-HBV | NIDDK, Hepatitis B | https://www.niddk.nih.gov/health-information/liver-disease/viral-hepatitis/hepatitis-b | rà soát 12/2024 |
| NIDDK-VH | NIDDK, What Is Viral Hepatitis? | https://www.niddk.nih.gov/health-information/liver-disease/viral-hepatitis/what-is-viral-hepatitis | rà soát 12/2024 |
| NIDDK-Cir | NIDDK, Cirrhosis (Symptoms & Causes; Definition & Facts) | https://www.niddk.nih.gov/health-information/liver-disease/cirrhosis/symptoms-causes | rà soát 06/2023 |
| ML-HBV | MedlinePlus, Hepatitis B | https://medlineplus.gov/ency/article/000279.htm | rà soát 13/01/2026 |
| ML-Cir | MedlinePlus, Cirrhosis | https://medlineplus.gov/ency/article/000255.htm | rà soát 13/01/2026 |
| ML-ALT | MedlinePlus, ALT blood test | https://medlineplus.gov/lab-tests/alt-blood-test/ | cập nhật 05/11/2024 |
| AASLD-HCC | Singal AG và cs., AASLD Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma, Hepatology 2023 (DOI 10.1097/HEP.0000000000000466) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10663390/ | 12/2023 |
| AASLD-HBV | Terrault NA và cs., AASLD 2018 Hepatitis B Guidance, Hepatology 2018;67:1560-1599 | https://pmc.ncbi.nlm.nih.gov/articles/PMC5975958/ | 2018 |
| CASL | Canadian Association for the Study of the Liver và AMMI Canada, The Management of Chronic Hepatitis B: 2025 Guidelines Update, Canadian Liver Journal 2025;8(2):368-401 (DOI 10.3138/canlivj-2025-0012-e) | https://pmc.ncbi.nlm.nih.gov/articles/PMC12269321/ | 05/2025 |
| CHANG15 | Chang MH, Chen DS. Prevention of Hepatitis B. Cold Spring Harb Perspect Med 2015;5(3):a021493 | https://pmc.ncbi.nlm.nih.gov/articles/PMC4355249 | 2015 |
| HUZAIR17 | Huzair F, Sturdy S. Biotechnology and the transformation of vaccine innovation: The case of the hepatitis B vaccines 1968-2000. Stud Hist Philos Biol Biomed Sci 2017;64:11-21 | https://pmc.ncbi.nlm.nih.gov/articles/PMC5541201 | 2017 |
| KRAMVIS23 | Kramvis A, Mammas IN, Spandidos DA. Exploring the optimal vaccination strategy against hepatitis B virus in childhood (Review). Biomed Rep 2023;19:48 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10293880 | 2023 |

## Chương 0 "Mở đầu"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c0-1 | Hàng trăm triệu người mang bệnh, phần lớn không biết | WHO-GHR26 | "Of the 240 million people with HBV infection in 2024, only 27% had been diagnosed". Suy ra: "không hề biết" tương đương "chưa được chẩn đoán" (73%). |
| c0-2 | Thường không có triệu chứng nhiều năm | CDC-About; NIDDK-HBV | CDC: "Many people infected with hepatitis B virus won't experience symptoms." NIDDK: "most people with chronic hepatitis B have few symptoms until complications" (câu tiếp: "which could be decades after they were infected."). |
| c0-2 | Có cách phòng ngừa hiệu quả | CDC-About; CDC-Vax | "The best way to prevent hepatitis B is by getting vaccinated." ; "Hepatitis B vaccine is safe and effective." |
| c0-2 | Cách phát hiện khá đơn giản (xét nghiệm máu) | CDC-Test; NIDDK-HBV | CDC: "CDC recommends HBV screening at least once during a lifetime for all adults 18 and older." NIDDK: "Doctors diagnose hepatitis B based on your medical and family history, a physical exam, and blood tests." Suy ra: "khá đơn giản" là diễn đạt của kịch bản. |
| c0-3, c0-4 | Lời dẫn | Không cần nguồn | Lời dẫn của kịch bản, cùng mẫu V022. |

## Chương 1 "Viêm gan B là gì"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c1-1 | Nhiễm trùng do virus viêm gan B làm gan viêm và tổn thương | NIDDK-HBV; CDC-About | NIDDK: "Hepatitis B is a viral infection that causes liver inflammation and damage." CDC: "Hepatitis B is a vaccine-preventable liver infection caused by HBV." |
| c1-2 | Thể cấp: ngắn hạn, trong 6 tháng đầu sau tiếp xúc | CDC-About | "Acute hepatitis B is a short-term illness that occurs within the first 6 months after exposure to HBV." |
| c1-3 | Thể mạn: virus ở lại, có thể kéo dài suốt đời | CDC-About; NIDDK-VH | CDC: "Acute hepatitis B can lead to a lifelong infection known as chronic hepatitis B." NIDDK: "Chronic hepatitis occurs when the hepatitis virus stays in your body and doesn't go away." |
| c1-4 | Năm 2024 khoảng 240 triệu người sống chung với viêm gan B mạn | WHO-GHR26; WHO-FS (chỉ tìm kiếm) | WHO-GHR26: "Of the 240 million people with HBV infection in 2024". WHO-FS (tìm kiếm, chưa kiểm gốc): "WHO estimates that 240 million people were living with chronic hepatitis B infection in 2024". |
| c1-4 | Khu vực Tây Thái Bình Dương, khoảng 5% dân số mang virus | WHO-GHR26 | "...where about 5% of the population in the Western Pacific and 5% of the population in the African Regions, have chronic HBV infection" (đứng sau "70% are in the WHO Western Pacific and African Regions"). Việt Nam thuộc khu vực Tây Thái Bình Dương của WHO là kiến thức chung (bài Lancet Reg Health West Pac 2026 về khu vực này có hàng riêng cho Viet Nam). Đây là số của khu vực, không phải của Việt Nam. |
| c1-5 | Bệnh có thể phòng ngừa, theo dõi, điều trị | WHO-GHR26; CDC-About | WHO-GHR26: "Although both infections are preventable and treatable" (nói về HBV và HCV). CDC: "The best way to prevent hepatitis B is by getting vaccinated." Suy ra: "theo dõi" ghép từ CDC-Care. |

## Chương 2 "Lịch sử"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c2-1 | Năm 1965, Blumberg công bố một kháng nguyên lạ, tìm thấy trong máu của một người bản địa Úc | HUZAIR17; CHANG15; CDC-Pink | HUZAIR17: Blumberg "published a paper detailing the identification of a previously unknown antigen in blood taken from an Aboriginal Australian" (1965). CHANG15: "In 1965, Baruch S. Blumberg reported a "new" antigen, the Australia antigen, in sera of patients with leukemia." CDC-Pink: "Australia antigen, later called hepatitis B surface antigen (HBsAg), was first described in 1965". Lưu ý: hai bài đã mở nêu mẫu máu khác nhau (người bản địa Úc, bệnh nhân bạch cầu); lời đọc chỉ dùng mẫu người bản địa Úc (HUZAIR17). Kết quả tìm kiếm (chưa mở được bản gốc) nêu Britannica ghi 1963 cho lúc phát hiện, 1965 là năm công bố. Suy ra: "vì thế được gọi là kháng nguyên Úc" (tên "Australia antigen" có trong CHANG15, CDC-Pink; lý do đặt tên là suy ra, Nobel lecture chưa mở được). |
| c2-2 | Về sau nhận ra gắn chặt với một tác nhân gây viêm gan do virus | CHANG15 | Blumberg "later discovered that the antigen is closely associated with a causal agent of viral hepatitis." |
| c2-3 | Chính là lớp vỏ ngoài của virus, nay gọi là HBsAg; xét nghiệm then chốt để biết ai đang nhiễm | CDC-Pink; Nobel (qua tìm kiếm); CDC-Dx | CDC-Pink: "Australia antigen, later called hepatitis B surface antigen (HBsAg), was first described in 1965". Nobel, bản ghi từ kết quả tìm kiếm, chưa mở trang gốc: "Australia antigen, now called HBs-antigen (s for surface) has been shown to represent the outmost structure of the virus". CDC-Dx (tóm tắt, không từng chữ): HBsAg dương tính nghĩa là người đó đang có thể lây. Cần người duyệt kiểm "lớp vỏ ngoài" trên trang Nobel. |
| c2-4 | Năm 1976 Blumberg được trao giải Nobel Y học | HUZAIR17; KRAMVIS23; Nobel (qua tìm kiếm) | HUZAIR17: "This was cutting-edge research into a previously unknown pathogen, for which Blumberg was awarded the Nobel Prize in 1976." KRAMVIS23: Blumberg "won the 1976 Nobel Prize". Lĩnh vực "Y học": từ kết quả tìm kiếm của nobelprize.org ("Nobel Prize in Physiology or Medicine 1976"), chưa mở được trang gốc. |
| c2-5 | Ông và đồng nghiệp nghĩ ra cách tinh chế kháng nguyên từ huyết tương người mang virus, mở đường cho vắc-xin | HUZAIR17; CHANG15 | HUZAIR17: "Instead, Blumberg and Millman devised a method for purifying HBsAg from the plasma of hepatitis B carriers." CHANG15: "A highly purified and inactivated vaccine was made of HBsAg from HBV carrier plasma." Lời đọc không nêu tên Millman (nguồn đã mở chỉ có họ). |
| c2-6 | Vắc-xin huyết tương được cấp phép ở Mỹ năm 1981; từ 1986 vắc-xin tái tổ hợp (nấm men) dần thay thế | CDC-Pink; CHANG15; HUZAIR17 | CDC-Pink: "A plasma-derived Hepatitis B (HepB) vaccine was first licensed for use in the United States in 1981." ; "Recombinant HepB vaccines replaced plasma-derived HepB vaccines beginning in 1986." CHANG15: "The plasma-derived vaccine was approved by the Food and Drug Administration (FDA) in 1981." ; "The recombinant vaccine was produced by expressing the HBsAg gene in the yeast Saccharomyces cerevisiae". HUZAIR17: "the vaccine was approved in the US in 1981 and launched under the trade name Heptavax-B in 1982." |
| c2-7 | Từ phát hiện đến vắc-xin đầu tiên, chưa đầy hai mươi năm | CDC-Pink | Suy ra: 1965 đến 1981 là 16 năm. |

## Chương 3 "Cơ chế"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c3-1 | Diễn tiến phụ thuộc nhiều vào tuổi nhiễm | CDC-Pink | Xem c3-2, c3-3. |
| c3-2 | Người lớn: khoảng 95% hồi phục hoàn toàn; nguy cơ mạn khoảng 5% | CDC-Clin; CDC-Pink | CDC-Clin: "approximately 95% of infected adults recover completely from acute HBV infection". CDC-Pink: "The risk of acquiring chronic HBV infection when infected during adulthood is approximately 5%." |
| c3-3 | Trẻ 1 đến 5 tuổi: 30 đến 50% thành mạn; sơ sinh nhiễm từ mẹ: tới 90% | CDC-Pink; CDC-Clin; CDC-Global | CDC-Pink: "Of children who become infected with HBV between age 1 and 5 years, 30% to 50% become chronically infected." ; "As many as 90% of infants who acquire HBV infection from their mothers at birth or in infancy become chronically infected." CDC-Clin: "Approximately 90% of infected infants" và "30% of children infected between 1-5 years" (trang này ghi 30%, không phải 30 đến 50%). CDC-Global: "If not vaccinated, 9 out of 10 infants infected with the hepatitis B virus at birth will develop chronic HBV infections." Lưu ý: WHO-FS (chỉ tìm kiếm) ghi khoảng 95% khi nhiễm lúc sơ sinh và nhỏ, dưới 5% ở người lớn; kịch bản dùng số của CDC vì mở được trang gốc. |
| c3-4 | Cấp và mạn đều có thể không triệu chứng; triệu chứng thường gặp | CDC-About; ML-HBV | CDC: "Many people infected with hepatitis B virus won't experience symptoms." ML-HBV: "You may have no symptoms." Danh sách triệu chứng (mệt, chán ăn, buồn nôn, nước tiểu sẫm, vàng da, sốt, đau khớp): tóm tắt trang CDC-About và ML-HBV (không trích từng chữ); lời đọc đã bỏ sốt và đau khớp. |
| c3-5 | Viêm gan B mạn im lặng nhiều năm đến hàng chục năm cho tới khi có biến chứng | NIDDK-HBV | "most people with chronic hepatitis B have few symptoms until complications" develop, "which could be decades after they were infected." |
| c3-6 | Gan viêm kéo dài, mô lành bị thay bằng mô sẹo là xơ gan | NIDDK-HBV; NIDDK-Cir | NIDDK-HBV: "scar tissue replaces healthy liver tissue". NIDDK-Cir: "Cirrhosis is a condition in which the liver is scarred and permanently damaged." |
| c3-6 | Khoảng 15 đến 25% người nhiễm mạn phát triển bệnh gan mạn, có xơ gan | CDC-Clin; CDC-Pink | CDC-Clin: "Approximately 15%-25% of people with chronic infection develop chronic liver disease, including cirrhosis". CDC-Pink (tóm tắt): khoảng 25% người nhiễm từ nhỏ và 15% người nhiễm khi lớn chết sớm vì xơ gan hoặc ung thư gan; dòng này không đưa vào lời đọc để giữ giọng trấn an. |
| c3-7 | Ung thư gan cũng có thể xuất hiện ở người viêm gan B mạn chưa xơ gan | AASLD-HCC; ML-HBV | AASLD-HCC bảng 1 liệt kê "Non-cirrhotic chronic hepatitis B" (tỉ lệ mới mắc "≥ 0.2% per year") là nhóm cần giám sát. ML-HBV: "There is a much higher rate of liver cancer in people who have chronic hepatitis B." Suy ra: câu "cũng có thể xuất hiện ở người chưa xơ gan" là cách nói của kịch bản dựa trên bảng 1. |
| c3-8 | Có cách theo dõi để phát hiện sớm; phát hiện sớm tăng cơ hội điều trị hiệu quả | NIDDK-HBV | "Finding cancer at an early stage improves the chance of curing the cancer." Lời đọc nói nhẹ hơn ("điều trị hiệu quả"), không hứa chữa khỏi. |

## Chương 4 "Nguyên nhân và lây truyền"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c4-1 | Lây khi máu hoặc dịch cơ thể của người nhiễm vào cơ thể người chưa nhiễm | CDC-Clin; CDC-About | CDC-Clin: "blood, semen or other body fluids from a person infected with the virus enters the body of someone who is uninfected." CDC-About: "HBV is contagious and spreads through contact with infected blood and body fluids." |
| c4-2 | Từ mẹ sang con lúc sinh; quan hệ tình dục không an toàn | CDC-Clin; NIDDK-HBV | CDC-Clin (đường chính): "Childbirth." "Sexual contact." "Sharing contaminated needles, syringes, or other equipment used to inject drugs." NIDDK: mẹ sang con lúc sinh, quan hệ không bảo vệ (tóm tắt). |
| c4-3 | Dùng chung kim tiêm; dụng cụ dính máu (kim đâm, dao cạo, bàn chải đánh răng, dụng cụ xăm, xỏ khuyên không vô trùng) | CDC-Clin; NIDDK-HBV | CDC-Clin (đường ít gặp hơn): "Needlesticks or other sharp instrument injuries." "Sharing items such as razors or toothbrushes." NIDDK-HBV: dụng cụ xăm và xỏ khuyên không vô trùng (tóm tắt, không từng chữ; cần kiểm lại). Cách gộp "bốn đường lây" là sắp xếp của kịch bản. |
| c4-4 | KHÔNG lây qua ăn chung, uống chung, chén đũa, bắt tay, ôm, hôn, ho, hắt hơi | CDC-About; NIDDK-HBV; AASLD-HBV | CDC: "Although HBV can be found in saliva, it is not spread through kissing or sharing utensils." ; "not spread through sneezing, coughing, hugging, breastfeeding, or food or water." AASLD-HBV (người HBsAg dương tính): "Can share food and utensils and kiss others." NIDDK (tóm tắt): không lây qua ho hắt hơi, ôm, bắt tay, dùng chung đồ ăn thức uống, ngồi cạnh. Lưu ý duyệt: WHO-FS (chỉ tìm kiếm) liệt kê nước bọt trong các dịch cơ thể có thể mang virus; kịch bản theo CDC và AASLD đã mở. |
| c4-5 | Người mang virus vẫn ăn cơm cùng gia đình, ôm con, bắt tay bạn bè; không ai đáng bị xa lánh | Như c4-4 | Suy ra từ c4-4. Câu "không ai đáng bị xa lánh" là thông điệp của kịch bản, không cần nguồn. |
| c4-6 | Người thân sống chung nên xét nghiệm và tiêm vắc-xin nếu chưa có miễn dịch | AASLD-HBV | "Anti-HBs–negative screened persons should be vaccinated." Tóm tắt (không từng chữ): người tiếp xúc tình dục và cùng nhà âm tính với HBsAg và anti-HBs nên được tiêm. |
| c4-7 | Không phải lỗi của ai; nhiều người nhiễm từ lúc mới sinh | CDC-Pink; WHO-GHR26 | CDC-Pink: "As many as 90% of infants who acquire HBV infection from their mothers at birth or in infancy become chronically infected." WHO-GHR26: "In highly endemic areas, most chronic HBV infections occur in children aged under 5 years, either through mother-to-child transmission at birth or horizontal transmission in childhood". "Không phải lỗi của ai" là thông điệp của kịch bản. |

## Chương 5 "Chẩn đoán"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c5-1 | Vì có thể không triệu chứng, xét nghiệm máu là cách để biết chắc | CDC-Clin; NIDDK-HBV | CDC-Clin: "People with hepatitis B often do not have symptoms." NIDDK: "Doctors diagnose hepatitis B based on your medical and family history, a physical exam, and blood tests." Suy ra: yêu cầu ban đầu là nói xét nghiệm là cách "duy nhất"; nguồn không nói "duy nhất" nên lời đọc dùng "cách để biết chắc". |
| c5-2 | Ba xét nghiệm làm cùng lúc; HBsAg dương tính là đang có virus, có thể lây | CDC-Clin; CDC-Dx; AASLD-HBV; CASL | CDC-Clin: "When conducting serologic testing for HBV infection for the first time, include three HBV seromarkers." AASLD-HBV: "Screening should be performed using both HBsAg and anti-HBs." CASL: "Screening should be conducted using a triple panel including testing for HBsAg, anti-HBs, and anti-HBc." CDC-Dx (tóm tắt, cần kiểm từng chữ): HBsAg dương tính nghĩa là đang có thể lây. Ghi chú: AASLD-HBV không coi anti-HBc là xét nghiệm sàng lọc thường quy ("Screening for anti-HBc to determine prior exposure is not routinely recommended."), CDC và CASL khuyến cáo bộ ba; lời đọc theo CDC. |
| c5-3 | anti-HBs dương tính: đã khỏi hoặc đã được bảo vệ nhờ vắc-xin | CDC-Dx | Tóm tắt (không từng chữ): anti-HBs dương tính thường nghĩa là hồi phục sau nhiễm hoặc tiêm vắc-xin thành công. |
| c5-4 | anti-HBc dương tính: từng hoặc đang nhiễm; người chỉ tiêm vắc-xin không có | CDC-Dx | Tóm tắt (không từng chữ): total anti-HBc tồn tại suốt đời, cho biết nhiễm trước đó hoặc đang nhiễm, không cho biết thời điểm; người miễn dịch nhờ vắc-xin không có. |
| c5-5 | Xem cùng nhau mới phân biệt đang nhiễm, đã khỏi, miễn dịch nhờ vắc-xin, chưa miễn dịch | CDC-Dx | Tóm tắt (không từng chữ): mỗi dấu ấn trả lời một câu hỏi; ba dấu ấn cùng nhau phân biệt nhiễm cấp, mạn, đã khỏi, miễn dịch do vắc-xin, và dễ nhiễm. Bảng kết quả trên trang CDC là nguồn để hình dựng (cần mở lại để dựng đúng). |
| c5-6 | Nếu đang nhiễm: đo lượng virus (HBV DNA), thử men gan, có thể siêu âm gan | NIDDK-HBV; CASL; ML-ALT; ML-HBV | NIDDK-HBV: xét nghiệm máu cho biết nhiễm cấp hay mạn và "the amount of virus"; chăm sóc mạn có thể dùng đo độ cứng gan, siêu âm hoặc hiếm khi sinh thiết (tóm tắt). CASL: "Quantitative HBV DNA testing is recommended to monitor treatment response." ML-ALT: "High levels of ALT in your blood may be a sign of a liver injury or disease." ML-HBV mô tả xét nghiệm tải lượng virus (tóm tắt). |
| c5-7 | Mọi người từ 18 tuổi xét nghiệm ít nhất một lần; phụ nữ mang thai ở mỗi lần mang thai | CDC-Test | "CDC recommends HBV screening at least once during a lifetime for all adults 18 and older." ; "CDC recommends HBV screening for all pregnant women during each pregnancy, preferably in the first trimester." (lời đọc bỏ "tốt nhất trong ba tháng đầu") |
| c5-8 | Chưa miễn dịch thì được tư vấn tiêm; đang nhiễm là lúc bắt đầu theo dõi | AASLD-HBV; CDC-Care | AASLD-HBV: "Anti-HBs–negative screened persons should be vaccinated." CDC-Care: "People with chronic hepatitis B should be under the care of a clinician with expertise in managing hepatitis B." Câu "không phải dấu chấm hết" là thông điệp của kịch bản. |

## Chương 6 "Xử lý và phòng ngừa"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c6-1 | Phòng ngừa tốt nhất là vắc-xin; cần đủ các mũi | CDC-About | "The best way to prevent hepatitis B is by getting vaccinated." ; people need "all shots in the series to be fully protected." |
| c6-2 | Sơ sinh: WHO khuyến cáo liều đầu càng sớm càng tốt, trong 24 giờ | WHO-FS (chỉ tìm kiếm); CDC-Global | WHO-FS, bản ghi từ kết quả tìm kiếm, chưa kiểm trang gốc: "All babies should receive the hepatitis B vaccine as soon as possible after birth (within 24 hours)." Tóm tắt WHO position paper 2017 (tìm kiếm): "ideally within 24 hours". CDC-Global (đã mở): "Vaccination within 24 hours of birth followed by 2 to 3 additional doses". **Cần mở trang WHO để kiểm.** |
| c6-3 | Sau đó thêm 2 hoặc 3 liều, cách ít nhất 4 tuần; liều đầu sớm giúp ngăn lây mẹ sang con | WHO-FS (chỉ tìm kiếm); CDC-Global | WHO-FS (tìm kiếm): "This is followed by two or three doses of hepatitis B vaccine at least four weeks apart." CDC-Global (tóm tắt): liều trong 24 giờ sau sinh giúp ngăn lây từ mẹ sang con. |
| c6-4 | Mẹ mang virus: có thể thêm biện pháp bảo vệ cho bé ngay sau sinh và thuốc kháng virus cho mẹ khi cần | CDC-Pink; AASLD-HBV; CDC-Care; WHO-FS (tìm kiếm) | CDC-Pink: "Infants born to mothers who are HBsAg-positive should receive the HepB vaccine birth dose and HBIG within 12 hours of birth." AASLD-HBV: "Newborns of HBV-infected mothers should receive HBIG and HBV vaccine at delivery". CDC-Care: AASLD recommends "giving pregnant patients with HBV DNA levels greater than 200,000 IU/ML antiviral therapy". Lời đọc không nêu tên chế phẩm, mốc 12 giờ hay ngưỡng. |
| c6-5 | Người lớn: CDC khuyến cáo 19 đến 59 tuổi chưa tiêm, và từ 60 tuổi nếu có yếu tố nguy cơ; hỏi bác sĩ | CDC-Vax | CDC khuyến cáo tiêm cho "All infants," trẻ em và thanh thiếu niên "younger than 19 who have not been vaccinated," người lớn 19 đến 59, và người từ 60 tuổi có yếu tố nguy cơ; người từ 60 tuổi không có yếu tố nguy cơ "may be" tiêm (tóm tắt). |
| c6-6 | Mạn: không phải ai cũng cần thuốc; bác sĩ quyết định; thuốc kháng virus giúp giảm lượng virus và nguy cơ xơ gan, ung thư gan | CDC-Care; NIDDK-HBV; ML-HBV | CDC-Care: "not every person with chronic hepatitis needs medication, and the drugs may cause side effects in some patients." NIDDK: "If blood tests show that hepatitis B could be causing liver damage, doctors may prescribe antiviral medicines." ML-HBV: "Some people with chronic hepatitis B may be treated with antiviral medicines." Phần "giảm nguy cơ xơ gan và ung thư gan": ML-HBV (tóm tắt, không từng chữ); cần kiểm lại. Lời đọc không nêu tên thuốc. |
| c6-7 | Thuốc kiểm soát bệnh, thường chưa chữa khỏi hẳn; không tự ý ngừng thuốc | CDC-Care; NIDDK-HBV; WHO-FS (tìm kiếm) | CDC-Care: "Although treatment is not considered curative," (câu bị cắt). NIDDK (tóm tắt): người bệnh không nên ngừng thuốc kháng virus khi chưa hỏi bác sĩ; cần kiểm lại. WHO-FS (tìm kiếm): "Most people who start hepatitis B treatment must continue it for life." |
| c6-8 | Mạn cần theo dõi định kỳ, kể cả khi đang dùng thuốc; AASLD khuyến cáo siêu âm gan kết hợp xét nghiệm máu AFP, khoảng 6 tháng một lần | AASLD-HCC; CASL; CDC-Clin | AASLD-HCC: "AASLD recommends HCC surveillance using a combination of liver ultrasound and AFP." ; "HCC surveillance should be performed at semiannual (approximately every 6 months) intervals." CASL (không phải AASLD hay EASL): "HCC surveillance is recommended even in patients who are on antiviral therapy due to residual risk." CDC-Clin: "link these patients to care with regular monitoring to prevent liver damage and/or hepatocellular carcinoma." Ghi chú: AASLD-HBV 2018 ghi "with or without alpha-fetoprotein every 6 months"; bản HCC 2023 mới hơn ghi kết hợp siêu âm và AFP, lời đọc theo 2023. |
| c6-9 | Nhóm cần tầm soát: xơ gan mọi tuổi; nam trên 40 và nữ trên 50 từ vùng bệnh phổ biến, trong đó có châu Á; người thân bậc một từng bị ung thư gan | AASLD-HCC; AASLD-HBV; CASL | AASLD-HCC bảng 1: "Child-Pugh A-B cirrhosis, any etiology"; "Man from endemic country": "age > 40 y"; "Woman from endemic country": "age > 50 y"; cũng nêu tiền sử gia đình ung thư gan. AASLD-HBV: "Asian or African American men over 40 years and Asian women over 50 years of age." ; cirrhosis: "screened with US examination with or without alpha-fetoprotein every 6 months". Người thân bậc một: AASLD-HBV (tóm tắt) "first-degree relative who had HCC". CASL: "All patients with cirrhosis, irrespective of age (even those who clear HBsAg)." Suy ra: Việt Nam thuộc "vùng bệnh phổ biến" dựa trên số của WHO cho khu vực (c1-4) và chữ "Asian" của AASLD-HBV; cần bác sĩ xác nhận. Lời đọc không nêu điểm PAGE-B mà AASLD-HCC cũng dùng, và không nêu nhóm gốc châu Phi. |
| c6-10 | Siêu âm một mình có thể bỏ sót nên cần kèm xét nghiệm máu; nhóm nào do bác sĩ quyết định | AASLD-HCC | "sensitivity and specificity of ultrasound alone for early-stage HCC detection is only 53%" ; "AASLD recommends HCC surveillance using a combination of liver ultrasound and AFP." Số 53% và 63% (thêm AFP) không đưa vào lời đọc. |

## Chương 7 "Khi nào cần đi khám hoặc cấp cứu"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c7-1 | Dẫn | Không cần nguồn | Cùng mẫu V022 ("hai tình huống"). |
| c7-2, c7-3 | Phơi nhiễm khi chưa tiêm: đi khám sớm, tốt nhất trong 24 giờ; tiêm vắc-xin, có thể kèm kháng thể, nếu sớm có thể giúp ngăn nhiễm | CDC-Pink; ML-HBV | CDC-Pink (phơi nhiễm ngoài nghề nghiệp, chưa tiêm): "as soon as possible after exposure (preferably within 24 hours)." ML-HBV (tóm tắt): vắc-xin hoặc mũi kháng thể có thể giúp nếu tiêm trong 24 giờ sau phơi nhiễm. Lời đọc không nêu liều, tên chế phẩm hay lịch. |
| c7-4 | Đã mang virus hoặc xơ gan: vàng da vàng mắt mới hoặc nặng nhanh, bụng chướng nhanh, lú lẫn, nôn ra máu hoặc đi ngoài ra máu: đừng chờ hẹn tái khám | ML-Cir | Mục "When to Contact a Medical Professional" (tên mục do công cụ đọc trang gán): "Rectal bleeding, vomiting blood, or blood in the urine." ; "Confusion or a change in alertness, or it gets worse." ; "Abdominal swelling or ascites that is new or suddenly becomes worse." ; "Yellowing skin or eyes (jaundice) that is new or gets worse quickly." Suy ra: mức độ "đừng chờ hẹn tái khám" và "xơ gan do viêm gan B" ghép từ ML-Cir và NIDDK-Cir (nêu viêm gan B mạn là nguyên nhân thường gặp: "long-term, or chronic, infection with the hepatitis C or hepatitis B viruses."). Cần bác sĩ duyệt mức khẩn. |
| c7-5 | Đến cơ sở y tế ngay; nặng thì gọi cấp cứu 115 | Kiến thức chung | Số 115 là số cấp cứu ở Việt Nam, kiến thức chung (như V022). Mức "đến ngay" là suy ra từ c7-4; kết quả tìm kiếm cho thấy Harvard Health khuyên chăm sóc y tế ngay khi nôn ra máu hoặc phân đen ở người xơ gan (chưa mở trang gốc). |
| c7-6 | Chưa xét nghiệm hay tiêm, hoặc có mệt kéo dài, chán ăn, vàng da, nước tiểu sẫm: hỏi bác sĩ | ML-HBV; CDC-About | ML-HBV (tóm tắt): liên hệ nhân viên y tế nếu có triệu chứng viêm gan B, hoặc thuộc nhóm nguy cơ cao mà chưa tiêm vắc-xin. CDC-About: triệu chứng gồm "dark urine, fatigue" (tóm tắt), chán ăn, vàng da. |

## Chương 8 "Kết"

| Cảnh | Trong lời | Nguồn | Câu trích nguyên văn |
|---|---|---|---|
| c8-1 | Năm 1965 mới phát hiện kháng nguyên lạ; nay có xét nghiệm, vắc-xin, thuốc kháng virus, cách theo dõi | CHANG15; CDC-Pink; AASLD-HCC | Xem c2-1, c6-6, c6-8. |
| c8-2 | Theo WHO, trong 240 triệu người nhiễm năm 2024, chỉ khoảng 27% được chẩn đoán | WHO-GHR26 | "Of the 240 million people with HBV infection in 2024, only 27% had been diagnosed". |
| c8-3 | Chưa xét nghiệm hay tiêm thì hỏi bác sĩ; một lần xét nghiệm máu là bước đầu | CDC-Test; CDC-Vax | Xem c5-7, c6-5. |
| c8-4, c8-5 | Lời kết và câu bắt buộc | Không cần nguồn | "Bạn không có lỗi, bạn không đơn độc", "chỉ để tham khảo, không thay thế tư vấn của bác sĩ", "Follow để hiểu rõ hơn về cơ thể mình nhé!" |

## Dữ kiện đã kiểm nhưng không đưa vào lời đọc (để khôi phục nếu cần)

Viết dạng danh sách, không dùng bảng, để các số ở đây không được tính là "có nguồn" khi `kiem-nguon.test.mjs` kiểm lời đọc.

- **Tử vong do viêm gan B 1,1 triệu, tăng 17% so với 2015; 0,9 triệu ca nhiễm mới năm 2024** (WHO-GHR26): Tài liệu ghi "HBV-related deaths rose by 17% due to limited diagnosis and treatment", số "1.1 million" (tử vong HBV) và "0.9 million new HBV infections" (bố cục chữ trên PDF tách rời các nhãn; con số khớp với câu fact sheet qua tìm kiếm).
- **Dưới 5% người nhiễm đang được điều trị** (WHO-GHR26): "And less than 5% were on treatment".
- **Tỉ lệ tiêm liều sơ sinh toàn cầu năm 2024** (WHO-GHR26): PDF có các số 84%, 45%, 17% đứng sau các nhãn "Hepatitis B 3rd-dose", "Hepatitis B birth-dose Globally", "Hepatitis B birth-dose WHO African Region"; ghép nhãn với số theo thứ tự bố cục, cần kiểm lại trước khi dùng.
- **Virus sống trên bề mặt ít nhất 7 ngày** (CDC-Pink): "HBV remains infectious for at least 7 days on environmental surfaces and is transmissible in the absence of visible blood."
- **Nghị quyết năm 1992 của Đại hội đồng Y tế Thế giới** (CHANG15): "In 1992, the World Health Assembly passed a resolution to recommend global vaccination against hepatitis B." (KRAMVIS23 ghi là "the World Health Organization (WHO) recommended"; kịch bản chọn cách ghi của CHANG15.)
- **Recombivax là vắc-xin đầu tiên dùng công nghệ DNA tái tổ hợp** (HUZAIR17): "was the first vaccine to be produced using recombinant DNA technology" (một bài, nên kiểm thêm).
- **Điều trị cấp** (NIDDK-HBV): "In most cases, doctors don't treat hepatitis B unless it becomes chronic."
- **Tránh rượu bia** (NIDDK-HBV): Tóm tắt: nên tránh rượu vì có thể làm gan tổn thương thêm; cần kiểm lại từng chữ.
- **Cho con bú không lây** (CDC-About): "not spread through sneezing, coughing, hugging, breastfeeding, or food or water."
- **Tái hoạt hoá virus khi hoá trị hoặc ức chế miễn dịch** (CDC-Clin; NIDDK-HBV; AASLD-HBV): CDC-Clin liệt kê "Patients completing chemotherapy or taking immunosuppressive therapy that targets B lymphocytes" trong nhóm nguy cơ tái hoạt hoá cao. AASLD-HBV: sàng lọc cho người cần liệu pháp ức chế miễn dịch.
- **Tầm soát ung thư gan sớm hơn ở người gốc châu Phi** (AASLD-HCC): "Surveillance can be initiated as early as third decade of life" (chú thích bảng 1).
- **Độ nhạy siêu âm một mình 53%, thêm AFP 63%** (AASLD-HCC): "sensitivity and specificity of ultrasound alone for early-stage HCC detection is only 53%" (độ đặc hiệu 91%); 63% là lời tóm tắt của công cụ đọc trang, chưa có câu trích.
- **Ung thư gan ở Việt Nam năm 2024** (IARC GLOBOCAN 2024, bảng Viet Nam, https://gco.iarc.who.int/media/globocan/factsheets/populations/704-viet-nam-fact-sheet.pdf (tài liệu ghi "GLOBOCAN 2024 - September, 2026")): Hàng "Liver": ca mới 14 591 (8,2%, hạng 4 cả hai giới), tử vong 13 664 (12,3%, hạng 2 cả hai giới); nam giới: ung thư gan hạng 3 về ca mới (11 155, 13,0%). Chỉ có số ung thư gan nói chung, không có tỉ lệ do viêm gan B.
- **Tỉ lệ nhiễm viêm gan B ở Việt Nam** (Maung HT và cs., Lancet Regional Health Western Pacific 2026;75:101991 (tác giả thuộc WHO Western Pacific), https://pmc.ncbi.nlm.nih.gov/articles/PMC13634976/): Bảng 3: tổng dân số "7.27 (6.56–10.28)" năm 2015 và "6.17 (5.58–8.73)" năm 2024. Bài nói số liệu là mô hình của CDA Foundation (Polaris Observatory), "modelled country-level values rather than independently observed measurements", và nêu 102 triệu cho cả khu vực nhưng bảng của bài ra 89,7 triệu nên hai nguồn không khớp. Chưa dùng.

## Ảnh và âm thanh

- Ảnh: không dùng ảnh tư liệu nào (quyết định của chủ kênh về ảnh Blumberg). Hình là minh hoạ vẽ bằng mã, nhãn "Hình minh họa" ở chỗ cần. Nếu về sau thêm ảnh có giấy phép, ghi tệp, trang gốc, giấy phép, ngày đọc và dòng ghi công vào đây theo khuôn mục 3 của NGUON.md V022.
- Giọng đọc: VieNeu "Ngọc Linh" (TTS, tạo bằng `npm run voice -- V023`).
- Nhạc nền và SFX: chưa chọn. Khi chọn, ghi tên bài, tác giả, nguồn, giấy phép; nếu là CC BY thì thêm dòng ghi công vào caption của `post.json`.

## Điểm cần bác sĩ duyệt y khoa (kèm quyết định của chủ kênh)

1. **Số WHO.** _Chủ kênh đã duyệt ngày 11/12/2026: 240 triệu, khoảng 5% Tây Thái Bình Dương, 27% đã chẩn đoán._ Trang fact sheet WHO không mở được (403). Con số 240 triệu, 27% đã chẩn đoán, khoảng 5% ở Tây Thái Bình Dương lấy từ tài liệu WHO Global hepatitis report 2026 (bản PDF); khuyến cáo liều sơ sinh trong 24 giờ và "cách nhau ít nhất 4 tuần" chỉ qua kết quả tìm kiếm. Mở trang fact sheet bằng trình duyệt, đối chiếu và ghi ngày cập nhật trước khi dựng.
2. **Tỉ lệ mạn tính theo tuổi.** _Chủ kênh đã duyệt ngày 11/12/2026: theo CDC._ Lời đọc dùng số CDC Pink Book: người lớn khoảng 5%, trẻ 1 đến 5 tuổi 30 đến 50%, sơ sinh tới 90%. CDC-Clin ghi 30% cho trẻ 1 đến 5 tuổi; WHO (tìm kiếm) ghi khoảng 95% cho nhiễm sơ sinh và nhỏ. Bác sĩ chọn một bộ số duy nhất.
3. **Nước bọt.** _Chủ kênh đã duyệt ngày 11/12/2026: "hôn không lây" theo khuyến cáo của CDC._ CDC và AASLD nói hôn và dùng chung chén đũa không lây; WHO (tìm kiếm) liệt kê nước bọt là dịch cơ thể có thể mang virus. Kiểm lời đọc c4-4 và c4-5 theo đúng quan điểm lâm sàng, vì đây là chỗ chống kỳ thị nhưng không được nói quá.
4. **Tầm soát ung thư gan (c6-8 đến c6-10).** _Chủ kênh quyết định giữ nguyên ở Chương 6, làm tập riêng sau; bác sĩ Ung bướu vẫn nên xác nhận các nhóm đối tượng._ Dùng AASLD 2023 (siêu âm cộng AFP, mỗi khoảng 6 tháng; nam từ vùng bệnh phổ biến trên 40, nữ trên 50; xơ gan; tiền sử gia đình) và AASLD 2018 (chữ "Asian"; "with or without" AFP). **Chưa đối chiếu hướng dẫn EASL 2025 về viêm gan B**: toàn văn không mở được (bản quyền), chỉ có tóm tắt trên Europe PMC. Câu "kể cả khi đang dùng thuốc" lấy từ hướng dẫn Canada (CASL và AMMI 2025), không phải AASLD hay EASL. Việc xếp Việt Nam vào "vùng bệnh phổ biến" là suy ra. Bác sĩ Ung bướu xác nhận các nhóm đối tượng, và xem có nêu thêm điểm nguy cơ (PAGE-B) hay không.
5. **c3-7:** "ung thư gan cũng có thể xuất hiện ở người chưa xơ gan" dựa vào bảng 1 của AASLD 2023; xác nhận cách diễn đạt.
6. **Lịch sử (c2-1 đến c2-6).** Mẫu máu đầu tiên (người bản địa Úc hay bệnh nhân bạch cầu), năm phát hiện (1963 hay 1965), "lớp vỏ ngoài", "giải Nobel Y học" đều cần đối chiếu với trang Nobel khi mở được. Không dùng tên Gajdusek hay Millman.
7. **Xét nghiệm (c5-2 đến c5-6).** Cách giải thích ba dấu ấn dựa trên tóm tắt của trang CDC-Dx, không từng chữ; đối chiếu bảng kết quả trên trang gốc. AASLD 2018 không coi anti-HBc là sàng lọc thường quy, CDC và CASL khuyến cáo bộ ba.
8. **Chương 7:** _Chủ kênh chấp nhận mức khẩn "đến cơ sở y tế ngay, nặng thì gọi 115" (11/12/2026)._ mức khẩn của dấu hiệu ở c7-4 và câu "đến cơ sở y tế ngay, nặng thì gọi 115" là suy ra.
9. **c6-6, c6-7:** "thuốc giảm nguy cơ xơ gan, ung thư gan" và "không tự ý ngừng thuốc" lấy từ tóm tắt (MedlinePlus, NIDDK), chưa có câu từng chữ.
10. **Câu nói chung không có nguồn:** "Không ai đáng bị xa lánh", "không phải lỗi của ai", "không phải dấu chấm hết", số 115, tên khu vực WHO của Việt Nam.
11. **Phạm vi:** _Chủ kênh đã quyết (11/12/2026): nguồn quốc tế là đủ, bỏ số liệu riêng của Việt Nam._ mọi ngưỡng và khuyến cáo là của Mỹ hoặc WHO, chưa đối chiếu hướng dẫn Bộ Y tế Việt Nam (đã chốt không bắt buộc). Lời đọc không nói gì về lịch tiêm chủng quốc gia của Việt Nam.
12. **Mức độ cụ thể của lời khuyên:** không nêu tên thuốc, liều, chế phẩm kháng thể hay thực phẩm chức năng; lời đọc chỉ nói chung "nhóm thuốc kháng virus" và "kháng thể". Xem lại nếu bác sĩ thấy chi tiết này quá ít hay quá nhiều.
