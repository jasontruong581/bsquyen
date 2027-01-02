# V034 "Đây là vi khuẩn HP" — render và thử seek2mp4 (22/12/2026)

## Phần A: bản chính

**Tệp (chờ chủ kênh duyệt, chưa tải Release, chưa sửa PR):**
- `D:\Project\bsquyen\.worktrees\v034\video\V034 - 2026-12-22 - hp-ben-trong\out\hp-ben-trong.mp4` (89 MB)
- cùng thư mục: `khung-hinh.jpg`, `poster.jpg`
- Nhánh `feat/video-v034-hp-ngan`, worktree `.worktrees\v034`. Commit đã push: `4d806b7 fix(video): V034 keep chime and music change clear of the cancer wording` (trên `5121c86`). Không có Co-Authored-By.

**Dựng:**
- `npm ci` xong; `npm run voice -- V034` 31,6 s, 15 cảnh, tổng **64,5 s** (trong khoảng 45–75 s; script báo "ngoài 40-55 s" thì bỏ qua theo dặn). Không có lỗi "Cảnh n: không có chữ".
- `npm test` 124/124 đạt; `npm run typecheck` sạch (không có TS2307 vì đã chép đủ timeline).
- Render: lần 1 **133,7 s** tổng (dựng hình 2,1 phút, cache lạnh); lần 2 sau khi sửa âm thanh **86,9 s** tổng gồm cả typecheck (dựng hình 1,3 phút). 1934 khung. Lưu ý: `scripts/render.mjs` không truyền `--concurrency=1` hay `--color-space=bt709`.

**Kiểm tra (bản cuối):**
- 1080x1920, 30 fps, h264; hình 64,467 s, tiếng 64,500 s, lệch 0,033 s (đạt < 0,05).
- Độ to **-14,0 LUFS**, đỉnh thật -1,5 dBTP.
- blackdetect = 0; YMIN lớn nhất 127, số khung YMIN >= 230 là 0 (kể cả đoạn tua lại 6–9 s: hình chuyển hồng nhạt, qua đáy ống, ra mâm cơm, không có khung trắng/đen).
- pix_fmt `yuvj420p`, color_space `bt470bg` (do script render không đặt bt709). Màu vẫn đúng mắt thường, chỉ ghi lại để biết.
- Đã xem khung fps=1/2 cả video, fps=4 cho 3 giây đầu, đoạn tua lại, ba đoạn "ung thư", cặp khung đầu/cuối:
  - Chữ nằm trong lề phải 160 px; phụ đề ở y khoảng 1150–1300; thẻ "Hiểu lầm thường gặp" và "Đi khám nếu" không tràn.
  - Quanh "ung thư" (33,2 s; 36,1 s; 39,1 s; 48,1 s) không có nhân vật cười hay bong bóng vui; HP chỉ hiện nhỏ ở nền.
  - Khung cuối gần giống khung đầu (cùng cảnh HP, SSIM 0,84): vòng lặp ổn, chỉ khác là khung cuối nền lớp lót sáng hơn khung đầu và có thêm dòng "Thông tin tham khảo…" nhỏ, mờ.

**Đã sửa 1 lỗi:** tiếng chuông `chime-soft-01` ("Tin vui") rơi 0,76 s sau "ung thư dạ dày" (39,1 s), và nhạc đổi sang `digital-clouds` bắt đầu từ 39,8 s, đều trong 2 s quanh chữ nặng. Dời chuông về `T.thoi + 0,55` (khoảng 41,55 s) và đổi nhạc sang `T.thoi` (41,0 s). Chỉ đổi `canh-3d/lop-phu.tsx`.

**Chưa sửa, nên chủ kênh xem:**
1. `stamp-impact-01` ("KHÔNG PHẢI") rơi ở 33,97 s, cách "ung thư" đầu tiên (33,2 s) 0,8 s. Tiếng đóng dấu nặng, không vui, nên để nguyên; đổi nếu chủ kênh muốn chặt hơn.
2. Đầu cảnh 5 (khoảng 13,5–14 s, "HP theo nước bọt"): một vùng chói trắng cục bộ giữa khung (không phải khung trắng toàn màn).
3. Đầu cảnh 6 (khoảng 16,0–16,5 s, "Ở đây,"): khung gần như nền đỏ trống khoảng nửa giây trước khi các vi khuẩn khác hiện ra.
4. Nhãn "Thực quản" (khoảng 14–15 s): đường kẻ rất dài, đầu chấm nằm bên trong thành ống mờ ở trái màn hình, không chạm hẳn vào một chi tiết rõ. Nhãn "Tế bào lót" chấm vào lớp tế bào ở bên phải đuôi HP, chấp nhận được.
5. Các cảnh 8–13 (khoảng 25–49 s) hình lớp lót rất nhạt, đặc biệt "Gần 1/2" (khoảng 46–49 s) gần như chỉ có hàng bi hồng nhạt, không có HP. Có thể chủ kênh muốn thêm hình.

