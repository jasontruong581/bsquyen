# Video dùng ảnh AI (khuôn lai)

Khuôn lai: 8–12 cảnh ảnh y khoa tả thực do AI vẽ, chuyển động làm trong Remotion (đẩy máy chậm, lia, xoay nhẹ, lớp phát sáng đỏ, nhãn có gạch nối). Phần còn lại (sơ đồ 2D, thẻ chữ, phụ đề, giọng, nhạc) dựng như các video khác. **Không** dùng AI biến ảnh thành video: vượt ngân sách.

Ảnh vẽ bằng OpenAI. Mỗi video có trần chi phí 2 USD cho phần ảnh.

## Chạy

Trong thư mục `video/`. Khoá `OPENAI_API_KEY` nằm trong file `.env` ở gốc repo (file này đã bị git bỏ qua, không bao giờ commit, không dán vào chat).

```
npm run anh -- V035 --dry-run          # xem yêu cầu và chi phí ước tính, không gọi mạng
npm run anh -- V035 --live --limit 2   # vẽ thử 2 ảnh rủi ro ngay (giá đủ)
npm run anh -- V035                    # gửi một batch cho các ảnh còn thiếu (rẻ nửa giá, xong trong vài phút đến 24 giờ)
npm run anh -- V035                    # chạy lại: in tiến độ, hoặc lưu ảnh khi batch xong
```

`npm run anh` tự nạp `../.env`. Chạy tay: `node --env-file=../.env scripts/tao-anh.mjs V035`. Tham số nhận id hoặc slug video.

Các cờ khác: `--poll-only` (chỉ xem hoặc lưu batch đang chờ, không gửi mới), `--limit N` (chỉ lấy N ảnh còn thiếu đầu tiên), `--dir <thư mục>` (dùng thư mục có `anh.json` thay vì tìm theo id, để thử).

Ảnh lưu ở `video/public/<slug>/anh/<file>.png` (thư mục này git bỏ qua, như mọi file sinh ra). Ảnh đã có thì bỏ qua; muốn vẽ lại một ảnh, xoá file đó rồi chạy lại, chỉ ảnh đó được vẽ.

Batch đang chờ được ghi ở `<thư mục video>/anh-batch.json` (mã batch, không có bí mật; commit được hoặc bỏ đi đều không sao).

## Viết `anh.json`

Đặt trong thư mục video, cạnh `script.json`:

```json
{
  "model": "gpt-image-2.6-sunburst",
  "size": "1024x1536",
  "quality": "medium",
  "style": "Photorealistic medical illustration, deep dark wine-red background, soft rim lighting, shallow depth of field, anatomically accurate, no text, no letters, no labels, no watermark.",
  "items": [
    {"file": "01-mach-mau.png", "prompt": "..."},
    {"file": "02-cuc-mau-dong.png", "from": "01-mach-mau.png", "prompt": "Add a pale clot partly blocking the lumen."}
  ]
}
```

- `size`: video dọc `1024x1536`, video ngang `1536x1024` (hai cỡ này có trong bảng giá; cỡ khác vẫn chạy nhưng ước tính lấy cỡ lớn nhất cùng chất lượng).
- `quality`: `low`, `medium`, `high`. Bắt đầu bằng `medium`; `xhigh`, `max` đắt gấp nhiều lần.
- `style`: chuỗi tông chung, tự dán trước mọi prompt. Nền đỏ rượu tối, ánh sáng viền, tả thực y khoa, **không chữ trên ảnh**.
- `items`: `file` (tên `.png`), `prompt`, và tuỳ chọn `from` = ảnh có sẵn để sửa tiếp (thêm cục máu đông vào ảnh mạch máu, giữ nguyên bố cục). Ảnh có `from` chờ ảnh gốc có file rồi mới được vẽ (lượt chạy sau), nên "vẽ cảnh gốc rồi sửa" cần chạy lệnh hai lần.

Ảnh không có `from` đi endpoint `/v1/images/generations`, ảnh có `from` đi `/v1/images/edits` (một batch chỉ dùng một endpoint nên script tự tách thành hai batch khi cần).

## Quy tắc prompt để bớt sai giải phẫu

Lỗi hay gặp của ảnh AI y khoa là cấu trúc sai, thừa, lệch quan hệ. Cách giảm:

