# Makes a voice WAV from a script with Cartesia (Telugu, voice "Charan", excited style, by default). 1 character = 1 credit.
# python tools/make_voice.py <script.txt> <out.wav> [--voice ID] [--emotion excited] [--speed 1.0] [--max-chars 1400]
# The key is added by the network proxy (X-API-Key for api.cartesia.ai); outside Claude set CARTESIA_API_KEY.
import argparse, json, os, sys, urllib.error, urllib.request
CHARAN = '82c2afc8-ebbc-4802-8ccf-036dc0fa1e3b'
p = argparse.ArgumentParser(); p.add_argument('script'); p.add_argument('out'); p.add_argument('--voice', default=CHARAN); p.add_argument('--emotion', default='excited'); p.add_argument('--speed', type=float); p.add_argument('--max-chars', type=int, default=1400)
a = p.parse_args(); text = open(a.script, encoding='utf-8').read().strip()
if not text or len(text) > a.max_chars: sys.exit(f'script has {len(text)} characters (limit {a.max_chars}); nothing sent')
body = {'model_id': 'sonic-3', 'transcript': text, 'voice': {'mode': 'id', 'id': a.voice}, 'language': 'te',
        'output_format': {'container': 'wav', 'encoding': 'pcm_s16le', 'sample_rate': 44100}}
gc = {k: v for k, v in (('emotion', a.emotion), ('speed', a.speed)) if v}
if gc: body['generation_config'] = gc
h = {'Cartesia-Version': '2025-04-16', 'Content-Type': 'application/json', 'User-Agent': 'spike-reel-kit'}
if os.environ.get('CARTESIA_API_KEY'): h['X-API-Key'] = os.environ['CARTESIA_API_KEY']
try: data = urllib.request.urlopen(urllib.request.Request('https://api.cartesia.ai/tts/bytes', json.dumps(body).encode(), h), timeout=300).read()
except urllib.error.HTTPError as e: sys.exit(f'Cartesia refused ({e.code}): {e.read()[:300].decode(errors="replace")}')  # e.g. free credits used up: stop, never retry
open(a.out, 'wb').write(data); print(f'{a.out}: {len(text)} characters used')
