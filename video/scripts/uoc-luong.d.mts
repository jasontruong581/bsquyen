import type {TimedWord} from './phat-am.mjs';
export const GIAY_AM_TIET: number;
export const NGHI_CAU: number;
export const NGHI_PHAY: number;
export const DUOI_CANH: number;
export function uocLuongCanh(text: string, phatAm?: Record<string, string>): {dur: number; words: TimedWord[]};
export function wavCam(giay: number, hz?: number): Buffer;
export function laTimelineUocLuong(thuMuc: string): boolean;
