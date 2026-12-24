# V043 "Rượu bia đi đâu trong cơ thể?" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo: tổng 84,8 giây (11 cảnh, mốc ở `video/public/ruou-bia-di-dau/timeline.json`, file này không commit). Đăng 06/03/2027.
Chưa dựng code cảnh. Ảnh vẽ ở `video/public/ruou-bia-di-dau/anh/<file>` (xem `anh.json`). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện). Toạ độ `at`/`box` là phân số khung. Chữ "Chặng 1/2/3" thay cho cách đánh số cũ, không dùng chữ "Bản".

## Nhạc, SFX

- Nhạc chính `vastness` (Mixkit, không ghi công) cả video, vào dần từ 0 s. Bài kết `clear-air` (CC BY, Kevin MacLeod) bằng `musicEnd="clear-air" musicEndAt={65.5}` (trước s10, câu "Vậy mình làm gì?"), caption đã có dòng ghi công. `vastness` dài 88 s, đủ phủ tới 65,5 s.
- Đoạn nghiêm túc s7 đến hết s9 (44,1 đến 65,6 s) và quanh chữ "ung thư" (nói ở 59,67 và 63,61 s; vùng cấm từ 57,6 đến 66 s): chỉ `thump-soft-01` một lần hoặc im lặng, không pop, không chime, không sparkle. Nghe lại `vastness` ở đoạn này, nếu quá "bí ẩn" thì hạ `musicGainDb` -2 dB.
- SFX theo `docs/video-nhac-sfx.md`: swoosh/riser cho hook, `window-open-01` cho thẻ "Chặng", `pop-01`/`hard-pop-01` đổi phiên cho nhãn, `tick-core-01` khi hết mỗi chặng, `chime-soft-01` ở "Tin tốt" (s8).

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 5,44 | s1 hook | AI `s1-ly-bia.png` | đẩy chậm 1,05 → 1,3 vào ly, hơi lệch phải | thẻ chữ "HÀNH TRÌNH CỦA CỒN" ở chữ "hành" (~3,2 s); glow hổ phách ở ly từ 1 s; `swoosh-core-01` 0,0; `riser-soft-01` ~3,3 |
| 5,69 đến 12,16 | s2 Chặng 1 | AI `s2-duong-tieu-hoa.png` (5,69 đến 8,6) rồi cắt cứng sang `s2-ruot-non-hap-thu.png` (8,6 đến 12,16) | ảnh 1: lia từ miệng thực quản xuống dạ dày; ảnh 2: đẩy vào thành ruột | thẻ "CHẶNG 1: VÀO MÁU" ở 5,7 s; nhãn Dạ dày 6,37 (trỏ vào dạ dày), Ruột non 7,06 (trỏ vòng tá tràng); `window-open-01` 5,7; `pop-01` 6,37; `hard-pop-01` 7,06 |
| 12,41 đến 18,49 | s3 | AI `s3-nao-mach-mau.png` | đẩy vào não, xoay nhẹ -2 độ | nhãn Não 15,37 (trỏ vào vỏ não); glow hổ phách ở động mạch từ 13 s; `tick-core-01` 12,4 (hết chặng 1) |
| 18,74 đến 27,65 | s4 Chặng 2 | AI `s4-gan-tinh-mach-cua.png` (18,74 đến 24,6) rồi `s4-te-bao-gan.png` (24,6 đến 27,65) | ảnh 1: kéo máy lùi từ ruột về gan (đẩy theo tĩnh mạch cửa); ảnh 2: đẩy vào tế bào | thẻ "CHẶNG 2: GAN XỬ LÝ" ở 18,8 s; nhãn Gan 19,53 (trỏ thuỳ phải), Enzyme ADH 25,09 (trỏ vào phân tử xanh); `window-open-01` 18,8; `pop-01` 19,53; `hard-pop-01` 25,09 |
| 27,90 đến 36,60 | s5 | nền: AI `s4-te-bao-gan.png` làm mờ 35 %; trên đó sơ đồ 2D 3 thẻ nối bằng mũi tên: Cồn → Acetaldehyde → Acetate → Nước + khí cacbonic (không công thức hoá học) | sơ đồ hiện lần lượt, máy trôi chậm ngang | nhãn Acetaldehyde 28,0 (thẻ tô đỏ nhạt, ghi "chất độc với tế bào" bằng chữ nhỏ), Acetate 33,47; `pop-01` 28,0; `hard-pop-01` 33,47; `tick-core-01` 36,5 (hết chặng 2) |
| 36,85 đến 43,86 | s6 | AI `s6-mau-chay-vong.png` | lia chậm từ trái sang phải theo hướng hạt hổ phách | thẻ chữ "GAN LÀM TỪNG CHÚT" ở chữ "nhỏ" (38,57 s); đồng hồ cát 2D nhỏ cạnh thẻ; `light-sweep-01` 36,9 |
| 44,11 đến 50,80 | s7 Chặng 3 | AI `s7-gan-nhiem-mo.png` (44,1 đến 46,6), `s7-xo-gan.png` (47,3 đến 50,8) | đẩy chậm, không rung; cắt giữa hai ảnh bằng trượt ngang chậm | thẻ "CHẶNG 3" nhỏ ở 44,2; thẻ chữ 3 bước "GAN NHIỄM MỠ → VIÊM GAN → XƠ GAN" hiện từng bước theo lời; KHÔNG SFX vui, chỉ `thump-soft-01` ở 44,1 |
| 51,05 đến 54,74 | s8 tin tốt | AI `s8-gan-khoe.png` | đẩy nhẹ 1,0 → 1,12, glow vàng ấm | thẻ "GAN CÓ THỂ HỒI PHỤC" ở chữ "hồi" (~52,4); `chime-soft-01` 51,1 |
| 54,99 đến 65,63 | s9 | AI `s9-tim.png` (54,99 đến 57,4), rồi thẻ chữ lớn tối (57,4 đến 65,6) | ảnh tim: đẩy chậm; thẻ chữ: không chuyển động | nhãn Cơ tim 56,89 (chữ "ung thư" nói ở 59,67 và 63,61). Từ 57,4: thẻ chữ nền tối "RƯỢU BIA: CHẤT GÂY UNG THƯ ĐÃ BIẾT Ở NGƯỜI" + dòng nhỏ "Nguy cơ một số loại ung thư tăng ở bất kỳ mức uống nào (CDC)". Không nhân vật, không SFX, không hình tế bào. Phải tắt hẳn trước 65,9 s |
| 65,88 đến 75,46 | s10 hành động | 2D: ba thẻ biểu tượng lần lượt "ÍT HƠN", "THƯA HƠN", "NÓI VỚI BÁC SĨ" (lưới 3 ô, nền đỏ rượu), nền mờ `s8-gan-khoe.png` 30 % | các thẻ trượt vào theo lời; máy trôi nhẹ | thẻ chữ "NÓI VỚI BÁC SĨ" ở chữ "bác" (73,22 s); `window-open-01` mỗi thẻ; nhạc chuyển sang `clear-air` từ 65,5 |
| 75,71 đến 82,40 | s11 kết | AI `s1-ly-bia.png` ở khung rộng rồi lùi dần (đóng vòng), cuối cùng chồng logo "Hiểu Đúng Y Khoa" | lùi máy 1,3 → 1,05 | phụ đề "Follow để hiểu rõ hơn về cơ thể mình nhé!" hiện đúng câu; `harp-sweep-01` 75,7; `bell-low-01` ~82 |
| 82,40 đến 84,80 | màn kết | thương hiệu, dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" | | |

Phụ đề ở y 1150 đến 1300, nhãn ảnh và thẻ trong vùng y 250 đến 1150, từ y 1450 trở xuống chỉ nền (ảnh vẽ đã chừa khoảng tối phía dưới).

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s2-duong-tieu-hoa.png`: thực quản, dạ dày hình chữ J, tá tràng đúng chiều.
2. `s4-gan-tinh-mach-cua.png`: gan hai thuỳ, túi mật, tĩnh mạch cửa đúng chỗ.
3. `s7-xo-gan.png` (và `s9-tim.png`): bề mặt nốt của xơ gan và mạch vành trên tim dễ sai hoặc quá "máu me".
