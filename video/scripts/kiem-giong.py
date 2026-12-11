"""
Sàng lọc giọng đọc bằng nhận dạng giọng nói: nghe lại từng đoạn giọng (một cảnh = một wav) bằng faster-whisper,
so chữ với câu ĐÃ PHIÊN ÂM gửi cho TTS (không phải lời hiển thị), bỏ dấu và chữ thường.

    VIENEU_PYTHON -I -X utf8 video/scripts/kiem-giong.py <slug hoặc id> [--canh s1,s2] [--nguong 0.85] [--model small]

Mỗi đoạn in: tỉ lệ khớp, cờ "lặp âm" (một âm tiết lặp từ 3 lần liền mà câu gốc không có), câu Whisper nghe được
khi khớp thấp. Dưới ngưỡng (mặc định 0,85) thì một người nên nghe đoạn đó; Whisper cũng nghe sai nên đây chỉ là
sàng lọc, không phải kết luận. Thoát mã 1 nếu có đoạn dưới ngưỡng hoặc bị cờ lặp âm.
Cần public/<slug>/timeline.json (npm run voice) và faster-whisper trong Python (model small phải có sẵn trong cache Hugging Face).
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from giong_chung import chon_canh, doc_canh, lap_am_moi, load_16k, tai_whisper, ti_le_khop, tim_video  # noqa: E402

NGUONG_MAC_DINH = 0.85


def cau_goc_cua(json_giong):
    """Câu gửi TTS = các chữ đã phiên âm trong json giọng thô của cảnh"""
    with open(json_giong, encoding='utf-8') as fh:
        return ' '.join(w['text'] for w in json.load(fh)['words'])


def main():
    ap = argparse.ArgumentParser(description='Kiểm giọng đọc bằng faster-whisper')
    ap.add_argument('video', help='slug hoặc id (vd V021)')
    ap.add_argument('--canh', help='chỉ kiểm các cảnh này, vd s1,s4')
    ap.add_argument('--nguong', type=float, default=NGUONG_MAC_DINH)
    ap.add_argument('--model', default='small')
    a = ap.parse_args()

    _, slug, _ = tim_video(a.video)
    slug = os.environ.get('THU_MUC_RA') or slug  # cùng biến với tao-giong.ts
    canh = chon_canh(doc_canh(slug), a.canh)
    for s, wav, js in canh:
        if not os.path.isfile(wav) or not os.path.isfile(js):
            sys.exit(f'Cảnh {s["id"]}: thiếu {wav} hoặc {js}. Chạy lại "npm run voice -- {slug}".')
    model = tai_whisper(a.model)

    thap, lap = [], []
    print(f'{"cảnh":<8}{"khớp":>7}  ghi chú')
    for s, wav, js in canh:
        goc = cau_goc_cua(js)
        segs, _ = model.transcribe(load_16k(wav), language='vi', beam_size=5, condition_on_previous_text=False)
        nghe = ' '.join(x.text.strip() for x in segs)
        r = ti_le_khop(goc, nghe)
        lam = lap_am_moi(goc, nghe)
        note = []
        if r < a.nguong:
            thap.append(s['id'])
            note.append(f'DƯỚI NGƯỠNG {a.nguong:.2f}')
        if lam:
            lap.append(s['id'])
            note.append('LẶP ÂM: ' + ', '.join(lam))
        print(f'{s["id"]:<8}{r:>7.2f}  {"; ".join(note)}')
        if note:
            print(f'    gốc : {goc}\n    nghe: {nghe}')
    tb = f'{len(canh)} đoạn: {len(canh) - len(thap)} đạt >= {a.nguong:.2f}, {len(thap)} dưới ngưỡng, {len(lap)} nghi lặp âm.'
    print(tb)
    sys.exit(1 if thap or lap else 0)


if __name__ == '__main__':
    main()
