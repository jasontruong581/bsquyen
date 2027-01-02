# Công cụ tự đánh giá video và số đo V035–V055 (25/12/2026)

Chỉ ghi số đo thật; không phán xét thẩm mỹ. Ảnh để xem bằng mắt nằm cạnh số đo (mục "Kết quả ở đâu").

## 1. Tóm tắt

- Đã dựng công cụ `npm run danh-gia` (nhánh `feat/video-tu-danh-gia`, worktree `D:\Project\bsquyen\.worktrees\danh-gia`, đã push, chưa tạo PR). Đo được 21/21 video: 3D ngắn V035 V036 V039 V040 V041 V042, 3D dài V037 V038, lai ảnh AI ngắn V043 V044 V046 V047 V048 V049 V051 V052 V053 V055, lai dài V045 V050 V054.
- Tiếng giống nhau giữa hai phong cách ở mọi chỉ số mix: LUFS -14,1 … -13,8; true peak -2,2 … -1,1 dBTP; 0 mẫu chạm trần; 0 khoảng lặng > 1,5 s giữa video; giọng hơn nền trung vị 15,5 … 24,8 dB.
- Không cụm lệch lời nào có bằng chứng nhạc/SFX che giọng: 10 cụm "mix sai mà giọng tách đúng" đều có chênh giọng-nền tại chỗ 15,5 … 22,5 dB. Các chỗ lệch là do Whisper (chữ Anh/tên thuốc đọc theo phiên âm, bỏ một đoạn trên bản mix, bịa lời kết).
- Khác biệt rõ nhất nằm ở hình: lai ảnh AI đổi cảnh mạnh ~6,9 lần/phút, chuyển động chênh khung trung bình ~1,4, nền tối (độ sáng ~58); 3D ngắn đổi cảnh mạnh ~1,4 lần/phút nhưng chuyển động ~4,8, nền sáng (độ sáng ~98); 3D dài nền trắng (độ sáng ~222), chuyển động ~0,9, độ trống trung vị 67%.
- Mở đầu: 3 giây đầu 19/21 video không có lần đổi hình nào (V039 và V053 có 1); chuyển động 3 giây đầu 3D ngắn 3,3, lai ngắn 1,7, lai dài 0,5.

## 2. Cách cài (đã làm trên máy này)

```powershell
New-Item -ItemType Directory -Force D:\tools
C:\Users\Admin\AppData\Local\Programs\Python\Python313\python.exe -m venv D:\tools\danh-gia-venv
$py = "D:\tools\danh-gia-venv\Scripts\python.exe"
& $py -m pip install --upgrade pip
& $py -m pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu124   # torch 2.6.0+cu124, torchaudio 2.6.0+cu124
& $py -m pip install faster-whisper demucs soundfile numpy                                   # faster-whisper 1.2.1, ctranslate2 4.9.4, demucs 4.1.0, numpy 2.5.5
```

- CUDA chạy được cho cả hai: whisper `large-v3` `int8_float16` trên RTX 2060 (driver 560.94, CUDA 12.6), demucs `htdemucs --two-stems=vocals` trên CUDA. Không phải lùi về CPU.
- Gặp hai lỗi khi cài, đã xử lý trong `tu-danh-gia-nghe.py`: (1) faster-whisper không tự đọc file với PyAV 19 (`open() got an unexpected keyword argument 'metadata_errors'`) → helper tự giải mã âm thanh bằng ffmpeg rồi đưa mảng numpy vào Whisper; (2) `Library cublas64_12.dll is not found` → `import torch` trước khi nạp faster-whisper để dùng cuBLAS/cuDNN đi kèm torch.
- Model tải về cache mặc định của người dùng (Hugging Face cho `large-v3`, `torch hub` cho `htdemucs`).
- Biến môi trường: `DANH_GIA_PYTHON=D:\tools\danh-gia-venv\Scripts\python.exe`.

## 3. Lệnh chạy

