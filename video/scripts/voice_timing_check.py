"""
Đo độ lệch mốc chữ ước lượng của VieNeu so với mốc do Whisper nghe được trên chính file giọng đã tạo.
(Chép và chỉnh từ videogeneralknowledge/scripts/voice_timing_check.py: đọc từng cảnh của video bsquyen thay vì voice.json.)

    VIENEU_PYTHON -I -X utf8 video/scripts/voice_timing_check.py <slug hoặc id> [--canh s1,s2] [--model small]

Với mỗi cảnh, ghép chữ trong json giọng thô (chữ đã phiên âm gửi TTS, mốc t0 tương đối trong cảnh) với chữ Whisper
nghe ra (so khớp chuỗi bỏ dấu), rồi báo độ lệch thời điểm bắt đầu chữ. Whisper có sai số riêng (cỡ vài chục mili giây)
nên đây là ước lượng thô. Tham khảo: VieNeu trễ khoảng 0,07 s (trung vị); nếu phụ đề bật trễ thì dịch mọi mốc sớm đúng
độ lệch hệ thống in ra. Chạy một lần ở bản thử, không cần mỗi lần dựng.
"""
import argparse
import difflib
import json
import os
import statistics
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from giong_chung import bo_dau, chon_canh, doc_canh, load_16k, tai_whisper, tim_video  # noqa: E402

THRESHOLD = 0.15  # giây; quá mức này thì thẻ chữ/SFX trông lệch nhịp


def main():
    ap = argparse.ArgumentParser(description='Đo độ lệch mốc chữ so với Whisper')
    ap.add_argument('video', help='slug hoặc id (vd V021)')
    ap.add_argument('--canh', help='chỉ đo các cảnh này, vd s1,s4')
    ap.add_argument('--model', default='small')
    a = ap.parse_args()

    _, slug, _ = tim_video(a.video)
    canh = chon_canh(doc_canh(slug), a.canh)
    model = tai_whisper(a.model)

    delta, tong_chu, nghe_tong = [], 0, 0
    for s, wav, js in canh:
        with open(js, encoding='utf-8') as fh:
            ours = [(bo_dau(w['text']).replace(' ', ''), w['t0']) for w in json.load(fh)['words']]
        ours = [o for o in ours if o[0]]
        segs, _ = model.transcribe(load_16k(wav), language='vi', word_timestamps=True, beam_size=5, condition_on_previous_text=False)
        heard = []
        for sg in segs:
            for w in sg.words or []:
                n = bo_dau(w.word).replace(' ', '')
                if n:
                    heard.append((n, w.start))
        sm = difflib.SequenceMatcher(a=[o[0] for o in ours], b=[h[0] for h in heard], autojunk=False)
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag == 'equal':
                for k in range(i2 - i1):
                    delta.append((s['id'], ours[i1 + k][0], ours[i1 + k][1] - heard[j1 + k][1]))
        tong_chu += len(ours)
        nghe_tong += len(heard)

    print(f'Ghép được {len(delta)}/{tong_chu} chữ ({100 * len(delta) / max(tong_chu, 1):.0f}%), Whisper nghe ra {nghe_tong} chữ.')
    if len(delta) < 0.6 * tong_chu:
        sys.exit('Ghép được quá ít chữ để kết luận (Whisper nghe khác lời đọc nhiều).')

    bias = statistics.median(d for _, _, d in delta)
    raw = [abs(d) for _, _, d in delta]
    deb = [abs(d - bias) for _, _, d in delta]
    q = lambda xs, p: sorted(xs)[min(len(xs) - 1, int(p * len(xs)))]
    print(f'Độ lệch hệ thống (trung vị VieNeu - Whisper): {bias:+.3f}s\n')
    print(f'|lệch| trung vị {statistics.median(raw):.3f}s  p90 {q(raw, 0.9):.3f}s  quá {THRESHOLD}s: {100 * sum(x > THRESHOLD for x in raw) / len(raw):.0f}%')
    print(f'sau khi trừ độ lệch hệ thống: trung vị {statistics.median(deb):.3f}s  p90 {q(deb, 0.9):.3f}s  quá {THRESHOLD}s: {100 * sum(x > THRESHOLD for x in deb) / len(deb):.0f}%')
    print('\nChữ lệch nhiều nhất (đã trừ độ lệch hệ thống):')
    for sid, w, d in sorted(delta, key=lambda x: -abs(x[2] - bias))[:8]:
        print(f'  {sid:<6} "{w}"  lệch {d - bias:+.3f}s')


if __name__ == '__main__':
    main()
