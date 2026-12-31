# V056 "Ung thư máu" (khổ ngang, khuôn lai ảnh AI): nguồn số liệu, ảnh và âm thanh

khung: ngang

Ngày truy cập tất cả nguồn: **25/12/2026**. Khuôn theo `NGUON.md` của V054: mỗi câu hoặc số liệu trong lời đọc có một dòng, kèm nguồn và ý trích. Mã cảnh ở cột đầu trỏ tới `script.json`.

## Quy ước và giới hạn khi kiểm nguồn (đọc trước)

- **Trích nguyên văn** = chuỗi trong dấu ngoặc kép mà công cụ đọc trang trả về là câu trên trang. Công cụ đọc trang chạy qua một mô hình nhỏ chọn lọc, nên **chưa đối chiếu lại bằng mắt với trang gốc**. **"Suy ra"** = kết luận hoặc lời dẫn của kịch bản.
- **Không mở được / không dùng:** PDF bảng thông tin GLOBOCAN (Việt Nam, bạch cầu) là PDF nén mà công cụ đọc trang không giải mã được (ngày 25/12/2026 đã tải về và giải mã bằng thư viện pypdf: đọc được số Việt Nam 2024 và số thế giới 2024); who.int không mở (đã gặp HTTP 403 ở các video trước); trang ACS "Survival Rates for Childhood Leukemia" **không ghi kỳ dữ liệu** (chỉ ghi "điều trị cách đây hơn 5 năm"); trang ACS "Treatment of CLL" (when-to-treat) trả HTTP 404; trang ACS "CAR T-cell" riêng trả 404 (dùng trang miễn dịch trị liệu ALL thay); bài Tiền Phong về Đan Thy **chưa mở** (không dùng cho lời đọc).
- **Số liệu GLOBOCAN:** số Việt Nam (2024) đọc trực tiếp từ bảng thông tin của IARC; số thế giới 2022 (487.294) lấy qua kết quả tìm kiếm. Bác sĩ hoặc người kiểm có thể đối chiếu trên https://gco.iarc.who.int/today.
- **Không có số bệnh bạch cầu riêng cho Việt Nam từ nguồn tin cậy mở được.** **Đã kiểm lại ngày 25/12/2026 (xem mục "Kết quả kiểm c1-6")**: lời đọc chỉ nói "gần tám nghìn ca ung thư huyết học mới" năm 2024 (cả ba nhóm, cộng từ bảng GLOBOCAN của IARC). Số "bạch cầu 3,2%" trong bài báo Người Quan Sát chưa rõ tính trên cái gì, **cố ý không dùng**.
- **Cố ý không đưa vào lời đọc:** tỷ lệ sống 5 năm của CML (SEER 2016–2022: 71,1% mọi lứa tuổi, tuổi trung vị 67; dễ gây hiểu sai khi đặt cạnh thuốc nhắm trúng đích); số ca bạch cầu toàn cầu theo hạng (thứ 13) và số tử vong 305.405 (chỉ qua tóm tắt tìm kiếm); tỷ lệ sống trẻ em chung 86,7% (SEER 0–19 tuổi, 2016–2022; thay bằng số ALL/AML của ACS vì cụ thể hơn); tên thuốc (imatinib, blinatumomab...), tên sản phẩm CAR-T; liều lượng; bảng nguy cơ gia đình.
- **Hai trường hợp người nổi tiếng:** lời đọc, hình, caption mặc định **không nêu tên, không nêu loại bệnh, không bàn về điều trị của họ**. Báo chí (Dân trí 08/12/2026, Sức khoẻ & Đời sống 18/12/2026) **không công bố loại ung thư máu cụ thể** của hai người (đã đọc cả hai bài). Không suy đoán.

## Danh sách nguồn chính

