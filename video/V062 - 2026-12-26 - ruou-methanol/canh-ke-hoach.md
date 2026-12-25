# V062 "Rượu giả methanol: vì sao gây mù và tử vong" (khuôn lai ảnh AI, dọc 9:16): kế hoạch cảnh

Giọng đã tạo 26/12/2026 (Ngọc Linh): tổng 87,88 giây (lời đọc đến 85,48 giây + 2,4 giây màn kết), dưới 90 giây nên đi qua API Reels. Mốc ở `video/public/ruou-methanol/timeline.json` (file này không commit).
Chưa dựng code cảnh. Ảnh vẽ vào `video/public/ruou-methanol/anh/` (xem `anh.json`, 10 ảnh, ước tính 0,18 USD (dry-run), trần 2 USD; chạy `npm run anh -- V062` khi có khoá). Mọi cảnh ảnh dùng `CanhAnh` (thẻ "Ảnh minh họa" tự hiện), cảnh đầu dùng `moDau` + `MoDauManh`, màn kết `ManKetRuou`. Phụ đề y 1150 đến 1300, nhãn và thẻ trong y 250 đến 1150, từ y 1450 trở xuống chỉ nền; thẻ chữ lớn tối đa 2, còn lại là huy hiệu nhỏ.

## Nhạc, SFX

- Nhạc chính `sci-fi-game` (Mixkit, không ghi công, 87 s, vai "vì sao / số liệu"), bài kết `digital-clouds` (Mixkit) vào ở s9: `music="sci-fi-game" musicEnd="digital-clouds" musicEndAt={S(9) - 0.3}`. Mixkit chỉ có ở `audio-local/` (xem docs/video-nhac-sfx.md). Hạ nhạc 2,5 dB ở s5 và s6 (`dips`).
- SFX theo `docs/video-nhac-sfx.md`: `swoosh-core-01` ở 0,0 và `riser-soft-01` chỉ đặt trước "Thủ phạm" (không đè lên chữ "tử vong" trong hook: giữ im 2 giây quanh chữ này); `pop-01`/`hard-pop-01` đổi phiên cho nhãn; `light-sweep-01` cho thẻ; từ s5 chỉ `thump-soft-01` hoặc im lặng (chủ đề mù, tử vong); `chime-soft-01` ở "thuốc giải độc"; `harp-sweep-01` + `bell-low-01` ở s9.

## Từng cảnh

| Mốc (s) | Cảnh | Hình | Chuyển động máy / lớp phủ | Chữ, nhãn, SFX |
|---|---|---|---|---|
| 0,00 đến 8,62 | s1 | s1-ly-ruou | đẩy chậm 1,05 đến 1,3 vào ly; mở đầu mạnh (`moDau`: 0,55 s khung cận chân chai rồi cắt ra rộng) | chữ to `MoDauManh` "Rượu giả: vì sao gây mù?" trong 1,9 s đầu; thẻ "METHANOL" sau 2,1 s |
| 8,87 đến 20,45 | s2 | s2-hai-chai-giong-nhau, rồi s2-binh-cong-nghiep (đổi ảnh khi nói "cồn công nghiệp") | ảnh 1: lia giữa hai chai; ảnh 2: đẩy vào can nhựa | nhãn "Ethanol: rượu uống được" trỏ chai trái, "Methanol: cồn công nghiệp" trỏ can nhựa |
| 20,70 đến 33,21 | s3 | s3-gan, rồi s3-day-than-kinh-thi-giac (từ "dây thần kinh") | gan: hạt hổ phách chảy vào mạch (flows); mắt: đẩy vào dây thị giác, quầng mờ dần ở đầu dây | chuỗi chip nhỏ "Methanol → Formaldehyde → Axit formic" hiện theo lời; thẻ "AXIT FORMIC: CHẤT ĐỘC CHÍNH" ở "Chính"; nhãn "Gan", "Dây thần kinh thị giác" |
| 33,46 đến 42,57 | s4 | s4-dem-khuya | trôi rất chậm, đèn ngủ thở nhẹ | thẻ "IM LẶNG 12–24 GIỜ" ở "im"; `tick-core-01` |
| 42,82 đến 51,92 | s5 | s5-nhin-mo | `blur` tăng dần từ 0 đến mạnh theo câu "nhìn mờ như có sương"; viền tối co lại | thẻ "MẮT MỜ: CẤP CỨU"; hạ nhạc; chỉ `thump-soft-01`; nghiêm |
| 52,17 đến 63,84 | s6 | s6-den-cap-cuu | nhấp đèn đỏ xanh nhẹ (glow đập nhịp), đẩy 1,05 đến 1,25 | thẻ "ĐẾN CẤP CỨU / GỌI 115" giữ tối thiểu 2,5 s; `window-open-01` |
| 64,09 đến 72,52 | s7 | s7-tay-bac-si | đẩy nhẹ vào túi truyền | thẻ "KHÔNG TỰ CHỮA Ở NHÀ"; `chime-soft-01` ở "thuốc giải độc" (tin tốt sau đoạn nặng) |
| 72,77 đến 80,15 | s8 | s8-ruou-co-nhan | lia khay ngũ quả sang chai có tem đỏ; đẩy 1,0 đến 1,2 | chip "RÕ NGUỒN GỐC, CÓ NHÃN"; `light-sweep-01` |
| 80,40 đến 85,48 | s9 | s1-ly-ruou (lùi ra) | lùi 1,3 về 1,05, mờ sang màn kết | phụ đề câu kết "Follow để hiểu rõ hơn về cơ thể mình nhé!"; `harp-sweep-01`, `bell-low-01` |
| 85,48 đến 87,88 | màn kết | thương hiệu | | dòng "Thông tin tham khảo, không thay thế tư vấn của bác sĩ" |

## Ảnh khó (vẽ thử trước bằng `--live --limit 3`)

1. `s3-gan.png`: hai thùy gan đúng chỗ, túi mật bên dưới, không thêm cơ quan lạ.
2. `s3-day-than-kinh-thi-giac.png`: nhãn cầu với dây thị giác ở phía sau, không vẽ mi mắt hay mặt.
3. `s1-ly-ruou.png`, `s2-*`: chai và can phải trống trơn, không chữ, không tem thật (AI hay chèn chữ lên chai).
