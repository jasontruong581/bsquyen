/* Quy tắc chữ trong thẻ của khuôn lai: cỡ tối thiểu (34 px khung dọc, 30 px khung ngang), cân dòng, không để một từ rơi xuống dòng riêng.
   Thẻ tự giãn theo chữ thay vì thu nhỏ chữ. */
import type {CSSProperties} from 'react';
import {useVideoConfig} from 'remotion';

/** Cỡ chữ tối thiểu trong thẻ: 34 px ở khung dọc, 30 px ở khung ngang */
export const coToiThieu = (w: number, h: number) => (h > w ? 34 : 30);
/** Hook: trả hàm nâng cỡ chữ lên tối thiểu theo khung đang dựng */
export const useCoChu = () => {
  const {width: w, height: h} = useVideoConfig();
  const min = coToiThieu(w, h);
  return (co: number) => Math.max(co, min);
};
/** Dính hai từ cuối bằng khoảng trắng không ngắt để không có dòng chỉ còn một từ ("NGÓN / TAY") */
export const chongMoCoi = (s: string) => s.replace(/ (\S+)\s*$/, '\u00A0$1');
/** Kiểu cho khối chữ nhiều dòng: cân đều các dòng, không tràn */
export const KIEU_CHU: CSSProperties = {textWrap: 'balance', overflowWrap: 'break-word'};
/** Khối chữ đã cân dòng và chống mồ côi */
export const Chu = ({children, style}: {children: string; style?: CSSProperties}) => <div style={{...KIEU_CHU, ...style}}>{chongMoCoi(children)}</div>;

