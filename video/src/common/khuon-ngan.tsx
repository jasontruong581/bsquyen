/* Lớp phủ cho khuôn video ngắn "bên trong cơ thể" (phân tích: plans/261222-1500-video-ngan-ben-trong-co-the/phan-tich-video-mau-doby.md).
   - PhuDeKaraoke: phụ đề chữ trắng viền đen theo cụm 2-4 chữ, chữ đang đọc tô vàng và nhích to.
   - TuKhoa: chữ lớn trắng ở trên, gạch chân đỏ kéo dài ra khi chữ bật lên.
   - NhanKe: nhãn nhỏ nối bằng đường kẻ tới một điểm trên hình 3D.
   - VienTheoDoi: viên "Theo dõi" nhỏ trượt vào giữa video.
   - TuaLai: hiệu ứng tua ngược (vạch quét, biểu tượng ◀◀, đồng hồ chạy lùi).
   - TheHieuLam: thẻ "hiểu lầm" có dấu ✕ đóng dấu.
   Vị trí theo vùng an toàn Reels (layout.ts): từ khoá ở y ~260, phụ đề ở y 1150-1300, lề phải 160px. */
import {spring} from 'remotion';
import {FPS, P, type Timeline, type Word} from '../timeline';
import {SAFE} from './layout';
import {FONT} from './overlays';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const pop = (frame: number, t0: number, damping = 12, stiffness = 190) => spring({frame: frame - Math.round(t0 * FPS), fps: FPS, config: {damping, stiffness}});
export const DO = '#FF3B30';
export const VANG = '#FFD43B';

/* ---------- phụ đề karaoke ---------- */
type Chunk = {words: Word[]; from: number; to: number};
const MAX_CHARS = 20;
const makeChunks = (tl: Timeline): Chunk[] => {
  const out: Chunk[] = [];
  for (const sc of tl.scenes) {
    let cur: Chunk | null = null;
    let chars = 0;
    sc.words.forEach((w, i) => {
      const prev = sc.words[i - 1];
      const endsPhrase = prev && /[.,;:?!…]$/.test(prev.text);
      const breakHere = !cur || cur.words.length >= 4 || chars + w.text.length + 1 > MAX_CHARS || endsPhrase || (prev && w.t0 - prev.t1 > 0.25);
      if (breakHere) {
        cur = {words: [], from: w.t0 - 0.04, to: 0};
        out.push(cur);
        chars = 0;
      }
      cur!.words.push(w);
      chars += w.text.length + 1;
    });
  }
  out.forEach((c, i) => {
    const last = c.words[c.words.length - 1].t1 + 0.3;
    c.to = out[i + 1] ? Math.min(out[i + 1].from, last) : last;
  });
  return out;
};
const cache = new WeakMap<Timeline, Chunk[]>();
const chunksOf = (tl: Timeline) => {
  let c = cache.get(tl);
  if (!c) cache.set(tl, (c = makeChunks(tl)));
  return c;
};

