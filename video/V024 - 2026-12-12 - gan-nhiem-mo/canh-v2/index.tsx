/* V024 "Gan nhiễm mỡ" (16:9, 61 cảnh, 9 chương): cửa vào của bộ dựng v2. src/Root.tsx chỉ cần import từ đây.
   Khung ghép: day-du-tong.tsx · bốn khe chương: ch-a.tsx … ch-d.tsx · bộ vẽ dùng chung: ve-chung.tsx, ve-giau.tsx, gan 2D vat-gan-2d.tsx, gan 3D thật gan-3d.tsx, cận cảnh mô 3D mo-gan-3d.tsx · mốc: moc-day-du.ts · âm thanh: nhac-sfx-day-du.tsx. */
export {BanDayDu, idFullFb, idFullYt, KHUNG_FULL, KHE_CUA_CHUONG} from './day-du-tong';
export {PhanA} from './ch-a';
export {PhanB} from './ch-b';
export {PhanC} from './ch-c';
export {PhanD} from './ch-d';
export {chuongTaiKhung, khungBatDauChuong, khungHetChuong, khungCanh, canhTaiKhung, loiCanh, nhanChuong, RuyBangChuong, KheGiuCho, type KheProps} from './day-du-chung';
