/* Mười một sân khấu của V017, xếp thành một dải ngang (mỗi sân khấu rộng 1200); sân khấu k có tâm ở x = k * 1200, tâm màn hình tương ứng (540, 800).
   Vật chính nằm trong x ±330, y ±300 quanh tâm, để lọt vùng an toàn Reels (y 500–1100 trên màn hình khi chưa zoom). */
import type {ReactNode} from 'react';
import {spring} from 'remotion';
import {FONT, NAVY} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {STAGE_W, T, clamp01, ramp, type Cam} from './Motion';
import {
  Bookmark, Bubbles, Burner, Butter, Chip, Cloth, Cylinder, Flame, Gauze, Hand, HosePath, Ice, Jar, No, Needle, Phone, RED, ShareIcon, SprayBottle, SwitchPlate, Tap, TimerRing, Tick, Tube, WatchJewel, Wind, Window, Wisps, RingJewel, Runoff, YELLOW,
} from './Props';
import {E} from './timeline';

const pop = (frame: number, at: number, damping = 11) => (frame / FPS < at - 0.02 ? 0 : spring({frame: frame - Math.round(at * FPS), fps: FPS, config: {damping, stiffness: 170}}));

const At = ({x, y, p, s = 1, children}: {x: number; y: number; p: number; s?: number; children: ReactNode}) =>
  p <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.6)}>
      {children}
    </g>
  );

type P = {t: number; frame: number};

/* s1: bình gas, khói gas nhạt bốc lên */
const Stage0 = ({t}: P) => (
  <g transform="translate(0 22)">
    <circle r={380} fill="url(#g17-halo)" opacity={0.7 + 0.15 * Math.sin(t * 1.4)} />
    <g transform={`scale(1.45) rotate(${1.2 * Math.sin(t * 1.1)})`}>
      <Cylinder t={t} />
      <Wisps t={t} amount={0.95} x={0} y={-210} />
    </g>
  </g>
);

/* s2: không bật tắt điện, không bật lửa, không dùng điện thoại */
const Stage1 = ({t, frame}: P) => (
  <g>
    <g transform="translate(0 170) scale(0.6)">
      <Cylinder t={t} />
      <Wisps t={t} amount={0.8} x={0} y={-210} />
    </g>
    {[
      {x: -215, at: T.noSwitch, icon: <g transform="scale(0.8)"><SwitchPlate /></g>, chip: 'công tắc'},
      {x: 0, at: T.noFlame, icon: <g transform="scale(0.95)"><Flame t={t} /></g>, chip: 'bật lửa'},
      {x: 215, at: T.noPhone, icon: <g transform="scale(0.78)"><Phone /></g>, chip: 'điện thoại'},
    ].map((b, i) => (
      <At key={i} x={b.x} y={-175} p={pop(frame, b.at)}>
        <No r={80}>{b.icon}</No>
        <g transform="translate(0 124)">
          <Chip text={b.chip} size={26} />
        </g>
      </At>
    ))}
  </g>
);

/* s3: khoá van, mở cửa cho thoáng */
const Stage2 = ({t, frame}: P) => {
  const valve = ramp(t, T.valve, 1.0);
  const open = ramp(t, T.window, 1.1);
  return (
    <g>
      <g transform="translate(-210 40) scale(0.95)">
        <Cylinder t={t} valve={valve} />
        <Wisps t={t} amount={1 - 0.88 * valve} x={0} y={-216} />
      </g>
      {valve > 0.95 && (
        <At x={-120} y={-200} p={pop(frame, T.valve + 1.0)}>
          <Tick r={30} />
        </At>
      )}
      <g transform="translate(195 -10) scale(0.95)">
        <Window open={open} />
      </g>
      <g transform="translate(205 -10)">
        <Wind t={t} amount={open} />
      </g>
      <At x={-210} y={305} p={pop(frame, T.valve + 0.1)}>
        <Chip text="khoá van" size={28} />
      </At>
      <At x={195} y={240} p={pop(frame, T.window + 0.1)}>
        <Chip text="mở cửa" size={28} />
      </At>
    </g>
  );
};

