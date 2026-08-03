import { Composition } from "remotion";

import { ShotPreview } from "./ShotPreview";
import { SmokeTest } from "./SmokeTest";
import { TEN_SHOT } from "./shots";
import { VIDEO } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SmokeTest"
        component={SmokeTest}
        durationInFrames={VIDEO.fps * 3}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />

      {/* Một composition cho mỗi shot, để render still riêng lẻ khi dựng hình */}
      {TEN_SHOT.map((ten) => (
        <Composition
          key={ten}
          id={`Shot-${ten}`}
          component={ShotPreview}
          durationInFrames={VIDEO.fps * 2}
          fps={VIDEO.fps}
          width={VIDEO.width}
          height={VIDEO.height}
          defaultProps={{ ten, hienVungAnToan: false, activeIndex: 0 }}
        />
      ))}
    </>
  );
};