- **Gọi tên từng cấu trúc và quan hệ của chúng**, không để máy tự đoán: "động mạch cảnh chung chia đôi thành cảnh trong (sau, ra sau) và cảnh ngoài (trước)", "thành mạch ba lớp: nội mạc, trung mạc, ngoại mạc", "hồng cầu hình đĩa lõm hai mặt, màu đỏ, trôi trong lòng mạch".
- Mỗi ảnh chỉ một ý chính, ít vật thể. Ý nào phức tạp thì tách thành hai ảnh, hoặc vẽ ảnh gốc rồi dùng `from` để thêm từng chi tiết.
- Nêu rõ góc nhìn và khung: "mặt cắt dọc", "nhìn từ phía sau người, chỉ thấy lưng và gáy", "cận cảnh".
- Luôn dặn không chữ: có trong `style`, và lặp lại trong prompt nếu ảnh hay bị chen chữ. Nhãn chữ do Remotion vẽ sau (nhãn có gạch nối trong `canh-anh.tsx`), không nhờ AI vẽ.
- Nền đỏ rượu tối cho mọi ảnh để các cảnh liền mạch và để chừa chỗ cho phụ đề và nhãn.
- Không vẽ người bệnh có mặt rõ, không vẽ cảnh máu me gây sốc; tông trấn an như `docs/video-giong-dieu.md`.

## Thử ảnh rủi ro trước

Trước khi gửi cả lô, chọn 2–3 ảnh dễ sai nhất (cấu trúc phức tạp, ảnh dùng `from`) và vẽ trực tiếp:

```
npm run anh -- V035 --live --limit 3
```

Xem ảnh, sửa `style` hoặc prompt nếu sai, xoá file hỏng rồi chạy lại. Khi hài lòng, chạy không cờ để gửi batch cho phần còn lại. Cách này tốn giá đủ cho vài ảnh nhưng tránh trả tiền cho cả lô sai.

## Bác sĩ duyệt mọi ảnh

Mỗi ảnh phải được bác sĩ xem trước khi video đăng: giải phẫu có đúng không, có gây hiểu nhầm không. Ảnh nào sai thì xoá file, sửa prompt, chạy lại. Mọi cảnh ảnh AI phải có thẻ **"Ảnh minh họa"** (component `CanhAnh` tự hiện; chỉ tắt bằng `hideTag` khi ảnh không do AI vẽ).

## Dùng trong Remotion

`video/src/common/canh-anh.tsx`, component `CanhAnh`: ảnh phủ kín khung với chuyển động máy theo mốc giây, lớp phát sáng, nhãn có gạch nối nét đứt trỏ vào một điểm trên ảnh, thẻ "Ảnh minh họa". Chạy cho khung dọc 1080×1920 và ngang 1920×1080. Ví dụ và ý nghĩa tham số ở comment đầu file. Điểm trên ảnh là phân số khung (0..1), gạch nối và chấm bám theo máy khi ảnh đẩy hoặc lia.

## Khuôn lai: thư mục cảnh riêng và bộ đồ dùng chung

Video dùng ảnh AI dựng trong `<thư mục video>/canh-lai/` với entry riêng (`entry.tsx`), nên `npm run render:seek -- V043 --entry "<thư mục video>/canh-lai/entry.tsx"` chạy được mà không cần timeline của V001–V018. Mốc thời gian lấy từ `timeline.json` bằng `makeTimeline` (`src/timeline.ts`): `S(cảnh)`, `E(cảnh)`, `W(cảnh, "chữ", lần)`, `WE(...)` nhận số thứ tự hoặc id cảnh, không đặt giây tay. Phần dùng chung:

- `src/common/canh-anh.tsx`: thêm `coords="anh"` (toạ độ theo ảnh gốc, bám đúng chỗ giải phẫu dù khung cắt), `aspect`, `dim` và `blur` (làm tối/mờ ảnh nền khi có thẻ chữ), `at` trong điểm máy (đặt một điểm vào giữa khung).
- `src/common/khuon-lai.tsx`: thẻ chữ, lưới thẻ biểu tượng (`LuoiThe`), danh sách tick, thẻ số lớn, hàng người, ruy băng chương, màn kết ngang.
- `src/common/bieu-tuong.tsx`: bộ biểu tượng vẽ sẵn (`BieuTuong`).
- `src/common/mix.tsx`: `MixChuong` đổi nhạc theo chương (chéo dần 1,5 giây) và `dips` hạ nhạc ở đoạn nghiêm.
- `Captions` có `wide` cho khung ngang (một dòng, đáy khung).

Cách làm từng bước, lệnh kiểm và lỗi hay gặp: `plans/reports/khuon-lai-cach-dung-261224.md`. Ví dụ: `video/V043 - 2026-12-24 - ruou-bia-di-dau/canh-lai/` (dọc) và `video/V045 - 2026-12-24 - benh-phoi-tac-nghen-man-tinh/canh-lai/` (ngang).