| Viết tắt | Nguồn | URL | Cập nhật / năm |
|---|---|---|---|
| ACS-CHILD | Hội Ung thư Hoa Kỳ (ACS), What Is Childhood Leukemia? | https://www.cancer.org/cancer/types/leukemia-in-children/about/what-is-childhood-leukemia.html | truy cập 25/12/2026 |
| ACS-ALL | ACS, What Is Acute Lymphocytic Leukemia (ALL)? | https://www.cancer.org/cancer/types/acute-lymphocytic-leukemia/about/what-is-all.html | truy cập 25/12/2026 |
| ACS-SYM | ACS, Signs and Symptoms of AML | https://www.cancer.org/cancer/types/acute-myeloid-leukemia/detection-diagnosis-staging/signs-symptoms.html | truy cập 25/12/2026 |
| ACS-DX | ACS, Tests for AML | https://www.cancer.org/cancer/types/acute-myeloid-leukemia/detection-diagnosis-staging/how-diagnosed.html | truy cập 25/12/2026 |
| ACS-DET | ACS, Can AML Be Found Early? | https://www.cancer.org/cancer/types/acute-myeloid-leukemia/detection-diagnosis-staging/detection.html | truy cập 25/12/2026 |
| ACS-RISK | ACS, Risk Factors for AML | https://www.cancer.org/cancer/types/acute-myeloid-leukemia/causes-risks-prevention/risk-factors.html | truy cập 25/12/2026 |
| ACS-PREV | ACS, Can AML Be Prevented? | https://www.cancer.org/cancer/types/acute-myeloid-leukemia/causes-risks-prevention/prevention.html | truy cập 25/12/2026 |
| ACS-TX | ACS, Typical Treatment of AML | https://www.cancer.org/cancer/types/acute-myeloid-leukemia/treating/typical-treatment-of-aml.html | truy cập 25/12/2026 |
| ACS-CML | ACS, Targeted Therapy Drugs for CML | https://www.cancer.org/cancer/types/chronic-myeloid-leukemia/treating/targeted-therapies.html | truy cập 25/12/2026 |
| ACS-IMM | ACS, Immunotherapy for ALL (gồm CAR T-cell) | https://www.cancer.org/cancer/types/acute-lymphocytic-leukemia/treating/monoclonal-antibodies.html | truy cập 25/12/2026 |
| ACS-SURV | ACS, Survival Rates for Childhood Leukemia | https://www.cancer.org/cancer/types/leukemia-in-children/detection-diagnosis-staging/survival-rates.html | truy cập 25/12/2026, **không ghi kỳ dữ liệu** |
| ACS-SCT | ACS, Stem cell transplant for AML/ALL (qua tóm tắt tìm kiếm) | https://www.cancer.org/cancer/types/acute-myeloid-leukemia/treating/bone-marrow-stem-cell-transplant.html | truy cập 25/12/2026 |
| ACS-CONTAG | ACS, Is Cancer Contagious? (qua tóm tắt tìm kiếm) và NCI, Common Cancer Myths | https://www.cancer.org/cancer/risk-prevention/understanding-cancer-risk/is-cancer-contagious.html ; https://www.cancer.gov/about-cancer/causes-prevention/risk/myths | truy cập 25/12/2026 |
| SEER-LEUK | NCI SEER, Cancer Stat Facts: Leukemia | https://seer.cancer.gov/statfacts/html/leuks.html | SEER 21, sống 5 năm 2016–2022; tuổi trung vị 2019–2023 |
| SEER-CHILD | NCI SEER, Childhood Leukemia (không dùng trong lời) | https://seer.cancer.gov/statfacts/html/childleuk.html | 2016–2022 |
| SEER-CML | NCI SEER, Chronic Myeloid Leukemia (không dùng trong lời) | https://seer.cancer.gov/statfacts/html/cmyl.html | 2016–2022 |
| NCI-CLL | NCI, Chronic Lymphocytic Leukemia Treatment (PDQ) (qua tóm tắt tìm kiếm) | https://www.cancer.gov/types/leukemia/patient/cll-treatment-pdq | truy cập 25/12/2026 |
| NHS-AML | NHS (Anh), Acute myeloid leukaemia: Symptoms | https://www.nhs.uk/conditions/acute-myeloid-leukaemia/symptoms/ | truy cập 25/12/2026 |
| NHS-CRUK | NHS và Cancer Research UK, triệu chứng và khi đi khám bạch cầu (qua tóm tắt tìm kiếm) | https://www.nhs.uk/conditions/chronic-myeloid-leukaemia/symptoms ; https://www.cancerresearchuk.org/about-cancer/chronic-myeloid-leukaemia-cml/getting-diagnosed/seeing-your-gp | truy cập 25/12/2026 |
| BCU | Blood Cancer United (trước là Leukemia & Lymphoma Society), nhóm ung thư máu (qua tóm tắt tìm kiếm) | https://bloodcancerunited.org/blood-cancer | truy cập 25/12/2026 |
| SKDS | Sức khoẻ & Đời sống, Dấu hiệu cảnh báo ung thư máu... (18/12/2026, Ths. Bs. Lê Văn Tùng) | https://suckhoedoisong.vn/dau-hieu-canh-bao-ung-thu-mau-youtuber-hau-hoang-mac-it-nguoi-de-y-169261218084941359.htm | 18/12/2026 |
| DANTRI | Dân trí, ThS.BS Nguyễn Duy Anh: Xét nghiệm máu có ra bệnh? | https://dantri.com.vn/suc-khoe/dan-thy-hau-hoang-mac-ung-thu-mau-xet-nghiem-mau-co-ra-benh-20261208071815427.htm | 08/12/2026 |
| GLOBO22 | IARC, GLOBOCAN 2022, bảng thông tin bạch cầu (qua tóm tắt tìm kiếm) | https://gco.iarc.who.int/media/globocan/factsheets/cancers/36-leukaemia-fact-sheet.pdf | 2022 |
| GCO-VN | IARC, Global Cancer Observatory, bảng thông tin Việt Nam (GLOBOCAN 2024): bạch cầu 3.754, u lympho không Hodgkin 3.074, Hodgkin 210, đa u tủy 725 ca mới | https://gco.iarc.who.int/media/globocan/factsheets/populations/704-viet-nam-fact-sheet.pdf | 2024 (bảng cập nhật tháng 9/2026) |
| GCO-BC | IARC, Global Cancer Observatory, bảng thông tin bạch cầu (GLOBOCAN 2024): thế giới 495.113 ca mới | https://gco.iarc.who.int/media/globocan/factsheets/cancers/36-leukaemia-fact-sheet.pdf | 2024 (bảng cập nhật 08/07/2026) |
| NQS | (không còn dùng cho lời đọc) Người Quan Sát, "Việt Nam ghi nhận hơn 10.000 ca ung thư huyết học mới mỗi năm" (dẫn GLOBOCAN 2022; **nguồn thứ cấp, nguồn yếu**) | https://nguoiquansat.vn/viet-nam-ghi-nhan-hon-10-000-ca-ung-thu-huyet-hoc-moi-moi-nam-236967.html | 11/08/2025 |

