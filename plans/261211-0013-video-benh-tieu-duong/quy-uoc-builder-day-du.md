# Quy ước cho builder dựng bản đầy đủ V022 (khung ghép toàn video)

Ngày 11/12/2026. Worktree `D:\Project\bsquyen-wt-dai` (nhánh `feat/video-dai-tieu-duong`), thư mục `video\`, mã V022 ở `video\V022 - 2026-12-11 - benh-tieu-duong\canh-v2\`. Bốn builder làm song song, mỗi người một khe; bộ khung (tệp "của khung" ở mục 2) do người dựng khung giữ.

## 1. Bốn khe và quyền sở hữu

| Khe | Tệp (ghi đè stub) | Export | Chương | Cảnh |
|---|---|---|---|---|
| A | `canh-v2\ch-a.tsx` | `PhanA` | 0 Mở đầu (không ruy băng), 1 (xong, giữ dòng `Chuong1Pho`), 8 Kết | c0-1…c0-4; c8-1…c8-6 và màn kết |
| B | `canh-v2\ch-b.tsx` | `PhanB` | 2 Lịch sử, 4 Nguyên nhân | c2-1…c2-3, **s6-s8 có sẵn** (`DoanBanGiayS6S8`), c2-4…c2-6; c4-1…c4-5 |
| C | `canh-v2\ch-c.tsx` | `PhanC` | 3 Cơ chế, 5 Chẩn đoán | c3-1…c3-8; c5-1…c5-7 |
| D | `canh-v2\ch-d.tsx` | `PhanD` | 6 Xử lý, 7 Hai tình huống | c6-1…c6-9; c7-1…c7-9 |

Chữ ký bắt buộc: `export const PhanX = ({frame, hienPhuDe}: KheProps) => JSX | null` (`KheProps` từ `./day-du-chung`). `frame` là khung **tuyệt đối** trong cả video (30 fps, 14.774 khung); khe tự tra chương/cảnh và **trả null ngoài chương của mình** (khung ghép chỉ gắn khe vào đúng chương, nhưng đừng dựa vào đó). Chỉ dùng `frame`, không gọi `useCurrentFrame()` trong khe (khe không nằm trong `Sequence`, nhưng cứ thống nhất một nguồn). `hienPhuDe` chỉ để biết: **phụ đề, dấu thương hiệu, âm thanh do `day-du-tong.tsx` vẽ**; khe không tự vẽ phụ đề, không `Audio`.

Được làm:
- Ghi đè đúng tệp khe của mình (`ch-a/b/c/d.tsx`), giữ nguyên tên export và chữ ký.
- Tạo tệp MỚI riêng của mình trong `canh-v2\`, tên bắt đầu bằng tiền tố khe: `ch-a-*.tsx`, `ch-b-*.ts`, `ch-c-*`, `ch-d-*` (cảnh, vật, tiện ích, máy quay, mốc riêng). Muốn tiện ích dùng chung cho nhiều khe: vẫn tạo tệp mới của mình, đừng đưa vào tệp của khung.
- Thêm chữ trên hình vào `canh\chu-tren-hinh.ts` (mục 6).
- Thêm hàm thuần mới của mình kèm test `canh-v2\ch-x-*.test.ts` (chạy trong `npm test`).

Không được sửa (nếu thấy lỗi: báo lại, người dựng khung sửa): `pho-te-bao.tsx`, `the-gioi-pho.tsx`, `the-gioi-ban-giay.tsx`, `ban-giay-phan.tsx`, `ban-giay-vat.tsx`, `ban-giay-hang.ts`, `ban-giay-may-quay.ts`, `may-quay.ts`, `phan-pho.tsx`, `bien-va-nha.tsx`, `bua-an.tsx`, `hat-pho.ts`, `day-du-tong.tsx`, `day-du-chung.tsx`, `ch1-pho.tsx`, `ch2-ban-giay.tsx`, `nhac-sfx-day-du.tsx`, `dong-bo-day-du.ts`, `moc-day-du.ts`, `entry-*.tsx`, `canh\moc.ts`, mọi `index.ts(x)` và barrel (`src\dai\index.ts`, `src\dai\the-gioi\index.ts`, `src\dai\giay\index.ts`), `src\common\*`, `package.json`, `script.json`; riêng `NGUON.md` chỉ được thêm dòng vào bảng (xem mục 6). Không commit tệp của khe khác. Mỗi builder commit riêng, chỉ tệp của mình (conventional commit, không nhắc AI, không `out/`).

## 2. Nguyên liệu dùng lại (chỉ import)

- **Phố tế bào**: `canh-v2\the-gioi-pho.tsx` (mẫu lắp ngay đầu tệp; ví dụ chạy được: `mau-lap-the-gioi-pho.tsx`, composition `V022-mau-pho`). `PhongCanhPho`, `BoDoi`, `MachMau` (prop `ho` 0..1 = máu đặc vì ứ đường), `XuongPho`, `MangTruot`, `NhaPho` (đèn/mắt, `ton` = vẻ mệt), `CuaVaOKhoa` (ổ khoá, `ri` = rỉ), `HangGlucoseCho` (`so` hạt), `DuongUKinSong`, `BienGoTong`, `BienChiDuong`, `HangNguoi` (người hạt đậu không mặt), `HatGlucose`, `ChiaKhoa`, `TienCanh`, `HatBuiSang`. Máy quay riêng: `makeCamera` (`src\dai\the-gioi`).
- **Bàn giấy**: `canh-v2\the-gioi-ban-giay.tsx` (chú thích đầu tệp): `MAU_BAN`, `BanGiayDefsTong`, `BanGiayNen`, `DoDe`/`DO_XA`/`DO_GIUA`, `TienCanhBan`, `Khoanh`, `RuyBangGiay`, và từ `src\dai\giay`: `ToGiay`, `LichXe`, `ToLichTrang`, `NetMuc`, `VongMuc`, `ChuVietTay`, `NhanVietTay`, `ButChi`, `HinhMuc`, `Lo`. Đồ của s6-s8 (`BoLoc`, `GiuongBenh`, `Khay`, `BieuDo`...) có mốc cứng theo bản thử: chỉ dùng qua `DoanBanGiayS6S8`.
- **Mốc và khung** (`day-du-chung.tsx`, `moc-day-du.ts`): `chuongTaiKhung(frame)`, `khungBatDauChuong(i)`, `khungHetChuong(i)`, `khungCanh('c5-2')` ({tu, den} khung), `canhTaiKhung(frame)`, `loiCanh(id)`, `tuKhoa('c5-2', '126')` (giây tuyệt đối của chữ/cụm; hoặc chỉ mục chữ), `tu(id)`, `sangKhung(giây)`, `canh` (danh sách {id, batDau, ketThuc, nghiSau, hetCanh}). Mọi hành động chính của hình rơi đúng chữ khoá qua `tuKhoa`, không đặt giây tay.
- **Ruy băng chương**: `RuyBangChuong({frame, ten: nhanChuong(i), batDau: khungBatDauChuong(i), kieu: 'pho' | 'giay'})`: dải góc trên trái, 2,5 s, từ 0,2 s sau đầu chương. Chương 0 không có; Chương 1 (PhanPho) đã có sẵn; Chương 2 do `ch-b.tsx` vẽ kiểu `'giay'`.
- **Khe giữ chỗ**: `KheGiuCho({frame, chuong})` (stub "[CHỖ GIỮ: Chương N, cảnh id]" + lời đọc): để lại cho cảnh bạn chưa dựng, bạn dựng tới đâu thay tới đó.

## 3. Khoá render và dựng khung tĩnh

Một tiến trình Remotion/ffmpeg nặng mỗi lúc (GPU 6 GB). Trước khi `remotion still/render`: tạo độc quyền `D:\Project\bsquyen-wt-dai\.render.lock`, xoá ngay khi xong (`try/finally`); khoá cũ hơn 45 phút mà không có tiến trình thì coi là mồ côi và xoá. Chờ khi khoá đang có (đừng chạy song song). PowerShell:

```powershell
$lock = 'D:\Project\bsquyen-wt-dai\.render.lock'
$fs = [IO.File]::Open($lock, 'CreateNew', 'Write', 'None')   # lỗi nếu đã có: chờ rồi thử lại
try {
  Set-Location 'D:\Project\bsquyen-wt-dai\video'
  npx remotion still "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/entry-full.tsx" V022-full-fb out.png --frame=4540 --gl=angle
} finally { $fs.Close(); Remove-Item $lock -Force }
```

- Khung tĩnh một cảnh của mình: chọn `--frame` = `khungCanh('<id>').tu + vài chục` (xem bảng mốc), composition `V022-full-fb` (có phụ đề) hoặc `V022-full-yt` (không phụ đề); mỗi khung khoảng 4 s.
- Đoạn ngắn: `npx remotion render <entry> V022-full-fb out.mp4 --frames=A-B --concurrency=1 --gl=angle --color-space=bt709`. Ngoài `out/` hoặc thư mục tạm, đừng commit video.
- Đừng để tiến trình sót: chỉ dừng tiến trình do mình khởi chạy.

## 4. Bảng mốc chương (khung tuyệt đối, 30 fps)

| Chương | Tên | Bắt đầu (giây) | Khung đầu | Khung hết (độc quyền) | Số khung | Giữa chương |
|---|---|---|---|---|---|---|
| 0 | Mở đầu | 0 | 0 | 968 | 968 | 484 |
| 1 | Tiểu đường là gì | 32,26 | 968 | 2213 | 1245 | 1591 |
| 2 | Lịch sử | 73,77 | 2213 | 4534 | 2321 | 3374 |
| 3 | Cơ chế | 151,14 | 4534 | 6376 | 1842 | 5455 |
| 4 | Nguyên nhân | 212,52 | 6376 | 7681 | 1305 | 7029 |
| 5 | Chẩn đoán | 256,04 | 7681 | 9227 | 1546 | 8454 |
| 6 | Xử lý | 307,56 | 9227 | 11448 | 2221 | 10338 |
| 7 | Hai tình huống cần biết | 381,61 | 11448 | 13377 | 1929 | 12413 |
| 8 | Kết | 445,91 | 13377 | 14774 | 1397 | 14076 |

Tổng 14.774 khung (492,45 s). Từng cảnh: `bang-canh-day-du.md` (cùng thư mục) và `khungCanh(id)`. Mỗi chương kết thúc bằng 2,4 s nghỉ (không lời); cảnh "chiếm" màn hình tới đầu cảnh kế (`hetCanh`). Điểm nối **Chương 1 → Chương 2** (đã làm): phố co thành hình vẽ trên tờ giấy tại khung 2213; Chương 2 mở bằng bàn giấy. **s6-s8**: `KHUNG_BAN_GIAY` = [2948, 3935) (đầu s6 trừ 0,01 s tới đầu c2-4). Ở khung 2948 màn hình PHẢI là khung đầu của PhanBanGiay (mặt bàn #E3CFA6, tờ giấy con phố 1500x844 ở giữa, máy quay HOME (960, 540) zoom 1); c2-1…c2-3 (khung 2213-2948) nên kết thúc ở đúng trạng thái này (hoặc cắt/mờ ngắn sang). Sau s8 (khung 3935) bàn giấy đã lùi xa; c2-4 nên bắt đầu bằng cắt hoặc mờ.

## 5. Quy tắc hình (huong-hinh-v2.md; mục 2 và 6)

- Không gợi liên tưởng giải phẫu ngoài ý muốn (không cơ quan người thật, không máu, không kim đâm da, không cảnh tiêm; tuỵ chỉ là xưởng vẽ phẳng).
- Vật ẩn dụ có hai chấm mắt và một nét mày, không miệng. **Đoạn nặng** (đường ứ, biến chứng, hạ đường huyết, nhiễm toan ceton, cấp cứu): mắt trung tính hoặc lo, không nét vui, không SFX, nhạc hạ 2-3 dB. Chương 7 chữ to, máy quay gần như đứng (trôi 1-2%), ít vật.
- **Người bệnh không có mặt**: dáng hạt đậu, kèm nhãn "Hình minh họa" (`CHU.hinhMinhHoa`). Người lịch sử: nét mực, nhận ra nhờ dáng, không vẽ chân dung giả.
- Chữ trên hình: tối đa **2 nhãn cùng lúc**, gắn toạ độ thế giới (đi theo máy quay) và sống 1,5-3 s; không lặp nguyên câu lời đọc. **Thẻ số liệu nổi chỉ khi cần** (số liệu có dòng trong `NGUON.md`, dòng nguồn ≥ 28 px, đặt trong thế giới như biển/tờ giấy, không phải thẻ trắng nổi). Diện tích chữ (kể cả phụ đề) ≤ 12% khung.
- Trong một chương: không cắt, không mờ chéo; máy quay đi theo một vật hoặc zoom xuyên. Mờ dần chỉ dùng cho màn kết. Nối hai thế giới bằng vật.
- Màu: bảng ở huong-hinh-v2.md mục 2.1 (mực navy `MAU.navy`, nét viền đầu tròn: vật chính 5 px, vừa 4 px, chi tiết 2,5 px; lớp xa không viền). Không đỏ báo động; ứ/cảnh báo dùng cam đất `#C0561B`.
- Vùng an toàn: phụ đề 1 dòng ở đáy (94% chiều cao, cao khoảng 12%): đừng đặt chi tiết quan trọng ở dải đáy; dấu thương hiệu góc trên phải; ruy băng góc trên trái.

