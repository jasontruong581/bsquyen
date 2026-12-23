/* V037 "Tăng huyết áp" (16:9, 48 cảnh, 8 chương): cửa vào của bộ dựng. src/Root.tsx chỉ cần import từ đây.
   Khung ghép: day-du-tong.tsx · bốn khe chương: ch-a.tsx … ch-d.tsx · khung và vật dùng chung: the-gioi-ha.tsx, vat-ha.tsx · mốc: moc-day-du.ts · âm thanh: nhac-sfx-day-du.tsx. */
export {BanDayDu, idFullFb, idFullYt, KHUNG_FULL, KHE_CUA_CHUONG} from './day-du-tong';
export {PhanA} from './ch-a';
export {PhanB} from './ch-b';
export {PhanC} from './ch-c';
export {PhanD} from './ch-d';
export {chuongTaiKhung, khungBatDauChuong, khungHetChuong, khungCanh, canhTaiKhung, loiCanh, nhanChuong, RuyBangChuong, KheGiuCho, type KheProps} from './day-du-chung';