## Chương 0 "Mở đầu"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c0-1 | Tin buồn gần đây về người trẻ qua đời vì ung thư máu; chia buồn | DANTRI, SKDS | Báo chí ghi hai người nổi tiếng qua đời / mắc "ung thư máu" (Dân trí: một người mất ở tuổi 23 sau gần 7 tháng điều trị; Sức khoẻ & Đời sống 18/12/2026). Lời đọc không nêu tên, tuổi hay loại bệnh. Lời chia buồn là lời dẫn. |
| c0-2 | Bốn câu hỏi; video không bàn về trường hợp riêng ai | Không cần nguồn | Lời dẫn và rào đón tôn trọng. |
| c0-3 | Dấu hiệu giống bệnh thông thường; phần lớn người có dấu hiệu không bị ung thư máu | ACS-SYM, NHS-CRUK | ACS: các triệu chứng "are usually caused by something other than leukemia" (công cụ tóm lại) và "can also be caused by other conditions". NHS/CRUK (tóm tắt): "most people with these symptoms don't have leukaemia". |

## Chương 1 "Ung thư máu là gì"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c1-1 | "Ung thư máu" là cách gọi chung, gồm bệnh bạch cầu, u lympho, đa u tủy | SKDS, BCU | SKDS: ung thư máu gồm bệnh bạch cầu, lymphoma (u lympho) và đa u tủy xương, "mỗi loại có diễn tiến và cách điều trị khác nhau". BCU (tóm tắt): ba nhóm chính leukemia, lymphoma, myeloma (một số nguồn kể thêm MDS, MPN). Lời đọc nói "thường dùng cho ba nhóm". |
| c1-2 | Bạch cầu: bắt nguồn từ máu và tủy xương; u lympho chủ yếu ở hạch; đa u tủy: tế bào trong tủy xương | ACS-ALL, BCU | ACS-ALL: leukemias "mainly affect the bone marrow and blood. Lymphomas mainly affect the lymph nodes or other organs". BCU (tóm tắt): myeloma "a cancer of the plasma cells in bone marrow". Lời đọc không nêu tên "tương bào". |
| c1-3 | Chia theo tốc độ (cấp nhanh, mạn chậm hơn); theo dòng tế bào | ACS-CHILD, ACS tổng quan bạch cầu | ACS: acute leukemias "grow quickly", chronic "grow more slowly". Tóm tắt tìm kiếm về trang ACS: cấp thường cần điều trị sớm sau chẩn đoán. Dòng tủy / dòng lympho: tên của AML/ALL/CML/CLL. |
| c1-4 | Bốn loại: AML, ALL, CML, CLL | ACS-CHILD | "acute lymphoblastic leukemia (ALL) and acute myeloid leukemia (AML)"; chronic: "chronic lymphocytic leukemia (CLL) and chronic myeloid leukemia (CML)". |
| c1-5 | Mọi lứa tuổi; trẻ em ALL hay gặp nhất; tuổi trung vị khi chẩn đoán khoảng 68 | ACS-CHILD, ACS-ALL, SEER-LEUK | ACS-CHILD: "about 3 in 4 childhood leukemias are ALL" (công cụ tóm lại). ACS-ALL: ALL "is more common in children and teens than in adults". SEER: "Median age at diagnosis: 68" (SEER 21, 2019–2023, mọi chủng tộc, cả hai giới). Câu "gặp ở mọi lứa tuổi" là suy ra. Lời đọc không nêu "ba trong bốn" (bỏ để rút gọn). |
| c1-6 | GLOBOCAN 2022: thế giới hơn 480.000 ca bạch cầu mới; GLOBOCAN 2024: Việt Nam gần 8.000 ca ung thư huyết học mới | GLOBO22, GCO-VN, GCO-BC | **Đã kiểm 25/12/2026.** Thế giới 2022: 487.294 ca bạch cầu mới (hạng 13, 5,3/100.000, tóm tắt bảng thông tin GLOBOCAN 2022 qua hai kết quả tìm kiếm độc lập); bảng hiện hành trên GCO là ước tính 2024 (495.113 ca), nên lời đọc giữ đúng năm 2022 ("hơn 480.000"). Việt Nam: **bảng thông tin Việt Nam của GCO đọc được (PDF giải mã bằng thư viện, không qua công cụ đọc trang)**: 2024, bạch cầu 3.754 + u lympho không Hodgkin 3.074 + Hodgkin 210 + đa u tủy 725 = **7.763 ca** (tự cộng). Số báo chí "hơn 10.000 ca" (Người Quan Sát, 10.525) **không khớp** bảng GCO (có thể tính thêm nhóm khác) nên **đã bỏ khỏi lời đọc**, thay bằng "gần tám nghìn ca" năm 2024. Hạn chế: không lấy được bảng GLOBOCAN 2022 của Việt Nam để cùng năm với số thế giới; số 7.763 là cộng tay bốn dòng, gồm cả Hodgkin. |