## Khuôn lai bản 2: ảnh chuyển động 2.5D, lớp động, mở đầu mạnh

Nâng cấp theo đánh giá chất lượng 25/12/2026 (ảnh gần như đứng, 3 giây đầu không đổi hình, chữ thẻ nhỏ, nhãn cũ dính sang cảnh sau, màn kết nền kem). Các cảnh cũ chạy bản mới mà không phải sửa; chỉ cần tạo bản độ sâu.

**Tạo bản độ sâu (parallax)**. Mỗi ảnh `<tên>.png` cần `<tên>.sau.png` (xám 8-bit, sáng = gần) cạnh nó. Sinh bằng Depth Anything V2 Small (chạy GPU, ~0,2 giây mỗi ảnh; lần đầu tự tải model ~100 MB):

```
D:\tools\danh-gia-venv\Scripts\python.exe -I scripts/tao-do-sau.py public/<slug>/anh
```

Venv cần `torch` (CUDA), `transformers`, `pillow` (xem cài đặt ở `docs/video-tu-danh-gia.md`). Ảnh đã có bản độ sâu mới hơn thì bỏ qua, nên chạy lại sau mỗi lần `npm run anh`. Tệp nằm trong `public/` (git bỏ qua). Không có `.sau.png` thì `CanhAnh` tự lùi về ảnh phẳng như bản 1 (không báo lỗi).

**Parallax trong `CanhAnh`** (`src/common/canh-anh.tsx` + `lop-sau.tsx`): mặc định bật. Một mặt phẳng three (shader) lấy ảnh và bản độ sâu, dịch từng điểm theo độ sâu × độ lệch máy (máy trôi chậm quanh giữa, đẩy vào thì vật gần phóng nhanh hơn), đèn quét trôi chậm và độ sáng thở nhẹ. Máy (đẩy, lia, xoay) tính trong shader theo đúng công thức CSS cũ nên `project()`, nhãn, chấm, quầng sáng vẫn trỏ đúng chỗ (độ lệch tối đa vài chục pixel ở vật gần nhất/xa nhất, chấm đặt vào mô lớn nên không thấy). Khi bật, ảnh phóng thêm 9 % để độ lệch không lộ mép. Tắt: `parallax={false}`; chỉnh biên độ: `parallax={0.03}` (mặc định 0,055). `dim` và `blur` dùng được. Màu: shader không qua `colorspace_fragment` và texture không gán colorSpace nên điểm ảnh ra đúng như tệp (không phụ thuộc cờ ColorManagement); entry vẫn phải `import '../../src/common/mau-three'` đầu tiên như mọi video có three. Mỗi cảnh dựng một canvas WebGL riêng (chỉ một cảnh mount tại một lúc); `render:seek` đã đợi canvas vẽ xong (shim đếm `gl.clear`).

**Lớp động** (`src/common/khuon-lai-dong.tsx`, toạ độ pixel khung; trong `CanhAnh` đã tự quy đổi theo máy):
- `callouts` của `CanhAnh` tự có: đường nhãn vẽ dần, chấm trắng với hai vòng sáng loang theo nhịp, hộp nhãn bật lên. `glow` mặc định đập nhịp (`pulse: false` để sáng đều).
- `flows={[{from, to, t, cong?, color?}]}` trong `CanhAnh`: mũi tên/đường gạch vẽ dần rồi chảy (dòng máu, đường lan, thứ tự bước), cùng hệ toạ độ `coords` với `at`. Dùng rời: `<MuiChay t tu x1 y1 x2 y2 />`.
- Rời: `<ChamNhan>`, `<DuongNhan>`, `<QuangNhip>` (quầng sáng nhịp đập + vòng loang).

**Mở đầu mạnh.** Cảnh đầu video: `<CanhAnh moDau ...>` (0,55 giây khung cận lệch sang vùng khác, cắt cứng sang khung rộng rồi lùi ra) kèm `<MoDauManh t text="Câu hỏi ngắn ≤ 7 từ" />` (chữ to trong 1,9 giây đầu). Câu viết theo ý câu mở của `script.json`, nêu câu hỏi/điều bất ngờ, không giật gân, không hứa hẹn; chủ kênh duyệt. Nhãn và chip của cảnh đầu nên hiện sau 2 giây (`Math.max(W(...), 2.1)`) để không đè chữ to.

