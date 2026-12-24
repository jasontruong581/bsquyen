# Tự đánh giá video đã dựng (hình + tiếng)

Công cụ đo số trên file mp4 đã render rồi xuất ảnh để người duyệt xem bằng mắt. **Chỉ có số đo, không chấm đẹp/xấu**: ngưỡng bên dưới là gợi ý rút từ 21 video V035–V055 (đo 25/12/2026, số liệu ở `plans/reports/tu-danh-gia-cong-cu-va-so-lieu-261225.md`), không phải tiêu chuẩn cứng.

## Cài một lần (ngoài repo, Windows + GPU NVIDIA)

```powershell
C:\Users\Admin\AppData\Local\Programs\Python\Python313\python.exe -m venv D:\tools\danh-gia-venv
$py = "D:\tools\danh-gia-venv\Scripts\python.exe"
& $py -m pip install --upgrade pip
& $py -m pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu124
& $py -m pip install faster-whisper demucs soundfile numpy
setx DANH_GIA_PYTHON D:\tools\danh-gia-venv\Scripts\python.exe
```

- Dùng Python 3.13 (3.15 thiếu wheel). `torch` bản cu124 phải ghim 2.6 cùng `torchaudio` 2.6 để demucs lưu được wav; `import torch` trong `tu-danh-gia-nghe.py` chạy trước faster-whisper để ctranslate2 tìm thấy cuBLAS/cuDNN đi kèm torch.
- Model `large-v3` (whisper) và `htdemucs` tự tải lần chạy đầu vào cache người dùng (~3 GB + 80 MB). Whisper chạy `int8_float16` trên GPU (vừa RTX 2060 6 GB); không có CUDA thì helper tự lùi về CPU `int8` (chậm hơn nhiều).
- ffmpeg/ffprobe phải có trong PATH.

## Cách chạy

```powershell
cd video
$env:DANH_GIA_PYTHON = "D:\tools\danh-gia-venv\Scripts\python.exe"
npm run danh-gia -- "<video>\out\<slug>.mp4" "<thư mục video có script.json>" --ra <thư mục kết quả>
```

- Đối số 2 (thư mục video) tuỳ chọn; có thì tính WER so với `script.json`, không có thì bỏ phần so lời.
- Cờ: `--khong-nghe` (chỉ đo hình, không cần venv), `--khong-hinh` (chỉ đo tiếng), `--giu-tam` (giữ file tạm: mix.wav, giọng/nền tách).
- Một video ngắn ~1,5–2 phút xử lý ~1,5 phút, video dài ~8 phút ~6 phút. Phần tiếng dùng GPU: **đừng chạy khi đang render** (khoá `.worktrees\.gpu.lock`).
- Kết quả trong thư mục `--ra` (mặc định cạnh mp4): `ket-qua.json` (mọi số đo), `bao-cao.md`, `pho.png` (phổ toàn bài), `dau-video.jpg` (3 giây đầu, 7 ô mỗi 0,5 s), `luoi-NN.jpg` (khung giữa mỗi cảnh, 4 cột, tối đa 20 ô mỗi ảnh; mốc giây từng ô nằm trong `ket-qua.json` → `hinh.anh.luoi[].o` và trong `bao-cao.md`). Không vẽ chữ lên ảnh (ffmpeg drawtext lỗi Fontconfig trên máy này).

## Ý nghĩa chỉ số

Tiếng
- **WER mix / giọng tách**: chép lời bằng faster-whisper (tiếng Việt) trên bản mix cuối và trên giọng tách bằng demucs `htdemucs --two-stems=vocals`, so với lời trong `script.json` sau khi áp khối `phat_am` (đúng cách đưa cho TTS), chuẩn hoá (chữ thường, bỏ dấu câu, số và `%` đọc thành chữ, gộp cách đọc tư/bốn, lăm/năm, mốt/một, lẻ/linh, ngàn/nghìn), căn từ Levenshtein. Chỗ lệch kèm mốc giây và 5 chữ ngữ cảnh.
- **Giọng tách đúng?** cụm lệch ở mix mà ≥ một nửa chữ kịch bản lại đúng ở giọng tách → *nghi* nhạc/SFX che; kèm **giọng-nền tại chỗ (dB)** để kiểm: chỉ đáng tin là bị che khi chênh thấp (dưới ~10 dB). Chênh cao mà mix vẫn sai là Whisper hụt, không phải che.
- **(cuối bài)**: cụm lệch sau chữ khớp cuối cùng. Whisper hay bịa lời kết ("cảm ơn các bạn đã theo dõi…") khi hết giọng, đừng coi là lỗi video.
- **Giọng - nền** (cửa sổ 1 s, chỉ giây có giọng, RMS giọng tách trừ RMS phần còn lại): trung vị, % giây chênh < 10 dB, 5 cửa sổ tệ nhất (cách nhau ≥ 3 s).
- **LUFS tích hợp / true peak / LRA** (ffmpeg ebur128), **mẫu chạm trần** (|mẫu| ≥ 0,9999 trên bản mix giải mã), **lặng** > 1,5 s ở giữa (bỏ 1 s đầu/cuối, ngưỡng -45 dB).
- **Gai**: khung độ to tức thời (M, 400 ms) vượt mức M trung vị của các giây có giọng ≥ 4 dB; gom khung cách nhau ≤ 0,6 s. Thường là SFX gắt hoặc nhấn nhạc, nhưng một số chữ nhấn giọng cũng lên.

