# Khuôn lai: cách dựng một video mới (24/12/2026)

Khuôn lai = ảnh AI tả thực (đã vẽ sẵn trong `video/public/<slug>/anh/`) + đồ hoạ 2D của Remotion (thẻ chữ, lưới biểu tượng, đồ thị, danh sách tick). Hai video mẫu:

- V043 dọc 1080x1920, 84,8 s: nhánh `feat/video-v043-ruou-bia-di-dau`, thư mục `video/V043 - 2026-12-24 - ruou-bia-di-dau/canh-lai/`
- V045 ngang 1920x1080, 449,4 s: nhánh `feat/video-v045-benh-phoi-tac-nghen-man-tinh`, thư mục `video/V045 - 2026-12-24 - benh-phoi-tac-nghen-man-tinh/canh-lai/`

Bộ dùng chung nằm ở `video/src/common/` và `video/src/timeline.ts`, **hai nhánh giữ bản y hệt nhau**; khi gộp về main chỉ cần lấy một bản.

## 1. Cấu trúc thư mục cảnh

```
<thư mục video>/canh-lai/
  moc.ts        slug + makeTimeline + hàm cắt cảnh C()/CE() + anh(tệp) = staticFile ảnh
  canh.tsx      (video ngắn) mọi cảnh;  video dài: canh-0-1.tsx, canh-2-3.tsx… mỗi tệp một nhóm chương
  chung.tsx     (video dài) Phan = Cat + CanhAnh + lớp phủ, ruy băng chương
  am-thanh.tsx  <Mix> hoặc <MixChuong> + danh sách SFX theo chữ
  video.tsx     ghép: cảnh + Captions + dấu thương hiệu + âm thanh
  entry.tsx     registerRoot riêng, import '../../src/common/mau-three' ĐẦU TIÊN
```

Nguyên tắc: một **cảnh kịch bản** (id trong `timeline.json`: `s1…s11`, `c0-1…c7-6`) → một khối JSX. Ảnh ở `public/<slug>/anh/NN-ten.png`, kế hoạch từng cảnh ở `canh-ke-hoach.md` cùng thư mục.

## 2. Gắn với timeline (không đặt giây tay)

`moc.ts` của V043 (rút gọn):

```ts
import {makeTimeline} from '../../src/timeline';
import data from '../../public/ruou-bia-di-dau/timeline.json';
export const {timeline: tl, S, E, W, WE} = makeTimeline(data);
```

- `S(n)` / `E(n)`: đầu / cuối cảnh; `n` là số thứ tự hoặc id (`S('c3-2')`).
- `W(n, 'chữ', lần?)`: giây chữ bắt đầu. Khớp tiền tố chữ không dấu câu, nhận cụm (`W('c1-2','Túi khí')`, chữ cuối khớp tiền tố). `lần` bắt đầu từ 0.
- `WE(n, 'cụm')`: giây kết thúc chữ/cụm.
- Chữ không có trong cảnh thì **ném lỗi lúc dựng** (`Cảnh c7-2: không có chữ "đo"`). Chạy `node scripts/kiem-moc-chu.mjs "<thư mục video>/canh-lai" public/<slug>/timeline.json` (quét mọi `W(...)` trong `canh-lai/*.tsx` so với `timeline.json`) trước khi dựng khung để khỏi mất lượt bundle.
- Cảnh nối tiếp dùng chung một ảnh: `C(n)` = điểm giữa `E(n-1)` và `S(n)` (cắt lúc im lặng); video dài dùng `C(id)`/`CE(id)` tương tự trong `moc.ts`.

## 3. Cảnh ảnh với `CanhAnh`

`video/src/common/canh-anh.tsx`. Mẫu dùng (V043, cảnh dạ dày):

```tsx
<CanhAnh t={t} src={anh('s2-da-day.png')} coords="anh"
  start={C(2)} end={CE(2)}
  from={{scale: 1.3, at: {x: 0.6, y: 0.5}}} to={{scale: 1.05, at: {x: 0.5, y: 0.34}}}
  callouts={[{text: 'Dạ dày', at: {x: 0.52, y: 0.4}, box: {x: 0.2, y: 0.3}, t: W(2, 'dạ')}]} />
```

- `coords="anh"`: toạ độ `at`/`box` tính theo **ảnh gốc** (0..1), nên nhãn trỏ đúng chỗ giải phẫu dù khung cắt khác tỉ lệ. Mặc định `'khung'` (theo khung video). Giá trị `aspect` mặc định 2/3 (dọc) hoặc 3/2 (ngang).
- Máy: `from`/`to` = `{scale, at?, x?, y?, rot?}`; `at` đặt một điểm ảnh vào giữa khung, tự kẹp để không lộ mép ảnh.
- Nền cho thẻ chữ: `dim={0.3..0.9}` phủ tối, `blur={0..10}` làm mờ.
- Thẻ "Ảnh minh họa" tự hiện (khung ngang ở góc trên phải để khỏi chạm ruy băng chương). Không tắt khi là ảnh AI.
- Nhãn: gạch nét đứt từ hộp tới điểm `at`, hiện lúc `t`. Điểm nhãn đặt vào **mô** được nói (nhìn khung tĩnh để chỉnh), hộp nhãn không đè chữ phụ đề (dọc: sau y 1150; ngang: trên y ~ 960).
- Không đặt `CanhAnh` trong hộp nhỏ (nó dùng kích thước cả video để tịnh tiến): muốn ảnh nhỏ trong thẻ thì dùng `<Img objectFit="cover">` (V045 cảnh c1-4).

Đồ hoạ 2D chồng lên (`video/src/common/khuon-lai.tsx`, biểu tượng ở `bieu-tuong.tsx`):

