# Nghiên cứu repo `doorlessai/explainer-video` cho pipeline video

Ngày: 24/12/2026. Đọc bản clone tạm (chỉ đọc, không cài, không chạy code nào của repo). Đường dẫn trích dẫn tính từ gốc repo, trừ khi ghi rõ là file của mình.

## 1. Repo là gì, chạy thế nào

- **Bản chất:** một "skill" cho agent lập trình (Claude Code, Codex, Cursor, Antigravity). Agent viết mỗi phim thành một trang HTML vẽ bằng Canvas, SVG và Three.js. Repo có 132 mẫu phong cách, phần lớn nhái phong cách kênh YouTube nổi tiếng (`README.md`, `skills/explainer-video/SKILL.md`). Bản 1.0.0 ra ngày 04/12/2026 (`docs/CHANGELOG.md`).
- **Hợp đồng thời gian:** mỗi cảnh là hàm thuần của `t` (giây), cấm `Math.random()` và `Date.now()`, trang lộ ra `window.seekTo(t)` (`docs/ARCHITECTURE.md`, `AGENTS.md`). Nguyên tắc này giống cách mình viết cảnh Remotion.
- **Đường dựng hình:** Playwright mở trang, tua từng khung `seekTo(f/fps)`, chụp JPEG q92 rồi đẩy vào ffmpeg x264 `-preset fast -crf 18`, một tab, không dùng GPU encode (`core/render/render-video.mjs`). Lệnh gộp `core/build-film.mjs` chạy lần lượt QA, TTS, trộn tiếng rồi dựng hình.
- **QA tự động:** `core/render/readcheck.mjs` lấy 8 mốc thời gian. Nó kiểm chữ cách mép ít nhất 14 px, hai khung chữ không chồng nhau quá 32%, khung không trống (độ lệch chuẩn điểm ảnh ≥ 4,5) và hình có chuyển động (chênh lệch giữa khung ≥ 1,2). Chữ chỉ được kiểm khi vẽ qua `st.drawText`, vì hàm này ghi lại khung chữ (`core/runtime/stage.js`, `skills/explainer-video/references/dual-aspect-qa.md`).
- **Giọng và chữ:** mặc định dùng `edge-tts` miễn phí, giọng mặc định chỉ có tiếng Anh và tiếng Trung, lấy mốc từng từ để ra `.srt`. Khi mất mạng thì dùng `say` của macOS (`core/audio/tts_align.py`). Có thêm adapter trả phí OpenSpeaker, giá từ 5 USD cho 1 triệu credit (`core/audio/openspeaker-tts.mjs`, `skills/explainer-video/references/audio-tts-guide.md`).
- **Âm thanh:** 14 SFX và 6 nền nhạc tự tổng hợp bằng NumPy/SciPy (`core/audio/synth_audio.py`). Nhạc tự hạ 9 dB khi có giọng, rồi chuẩn hoá -14 LUFS bằng `loudnorm` **một lượt** (`core/audio/mix_master.py`).
- **Phụ thuộc và chi phí:** chỉ cần `playwright-core` và `three ^0.170.0`, cùng bản three với mình (`package.json`). Không bắt buộc API trả phí. "0 USD" nghĩa là không gọi API sinh ảnh hay video. Agent vẫn tốn token để viết HTML: mỗi demo y khoa 24 giây dài 28–37 KB (`styles/amerra-medical-3d/demo/index.html` 36,8 KB, `styles/organ-physiology-anim/demo/index.html` 28,6 KB, `styles/clinical-procedure-3d/demo/index.html` 31,6 KB). Như vậy cách này **không** rẻ token hơn cách mình viết TSX từng cảnh.
- **Quảng cáo cài trong skill:** `SKILL.md` dặn agent chèn link tiếp thị Renoise (kèm UTM) và giới thiệu OpenSpeaker. `README.md` có mục nhà tài trợ. Vì vậy **không cài skill này cho agent của mình**, chỉ đọc và chép có chọn lọc.
- **Giấy phép:** MIT, Copyright (c) 2026 Crazy Mei (`LICENSE`, `package.json`). Mình được chép, sửa và dùng thương mại phần code, miễn giữ thông báo bản quyền và giấy phép trong file đã chép. MIT không cấp quyền cho nội dung bên thứ ba mà repo dẫn lại. Ví dụ: ảnh tham chiếu và bố cục mượn từ thumbnail của kênh khác (`styles/anatomy-orbit-tutorial/STYLE.md` ghi rõ mượn bố cục thumbnail của AnatomyZone), ảnh thẻ trong `docs/cards/`, ảnh mẫu trong `docs/thumbnails/art/`. Không lấy các thứ đó.

