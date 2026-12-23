/* Vật vẽ của khe D, phần Chương 6 "Xử lý và phòng ngừa": nền công viên (không nhà, không phố), nền bếp, cân sức khoẻ, đĩa kiểu Địa Trung Hải,
   thực phẩm chế biến sẵn, ly nước ngọt, lịch tuần, giày, kệ thuốc, lọ thảo dược, ly bia, bàn ăn gia đình, biểu tượng thẻ. Không 3D, không ngẫu nhiên thật.
   Gốc cục bộ ghi ở từng vật; đặt bằng <g transform="translate(x y) scale(s)">. */
import {clamp01} from '../../src/dai/the-gioi';
import {Bong, Bui, ngau} from './ve-giau';
import {CAM, DO, NAVY, XANH_LA, nay} from './ve-chung';

/* ---------- nền ---------- */
/** Công viên phủ cả khung: trời, mây trôi, đồi xa, hàng cây, bãi cỏ, lối đi quanh co, cây lớn hai bên, ghế đá, hoa. Không nhà. */
export const NenCongVien = ({t = 0}: {t?: number}) => (
  <g>
    <rect x={0} y={0} width={1920} height={560} fill="url(#vg-troi-ngay)" />
    <circle cx={1560} cy={190} r={150} fill="url(#vg-hao-quang)" />
    <circle cx={1560} cy={190} r={44} fill="#fff4c4" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} fill="#fff" opacity={0.88} transform={`translate(${((200 + i * 520 + t * 10) % 2400) - 240} ${150 + 70 * (i % 3)})`}>
        <ellipse rx={96} ry={26} />
        <ellipse cx={-32} cy={-20} rx={48} ry={28} />
        <ellipse cx={34} cy={-14} rx={40} ry={22} />
      </g>
    ))}
    <path d="M 0 500 C 220 400 420 420 640 470 C 860 410 1100 400 1300 460 C 1500 410 1720 420 1920 480 V 600 H 0 Z" fill="#b5d5a3" />
    <path d="M 0 540 C 260 470 520 480 760 530 C 1040 470 1380 480 1920 540 V 620 H 0 Z" fill="#9cc98a" />
    {Array.from({length: 16}, (_, i) => (
      <g key={i} transform={`translate(${60 + i * 122 + 30 * ngau(i)} ${548 + 14 * ngau(i + 3)})`}>
        <rect x={-5} y={-12} width={10} height={36} fill="#8a6a4a" />
        <circle cx={0} cy={-30} r={34 + 10 * ngau(i + 6)} fill={['#6fae62', '#7fb86f', '#5f9f58'][i % 3]} />
        <circle cx={-18} cy={-14} r={22} fill="#6aa35f" opacity={0.9} />
      </g>
    ))}
    <rect x={0} y={590} width={1920} height={490} fill="#8dc079" />
    <rect x={0} y={590} width={1920} height={490} fill="url(#vg-toi)" opacity={0.5} />
    {/* sọc cỏ */}
    {Array.from({length: 9}, (_, i) => (
      <path key={i} d={`M 0 ${620 + i * 54} Q 960 ${600 + i * 54 + 14 * Math.sin(i)} 1920 ${620 + i * 54}`} stroke="#7cb26a" strokeWidth={18} fill="none" opacity={0.35} />
    ))}
    {/* lối đi */}
    <path d="M 760 590 C 800 650 700 720 560 800 C 440 870 380 960 320 1080 L 1360 1080 C 1230 960 1160 870 1100 800 C 1020 730 1000 660 1020 590 Z" fill="#e8d6b4" />
    <path d="M 760 590 C 800 650 700 720 560 800 C 440 870 380 960 320 1080" stroke="#cfb88c" strokeWidth={6} fill="none" />
    <path d="M 1020 590 C 1000 660 1020 730 1100 800 C 1160 870 1230 960 1360 1080" stroke="#cfb88c" strokeWidth={6} fill="none" />
    {/* hoa */}
    {Array.from({length: 24}, (_, i) => {
      const x = 40 + 1840 * ngau(i + 40);
      const y = 640 + 400 * ngau(i + 90);
      if (x > 330 && x < 1380 && y > 640) return null;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={7 * Math.cos((a * Math.PI) / 180)} cy={7 * Math.sin((a * Math.PI) / 180)} r={5} fill={['#fff', '#f6c24a', '#f08a7a'][i % 3]} />
          ))}
          <circle r={3.5} fill="#e8a53a" />
        </g>
      );
    })}
    {/* ghế đá bên phải */}
    <g transform="translate(1640 810)">
      <Bong x={0} y={50} rx={150} ry={14} />
      <rect x={-130} y={-50} width={260} height={14} rx={5} fill="#b9834f" />
      <rect x={-130} y={-80} width={260} height={14} rx={5} fill="#b9834f" />
      <rect x={-130} y={-10} width={260} height={18} rx={5} fill="#c99560" />
      <rect x={-112} y={8} width={12} height={46} fill="#6b5440" />
      <rect x={100} y={8} width={12} height={46} fill="#6b5440" />
    </g>
    {/* cây lớn hai bên */}
    {[130, 1800].map((x, j) => (
      <g key={x} transform={`translate(${x} 900)`}>
        <Bong x={0} y={6} rx={130} ry={18} />
        <path d="M -26 0 L -18 -300 L 18 -300 L 26 0 Z" fill="#8a6a4a" />
        <path d="M 8 -300 L 18 -300 L 26 0 L 10 0 Z" fill="#000" opacity={0.12} />
        <g transform={`translate(0 ${-330 + 4 * Math.sin(t * 0.7 + j)})`}>
          <circle cx={0} cy={-80} r={150} fill="#6fae62" />
          <circle cx={-110} cy={-20} r={100} fill="#5f9f58" />
          <circle cx={110} cy={-30} r={110} fill="#7fb86f" />
          <circle cx={-30} cy={-130} r={60} fill="#8cc87a" opacity={0.7} />
        </g>
      </g>
    ))}
    <Bui t={t} so={14} x0={0} x1={1920} y0={300} y1={1000} mau="#fff6dc" r={4} op={0.55} seed={61} toc={8} />
  </g>
);