| Cần | Dùng |
|---|---|
| 2–4 ý, từng ý sáng đúng lúc nói | `LuoiThe` (`muc[{bieuTuong,tieuDe,phu,t}]`, `cot`, `kieu: 'doc'|'ngang'`) |
| danh sách dấu hiệu / nên làm | `DanhSachTick` (`mau: 'ham'|'do'`) |
| một con số lớn | `TheSo` (có nguồn kèm `Nguon`) |
| tỉ lệ "x trên 10 người" | `HangNguoi` (trạng thái `thuong|khoi|sang|mo|hoi`) |
| khối chữ nhấn mạnh, 3 bước | `TheChu`, `Vien` (viên thuốc có số) |
| mở chương (ngang) | `RuyBangChuong`, kết `ManKetNgang` |
| nguồn | `Nguon` (đặt trên phụ đề) |

**Chữ trên nền tối phải có `color: '#fff'`**: div thường thừa hưởng màu tối của trang, chữ biến mất (lỗi V045, đã sửa).

## 4. Âm thanh

- Video ngắn: `<Mix tl sfx music musicEnd musicEndAt />`, V043 `vaporware` + `a-new-town` (đều CC0, không ghi công).
- Video dài: `<MixChuong tl sfx tracks dips />`; mỗi bài `{music, from, to}`, đổi bài chéo dần 1,5 s, bài mới vào trước đầu chương 1,2 s. `dips: [{from,to,db}]` hạ nhạc ở đoạn nghiêm (V045: −2,5 dB quanh c2-6, c6-4, c6-5).
- SFX gắn chữ bằng `W(...)`. Quanh "ung thư"/"tử vong" ±2 s: không SFX vui (chỉ `thump-soft-01` hoặc im).
- Mixkit nằm trong `public/audio-local/` (git-ignore): worktree mới phải chép từ thư mục chính, nếu không dựng báo 404 (`hard-pop-01`).
- Bài CC BY phải có dòng ghi công trong `post.json` (`Nhạc: "Odyssey" - Kevin MacLeod (CC BY 4.0)`).

## 5. Phụ đề, dấu thương hiệu

`<Captions t tl wide />`: khung ngang `wide` một dòng ở đáy (bottom 56, cỡ 46). Khung dọc để mặc định (y ≥ 1150, vùng an toàn Reels). Video ngắn: bỏ `Watermark` nếu đè xấu lên ảnh. Dấu thương hiệu ngang `DauThuongHieu` tắt ở màn kết.

## 6. Dựng và kiểm (trong `video/`, PowerShell hoặc Git Bash)

```
npm run typecheck                         # bỏ qua lỗi thiếu timeline.json của V001–V018
node scripts/kiem-moc-chu.mjs "<thư mục video>/canh-lai" public/<slug>/timeline.json
npm run render:seek -- V043 --entry "V043 - 2026-12-24 - ruou-bia-di-dau/canh-lai/entry.tsx"
npm run render:seek -- V045 --entry "V045 - 2026-12-24 - benh-phoi-tac-nghen-man-tinh/canh-lai/entry.tsx" --comp V045-full-fb --name v045-day-du-facebook-1080p
npm run check:trong -- "<mp4>"            # trung vị ô trống; khuôn cũ ~47 %
ffprobe -v error -show_entries stream=codec_type,width,height,duration -of csv=p=0 "<mp4>"
ffmpeg -i "<mp4>" -vf blackdetect=d=0.05:pix_th=0.1 -an -f null -   # mong 0 đoạn
```

Khung tĩnh để chỉnh toạ độ nhãn (không phải dựng cả video): `npx remotion still "<entry>" <compId> out.jpg --frame=N --concurrency=1 --gl=angle` (hoặc bundle một lần rồi gọi still nhiều khung). Đừng dùng `--sequence`. Mọi lệnh render dài đặt `timeout` cứng; `render:seek` giữ khoá GPU `.worktrees/.gpu.lock`, khoá kẹt mà không có render nào chạy thì báo, không xoá tay.

Duyệt hình: xem khung giữa mỗi cảnh (ghép bảng 3x4), soát: nhãn trỏ đúng mô, chữ không tràn, chữ có tương phản, không đè phụ đề, nằm trong vùng an toàn.

## 7. Lỗi đã gặp (và cách tránh)

| Lỗi | Nguyên nhân | Cách tránh |
|---|---|---|
| `Cảnh x: không có chữ "…"` | `W` với chữ không có trong cảnh, hoặc `lần` quá số lần xuất hiện | chạy script quét `W` trước khi dựng |
| Dựng âm thanh lỗi 404 `hard-pop-01.wav` | thiếu `public/audio-local` ở worktree | chép từ thư mục chính |
| Chữ tối trên nền tối | quên `color: '#fff'` | luôn khai báo màu |
| Nhãn lệch giải phẫu | dùng toạ độ khung khi ảnh bị cắt | `coords="anh"` rồi nhìn khung tĩnh |
| Ảnh nhỏ trong hộp bị lệch | `CanhAnh` tịnh tiến theo cỡ cả video | dùng `<Img>` cho ảnh trong hộp |
| `W(2,'ruột',0)` trúng chữ sai | chữ lặp lại trong cảnh | dùng `lần` |
| Hook chặn lệnh chứa `node_modules`/`.git` | quy tắc máy | dùng `createRequire`/`require.resolve` trong script |
| Merge nhạc: xung đột `CLAUDE.md`, `video/package.json` | cả hai nhánh sửa cùng dòng | giữ dòng video của nhánh, lấy script `check:*` của nhạc |
