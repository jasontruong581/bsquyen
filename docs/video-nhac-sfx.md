# Nhạc nền và SFX cho video Kiến thức (Reels)

Áp dụng cho `video/` từ V020 trở đi (V001 đến V019 vẫn dùng `hope-piano` mặc định, đừng đổi để dựng lại giống hệt).
Giọng điệu và ranh giới YMYL: `docs/video-giong-dieu.md`.

## Nguồn sự thật

| Việc | Ở đâu |
|---|---|
| Danh mục nhạc (id, giấy phép, ghi công, tâm trạng, vai trò) | `video/public/music/danh-muc-nhac.json` |
| Danh mục SFX (id, nhóm, mức `v` gợi ý, nguồn) | `video/public/sfx/danh-muc-sfx.json` |
| Ghi công đọc được cho người | `video/public/music/GHI-CONG.txt` |
| Kiểm tự động (`npm test` trong `video/`) | `video/scripts/danh-muc-nhac.test.mjs` |
| SFX tự tổng hợp (ffmpeg, không dính giấy phép) | `video/scripts/tao-sfx-tong-hop.mjs` |

Hai vùng file: `public/music/` và `public/sfx/` được commit; `public/audio-local/{music,sfx}/` bị gitignore
(Mixkit: chưa rõ có cho đăng lại file gốc lên repo công khai). Máy dựng phải có bản cục bộ: copy nguyên thư mục
`audio-local/` từ máy đã có sang `video/public/` của worktree dựng. Không `git add` thư mục này (đã được `public/*/` chặn).

## Ba nhóm giấy phép

- `khong-ghi-cong` (CC0, Mixkit): ưu tiên. Không phải thêm dòng ghi công vào caption.
- `can-ghi-cong` (CC BY 4.0, Kevin MacLeod): chỉ dùng khi chủ kênh đồng ý dán `attributionText` của bài vào mô tả/caption
  Facebook cho video đó. Không chọn làm bài mặc định.
- `cu` (`hope-piano`): chỉ để video cũ; không dùng cho video mới.

Quyết định của chủ kênh (10/12/2026): được dùng nhạc `can-ghi-cong`, nhưng chỉ ghi một dòng ngắn vào caption
(ví dụ `Nhạc: "Soaring" - Kevin MacLeod (CC BY 4.0)`), không dán cả khối `attributionText`. Hiệu ứng ElevenLabs
đã có đủ giấy phép thương mại theo gói Creator của chủ kênh, không cần kiểm thêm.

## Chọn nhạc theo chủ đề

Mọi bài đã chuẩn hoá cùng mức (-16,2 LUFS, bằng `hope-piano`), nên `MUSIC_VOLUME` 0.08 giữ nguyên. Chọn theo `vaiTro` trong catalog:

| Đoạn video | Vai trò | Gợi ý (không ghi công trước) |
|---|---|---|
| Mở đầu tò mò, kể từng phần ("Bước N", "Thành phần N") | `mo-dau`, `ban-n` | `pop-06`, `vastness`, `lifewave-2k`, `budding-of-consciousness`; ghi công: `soaring`, `clear-air`, `airship-serenity`, `odyssey`, `enchanted-journey` |
| Giải thích cơ chế | `giai-thich` | `pop-06`, `hazy-after-hours`, `vaporware`, `another-august`, `serenade-guitar`; ghi công: `sincerely`, `evening`, `windswept`, `northern-glade` |
| "Vì sao", hơi bí ẩn | `vi-sao` | `sci-fi-game`, `vastness`, `sirens-in-darkness`, `budding-of-consciousness`; ghi công: `mystery-bazaar`, `scp-x6x-hopes`, `almost-new`, `immersed` |
| Số liệu | `so-lieu` | `hazy-after-hours`, `digital-clouds`, `contemplation`, `sirens-in-darkness`; ghi công: `scp-x6x-hopes`, `almost-new` |
| Suy ngẫm, trấn an | `suy-ngam` | `down-the-river`, `handel-la-paix`, `deep-blue-ambient-piano`, `november-snow`, `contemplation`; ghi công: `late-night-radio`, `fresh-air`, `lost-time`, `silver-blue-light` |
| Kết sáng, khuyến nghị đi khám | `ket-sang` | `just-keep-walking`, `digital-clouds`, `mountains`, `icy-realm`, `a-new-town`; ghi công: `clear-air`, `reawakening`, `morning`, `numinous-shine` |
| Nhạc nền dài cho video ngang (`mo-dau-dai`) | `mo-dau-dai` | `mountains`, `synthwave-421k`, `november-snow`; ghi công: `odyssey`, `northern-glade`, `silver-blue-light` |

