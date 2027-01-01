# V068 "Rối loạn mỡ máu" (khổ ngang, khuôn lai ảnh AI): nguồn số liệu, ảnh và âm thanh

khung: ngang

Ngày truy cập tất cả nguồn: **26/12/2026**. Khuôn theo `NGUON.md` của V056 và V054: mỗi câu hoặc số liệu trong lời đọc có một dòng, kèm nguồn và ý trích. Mã cảnh ở cột đầu trỏ tới `script.json`.

## Quy ước và giới hạn khi kiểm nguồn (đọc trước)

- **Trích nguyên văn** = chuỗi trong dấu ngoặc kép mà công cụ đọc trang trả về là câu trên trang. Công cụ đọc trang chạy qua một mô hình nhỏ chọn lọc, nên **chưa đối chiếu lại bằng mắt với trang gốc**. **"Suy ra"** = kết luận hoặc lời dẫn của kịch bản. **"Qua tóm tắt tìm kiếm"** = chỉ đọc đoạn tóm tắt của công cụ tìm kiếm: nguồn yếu hơn.
- **Không mở được / không dùng:** trang WHO về bệnh tim mạch và trang WHO về mỡ máu (HTTP 403 ở các video trước; số liệu WHO lấy qua tóm tắt tìm kiếm); trang NHLBI về sàng lọc cholesterol (404); trang CDC về cholesterol **không** nêu các mức LDL, HDL, triglyceride (chỉ ghi tổng cholesterol ≥ 200 mg/dL là cao hoặc cận cao), nên các mức dùng trong lời đọc lấy từ **MedlinePlus** (Thư viện Y khoa Quốc gia Hoa Kỳ).
- **Đơn vị:** các mức trong lời đọc tính theo **mg/dL** (cách của nguồn Hoa Kỳ). Phiếu xét nghiệm ở Việt Nam thường ghi **mmol/L** (1 mmol/L cholesterol ≈ 38,7 mg/dL; triglyceride ≈ 88,6 mg/dL); lời đọc dặn người xem nhìn cột khoảng tham chiếu trên phiếu. **Chưa đối chiếu được khuyến cáo của Hội Tim mạch Việt Nam.**
- **Số liệu Việt Nam:** chỉ có một phân tích dữ liệu điều tra STEPS (bài Frontiers in Public Health 2022). Định nghĩa là cholesterol toàn phần lúc đói ≥ 6,2 mmol/L (khoảng 240 mg/dL) **hoặc** đang dùng thuốc hạ mỡ máu. Đây **không phải** tỷ lệ rối loạn lipid máu nói chung (ngưỡng cao, chỉ một chỉ số), nên thấp hơn nhiều so với các ước tính khác (một nghiên cứu khác ghi 53,5%, **nguồn khác, chưa kiểm**). Cố ý không đưa số 53,5% vào lời đọc.
- **Cố ý không đưa vào lời đọc:** tên thuốc (kể cả tên hoạt chất statin cụ thể), liều, mục tiêu LDL theo nhóm nguy cơ (30, 55, 70 mg/dL…), Lp(a), omega-3 viên, thực phẩm chức năng, tỷ lệ giảm nguy cơ nhờ statin, tên "mỡ máu di truyền" kèm thuật ngữ (chỉ nêu "mỡ máu cao di truyền"), tăng triglyceride rất cao và viêm tụy (chưa có nguồn đã đọc), "nước ép bưởi" ngoài câu của NHS.

## Danh sách nguồn chính

