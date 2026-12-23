/* Bảng cảnh của khe D (Chương 5 "Chẩn đoán", Chương 6 "Xử lý và phòng ngừa"). Mỗi cảnh lời một bảng (ve-chung.tsx: ChuongBang), mốc theo lời bằng k('cụm'),
   vật hiện đúng lúc có SFX của cảnh (ch-d-sfx.ts). Bảng cụ thể nằm ở vat-d-canh5.tsx và vat-d-canh6.tsx; chữ ở chu-d.ts. */
import {BANG_C5} from './vat-d-canh5';
import {BANG_C6} from './vat-d-canh6';
import type {Bang} from './ve-chung';

export const BANG_D5: Record<string, Bang> = BANG_C5;
export const BANG_D6: Record<string, Bang> = BANG_C6;