## Chương 2 "Máu được tạo ra thế nào, và điều gì trục trặc"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c2-1 | Tủy xương ở trung tâm xương làm ra hồng cầu, bạch cầu, tiểu cầu; chức năng từng loại | ACS-CHILD | "The center of our bones, called the bone marrow, makes our red blood cells, white blood cells, and platelets." Chức năng (mang oxy, chống nhiễm trùng, đông máu) là kiến thức nền, khớp với ACS-SYM (thiếu hồng cầu → mệt; bạch cầu → nhiễm trùng; tiểu cầu → chảy máu). "Mô mềm" là lời dẫn. |
| c2-2 | Một tế bào máu non bị biến đổi, nhân lên ngoài kiểm soát; không trưởng thành đúng cách | ACS-CHILD, ACS-ALL, ACS-DX | Leukemia "most often begins in the earliest forms of white blood cells" (công cụ tóm lại); ALL: "early forms lymphocytes (called lymphoblasts or just blasts)"; AML: nhiều tế bào bạch cầu non (immature). |
| c2-3 | Tích tụ, chen lấn tủy xương, có thể tràn vào máu | ACS-CHILD | "As the cancer cells build up, they crowd out the normal cells." Tràn vào máu: tóm tắt "can spill into the bloodstream". |
| c2-4 | Thiếu hồng cầu → mệt, xanh xao; thiếu bạch cầu khoẻ → nhiễm trùng; thiếu tiểu cầu → bầm tím, chảy máu | ACS-SYM | Low red blood cells: "Tiredness, weakness, ... pale skin"; low white blood cells: "Infections that don't go away or recur"; low platelets: "Bruises ... excess bleeding, frequent or severe nosebleeds, bleeding gums". |
| c2-5 | Thể mạn: tiến triển chậm, nhiều người chưa có triệu chứng; phát hiện tình cờ khi xét nghiệm máu | NHS-CRUK | Tóm tắt tìm kiếm: nhiều người bị CML không có triệu chứng; CLL "often found through a blood test done for something else". **Nguồn qua tóm tắt, chưa đọc trang đầy đủ.** |