| Viết tắt | Nguồn | URL | Cập nhật / năm |
|---|---|---|---|
| CDC-CHOL | CDC Hoa Kỳ, About Cholesterol | https://www.cdc.gov/cholesterol/about/index.html | truy cập 26/12/2026 |
| CDC-TEST | CDC Hoa Kỳ, Cholesterol testing | https://www.cdc.gov/cholesterol/testing/index.html | truy cập 26/12/2026 |
| MLP-CHOL | MedlinePlus, Cholesterol | https://medlineplus.gov/cholesterol.html | truy cập 26/12/2026 |
| MLP-LEV | MedlinePlus, Cholesterol Levels (cập nhật 15/10/2024) | https://medlineplus.gov/lab-tests/cholesterol-levels/ | 10/2024 |
| MLP-TG | MedlinePlus, Triglycerides | https://medlineplus.gov/triglycerides.html | truy cập 26/12/2026 |
| NHLBI-ATH | Viện Tim, Phổi và Máu Quốc gia Hoa Kỳ, Atherosclerosis | https://www.nhlbi.nih.gov/health/atherosclerosis | truy cập 26/12/2026 |
| NHS-CHOL | NHS (Anh), High cholesterol | https://www.nhs.uk/conditions/high-cholesterol/ | truy cập 26/12/2026 |
| NHS-LOWER | NHS (Anh), How to lower your cholesterol | https://www.nhs.uk/conditions/high-cholesterol/how-to-lower-your-cholesterol/ | truy cập 26/12/2026 |
| NHS-STAT | NHS (Anh), Statins | https://www.nhs.uk/conditions/statins/ | truy cập 26/12/2026 |
| WHO-CVD | WHO, Cardiovascular diseases (CVDs) (qua tóm tắt tìm kiếm; bản 31/07/2025) | https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds) | 2025 (nguồn qua tóm tắt) |
| STEPS-VN | Frontiers in Public Health 2022, xu hướng yếu tố nguy cơ bệnh không lây ở Việt Nam theo điều tra STEPS 2010, 2015, 2020 (nhóm 25–64 tuổi) | https://www.frontiersin.org/articles/10.3389/fpubh.2022.1045202/full | 2022 |

## Chương 0 "Mở đầu"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c0-1 | Mỡ máu cao không đau, không ngứa, không làm mệt; chỉ xét nghiệm máu mới biết | NHS-CHOL, MLP-CHOL | NHS: "High cholesterol does not usually cause symptoms."; "You can only find out if you have it from a blood test." MedlinePlus: "There are usually no signs or symptoms that you have high cholesterol." Phần "âm thầm tăng suốt nhiều năm" là lời dẫn (NHLBI-ATH: mảng bám hình thành từ tuổi trẻ). |
| c0-2 | Các câu hỏi video trả lời | Không cần nguồn | Lời dẫn. |
| c0-3 | Mỡ máu là yếu tố nguy cơ kiểm soát được, bằng lối sống và khi cần bằng thuốc | MLP-CHOL, NHLBI-ATH | MedlinePlus: lối sống là bước đầu; "If the lifestyle changes alone do not lower your cholesterol enough, you may also need to take medicines." |

## Chương 1 "Mỡ máu là gì"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c1-1 | Mỡ máu = cholesterol và triglyceride; tên y khoa rối loạn lipid máu | CDC-CHOL, CDC-TEST | CDC: xét nghiệm "lipid panel or lipid profile" kiểm tra cholesterol và triglyceride. Tên "rối loạn lipid máu" là thuật ngữ y khoa quen dùng ở Việt Nam (bác sĩ xác nhận). |
| c1-2 | Cholesterol có trong mọi tế bào; cơ thể dùng để tạo hormone, vitamin D, chất giúp tiêu hoá; cơ thể tự làm đủ lượng cần; thức ăn động vật (lòng đỏ trứng, thịt, phô mai) đưa thêm | MLP-CHOL | "Cholesterol is a waxy, fat-like substance that's found in all the cells in your body."; dùng để làm hormone, vitamin D và chất tiêu hoá; "Your body makes all the cholesterol it needs."; "Cholesterol is also found in foods from animal sources, such as egg yolks, meat, and cheese." (Trang không nói cơ quan nào làm ra, nên lời đọc **không** nói "gan làm ra".) |
| c1-3 | Triglyceride là chất béo trong máu cơ thể dùng làm năng lượng; ăn dư năng lượng, nhất là đường, làm tăng | CDC-CHOL, MLP-TG | CDC: "a type of fat in your blood that your body uses for energy." MedlinePlus: nguyên nhân "Eating more calories than you burn, especially sugar". |
| c1-4 | Chất béo không hoà tan trong máu nên được chở trong hạt chất béo và đạm (lipoprotein); LDL và HDL | MLP-CHOL | "HDL and LDL are combinations of fat and protein that carry cholesterol through the blood." Vế "chất béo không hoà tan trong máu" là kiến thức nền sinh lý (không có câu trích đã đọc). |

