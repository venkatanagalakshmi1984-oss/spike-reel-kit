# For a reel cut to a finished song (no voice-over): use this in place of tools/build_audio.py.
# python tools/song_mix.py jobs/<job>     reads edit.json and audio/vo.wav (the song part, stereo), writes captions.json and
# audio/mix.wav (the song alone at edit.json "lufs", default -14; nothing is added to it), plus silent music.wav and sfx.wav for the Premiere XML.
import sys, os, re, json, wave, subprocess
J = sys.argv[1]; A = lambda n: os.path.join(J, 'audio', n); E = json.load(open(os.path.join(J, 'edit.json'), encoding='utf-8')); FPS = E.get('fps', 30)
t = 0.0
for i, s in enumerate(E['shots']): t = t - (5 / FPS if i and s.get('in') == 'dissolve' else 0) + s['dur']
caps = []
for s, e, ch in E['phrases']:
    n = [len(c) + 2 for c in ch]; x = s
    for c, k in zip(ch, n): d = (e - s) * k / sum(n); caps.append([round(x, 3), round(x + d, 3), c]); x += d
json.dump(caps, open(os.path.join(J, 'captions.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', A('vo.wav'), '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
now = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1]); g = E.get('lufs', -14.0) - now
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A('vo.wav'), '-af', f'volume={g:.2f}dB,alimiter=limit=0.89:level=disabled,apad', '-t', f'{t:.3f}', '-ar', '48000', '-c:a', 'pcm_s16le', A('mix.wav')], check=True)
for n in ('music.wav', 'sfx.wav'):
    with wave.open(A(n), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(bytes(2 * int(t * 44100)))
print(f'{len(caps)} captions, timeline {t:.2f} s, song {now:.1f} LUFS, gain {g:+.1f} dB')