## Chương 3 "Dấu hiệu cần để ý"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c3-1 | Nhóm thiếu hồng cầu: mệt, yếu, xanh xao, hoa mắt, khó thở | ACS-SYM, NHS-AML | ACS: "Tiredness, weakness, feeling cold, dizziness, headaches, pale skin, and shortness of breath." NHS: "feeling very tired or weak"; "looking more pale than usual"; "shortness of breath". |
| c3-2 | Nhóm thiếu bạch cầu: sốt, nhiễm trùng lâu khỏi, tái đi tái lại; nhóm thiếu tiểu cầu: bầm tím, chảy máu cam/chân răng | ACS-SYM, NHS-AML | ACS: "Infections that don't go away or recur one after another, often with fever"; "Bruises or small red or purple spots on the skin, excess bleeding, frequent or severe nosebleeds, bleeding gums". NHS: "getting ill a lot or taking longer than usual to recover"; "a high temperature"; "bleeding or bruising easily or for no reason". |
| c3-3 | Đau xương/khớp, bụng đầy tức, hạch to, đổ mồ hôi ban đêm, sụt cân | ACS-SYM, NHS-AML, SKDS | ACS: "Bone or joint pain", "Fullness or swelling of the belly from an enlarged liver or spleen", swollen lymph nodes (hiếm ở AML), "Weight loss", "night sweats". SKDS: đau xương, nổi hạch, sụt cân, đổ mồ hôi đêm (một số thể lymphoma), đầy bụng do gan lách to. |
| c3-4 | Không dấu hiệu nào là riêng của bệnh bạch cầu; nguyên nhân thường gặp như thiếu sắt, nhiễm virus; phần lớn người có dấu hiệu không bị ung thư máu | ACS-SYM, NHS-CRUK | ACS: "Although any of the symptoms and signs above may be caused by AML, they can also be caused by other conditions." NHS/CRUK (tóm tắt): "most people with these symptoms don't have leukaemia". **"Thiếu sắt, nhiễm virus" là ví dụ minh hoạ của kịch bản**, không phải trích nguồn. |
| c3-5 | Khi nào khám: kéo dài, không cải thiện, nhiều dấu hiệu cùng lúc; bắt đầu từ bác sĩ gia đình, chuyển huyết học | ACS-SYM, SKDS, NHS-CRUK | ACS: gặp bác sĩ "so the cause can be found and treated", nhất là khi triệu chứng không hết hoặc nặng dần. SKDS: "khi có dấu hiệu nghi ngờ, người bệnh cần được thăm khám tại cơ sở chuyên khoa huyết học". NHS/CRUK: GP làm xét nghiệm máu rồi chuyển chuyên khoa. Ở Việt Nam có thể đến thẳng huyết học (xem mục bác sĩ). |
| c3-6 | Cấp cứu: sốt cao rét run, khó thở, chảy máu không cầm, đau đầu dữ dội, lú lẫn/nói ngọng/yếu một bên người | SKDS, ACS-SYM | SKDS: "sốt cao kèm rét run, khó thở, chảy máu không cầm, đau đầu dữ dội hoặc rối loạn ý thức" cần "được đánh giá y tế khẩn cấp". ACS: bạch cầu non quá cao có thể gây "stroke-like symptoms: headache, weakness on one side of the body, slurred speech, confusion". |

## Chương 4 "Chẩn đoán"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c4-1 | Công thức máu đếm hồng cầu, bạch cầu, tiểu cầu; phết máu soi dưới kính | DANTRI, ACS-DX | Dân trí (ThS.BS Nguyễn Duy Anh): công thức máu "cho biết số lượng hồng cầu, bạch cầu và tiểu cầu". ACS: "A CBC measures blood cell counts, and a peripheral blood smear is examined under a microscope"; AML thường có nhiều tế bào bạch cầu non. |
| c4-2 | Công thức máu chưa đủ để kết luận; bất thường thì làm thêm xét nghiệm chuyên sâu | DANTRI | "Tuy nhiên, riêng kết quả xét nghiệm này chưa đủ để chẩn đoán ung thư máu." Khi chỉ số bất thường, bác sĩ có thể chỉ định thêm xét nghiệm chuyên sâu. |
| c4-3 | Chọc hút và sinh thiết tủy xương, thường ở sau xương chậu; bạch cầu cấp thường chưa chẩn đoán được nếu chưa xem mẫu tủy | ACS-DX | "The samples are usually taken from the back of the pelvic (hip) bone." ; "the disease usually is not diagnosed without looking at a sample of bone marrow cells" (nói về AML; lời đọc giới hạn ở "bệnh bạch cầu cấp"). Không nêu gây tê trong lời (xem mục bác sĩ). |
| c4-4 | Mẫu tủy làm xét nghiệm dấu ấn miễn dịch và di truyền để phân loại và chọn điều trị | ACS-DX, ACS-TX | "These tests are used for classifying leukemia cells according to the substances (antigens) on their surfaces." ; cytogenetics/FISH/PCR/giải trình tự gen; ACS-TX: "some subtypes of AML tend to have a better or worse prognosis". |
| c4-5 | Chưa có xét nghiệm tầm soát cho bạch cầu cấp ở người khoẻ; cách tốt nhất là đi khám khi có dấu hiệu | ACS-DET | "At this time, no screening tests have been shown to be helpful in finding acute myeloid leukemia (AML) early." ; "the best way to find AML early is to report any possible symptoms of AML to a doctor right away." Lời đọc nới từ AML sang "bệnh bạch cầu cấp" (xem mục bác sĩ). |