## Chương 2 "LDL, HDL và triglyceride bằng lời đời thường"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c2-1 | Hình dung xe chở cholesterol; LDL quá nhiều thì cholesterol dễ bị bỏ lại thành mạch tạo mảng bám; cholesterol xấu | MLP-CHOL, CDC-CHOL | MedlinePlus: LDL "often called 'bad' cholesterol, since high levels lead to plaque buildup in arteries." Hình ảnh "xe chở / đường" là phép ví von của kịch bản. |
| c2-2 | HDL đưa cholesterol thừa về gan để thải; HDL cao liên quan nguy cơ thấp hơn; đừng nhìn riêng một chỉ số | MLP-CHOL, CDC-CHOL | MedlinePlus: HDL "returns cholesterol to the liver for removal." CDC: "HDL is known as 'good' cholesterol because high levels of it can lower your risk of heart disease and stroke." "Đừng nhìn riêng một chỉ số" là lời dẫn (bác sĩ xác nhận). |
| c2-3 | Mức lành mạnh người lớn: tổng < 200; LDL < 100; HDL ≥ 60 tốt nhất, < 40 (nam) hoặc < 50 (nữ) là thấp (mg/dL) | MLP-LEV | Bảng "Healthy Level" cho người từ 20 tuổi: Total "Less than 200"; LDL "Less than 100"; HDL "60 or higher is best; less than 40 is low" (nam), "less than 50 is low" (nữ); non-HDL "Less than 130". Trang **không có** nhãn "desirable/borderline". |
| c2-4 | Triglyceride: < 150 bình thường; 150–199 cận cao; ≥ 200 cao (làm tăng nguy cơ tim mạch) | MLP-TG | "Normal: Less than 150; Borderline high: 150 to 199; High: 200 to 499; Very high: 500 and above"; "Having a high level of triglycerides can raise your risk of heart diseases, such as coronary artery disease." Lời đọc nói "từ hai trăm trở lên là cao" (gộp "high" và "very high"). |
| c2-5 | Phiếu xét nghiệm ở Việt Nam thường ghi mmol/L; đừng so thẳng; nhìn cột khoảng tham chiếu | Không có nguồn đã đọc | **Kinh nghiệm thực tế, cần bác sĩ xác nhận**; hệ số quy đổi xem mục đầu. |
| c2-6 | Mục tiêu từng người do bác sĩ đặt, theo nguy cơ tim mạch tổng thể (tuổi, huyết áp, tiểu đường, hút thuốc, tiền sử) | NHS-STAT | NHS: statin dành cho người có nguy cơ tim mạch cao hơn, như tiểu đường, bệnh thận mạn, mỡ máu cao di truyền, hoặc đã có bệnh tim mạch. Chi tiết "tuổi, huyết áp" là yếu tố nguy cơ chung (suy ra). |

## Chương 3 "Mỡ máu và xơ vữa động mạch"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c3-1 | Xơ vữa: mảng bám gồm chất béo, cholesterol, canxi... tích tụ, cứng lại trong thành động mạch, làm mạch hẹp | NHLBI-ATH, CDC-CHOL | "Atherosclerosis is a common disease that develops when a sticky" plaque (fat, cholesterol, calcium, and other substances) "builds up and hardens in arteries, which narrows them and reduces blood flow." |
| c3-2 | Yếu tố nguy cơ: cholesterol máu cao, thói quen sống, gen | NHLBI-ATH | "Risk factors include high blood cholesterol, unhealthy lifestyle habits, and your genes." Câu "nếu bạn đã xem video về mảng xơ vữa trên kênh" nhắc V042 (`mang-xo-vua`) của kênh. |
| c3-3 | Mạch hẹp hoặc tắc: máu mang oxy giảm; đau thắt ngực, nhồi máu cơ tim, đột quỵ | NHLBI-ATH | "A decrease in blood flow can lead to symptoms like angina."; tắc có thể gây "heart attack, stroke, vascular dementia, erectile dysfunction, heart failure, or limb loss" (lời đọc chỉ nêu ba biến cố đầu). |
| c3-4 | WHO: bệnh tim mạch gây tử vong hàng đầu; khoảng 19,8 triệu người năm 2022; 85% do nhồi máu cơ tim và đột quỵ | WHO-CVD | Qua tóm tắt tìm kiếm của bản 31/07/2025: "19.8 million people died from CVDs in 2022, representing approximately 32% of all global deaths"; "85% of these deaths were due to heart attack and stroke". **Chưa mở trang WHO (403).** |
| c3-5 | Xơ vữa phát triển chậm, qua nhiều năm; mảng bám có thể bắt đầu từ thời trẻ | NHLBI-ATH | "Plaque often begins forming in childhood and worsens with age." |
| c3-6 | Phần lớn mọi người có thể phòng ngừa hoặc làm chậm xơ vữa; đôi khi giảm bớt nhờ lối sống kết hợp thuốc | NHLBI-ATH | "most people can prevent or delay atherosclerosis from developing" by heart-healthy living; sometimes "atherosclerosis can be reversed through healthy lifestyle changes and medicines." |

