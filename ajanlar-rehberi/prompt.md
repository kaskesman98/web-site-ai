# Prompt — Ajanlarla Video Kurgusu

Claude Code'u videonun bulunduğu klasörde aç, köşeli parantez `[ ]` içindekileri değiştir ve aşağıdaki metni gönder.

```text
Dikey videomu (kameraya konuştuğum) bir ajan ekibi kullanarak düzenlemeni istiyorum.

ÖNEMLİ: Aşağıdaki köşeli parantez [ ] içindeki alanlardan biri hâlâ değiştirilmemişse, DUR ve başlamadan önce bana ne yazacağımı sor.

VİDEO
- Dosya: [DOSYA ADI], bu klasörde. Konu: [NE HAKKINDA KONUŞUYORUM].
- Videonun rengine asla dokunma: renk düzeltmesi yok, filtre yok. Görüntü çektiğim gibi kalsın.

AJANLARDAN ÖNCE (bunu sen yap)
- Konuşmayı her kelimenin zamanıyla birlikte yazıya dök (faster-whisper) ve duraklamaları bul (FFmpeg).
- Remotion'da projeyi oluştur: 1080x1920, videomun fps'inde, render --scale=2 ile.
- Kurgunun kısa bir planını yaz (her cümlede ne olacağı) ve plan.md olarak kaydet. Tüm ajanlar bu planı okur.

AJANLAR (her görev için bir alt ajan; her biri yalnızca kendi dosyasına dokunur)
1. KESMELER: duraklamaları ve tekrarlanan cümleleri çıkarır (son iyi deneme kalır). Kalan parçaların listesini teslim eder.
2. ALTYAZI: kelime kelime, [YAZI TİPİN] fontunda, beyaz, her cümlede bir kelime vurgulu. Aynı anda az kelime, asla yüzün üstünde değil.
3. ZOOM: her kesmede farklı bir kadraj (1,00 ile 1,18 arasında) ve güçlü kelimelerde hızlı bir yaklaşma.
4. SES: orijinal sesim, sadece seviyesi dengelenmiş. Her girişte kısa bir efekt (whoosh, pop, tık). Klasörde müzik varsa düşük kalsın ve ben konuşurken daha da kısılsın.
5. RENK: sadece altyazının ve vurguların rengiyle ilgilenir. Vurgu rengi: [RENGİN], tüm videoda aynı ve görüntünün üzerinde her zaman okunaklı.
6. PARÇALAR: söylediklerimle bağlantılı 3–5 motion anı: başın arkasında dev kelime (MediaPipe ile kişi kesimi), kart, liste veya sayı. Ekranda aynı anda tek parça.
7. İNCELEME: her cümleden bir kare alır, tek tek bakar ve kesilmiş metni, yüzün üstündeki altyazıyı, üst üste binen parçayı ve zamanlaması kaymış sesi işaretler. Düzeltmesi için doğru ajana geri gönderir.

SIRA
- Önce KESMELER: her şey yeni zamanlara bağlı.
- Sonra ALTYAZI, ZOOM, SES, RENK ve PARÇALAR, aynı anda.
- En son İNCELEME, sorun kalmayana kadar tekrarlayarak.
- Her ajan bitirdiğinde bana tek satırda ne yaptığını bildir.

KURALLAR
- Her şey deterministik: Math.random yok.
- Transform değerlerini 2 ondalık basamağa yuvarla.
- Ben görmeden final render alma: Remotion Studio'yu aç ve beni çağır.
- Onayımdan sonra final render H.264 (CRF 12). Dosyanın nerede olduğunu söyle.
```