**Chữ trong thẻ** (`src/common/chu-the.tsx`): cỡ tối thiểu 34 px khung dọc 1080, 30 px khung ngang 1920 (`useCoChu()`), `text-wrap: balance` và dính hai từ cuối để không có dòng một từ (`<Chu>`). Thẻ tự cao thêm theo chữ (`minHeight`), không thu chữ. Mọi thẻ dùng chung (`LuoiThe`, `DanhSachTick`, `TheSo`, `LuoiAnh`, `SoLon`, `Nguon`) đã áp; thẻ riêng của từng video phải dùng `Chu` và `useCoChu` (mẫu: `LuoiChip` của V049, `TheChu` của V054).

**Nhãn cũ không dính sang cảnh sau.** Mọi thứ đặt làm `children` của `CanhAnh` (thẻ, huy hiệu, ruy băng, nhãn, chấm, mũi tên) tự mờ hết trước khi cảnh cắt 0,05 giây. Thẻ trải qua hai `CanhAnh` liền nhau thì bọc `<LopPhu t den={CE(n)}>`. `hetCanh` đặt mốc cuối khi `end` của máy sớm hơn cuối cảnh.

**Màn kết** `<ManKetRuou t tu note?>` (nền đỏ rượu có ánh trôi, thẻ "Ảnh minh họa" trên cùng; `ManKetNgang` của `khuon-lai.tsx` là tên cũ trỏ về nó). Khung dọc dùng `note` cho dòng thêm; đã có thẻ "Ảnh minh họa" riêng thì `hienThe={false}`.

**Ảnh không lặp quá 2 cảnh liền.** Xen ảnh khác trong cùng bộ, hoặc cắt cận vùng khác của ảnh; cảnh nào thật sự cần ảnh mới thì ghi ở `canh-ke-hoach.md` để vẽ thêm.

## Sổ chi phí và trần ngân sách

- `video/gia-anh.json`: giá mỗi triệu token theo model (vào ảnh, vào chữ, ra), hệ số batch 0,5, bảng số token ra ước tính cho mỗi ảnh theo chất lượng và cỡ, và trần `capUsd` (mặc định 2). Hiện `verified: false`: số lấy từ trang giá và hướng dẫn của OpenAI ngày 23/12/2026, chưa đối chiếu với usage thật.
- `<thư mục video>/chi-phi.json`: mỗi lần lưu một batch hoặc chạy `--live` thêm một dòng `{at, step, detail, mode, images, tokensIn, tokensOut, usd}` (commit được, không bí mật). Dòng ghi theo `usage` thật của API.
- Chặn ngân sách: trước mọi lần gửi batch hay gọi live, script cộng **đã chi trong `chi-phi.json`** + **ước tính các batch đang chờ** + **ước tính lần này**. Vượt trần thì dừng và báo, không gọi API. `--dry-run` in kết quả kiểm tra này.
- Sau lần chạy thật đầu tiên, so `tokensIn`/`tokensOut` trong `chi-phi.json` với bảng trong `gia-anh.json`, sửa số nào lệch, rồi đổi `verified` thành `true`.

## Đã kiểm tra với tài liệu OpenAI (23/12/2026)

- Batch API nhận `/v1/images/generations` và `/v1/images/edits`, giảm 50% so với gọi trực tiếp; mỗi batch tối đa 50.000 yêu cầu, file đầu vào tối đa 200 MB (https://developers.openai.com/api/docs/guides/batch).
- Model `gpt-image-2.6-sunburst` (dùng cho sửa ảnh chính xác) và `gpt-image-2.6-flare`; cỡ `1024x1024`, `1536x1024`, `1024x1536` hoặc cỡ tuỳ ý bội số của 16; chất lượng `low`, `medium`, `high`, `xhigh`, `max`; số token ra ước tính theo bảng ở trang hướng dẫn tạo ảnh (https://developers.openai.com/api/docs/guides/image-generation).
- `/v1/images/edits` nhận JSON với `images: [{file_id}]` hoặc `[{image_url}]` (1–16 ảnh); phản hồi có `usage.input_tokens`, `input_tokens_details.{text_tokens,image_tokens}`, `output_tokens` (https://developers.openai.com/api/reference/resources/images/methods/edit).
- Giá ảnh gpt-image-2.6: gọi trực tiếp 8 USD/triệu token vào ảnh, 5 USD vào chữ, 30 USD ra; batch 4, 2,5 và 15 (https://developers.openai.com/api/docs/pricing).

Chưa kiểm tra được vì chưa có khoá: dòng batch có chạy đúng với `/v1/images/generations` không (theo tài liệu thì có), số token vào thực tế của ảnh gốc khi sửa (đang ước 1600/ảnh), và số token ra thực tế so với bảng. Cả ba sẽ rõ sau lần chạy thật đầu.