/** Bếp phủ cả khung: tường kem, ốp gạch men, tủ trên, máy hút mùi, bàn bếp, tủ dưới, sàn gạch. Mặt bàn bếp ở y = 700, sàn từ y = 800. */
export const NenBep = ({t = 0}: {t?: number}) => (
  <g>
    <rect x={0} y={0} width={1920} height={800} fill="#f7e9d0" />
    <rect x={0} y={0} width={1920} height={800} fill="url(#vg-toi)" opacity={0.5} />
    {/* ốp gạch */}
    <rect x={0} y={300} width={1920} height={400} fill="#fff9ee" />
    {Array.from({length: 33}, (_, i) => (
      <line key={`v${i}`} x1={i * 60} y1={300} x2={i * 60} y2={700} stroke="#e3d6bc" strokeWidth={3} />
    ))}
    {Array.from({length: 7}, (_, i) => (
      <line key={`h${i}`} x1={0} y1={300 + i * 60} x2={1920} y2={300 + i * 60} stroke="#e3d6bc" strokeWidth={3} />
    ))}
    {/* tủ trên */}
    {[70, 1340].map((x) => (
      <g key={x}>
        <rect x={x} y={90} width={510} height={190} rx={10} fill="#d6a26b" stroke="#b9834f" strokeWidth={4} />
        {[0, 1, 2].map((c) => (
          <g key={c}>
            <rect x={x + 10 + c * 164} y={100} width={154} height={170} rx={6} fill="#dcae78" stroke="#b9834f" strokeWidth={3} />
            <rect x={x + 100 + c * 164} y={196} width={8} height={36} rx={4} fill="#8a5a2e" />
          </g>
        ))}
      </g>
    ))}
    {/* máy hút mùi */}
    <path d="M 770 180 L 1150 180 L 1090 300 L 830 300 Z" fill="#cfd8de" stroke="#9aa7b5" strokeWidth={4} />
    <rect x={880} y={80} width={160} height={110} fill="#b9c4cc" />
    {/* kệ treo muỗng */}
    <rect x={640} y={330} width={640} height={8} rx={4} fill="#8a6a4a" />
    {[690, 760, 830, 1090, 1170, 1230].map((x, i) => (
      <g key={x}>
        <path d={`M ${x} 338 V ${380 + 10 * (i % 3)}`} stroke="#6b5440" strokeWidth={4} />
        <ellipse cx={x} cy={400 + 10 * (i % 3)} rx={i % 2 ? 14 : 18} ry={i % 2 ? 20 : 14} fill={i % 2 ? '#c8ccd4' : '#b9834f'} />
      </g>
    ))}
    {/* bàn bếp */}
    <rect x={0} y={700} width={1920} height={30} fill="#efe3cb" />
    <rect x={0} y={700} width={1920} height={8} fill="#fff" opacity={0.5} />
    <rect x={0} y={730} width={1920} height={72} fill="#d6a26b" />
    {Array.from({length: 12}, (_, i) => (
      <g key={i}>
        <rect x={10 + i * 160} y={738} width={142} height={56} rx={6} fill="#dcae78" stroke="#b9834f" strokeWidth={3} />
        <rect x={72 + i * 160} y={748} width={18} height={6} rx={3} fill="#8a5a2e" />
      </g>
    ))}
    {/* bếp + nồi có hơi nước */}
    <g transform="translate(960 700)">
      <rect x={-130} y={-12} width={260} height={14} rx={5} fill="#3a3f48" />
      <rect x={-78} y={-86} width={156} height={74} rx={10} fill="#b9c4cc" stroke="#8795a4" strokeWidth={4} />
      <rect x={-96} y={-98} width={192} height={16} rx={8} fill="#9aa7b5" />
      <rect x={-18} y={-116} width={36} height={14} rx={6} fill="#6b5440" />
      {[0, 1, 2].map((i) => {
        const p = (((t * 0.5 + i / 3) % 1) + 1) % 1;
        return <path key={i} d={`M ${-24 + i * 24} ${-110 - 90 * p} q 14 -20 0 -36 q -14 -16 0 -34`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7 * (1 - p)} />;
      })}
    </g>
    {/* sàn gạch */}
    <rect x={0} y={800} width={1920} height={280} fill="#e8d3ae" />
    {Array.from({length: 17}, (_, i) => {
      const x0 = -200 + i * 145;
      return <line key={i} x1={x0} y1={800} x2={960 + (x0 - 960) * 1.9} y2={1080} stroke="#cdb487" strokeWidth={3} opacity={0.7} />;
    })}
    {[0.25, 0.55, 0.85].map((u, i) => (
      <line key={i} x1={0} y1={800 + 280 * u} x2={1920} y2={800 + 280 * u} stroke="#cdb487" strokeWidth={3} opacity={0.6} />
    ))}
    <rect x={0} y={796} width={1920} height={10} fill="#b88d5d" />
  </g>
);

