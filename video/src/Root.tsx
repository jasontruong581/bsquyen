import type {ComponentType} from 'react';
import {Composition} from 'remotion';
import {FPS} from './timeline';
import {KHUNG, kichThuoc} from './khung-hinh.mjs';
import * as hpVaDaDay from '../V001 - 2026-11-25 - hp-va-da-day/canh';
import * as nuotNghen from '../V002 - 2026-11-26 - nuot-nghen/canh';
import * as thuocLa from '../V003 - 2026-11-26 - thuoc-la/canh';
import * as ganThamLang from '../V004 - 2026-11-26 - gan-tham-lang/canh';
import * as vacXinPhongUngThu from '../V006 - 2026-11-26 - vac-xin-phong-ung-thu/canh';
import * as polypDaiTrang from '../V007 - 2026-11-26 - polyp-dai-trang/canh';
import * as morphinNghien from '../V008 - 2026-11-26 - morphin-nghien/canh';
import * as tuKhamVu from '../V009 - 2026-11-26 - tu-kham-vu/canh';
import * as chamSocGiamNhe from '../V010 - 2026-11-27 - cham-soc-giam-nhe/canh';
import * as phoi3d from '../V005 - 2026-11-26 - phoi-tam-soat/canh-3d';
import * as phoi2d from '../V005 - 2026-11-26 - phoi-tam-soat/canh-2d';
import * as lapGan from '../V011 - 2026-11-27 - lap-gan/canh-3d';
import * as lapTieuHoa from '../V012 - 2026-11-27 - lap-tieu-hoa/canh-3d';
import * as lapTuCung from '../V013 - 2026-11-27 - lap-tu-cung/canh-3d';
import * as lapChiecRang from '../V014 - 2026-11-27 - lap-chiec-rang/canh-3d';
import * as lapBoNao from '../V015 - 2026-11-27 - lap-bo-nao/canh-3d';
import * as lapTraiTim from '../V016 - 2026-12-04 - lap-trai-tim/canh-3d';
import * as benhTieuDuong from '../V022 - 2026-12-11 - benh-tieu-duong/canh';
import {BanDayDu as ViemGanBDayDu, idFullFb as idViemGanBFb, idFullYt as idViemGanBYt, KHUNG_FULL as khungViemGanB} from '../V023 - 2026-12-11 - viem-gan-b/canh-v2';
import {BanDayDu as HpDayDu, idFullFb as idHpFb, idFullYt as idHpYt, KHUNG_FULL as khungHp} from '../V025 - 2026-12-17 - hp-va-ung-thu-da-day/canh-v2';
import {BanDayDu as DttDayDu, idFullFb as idDttFb, idFullYt as idDttYt, KHUNG_FULL as khungDtt} from '../V026 - 2026-12-17 - ung-thu-dai-truc-trang/canh-v2';
import {BanDayDu as GnDayDu, idFullFb as idGnFb, idFullYt as idGnYt, KHUNG_FULL as khungGn} from '../V027 - 2026-12-18 - cham-soc-giam-nhe-va-kiem-soat-dau/canh-v2';
import {BanDayDu as VuDayDu, idFullFb as idVuFb, idFullYt as idVuYt, KHUNG_FULL as khungVu} from '../V028 - 2026-12-18 - ung-thu-vu/canh-v2';
import {BanDayDu as ThaDayDu, idFullFb as idThaFb, idFullYt as idThaYt, KHUNG_FULL as khungTha} from '../V037 - 2026-12-23 - tang-huyet-ap/canh-v2';

/* Mỗi video là một Composition, id = slug (trùng "slug" trong post.json của thư mục video/V<số> - <ngày> - <slug>/).
   Thêm video mới: import phần canh/ của nó và thêm vào danh sách.
   Mặc định mọi video là khổ dọc 1080x1920. Video dài khổ ngang thêm `...KHUNG.ngang` (1920x1080) vào mục của nó và "khung": "ngang" vào post.json. */
