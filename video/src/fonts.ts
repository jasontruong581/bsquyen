// Nạp Be Vietnam Pro từ file trong public/fonts/.
//
// Dùng file local thay vì @remotion/google-fonts vì repo đã có sẵn bộ TTF này
// (dùng chung với script sinh ảnh OG của bài viết), và render offline được.
//
// delayRender/continueRender là bắt buộc: không chặn thì Remotion render các
// frame đầu bằng font dự phòng, chữ tiếng Việt sẽ nhảy font ở đầu clip.
import { loadFont } from "@remotion/fonts";
import { continueRender, delayRender, staticFile } from "remotion";

const FAMILY = "Be Vietnam Pro";

const WEIGHTS = [
  { weight: "400", file: "BeVietnamPro-Regular.ttf" },
  { weight: "500", file: "BeVietnamPro-Medium.ttf" },
  { weight: "700", file: "BeVietnamPro-Bold.ttf" },
  { weight: "800", file: "BeVietnamPro-ExtraBold.ttf" },
];

const handle = delayRender("Đang nạp font Be Vietnam Pro");

Promise.all(
  WEIGHTS.map(({ weight, file }) =>
    loadFont({
      family: FAMILY,
      url: staticFile(`fonts/${file}`),
      weight,
    })
  )
)
  .then(() => continueRender(handle))
  .catch((err) => {
    // Fail loud: chữ ra ô vuông tofu mà render vẫn "thành công" là lỗi tệ nhất
    // vì nó lọt qua mọi bước kiểm tra tự động.
    throw new Error(`Không nạp được font ${FAMILY}: ${err.message}`);
  });
