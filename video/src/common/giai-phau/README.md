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

| `vat-lieu.tsx` | `vatLieuTrongSuot` / `OngTrongSuot`: thành mạch, màng tế bào trong suốt theo góc nhìn (Fresnel), không có vệt sáng dọc tim ống; độ mờ đổi qua `datDoDuc` mà không biên dịch lại. `themHoaVan` thêm vân màu lên mặt tế bào lớn (nhiễu theo toạ độ trong vật thể) để cận cảnh không phẳng một màu. |
| `nen-mo.tsx` | `NenMo`: vòm nền chuyển màu có vân + đốm mô lớn mờ + hạt huyết tương mịn, bám theo máy quay (không còn mảng tối phẳng ở đỉnh cảnh rộng). `DamHat`: đám hạt cuộn vòng. Shader có `colorspace_fragment` vì R3F bật lại quản lý màu khi chạy. |
| `moi-truong.tsx` | `useMoiTruong` (phản chiếu), `DenTheoCamera` (ba đèn), `taoMayQuayDoan` (máy quay nhiều đoạn, mỗi thế giới một đường Hermite, có `project` cho nhãn 2D). |
| `sinh-hoc.tsx` | Tế bào và hạt cho cảnh máu: `BachCau` (biến dạng, thò chân giả), `taoHinhTieuCau`, `taoHinhViKhuan`, `taoHinhLDL`, và `DongHatChay` (một đám hạt bất kỳ chảy theo làn trong lòng ống). |

Chỗ rẽ của `taoCayMach`: nhánh con bắt đầu đúng bằng bán kính đầu nhánh cha rồi thu dần, nên không còn bậc "ống xếp chồng".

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