```powershell
cd D:\Project\bsquyen\.worktrees\danh-gia\video
$env:DANH_GIA_PYTHON = "D:\tools\danh-gia-venv\Scripts\python.exe"
npm run danh-gia -- "<video>\out\<slug>.mp4" "<thư mục video có script.json>" --ra <thư mục kết quả>
node --test scripts/tu-danh-gia.test.mjs      # 12 test thuần JS (chuẩn hoá, phat_am, căn từ/WER, gom lệch, giọng/nền, gai, chuyển động, chọn khung); trong npm test đã thêm vào
```

Thời gian xử lý (RTX 2060): video ngắn 70–140 s, video dài 280–415 s (demucs 10–65 s, Whisper hai lượt, phần còn lại là ffmpeg và đo hình). Nguồn mp4: bản 1080 có phụ đề đốt trong `out/` của worktree `v0xx` — 3D lấy `<slug>.mp4`; lai dài lấy `v0xx-day-du-facebook-1080p.mp4`; V037/V038 lấy `<slug>.mp4` (cùng kích thước với bản facebook 1080p). `script.json` lấy cùng thư mục video đó.

Các điểm lệch so với đề bài, ghi rõ:
- Độ trống: dùng lại đúng `kiemTra` của `kiem-khung-trong.mjs` (nhận mp4 bất kỳ), không tự tính lại.
- Điểm scene tính trên khung thu nhỏ 480 px; chuyển động tính trên khung xám 320 px (cho nhanh).
- Lưới ảnh chia thành nhiều file `luoi-NN.jpg`, mỗi file ≤ 20 ô (4 cột × 5 hàng) cho dễ xem; mốc giây từng ô nằm trong `ket-qua.json` (`hinh.anh.luoi[].o`) và `bao-cao.md`.
- Khi ít hơn 12 cảnh theo điểm mạnh, thử điểm nhẹ đã gộp (`canh-nhe`), rồi mới lấy đều (`deu`). Chế độ dùng cho từng video: `deu` V035 V039 V040 V042 V037 V038; `canh-nhe` V036 V041 V043 V044 V046 V047 V048 V049 V051 V055; `canh` V052 V053 V045 V050 V054. (V037/V038 chỉ lấy đều vì 3D dài hầu như không có điểm đổi cảnh.)
- Một lần V045 báo `tu-danh-gia-nghe.py lỗi` giữa chừng (không có traceback vì stderr bị nuốt; có thể do tranh GPU với job khác), chạy lại thì xong.

## 4. Kết quả ở đâu