## Chương 5 "Điều trị ở mức tổng quát"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c5-1 | Chỉ giới thiệu bức tranh chung; bác sĩ và người bệnh bàn; không ai hứa trước kết quả | Không cần nguồn | Lời rào đón YMYL. |
| c5-2 | Hoá trị là nền tảng của điều trị nhiều loại bạch cầu cấp; thường cần truyền máu và kháng sinh | ACS-TX | "Chemotherapy (chemo) is the main treatment for most types of AML" ; "Most people need antibiotics and blood product transfusions." Nới sang "nhiều loại bạch cầu cấp" (ALL cũng dùng hoá trị là kiến thức chung, chưa có trích). |
| c5-3 | CML: thuốc nhắm trúng đích dạng uống chặn protein bất thường; đa số đáp ứng và kéo dài nhiều năm | ACS-CML | "CML cells contain an abnormal protein known as BCR::ABL1 (or BCR-ABL), which causes CML cells to grow out of control." ; "Targeted drugs are typically the first treatment for chronic myeloid leukemia (CML)." ; "Most often, CML responds to treatment with imatinib, and these responses often last for many years." ; "TKIs are taken daily by mouth". Lời đọc chỉ nói "đa số đáp ứng" (từ "Most often"). Không nêu số tỷ lệ sống CML. |
| c5-4 | CLL sớm, chưa triệu chứng: theo dõi định kỳ, chưa cần điều trị ngay | NCI-CLL | Tóm tắt tìm kiếm: ở người không triệu chứng, "treatment may be deferred until the disease progresses and symptoms occur"; phân tích gộp thử nghiệm cho thấy không lợi ích sống còn khi điều trị sớm so với trì hoãn ở giai đoạn sớm. **Qua tóm tắt tìm kiếm; ACS (when-to-treat) 404.** |
| c5-5 | ALL: liệu pháp miễn dịch; CAR-T (lấy tế bào T, biến đổi, truyền lại); dành cho người tái phát/không đáp ứng; không phải ai cũng phù hợp; tác dụng phụ nghiêm trọng | ACS-IMM | Immunotherapy "the use of medicines to help a person's own immune system recognize and destroy cancer cells more effectively." CAR-T: "T cells are removed from your blood and genetically altered in the lab ... infused back"; tisagenlecleucel cho "children and young adults up to age 25" B-cell ALL "that has come back or is no longer responding"; Tecartus cho người lớn; tác dụng phụ thần kinh nghiêm trọng (ICANS, tóm tắt tìm kiếm). Lời đọc không nêu tên sản phẩm. **Chưa rõ CAR-T có sẵn ở Việt Nam hay không; lời đọc không nói.** |
| c5-6 | Ghép tế bào gốc tạo máu: tế bào khoẻ của người hiến truyền vào dựng lại tủy; điều trị nặng, biến chứng nghiêm trọng | ACS-SCT, ACS-TX | ACS-TX: "Stem cell transplants are intensive treatments that can have serious complications, including dying." ACS-SCT (tóm tắt): điều trị liều cao phá huỷ tủy khoẻ nên tế bào gốc mới được truyền "through a vein, much like a blood transfusion"; ghép dị thân dùng tế bào người khác. Lời đọc không nêu "tử vong" trực tiếp mà nói "biến chứng nghiêm trọng". |
| c5-7 | Điều trị hỗ trợ và chăm sóc giảm nhẹ: bớt khó chịu, bớt lo lắng, hỗ trợ gia đình | ACS-TX | ACS: truyền máu, kháng sinh; "Some people might decide against chemo and other drugs and instead choose only supportive (or palliative) care." **Câu mô tả chăm sóc giảm nhẹ là lời dẫn chung; bác sĩ (ung bướu và giảm nhẹ) xác nhận câu chữ.** |
| c5-8 | SEER 2016–2022: khoảng 69% người mắc bệnh bạch cầu còn sống sau 5 năm (mọi loại, mọi lứa tuổi) | SEER-LEUK | "5-year relative survival: 68.6%" (SEER 21, trừ IL, 2016–2022). Làm tròn 69%. Lời đọc nói rõ "tính chung mọi loại bệnh và mọi lứa tuổi". |
| c5-9 | Trẻ em: ALL khoảng 90%, AML 65–70% sau 5 năm; số trung bình, không dự đoán cho riêng ai | ACS-SURV | "The 5-year survival rate for children with ALL ... is now about 90% overall." ; AML "in the range of 65-70%." ; dựa trên trẻ "first diagnosed and treated more than 5 years ago" ; "Survival rates are, at best, rough estimates." **Trang không ghi kỳ dữ liệu**; lời đọc nói "điều trị cách đây ít nhất năm năm". Nếu cần ghi năm, thay bằng SEER-CHILD 86,7% (0–19 tuổi, 2016–2022, mọi loại bạch cầu trẻ em). |

