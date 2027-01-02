# Nhạc nền mới cho danh mục video (24/12/2026)

Nhánh `feat/video-nhac-moi` (commit f7eb427, đã push, chưa mở PR). Danh mục từ 16 lên 41 bài; 25 bài mới đều nằm trong repo (`video/public/music/`), không cần `audio-local/`. `npm test` trong `video/`: 170 pass, 0 fail, 25 skip (các file Mixkit cục bộ vắng mặt trên worktree này, như trước).

## Bài mới

Nguồn CC0: OpenGameArt, tác giả tự đăng và tự đặt CC0 (đọc từng trang bài 24/12/2026). Nguồn CC BY: Incompetech của Kevin MacLeod (pieces.json và trang FAQ, đọc 24/12/2026). Mọi bài: ffmpeg cắt lặng đầu/đuôi, tối đa 240 giây (tắt dần 4 giây khi phải cắt), loudnorm hai lượt về -16,2 LUFS rồi hạ `bakedTrimDb` nếu dải 1-4 kHz nổi, mp3 128 kbps (tối đa 3,66 MB).

| id | Tên | Tác giả | Nguồn | Giấy phép | Dài | Trim dB | Vai trò · tâm trạng |
|---|---|---|---|---|---|---|---|
| `another-august` | Another August | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/another-august) | CC0 1.0 | 3:26 | -2.4 | giai-thich, suy-ngam, ket-lang · tinh-lang, ambient, thu-gian |
| `lifewave-2k` | Lifewave 2k | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/calm-ambient-3-lifewave-2k) | CC0 1.0 | 3:01 | -1.1 | mo-dau, ban-n, ket-sang · nhe, pad-piano, am |
| `vaporware` | Vaporware | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/calm-piano-1-vaporware) | CC0 1.0 | 2:42 | 0 | giai-thich, ban-n · nhe, piano-pad, hien-dai |
| `synthwave-421k` | Synthwave 421k | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/calm-relax-1-synthwave-421k) | CC0 1.0 | 4:00 | -1.7 | mo-dau-dai, giai-thich, ban-n · thu-gian, pad, deu |
| `november-snow` | November Snow | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/november-snow) | CC0 1.0 | 4:00 | 0 | suy-ngam, giai-thich, mo-dau-dai · lang, downtempo, lo-fi |
| `sirens-in-darkness` | Sirens in Darkness | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/sirens-in-darkness) | CC0 1.0 | 3:44 | -1.2 | vi-sao, so-lieu, suy-ngam · tram, bi-an, pad-piano |
| `a-new-town` | A New Town | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/a-new-town-rpg-theme) | CC0 1.0 | 1:02 | -0.2 | ket-lang, ket-sang · thanh-binh, huyen-ao, harp |
| `budding-of-consciousness` | The Budding of Consciousness | Yoiyami | [OpenGameArt (Yoiyami)](https://opengameart.org/content/the-budding-of-consciousness-%E2%80%93-cc0-ambient-minimalist-theme-yoiyami-blue-series-%E2%80%93-no4) | CC0 1.0 | 3:44 | -3.2 | mo-dau, vi-sao, suy-ngam · toi-gian, mong-manh, ambient-piano |
| `deep-blue-ambient-piano` | Yoiyami Core Theme - Deep Blue Ambient Piano | Yoiyami | [OpenGameArt (Yoiyami)](https://opengameart.org/content/yoiyami-core-theme-%E2%80%93-deep-blue-ambient-piano) | CC0 1.0 | 3:55 | -1.6 | suy-ngam, ket-lang, vi-sao · tram, piano-ambient, rong |
| `contemplation` | Contemplation | Joth | [OpenGameArt (Joth)](https://opengameart.org/content/contemplation-0) | CC0 1.0 | 1:60 | -3.4 | suy-ngam, so-lieu, vi-sao · rat-lang, ambient-thuan, khong-giai-dieu |
| `serenade-guitar` | Serenade (Guitar) | Pro Sensory | [OpenGameArt (Pro Sensory)](https://opengameart.org/content/serenade-guitar) | CC0 1.0 | 2:09 | -2.5 | giai-thich, ket-sang · am, guitar, thu-gian |
| `icy-realm` | Icy Realm (Seven and Eight) | cynicmusic | [OpenGameArt (cynicmusic)](https://opengameart.org/content/icy-realm-seven-and-eight) | CC0 1.0 | 1:22 | -1.9 | ket-sang, mo-dau · sang, lanh-nhe, ambient |
| `airship-serenity` | Airship Serenity | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1600046) | CC BY 4.0 (cần ghi công) | 3:57 | -4 | mo-dau, ban-n, ket-sang · huyen-ao, nhe, bay-bong |
| `odyssey` | Odyssey | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1500012) | CC BY 4.0 (cần ghi công) | 4:00 | -2 | mo-dau, mo-dau-dai, ban-n, ket-sang · huyen-ao, hy-vong, dang-len |
| `evening` | Evening | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN2300002) | CC BY 4.0 (cần ghi công) | 3:04 | -1.2 | giai-thich, ket-sang · am, nhe-nhang, guitar-cello |
| `windswept` | Windswept | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1100757) | CC BY 4.0 (cần ghi công) | 3:26 | 0 | giai-thich, suy-ngam, ban-n · thu-gian, guitar-day, am |
| `almost-new` | Almost New | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1800008) | CC BY 4.0 (cần ghi công) | 3:20 | -4.5 | vi-sao, so-lieu, giai-thich · tinh-lang, bi-an-nhe, piano |
| `immersed` | Immersed | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1600010) | CC BY 4.0 (cần ghi công) | 4:00 | -2.4 | suy-ngam, vi-sao · tram, huyen-ao, piano-day |
| `fresh-air` | Fresh Air | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1500084) | CC BY 4.0 (cần ghi công) | 4:00 | 0 | suy-ngam, ket-lang · cham, trong-tran, piano-solo |
| `lost-time` | Lost Time | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1500032) | CC BY 4.0 (cần ghi công) | 3:33 | -0.5 | suy-ngam, vi-sao · tram, day-viola-cello, buon-nhe |
| `morning` | Morning | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN2300003) | CC BY 4.0 (cần ghi công) | 2:28 | -1.5 | ket-sang, mo-dau · sang, guitar-harp-sao, am |
| `enchanted-journey` | Enchanted Journey | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1100799) | CC BY 4.0 (cần ghi công) | 4:00 | -2.1 | ket-sang, mo-dau, ban-n · ky-ao, sang, harp |
| `northern-glade` | Northern Glade | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1800017) | CC BY 4.0 (cần ghi công) | 4:00 | -1.7 | giai-thich, ban-n, mo-dau-dai · thu-gian, synth-sang, deu |
| `silver-blue-light` | Silver Blue Light | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1100718) | CC BY 4.0 (cần ghi công) | 4:00 | -0.1 | suy-ngam, giai-thich, mo-dau-dai · cham, thanh-binh, guitar-pad |
| `numinous-shine` | Numinous Shine | Kevin MacLeod | [Incompetech](https://incompetech.com/music/royalty-free/music.html?isrc=USUAN1100129) | CC BY 4.0 (cần ghi công) | 4:00 | -4.5 | ket-sang, mo-dau · sang, hy-vong, synth |

12 bài CC0 (không ghi công): another-august, lifewave-2k, vaporware, synthwave-421k, november-snow, sirens-in-darkness, a-new-town, budding-of-consciousness, deep-blue-ambient-piano, contemplation, serenade-guitar, icy-realm. 13 bài CC BY: các bài còn lại; dòng ghi công mẫu nằm ở `attributionText` và `GHI-CONG.txt`.

Đã sửa trong `docs/video-nhac-sfx.md`: bảng gợi ý theo tâm trạng (thêm bài mới, thêm hàng nhạc nền dài `mo-dau-dai`) và một đoạn liệt kê bài thêm ngày 24/12. Quy tắc cũ giữ nguyên.

## Đề xuất gán lại V043–V055

Nguyên tắc: bài chính của 13 video đều là bài mới, khác nhau và chưa từng dùng ở V035–V042; hai video liền nhau không cùng bài; 10 video ngắn đều dùng bài chính CC0 (caption không cần ghi công); CC BY chỉ dùng cho bài kết và 3 video dài (nơi bài chính phải dài hơn 2 phút).

| Video | Chủ đề | Bài chính | Bài kết (tuỳ chọn) | Dòng ghi công trong caption |
|---|---|---|---|---|
| V043 | rượu bia đi đâu | `vaporware` (CC0) | `a-new-town` (CC0) | không |
| V044 | sỏi thận | `lifewave-2k` (CC0) | `icy-realm` (CC0) | không |
| V045 dài | COPD | ch0-1 `odyssey`; ch2 `northern-glade`; các chương sau giữ bài cũ chưa dùng gần (vd `down-the-river`, `hazy-after-hours`, `just-keep-walking` làm kết) | — | Odyssey, Northern Glade |
| V046 | tuyến giáp | `another-august` (CC0) | không | không |
| V047 | trào ngược dạ dày | `serenade-guitar` (CC0) | không (đã ấm sẵn) | không |
| V048 | da chống nắng | `synthwave-421k` (CC0) | `numinous-shine` (CC BY) | Numinous Shine |
| V049 | viêm ruột thừa | `sirens-in-darkness` (CC0) | `evening` (CC BY) | Evening |
| V050 dài | bệnh thận mạn | ch0-1 `silver-blue-light`; ch2 `windswept`; ch suy ngẫm `handel-la-paix` (CC0); kết `mountains` | — | Silver Blue Light, Windswept |
| V051 | bàng quang | `november-snow` (CC0) | không | không |
| V052 | đục thủy tinh thể | `budding-of-consciousness` (CC0) | `airship-serenity` (CC BY) | Airship Serenity |
| V053 | loãng xương | `contemplation` (CC0) | không | không |
| V054 dài | ung thư gan | ch0-1 `immersed`; ch2 `almost-new`; các chương nặng `fresh-air`; kết `enchanted-journey` | — | Immersed, Almost New, Fresh Air, Enchanted Journey |
| V055 | ngưng thở khi ngủ | `deep-blue-ambient-piano` (CC0) | `morning` (CC BY, hợp ý "thức dậy") | Morning |

Dự phòng chưa gán: `lost-time` (chỉ dây trầm, dưới đoạn rất nặng). Bài kết/chương giữa ở video dài lấy từ bài cũ nên phiên chính cần kiểm lại khoảng cách với V035–V042 trước khi chốt (tôi không đọc nhánh của các video đó theo yêu cầu). Với nhạc nền sinh ra khoảng 62–82 giây (`a-new-town`, `icy-realm`) chỉ dùng làm `musicEnd`.

## Lưu ý và rủi ro

- Chưa ai nghe thử 25 bài mới: mọi nhãn tâm trạng suy từ mô tả của tác giả và số đo (đã ghi trong `canhBao`). Nên nghe qua loa điện thoại, nhất là `almost-new` và `numinous-shine` (đã hạ tối đa 4,5 dB vì dải 1-4 kHz nổi) và các bài LRA cao (`another-august`, `lifewave-2k`, `synthwave-421k`, `deep-blue-ambient-piano`, `enchanted-journey`).
- OpenGameArt là nơi người dùng tự đăng: giấy phép CC0 do tác giả/người đăng khai trên trang bài, không có bên thứ ba xác minh. Tài khoản đăng trùng tên tác giả ghi trên trang (cynicmusic, Yoiyami, Joth, Pro Sensory) nên rủi ro thấp, nhưng bằng chứng chỉ là chính trang bài.
- Kevin MacLeod CC BY: video tải lên YouTube đôi khi vẫn bị Content ID khiếu nại nhầm với nhạc của ông (FAQ của tác giả có mục hướng dẫn xử lý); bài CC0 không dính rủi ro này nhiều bằng. Đây là lý do 10 video ngắn dùng bài chính CC0.
- FreePD.com (nguồn CC0 phổ biến) đã đóng cửa năm 2025 nên không dùng; Mixkit/Pixabay không thêm vì chính sách repo công khai (Mixkit chỉ cục bộ, Pixabay có giấy phép riêng).
- Dùng bài CC BY phải dán một dòng ghi công vào caption từng video: `Nhạc: "<tên>" - Kevin MacLeod (CC BY 4.0)`.
