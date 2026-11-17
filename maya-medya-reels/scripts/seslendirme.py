import json, math, subprocess, sys, os
TTS = "/tmp/claude-0/-home-user-web-site-ai/20816f03-71ed-5f79-8eff-e8a8ebe3fe30/scratchpad/tts"
OUT = "/home/user/web-site-ai/maya-medya-reels/public/vo/yuce"
JSON = "/home/user/web-site-ai/maya-medya-reels/src/yuce/vo.json"
os.makedirs(OUT, exist_ok=True)
lines = {
  "h1": "Taşınmak kâbus olmasın.",
  "p1": "Eşyalarım kırılır mı?",
  "p2": "Kim taşıyacak bu kadar kutuyu?",
  "p3": "Bir günde biter mi?",
  "p4": "Bu soruları bize bırakın.",
  "b1": "Yüce Nakliyat. Evden eve nakliyat.",
  "s0": "Her şey bizde.",
  "s1": "Paketleme.",
  "s2": "Söküm ve montaj.",
  "s3": "Güvenli taşıma.",
  "s4": "Yerleştirme.",
  "k1": "Siz anahtarı alın,",
  "k2": "gerisi bizden.",
  "c1": "Taşınma tarihiniz mi belli? Ücretsiz fiyat teklifi alın.",
  "c2": "Hemen arayın. Artı doksan, beş yüz otuz üç, yedi yüz yetmiş sekiz, yetmiş üç, altmış bir.",
}
frames = {}
for k, t in lines.items():
    raw = f"{OUT}/{k}.raw.wav"; out = f"{OUT}/{k}.wav"
    subprocess.run([f"{TTS}/venv/bin/piper", "-m", f"{TTS}/voice/tr_TR-dfki-medium.onnx", "--length-scale", "0.92", "-f", raw], input=t.encode(), check=True, capture_output=True)
    # sessizlikleri kırp, sesi normalize et
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5,aresample=48000",
        out], check=True)
    os.remove(raw)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]))
    frames[k] = math.ceil(d * 30)
json.dump(frames, open(JSON, "w"), indent=2)
print(frames)
