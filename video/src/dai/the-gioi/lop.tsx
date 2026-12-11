/* Lớp thị sai của thế giới 2D: đặt bên trong một <svg width=1920 height=1080 viewBox="0 0 1920 1080">.
   Mỗi lớp là một <g> dịch/phóng theo máy quay với hệ số f (xem the-gioi-math.ts: THI_SAI). Lớp ngoài khung vẫn nhận children nên
   nhóm nặng nên tự kiểm `inView` trước khi vẽ (hoặc dùng prop `hop` để bỏ cả lớp khi hộp chứa nó nằm ngoài khung). */
import type {ReactNode} from 'react';
import {inView, layerTransform, type Box, type Cam, type Pt} from './the-gioi-math';

export const Layer = ({cam, f, home, hop, margin = 200, children}: {cam: Cam; f: number; home: Pt; /** hộp chứa toàn bộ lớp (toạ độ lớp); nằm ngoài khung thì không vẽ gì */ hop?: Box; margin?: number; children: ReactNode}) => {
  if (hop && !inView(hop, cam, f, home, margin)) return null;
  return <g transform={layerTransform(cam, f, home)}>{children}</g>;
};