const videos: {id: string; component: ComponentType;durationInFrames: number; width?: number; height?: number}[] = [
  {id: hpVaDaDay.id, component: hpVaDaDay.HpVideo, durationInFrames: hpVaDaDay.durationInFrames},
  {id: nuotNghen.id, component: nuotNghen.NuotNghenVideo, durationInFrames: nuotNghen.durationInFrames},
  {id: thuocLa.id, component: thuocLa.ThuocLaVideo, durationInFrames: thuocLa.durationInFrames},
  {id: ganThamLang.id, component: ganThamLang.GanVideo, durationInFrames: ganThamLang.durationInFrames},
  {id: vacXinPhongUngThu.id, component: vacXinPhongUngThu.VacXinVideo, durationInFrames: vacXinPhongUngThu.durationInFrames},
  {id: polypDaiTrang.id, component: polypDaiTrang.PolypVideo, durationInFrames: polypDaiTrang.durationInFrames},
  {id: morphinNghien.id, component: morphinNghien.MorphinVideo, durationInFrames: morphinNghien.durationInFrames},
  {id: tuKhamVu.id, component: tuKhamVu.KhamVuVideo, durationInFrames: tuKhamVu.durationInFrames},
  {id: chamSocGiamNhe.id, component: chamSocGiamNhe.ChamSocGiamNheVideo, durationInFrames: chamSocGiamNhe.durationInFrames},
  // V005 có hai bản cùng kịch bản (post.json slug "phoi-tam-soat"): id composition = phoi-3d / phoi-2d
  {id: phoi3d.id, component: phoi3d.Phoi3dVideo, durationInFrames: phoi3d.durationInFrames},
  {id: phoi2d.id, component: phoi2d.Phoi2dVideo, durationInFrames: phoi2d.durationInFrames},
  // V011: video 3D dài "lắp ráp cơ thể" (lá gan), một composition id = slug
  {id: lapGan.id, component: lapGan.GanLapVideo, durationInFrames: lapGan.durationInFrames},
  // V012: video 3D dài "lắp ráp cơ thể" (hệ tiêu hóa), viên thức ăn đi từ miệng xuống hậu môn
  {id: lapTieuHoa.id, component: lapTieuHoa.TieuHoaVideo, durationInFrames: lapTieuHoa.durationInFrames},
  // V013: video 3D dài "lắp ráp cơ thể" (tử cung và buồng trứng), quả trứng nhân vật đi từ nang qua vòi trứng vào khoang tử cung
  {id: lapTuCung.id, component: lapTuCung.TuCungVideo, durationInFrames: lapTuCung.durationInFrames},
  // V014: video 3D dài "lắp ráp cơ thể" (chiếc răng hàm, vì sao sâu răng), viên đường nhân vật dẫn truyện
  {id: lapChiecRang.id, component: lapChiecRang.LapChiecRangVideo, durationInFrames: lapChiecRang.durationInFrames},
  // V015: video 3D dài "lắp ráp cơ thể" (bộ não, vì sao ngủ không phải là lãng phí), tế bào thần kinh Nô-nô dẫn truyện
  {id: lapBoNao.id, component: lapBoNao.LapBoNaoVideo, durationInFrames: lapBoNao.durationInFrames},
  // V016: video 3D dài "lắp ráp cơ thể" (trái tim, vì sao có 4 ngăn và 4 van), hồng cầu Hồng-hồng dẫn truyện
  {id: lapTraiTim.id, component: lapTraiTim.LapTraiTimVideo, durationInFrames: lapTraiTim.durationInFrames},
  // V022: video dài khổ ngang 16:9 "Bệnh tiểu đường" (bản thử một chương), 2D, giọng Ngọc Linh, phụ đề đốt vào hình
  {id: benhTieuDuong.id, component: benhTieuDuong.BenhTieuDuongVideo, durationInFrames: benhTieuDuong.durationInFrames, ...KHUNG.ngang},
];

/* V023: video dài khổ ngang 16:9 "Viêm gan B" (bản đầy đủ 8:01), hai bản cùng một cảnh: -fb có phụ đề đốt, -yt không phụ đề (dùng .srt).
   Hình do bốn khe chương vẽ (V023.../canh-v2/ch-a…ch-d); mỗi khe còn là chỗ giữ cho tới khi dựng xong. Entry riêng chạy được không cần timeline video khác: canh-v2/entry-full.tsx. */
const ViemGanBFb = () => <ViemGanBDayDu hienPhuDe />;
const ViemGanBYt = () => <ViemGanBDayDu hienPhuDe={false} />;
/* V025: video dài khổ ngang 16:9 "HP và ung thư dạ dày", hai bản cùng một cảnh (-fb phụ đề đốt, -yt dùng .srt). Hình do bốn khe chương vẽ (V025.../canh-v2/ch-a…ch-d). Entry riêng: canh-v2/entry-full.tsx. */
const HpFb = () => <HpDayDu hienPhuDe />;
const HpYt = () => <HpDayDu hienPhuDe={false} />;
/* V026: video dài khổ ngang 16:9 "Ung thư đại trực tràng", cùng khuôn với V025 (bốn khe chương, entry riêng canh-v2/entry-full.tsx). */
const DttFb = () => <DttDayDu hienPhuDe />;
const DttYt = () => <DttDayDu hienPhuDe={false} />;
/* V027: video dài khổ ngang 16:9 "Chăm sóc giảm nhẹ và kiểm soát đau", cùng khuôn với V025, V026 (bốn khe chương, entry riêng canh-v2/entry-full.tsx). */
const GnFb = () => <GnDayDu hienPhuDe />;
const GnYt = () => <GnDayDu hienPhuDe={false} />;
/* V028: video dài khổ ngang 16:9 "Ung thư vú", cùng khuôn với V025–V027 (bốn khe chương, entry riêng canh-v2/entry-full.tsx). */
const VuFb = () => <VuDayDu hienPhuDe />;
const VuYt = () => <VuDayDu hienPhuDe={false} />;
/* V037: video dài khổ ngang 16:9 "Tăng huyết áp, kẻ giết người thầm lặng", cùng khuôn bốn khe (entry riêng canh-v2/entry-full.tsx); mỗi chương là một thế giới SVG có máy quay. */
const ThaFb = () => <ThaDayDu hienPhuDe />;
const ThaYt = () => <ThaDayDu hienPhuDe={false} />;

export const Root = () => (
  <>
    {videos.map((v) => (
      <Composition key={v.id} id={v.id} component={v.component} durationInFrames={v.durationInFrames} fps={FPS} {...kichThuoc(v)} />
    ))}
    <Composition id={idViemGanBFb} component={ViemGanBFb} durationInFrames={khungViemGanB} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idViemGanBYt} component={ViemGanBYt} durationInFrames={khungViemGanB} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idHpFb} component={HpFb} durationInFrames={khungHp} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idHpYt} component={HpYt} durationInFrames={khungHp} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idDttFb} component={DttFb} durationInFrames={khungDtt} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idDttYt} component={DttYt} durationInFrames={khungDtt} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idGnFb} component={GnFb} durationInFrames={khungGn} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idGnYt} component={GnYt} durationInFrames={khungGn} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idVuFb} component={VuFb} durationInFrames={khungVu} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idVuYt} component={VuYt} durationInFrames={khungVu} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idThaFb} component={ThaFb} durationInFrames={khungTha} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idThaYt} component={ThaYt} durationInFrames={khungTha} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
  </>
);