## Chương 4 "Không triệu chứng, vậy khi nào xét nghiệm"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c4-1 | Mỡ máu cao thường không triệu chứng; chỉ xét nghiệm máu biết được | NHS-CHOL | Như c0-1. "Cảm giác khoẻ không loại trừ" là suy ra. |
| c4-2 | Bộ mỡ máu đo cholesterol toàn phần, LDL, HDL, triglyceride; có thể cần nhịn ăn khoảng 8–12 giờ | CDC-TEST, MLP-LEV | CDC: "may need to fast (not eat or drink) for 8 to 12 hours"; MedlinePlus: "fast ... for 9 to 12 hours"; hai nguồn lệch nhẹ nên lời đọc nói "khoảng tám đến mười hai giờ" và "hãy hỏi trước khi đi". |
| c4-3 | Người trưởng thành khoẻ mạnh mỗi 4–6 năm (CDC); 20–65 tuổi khoảng 5 năm một lần (MedlinePlus) | CDC-TEST, MLP-LEV | CDC: "Most healthy adults should have their cholesterol checked every 4 to 6 years."; MedlinePlus: "Younger adults should have the test every 5 years." |
| c4-4 | Thường xuyên hơn nếu tiểu đường, bệnh tim, huyết áp cao, gia đình có bệnh tim mạch/mỡ máu cao; nam 45–65, nữ 55–65: 1–2 năm một lần | CDC-TEST, MLP-LEV | CDC: người có heart disease, diabetes, hoặc family history of high cholesterol nên xét nghiệm thường hơn; MedlinePlus: "Men ages 45 to 65 and women ages 55 to 65 should test more often, 'every 1 to 2 years.'" và nhóm nguy cơ gồm "family history of heart disease, high blood pressure, or diabetes". Ý "gia đình có bệnh tim mạch sớm" là suy ra. |
| c4-5 | Trẻ em: ít nhất một lần ở 9–11 tuổi và lần nữa ở 17–21 tuổi (CDC); sớm hơn nếu gia đình có mỡ máu cao di truyền | CDC-TEST | "at least once between ages 9 and 11"; "Adolescents: testing ... between ages 17 and 21"; trẻ béo phì hoặc tiểu đường có thể kiểm tra thường hơn. **Công cụ đọc trang báo có lỗi đánh máy trong câu của trang CDC.** Vế "sớm hơn nếu gia đình có mỡ máu cao di truyền" là kiến thức chung (bác sĩ xác nhận). |
| c4-6 | Việt Nam: phân tích điều tra STEPS, nhóm 25–64 tuổi, tỷ lệ cholesterol máu cao hoặc đang dùng thuốc hạ mỡ tăng từ ~4,5% (2010) lên ~15,6% (2020) | STEPS-VN | Bảng 4: 2010 **4,46%** (KTC 4,01–4,90); 2015 **10,31%** (8,69–11,94); 2020 **15,63%** (13,65–17,61). Định nghĩa: "TC from whole capillary blood after overnight fasting ≥6.2 mmol/l and/or currently on medicine". Phần thảo luận của bài ghi 2010 là 4,7% (lệch với bảng); lời đọc dùng số trong bảng. Mẫu 2015 và 2020 ở tuổi 18–69; số trong bài là nhóm 25–64. **Đây là một phân tích thứ cấp, ngưỡng cao, không đại diện cho "mỡ máu cao nói chung".** |

