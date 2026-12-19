/* V027 "Chăm sóc giảm nhẹ và kiểm soát đau" (16:9, 50 cảnh, 9 chương): cửa vào của bộ dựng. src/Root.tsx chỉ cần import từ đây.
   Khung ghép: day-du-tong.tsx · bốn khe chương: ch-a.tsx … ch-d.tsx · bộ vẽ dùng chung: ve-chung.tsx, vat-gn.tsx · mốc: moc-day-du.ts · âm thanh: nhac-sfx-day-du.tsx. */
export {BanDayDu, idFullFb, idFullYt, KHUNG_FULL, KHE_CUA_CHUONG} from './day-du-tong';
export {PhanA} from './ch-a';
export {PhanB} from './ch-b';
export {PhanC} from './ch-c';
export {PhanD} from './ch-d';
export {chuongTaiKhung, khungBatDauChuong, khungHetChuong, khungCanh, canhTaiKhung, loiCanh, nhanChuong, RuyBangChuong, KheGiuCho, type KheProps} from './day-du-chung';