## 2. Bảng đánh giá

Thang công sức: nhỏ (≤ nửa ngày), vừa (1–2 ngày), lớn (> 2 ngày).

| Ý tưởng / thành phần | Cải thiện gì cho mình | Công sức | Hợp | Lý do |
|---|---|---|---|---|
| Kỹ thuật dựng giải phẫu thủ tục trong demo y khoa: ống quét tiết diện elip đổi bán kính dọc đường, tô màu đỉnh theo nhiễu để bề mặt có vân; mạch nhánh bám đúng bề mặt cơ quan (`sweep()`, `trace()` trong `styles/bio-cellular-micro/demo/index.html`); hồng cầu dùng `InstancedMesh` (`styles/amerra-medical-3d/demo/index.html`, `styles/cellular-bio-3d/demo/index.html`) | Chữa "sơ sài": bề mặt có vân, mạch máu chạy trên cơ quan, nhiều tế bào mà vẫn nhẹ GPU. Đúng thứ chủ kênh muốn: "3D thật, chi tiết". | vừa | **cao** | MIT, cùng three 0.170. Phải viết lại cho R3F. Mình đã có `loftTube` (`video/V018 …/canh-3d/ve-code.tsx`) nhưng chưa có nhiễu màu, tiết diện elip hay cách bám bề mặt. |
| Pass ống kính một quad shader: mờ theo độ sâu (thin-lens), bóng tiếp xúc kiểu AO và quầng sáng, đọc từ depth texture (`styles/cellular-bio-3d/demo/index.html`, khoảng dòng 205–230) | Tạo chiều sâu kiểu phim cho cảnh vi mô (tế bào, lòng mạch), bớt cảm giác "mô hình nhựa" | vừa | **cao** (cảnh vi mô) | Dưới 40 dòng GLSL và tất định theo `t`. Rủi ro: thêm render target nên tốn GPU RTX 2060, và có thể làm lại lỗi khung trễ khi dựng bằng seek2mp4. Phải đo bằng `npm run check:tre` (`docs/video-dai-render.md`). |
| Thẻ phong cách y khoa `STYLE.md`: bảng cảnh (giây, máy quay, hành động), bảng màu lấy mẫu kèm mã hex, mốc giây phải soi khung, mục "phạm vi y khoa" ghi rõ hình minh hoạ và kèm nguồn (`styles/amerra-medical-3d/STYLE.md`, `styles/organ-physiology-anim/STYLE.md`, `styles/pharma-moa-whiteboard/STYLE.md`) | Viết 3–4 thẻ phong cách của mình (nội soi, mặt cắt mô, tế bào vi mô, bảng cơ chế thuốc) để dùng lại qua nhiều video. Bớt token "thiết kế lại từ đầu" mỗi video, và có sẵn khuôn câu chữ YMYL. | nhỏ | **cao** | Chỉ là định dạng tài liệu. Mẫu "một tín hiệu, một đích, một hậu quả nhìn thấy, cảnh trước/sau khớp nhau" (`pharma-moa-whiteboard/STYLE.md`) hợp cho video về thuốc. |
| Sổ tay đạo diễn: câu tóm cảnh "người xem thấy [vật] làm [hành động] trong [môi trường], hé lộ [ý]"; thử che chữ 2 giây; mỗi nhịp tối đa 1 cụm chữ chính và 1 dòng phụ; dựng dần theo nhịp lời (0–0,3 s khung, 0,3–1,6 s cấu trúc, 1,6–2,4 s điểm nhấn kèm SFX, giữ 0,8–1,2 s); đổi tiêu điểm mỗi 3,5–5 s (`skills/explainer-video/references/director-playbook.md`, `SKILL.md` bước 2) | Thêm một cổng kiểm "sơ sài" ngay khi lên kế hoạch cảnh, trước khi tốn token code | nhỏ | **trung bình–cao** | Trùng một phần với "Chất lượng hình 2D" trong `docs/video-giong-dieu.md` (chủ thể 60–70%, tối đa 2 thẻ chữ, không đứng yên quá 1 s). Phần mới là câu tóm cảnh và phép thử che chữ. |
| Ý tưởng QA tự động của `readcheck.mjs` (khung trống hoặc đứng yên, chữ tràn mép hoặc chồng nhau) | Tự động hoá quy tắc 7 "khung > 40% nền trống" hiện đang soi tay. Có số đo khách quan cho "sơ sài". | nhỏ–vừa | **trung bình** | Không dùng được nguyên script: nó cần sổ chữ `st.drawText` và chỉ đo độ lệch chuẩn toàn khung, không đo tỉ lệ vùng trống. Phải viết script mới chạy trên MP4 của mình. |
| Nhạc tự hạ khi có giọng (-9 dB, `core/audio/mix_master.py`) | Nhạc to hơn ở khoảng nghỉ, nhỏ đi khi đọc | nhỏ | thấp | Không phải điểm đau. Nhạc của mình đứng yên ở mức 0.08 (`video/src/common/mix.tsx`), vẫn ổn. |
| Soạn cảnh một lần, ra cả 16:9 và 9:16 (`st.isPortrait`, `st.safe`; `core/runtime/stage.js`) | Có thể cắt Reels từ các chương của video dài, giảm chi phí mỗi video | lớn | trung bình (để sau) | Khung `canh-v2/` của video dài chỉ có bản ngang, phải bố cục lại hai khổ. Đáng cân nhắc sau đợt thử khuôn lai, chưa nên làm ngay. |
| Quy trình ảnh bìa: 5 câu móc kèm bằng chứng, 3 bố cục khác nhau, soi ở bề rộng 168 px, ảnh nền không chữ, chữ để trong SVG (`skills/explainer-video/references/thumbnails.md`) | CTR ảnh bìa video dài trên YouTube, chỉ số mà phase 3 sẽ đo | nhỏ | trung bình | Chỉ lấy checklist. Script cần Swift/WebKit trên macOS để xuất JPG và kho ảnh mẫu của repo. "Ảnh không chữ" thì phase 2 đã có (`plans/261223-1224-sau-video-va-thu-anh-ai/phase-02-chuan-bi-anh-ai.md`). |
| Thế giới ánh sáng ACES, bóng mềm PCF, môi trường PMREM thủ tục (`core/runtime/physical-world.js`) | — | — | thấp | **Trùng.** Mình đã dùng PMREM `RoomEnvironment` và đèn bám camera (`video/V018 …/canh-3d/canh.tsx`). Bóng và tone mapping đã có trong 16 file cảnh 3D (V005–V016). |
| Rung ống 3D | — | — | thấp | Repo không có cách chữa riêng. Nó chỉ nhắc "tạo hình học một lần, mọi biến đổi suy từ `t`" (`styles/cellular-bio-3d/STYLE.md`), điều V018 đã làm. Khung cố định trong `sweep()` chỉ đúng khi tiếp tuyến không song song trục Z, nên không phải lời giải chung. |
| Bộ dựng HTML + Playwright (`render-video.mjs`, `build-film.mjs`) | — | — | thấp | **Trùng và chậm hơn.** Nó chụp JPEG từng khung rồi encode x264 bằng CPU. `render:seek` của mình (NVENC) dựng V028 dài 454 giây trong khoảng 1,6 phút (`docs/video-dai-render.md`). |
| TTS `edge-tts` và OpenSpeaker | — | — | thấp | Mình đã có giọng VieNeu Ngọc Linh, khối `phat_am` và phụ đề theo từng từ. Edge-tts là dịch vụ không chính thức và không có sẵn giọng Việt trong cấu hình. OpenSpeaker trả phí và là link tiếp thị. |
| SFX và nhạc nền tự tổng hợp (`core/audio/synth_audio.py`) | — | — | thấp | **Trùng.** Mình có danh mục nhạc/SFX có giấy phép và `video/scripts/tao-sfx-tong-hop.mjs`. Nhạc tổng hợp bằng toán kém hơn nhạc thật. |
| Chuẩn hoá -14 LUFS | — | — | thấp | **Trùng.** Mình đã làm hai lượt, tốt hơn một lượt của repo. |
| 132 phong cách nhái kênh khác, MCP studio, plugin Antigravity | — | — | thấp | Phần lớn không phải y khoa. Nhái nhận diện kênh khác có rủi ro thương hiệu. |