## Chương 5 "Vì sao mỡ máu tăng, và lối sống"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c5-1 | Nhiều lý do: nhiều chất béo bão hoà, ít vận động, thừa cân, hút thuốc, rượu bia; yếu tố gia đình | NHS-CHOL, MLP-CHOL | NHS: "It can also be caused by eating fatty food, not exercising enough, being overweight, smoking and drinking alcohol." MedlinePlus: "High blood cholesterol can run in families." |
| c5-2 | Có người ăn lành mạnh mà vẫn cao (di truyền); bệnh khác làm tăng: tiểu đường kiểm soát kém, tuyến giáp, gan, thận, một số thuốc | MLP-TG, MLP-CHOL | MedlinePlus (triglycerides): nguyên nhân gồm "Some genetic disorders; Thyroid disease; Poorly controlled type 2 diabetes; Liver or kidney disease; Certain medicines". Danh sách này nói về **triglyceride**; lời đọc nói chung cho mỡ máu (suy ra, bác sĩ xác nhận). |
| c5-3 | Với triglyceride: kiểm soát cân, vận động đều, không hút thuốc, hạn chế đường, thực phẩm tinh chế, rượu bia, thay chất béo bão hoà bằng chất béo lành mạnh hơn | MLP-TG | Lifestyle: "Controlling your weight; Getting regular physical activity; Not smoking; Limiting sugar, refined foods, and alcohol; Replacing saturated fats with healthier fats". |
| c5-4 | Giảm chất béo bão hoà (mỡ động vật, bơ, phô mai, kem, bánh ngọt, đồ chiên, dầu cọ, dầu dừa); ăn thêm cá béo, rau, trái cây, hạt, gạo lứt, ngũ cốc nguyên hạt | NHS-LOWER | "try to cut down on fatty food, especially food that contains a type of fat called saturated fat."; liệt kê butter, lard, ghee, cream, cheese, cakes, biscuits, coconut or palm oil; "oily fish, like mackerel and salmon"; wholegrain; "nuts, seeds, fruits, and vegetables". Ví dụ "đồ chiên rán" là ví dụ phổ biến (NHS nêu "fatty food, pies, sausages"). |
| c5-5 | Ít nhất 150 phút mỗi tuần vận động mức vừa (đi bộ nhanh, bơi, đạp xe), chia nhiều ngày; chọn môn thích | NHS-LOWER | "at least 150 minutes (2.5 hours) of moderate intensity exercise" weekly; "brisk walking, swimming, and cycling"; "Choose activities you enjoy so you'll keep doing them." (Phần "chia nhiều ngày" là suy ra.) |
| c5-6 | Bỏ thuốc, hạn chế rượu bia, cân nặng hợp lý; lối sống cần thời gian mới thấy trên xét nghiệm; kiểm tra lại theo lịch bác sĩ | NHS-LOWER | "Smoking raises cholesterol"; rượu: tránh uống thường xuyên hơn 14 đơn vị mỗi tuần (lời đọc không nêu số). Câu "cần thời gian" và "kiểm tra lại theo lịch bác sĩ" là lời dẫn thực hành. |