- `...\scratchpad\danh-gia\<id>\` (id = V035 … V055): `ket-qua.json`, `bao-cao.md`, `pho.png`, `dau-video.jpg`, `luoi-NN.jpg`. `ket-qua.json` còn có `tieng.giongNenTheoGiay` (RMS giọng/nền từng giây).
- Tổng hợp: `...\scratchpad\danh-gia\tong-hop.json` và `tong-hop.md` (cùng thư mục `danh-gia`). Thư mục gốc đầy đủ: `C:\Users\Admin\AppData\Local\Temp\claude\353c0f79f9ceb180\bb3a8a71-3339-5863-89b4-d7bdf0080e69\scratchpad\danh-gia\`.

## 5. Số đo

Chú thích: "WER mix" là so lời Whisper chép từ bản mix cuối với lời kịch bản đã áp `phat_am`; "WER giọng tách" cùng cách nhưng trên giọng demucs tách ra. Gai = độ to tức thời (400 ms) vượt mức giọng trung vị ≥ 4 dB. Chuyển động = chênh khung liền nhau trung bình (0–255). Độ trống theo `kiem-khung-trong.mjs`. "Mở đầu: chuyển động" là trung bình ba giây đầu.

### Tiếng — từng video

| Video | Nhóm | Thời lượng s | WER mix % | WER giọng tách % | LUFS | True peak dBTP | LRA | Mẫu chạm trần | Lặng >1,5 s | Giọng-nền trung vị dB | % giây <10 dB | Gai ≥+4 dB | Gai/phút | Gai max +dB |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| V035 | 3D-ngan | 88 | 7.1 | 9.3 | -13.8 | -1.9 | 1.8 | 0 | 0 | 18.6 | 0.0 | 4 | 2.71 | 4.9 |
| V036 | 3D-ngan | 95 | 7.1 | 5.7 | -13.9 | -2.0 | 2.5 | 0 | 0 | 18.5 | 2.2 | 13 | 8.23 | 5.3 |
| V039 | 3D-ngan | 88 | 12.1 | 12.1 | -13.9 | -2.0 | 2.4 | 0 | 0 | 24.5 | 2.3 | 9 | 6.11 | 4.9 |
| V040 | 3D-ngan | 142 | 17.3 | 15.6 | -14.0 | -1.8 | 2.1 | 0 | 0 | 24.8 | 0.0 | 20 | 8.46 | 5.8 |
| V041 | 3D-ngan | 90 | 8.0 | 8.9 | -13.9 | -2.0 | 2.7 | 0 | 0 | 18.4 | 1.1 | 10 | 6.66 | 5.2 |
| V042 | 3D-ngan | 89 | 11.2 | 19.2 | -14.0 | -2.0 | 2.0 | 0 | 0 | 19.8 | 0.0 | 8 | 5.38 | 5.7 |
| V037 | 3D-dai | 440 | 4.6 | 3.6 | -14.0 | -1.1 | 3.0 | 0 | 0 | 22.0 | 1.9 | 44 | 6.00 | 6.6 |
| V038 | 3D-dai | 464 | 6.1 | 12.0 | -14.0 | -2.0 | 2.6 | 0 | 0 | 20.6 | 0.9 | 48 | 6.21 | 7.2 |
| V043 | lai-ngan | 85 | 40.9 | 13.8 | -14.0 | -1.9 | 2.0 | 0 | 0 | 19.2 | 3.6 | 9 | 6.37 | 4.9 |
| V044 | lai-ngan | 84 | 8.4 | 6.5 | -13.8 | -2.0 | 2.0 | 0 | 0 | 22.3 | 3.7 | 10 | 7.15 | 5.4 |
| V046 | lai-ngan | 81 | 8.4 | 9.4 | -13.8 | -2.0 | 2.2 | 0 | 0 | 22.5 | 1.3 | 12 | 8.88 | 6.5 |
| V047 | lai-ngan | 85 | 12.5 | 13.4 | -14.0 | -2.0 | 2.2 | 0 | 0 | 22.3 | 1.2 | 11 | 7.74 | 5.8 |
| V048 | lai-ngan | 93 | 15.4 | 16.2 | -14.0 | -2.0 | 1.6 | 0 | 0 | 24.2 | 2.2 | 2 | 1.30 | 5.0 |
| V049 | lai-ngan | 87 | 5.9 | 5.9 | -13.9 | -1.9 | 2.4 | 0 | 0 | 19.0 | 5.9 | 6 | 4.13 | 6.5 |
| V051 | lai-ngan | 82 | 6.4 | 8.7 | -13.9 | -1.9 | 2.1 | 0 | 0 | 15.5 | 6.2 | 3 | 2.20 | 4.7 |
| V052 | lai-ngan | 86 | 6.5 | 7.2 | -14.0 | -1.8 | 2.3 | 0 | 0 | 22.6 | 1.2 | 5 | 3.49 | 5.6 |
| V053 | lai-ngan | 86 | 10.6 | 5.9 | -14.0 | -2.0 | 1.7 | 0 | 0 | 23.1 | 1.2 | 6 | 4.17 | 4.5 |
| V055 | lai-ngan | 87 | 4.8 | 3.3 | -14.1 | -2.2 | 2.0 | 0 | 0 | 21.2 | 3.5 | 7 | 4.82 | 4.7 |
| V045 | lai-dai | 449 | 8.7 | 9.8 | -14.0 | -1.9 | 2.0 | 0 | 0 | 22.1 | 0.7 | 59 | 7.88 | 7.2 |
| V050 | lai-dai | 488 | 9.2 | 13.8 | -14.0 | -1.9 | 2.6 | 0 | 0 | 22.5 | 0.8 | 58 | 7.13 | 7.1 |
| V054 | lai-dai | 493 | 6.9 | 6.2 | -14.0 | -1.9 | 2.1 | 0 | 0 | 24.2 | 1.0 | 53 | 6.45 | 6.0 |

### Hình — từng video

| Video | Nhóm | Đổi cảnh mạnh/phút | Đổi đáng kể/phút | Chuyển động TB | % giây đứng yên | Đứng yên dài nhất s | Trống trung vị % | Trống p90 % | % khung trống >40 | Đứng yên ≥3 s | Khung đen | Màu | Sáng | Mở đầu: đổi hình | Mở đầu: chuyển động |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| V035 | 3D-ngan | 0.0 | 2.7 | 3.91 | 3.4 | 3 | 52.2 | 64.4 | 68.2 | 0 | 0 | 39.0 | 95.5 | 0 | 1.08 |
| V036 | 3D-ngan | 1.9 | 19.6 | 2.68 | 0.0 | 0 | 60.8 | 78.8 | 100.0 | 0 | 0 | 43.4 | 82.9 | 0 | 4.40 |
| V039 | 3D-ngan | 1.4 | 4.8 | 4.52 | 0.0 | 0 | 62.1 | 84.0 | 93.2 | 0 | 0 | 53.8 | 99.8 | 1 | 1.55 |
| V040 | 3D-ngan | 0.0 | 2.1 | 1.91 | 2.8 | 2 | 46.3 | 65.2 | 75.7 | 0 | 0 | 78.7 | 96.6 | 0 | 0.65 |
| V041 | 3D-ngan | 4.0 | 38.0 | 8.46 | 0.0 | 0 | 34.7 | 59.7 | 40.0 | 0 | 0 | 52.9 | 102.2 | 0 | 4.91 |
| V042 | 3D-ngan | 1.3 | 11.4 | 7.45 | 0.0 | 0 | 3.2 | 30.9 | 4.5 | 0 | 0 | 51.2 | 110.7 | 0 | 7.33 |
| V037 | 3D-dai | 0.0 | 0.0 | 1.39 | 4.3 | 5 | 76.4 | 83.6 | 97.7 | 0 | 0 | 32.9 | 221.5 | 0 | 5.01 |
| V038 | 3D-dai | 0.0 | 0.0 | 0.37 | 25.2 | 6 | 57.3 | 81.9 | 92.6 | 0 | 0 | 35.5 | 223.7 | 0 | 0.64 |
| V043 | lai-ngan | 6.4 | 9.2 | 1.75 | 5.9 | 2 | 30.5 | 54.7 | 26.2 | 0 | 0 | 59.9 | 51.4 | 0 | 2.43 |
| V044 | lai-ngan | 6.4 | 10.0 | 1.21 | 0.0 | 0 | 39.9 | 55.9 | 48.8 | 0 | 0 | 47.0 | 48.7 | 0 | 1.01 |
| V046 | lai-ngan | 6.7 | 8.9 | 1.38 | 2.4 | 2 | 18.9 | 43.7 | 17.5 | 0 | 0 | 54.9 | 64.0 | 0 | 1.91 |
| V047 | lai-ngan | 5.6 | 9.9 | 1.40 | 4.7 | 2 | 32.2 | 49.0 | 31.0 | 0 | 0 | 63.0 | 51.7 | 0 | 0.97 |
| V048 | lai-ngan | 5.8 | 7.1 | 1.16 | 1.1 | 1 | 19.0 | 42.0 | 13.0 | 0 | 0 | 57.7 | 74.0 | 0 | 1.46 |
| V049 | lai-ngan | 6.9 | 8.9 | 1.43 | 1.1 | 1 | 17.3 | 36.1 | 9.3 | 0 | 0 | 41.5 | 64.1 | 0 | 1.74 |
| V051 | lai-ngan | 7.3 | 9.5 | 1.83 | 1.2 | 1 | 30.1 | 60.1 | 26.8 | 0 | 0 | 68.8 | 76.8 | 0 | 0.78 |
| V052 | lai-ngan | 8.4 | 10.5 | 1.51 | 1.2 | 1 | 36.2 | 51.5 | 42.9 | 0 | 0 | 30.7 | 49.1 | 0 | 0.77 |
| V053 | lai-ngan | 10.4 | 11.1 | 1.72 | 3.4 | 1 | 32.7 | 44.7 | 30.2 | 0 | 0 | 39.0 | 63.3 | 1 | 4.63 |
| V055 | lai-ngan | 4.8 | 8.9 | 1.06 | 8.0 | 2 | 35.4 | 67.4 | 37.2 | 0 | 0 | 31.9 | 36.6 | 0 | 1.23 |
| V045 | lai-dai | 3.6 | 5.9 | 0.97 | 7.3 | 9 | 42.4 | 66.5 | 53.1 | 0 | 0 | 38.3 | 50.8 | 0 | 0.43 |
| V050 | lai-dai | 5.3 | 6.6 | 1.30 | 3.9 | 9 | 35.8 | 54.9 | 36.5 | 0 | 0 | 45.5 | 52.6 | 0 | 0.56 |
| V054 | lai-dai | 5.1 | 5.4 | 1.28 | 2.4 | 8 | 21.9 | 45.1 | 16.3 | 0 | 0 | 53.9 | 68.8 | 0 | 0.58 |

### So sánh phong cách — tiếng

| Chỉ số | 3D-ngan (n=6) TB / trung vị | 3D-dai (n=2) TB / trung vị | lai-ngan (n=10) TB / trung vị | lai-dai (n=3) TB / trung vị |
|---|---|---|---|---|
| Thời lượng s | 99 / 90 | 452 / 452 | 86 / 86 | 477 / 488 |
| WER mix % | 10.5 / 9.6 | 5.3 / 5.3 | 12.0 / 8.4 | 8.3 / 8.7 |
| WER giọng tách % | 11.8 / 10.7 | 7.8 / 7.8 | 9.0 / 7.9 | 9.9 / 9.8 |
| LUFS | -13.9 / -13.9 | -14.0 / -14.0 | -13.9 / -14.0 | -14.0 / -14.0 |
| True peak dBTP | -1.9 / -2.0 | -1.6 / -1.6 | -2.0 / -2.0 | -1.9 / -1.9 |
| LRA | 2.3 / 2.3 | 2.8 / 2.8 | 2.0 / 2.0 | 2.2 / 2.1 |
| Mẫu chạm trần | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Lặng >1,5 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Giọng-nền trung vị dB | 20.8 / 19.2 | 21.3 / 21.3 | 21.2 / 22.3 | 23.0 / 22.5 |
| % giây <10 dB | 0.9 / 0.6 | 1.4 / 1.4 | 3.0 / 2.8 | 0.8 / 0.8 |
| Gai ≥+4 dB | 11 / 10 | 46 / 46 | 7 / 7 | 57 / 58 |
| Gai/phút | 6.26 / 6.38 | 6.11 / 6.11 | 5.02 / 4.50 | 7.15 / 7.13 |
| Gai max +dB | 5.3 / 5.3 | 6.9 / 6.9 | 5.4 / 5.2 | 6.8 / 7.1 |

### So sánh phong cách — hình

| Chỉ số | 3D-ngan (n=6) TB / trung vị | 3D-dai (n=2) TB / trung vị | lai-ngan (n=10) TB / trung vị | lai-dai (n=3) TB / trung vị |
|---|---|---|---|---|
| Đổi cảnh mạnh/phút | 1.4 / 1.4 | 0.0 / 0.0 | 6.9 / 6.6 | 4.7 / 5.1 |
| Đổi đáng kể/phút | 13.1 / 8.1 | 0.0 / 0.0 | 9.4 / 9.3 | 6.0 / 5.9 |
| Chuyển động TB | 4.82 / 4.22 | 0.88 / 0.88 | 1.44 / 1.41 | 1.18 / 1.28 |
| % giây đứng yên | 1.0 / 0.0 | 14.8 / 14.8 | 2.9 / 1.8 | 4.6 / 3.9 |
| Đứng yên dài nhất s | 1 / 0 | 6 / 6 | 1 / 1 | 9 / 9 |
| Trống trung vị % | 43.2 / 49.2 | 66.8 / 66.8 | 29.2 / 31.3 | 33.4 / 35.8 |
| Trống p90 % | 63.8 / 64.8 | 82.8 / 82.8 | 50.5 / 50.2 | 55.5 / 54.9 |
| % khung trống >40 | 63.6 / 71.9 | 95.2 / 95.2 | 28.3 / 28.5 | 35.3 / 36.5 |
| Đứng yên ≥3 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Khung đen | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Màu | 53.2 / 52.0 | 34.2 / 34.2 | 49.4 / 51.0 | 45.9 / 45.5 |
| Sáng | 97.9 / 98.2 | 222.6 / 222.6 | 58.0 / 57.5 | 57.4 / 52.6 |
| Mở đầu: đổi hình | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Mở đầu: chuyển động | 3.32 / 2.97 | 2.83 / 2.83 | 1.69 / 1.34 | 0.52 / 0.56 |

### 10 cụm lệch lời lớn nhất (cả cụm)

| Video | giây | kịch bản | nghe được | giọng tách đúng? |
|---|---|---|---|---|
| V043 | 55.9 | cũng làm yếu cơ tim và rượu bia nằm trong danh sách chất gây ung thư đã biết ở người theo xê đê xê nguy cơ một số loại ung thư tăng lên ở bất kỳ mức uống nào vậy mình làm gì uống ít hơn thưa hơn nghĩa là gan đỡ vất vả hơn nếu | các | có |
| V043 | 58.1 | nói với bác sĩ để được kiểm tra gan và hỗ trợ một ly bia đi qua ruột máu não và gan là nơi làm việc vất vả nhất phô lô | đăng ký kênh | có |
| V038 | 458.4 |  | mình nhé hãy đăng ký kênh để ủng hộ kênh của | - |
| V053 | 83.3 |  | mình nhé hãy đăng ký kênh để ủng hộ kênh của | - |
| V040 | 113.7 | nếu nôn ra máu đỏ tươi hoặc chất giống | uống | có |
| V043 | 57.7 | uống thường xuyên hoặc thấy khó bớt | ∅ | có |
| V040 | 74.3 | bi các bô nát mối nối kín | bicarbonate mono chín | không |
| V045 | 88.8 | xê đê xê xê ô pê đê | cdc copd | không |
| V043 | 59.8 | hiểu rõ hơn về cơ thể | ủng hộ kênh của | có |
| V041 | 12.6 | he mô glô bin loại prô | hemo denlobin loại tê dô | không |

### 10 cụm mix sai mà giọng tách đúng (nghi nhạc/SFX che)

| Video | giây | kịch bản | nghe được | giọng-nền tại chỗ dB | ngữ cảnh |
|---|---|---|---|---|---|
| V043 | 55.9 | cũng làm yếu cơ tim và rượu bia nằm trong danh sách chất gây ung thư đã biết ở người theo xê đê xê nguy cơ một số loại ung thư tăng lên ở bất kỳ mức uống nào vậy mình làm gì uống ít hơn thưa hơn nghĩa là gan đỡ vất vả hơn nếu | các | 21.1 | …uống uống nặng kéo dài [·] bạn uống thường xuyên hoặc… |
| V043 | 58.1 | nói với bác sĩ để được kiểm tra gan và hỗ trợ một ly bia đi qua ruột máu não và gan là nơi làm việc vất vả nhất phô lô | đăng ký kênh | 17.7 | …hoặc thấy khó bớt hãy [·] để hiểu rõ hơn về… |
| V040 | 113.7 | nếu nôn ra máu đỏ tươi hoặc chất giống | uống | 22.5 | …mau no và đầy hơi [·] bã cà phê đi ngoài… |
| V043 | 57.7 | uống thường xuyên hoặc thấy khó bớt | ∅ | 21.8 | …vất vả hơn nếu bạn [·] hãy nói với bác sĩ… |
| V043 | 59.8 | hiểu rõ hơn về cơ thể | ủng hộ kênh của | 18.2 | …vả nhất phô lô để [·] mình nhé… |
| V046 | 25.1 | cường giáp tim | cương ráp tin | 15.5 | …việc quá mạnh gọi là [·] đập nhanh sụt cân dù… |
| V047 | 35.6 | triệu chứng | điều ấu trứng | 22.1 | …ngược dễ xảy ra hơn [·] không chỉ là ợ nóng… |
| V050 | 325.7 | nếu có đái | nhiều co đài | 20.5 | …là kiểm soát huyết áp [·] tháo đường hãy kiểm soát… |
| V035 | 0 | rắc | tiếng giắc | 19.1 | … [·] bẻ cổ một cái nghe… |
| V041 | 85.1 | phô lô | ổc lồ | 16.8 | …nhóm làm việc không nghỉ [·] để hiểu rõ hơn về… |

### Lệch ở cuối bài (nghi whisper bịa lời kết)

| Video | giây | kịch bản | nghe được | giọng tách đúng? |
|---|---|---|---|---|
| V037 | 432.8 | phô lô để hiểu rõ hơn về cơ thể mình nhé | cảm ơn các bạn đã theo dõi và hẹn gặp lại | có |
| V044 | 82.9 | ∅ | cảm ơn các bạn đã theo dõi và hẹn gặp lại | - |
| V047 | 84.9 | ∅ | cảm ơn các bạn đã theo dõi và hẹn gặp lại | - |
| V054 | 491.6 | ∅ | cảm ơn các bạn đã theo dõi và hẹn gặp lại | - |

### 10 cửa sổ giọng-nền thấp nhất

| Video | giây | giọng dB | nền dB | chênh dB |
|---|---|---|---|---|
| V055 | 85 | -39.79 | -31.66 | -8.1 |
| V037 | 107 | -39.57 | -38.63 | -0.9 |
| V051 | 80 | -28.49 | -31.39 | 2.9 |
| V047 | 67 | -20.7 | -25.66 | 5 |
| V037 | 200 | -21.54 | -27.23 | 5.7 |
| V045 | 226 | -18.83 | -24.87 | 6 |
| V049 | 51 | -18.45 | -25.74 | 7.3 |
| V043 | 51 | -18.15 | -25.64 | 7.5 |
| V050 | 105 | -17.7 | -25.4 | 7.7 |
| V053 | 46 | -18.53 | -26.36 | 7.8 |

### 10 gai lớn nhất

| Video | giây | LUFS tức thời | vượt dB | trong lúc có giọng |
|---|---|---|---|---|
| V038 | 111.7 | -7.3 | +7.2 | có |
| V045 | 125.3 | -7.3 | +7.2 | có |
| V050 | 109.6 | -7.4 | +7.1 | có |
| V050 | 408 | -7.8 | +6.7 | có |
| V037 | 197.3 | -7.9 | +6.6 | có |
| V050 | 337.1 | -7.9 | +6.6 | có |
| V046 | 55.7 | -7.9 | +6.5 | có |
| V049 | 63.5 | -7.8 | +6.5 | có |
| V038 | 406.1 | -8.1 | +6.4 | có |
| V050 | 432 | -8.2 | +6.3 | có |

## 6. Nhận xét thuần số liệu

- WER giọng tách trung vị: 3D ngắn 10,7%, lai ngắn 7,9%, 3D dài 7,8%, lai dài 9,8%; khoảng giá trị từng video 3,3% (V055) … 19,2% (V042). Các cụm lệch nhiều nhất là tên thuốc/chữ Anh (hemoglobin, bicarbonate, CDC/COPD) và chữ Whisper nghe ra từ khác ("rắc" → "giắc", "cường giáp tim" → "cương ráp tin"); chưa nghe lại để biết từng chỗ là do TTS đọc sai hay do Whisper nghe sai.
- WER mix của V043 (40,9%) là ngoại lệ: Whisper bỏ trống đoạn ~56–75 s trên bản mix (chép 220 chữ; giọng tách chép 305 chữ), trong khi giọng-nền ở đó chênh 17–21 dB.
- Gai: cả hai phong cách ~5–7 gai/phút (lai ngắn 5,0; 3D ngắn 6,3; dài 6,1–7,2), mức vượt lớn nhất +4,5 … +7,2 dB. Toàn bộ 10 gai lớn nhất rơi vào lúc có giọng, nên một phần là chữ nhấn giọng chứ chưa chắc là SFX; cần nghe lại mốc giây để biết.
- Hình, 3D ngắn so với lai ngắn: đổi cảnh mạnh 1,4 so với 6,9 lần/phút; thay đổi đáng kể 13,1 (trung vị 8,1) so với 9,4; chuyển động 4,8 so với 1,4; độ trống trung vị 43% so với 29%; độ sáng 98 so với 58; độ màu 53 so với 49. Phạm vi 3D ngắn rất rộng (V042: trống 3%, chuyển động 7,5; V036: trống 61%, V039: trống 62%).
- Dài: 3D dài trống 57–76%, nền trắng (sáng 222), V038 có 25% số giây gần như đứng yên (đoạn dài nhất 6 s); lai dài trống 22–42%, đoạn đứng yên dài nhất 8–9 s (V045 V050 V054), 2–7% số giây đứng yên. Không video nào có khung đen hay đoạn đứng yên ≥ 3 s theo `freezedetect`.
- Cửa sổ giọng-nền thấp nhất (mục dưới): V055 giây 85 và V037 giây 107 có giọng chỉ -39,8 / -39,6 dBFS, sát ngưỡng "có giọng" (-40), nên có thể là đoạn kết/khoảng nghỉ chứ không phải nhạc lấn; chưa nghe lại. Các cửa sổ còn lại thấp nhất 2,9 dB (V051 giây 80, giọng -28,5 dBFS) và 5,0 dB (V047 giây 67).

## 7. Hạn chế đo

- Whisper chép chữ Anh/tên riêng/viết tắt theo mặt chữ ("oxy", "CDC") còn kịch bản dùng phiên âm ("ô xi", "xê đê xê"); WER vì thế cao hơn thực tế. Chưa có từ điển quy đổi ngược.
- Whisper bịa lời kết ("cảm ơn các bạn đã theo dõi và hẹn gặp lại", "hãy đăng ký kênh…") khi hết giọng: V037 V044 V047 V054 (đã đánh dấu "cuối bài") và V038, V053 (cụm tương tự nhưng không gắn cờ vì sau đó còn chữ khớp); các cụm này vẫn nằm trong WER mix/giọng tách.
- Whisper bỏ đoạn dài trên bản mix (V043) dù giọng tách chép đủ; cờ "giọng tách đúng" nên đọc cùng cột "giọng-nền tại chỗ", không dùng riêng.
- Demucs không tách sạch (giọng TTS có thể rò sang nền và ngược lại), nên chênh giọng-nền là ước lượng; RMS không có trọng số K nên nhạy với tiếng trầm. Ngưỡng "có giọng" -40 dBFS là chọn tay.
- Gai đo bằng độ to tức thời 400 ms so với giọng trung vị; không phân biệt SFX với chữ nhấn giọng.
- Điểm scene không bắt được chuyển cảnh mờ hoặc camera 3D liên tục (3D dài ra 0 cảnh); "ít đổi cảnh" ở 3D không có nghĩa hình đứng yên (xem chuyển động). Độ trống/màu/sáng tính cả thanh phụ đề đốt và so khổ khác nhau (dọc 1080×1920 với ngang 1920×1080) không công bằng tuyệt đối.
- Đo trên bản mp4 có trong out/ của từng worktree vào ngày 25/12. V049 và V055 đang được vẽ lại ảnh; nếu mp4 được dựng lại sau lúc đo thì số đo hình của hai video này không còn đúng với bản mới.
- Chưa so sánh được độ khớp hình-lời (ảnh đúng với nội dung đang nói), đọc chữ trên hình (OCR), hay chất lượng giọng TTS (ngắt nghỉ, ngữ điệu); chỉ có chép lời.
- Chưa chạy `npm test` toàn bộ (worktree mới chưa cài `node_modules` nên thiếu tsx); chỉ chạy `node --test scripts/tu-danh-gia.test.mjs` (12/12 qua). Chưa chạy các test khác của `video/`, vì không đụng tới.
- Chưa tạo PR theo yêu cầu. Ngưỡng gợi ý trong `docs/video-tu-danh-gia.md` rút từ chính 21 video này, chưa kiểm với video nào được duyệt hay bị từ chối.

Status: DONE_WITH_CONCERNS
Summary: Đã dựng và push công cụ tự đánh giá (chép lời so kịch bản, giọng/nền, độ to, gai, nhịp hình, chuyển động, độ trống, màu, ảnh xem) và đo đủ 21 video V035–V055 để so hai phong cách.
Concerns/Blockers: WER bị Whisper làm nhiễu (chữ Anh, bỏ đoạn, bịa lời kết); chưa chạy npm test đầy đủ (thiếu node_modules ở worktree mới); ngưỡng gợi ý chỉ rút từ 21 video này.