**Whisper (`kiem-giong.py`, bản sao lấy từ `origin/feat/video-gan-nhiem-mo`, chạy rồi xoá, không commit):** 13/15 cảnh >= 0,85; không nghi lặp âm.
- Dưới 0,85: **s2 = 0,75** ("Ngâm mình giữa axit. Mà vẫn sống khoẻ." nghe ra "Nên mình giải sít và bận sống khỏe"); **s9 = 0,77** ("Niêm mạc viêm âm ỉ. Thường chẳng đau gì." nghe ra "Nhưng mà phim ấm y…").
- Sát ngưỡng: s6 0,85, s8 0,87, s13 0,86.

**Danh sách nghe lại:** HP đọc "hát pê" (s1, s5, s10, s11, s12, s13, s15); "Follow" đọc "phô lô" (s15, câu chốt); "axit" (s2 và s7, ưu tiên s2 vì Whisper nghe thành "giải sít"); "lớp nhầy" (s7); "mũi khoan" (s7); "nuốt nghẹn" (s14, 51,5 s); "âm ỉ" (s9); đọc giọng trầm, không tươi ở các câu có "ung thư" (s10 hai lần, s11, s13). Câu mở "Đây là vi khuẩn HP" và con số "hơn nửa thế giới" ở s15.

**Thiếu so với dặn:** trên máy chỉ có `timeline.json` của V002–V017 (lấy từ `.worktrees\v029\video\public`), không có thư mục `audio/` của các video đó. V001 và V018 có đủ từ checkout chính. Render V034 không cần `audio/` của video khác (chỉ cần timeline để biên dịch), nên không ảnh hưởng.

## Phần B: seek2mp4 0.2.9 (chỉ để so, không thay bản chính)

**Kết luận: không render được V034 (kể cả một video 2D khác) với bản bundle Remotion của repo, nên không có số so sánh thời gian/chất lượng.**