export const PhuDeKaraoke = ({t, tl, top = SAFE.captionTop + 10}: {t: number; tl: Timeline; top?: number}) => {
  const c = chunksOf(tl).find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  const inP = clamp01((t - c.from) / 0.1);
  return (
    <div style={{position: 'absolute', left: 40, right: SAFE.rightMargin - 40, top, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 24px', transform: `translateY(${(1 - inP) * 14}px)`, opacity: inP}}>
      {c.words.map((w, i) => {
        const on = t >= w.t0 - 0.02 && t < w.t1 + 0.06;
        const said = t >= w.t0;
        return (
          <span
            key={i}
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 72,
              lineHeight: 1.18,
              color: on ? VANG : said ? '#FFFFFF' : 'rgba(255,255,255,0.92)',
              WebkitTextStroke: '12px #0B0B0F',
              paintOrder: 'stroke fill',
              display: 'inline-block',
              transform: `scale(${on ? 1.08 : 1})`,
              textShadow: '0 6px 18px rgba(0,0,0,0.45)',
              whiteSpace: 'nowrap',
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- từ khoá lớn gạch chân đỏ ---------- */
export const TuKhoa = ({t, frame, items, hold = 1.8, top = SAFE.labelTop}: {t: number; frame: number; items: {t: number; text: string}[]; hold?: number; top?: number}) => {
  const i = items.findIndex((k, j) => t >= k.t - 0.05 && t < Math.min(k.t + hold, (items[j + 1]?.t ?? Infinity) - 0.05));
  if (i < 0) return null;
  const k = items[i];
  const end = Math.min(k.t + hold, (items[i + 1]?.t ?? Infinity) - 0.05);
  const s = pop(frame, k.t - 0.05);
  const out = P(t, end - 0.2, 0.2);
  const line = P(t, k.t + 0.05, 0.35);
  const size = Math.min(118, Math.floor(1500 / Math.max(6, k.text.length)));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', justifyContent: 'center', opacity: 1 - out}}>
      <div style={{position: 'relative', transform: `scale(${0.6 + 0.4 * s})`, transformOrigin: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: '#FFFFFF', WebkitTextStroke: '10px #0B0B0F', paintOrder: 'stroke fill', textShadow: '0 10px 28px rgba(0,0,0,0.5)', whiteSpace: 'nowrap', letterSpacing: 1}}>{k.text}</div>
        <div style={{position: 'absolute', left: 0, bottom: -18, height: 16, width: `${line * 100}%`, background: DO, borderRadius: 8, boxShadow: '0 4px 0 rgba(0,0,0,0.35)'}} />
      </div>
    </div>
  );
};

/* ---------- nhãn kẻ tới một điểm trên hình ---------- */
export const NhanKe = ({t, from, to, text, at, box}: {t: number; from: number; to: number; text: string; at: {x: number; y: number}; box: {x: number; y: number}}) => {
  if (t < from || t > to) return null;
  const a = P(t, from, 0.3) * (1 - P(t, to - 0.25, 0.25));
  const line = P(t, from, 0.35);
  const ex = box.x + (at.x - box.x) * line;
  const ey = box.y + (at.y - box.y) * line;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={box.x} y1={box.y} x2={ex} y2={ey} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" style={{filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.6))'}} />
        {line > 0.95 && <circle cx={at.x} cy={at.y} r={11} fill="#FFFFFF" stroke="#0B0B0F" strokeWidth={4} />}
      </svg>
      <div style={{position: 'absolute', left: box.x, top: box.y, transform: `translate(${box.x > 540 ? '-100%' : '0'}, -50%)`, background: 'rgba(255,255,255,0.96)', color: '#14141A', fontFamily: FONT, fontWeight: 800, fontSize: 44, padding: '8px 24px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 6px 18px rgba(0,0,0,0.35)'}}>{text}</div>
    </div>
  );
};

/* ---------- viên "Theo dõi" ---------- */
export const VienTheoDoi = ({t, frame, from, to, ten, top = 1030}: {t: number; frame: number; from: number; to: number; ten: string; top?: number}) => {
  if (t < from || t > to) return null;
  const s = pop(frame, from, 14, 170);
  const out = P(t, to - 0.3, 0.3);
  const press = P(t, from + 0.9, 0.15) * (1 - P(t, from + 1.05, 0.2));
  const done = t > from + 1.05;
  return (
    <div style={{position: 'absolute', left: 0, right: SAFE.rightMargin - 80, top, display: 'flex', justifyContent: 'center', opacity: 1 - out, transform: `translateY(${(1 - s) * 60}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(15,15,20,0.78)', borderRadius: 999, padding: '12px 14px 12px 30px', boxShadow: '0 8px 24px rgba(0,0,0,0.4)'}}>
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#fff', whiteSpace: 'nowrap'}}>{ten}</span>
        <span style={{fontFamily: FONT, fontWeight: 900, fontSize: 36, color: done ? '#14141A' : '#fff', background: done ? '#E9EDF2' : DO, borderRadius: 999, padding: '8px 26px', transform: `scale(${1 - 0.12 * press})`, whiteSpace: 'nowrap'}}>{done ? '✓ Đang theo dõi' : '+ Theo dõi'}</span>
      </div>
    </div>
  );
};

/* ---------- hiệu ứng tua lại ---------- */
/** `tu`: giây hiện trên đồng hồ lúc bắt đầu tua; đồng hồ chạy lùi về 0 trong khoảng tua */
export const TuaLai = ({t, from, to, nhan = 'TUA LẠI', tu = 7}: {t: number; from: number; to: number; nhan?: string; tu?: number}) => {
  if (t < from || t > to) return null;
  const a = P(t, from, 0.15) * (1 - P(t, to - 0.25, 0.25));
  const scan = (t * 900) % 1920;
  const blink = Math.floor(t * 4) % 2 === 0;
  const clock = Math.max(0, tu * (1 - (t - from) / Math.max(0.1, to - from - 0.3)));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 6px)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: scan, height: 90, background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.18), transparent)'}} />
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 220px rgba(0,0,0,0.75)'}} />
      <div style={{position: 'absolute', left: 70, top: SAFE.labelTop, display: 'flex', alignItems: 'center', gap: 22, fontFamily: FONT, fontWeight: 900, fontSize: 92, color: '#fff', WebkitTextStroke: '8px #0B0B0F', paintOrder: 'stroke fill'}}>
        <span style={{opacity: blink ? 1 : 0.35}}>◀◀</span>
        <span>{nhan}</span>
      </div>
      <div style={{position: 'absolute', right: SAFE.rightMargin, top: SAFE.labelTop + 130, fontFamily: 'monospace', fontWeight: 700, fontSize: 48, color: '#fff', textShadow: '0 2px 6px #000'}}>
        00:{String(Math.floor(clock)).padStart(2, '0')}:{String(Math.floor((clock % 1) * 30)).padStart(2, '0')}
      </div>
    </div>
  );
};

/* ---------- thẻ hiểu lầm: câu hỏi, dấu ✕ đóng dấu, câu đúng ---------- */
export const TheHieuLam = ({t, frame, from, to, cau, dau, sai = 'KHÔNG PHẢI', dung, dungAt, top = 330}: {t: number; frame: number; from: number; to: number; cau: string; dau: number; sai?: string; dung: string; dungAt: number; top?: number}) => {
  if (t < from || t > to) return null;
  const a = P(t, from, 0.25) * (1 - P(t, to - 0.3, 0.3));
  const s = pop(frame, from, 15, 160);
  const st = pop(frame, dau, 9, 260);
  const strike = P(t, dau, 0.25);
  const ok = P(t, dungAt, 0.35);
  return (
    <div style={{position: 'absolute', left: 60, right: SAFE.rightMargin - 40, top, opacity: a, transform: `scale(${0.85 + 0.15 * s})`, transformOrigin: 'center top'}}>
      <div style={{background: 'rgba(12,14,22,0.86)', border: '3px solid rgba(255,255,255,0.18)', borderRadius: 40, padding: '40px 44px 44px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: 4, color: '#FF9F96'}}>HIỂU LẦM THƯỜNG GẶP</div>
        <div style={{position: 'relative', marginTop: 18, fontFamily: FONT, fontWeight: 900, fontSize: 62, lineHeight: 1.18, color: '#fff'}}>
          {cau}
          <div style={{position: 'absolute', left: 0, top: '52%', height: 9, width: `${strike * 100}%`, background: DO, borderRadius: 5}} />
        </div>
        {t >= dau && (
          <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 22, transform: `scale(${1.6 - 0.6 * st}) rotate(-4deg)`, transformOrigin: 'left center', opacity: clamp01(st * 2)}}>
            <div style={{width: 96, height: 96, borderRadius: 48, background: DO, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 70, color: '#fff'}}>✕</div>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 76, color: DO, letterSpacing: 2}}>{sai}</div>
          </div>
        )}
        {ok > 0 && (
          <div style={{marginTop: 26, display: 'flex', gap: 18, alignItems: 'flex-start', opacity: ok, transform: `translateY(${(1 - ok) * 20}px)`}}>
            <div style={{flex: 'none', width: 60, height: 60, borderRadius: 30, background: '#2FC46B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#fff', marginTop: 4}}>✓</div>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, lineHeight: 1.22, color: '#fff'}}>{dung}</div>
          </div>
        )}
      </div>
    </div>
  );
};
