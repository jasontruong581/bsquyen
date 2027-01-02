# Báo cáo lồng giọng và dựng V028 "Ung thư vú" (khổ ngang 16:9)

Ngày làm: 19/12/2026 (ghép tiếng bản YouTube và kiểm tra cuối xong ngày 21/12/2026). Worktree `D:\Project\bsquyen\.worktrees\v028-vu`, thư mục video `video\V028 - 2026-12-18 - ung-thu-vu\`. Không sửa mã nguồn, không commit, không tải lên Release, không đăng.

## Chuẩn bị
- `npm ci` trong `video\` chạy xong. Đã copy (robocopy /E) sáu thư mục timeline vào `video\public\` (benh-tieu-duong, benh-tieu-duong-day-du, viem-gan-b, hp-va-ung-thu-da-day, ung-thu-dai-truc-trang, cham-soc-giam-nhe-va-kiem-soat-dau); không đụng vào `D:\Project\bsquyen\video`.
- `docs\video-dai-render.md` không có trong worktree (cũng không có ở thư mục gốc), nên dùng đúng công thức trong yêu cầu.

## Lồng giọng
- `npm run voice -- V028`: 51 cảnh, 9 chương, tổng **454,5 giây** (7 phút 34,5 giây). Công cụ báo dài hơn 90 giây nên job đăng sẽ đăng qua /videos thay cho API Reels.

## Kiểm thử
- `npm test`: 323 test, **298 đạt, 0 lỗi, 25 bỏ qua** (bỏ qua có sẵn của các video khác). Test khung hình V028 `khung-day-du.test.ts` chạy riêng: 6/6 đạt, 0 bỏ qua. Test timeline V028 khớp script (51 cảnh, 9 chương) và test "mọi con số có trong NGUON.md" đều đạt.
- `npm run typecheck`: chỉ có 15 lỗi TS2307 đã biết (thiếu timeline V001–V016). Không có lỗi mới.

## Dựng
- Bản FB: `remotion render … V028-full-fb --concurrency=1 --gl=angle --color-space=bt709`, 13.635 khung, 1920x1080.
- Bản YT: cùng entry, `V028-full-yt`, thêm `--scale=1.3333333333333333 --crf=16`, ra 2560x1440 (xong lúc 14:09 ngày 19/12).
- Tiếng: loudnorm hai lượt (đo: I -19,66 / TP -5,81 / LRA 2,60) rồi WAV 48 kHz, ghép AAC 192k, copy luồng hình từ bản thô, `+faststart`. Lượt hai loudnorm tự chuyển sang chế độ "dynamic" vì tăng 5,7 dB để đạt -14 LUFS sẽ làm đỉnh vượt -1,5 dBTP, nên không dùng được linear thuần; kết quả vẫn đúng mục tiêu. Hai bản dùng chung một file tiếng đã chuẩn hóa (hình khác kích thước, tiếng giống hệt).
- Đã xóa raw-fb.mp4, raw-yt.mp4 và audio-norm.wav. Đã xóa `.render.lock` của video và khoá GPU của mình.

## File trong `out\`
| File | Byte |
|---|---|
| `v028-day-du-facebook-1080p.mp4` | 62.763.937 |
| `ung-thu-vu.mp4` (bản sao giống hệt, băm trùng bản FB) | 62.763.937 |
| `v028-day-du-youtube-1440p.mp4` | 100.581.192 |
| `v028-day-du-youtube.srt` | 17.421 |
| `khung-hinh.jpg` (fps=1/3, tile 6xN, rộng 240/ô) | 538.064 |
| `poster.jpg` (khung giây thứ 1, rộng 720) | 7.886 |

## Kiểm tra
| Mục | FB 1080p | YT 1440p |
|---|---|---|
| Kích thước / codec | 1920x1080 h264 yuv420p bt709, 30 fps | 2560x1440 h264 yuv420p, 30 fps |
| Hình / tiếng | 454,500 s / 454,507 s (lệch 0,007 s) | 454,500 s / 454,507 s (lệch 0,007 s) |
| Độ to (ebur128) | -14,0 LUFS, LRA 2,5 | -14,0 LUFS, LRA 2,5 |
| Đỉnh thật | -1,4 dBTP | -1,4 dBTP |
| blackdetect | 0 | 0 |
| Khung trắng (YMIN ≥ 230, lấy mẫu 2 khung/giây, 909 khung) | 0 (YMIN lớn nhất 174) | 0 (YMIN lớn nhất 174) |
| `check:video --wide` | tất cả OK | tất cả OK trừ dòng kích thước (script đòi 1920x1080 nên báo lỗi với 2560x1440; đây là hành vi mong đợi của bản 1440p, không phải lỗi hình) |

### Whisper (`kiem-giong.py V028`, model small, CPU, ngưỡng 0,85)
51 đoạn: 44 đạt, 7 dưới ngưỡng, 0 nghi lặp âm. Phần lớn điểm thấp là do Whisper viết số bằng chữ số (2024, 25.700, 99%) trong khi câu gốc đọc bằng chữ, hoặc nghe sai tên riêng nước ngoài. Danh sách:
- c0-2 (0,65): câu mở "Ung thư vú là ung thư phổ biến nhất…, năm 2024… hơn 25.700 ca mới". Whisper nghe "Ông Thư Vũ…" ở đầu câu. **Nên nghe lại**, vì là câu đầu của video và có số liệu.
- c1-5 (0,79): số 99%, 0,5–1%; Whisper nghe "ung thừa vũ", "nằm giới". Nên nghe lại phần "ung thư vú" và "nam giới".
- c2-1 (0,83): tên "William Halsted" phiên âm "Uy li am Hon xtét", Whisper nghe "Uili Amhorn ích tét". Tên riêng, nên nghe.
- c2-3 (0,79): "Heo In su rần Pơ lan" (Health Insurance Plan), "Niu Óoc", số 62.000. Nên nghe.
- c2-4 (0,84): năm 1976, "cắt bỏ khối u", "xạ trị"; Whisper nghe "mùa thử nghiệm", "xã trị". Nên nghe.
- c2-7 (0,67): 40%, 1980, 2020, 2,5% mỗi năm; chênh lệch chủ yếu do số và "Theo/Rồi". Nên nghe phần số.
- c6-3 (0,69): "Hội đồng Dự phòng Hoa Kỳ", 40 đến 74 tuổi, mỗi hai năm; Whisper nghe "Hội Đông dự phòng", "nhu ảnh". Nên nghe.

### Xem `khung-hinh.jpg` và các khung gốc
- Không thấy khung vỡ, chữ tràn khung hay khung trống. Hai ô cuối bảng ảnh là phần trống do không đủ khung (bình thường). Các chương hiển thị đủ nhãn, phụ đề dưới chân khung ngay ngắn.
- Đã lấy 10 khung gốc ở chương 4 (Dấu hiệu) và chương 5 (Tự khám vú) để nhìn rõ.

### Hình ngực/núm vú ở chương 4–5 (bác sĩ muốn kiểm tra cho Facebook)
Toàn bộ là nét vẽ phẳng, dạng sơ đồ, màu be nhạt, viền xanh đậm, không có chi tiết giải phẫu thật. Cụ thể:
- Thân trên: một khối thân trước, không đầu, không tay (hoặc hình người cắt ngang ngực), hai vú là hai vòng tròn trơn; núm vú chỉ là một chấm tròn nhỏ ở giữa vòng. Không có đường cong da thịt, không có lông, không có chi tiết khác.
- Các ô phóng to dấu hiệu (lõm da, da sần như vỏ cam, núm vú tụt vào, đóng vảy, tiết dịch/máu) là hình tròn có viền, bên trong là vòng núm vú đơn giản và vài nét/chấm; phần "dịch chảy, lẫn máu" là một giọt/vệt đỏ sẫm, vẽ trừu tượng, không gây rùng mình.
- Hình tự khám: ba chiếc gương oval có người cách điệu mặc áo (không lộ ngực) ở ba tư thế tay; sơ đồ nằm ngửa dùng vòng tròn xoắn ốc đồng tâm trên một bên vú và ba ngón tay vẽ đơn giản.
- Nhận định: mức độ giống sách giáo dục sức khỏe, **phù hợp để đăng Facebook** theo đánh giá của mình; quyết định cuối cùng vẫn thuộc về bác sĩ/chủ kênh. Chỉ có điểm lưu ý nhỏ: khung thân trên lộ hai vòng vú trơn với núm vú chấm tròn, nếu muốn an toàn hơn có thể thêm áo/che mờ, nhưng không bắt buộc.

## Vấn đề gặp phải
- GPU dùng chung với videoengineer, videobds, videodev, videogeneralknowledge và các worktree V029–V033: khi bắt đầu render YT phải chờ gần 1 giờ 10 phút (có một lần hết hạn mức chờ 60 phút, phải chạy lại bộ chờ, lần sau dùng thêm khoá chung `.worktrees\.gpu.lock` theo chỉ đạo mới). Render FB chạy ngay vì lúc đó GPU rảnh.
- Phiên bị gián đoạn do hạn mức/xác thực API; khi tiếp tục, `raw-yt.mp4` còn nguyên (2560x1440, 454,5 s, đúng độ dài bản FB) nên chỉ ghép tiếng.
- Cửa sổ Bash hỏng như đã biết; mọi lệnh chạy bằng PowerShell.
- Không có file mã nguồn nào bị sửa (`git status` sạch; `public/<slug>` và `out/` bị gitignore).
