# Converts the user's voice file to jobs/<job>/audio/vo.wav (44.1 kHz mono) and lists its phrases (speech between pauses).
# python tools/vo_pauses.py jobs/<job> <path-to-audio-from-user>
# Cuts and caption groups must sit inside these spans: cut in the pauses, never inside a word.
import sys, subprocess, re, os, json
job, src = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(job, 'audio'), exist_ok=True); vo = os.path.join(job, 'audio', 'vo.wav')
tmp = vo + '.tmp.wav'  # never read and write the same file
subprocess.run(['ffmpeg', '-hide_banner', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', tmp], check=True)
os.replace(tmp, vo)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vo], capture_output=True, text=True).stdout)
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', vo, '-af', 'silencedetect=n=-32dB:d=0.08', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
sil = list(zip(st, en + [dur] * (len(st) - len(en))))
spans, t = [], 0.0
for a, b in sil:
    if a - t > .05: spans.append([round(t, 3), round(a, 3)])
    t = b
if dur - t > .05: spans.append([round(t, 3), round(dur, 3)])
print(f'duration {dur:.2f} s, {len(spans)} phrases:')
for i, (a, b) in enumerate(spans): print(f'  P{i+1}: {a:6.2f} - {b:6.2f}  ({b-a:.2f} s)')
json.dump({'duration': round(dur, 3), 'phrases': spans}, open(os.path.join(job, 'audio', 'pauses.json'), 'w'), indent=1)
print('wrote', vo, 'and audio/pauses.json. Match each script phrase to a span, then write edit.json.')