/* s4: ra ngoài, ra đến sân hoặc ngõ rồi mới gọi 114, người bị thương thì gọi 115 */
const Stage3 = ({t, frame}: P) => {
  const out = ramp(t, T.out, 1.8);
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  return (
    <g>
      <g transform="translate(-170 -50)">
        <path d="M -130 -80 L 0 -190 L 130 -80 Z" fill="#E4573D" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
        <rect x={-110} y={-80} width={220} height={190} fill="#FFF1DC" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
        <rect x={-30} y={20} width={60} height={90} rx={6} fill="#5A3B2E" stroke={NAVY} strokeWidth={5} />
        <rect x={-92} y={-48} width={46} height={46} rx={6} fill="#BFE3F7" stroke={NAVY} strokeWidth={5} />
        <rect x={46} y={-48} width={46} height={46} rx={6} fill="#BFE3F7" stroke={NAVY} strokeWidth={5} />
      </g>
      <g transform="translate(190 -20)">
        <rect x={-120} y={-70} width={240} height={150} rx={28} fill="#fff" fillOpacity={0.3} stroke={NAVY} strokeWidth={5} strokeDasharray="16 12" />
        <text x={0} y={-84} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={NAVY}>
          sân / ngõ
        </text>
      </g>
      {out > 0.01 && (
        <g>
          <path d="M -140 15 H 80" stroke={NAVY} strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" opacity={0.9} />
          <path d="M 84 -2 L 114 15 L 84 32 Z" fill={NAVY} opacity={out} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={lerp(-140, 150, clamp01(out * 1.35 - i * 0.2))} cy={15 + (i - 1) * 18} r={13} fill={YELLOW} stroke={NAVY} strokeWidth={4} opacity={clamp01(out * 3)} />
          ))}
        </g>
      )}
      <At x={0} y={150} p={pop(frame, T.p114)}>
        <rect x={-280} y={-48} width={560} height={96} rx={48} fill={RED} stroke={NAVY} strokeWidth={6} />
        <text x={0} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#fff">
          114 · CỨU HOẢ
        </text>
      </At>
      <At x={0} y={265} p={pop(frame, T.p115)}>
        <rect x={-280} y={-48} width={560} height={96} rx={48} fill="#fff" stroke={NAVY} strokeWidth={6} />
        <text x={0} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={NAVY}>
          115 · CẤP CỨU
        </text>
      </At>
    </g>
  );
};

/* s5: dội nước mát chảy khoảng 20 phút, không dùng đá */
const Stage4 = ({t, frame}: P) => {
  const on = ramp(t, T.stream, 0.6);
  const timer = ramp(t, T.timer, E(5) - T.timer + 0.2);
  return (
    <g>
      <g transform="translate(-80 82) scale(1.05)">
        <Hand />
        <g transform="translate(30 10)">
          <Tap t={t} on={on} />
        </g>
        <Runoff t={t} on={on} />
      </g>
      <At x={235} y={-30} p={Math.max(0.0, pop(frame, T.timer - 0.3))}>
        <TimerRing p={timer} />
      </At>
      <At x={235} y={170} p={pop(frame, T.ice)}>
        <No r={62}>
          <g transform="scale(0.7)">
            <Ice />
          </g>
        </No>
        <g transform="translate(0 100)">
          <Chip text="không đá" size={24} />
        </g>
      </At>
    </g>
  );
};

/* s6: tháo nhẫn, đồng hồ trước khi sưng; quần áo dính vào da thì đừng gỡ */
const Stage5 = ({t, frame}: P) => {
  const ring = ramp(t, T.ring, 0.9);
  const watch = ramp(t, T.watch, 0.9);
  return (
    <g>
      <g transform="translate(0 40) scale(1.4)">
        <Hand />
        <g transform={`translate(${-150 * ring} ${-90 * ring}) scale(${1 + 0.15 * ring})`}>
          <g transform="translate(0 14)">
            <RingJewel />
          </g>
        </g>
        <g transform={`translate(${180 * watch} ${-60 * watch})`}>
          <WatchJewel />
        </g>
        <At x={22} y={96} p={pop(frame, T.cloth)} s={1}>
          <g transform="rotate(-8)">
            <Cloth w={112} h={80} />
          </g>
        </At>
      </g>
      <At x={-210} y={0} p={pop(frame, T.ring + 0.5)}>
        <Chip text="tháo nhẫn" size={26} />
      </At>
      <At x={215} y={250} p={pop(frame, T.watch + 0.5)}>
        <Chip text="tháo đồng hồ" size={26} />
      </At>
      <At x={232} y={60} p={pop(frame, T.cloth + 0.2)}>
        <Chip text="dính: đừng gỡ" size={26} fill="#FFE3DD" />
      </At>
    </g>
  );
};

