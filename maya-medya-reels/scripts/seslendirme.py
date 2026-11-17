"""Seslendirme üretici (Piper, Türkçe).

Kullanım: python3 scripts/seslendirme.py <satirlar.json> <cikis_klasoru> <sureler.json>
  satirlar.json : {"id": "okunacak metin", ...}
  cikis_klasoru : public/ altındaki wav klasörü
  sureler.json  : her satırın süresi (30 fps kare) buraya yazılır
PIPER_DIR ortam değişkeni venv/ ve voice/ klasörlerini içeren dizini göstermeli.
"""
import json, math, os, subprocess, sys

TTS = os.environ.get("PIPER_DIR", "/tmp/claude-0/-home-user-web-site-ai/20816f03-71ed-5f79-8eff-e8a8ebe3fe30/scratchpad/tts")
lines_path, out, frames_path = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
lines = json.load(open(lines_path, encoding="utf-8"))
frames = {}
for k, t in lines.items():
    raw, wav = f"{out}/{k}.raw.wav", f"{out}/{k}.wav"
    subprocess.run([f"{TTS}/venv/bin/piper", "-m", f"{TTS}/voice/tr_TR-dfki-medium.onnx", "--length-scale", "0.92", "-f", raw],
                   input=t.encode(), check=True, capture_output=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5,aresample=48000",
                    wav], check=True)
    os.remove(raw)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]))
    frames[k] = math.ceil(d * 30)
json.dump(frames, open(frames_path, "w"), indent=2)
print(frames)