Cài đặt (ngoài repo): `...\scratchpad\seek2mp4-thu\` (`npm init -y`, `npm install seek2mp4@0.2.9`; repo và `package.json` repo không bị đụng).

`npx seek2mp4 setup --json` -> **ok: true**, không có mục fail/warn, không có đề xuất sửa hệ thống nên không làm gì thêm:
- Node 24.22.0; Electron tải về (khoảng 160 MB, nằm trong `node_modules` của thư mục nháp); GPU ANGLE D3D11 RTX 2060; Electron chạy trên NVIDIA; Direct NVENC 1 engine; NVOF API 5.0; ffmpeg 9.0.2 có libx264 (không có h264_nvenc, không cần vì seek2mp4 dùng NVENC trực tiếp); tự kiểm 1 s hết 0,86 s.
- Ghi chú: setup tự ghi tệp trạng thái `C:\Users\Admin\AppData\Local\seek2mp4\setup-0845f7be226f.json` (ngoài thư mục nháp). Không sửa registry hay driver.

Các lệnh đã chạy:
1. `npx remotion bundle src/index.ts --out-dir <nháp>\bundle-v034` (3,2 s, 109 MB, có cả `public/`). Không dùng tên `build/` vì hook của máy chặn đường dẫn đó.
2. `seek2mp4 render bundle-v034/index.html --composition hp-ben-trong --seek remotion -o ... --width 1080 --height 1920 --fps 30 --duration 64.466667 --workers 1 --stats`
   - Lần đầu thiếu `--duration` (không có `window.__fx` để đọc), phải truyền tay (1934 khung = 64,466667 s).
   - Sau đó lỗi: `Remotion composition "hp-ben-trong" did not mount within 30 s.` (34 s).
3. Phục vụ bundle bằng một server tĩnh Node tự viết (nghe 127.0.0.1:8765, có hỗ trợ Range) trong thư mục nháp, render lại bằng URL http: **cùng lỗi**. `--load-timeout 120000` không đổi gì (hạn 30 s cho "mount" là cố định).
4. Thử composition 2D `hp-va-da-day` (2 s): **cùng lỗi**, nên không phải do WebGL/3D hay do `.glb`.

Chẩn đoán (trong khung Browser pane, chỉ đọc): trang bundle nạp tốt qua http, `remotion_getCompositionNames` có `hp-ben-trong`, gọi `remotion_setBundleMode` cho composition đó thì hình hiện (watermark, "Hình minh hoạ"), các thẻ `<audio>` nạp xong (readyState 4), nhưng `remotion_renderReady` vẫn `false` với 2 `delayRender` chưa nhả sau hơn 25 s. Chưa xác định được `delayRender` nào treo (có thể liên quan lớp chung dùng cho mọi video như font, `Mix`/`<Audio>`; không có nhãn để đọc). Em chưa thử cách khác vì dặn là dừng nếu lỗi, không sửa mã nguồn repo để chiều nó.

Tiến trình đã dọn: server 127.0.0.1:8765 đã tắt, không còn electron/seek2mp4; khoá `.gpu.lock` và `.render.lock` đã xoá; cũng không còn tiến trình remotion/chrome-headless/VieNeu của mình.

**Đánh giá cho repo:** chưa nên dùng. Chưa chứng minh được nhanh hơn: bản chính render V034 chỉ mất 87–134 s (dựng hình 1,3–2,1 phút cho 64,5 s), rất khó đo thêm lợi thế đáng kể. Nếu muốn thử tiếp thì cần: (1) tìm `delayRender` nào treo trong bundle (thử bản bundle một composition đơn giản không `<Audio>`/font, hoặc chạy thử với DevTools), (2) tách tiếng: seek2mp4 không thu tiếng của trang; có `--audio <wav/mp3/m4a>` hoặc ghép bằng ffmpeg từ tiếng đã chuẩn hoá của `render.mjs` (loudnorm hiện đã nằm trong script), (3) `.glb` qua `staticFile()` phải qua server http như bước 3 (chạy từ `file://` đã không dùng được), (4) bản 1440p cần composition kích thước riêng vì seek2mp4 bắt `--width/--height` khớp composition, (5) encode: mặc định QP 11 NVENC, không có tương đương trực tiếp của `--crf=16`/`--color-space=bt709`, cần kiểm bằng ffprobe, (6) `--workers 1` và khoá GPU như quy ước repo; phải truyền `--duration` thủ công cho mỗi video.

## Còn lại cho chủ kênh
- Duyệt/sửa các mục "chưa sửa" ở trên và nghe lại danh sách.
- Chưa làm: Release, sửa PR #113, bảng `ops/lich-hen-dang`, merge.

## Sửa chói cảnh 5

- **Nguyên nhân:** mặt nước chấm là mặt phẳng rất bóng (`roughness 0.06`, `clearcoat 1`), phản chiếu ô đèn vuông của `RoomEnvironment` thành mảng cháy trắng khi máy lao xuống chén. Sửa: `roughness 0.55`, `clearcoat 0` (nước chấm bớt bóng ở cả cảnh 4; bố cục và lời giữ nguyên).
- **Cảnh 6 (nền đỏ trống ~16 s):** máy lùi ra ngoài ống thực quản nên thành ngoài che kín khung. Sửa: ẩn ống trong đoạn đó khi máy tới sát thành hoặc ra ngoài. Đã hết, thấy HP và các vi khuẩn khác.
- **"Gần 1/2" (46-49 s) không có HP:** để nguyên. HP bị thuốc diệt ở s12, thêm HP vào sẽ ngược ý "diệt HP giảm nguy cơ" (đổi ý đồ hình).
- **Kiểm lại bản cuối:** 1080x1920; hình 64,467 s / tiếng 64,500 s (lệch 0,033 s); -14,0 LUFS, đỉnh -1,5 dBTP; blackdetect 0; YMIN lớn nhất 126, không khung nào >= 230. Đoạn 12-17 s: YMIN trung bình 3, YMAX trung bình 255 (do chữ và viền chén trắng), YAVG cao nhất 146,8. Đã xem khung fps=4 đoạn 12-17 s: không còn mảng chói.
- **Ghi chú thêm (chưa xử lý):** khung trích từ mp4 sáng/nhạt hơn một chút so với `remotion still` cùng khung (PNG). Chưa xác định là do cách trích hay do đường mã hoá (yuvj420p/bt470bg).
- Commit đã push trên `feat/video-v034-hp-ngan`.