/* ---------- đồ ăn uống ---------- */
/** Đĩa kiểu Địa Trung Hải nhìn nghiêng chéo (elip): rau xanh, cà chua, cá, hạt, ô liu; bán kính ngang ~ 170. Gốc ở tâm đĩa. */
export const DiaTrungHai = ({t = 0, p = 1}: {t?: number; p?: number}) => (
  <g>
    <ellipse cx={0} cy={24} rx={190} ry={36} fill="url(#vg-bong)" />
    <ellipse cx={0} cy={0} rx={178} ry={58} fill="#fff" stroke="#e7d6b8" strokeWidth={5} />
    <ellipse cx={0} cy={-2} rx={140} ry={42} fill="#f8f2e6" />
    {/* rau xanh */}
    <g opacity={clamp01(p * 3)}>
      {[-110, -90, -68, -46].map((x, i) => (
        <ellipse key={i} cx={x} cy={-12 + 6 * (i % 2)} rx={26} ry={16} fill={['#5fa457', '#7fc06f', '#4f9a4f', '#8fcf7f'][i]} transform={`rotate(${-30 + i * 24} ${x} ${-12})`} />
      ))}
    </g>
    {/* cà chua */}
    <g opacity={clamp01(p * 3 - 0.5)}>
      {[-20, 8].map((x, i) => (
        <g key={i} transform={`translate(${x} ${-16 + 8 * i})`}>
          <circle r={19} fill="#e0523f" />
          <path d="M -10 -4 Q 0 6 10 -4" stroke="#f9b8ac" strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={-6} cy={-8} r={4} fill="#fff" opacity={0.5} />
        </g>
      ))}
    </g>
    {/* cá */}
    <g opacity={clamp01(p * 3 - 1)} transform="translate(70 -4)">
      <path d="M -50 -4 C -30 -26 30 -26 56 -2 C 36 22 -26 24 -50 -4 Z" fill="#f08e6c" />
      <path d="M -36 -4 Q -10 -16 24 -6 M -30 6 Q 0 -4 38 6" stroke="#fbd0be" strokeWidth={4} fill="none" strokeLinecap="round" />
      <ellipse cx={-10} cy={-14} rx={14} ry={4} fill="#fff" opacity={0.3} />
    </g>
    {/* ô liu + hạt */}
    {[[-4, 22], [16, 26], [34, 20]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={9} ry={6} fill={i === 1 ? '#6b7a3a' : '#4a5a2a'} />
    ))}
    {[[-60, 22], [-48, 26], [-36, 20], [-72, 24]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={8} ry={5} fill={i % 2 ? '#b9834f' : '#c99560'} transform={`rotate(${i * 30} ${x} ${y})`} />
    ))}
    <ellipse cx={-40} cy={-44} rx={60} ry={8} fill="#fff" opacity={0.35} />
    <g opacity={0.8}>{p > 0.5 && <ellipse cx={0} cy={-2} rx={4 + 2 * Math.sin(t * 3)} ry={1} fill="#fff" />}</g>
  </g>
);