Hình
- **Đổi cảnh mạnh** (ffmpeg scene > 0,25) và **thay đổi đáng kể** (> 0,08) mỗi phút, tính trên khung thu nhỏ 480 px.
- **Chuyển động**: chênh trung bình giữa hai khung liền nhau mỗi giây (`tblend=difference` + `signalstats` YAVG, thang 0–255, khung xám 320 px); giây < 0,15 coi là gần như đứng yên; đoạn đứng yên dài nhất.
- **Độ trống**: dùng nguyên `kiem-khung-trong.mjs` (ô 40×40 phẳng; khung > 40% ô trống; khung đen; đoạn đứng yên ≥ 3 s theo freezedetect).
- **Độ màu** Hasler–Süsstrunk và **độ sáng** (0–255) lấy mẫu 1 khung/giây (khung 180×320 hoặc 320×180). Có tính cả thanh phụ đề đốt.
- **Mở đầu**: số lần đổi hình và chuyển động trong 3 giây đầu; có chữ to ở giây đầu hay không thì xem `dau-video.jpg`.
- Lưới ảnh: khung giữa mỗi cảnh (tối đa 40 khung video ngắn, 80 video dài > 180 s). Thứ tự thử: điểm đổi cảnh mạnh (`canh`), rồi thay đổi đáng kể đã gộp các điểm cách nhau < 1 s (`canh-nhe`); mỗi cách cần ≥ 12 cảnh, nếu không thì lấy đều mỗi ~6 s, tối thiểu 16 khung (`deu`). Quá nhiều cảnh thì lấy mẫu đều xuống mức tối đa (`...-lay-mau`). Chế độ đã dùng ghi ở `cheDoChonKhung`.

## Ngưỡng gợi ý (điểm xuất phát từ số đo thật, chỉnh theo kinh nghiệm)

| Chỉ số | Mức đã đo (V035–V055) | Gợi ý cần xem lại |
|---|---|---|
| LUFS tích hợp | -14,1 … -13,8 | ngoài -15 … -13 |
| True peak | -2,2 … -1,1 dBTP | > -1 dBTP |
| Mẫu chạm trần / lặng giữa > 1,5 s | 0 / 0 | khác 0 |
| Giọng - nền trung vị | 15 … 25 dB | < 15 dB |
| % giây giọng - nền < 10 dB | 0 … 6% | > 5%; mở từng cửa sổ tệ nhất để nghe |
| WER giọng tách | 3 … 19% | > 15% rồi xem từng cụm lệch (tên riêng, chữ Anh do Whisper sai nên nhiều cụm là giả) |
| Gai vượt mức giọng | tối đa +4,5 … +7,2 dB | ≥ +6 dB, nghe lại SFX tại mốc |
| % giây gần như đứng yên | 0 … 25% | > 10% hoặc đoạn đứng yên > 5 s ở video ngắn |
| Độ trống trung vị (ô 40×40) | lai ảnh AI 17 … 42%, 3D 3 … 76% | theo ngưỡng của `check:trong` |

## Hạn chế

- Whisper viết chữ Anh/tên riêng/viết tắt khác cách đọc phiên âm của `phat_am` ("ô xi" ↔ "oxy", "xê đê xê" ↔ "CDC") nên WER cao hơn thực tế; tên thuốc, mã bệnh đọc lẫn tiếng Anh sai nhiều nhất.
- Whisper đôi khi bỏ một đoạn dài trên bản mix (đã gặp 18 s ở V043) dù giọng tách chép đủ; và bịa lời kết sau khi hết giọng. Dùng WER giọng tách và cột "giọng-nền tại chỗ" để phân biệt.
- Demucs tách chưa sạch (vẫn rò nhạc/tiếng thở vào giọng, hoặc giọng vào nền), nên chênh giọng-nền là ước lượng.
- Điểm scene chỉ nhạy với đổi hình đột ngột; chuyển cảnh mờ dần hay camera 3D liên tục cho điểm thấp. Video 3D dài cho 0 cảnh đổi mạnh không có nghĩa là không đổi hình.
- Độ trống/màu/sáng tính cả thanh chữ đốt; số đo khác nhau theo kích thước khung nên chỉ so sánh trong cùng khổ.
