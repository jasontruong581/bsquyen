# video/ — dựng video short từ bài Kiến thức

Sinh video dọc 1080×1920 (TikTok / Facebook Reels) từ bài trong `kien-thuc/`.
Plan: `plans/260803-0036-video-shorts-nhip-a-pilot-bai-tam-soat-ung-thu-gan/`.

## Đây là npm package RIÊNG

`video/package.json` **không** được khai báo trong `package.json` ở root và root
**không** dùng npm workspaces. Cố ý như vậy: Vercel chạy `npm install` ở root, nếu
nối vào workspace thì mỗi lần deploy website sẽ kéo về Remotion + Chromium (~300MB).

Cài đặt và mọi lệnh đều chạy **bên trong `video/`**:

```bash
cd video
npm install
```

Cần thêm **Python 3** và `pip install edge-tts` để sinh giọng nháp.

## Lệnh

Chạy tuần tự: `npm run all` (validate → audio → render → review).

| Lệnh | Việc |
|---|---|
| `npm run validate` | Kiểm 3 kịch bản trong `scripts/` theo `scripts/schema.md` |
| `npm run audio` | Sinh giọng + `timing.json` vào `public/audio/<clip-id>/` |
| `npm run render` | Render MP4 vào `out/` |
| `npm run review` | Sinh `out/index.html` để xem các clip cạnh nhau |
| `npm run studio` | Remotion Studio — xem trước nhanh hơn render |
| `npm run fonts` | Sinh lại `src/fonts-inline.ts` (tự chạy trước studio/render/smoke) |
| `npm run smoke` | Render `out/smoke.mp4` — kiểm font tiếng Việt và vùng an toàn |

Thêm tên clip để làm riêng một clip: `npm run audio -- tam-soat-ung-thu-gan-01`.

## Quy trình từ bài viết ra video

1. Viết kịch bản `scripts/<slug>-NN.json` — hợp đồng ở `scripts/schema.md`.
   Ngân sách **75–95 token/clip** (giọng đọc 3.33 token/giây).
2. `npm run validate` — kiểm cả ràng buộc YMYL kiểm được bằng máy.
3. **Gửi kịch bản dạng chữ cho bác sĩ duyệt trước.** Sửa chữ rẻ, render lại thì không.
4. `npm run audio` → `npm run render` → `npm run review`.
5. Mở `out/index.html`, xem lại, rồi gửi bác sĩ.

Thêm clip mới thì phải thêm một dòng import trong `src/lib/kichBan.ts`.

## Hai file là xương sống

`scripts/<clip-id>.json` (commit) và `public/audio/<clip-id>/timing.json` (sinh ra).
Renderer chỉ đọc hai file này và **không biết audio đến từ đâu** — nhờ vậy đổi giọng
máy sang giọng thật của bác sĩ chỉ cần thêm một producer trong `audio/producers/`,
không sửa renderer.

Shot neo theo **id câu**, không theo frame. Đừng điền frame vào `shots[]`.

## Không commit thứ render ra

`.gitignore` ở root đã chặn `video/out/`, `video/public/audio/`, `video/voice/raw/`.
Git chỉ giữ thứ tái tạo được: kịch bản JSON, SVG, code. Một clip 30s nặng 3–5MB;
ở nhịp ~10 clip/tháng thì commit MP4 sẽ phình repo ~300MB/năm.

Cần gửi video cho bác sĩ duyệt thì render rồi gửi file, đừng đẩy lên git.

## Font — đọc trước khi định sửa

Be Vietnam Pro nằm ở `public/fonts/`, chép từ
`.claude/skills/bai-kien-thuc/fonts/` để video và ảnh minh họa trong bài viết dùng
cùng một font. Giữ nguyên `OFL.txt` — giấy phép font yêu cầu vậy.

Font được **nhúng thẳng vào bundle dạng data URI**, không nạp qua `staticFile()`.
`tao-font-inline.mjs` sinh `src/fonts-inline.ts` (gitignore, npm tự chạy trước
studio/render/smoke).

**Đừng đổi về `staticFile` + `loadFont` + `delayRender`** — đó là cách tài liệu
Remotion gợi ý và nó chạy được với ảnh still, nhưng render clip dài thì chết ở frame
ngẫu nhiên với `delayRender ... not cleared after 28000ms`. Lý do đầy đủ ghi trong
`tao-font-inline.mjs`.

## Vùng an toàn

UI của TikTok/Reels che mép phải và đáy màn hình. Mọi chữ và hình phải nằm trong
`x 80–930`, `y 220–1500`; băng phụ đề ở `y 1150–1400`. Các số này ở `src/theme.ts`,
`SmokeTest` vẽ khung ra để kiểm bằng mắt.

## Giấy phép Remotion

Remotion **miễn phí cho cá nhân và tổ chức tối đa 3 nhân sự**; từ 4 người trở lên
phải mua Company License. Website này thuộc diện miễn phí.

Kiểm lại điều khoản nếu quy mô phòng khám thay đổi: <https://www.remotion.pro/license>