/** Chai dầu ô liu có nhánh ô liu, gốc ở đáy chai; cao ~ 190 */
export const ChaiDauOLiu = () => (
  <g>
    <Bong x={0} y={4} rx={46} ry={8} />
    <path d="M -26 0 L -26 -110 Q -26 -130 -12 -140 L -12 -176 L 12 -176 L 12 -140 Q 26 -130 26 -110 L 26 0 Z" fill="#8fa83a" stroke="#6b7f26" strokeWidth={4} />
    <rect x={-14} y={-190} width={28} height={16} rx={4} fill="#4a4f3a" />
    <rect x={-22} y={-100} width={44} height={56} rx={6} fill="#fffdf8" />
    <path d="M -10 -70 Q 0 -92 10 -70 Q 0 -54 -10 -70 Z" fill="#6b7f26" />
    <path d="M -16 -150 V -110" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Thực phẩm chế biến sẵn: cốc mì ăn liền, gói snack, gói xúc xích trên khay; rộng ~ 360, gốc ở đáy khay */
export const DoCheBien = () => (
  <g>
    <Bong x={0} y={6} rx={200} ry={14} />
    <rect x={-190} y={-14} width={380} height={18} rx={8} fill="#9aa3ad" />
    {/* cốc mì */}
    <g transform="translate(-110 -14)">
      <path d="M -44 -100 L 44 -100 L 34 0 L -34 0 Z" fill="#e0523f" />
      <path d="M -44 -100 L 44 -100 L 42 -84 L -42 -84 Z" fill="#f6c24a" />
      <rect x={-50} y={-110} width={100} height={14} rx={6} fill="#fffdf8" stroke="#d7c7a8" strokeWidth={3} />
      <path d="M -22 -60 Q 0 -46 22 -60" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
    </g>
    {/* gói snack */}
    <g transform="translate(10 -14)">
      <path d="M -50 0 C -56 -60 -52 -110 -40 -130 L 40 -130 C 52 -110 56 -60 50 0 Z" fill="#f6a23a" />
      <path d="M -40 -130 l 6 -10 l 6 10 l 6 -10 l 6 10 l 6 -10 l 6 10 l 6 -10 l 6 10 l 6 -10 l 6 10" fill="#d8821a" />
      <circle cx={0} cy={-66} r={26} fill="#fff3d0" />
      <path d="M -14 -66 Q 0 -86 14 -66 Q 0 -50 -14 -66 Z" fill="#e8a53a" />
    </g>
    {/* xúc xích */}
    <g transform="translate(112 -14)">
      <rect x={-50} y={-70} width={100} height={70} rx={10} fill="#e8e1d6" stroke="#c9bfae" strokeWidth={3} />
      {[-26, 0, 26].map((x) => (
        <rect key={x} x={x - 9} y={-60} width={18} height={50} rx={9} fill="#c8604a" />
      ))}
    </g>
  </g>
);

/** Ly nước ngọt có ống hút, đá, bọt khí và vài viên đường; gốc ở đáy ly; cao ~ 200 */
export const LyNgot = ({t = 0}: {t?: number}) => (
  <g>
    <Bong x={0} y={4} rx={64} ry={9} />
    <path d="M -46 -150 L 46 -150 L 34 0 L -34 0 Z" fill="#7a3d1f" opacity={0.92} />
    <path d="M -46 -150 L 46 -150 L 44 -134 L -44 -134 Z" fill="#fffdf8" opacity={0.8} />
    <path d="M -46 -150 L 46 -150 L 34 0 L -34 0 Z" fill="none" stroke="#e9d9c4" strokeWidth={5} strokeLinejoin="round" />
    <rect x={-52} y={-166} width={104} height={16} rx={8} fill="#e0523f" />
    <path d="M 14 -166 L 40 -226 L 52 -222 L 28 -166" fill="#fff" stroke="#e0523f" strokeWidth={4} />
    {[[-14, -100], [12, -76], [-6, -50]].map(([x, y], i) => (
      <rect key={i} x={x - 12} y={y - 12} width={24} height={24} rx={5} fill="#fff" opacity={0.45} transform={`rotate(${i * 22} ${x} ${y})`} />
    ))}
    {Array.from({length: 7}, (_, i) => {
      const p = (((t * 0.5 + i / 7) % 1) + 1) % 1;
      return <circle key={i} cx={-24 + 48 * ngau(i + 2)} cy={-10 - 120 * p} r={3 + 2 * ngau(i)} fill="#fff" opacity={0.6 * (1 - p)} />;
    })}
    {/* viên đường */}
    {[[80, -6], [102, -6], [91, -28]].map(([x, y], i) => (
      <rect key={i} x={x - 11} y={y - 11} width={22} height={22} rx={4} fill="#fff" stroke="#d7c7a8" strokeWidth={3} />
    ))}
  </g>
);

/** Ly bia/rượu: cốc thủy tinh bia có bọt (kieu 'bia') hoặc ly chân cao (kieu 'ruou'); gốc ở đáy */
export const LyRuou = ({kieu = 'bia'}: {kieu?: 'bia' | 'ruou'}) =>
  kieu === 'bia' ? (
    <g>
      <Bong x={0} y={4} rx={50} ry={8} />
      <path d="M -34 -120 L 34 -120 L 28 0 L -28 0 Z" fill="#f2b440" opacity={0.95} />
      <path d="M -34 -120 L 34 -120 L 28 0 L -28 0 Z" fill="none" stroke="#e8d9c4" strokeWidth={5} strokeLinejoin="round" />
      <path d="M -38 -118 C -40 -144 -20 -150 -10 -140 C 0 -152 20 -148 24 -138 C 40 -142 42 -122 34 -118 Z" fill="#fffdf8" />
      <path d="M 34 -100 C 64 -100 64 -40 30 -34" fill="none" stroke="#e8d9c4" strokeWidth={8} strokeLinecap="round" />
      <path d="M -16 -100 V -30" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
    </g>
  ) : (
    <g>
      <Bong x={0} y={4} rx={44} ry={7} />
      <path d="M -34 -150 L 34 -150 C 34 -100 14 -80 0 -80 C -14 -80 -34 -100 -34 -150 Z" fill="#9c2b45" opacity={0.9} />
      <path d="M -34 -150 C -34 -100 -14 -80 0 -80 C 14 -80 34 -100 34 -150" fill="none" stroke="#e8d9c4" strokeWidth={5} />
      <path d="M 0 -80 V -10 M -26 0 H 26" stroke="#e8d9c4" strokeWidth={6} strokeLinecap="round" />
    </g>
  );

/** Chai bia nhỏ (nhãn trống), gốc ở đáy; cao ~ 170 */
export const ChaiBia = () => (
  <g>
    <Bong x={0} y={4} rx={34} ry={7} />
    <path d="M -22 0 V -100 C -22 -120 -8 -126 -8 -146 V -170 H 8 V -146 C 8 -126 22 -120 22 -100 V 0 Z" fill="#6b4a1f" />
    <rect x={-22} y={-96} width={44} height={46} fill="#f6e3b4" />
    <rect x={-10} y={-174} width={20} height={10} rx={3} fill="#c8ccd4" />
    <path d="M -14 -130 V -60" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} />
  </g>
);

