# Hợp đồng `script.json`

Một file = một clip. Tên file trùng `id`.

`video/scripts/validate.mjs` kiểm mọi ràng buộc dưới đây bằng máy — đừng chỉ đọc,
hãy chạy nó.

## Trường

| Trường | Kiểu | Ghi chú |
|---|---|---|
| `id` | string | `<slug-bài>-NN`, trùng tên file |
| `source` | string | đường dẫn bài gốc, để truy vết khi bài được cập nhật |
| `archetype` | enum | xem bảng dưới |
| `title` | string | tên nội bộ, không hiện trên video |
| `voice.provider` | enum | `fpt` (đang dùng) · `zalo` · `edge-tts` · `bac-si` |
| `voice.name` | string | `fpt`: tên giọng, vd `linhsan` · `edge-tts`: `vi-VN-HoaiMyNeural` |
| `voice.speed` | number | `fpt`: −3…+3 (0 = mặc định) · `zalo`: 0.8…1.2 |
| `voice.speakerId` | number | chỉ `zalo` — `1` = South women 1 |
| `sentences[].pauseAfterMs` | number | **chỉ có tác dụng với producer sinh từng câu** (`zalo`). Với `fpt` thì khoảng lặng do TTS quyết, trường này bị bỏ qua |

### Hai cách lấy mốc câu

| Provider | Cách | Số request/clip |
|---|---|---|
| `fpt` | Một request cả clip, dò khoảng lặng bằng `tach-cau.mjs` | **1** |
| `zalo` | Một request mỗi câu, đo từng file bằng `ffprobe` | 7–9 |
| `edge-tts` | Một request cả clip, đọc sự kiện `SentenceBoundary` | 1 |

Cách của `fpt` là cách nên dùng: ít quota nhất, và **dùng lại được cho giọng thật của
bác sĩ** khi bác sĩ đọc liền một take. Đo trên dữ liệu có mốc thật đã biết: lệch lớn
nhất 208ms, phần lớn 59–130ms — đủ chính xác cho phụ đề.

Cách của `zalo` cho mốc chính xác tuyệt đối và điều khiển được nhịp nghỉ, nhưng free
tier không chịu được 7–9 request mỗi clip.
| `sentences[]` | array | `{ id, role, text }` |
| `shots[]` | array | `{ from, to, component, props }` |

## `sentences[]`

Một câu = **một đơn vị phụ đề = một mốc neo cho shot**. Đây là đơn vị nhỏ nhất mà
cả hai nhịp đều có mốc thời gian: edge-tts phát `SentenceBoundary`, whisper (nhịp B)
gộp mốc từ về câu.

`role` nhận một trong:

| role | Ý nghĩa |
|---|---|
| `hook` | câu mở, phải dừng được ngón tay đang lướt |
| `body` | nội dung chính |
| `canh-bao-nguoc` | "các dấu hiệu này không đồng nghĩa với ung thư…" |
| `cta` | mời hỏi/khám. **Câu cuối bắt buộc là `cta`** |

## `shots[]`

`from` và `to` là **`sentences[].id`**, không phải frame và không phải giây.

Đây là điều kiện để giọng thật của bác sĩ (dài ngắn khác giọng máy) thay được mà
không phải sửa gì trong renderer. Ai đó điền frame vào đây là phá vỡ nhịp B.

Ràng buộc: `shots` phủ hết mọi câu, không chồng lấn, không hở.

## Archetype

Chọn theo chất liệu bài thật sự có. **Không ép đủ số clip.**

| Archetype | Dùng khi bài có |
|---|---|
| `dau-hieu` | danh sách dấu hiệu cần đi khám |
| `ai-can-tam-soat` | mốc tuổi hoặc nhóm nguy cơ rõ |
| `hieu-lam` | phần gỡ hiểu lầm, câu bệnh nhân hay nói |
| `do-so-hon-ban-nghi` | mô tả thủ thuật + trấn an nỗi sợ |
| `ban-lam-duoc-gi` | phần phòng ngừa chủ động |

## Ngân sách lời: 75–95 token

Đo thực tế ngày 2026-08-03 với `vi-VN-HoaiMyNeural` ở `+0%`: **3.33 token/giây**
(94 token → 28.26 giây). Clip 30 giây trừ ~2 giây outro còn 28 giây → tối đa ~93 token.

Vượt ngân sách thì **cắt ý**, đừng tăng tốc độ đọc. Giọng trấn an là một phần nội
dung, không phải trang trí.

## Ràng buộc YMYL được kiểm bằng máy

Validator ép hai điều mà con người hay quên khi nén bài xuống 30 giây:

1. Câu cuối phải có `role: "cta"` — clip không được kết bằng câu khẳng định kết quả.
2. Clip `archetype: "dau-hieu"` phải có **ít nhất một câu** `role: "canh-bao-nguoc"`.
   Liệt kê triệu chứng mà không có câu này là bài SEO gây hoang mang, không phải
   bài của bác sĩ.

Các ràng buộc còn lại (không hứa kết quả, không testimonial, không giá, không liều
thuốc) không kiểm bằng máy được — soát tay theo `.claude/skills/bai-kien-thuc/SKILL.md`.