/* s7: không bôi gì, không chọc bóng nước, phủ nhẹ bằng gạc sạch hoặc màng bọc */
const Stage6 = ({t, frame}: P) => {
  const cover = ramp(t, T.cover, 0.7);
  const dim = 1 - 0.3 * cover;
  return (
    <g>
      <g opacity={dim}>
        {[
          {x: -215, at: T.tube, icon: <Tube />, chip: 'kem đánh răng'},
          {x: 0, at: T.butter, icon: <Butter />, chip: 'bơ'},
          {x: 215, at: T.jar, icon: <Jar />, chip: 'bất cứ thứ gì'},
        ].map((b, i) => (
          <At key={i} x={b.x} y={-215} p={pop(frame, b.at)}>
            <No r={66}>
              <g transform="scale(0.74)">{b.icon}</g>
            </No>
            <g transform="translate(0 104)">
              <Chip text={b.chip} size={24} />
            </g>
          </At>
        ))}
      </g>
      <g transform="translate(0 106) scale(0.9)">
        <Hand sleeve={false} />
        <At x={24} y={86} p={pop(frame, T.blister - 0.3)}>
          <circle r={22} fill="#fff" fillOpacity={0.5} stroke="#fff" strokeWidth={4} />
          <circle cx={-7} cy={-7} r={6} fill="#fff" />
        </At>
        <Gauze p={cover} />
      </g>
      <At x={225} y={150} p={pop(frame, T.blister)}>
        <No r={56}>
          <g transform="scale(0.7)">
            <Needle />
          </g>
        </No>
        <g transform="translate(0 90)">
          <Chip text="bóng nước" size={24} />
        </g>
      </At>
      <At x={0} y={302} p={pop(frame, T.cover)}>
        <Chip text="gạc sạch / màng bọc, bọc lỏng" size={26} fill="#E6F7EF" />
      </At>
    </g>
  );
};

/* s8, s9: nền phía sau hai thẻ: dấu cộng cấp cứu mờ, nhịp chậm */
const Stage7 = ({t}: P) => (
  <g transform="translate(0 40)" opacity={0.9}>
    <circle r={300 + 10 * Math.sin(t * 1.2)} fill="url(#g17-halo)" />
    <g transform={`scale(${1 + 0.03 * Math.sin(t * 1.2)})`} opacity={0.22}>
      <rect x={-60} y={-190} width={120} height={380} rx={34} fill="#fff" />
      <rect x={-190} y={-60} width={380} height={120} rx={34} fill="#fff" />
    </g>
  </g>
);

/* s10: khoá van bình trước rồi mới tắt bếp; đặt bình đứng, nơi thoáng */
const Stage8 = ({t, frame}: P) => {
  const valve = ramp(t, T.shut, 1.0);
  const flame = 1 - ramp(t, T.burnerOff, 0.5);
  const airy = ramp(t, T.airy, 0.6);
  return (
    <g>
      <g transform="translate(-200 40) scale(0.95)">
        <Cylinder t={t} valve={valve} />
      </g>
      <HosePath d="M -137 -112 C -20 -190 120 -30 205 140" />
      <g transform="translate(215 170)">
        <Burner t={t} flame={flame} />
      </g>
      <At x={-100} y={-215} p={pop(frame, T.shut + 0.4)}>
        <circle r={28} fill={YELLOW} stroke={NAVY} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={NAVY}>
          1
        </text>
      </At>
      <At x={215} y={95} p={pop(frame, T.burnerOff)}>
        <circle r={28} fill={YELLOW} stroke={NAVY} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={NAVY}>
          2
        </text>
      </At>
      <At x={-200} y={296} p={pop(frame, T.upright)}>
        <Chip text="đặt bình đứng" size={26} />
      </At>
      <g opacity={airy} transform="translate(215 -230) scale(0.6)">
        <Wind t={t} amount={1} />
      </g>
      <At x={215} y={-150} p={pop(frame, T.airy + 0.1)}>
        <Chip text="nơi thoáng" size={26} />
      </At>
    </g>
  );
};