/* ---------- cân, lịch, giày ---------- */
/** Cân sức khoẻ nhìn trước: mặt cân phẳng có mặt đồng hồ; gốc ở sàn giữa cân; rộng ~ 240 */
export const CanSucKhoe = ({kim = 0.6}: {kim?: number}) => (
  <g>
    <Bong x={0} y={8} rx={150} ry={14} />
    <rect x={-120} y={-28} width={240} height={30} rx={14} fill="#dfe6ea" stroke="#b6c2ca" strokeWidth={4} />
    <rect x={-120} y={-28} width={240} height={8} rx={4} fill="#fff" opacity={0.6} />
    <g transform="translate(0 -36)">
      <path d="M -50 0 A 50 50 0 0 1 50 0 Z" fill="#fffdf8" stroke="#b6c2ca" strokeWidth={4} />
      <path d="M -40 0 A 40 40 0 0 1 -14 -37" stroke={XANH_LA} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 14 -37 A 40 40 0 0 1 40 0" stroke={CAM} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M 0 0 L ${-40 * Math.cos(Math.PI * kim)} ${-40 * Math.sin(Math.PI * kim)}`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
      <circle r={6} fill={NAVY} />
    </g>
  </g>
);

/** Giày chạy bộ nhìn nghiêng, gốc ở giữa đế; rộng ~ 100 */
export const GiayThe = ({mau = '#4f9a6a'}: {mau?: string}) => (
  <g>
    <path d="M -48 0 L -48 -34 C -30 -38 -14 -50 -8 -66 L 8 -66 C 12 -40 30 -30 50 -22 C 54 -12 54 -4 50 0 Z" fill={mau} />
    <path d="M -48 0 H 50 L 50 8 H -48 Z" fill="#fff" />
    <path d="M -24 -30 L -10 -42 M -12 -24 L 2 -36 M 2 -18 L 16 -30" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Lịch tuần: bảy ô, `nhan` bảy nhãn thứ, `dien` số ô đã tô (thập phân: ô đang tô dở), rộng 7 * 112; gốc ở góc trên trái */
export const LichTuan = ({nhan, dien, t = 0, tieuDe}: {nhan: string[]; dien: number; t?: number; tieuDe?: string}) => (
  <g>
    <rect x={8} y={14} width={812} height={250} rx={26} fill="#3a2614" opacity={0.13} />
    <rect width={812} height={250} rx={26} fill="#fffdf8" stroke="#efe2cb" strokeWidth={4} />
    <path d="M 0 26 Q 0 0 26 0 H 786 Q 812 0 812 26 V 72 H 0 Z" fill={XANH_LA} />
    {tieuDe && (
      <text x={406} y={50} textAnchor="middle" fontSize={34} fontWeight={900} fill="#fff" fontFamily="inherit">
        {tieuDe}
      </text>
    )}
    {nhan.map((n, i) => {
      const x = 22 + i * 112;
      const p = clamp01(dien - i);
      return (
        <g key={i} transform={`translate(${x} 90)`}>
          <rect width={96} height={140} rx={18} fill={p > 0 ? '#e4f3df' : '#f8f1e4'} stroke={p > 0 ? XANH_LA : '#e7d6b8'} strokeWidth={4} />
          <text x={48} y={36} textAnchor="middle" fontSize={30} fontWeight={800} fill={NAVY} fontFamily="inherit">
            {n}
          </text>
          {p > 0 && (
            <g transform={`translate(48 92) scale(${0.5 + 0.5 * nay(t, 0, 1) * p})`} opacity={p}>
              <circle r={30} fill={XANH_LA} />
              <path d="M -14 0 L -4 11 L 15 -10" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      );
    })}
  </g>
);

/* ---------- kệ thuốc, thảo dược ---------- */
/** Kệ thuốc treo tường nhiều ngăn đầy lọ/hộp (nhãn trống, màu dịu); rộng 520 x cao 420; gốc ở góc trên trái */
export const KeThuoc = ({t = 0}: {t?: number}) => (
  <g>
    <rect x={8} y={14} width={520} height={430} rx={16} fill="#3a2614" opacity={0.14} />
    <rect width={520} height={430} rx={16} fill="#e9ddc6" stroke="#b9834f" strokeWidth={8} />
    {[0, 1, 2].map((r) => {
      const y = 140 * (r + 1);
      return (
        <g key={r}>
          <rect x={0} y={y - 10} width={520} height={18} fill="#b9834f" />
          <rect x={0} y={y - 10} width={520} height={5} fill="#fff" opacity={0.25} />
          {Array.from({length: 6}, (_, i) => {
            const h = 60 + 50 * ngau(r * 9 + i);
            const w = 38 + 22 * ngau(r * 9 + i + 3);
            const x = 28 + i * 80 + 4 * ngau(i + r);
            const mau = ['#7fb3d9', '#e8a57a', '#a8cf9c', '#d9b8e0', '#f2d283', '#9fc5c4'][(r * 2 + i) % 6];
            const sway = 0.6 * Math.sin(t * 1.2 + i + r);
            return (
              <g key={i} transform={`translate(${x + w / 2} ${y - 10}) rotate(${sway})`}>
                {(r + i) % 2 ? (
                  <g>
                    <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={mau} />
                    <rect x={-w / 2 + 4} y={-h * 0.62} width={w - 8} height={h * 0.34} rx={3} fill="#fffdf8" />
                    <rect x={-w / 2 + 3} y={-h - 8} width={w - 6} height={12} rx={4} fill="#fffdf8" stroke="#00000018" />
                  </g>
                ) : (
                  <g>
                    <path d={`M ${-w / 2} 0 V ${-h * 0.7} Q ${-w / 2} ${-h * 0.85} ${-w * 0.2} ${-h * 0.88} V ${-h} H ${w * 0.2} V ${-h * 0.88} Q ${w / 2} ${-h * 0.85} ${w / 2} ${-h * 0.7} V 0 Z`} fill={mau} opacity={0.92} />
                    <rect x={-w * 0.3} y={-h * 0.7} width={w * 0.6} height={h * 0.3} rx={3} fill="#fffdf8" />
                    <rect x={-w * 0.24} y={-h - 8} width={w * 0.48} height={10} rx={3} fill="#cfd8de" />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);

/** Lọ thảo dược thủy tinh có nắp và lá khô (nhãn trống); gốc ở đáy; cao ~ 150 */
export const LoThao = ({mau = '#7fb36f', kieu = 0}: {mau?: string; kieu?: number}) => (
  <g>
    <Bong x={0} y={4} rx={52} ry={8} />
    <path d="M -38 0 V -96 Q -38 -108 -26 -110 H 26 Q 38 -108 38 -96 V 0 Z" fill="#eaf4f7" opacity={0.9} stroke="#bcd0d9" strokeWidth={4} />
    <rect x={-32} y={-128} width={64} height={22} rx={7} fill="#8a6a4a" />
    <rect x={-30} y={-126} width={60} height={5} rx={2} fill="#fff" opacity={0.25} />
    {kieu % 2 === 0 ? (
      <g>
        {[[-16, -20, -30], [10, -34, 24], [-4, -52, -8], [16, -64, 40], [-18, -72, -40]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={14} ry={7} fill={i % 2 ? mau : '#5f9a5a'} transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>
    ) : (
      <g>
        {[[-14, -18], [8, -30], [-6, -46], [14, -60], [-16, -70], [4, -78]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={7} fill={['#b9834f', '#8a5a2e', '#c99560'][i % 3]} />
        ))}
      </g>
    )}
    <rect x={-32} y={-86} width={64} height={30} rx={4} fill="#fffdf8" opacity={0.92} />
    <path d="M -30 -90 V -20" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Gói thảo dược buộc dây (túi giấy nâu); gốc ở đáy; cao ~ 120 */
export const GoiThao = () => (
  <g>
    <Bong x={0} y={4} rx={52} ry={8} />
    <path d="M -44 0 C -50 -46 -40 -86 -26 -104 L 26 -104 C 40 -86 50 -46 44 0 Z" fill="#c99560" stroke="#a97544" strokeWidth={4} />
    <path d="M -26 -104 C -30 -124 -12 -128 0 -118 C 12 -128 30 -124 26 -104 Z" fill="#7fb36f" />
    <path d="M -34 -86 Q 0 -74 34 -86" stroke="#6b5440" strokeWidth={5} fill="none" strokeLinecap="round" />
    <rect x={-20} y={-60} width={40} height={32} rx={4} fill="#fffdf8" opacity={0.9} />
  </g>
);

/* ---------- bàn ăn gia đình ---------- */
/** Bát cơm (nhìn nghiêng nhẹ): gốc ở đáy bát; rộng ~ 100 */
export const BatCom = ({hoi = 0}: {hoi?: number}) => (
  <g>
    <ellipse cx={0} cy={4} rx={54} ry={9} fill="url(#vg-bong)" />
    <path d="M -50 -42 H 50 C 48 -10 28 4 0 4 C -28 4 -48 -10 -50 -42 Z" fill="#e8f0f6" stroke="#9fb6c7" strokeWidth={4} />
    <path d="M -46 -42 C -40 -78 40 -78 46 -42 Z" fill="#fffdf8" />
    {[-22, 0, 22].map((x) => (
      <circle key={x} cx={x} cy={-58} r={3} fill="#efe6d6" />
    ))}
    {hoi > 0 && <path d="M -8 -78 q 10 -14 0 -26" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6 * hoi} />}
  </g>
);

/** Đĩa nhỏ có thức ăn: kieu 'ca' | 'rau' | 'canh' | 'trai' (chè/trái cây tráng miệng); rộng ~ 120; gốc ở tâm đáy */
export const MonAn = ({kieu = 'rau', t = 0}: {kieu?: 'ca' | 'rau' | 'canh' | 'trai'; t?: number}) => (
  <g>
    <ellipse cx={0} cy={8} rx={72} ry={12} fill="url(#vg-bong)" />
    {kieu === 'canh' ? (
      <g>
        <path d="M -56 -30 H 56 C 54 0 30 12 0 12 C -30 12 -54 0 -56 -30 Z" fill="#f3e9d6" stroke="#cdb487" strokeWidth={4} />
        <ellipse cx={0} cy={-30} rx={56} ry={13} fill="#e8b85a" />
        {[-24, 6, 28].map((x, i) => (
          <circle key={x} cx={x} cy={-30 + 2 * (i % 2)} r={6} fill="#6fae62" />
        ))}
        {[0, 1].map((i) => {
          const p = (((t * 0.4 + i / 2) % 1) + 1) % 1;
          return <path key={i} d={`M ${-16 + i * 32} ${-44 - 40 * p} q 8 -12 0 -22`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6 * (1 - p)} />;
        })}
      </g>
    ) : (
      <g>
        <ellipse cx={0} cy={0} rx={66} ry={19} fill="#fff" stroke="#e7d6b8" strokeWidth={4} />
        {kieu === 'rau' &&
          [-34, -12, 10, 32].map((x, i) => <ellipse key={x} cx={x} cy={-8 + 3 * (i % 2)} rx={18} ry={11} fill={['#5fa457', '#7fc06f', '#4f9a4f', '#8fcf7f'][i]} transform={`rotate(${-20 + i * 14} ${x} -8)`} />)}
        {kieu === 'ca' && (
          <g>
            <path d="M -40 -4 C -20 -26 26 -26 44 -4 C 24 14 -22 14 -40 -4 Z" fill="#d98c5a" />
            <path d="M -28 -4 Q 0 -14 30 -4" stroke="#f2c39e" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        )}
        {kieu === 'trai' &&
          [[-26, -8, '#f08a7a'], [0, -12, '#f6c24a'], [26, -6, '#a8cf6c']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={13} fill={c as string} />)}
      </g>
    )}
  </g>
);

/* ---------- biểu tượng cho thẻ (viewBox -50..50) ---------- */
export const IcBat = () => (
  <g>
    <path d="M -34 -4 H 34 C 32 22 14 34 0 34 C -14 34 -32 22 -34 -4 Z" fill="#fff" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -26 -6 C -22 -30 22 -30 26 -6" fill="#6fae62" stroke={NAVY} strokeWidth={4} />
    <circle cx={-8} cy={-18} r={5} fill="#e0523f" />
    <circle cx={10} cy={-14} r={4} fill="#f6c24a" />
  </g>
);
export const IcChayBo = () => (
  <g fill="none" stroke={NAVY} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
    <circle cx={8} cy={-30} r={8} fill={NAVY} />
    <path d="M 4 -18 L -4 4 L 18 14 L 14 36" />
    <path d="M -4 4 L -20 22 L -34 18" />
    <path d="M 4 -14 L 24 -6 M 4 -14 L -14 -6" />
  </g>
);
export const IcCan = () => (
  <g>
    <rect x={-36} y={-10} width={72} height={40} rx={12} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <path d="M -22 -10 A 22 22 0 0 1 22 -10" fill="#fff" stroke={NAVY} strokeWidth={5} />
    <path d="M 0 -10 L 8 -30" stroke={DO} strokeWidth={5} strokeLinecap="round" />
    <path d="M -20 14 H 20" stroke="#c9b894" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const IcDuong = () => (
  <g>
    <rect x={-24} y={-36} width={48} height={72} rx={10} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <rect x={-16} y={-28} width={32} height={22} rx={4} fill="#cfe8f0" />
    <circle cx={0} cy={14} r={9} fill={CAM} />
    <path d="M 24 -20 C 44 -20 44 10 28 18" fill="none" stroke="#c9b894" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const IcHuyetAp = () => (
  <g>
    <circle cx={-6} cy={-6} r={26} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <path d="M -6 -6 L 8 -20" stroke={DO} strokeWidth={5} strokeLinecap="round" />
    <circle cx={-6} cy={-6} r={4} fill={NAVY} />
    <path d="M 18 14 C 34 22 34 40 18 42" fill="none" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
    <rect x={-40} y={20} width={44} height={22} rx={8} fill={CAM} />
  </g>
);
export const IcMoMau = () => (
  <g>
    <path d="M 0 -38 C 16 -12 26 0 26 12 A 26 26 0 0 1 -26 12 C -26 0 -16 -12 0 -38 Z" fill="#fff" stroke={NAVY} strokeWidth={5} />
    {[[-8, 6, 7], [8, 14, 5], [-2, 24, 4]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#f2b440" />
    ))}
  </g>
);
export const IcTim = ({mau = DO}: {mau?: string}) => (
  <g>
    <path d="M 0 30 C -50 -4 -30 -40 -8 -30 C -2 -28 0 -22 0 -20 C 0 -22 2 -28 8 -30 C 30 -40 50 -4 0 30 Z" fill={mau} />
    <path d="M -20 -20 C -26 -16 -28 -8 -24 0" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);
export const IcGanNho = () => (
  <g>
    <path d="M -38 -6 C -40 -26 -22 -34 -4 -32 C 16 -30 34 -24 42 -14 C 46 -8 40 -2 32 2 C 20 8 8 18 -4 24 C -16 30 -34 28 -38 10 Z" fill="#b5503c" />
    <path d="M -28 -20 C -18 -28 0 -28 14 -24" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.4} />
  </g>
);
export const IcRuou = () => (
  <g>
    <path d="M -22 -34 L 22 -34 L 18 30 L -18 30 Z" fill="#f2b440" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -26 -34 C -28 -48 -10 -52 -2 -44 C 8 -52 26 -46 26 -34 Z" fill="#fffdf8" stroke={NAVY} strokeWidth={4} />
  </g>
);
export const IcBacSi = () => (
  <g>
    <circle cx={0} cy={-14} r={18} fill="#f4cfae" stroke={NAVY} strokeWidth={4} />
    <path d="M -34 36 C -34 8 34 8 34 36 Z" fill="#fff" stroke={NAVY} strokeWidth={4} />
    <path d="M -6 12 L 0 26 L 6 12" fill="none" stroke="#5fb7a6" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -4 -30 H 4 M 0 -34 V -26" stroke={DO} strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const IcCamTay = () => (
  <g>
    <circle r={34} fill="none" stroke={DO} strokeWidth={8} />
    <path d="M -24 -24 L 24 24" stroke={DO} strokeWidth={8} strokeLinecap="round" />
    <g transform="rotate(-35)">
      <rect x={-22} y={-10} width={44} height={20} rx={10} fill="#f4efe6" stroke={NAVY} strokeWidth={3} />
      <path d="M 0 -10 H 12 A 10 10 0 0 1 12 10 H 0 Z" fill="#f2b440" />
    </g>
  </g>
);