## Chương 6 "Thuốc statin và vì sao không tự ngưng"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c6-1 | Lối sống chưa đủ thì bác sĩ có thể kê thuốc; nhóm phổ biến nhất là statin; video không nêu tên thuốc | MLP-CHOL, NHS-STAT | "Statins are medicines used to lower cholesterol."; MedlinePlus: statin là một loại thuốc hạ cholesterol phổ biến. "Phổ biến nhất" là diễn giải (bác sĩ xác nhận). |
| c6-2 | Statin làm cơ thể sản xuất ít cholesterol hơn; viên uống mỗi ngày; dùng lâu dài | NHS-STAT | "They reduce the amount of cholesterol your body makes"; "They come as a tablet you take once a day."; "You'll usually take them 'long term.'" |
| c6-3 | Cân nhắc cho người nguy cơ tim mạch cao (tiểu đường, bệnh thận mạn, mỡ máu cao di truyền) và người đã có bệnh tim mạch để giảm nguy cơ nhồi máu cơ tim, đột quỵ; dựa trên nguy cơ tổng thể | NHS-STAT | "People at higher risk of cardiovascular disease, such as those with diabetes, chronic kidney disease, or inherited high cholesterol, or those aged 85 or over."; "offered to people who already have cardiovascular disease, to reduce the risk of a heart attack or stroke." Câu "không chỉ một con số" là lời dẫn. |
| c6-4 | Tác dụng phụ: đau đầu, chóng mặt, buồn nôn, mệt, đầy hơi, táo bón/tiêu chảy, đau cơ, khó ngủ; báo bác sĩ, có thể đổi thuốc hoặc liều; đau cơ nhiều bất thường nên báo sớm | NHS-STAT | Liệt kê tác dụng phụ như trên; "a doctor may switch you to another statin or change your dose." **"Đau cơ nhiều bất thường nên báo sớm" là lời khuyên an toàn, chưa có câu trích đã đọc.** |
| c6-5 | Bưởi/nước ép bưởi có thể làm tăng tác dụng phụ của một số thuốc nhóm này; mang thai hoặc dự định mang thai không dùng statin | NHS-STAT | "grapefruit or grapefruit juice, as it can increase side effects"; không dùng khi "pregnant or trying to get pregnant". Lời đọc thêm "một số thuốc nhóm này" (NHS: tuỳ loại, chưa trích). |
| c6-6 | Đừng tự ngưng hoặc tăng giảm liều, dù khoẻ hay xét nghiệm đẹp; hỏi bác sĩ/dược sĩ trước khi ngừng, vì cholesterol có thể bị ảnh hưởng | NHS-STAT | "Talk to a doctor or pharmacist before stopping," as your cholesterol levels may be affected. "Dù khoẻ hay xét nghiệm đã đẹp" là diễn giải của kịch bản. |
| c6-7 | Còn thuốc khác, có thể phối hợp; đừng tự thay thuốc bằng sản phẩm quảng cáo; vẫn giữ lối sống | MLP-CHOL | "People should keep up lifestyle changes while taking medication." Phần "thuốc khác, phối hợp" là kiến thức chung; **không nêu tên**. "Sản phẩm quảng cáo" là lời cảnh báo chung. |

## Chương 7 "Lời kết"

| Cảnh | Trong lời | Nguồn | Ý trích |
|---|---|---|---|
| c7-1 đến c7-3 | Nhắc lại ý chính; hẹn khám; chia sẻ; câu "Follow" | Như chương 1–6 | Lời tóm tắt, không có số liệu mới. |

## Cần bác sĩ xác nhận

1. **Các mức tham chiếu (c2-3, c2-4):** theo MedlinePlus (Hoa Kỳ). Khuyến cáo Việt Nam (Hội Tim mạch) có thể dùng ngưỡng hoặc mục tiêu khác (và đơn vị mmol/L). Bác sĩ chọn bộ số hợp thực tế khám ở Việt Nam, hoặc bỏ bớt số và chỉ giữ ý "nhìn cột tham chiếu".
2. **Triglyceride ≥ 200 gọi chung là cao (c2-4)**, bỏ mức "rất cao (≥ 500)". Có cần nói thêm nguy cơ viêm tụy ở mức rất cao (chưa có nguồn đã đọc) không.
3. **Số điều tra STEPS (c4-6):** là định nghĩa hẹp (cholesterol toàn phần ≥ 6,2 mmol/L hoặc đang dùng thuốc), nhóm 25–64 tuổi, nguồn là bài tổng hợp thứ cấp, không phải báo cáo của Bộ Y tế. Bác sĩ cho biết có giữ câu này không; nếu bỏ, chỉ mất c4-6.
4. **Tần suất xét nghiệm (c4-3 đến c4-5):** CDC (4–6 năm), MedlinePlus (5 năm; 1–2 năm với nam 45–65 và nữ 55–65) hơi khác nhau. Bác sĩ chọn câu theo thực hành ở Việt Nam (ví dụ có nên nói "từ 20 tuổi", "từ 40 tuổi").
5. **Nhịn ăn (c4-2):** nhiều nơi hiện cho phép xét nghiệm không nhịn ăn; lời đọc dặn hỏi trước. Bác sĩ xác nhận.
6. **Statin (chương 6):** (a) đối tượng cân nhắc dùng thuốc theo NHS (Anh), có thể khác hướng dẫn Việt Nam; (b) có nên nói rõ mức giảm nguy cơ (không nêu số); (c) câu "đau cơ nhiều bất thường nên báo sớm"; (d) "nước ép bưởi" ảnh hưởng tuỳ từng thuốc; (e) có cần nhắc xét nghiệm men gan, men cơ khi dùng thuốc.
7. **"HDL giống xe thu gom" (c2-2):** mô hình ví von đơn giản hoá; nghiên cứu cho thấy tăng HDL bằng thuốc chưa chứng minh giảm biến cố. Bác sĩ xác nhận mức đơn giản hoá, hoặc đổi câu.
8. **"Lipoprotein" và "chất béo không hoà tan trong máu" (c1-4):** kiến thức nền, chưa có câu trích; xác nhận.
9. **Nhắc V042 (c3-2):** "nếu bạn đã xem video về mảng xơ vữa trên kênh" chỉ đúng khi V042 đã đăng trước V068; kiểm lịch đăng, nếu chưa thì bỏ câu.
10. **WHO (c3-4):** số 19,8 triệu và 85% lấy qua tóm tắt tìm kiếm, chưa mở trang WHO (403); đối chiếu trên trang fact sheet.
11. **Ngày đăng:** `post.json` **không có `ngay_dang`** (chủ kênh/điều phối đặt).