## 3. Khuyến nghị và kế hoạch thử

**Nên lấy 3 thứ:**

1. **Thư viện giải phẫu thủ tục cho R3F**, chép và chỉnh từ demo MIT. Đặt ở `video/src/common/giai-phau/` gồm: ống quét elip đổi bán kính có nhiễu màu, mạch nhánh bám bề mặt, hồng cầu instanced, và pass ống kính tuỳ chọn. Đầu mỗi file giữ dòng bản quyền MIT của Crazy Mei.
2. **Thẻ phong cách và câu tóm cảnh.** Thêm vào `docs/video-giong-dieu.md` mục "Lên cảnh": mỗi cảnh một câu tóm, thử che chữ 2 giây, giới hạn chữ mỗi nhịp. Viết 3 thẻ phong cách đầu tiên (nội soi, mặt cắt mô, tế bào vi mô) theo định dạng `STYLE.md`, kèm mục "phạm vi y khoa": ghi hình minh hoạ, không liều, không hứa hẹn, có nguồn.
3. **Script kiểm "khung trống"** chạy trên MP4: lấy một khung mỗi 2 giây, đo tỉ lệ vùng nền (ít chi tiết) trong vùng y 250–1150 của Reels, báo khung vượt 40%, khung đen hoặc đứng yên. Script này là dụng cụ đo cho cả hai nhánh thử, không đổi hình video.

