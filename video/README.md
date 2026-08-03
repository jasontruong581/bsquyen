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

## Lệnh

| Lệnh | Việc |
|---|---|
| `npm run studio` | Mở Remotion Studio để xem trước, sửa nhanh hơn render |
| `npm run smoke` | Render `out/smoke.mp4` — kiểm font tiếng Việt và vùng an toàn |

## Không commit thứ render ra

`.gitignore` ở root đã chặn `video/out/`, `video/public/audio/`, `video/voice/raw/`.
Git chỉ giữ thứ tái tạo được: kịch bản JSON, SVG, code. Một clip 30s nặng 3–5MB;
ở nhịp ~10 clip/tháng thì commit MP4 sẽ phình repo ~300MB/năm.

Cần gửi video cho bác sĩ duyệt thì render rồi gửi file, đừng đẩy lên git.

## Font

Be Vietnam Pro nằm ở `public/fonts/`, chép từ
`.claude/skills/bai-kien-thuc/fonts/` để video và ảnh minh họa trong bài viết dùng
cùng một font. Giữ nguyên `OFL.txt` — giấy phép font yêu cầu vậy.

Nạp qua `src/fonts.ts` bằng `@remotion/fonts` + `delayRender`. Không dùng
`@remotion/google-fonts`: file đã có sẵn trong repo và cách này render offline được.

Nếu chữ ra ô vuông (tofu) thì font chưa nạp xong trước khi render — kiểm
`delayRender` trong `src/fonts.ts` trước khi nghi ngờ chỗ khác.

## Vùng an toàn

UI của TikTok/Reels che mép phải và đáy màn hình. Mọi chữ và hình phải nằm trong
`x 80–930`, `y 220–1500`; băng phụ đề ở `y 1150–1400`. Các số này ở `src/theme.ts`,
`SmokeTest` vẽ khung ra để kiểm bằng mắt.

## Giấy phép Remotion

Remotion **miễn phí cho cá nhân và tổ chức tối đa 3 nhân sự**; từ 4 người trở lên
phải mua Company License. Website này thuộc diện miễn phí.

Kiểm lại điều khoản nếu quy mô phòng khám thay đổi: <https://www.remotion.pro/license>