## 6. Chữ trên hình và số liệu

Mọi chữ/số hiển thị trên hình (không gồm phụ đề, lấy từ lời đọc) nằm trong `canh\chu-tren-hinh.ts`, **chỉ thêm vào khối của khe mình** bằng khoá có tiền tố riêng: `a_` (khe A), `b_` (B), `c_` (C), `d_` (D), vd `b_minkowski: 'Minkowski · 1889'`. Giữ khối của mình giữa hai dòng chú thích `// ----- khe X -----` và `// ----- hết khe X -----`; đừng sửa khối khác. Vì bốn người cùng sửa một tệp: sau mỗi lần sửa, mở lại xem khoá của mình còn đó. **Mọi con số phải có trong bảng của `NGUON.md`** (kiểm bằng `scripts\kiem-nguon.test.mjs`, nằm trong `npm test`): thêm dòng nguồn vào `NGUON.md` (chỉ thêm dòng ở bảng, không sửa dòng người khác); số mới không có nguồn thì không dùng.

## 7. Tiêu chí đạt (rút từ huong-hinh-v2.md mục 6) và ngưỡng

1. Máy quay chuyển động ≥ 85% thời lượng cảnh của mình (trừ chương 7 và màn kết): dùng `doChuyenDong` (`src\dai\the-gioi\the-gioi-math.ts`; mẫu: `do-may-quay-day-du.ts`). Chuyển động = zoom đổi ≥ 4% hoặc trượt ≥ 3% bề ngang khung trong cửa sổ 2 s.
2. Không cửa sổ 2 s nào mà hình ngoài vùng phụ đề gần như không đổi.
3. Diện tích chữ ≤ 12% khung; ≤ 2 nhãn cùng lúc (`nhanDongThoiToiDa`, `nhanChongToiDa`).
4. Thẻ đóng khung nổi hiếm (thẻ số liệu chỉ khi cần); cả video: số liệu nào cũng có nguồn.
5. Mỗi cú máy ≥ 4 lớp thị sai; chủ thể đang được nói tới chiếm 45-70% bề ngang khung.
6. Không mờ chéo trong chương; mờ dần chỉ ở màn kết; nối hai thế giới bằng vật.
7. Luôn có ≥ 2 chuyển động cùng lúc (máy quay và một vật), ≤ 3 chu kỳ nền + 1 hành động chính.
8. Tắt tiếng và ẩn phụ đề vẫn kể lại được ý chương.
9. Đoạn "đường ứ"/nặng: không nhân vật vui, không SFX.
10. **Dựng ≤ 0,15 s/khung** (1080p, concurrency 1; đo bằng đoạn 150 khung của cảnh mình, tính cả bundling) và `npm run check:video -- <mp4> --wide` đạt khi video hoàn chỉnh.
11. Chủ kênh duyệt trên bàn duyệt video.

Trước khi báo xong khe: `npm test` (trong `video\`) đạt, `npx tsc --noEmit` không thêm lỗi mới ngoài 15 lỗi TS2307 cũ (thiếu `public\<video>\timeline.json` của các video khác).
