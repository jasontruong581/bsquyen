# V046 "Tuyến giáp nhỏ mà có võ" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo: tổng 81,04 giây (9 cảnh, mốc ở `video/public/tuyen-giap/timeline.json`, file này không commit). Đăng 12/03/2027.
Chưa dựng code cảnh. Ảnh vẽ ở `video/public/tuyen-giap/anh/<file>` (xem `anh.json`). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện). Video này không đánh số, chỉ dẫn "quá mạnh" và "quá yếu" thành hai nhánh; không dùng chữ "Bản".

## Nhạc, SFX

- Nhạc chính `mountains` (Mixkit, không ghi công, 159 s) cả video, không bài kết (nhạc đủ dài, kết sáng sẵn). Nghe thử đoạn cảnh báo s8 xem có quá sáng không; nếu có thì `musicGainDb` -1,5.
- SFX theo `docs/video-nhac-sfx.md`: `swoosh-core-01` + `riser-soft-01` cho hook; `pop-01`/`hard-pop-01` đổi phiên cho nhãn; `light-sweep-01` cho thẻ mới; `tick-core-01` giữa hai nhánh. Không có chữ "ung thư" trong video này.

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 6,21 | s1 hook | AI `s1-tuyen-giap-o-co.png` | đẩy chậm 1,05 → 1,3 vào tuyến giáp (giữa khung, hơi cao) | thẻ chữ "TUYẾN GIÁP" ở 0,97 s; glow ấm ở tuyến từ 1,5 s; `swoosh-core-01` 0,0; `riser-soft-01` ~4,5 |
| 6,46 đến 14,59 | s2 | AI `s2-tuyen-giap-gan-canh.png` (6,46 đến 10,6) rồi `s2-te-bao-tuyen-giap.png` (10,6 đến 14,59) | ảnh 1: lia từ tuyến xuống khí quản; ảnh 2: đẩy vào nang giáp | nhãn Tuyến giáp 6,77 (trỏ vào một thuỳ), Khí quản 7,67 (trỏ vào ống sụn); `pop-01` 6,77; `hard-pop-01` 7,67; hạt vàng thoát vào mao mạch ở ảnh 2 (glow nhịp nhẹ) khi nói "hoóc môn" |
| 14,84 đến 22,94 | s3 | AI `s3-nut-chinh-ga.png` | núm xoay quanh tâm: đứng giữa (đến 20 s), rồi xoay trái-phải ±20° theo câu "quá nhiều hay quá ít" | thẻ chữ "NÚT CHỈNH GA" ở 16,35; `light-sweep-01` 16,3; `tick-core-01` 22,8 |
| 23,19 đến 31,15 | s4 cường giáp | AI `s4-tim-dap-nhanh.png` (23,19 đến 27,2) rồi `s4-mo-hoi.png` (27,2 đến 31,15) | ảnh tim: nhịp phóng nhanh (nhịp ~2 Hz), vòng sáng lan; ảnh da: đẩy vào | thẻ "CƯỜNG GIÁP" ở 25,28; thẻ nhỏ ghi triệu chứng hiện theo chữ ("tim đập nhanh", "ra nhiều mồ hôi"); `light-sweep-01` 25,28 |
| 31,40 đến 37,73 | s5 suy giáp | AI `s5-lanh-met.png` | trôi rất chậm (tương phản với cảnh trước), glow nhịp chậm | thẻ "SUY GIÁP" ở 33,93; `light-sweep-01` 33,93; `tick-core-01` 37,6 |
| 37,98 đến 50,43 | s6 | AI `s6-dong-ho-cat.png` (37,98 đến 44,8) rồi biểu đồ cột 2D (44,8 đến 50,43) | đồng hồ cát: đẩy nhẹ; biểu đồ cột mọc lên | thẻ chữ "MỸ: SUY GIÁP ~5% · CƯỜNG GIÁP ~1%" ở 45,04 kèm nguồn "NIDDK" và ghi "Từ 12 tuổi trở lên"; hai cột (5 và 1) mọc theo lời; `thump-soft-01` 45,0 (con số chính) |
| 50,68 đến 60,07 | s7 | AI `s7-co-sung-to.png` | đẩy vào hai thuỳ phình | nhãn Cổ sưng 51,02 (trỏ vào hai thuỳ); thẻ "ĐI KHÁM" ở 53,91; sau đó dòng chữ nhỏ "Bác sĩ tìm nguyên nhân, điều trị đúng" hiện theo lời; `pop-01` 51,02; `window-open-01` 53,91 |
| 60,32 đến 73,45 | s8 lời dặn | AI `s8-vien-nang-dung-lai.png` | đẩy nhẹ, glow đỏ ấm nhạt (cảnh báo, không giật) | thẻ "KHÔNG TỰ UỐNG HOÓC MÔN, I-ỐT" ở 61,65; thẻ phụ "ĐANG DÙNG THUỐC: KHÔNG TỰ NGƯNG" ở chữ "ngưng"; thẻ "HỎI BÁC SĨ" ở chữ "hỏi" cuối câu; `window-open-01` mỗi thẻ |
| 73,70 đến 78,64 | s9 kết | AI `s1-tuyen-giap-o-co.png` lùi máy ra, chồng logo "Hiểu Đúng Y Khoa" | lùi 1,3 → 1,05 | phụ đề câu kết "Follow để hiểu rõ hơn về cơ thể mình nhé!"; `harp-sweep-01` 73,7; `bell-low-01` ~78 |
| 78,64 đến 81,04 | màn kết | thương hiệu, dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" | | |

Phụ đề ở y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền.

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s1-tuyen-giap-o-co.png`: thanh quản, khí quản, tuyến giáp hình cánh bướm ôm phía trước (hay vẽ nhầm vị trí hoặc thành vật thể lạ).
2. `s7-co-sung-to.png`: bướu giáp hai thuỳ đối xứng, không vẽ thành khối u một bên.
3. `s2-tuyen-giap-gan-canh.png`: hình cánh bướm đối xứng với eo (isthmus) và khí quản có sụn. (Dễ sai ngầm: `s2-te-bao-tuyen-giap.png` vì mô học.)