Bài thêm ngày 24/12/2026 (25 bài, đều có file trong repo): 12 bài CC0 từ OpenGameArt (`another-august`, `lifewave-2k`,
`vaporware`, `synthwave-421k`, `november-snow`, `sirens-in-darkness`, `a-new-town`, `budding-of-consciousness`,
`deep-blue-ambient-piano`, `contemplation`, `serenade-guitar`, `icy-realm`) và 13 bài CC BY 4.0 của Kevin MacLeod
(`airship-serenity`, `odyssey`, `evening`, `windswept`, `almost-new`, `immersed`, `fresh-air`, `lost-time`, `morning`,
`enchanted-journey`, `northern-glade`, `silver-blue-light`, `numinous-shine`). Bài CC0 mới không cần ghi công, nên ưu tiên
chúng trước khi dùng bài CC BY. Chưa ai nghe thử nhóm này: nghe trên loa điện thoại trước khi chốt. `a-new-town` (62 giây)
và `icy-realm` (82 giây) chỉ hợp làm bài kết (`musicEnd`). Dưới đoạn bệnh nặng chỉ chọn bài ít giai điệu: `contemplation`,
`sirens-in-darkness`, `deep-blue-ambient-piano`, `fresh-air`, `immersed`, `lost-time`.

Không dùng nhạc nhịp nhanh, nhạc có lời, hay bài có giai điệu nổi bật dưới đoạn nói về bệnh nặng (quy tắc 2 ở
`docs/video-giong-dieu.md`). Nghe thử trên loa điện thoại: mọi nhận định tâm trạng trong catalog suy từ nhãn và số đo.

## Cách dùng trong `Mix`

```tsx
<Mix tl={timeline} sfx={sfxList()} music="pop-06" musicEnd="just-keep-walking" musicEndAt={72} />
```

- `music`: id catalog hoặc đường dẫn như cũ. Bỏ trống = `hope-piano` (đường phát cũ, không đổi).
- `musicEnd` + `musicEndAt` (giây): bài thứ hai cho đoạn kết, chéo dần 1,5 giây. Bỏ `musicEndAt` = cách cuối 25 giây.
- `musicGainDb`: chỉnh riêng mức nhạc của một video (âm là nhỏ). Mức riêng từng bài đã nướng sẵn trong file (`bakedTrimDb`).
- Bài ngắn hơn video thì lặp thủ công (có chỗ nối): ưu tiên bài đủ dài hoặc ghép hai bài bằng `musicEnd`.
- SFX: `src` nhận id (`'snap-fit-01'`) hoặc đường dẫn; bỏ `v` thì lấy mức gợi ý. File có `hitAt` (như `stamp-impact-01`)
  được tự lùi `t` để tiếng đập rơi đúng mốc. Mỗi SFX phát tối đa 2 giây.

## Quy tắc không lặp

1. Hai video đăng liên tiếp không dùng cùng bài nhạc nền chính. Trước khi chọn, xem bài chính của video trước trong
   `plans/` hoặc `git log` của video đó.
