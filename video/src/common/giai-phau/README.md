# Bộ dựng giải phẫu cho R3F (`common/giai-phau`)

Bộ hàm nhỏ để dựng cảnh nội soi, mặt cắt mô và tế bào vi mô bằng three.js. Mọi thứ **xác định theo `t`** (giây): cùng `t` thì cùng khung hình, nên render seek và Remotion ra cùng một hình. Không dùng `Math.random` hay `Date.now`; hạt giống cố định qua `taoNgauNhien(bamHatGiong('...'))`.

Phần mã viết lại từ các demo MIT của `doorlessai/explainer-video` (bản quyền "Crazy Mei", ghi ở đầu từng file). Không chép ảnh hay bố cục của bên thứ ba.

## Thành phần

| File | Làm gì |
| --- | --- |
| `ngau-nhien.ts` | PRNG mulberry32, `bamHatGiong`, nhiễu giá trị `nhieu3`, `nhieuTang`. |
| `ong-quet.ts` | `taoOng`: ống tiết diện elip quét theo đường cong, bán kính đổi dọc đường, màu đỉnh bằng nhiễu, khung parallel-transport (không lật), loại điểm trùng và chia đều theo chiều dài cung. `moDan` để mô đàn hồi. |
| `mach-nhanh.ts` | `taoCayMach`: cây mạch phân nhánh bám trên mặt cơ quan; `gopNhanh`; `taoMatCat` dựng mặt cắt nhiều lớp. |
| `dong-mau.ts` + `hong-cau.tsx` | Hồng cầu lõm hai mặt (`InstancedMesh`) chảy trong lòng ống; `dong-mau.ts` là phần thuần để test bằng node, `HongCauChay` là component. |
| `lop-kinh.tsx` | Lớp kính tuỳ chọn (DOF, AO, vầng sáng, vignette, hạt phim). **Mặc định tắt**; bật bằng cách render `<LopKinh tieuCu={...} />` trong canvas. |

## Dùng

```tsx
import {bamHatGiong, taoNgauNhien, taoOng, taoCayMach, taoDongMau, HongCauChay, LopKinh} from '../common/giai-phau';
```

Mẫu đầy đủ ở `video/src/giai-phau-thu/` (`tai-san.ts` dựng một lần, `canh.tsx` đọc theo `t`).

## Lưu ý bắt buộc

- File entry phải `import '.../common/mau-three'` **đầu tiên** (tắt ColorManagement của three); video không tự đặt cờ này.
- Dựng hình học một lần (hàm có `once`/cache), mỗi khung chỉ cập nhật theo `t`.
- Vật liệu trong suốt giữ `transparent: true` cố định; đổi cờ sau khi shader biên dịch thì độ mờ bị bỏ qua.
- Gán `scene.environment` trong thân render, không trong `useEffect` (khung 0 sẽ tối).
- Render bằng `npm run render:seek`; đối chiếu bằng `npm run check:tre`. Khung quá trống: `npm run check:trong -- <mp4|id|slug>`.
- Mọi hình dùng bộ này là **minh hoạ**: gắn nhãn "Hình minh hoạ" (xem `docs/video-giong-dieu.md`).
- Test: `node --import tsx --test scripts/giai-phau.test.mjs` (trong `video/`).
