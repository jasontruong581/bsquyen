// Composition chính: ghép shot theo mốc câu, burn phụ đề, gắn audio.
//
// Chỉ đọc HAI file: script.json (kịch bản) và timing.json (mốc thời gian).
// Nó KHÔNG BIẾT audio đến từ edge-tts hay từ giọng bác sĩ — đó là cả điểm của
// kiến trúc này. Đổi giọng = sinh lại timing.json, renderer không sửa dòng nào.
import { Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import type { CalculateMetadataFunction } from "remotion";

import { Nen } from "./components/Nen";
import { Subtitles } from "./Subtitles";
import { layKichBan } from "./lib/kichBan";
import { cauDangDoc, mocShot, msSangFrame, soFrameCuaClip, type Timing } from "./lib/timing";
import { layShot } from "./shots";
import { VIDEO } from "./theme";
import "./fonts";

export type ClipProps = {
  clipId: string;
  timing: Timing | null;
};

// Chỉ timing.json cần fetch — nó sinh ra lúc chạy. Kịch bản import tĩnh.
// Chạy cả trong Studio (trình duyệt) và khi render (Node): Remotion phục vụ public/
// qua http trong lúc render nên fetch + staticFile hoạt động ở cả hai.
export const calculateClipMetadata: CalculateMetadataFunction<ClipProps> = async ({ props }) => {
  const duongDan = `audio/${props.clipId}/timing.json`;
  const res = await fetch(staticFile(duongDan));
  if (!res.ok) {
    throw new Error(
      `Không đọc được ${duongDan} (HTTP ${res.status}) — chưa sinh giọng. Chạy: npm run audio`
    );
  }
  const timing: Timing = await res.json();

  return {
    durationInFrames: soFrameCuaClip(timing),
    fps: VIDEO.fps,
    width: VIDEO.width,
    height: VIDEO.height,
    props: { ...props, timing },
  };
};

/** Bọc shot để tính "đang đọc câu thứ mấy" từ frame hiện tại của Sequence. */
const ShotHost: React.FC<{
  component: string;
  data: Record<string, unknown>;
  shotStartMs: number;
  sentences: Timing["sentences"];
}> = ({ component, data, shotStartMs, sentences }) => {
  const Shot = layShot(component);
  const ms = shotStartMs + (useCurrentFrame() / VIDEO.fps) * 1000;
  return <Shot data={data} ctx={{ sentences, activeIndex: cauDangDoc(sentences, ms) }} />;
};

export const Clip: React.FC<ClipProps> = ({ clipId, timing }) => {
  if (!timing) {
    throw new Error(`Clip "${clipId}" thiếu timing — calculateMetadata phải nạp nó trước.`);
  }
  const script = layKichBan(clipId);

  const tongFrame = soFrameCuaClip(timing);
  const cuoi = script.shots.length - 1;

  // Shot đầu dùng `from` ÂM để đồng hồ animation đã chạy xong khi timeline ở frame 0.
  //
  // Chỉ kéo Sequence về frame 0 là chưa đủ: animation hiện-dần cho opacity 0 tại
  // t=0, nên frame 0 vẫn là nền trơn. Mà frame 0 là frame các nền tảng hay lấy làm
  // ảnh bìa — để trống là mất lượt hiển thị đầu tiên. `from={-PRE_ROLL}` cho shot
  // đầu hiện đủ ngay từ frame 0, và cũng đúng nhịp cho một câu hook.
  const PRE_ROLL = 24;
  const PRE_ROLL_MS = (PRE_ROLL / VIDEO.fps) * 1000;

  return (
    <Nen>
      {script.shots.map((shot, i) => {
        const moc = mocShot(timing, shot.from, shot.to);

        const dauTien = i === 0;
        const tuFrame = dauTien ? -PRE_ROLL : msSangFrame(moc.startMs);

        // Kéo shot CUỐI tới hết clip: có 1.2s đuôi sau câu cuối (DUOI_CLIP_MS) để nút
        // Zalo còn trên màn hình. Không kéo thì đuôi đó là nền trơn.
        const denFrame = i === cuoi ? tongFrame : msSangFrame(moc.endMs);

        return (
          <Sequence
            key={`${shot.from}-${shot.to}`}
            from={tuFrame}
            durationInFrames={denFrame - tuFrame}
            name={shot.component}
          >
            <ShotHost
              component={shot.component}
              data={shot.props}
              // Bù lại PRE_ROLL để "đang đọc câu nào" vẫn tính theo mốc thật của audio
              shotStartMs={dauTien ? -PRE_ROLL_MS : moc.startMs}
              sentences={moc.sentences}
            />
          </Sequence>
        );
      })}

      <Subtitles timing={timing} />
      <Audio src={staticFile(`audio/${clipId}/${timing.audioFile}`)} />
    </Nen>
  );
};