2. Một video 90 đến 120 giây dùng hai bài (mở/giữa và kết) khi có thể; không dùng cùng cặp bài hai video liền nhau.
3. Quay vòng: mỗi bài không ghi công nên có ít nhất 3 video khác giữa hai lần dùng làm bài chính.
4. Đừng gán cùng một SFX cho mọi nhãn: đổi giữa `pop-01`, `hard-pop-01`, `window-open-01` và tick giữa `tick-core-01`, `tick-soft-01`.

## Phối nhạc và SFX cho dòng 3D "lắp ráp cơ thể"

| Cảnh | Nhạc | SFX (nhóm trong catalog) |
|---|---|---|
| Mở đầu, hook | bài chính (`pop-06`, `vastness`) vào dần | `swoosh-core-01` khi camera vào; `riser-soft-01` trước câu hỏi |
| Mỗi phần mới ("Bước N", "Thành phần N") xuất hiện | giữ bài chính, không đổi | `light-sweep-01` hoặc `window-open-01` (thẻ hiện); `snap-fit-01` hoặc `glass-metal-01` mỗi bộ phận khớp; `pop-01` cho nhãn |
| Tick hoàn thành Bản | giữ | `tick-core-01` (hộp tick), cuối Bản `chime-soft-01` |
| Đoạn số liệu | hạ xuống bài tối, ít nhịp (`hazy-after-hours`, `sci-fi-game`) hoặc giữ bài chính | `thump-soft-01` một lần cho con số chính; `drum-subtle-01` chỉ khi con số rất lớn |
| Lắp xong cả mô hình | giữ | `chime-02` + `sparkle-02` |
| Kết: khuyến nghị đi khám | `musicEnd` sáng sủa (`just-keep-walking`, `digital-clouds`) | `harp-sweep-01` chuyển cảnh; `swell-heaven-01` hoặc `bell-low-01` sting kết |

SFX không vui quanh chữ "ung thư", "di căn", "tử vong" (cách 2 giây); lúc đó chỉ `thump-soft-01` hoặc im lặng.

## Thêm bài mới hoặc SFX mới

1. Chỉ lấy nguồn có giấy phép rõ (CC0, CC BY, Mixkit, tự tạo). Ghi lại bằng chứng (URL, ngày đọc giấy phép) vào `licenseEvidence`;
   thiếu bằng chứng thì không đưa vào.
2. Chuẩn hoá: nhạc mp3 128 kbps stereo, mỗi bài tối đa 4 MB, cắt đuôi lặng, đưa về khoảng -16,2 LUFS (trừ `bakedTrimDb`
   cho bài nhiều dải 1-4 kHz); SFX wav 44,1 kHz mono, tối đa 2 giây, trung bình khoảng -22 dB và đỉnh dưới -3 dBFS.
3. Thêm mục vào catalog (đủ `license`, `attributionRequired`, `redistributable`, `local`); CC BY phải có `attributionText`
   và cập nhật `GHI-CONG.txt`. Giấy phép chưa rõ cho đăng lại thì để ở `audio-local/` và đặt `redistributable: false`.
4. Chạy `npm test` trong `video/`.

Tạo lại bản cục bộ Mixkit (xấp xỉ, mức có thể lệch nhỏ): tải `https://assets.mixkit.co/music/<id>/<id>.mp3`, rồi
`ffmpeg -ss <đầu> -i <id>.mp3 -t <dài> -af "loudnorm=I=-16.2:TP=-1.5:LRA=7" -ar 44100 -ac 2 -c:a libmp3lame -b:a 128k <tên>.mp3`
với cửa sổ (đầu, dài): `vastness` 0, 88; `pop-06` 0, 83; `hazy-after-hours` 0, 72; `digital-clouds` 0, 67; `down-the-river` 0, 68;
`mountains` 8, 159 (thêm `volume=-1.5dB`); `just-keep-walking` 2, 100; `sci-fi-game` 0, 87.