/* s11: kiểm tra dây (nứt, phồng thì thay); thử rò bằng nước xà phòng, không dùng lửa */
const Stage9 = ({t, frame}: P) => {
  const spray = ramp(t, T.spray, 0.5);
  const bubbles = ramp(t, T.bubbles, 1.0);
  const swap = 1 - ramp(t, T.spray - 0.15, 0.3);
  const pulse = 1 + 0.08 * Math.sin(t * 5);
  return (
    <g>
      <g transform="translate(-210 40) scale(0.85)">
        <Cylinder t={t} />
      </g>
      <HosePath d="M -154 -96 C -100 40 60 270 190 235" bulge={{x: -10, y: 134}} />
      <g transform="translate(262 230) scale(0.55)">
        <Burner t={t} flame={0} />
      </g>
      <g transform={`translate(-10 134) scale(${pulse})`} opacity={swap * ramp(t, T.hose, 0.4)}>
        <circle r={48} fill="none" stroke={YELLOW} strokeWidth={6} strokeDasharray="10 10" />
      </g>
      <g opacity={swap}>
        <At x={115} y={296} p={pop(frame, T.replace)}>
          <Chip text="nứt, phồng thì thay" size={26} />
        </At>
      </g>
      <At x={60} y={-215} p={pop(frame, T.spray)}>
        <SprayBottle />
      </At>
      {spray > 0.02 && (
        <g opacity={spray}>
          <path d="M -4 -262 L -140 -112" stroke="#8CD0FF" strokeWidth={8} strokeLinecap="round" strokeDasharray="4 16" strokeDashoffset={-((t * 120) % 20)} />
        </g>
      )}
      <Bubbles t={t} amount={bubbles} x={-146} y={-96} />
      <At x={95} y={-112} p={pop(frame, T.spray + 0.2)}>
        <Chip text="nước xà phòng" size={24} />
      </At>
      <At x={-210} y={300} p={pop(frame, T.bubbles + 0.5)}>
        <Chip text="thấy bọt = có rò" size={24} fill="#FFE3DD" />
      </At>
      <At x={262} y={-40} p={pop(frame, T.noFlame2)}>
        <No r={62}>
          <g transform="scale(0.78)">
            <Flame t={t} />
          </g>
        </No>
        <g transform="translate(0 98)">
          <Chip text="không dùng lửa" size={24} />
        </g>
      </At>
    </g>
  );
};

/* s12: lưu lại, gửi người nhà, thông tin tham khảo */
const Stage10 = ({t, frame}: P) => (
  <g>
    {[
      {x: -170, at: T.save, icon: <Bookmark />, chip: 'lưu lại'},
      {x: 170, at: T.share, icon: <ShareIcon />, chip: 'gửi người nhà'},
    ].map((b, i) => (
      <At key={i} x={b.x} y={-40 + 6 * Math.sin(t * 1.6 + i)} p={pop(frame, b.at)}>
        <circle r={112} fill="#fff" stroke={NAVY} strokeWidth={6} />
        <g transform="scale(1.35)">{b.icon}</g>
        <g transform="translate(0 164)">
          <Chip text={b.chip} size={30} />
        </g>
      </At>
    ))}
    <At x={0} y={250} p={pop(frame, T.note)}>
      <rect x={-350} y={-62} width={700} height={124} rx={30} fill="#fff" stroke={NAVY} strokeWidth={5} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={NAVY}>
        Thông tin tham khảo,
      </text>
      <text x={0} y={38} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={NAVY}>
        không thay thế tư vấn của bác sĩ
      </text>
    </At>
  </g>
);

const STAGES = [Stage0, Stage1, Stage2, Stage3, Stage4, Stage5, Stage6, Stage7, Stage8, Stage9, Stage10];

export const Stages = ({t, frame, cam}: {t: number; frame: number; cam: Cam}) => (
  <g>
    {STAGES.map((St, k) =>
      Math.abs(k * STAGE_W - cam.x) < 1300 ? (
        <g key={k} transform={`translate(${k * STAGE_W} 0)`}>
          <St t={t} frame={frame} />
        </g>
      ) : null,
    )}
  </g>
);