## Ảnh

Ảnh minh họa do AI vẽ (tả thực y khoa, không chữ trên ảnh, không mặt người, mọi ảnh có thẻ "Ảnh minh họa"), bác sĩ duyệt từng ảnh trước khi đăng. Xem `anh.json` (18 ảnh, 1 ảnh vẽ từ ảnh khác) và `canh-ke-hoach.md`. Ảnh dễ sai giải phẫu cần xem kỹ: 01 (ba lớp thành động mạch), 02 (mảng xơ vữa, vẽ từ 01), 03 (hạt LDL và HDL: chỉ là minh họa), 08 (tim và động mạch vành), 09 (mạch máu não, chỗ tắc). Ước tính chi phí khoảng 0,32 USD (17 ảnh tạo mới + 1 ảnh sửa theo đơn giá thật của V054: 0,0174 USD/ảnh tạo, 0,0236 USD/ảnh sửa); trần 2 USD. Chưa gọi API (người điều phối vẽ).

## Âm thanh

Chỉ dùng **nhạc CC0 có tệp trong repo, chưa bị V062–V066 dùng** (không ghi công, caption không có dòng "Nhạc"); chọn trước khi dựng, nghe thử trên loa điện thoại. Bài chính (chương 0–1): `november-snow`; không trùng bài chính của V054 (`scp-x6x-hopes`), V056 (`budding-of-consciousness`) và V067 (`lifewave-2k`); chương phụ dùng lại một số bài CC0 của hai video kia (xem `canh-ke-hoach.md`). Chi tiết theo chương trong `canh-ke-hoach.md`. Phiên âm cần nghe lại sau khi tạo giọng: LDL, HDL, triglyceride, cholesterol, lipoprotein, lipid profile, statin, MedlinePlus, NHS, CDC. Kết quả kiểm giọng bằng Whisper ghi trong `plans/reports/kich-ban-v067-v069-261226.md`.

## Đổi lời và thẻ ngày 02/01/2027

| Cảnh | Đổi | Nguồn và ghi chú |
|---|---|---|
| c2-3, c2-4 | Thẻ ghi thêm mmol/L cạnh mg/dL | Số quy đổi (cholesterol chia 38,67; triglyceride chia 88,57), không phải trích dẫn. Ngưỡng gốc vẫn theo MedlinePlus. Chưa mở được văn bản của Bộ Y tế để đối chiếu. |
| c5-6 | Thêm thẻ giới hạn rượu bia theo đơn vị cồn | VnEconomy dẫn Bộ Y tế (https://vneconomy.vn/bo-y-te-uong-ruou-bia-khong-co-nguong-nao-la-an-toan.htm), là bài báo, không phải văn bản gốc. |
| c7-3 | "hoặc đã lâu rồi" thành "hoặc đã hơn năm năm", sửa thẻ theo | Khớp c4-3 (CDC: 4–6 năm). |
