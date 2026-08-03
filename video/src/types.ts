// Hợp đồng giữa renderer và các component shot.
//
// Mọi shot component nhận đúng hai thứ:
//   data — nguyên trường `props` của shot trong script.json (dữ liệu tĩnh)
//   ctx  — mốc thời gian do renderer tính từ timing.json (dữ liệu động)
//
// Vì sao tách: shot cần biết "đang đọc tới câu nào" để hiện dần từng mục, nhưng
// KHÔNG được tự tính mốc thời gian. Toàn bộ logic đổi mili-giây sang frame nằm
// một chỗ trong renderer, nên giọng thật của bác sĩ (nhịp B) thay được mà shot
// không phải sửa dòng nào.

export type CauTrongShot = {
  id: string;
  text: string;
  /** Mốc tính từ đầu clip, không phải từ đầu shot. */
  startMs: number;
  endMs: number;
};

export type ShotContext = {
  sentences: CauTrongShot[];
  /** Câu đang được đọc, đánh số từ 0 trong phạm vi shot. -1 khi chưa bắt đầu. */
  activeIndex: number;
};

export type ShotComponent<D = Record<string, never>> = React.FC<{
  data: D;
  ctx: ShotContext;
}>;