**Ràng buộc về thời điểm:** V041 trở đi đã dành cho 13 video khuôn lai ảnh AI. Mốc so sánh là các video 3D V029–V036, V039, V040 (`plans/261223-1224-sau-video-va-thu-anh-ai/phase-03-thu-va-do.md`). Đổi cách dựng 3D giữa chừng sẽ làm lệch phép so. Vì vậy:

- **Ngay bây giờ** (không đổi giao diện, áp cho cả hai nhánh): làm mục 3 và chạy ngược trên V029–V034 để lấy mốc. Mục 2 chỉ đổi cách lên kế hoạch cảnh; nếu áp thì áp cho cả hai nhánh.
- **Thử kỹ thuật (không đăng):** viết thư viện ở mục 1 và dựng một cảnh thử 15–20 giây, dọc 1080x1920 (ví dụ lòng mạch có hồng cầu trôi, rồi mặt cắt thành dạ dày). Giao subagent Sonnet trên worktree riêng.
  - Đạt khi: `check:tre` báo 0 khung trễ; `render:seek` chậm thêm không quá 30% mỗi khung so với cảnh V034 tương đương; không có khung đen hay trắng; script khung trống cho tỉ lệ thấp hơn trung vị V029–V034.
  - Chủ kênh chấm mù 1–5 về "chi tiết, giàu hình" trên 6 ảnh tĩnh của cảnh thử và 6 ảnh của V033/V034.
- **Thử đăng:** làm 2 Reels 3D "lắp ráp" có nhiều mạch máu hoặc tế bào. Chủ đề lấy ngoài 13 video khuôn lai, để chủ kênh chốt. Dùng nguyên giọng VieNeu, phụ đề, `Mix`, danh mục nhạc/SFX và quy tắc YMYL hiện có; mọi hình thủ tục gắn nhãn "Hình minh hoạ". Hai cách xếp lịch: đăng sau V053, hoặc chen vào nhưng loại khỏi cả hai nhóm so.
  - Đo giống phase 3: phần trăm xem trung bình, lượt xem 3 giây và 15 giây ở mốc 7 và 28 ngày, cộng tỉ lệ khung trống, điểm chấm mù, token và giờ làm mỗi video.
  - Với n = 2 thì chỉ xem được xu hướng, không đủ kết luận thống kê.
- **Chi phí ước tính** (chưa đo):
  - Không tốn API, vì đây là code thuần.
  - Thư viện và cảnh thử mất khoảng 1–1,5 ngày làm của agent. Script khung trống khoảng nửa ngày. Thẻ phong cách khoảng nửa ngày.
  - Mỗi Reel thử dự kiến tốn token ngang một Reel 3D hiện tại ở lần đầu, và giảm ở các video sau khi dùng lại thư viện. Cần đo thật, chưa có số.

**Không nên:** cài skill hay plugin của repo, đổi bộ dựng sang HTML/Playwright, đổi TTS, dùng âm thanh tự tổng hợp, hay dùng ảnh hoặc bố cục tham chiếu của kênh khác.

## 4. Câu hỏi chưa giải

1. Rung ống 3D đang gặp ở video nào, cảnh nào? Repo không chữa được, nên cần tìm nguyên nhân riêng. Hai giả thuyết chưa kiểm: (a) `setGrow` cắt `drawRange` giữa một vòng nên mép đầu ống răng cưa đổi theo từng khung (`video/V018 …/canh-3d/ve-code.tsx`); (b) khung Frenet lật trên đoạn cong gắt.
2. 2 Reels thử đăng sau V053 hay chen vào và loại khỏi phép so? Chủ kênh chọn.
3. `check:video` (8 hạng mục) không có trong `video/package.json` ở checkout chính. Nó nằm ở nhánh nào, đã đo vùng trống chưa? Nếu đo rồi thì mục 3 thu lại thành việc thêm ngưỡng.
4. Ngưỡng "chậm thêm không quá 30%" cho pass ống kính và cách chấm mù có cần chủ kênh chốt trước không?
