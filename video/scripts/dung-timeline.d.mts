import type {TimedWord} from './phat-am.mjs';
export type CanhGiong = {
  id: string;
  audio: string;
  dur: number;
  words: TimedWord[];
  labels?: {at: string; text: string}[];
  nghiSau?: number;
  chuong?: string;
};
export type TimelineScene = {
  id: string;
  start: number;
  dur: number;
  audio: string;
  words: TimedWord[];
  labels: {text: string; t: number}[];
  chuong?: string;
  nghiSau?: number;
};
export type TimelineOut = {total: number; chuongs?: {ten: string; start: number}[]; scenes: TimelineScene[]};
export const DUOI_KET: number;
export function norm(s: string): string;
export function dungTimeline(opts: {scenes: CanhGiong[]; gap: number; duoi?: number}): TimelineOut;
export function canhBaoThoiLuong(total: number, khung?: string): {loai: 'info' | 'warn'; text: string} | null;