## Chương 6 "Nguyên nhân, nguy cơ và những hiểu lầm"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c6-1 | Đa số người bệnh: không tìm được nguyên nhân rõ ràng | ACS-PREV | "It's not clear what causes most cases of acute myeloid leukemia (AML)." (nói về AML; nới sang bệnh bạch cầu nói chung) |
| c6-2 | Yếu tố nguy cơ: thuốc lá, benzen, bức xạ liều cao, hoá/xạ trị trước, hội chứng di truyền, bệnh máu mạn; có yếu tố ≠ chắc chắn bị bệnh; nhiều người bị bệnh không có yếu tố nào | ACS-RISK, ACS-PREV, DANTRI | ACS: "The only proven lifestyle-related risk factor for AML is smoking." ; "long-term exposure to benzene is a risk factor"; chemo alkylating/topoisomerase II, bức xạ liều cao, "certain chronic blood disorders", "syndromes ... present at birth"; "having a risk factor ... does not always mean that a person will get the disease"; "Many people with AML don't have risk factors that can be changed." Dân trí: nguy cơ gồm benzen, khói thuốc, thuốc trừ sâu, bức xạ, di truyền, một số virus. Lời đọc không nêu thuốc trừ sâu và virus (chưa có nguồn riêng mở được). |
| c6-3 | Không lây; người bệnh không có lỗi; ngoài thuốc lá chưa có thói quen sinh hoạt nào được chứng minh gây bạch cầu | ACS-CONTAG, ACS-RISK | ACS (tóm tắt tìm kiếm): tiếp xúc gần, ăn chung, hít chung không khí không làm lây ung thư; NCI: ung thư không phải bệnh lây từ người sang người (ngoại lệ hiếm: cấy ghép tạng). ACS-RISK: "only proven lifestyle-related risk factor for AML is smoking" (nới sang bạch cầu nói chung). "Người bệnh không có lỗi" là lời dẫn. |
| c6-4 | Chưa có cách phòng ngừa được chứng minh cho phần lớn; việc chủ động: không hút thuốc, tránh benzen, đi khám sớm khi dấu hiệu kéo dài | ACS-PREV | "Smoking is by far the biggest controllable risk factor for AML" ; "Avoiding known cancer-causing chemicals, such as benzene and formaldehyde, might lower the risk" ; trang **không** nêu thẳng câu "không có cách phòng ngừa chắc chắn": suy ra từ "not clear what causes most cases". |

## Chương 7 "Lời kết"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c7-1 đến c7-3 | Nhắc lại ý chính; người chăm sóc không đơn độc; khám để có câu trả lời; chia sẻ; câu "Follow" | Như chương 1–6 | Lời tóm tắt, không có số liệu mới. |

## Cần bác sĩ xác nhận

1. **GLOBOCAN (c1-6).** Số Việt Nam đã đổi theo bảng GCO 2024 (xem dòng c1-6): gần 8.000 ca, đã bỏ "hơn 10.000" của báo chí. Số thế giới (487.294, năm 2022) vẫn lấy qua tóm tắt tìm kiếm; bác sĩ hoặc người kiểm có thể mở https://gco.iarc.who.int/today để đối chiếu năm 2022.
2. **Chọn "ung thư máu = ba nhóm"** (c1-1): theo báo chí Việt Nam và Blood Cancer United; một số nguồn kể thêm hội chứng loạn sinh tủy (MDS) và bệnh tăng sinh tủy (MPN). Bác sĩ cho biết có cần nhắc không.
3. **Bắt đầu từ bác sĩ gia đình hay khám thẳng huyết học** (c3-5): lời đọc theo mô hình NHS/CRUK (bác sĩ gia đình rồi chuyển chuyên khoa) và SKDS (cơ sở chuyên khoa huyết học). Bác sĩ chọn câu hợp với thực tế khám ở Việt Nam.
4. **Danh sách cấp cứu** (c3-6): sốt cao rét run, khó thở, chảy máu không cầm, đau đầu dữ dội, lú lẫn/nói ngọng/yếu một bên người. Có cần thêm "sốt khi đang hoá trị" (không thuộc đối tượng video này)?
5. **Gây tê khi chọc hút tủy** (c4-3): lời đọc không nhắc gây tê; nhiều người sợ thủ thuật này. Bác sĩ có muốn thêm một câu trấn an (không có nguồn đã mở trong đợt này)?
6. **Nới nguồn AML sang "bệnh bạch cầu cấp/nói chung"** (c4-3, c4-5, c5-2, c6-1, c6-3): ACS chỉ có trang AML đọc được. Bác sĩ xác nhận các câu này đúng cả với ALL (và nên thu hẹp những câu chỉ đúng với AML).
7. **Tỷ lệ sống** (c5-8, c5-9): "69% sau 5 năm" là số trung bình mọi loại, mọi tuổi (SEER 2016–2022), ACS trẻ em ALL ~90% / AML 65–70% (không ghi kỳ). Bác sĩ cân nhắc tông video có chấp nhận việc đưa số tỷ lệ sống ở chương điều trị không (docs/video-giong-dieu.md: nặng nhưng trấn an). Nếu bỏ, xoá c5-8 và c5-9, thay bằng một câu "kết quả khác nhau rất nhiều" (đã có ở đầu c5-8).
8. **CAR-T** (c5-5): nêu ở mức tổng quát. Bác sĩ cho biết có nên nhắc rằng điều kiện áp dụng ở Việt Nam còn hạn chế (nguồn Việt Nam chưa đọc).
9. **Ghép tế bào gốc** (c5-6): câu "biến chứng nghiêm trọng", không nêu tỷ lệ.
10. **Chăm sóc giảm nhẹ** (c5-7): vế "bớt khó chịu, bớt lo lắng, hỗ trợ cả gia đình" là lời dẫn; bác sĩ ung bướu và giảm nhẹ thay bằng câu của mình nếu cần.
11. **Tên thuốc**: lời đọc không nêu tên thuốc nào. Giữ nguyên hay có tên chung (ví dụ nhóm ức chế men tyrosine kinase) trên thẻ hình?
12. **Ngày đăng**: chủ kênh duyệt hình ngày 31/12/2026 và đồng ý đăng Facebook và YouTube lúc 17:30 ngày 05/01/2027, **với điều kiện** bác sĩ xác nhận trước các số liệu ở chương 1 và các mục trong phần này. Tính đến 31/12/2026 chưa có xác nhận, nên chưa đăng và chưa hẹn.

