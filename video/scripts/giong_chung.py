"""
Hàm dùng chung cho kiem-giong.py và voice_timing_check.py (kiểm giọng đọc bằng faster-whisper).
Chạy bằng Python của VieNeu với cờ -I -X utf8; script gọi sẽ tự thêm thư mục này vào sys.path.
"""
import json
import os
import re
import sys
import unicodedata
import wave
from difflib import SequenceMatcher
from math import gcd

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, 'reconfigure'):
        _s.reconfigure(encoding='utf-8', errors='replace')

VIDEO_ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))


def bo_dau(text):
    """chữ thường, bỏ dấu tiếng Việt (đ -> d), chỉ giữ chữ cái, số và dấu cách"""
    t = unicodedata.normalize('NFC', text).lower().replace('đ', 'd')
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if unicodedata.category(c) != 'Mn')
    t = re.sub(r'[^a-z0-9\s]', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


def ti_le_khop(cau_goc, cau_nghe):
    """Tỉ lệ khớp 0..1 giữa câu gửi TTS và câu Whisper nghe được (cả hai bỏ dấu, so theo ký tự, bỏ dấu cách)"""
    a = bo_dau(cau_goc).replace(' ', '')
    b = bo_dau(cau_nghe).replace(' ', '')
    if not a and not b:
        return 1.0
    return SequenceMatcher(a=a, b=b, autojunk=False).ratio()


def am_tiet_lap(text, so_lan=3):
    """Các âm tiết (đã bỏ dấu) lặp liền nhau từ `so_lan` lần trở lên, vd 'la la la' -> {'la'}"""
    toks = bo_dau(text).split()
    out, i = set(), 0
    while i < len(toks):
        j = i
        while j + 1 < len(toks) and toks[j + 1] == toks[i]:
            j += 1
        if j - i + 1 >= so_lan:
            out.add(toks[i])
        i = j + 1
    return out


def lap_am_moi(cau_goc, cau_nghe, so_lan=3):
    """Âm tiết lặp ≥ so_lan lần trong câu nghe được mà câu gốc không có (dấu hiệu TTS bị lặp âm)"""
    return sorted(am_tiet_lap(cau_nghe, so_lan) - am_tiet_lap(cau_goc, so_lan))


def load_16k(path):
    """WAV PCM16 -> float32 mono 16 kHz (tự đọc, vì bộ giải mã PyAV của faster-whisper không chạy với bản av cài sẵn)"""
    import numpy as np
    from scipy.signal import resample_poly

    with wave.open(path, 'rb') as w:
        sr, ch = w.getframerate(), w.getnchannels()
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    x = x.reshape(-1, ch).mean(axis=1)
    if sr != 16000:
        g = gcd(sr, 16000)
        x = resample_poly(x, 16000 // g, sr // g).astype(np.float32)
    return x


def tim_video(khoa):
    """Tìm thư mục video theo slug hoặc id trong video/*/post.json: (thư mục, slug, post)"""
    k = str(khoa or '').lower()
    co = []
    for ten in sorted(os.listdir(VIDEO_ROOT)):
        f = os.path.join(VIDEO_ROOT, ten, 'post.json')
        if not os.path.isfile(f):
            continue
        with open(f, encoding='utf-8') as fh:
            post = json.load(fh)
        co.append(f"{post.get('id', '?')} ({post['slug']})")
        if k and k in (str(post.get('slug', '')).lower(), str(post.get('id', '')).lower()):
            return os.path.join(VIDEO_ROOT, ten), post['slug'], post
    sys.exit(f'Không thấy video "{khoa}". Các video hiện có: {", ".join(co) or "chưa có video nào"}')


def doc_canh(slug):
    """Đọc public/<slug>/timeline.json, trả về [(scene, đường dẫn wav, đường dẫn json giọng thô)]"""
    f = os.path.join(VIDEO_ROOT, 'public', slug, 'timeline.json')
    if not os.path.isfile(f):
        sys.exit(f'Chưa có {f}: chạy "npm run voice -- {slug}" trước.')
    with open(f, encoding='utf-8') as fh:
        tl = json.load(fh)
    out = []
    for s in tl['scenes']:
        wav = os.path.join(VIDEO_ROOT, 'public', s['audio'])
        out.append((s, wav, os.path.splitext(wav)[0] + '.json'))
    return out


def chon_canh(canh, danh_sach):
    """Lọc theo danh sách id cảnh phân tách bằng dấu phẩy (None = tất cả)"""
    if not danh_sach:
        return canh
    can = {x.strip() for x in danh_sach.split(',') if x.strip()}
    loc = [c for c in canh if c[0]['id'] in can]
    thieu = can - {c[0]['id'] for c in loc}
    if thieu:
        sys.exit(f'Không có cảnh: {", ".join(sorted(thieu))}')
    return loc


def tai_whisper(ten_model='small'):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit('Chưa cài faster-whisper cho Python này. Dùng Python của VieNeu (biến VIENEU_PYTHON) hoặc: pip install faster-whisper')
    print(f'Nghe lại bằng Whisper "{ten_model}" (CPU)...', flush=True)
    return WhisperModel(ten_model, device='cpu', compute_type='int8')
