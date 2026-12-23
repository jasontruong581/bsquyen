# Khung 16:9 cho video dài về bệnh (`video/src/dai/`)

Khổ 1920x1080, 30 fps. Nền sáng, chữ navy, nhấn cam, nhịp chậm, không Nô-nô. Mọi thành phần nhận `t` (giây hiện tại,
`useCurrentFrame() / FPS`) và mốc `at`/`den` (giây) lấy từ `timeline.json` qua `makeTimeline` (`S`, `E`, `W`) của `src/timeline.ts`.
Import một chỗ: `import {TheChuong, TheSoLieu, ...} from '../../src/dai'`. Ví dụ đủ thành phần: `vi-du.tsx` (chụp khung: đầu tệp).

## Cách đăng ký một video ngang
- `post.json`: thêm `"khung": "ngang"` (job đăng luôn đưa video này qua `/videos`, không qua API Reels).
- `src/Root.tsx`: mục video thêm `...KHUNG.ngang` (từ `./khung-hinh.mjs`); thiếu thì mặc định 1080x1920.
- `script.json`: `tts.pauses: "natural"` (nghỉ theo dấu câu), `scenes[].chuong` (tên chương, cảnh đầu chương), `scenes[].nghiSau` (giây nghỉ cuối chương). `timeline.json` sẽ có thêm `chuongs: [{ten, start}]`.
- Composition: `<NenSang/>`, các lớp theo giây, `<DauThuongHieu/>`, `<PhuDeNgang t tl/>`, `<ManKetNgang/>` trên cùng, `<Mix/>` (common/mix.tsx) cho giọng, nhạc, SFX.

## Thành phần (props chính, xem chú thích trong tệp)
| Thành phần | Dùng để | Props |
|---|---|---|
| `layout-ngang.ts` | `W`, `H`, `SAFE_NGANG` (vùng an toàn), `CONTENT` (vùng nội dung y 120-790), `MAU` | |
| `NenSang`, `DauThuongHieu` | nền xanh nhạt; "HIỂU ĐÚNG Y KHOA" mờ góc trên phải | `kieu`; `t`, `den` |
| `TheChuong`, `TheChuongTuTimeline` | thẻ tên chương, 3,2 s, trên 40% chiều cao | `t at ten so? dur?`; `t tl` |
| `TheSoLieu`, `HangTheSoLieu` | số lớn đếm lên + dòng nguồn ≥ 28 px; hàng 1-3 thẻ | `nhan giaTri/giaTriChu tienTo? donVi? ghiChu? nguon` (bắt buộc) |
| `MocThoiGian` | trục gãy (đoạn cổ đại nén) + con trỏ năm chạy theo lời | `moc[{nam,nhan}] doan[{tu,den,rong}] conTro[{t,nam}]?` (năm TCN là số âm) |
| `AnhLichSu` | ảnh Ken Burns + ghi công góc dưới trái | `src kichThuocAnh ghiCong` (bắt buộc), `chuThich? khung? kenBurns? minhHoa?` |
| `TheTen` | "Frederick Banting / Canada · 1921" | `ten phu? x? y?` |
| `PhuDeNgang` | phụ đề đốt vào hình, 2 dòng 48 px, đáy 88% | `t tl tuyChon?` |
| `ManKetNgang` | lời kết, thẻ "Hiểu Đúng Y Khoa", dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ." | `t at loiKet? moi? thamKhao?` |

Ví dụ: `<TheSoLieu t={t} at={S(5)} nhan="Đường huyết lúc đói" tienTo="≥ " giaTri={126} donVi="mg/dL" nguon="Theo Hiệp hội Đái tháo đường Hoa Kỳ (ADA)" />`.
Hàng thẻ dùng `HangTheSoLieu cacThe={[...]}` (cùng cỡ số, nảy vào lần lượt). Số trên hình phải có dòng trong `NGUON.md`.
Chữ nguồn/ghi công không nhỏ hơn 28 px (`SAFE_NGANG.sourceFontMin`). Không đặt `TheChuong` chồng lên `AnhLichSu`: cho cách nhau theo giây.

## Mã thuần (có test, chạy `npm test` trong `video/`)
- `chart-math.ts`: `countUp`, `formatVi` ("7.000", "6,5"), `yearX`, `tickYears`, `sampleSeries`, `seriesPoints` (đường đồ thị).
- `photo-card-math.ts`: `envelope`, `kenBurnsAt`, `imagePlacement`, `slideOffset`. `truc-gay.ts`: `makeTrucGay`, `namTaiThoiDiem`, `nhanNam`.
- `phu-de-chia.ts`: `chiaCumPhuDe` (cụm ≤ 84 ký tự, tách ở cuối câu/dấu phẩy). `srt.ts`: `toSrt(wordsOf(tl), tl.total)`.
Chép từ `videogeneralknowledge` (chỉ mã, không nhạc, SFX, ảnh): chart-math, photo-card-math, flat-math (`popScale`), util, srt, contact-sheet, check-video, ffmpeg.

## Công cụ (chạy trong `video/`)
- Giọng: `npm run voice -- V0NN`. Kiểm giọng bằng Whisper (so với câu đã phiên âm, ngưỡng 0,85):
  `& $env:VIENEU_PYTHON -I -X utf8 scripts\kiem-giong.py V0NN [--canh s1,s4]`; lệch mốc chữ: `scripts\voice_timing_check.py V0NN`.
- Phụ đề YouTube: `npm run srt -- V0NN` (ra `out/<slug>.srt`). Tờ lưới: `npm run sheet -- <mp4> [--every 6]` (ra `sheets/`).
- Kiểm video xuất: `npm run check:video -- <mp4> --wide [--seconds N] [--size=RỘNGxCAO] [--partial]` (H.264, 1920x1080 mặc định, 30 fps, -14 LUFS ±1, đỉnh ≤ -1 dBTP, không khung đen cuối). Bản YouTube 1440p: `--size=2560x1440` (khổ ngang tự tính là `--wide`).
- Chụp khung thử một cảnh: `npx remotion still <entry> <id> <ra.png> --frame=N --gl=angle`. Một tiến trình Remotion mỗi lúc (GPU 6 GB, concurrency 1).

## Cảnh 3D (ba-chieu.tsx)

`CanhBaChieu` là khung ThreeCanvas nền trong suốt (mặc định 1920x1080, nhận `rong`/`cao` để làm khung nhỏ hơn như vòng phóng to), đặt chồng lên nền 2D của chương. `useMoHinhGlb(tep)` nạp một .glb trong `public/` (vd mô hình BodyParts3D đã chuyển), trả hình học từng nút đã áp ma trận nút và giữ khung (delayRender) tới khi nạp xong; đặt `ThaKhiDaDung` trong cây R3F để thả khung sau lần dựng đầu. `MoiTruongMem` cho ánh sáng môi trường mềm, `MayQuay` đặt máy quay theo t. Entry nào có cảnh 3D phải `import '../src/common/mau-three'` ĐẦU TIÊN và dựng với `--gl=angle`. Dùng đầu tiên ở V024 (gan 3D bốn mức, cận cảnh mô gan).

## Chưa có (làm khi cần)
Nhãn chữ ngang (`overlays.tsx` `BigLabel` tính theo bề rộng 1080, không dùng cho khung ngang), đồ thị vẽ SVG hoàn chỉnh (mới có hàm toán).