## Phương án caption có nêu tên

Mặc định (đã ghi trong `post.json`): **không nêu tên**. Nếu chủ kênh muốn nêu tên (đã thống nhất: caption Facebook không nêu tên bác sĩ), thay câu mở đầu bằng một trong hai câu sau, giữ nguyên phần còn lại:

- "Xin chia buồn cùng gia đình của Đan Thy và Hậu Hoàng, hai người trẻ vừa qua đời vì ung thư máu. Nhiều người muốn hiểu rõ hơn về căn bệnh này, và video này gửi đến bạn thông tin y khoa cơ bản, dễ hiểu."
- Bản ngắn hơn: "Trước sự ra đi của Đan Thy và Hậu Hoàng, nhiều người muốn tìm hiểu về ung thư máu. Xin chia buồn cùng hai gia đình."

Lưu ý khi chọn: báo chí **không công bố loại ung thư máu** của hai người; caption và lời đọc không nên nói về loại bệnh, điều trị hay diễn tiến của họ. Nếu nêu tên thì chỉ nêu trong caption, không đưa tên hay hình ảnh vào video. Tuổi: Dân trí ghi Đan Thy 23 tuổi; bài Sức khoẻ & Đời sống ghi Hậu Hoàng 31 tuổi nhưng đường dẫn trong trang ghi 32 tuổi, vì vậy caption không nêu tuổi.

## Ảnh

Ảnh minh họa do AI vẽ (tả thực y khoa, không chữ trên ảnh, không mặt người, mọi ảnh có thẻ "Ảnh minh họa"), bác sĩ duyệt từng ảnh trước khi đăng. Xem `anh.json` (18 ảnh, 1 ảnh vẽ từ ảnh khác) và `canh-ke-hoach.md`. Ảnh dễ sai giải phẫu cần xem kỹ: 01 (mặt cắt xương), 02 (xương chậu), 04 (tế bào non chen lấn, vẽ từ ảnh 03), 15 (tế bào T gắn vào tế bào bệnh). Ước tính chi phí khoảng 0,33 USD (17 ảnh tạo mới + 1 ảnh sửa theo đơn giá thật của V054: 0,0174 USD/ảnh tạo, 0,0236 USD/ảnh sửa); trần 2 USD. `chi-phi.json` sẽ do `npm run anh` ghi khi vẽ thật (đợt này chưa gọi API).

## Âm thanh

Chỉ dùng **nhạc CC0 có tệp trong repo** (không phải ghi công, caption không có dòng "Nhạc"): `budding-of-consciousness` (chương 0–1), `vaporware` (2), `november-snow` (3), `contemplation` (4), `deep-blue-ambient-piano` (5, hạ thêm -2,5 dB ở c5-5 đến c5-9), `another-august` (6), `a-new-town` (7, bài kết 62 giây). Ít giai điệu dưới các đoạn nói về bệnh. Chưa nghe thử bản trộn; nghe trên loa điện thoại trước khi chốt. Phiên âm cần nghe lại sau khi tạo giọng: "benzen" (ben den), "lympho" (lim phô), "protein" (prô tê in), "CAR-T" (ca ti), AML/ALL/CML/CLL (đọc từng chữ cái); chưa chạy được `npm test` vì thư mục `video` ở worktree này chưa cài thư viện. Nếu đổi sang bài CC BY thì thêm dòng ghi công vào `post.json`. Không nêu bài chính của V055 để tránh trùng: người dựng kiểm tra trước khi render.
