export type KichThuoc = {width: number; height: number};
export const KHUNG: {doc: KichThuoc; ngang: KichThuoc};
export const KHUNG_HOP_LE: string[];
export function kichThuoc(muc?: {width?: number; height?: number}): KichThuoc;
