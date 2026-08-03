import { Composition } from "remotion";

import { Clip, calculateClipMetadata } from "./Clip";
import { ShotPreview } from "./ShotPreview";
import { SmokeTest } from "./SmokeTest";
import { MOI_KICH_BAN } from "./lib/kichBan";
import { TEN_SHOT } from "./shots";
import { VIDEO } from "./theme";

const KHUNG = { fps: VIDEO.fps, width: VIDEO.width, height: VIDEO.height };

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Clip thành phẩm — thời lượng do calculateMetadata suy từ timing.json,
          KHÔNG hard-code. Đây là điều kiện để giọng bác sĩ (dài ngắn khác giọng máy)
          thay được mà không sửa gì. */}
      {MOI_KICH_BAN.map((kb) => (
        <Composition
          key={kb.id}
          id={`Clip-${kb.id}`}
          component={Clip}
          calculateMetadata={calculateClipMetadata}
          durationInFrames={900}
          {...KHUNG}
          defaultProps={{ clipId: kb.id, timing: null }}
        />
      ))}

      {/* Xem thử từng shot riêng lẻ — vòng lặp làm việc khi dựng hình */}
      {TEN_SHOT.map((ten) => (
        <Composition
          key={ten}
          id={`Shot-${ten}`}
          component={ShotPreview}
          durationInFrames={VIDEO.fps * 2}
          {...KHUNG}
          defaultProps={{ ten, hienVungAnToan: false, activeIndex: 0 }}
        />
      ))}

      <Composition
        id="SmokeTest"
        component={SmokeTest}
        durationInFrames={VIDEO.fps * 3}
        {...KHUNG}
      />
    </>
  );
};
