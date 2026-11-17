# Videonu Düzenleyen Ajanlar

> Kaynak: Marcos Levi · [levilab.site](https://levilab.site/guias/agentes.pdf) · @marcoslevic — ücretsiz materyal (Claude Code · Remotion).
> Bu dosya orijinal Portekizce rehberin Türkçe çevirisidir.

Videodaki editör gerçek değil, ama kurgu gerçek. Her ajanın ne yaptığı, Claude Code'a yapıştırılacak prompt ve düzeltmelerin nasıl isteneceği.

---

## 00 — Başlamadan önce: Var olmayan bir editör

Videoda on ajan, bir editörün içinde birkaç saniyede koca bir kurguyu tamamlıyor. O editör sadece video için tasarlandı: gerçekte yok. Gerçek olan, içinde görünen kurgu. Kesmeler, altyazılar, zoom'lar, efektler ve motion parçaları benim gerçek bir videoma ait ve ekrandaki her ajan, Claude'un o kurguda yaptığı bir iş.

Claude Code bir işi gerçekten ajanlara bölebiliyor: her biri bir parçayla ilgileniyor ve birbirine bağlı olmayanlar aynı anda çalışıyor. Bu rehber, bunu kendi videon için nasıl isteyeceğini gösteriyor.

> **Dürüst olmak gerekirse**
> Senin ekranında renkli imleçler görünmez. Claude'un her ajanın neyi bitirdiğini bildirdiğini görürsün, ardından video incelemen için açılır. İlk versiyon iyi çıkar ama mükemmel değil: 2–4 düzeltme isteği bekle (bkz. [03 — Düzeltmeler](#03--düzeltmeler-beğenmedin-mi-tekrar-iste)).

### Neye ihtiyacın var

| Öğe | Ne işe yarar |
|---|---|
| **Claude Code** | Kurguyu yapan ve ajanları koordine eden. Claude uygulaması (Code sekmesi) veya terminal, Pro ya da Max plan. |
| **Videon** | Dikey, kameraya konuştuğun, çekebildiğin en iyi kalitede. Sadece ona ait bir klasöre koy. |
| **Ses efektleri** | Whoosh, pop, tık, tuş sesi. Az ama iyi efektlerden oluşan bir klasör yeterli. |
| **Müzik (opsiyonel)** | Enstrümantal bir parça. Olmazsa video sadece ses ve efektlerle kalır. |
| **Node.js, Remotion ve FFmpeg** | Yoksa Claude kurar. Remotion bireyler ve küçük şirketler için ücretsiz. |

### Yol haritası

| # | Adım | Süre |
|---|---|---|
| 1 | Videoyu ve sesleri bir klasöre ayır | 5 dk |
| 2 | Prompt'u yapıştır ([02](#02--prompt-kopyala-ve-yapıştır)) ve Claude'un sorduklarını yanıtla | 5 dk |
| 3 | Ajanlar çalışır | Videonun uzunluğuna bağlı, yapay zekâ çalışırken |
| 4 | İncele, düzeltme iste ve render al ([03](#03--düzeltmeler-beğenmedin-mi-tekrar-iste) ve [04](#04--i̇nceleme-render-öncesi)) | 15 dk |

---

## 01 — Ajanlar: Kim ne yapıyor

Yedi görev var. Videoda üçünün ikişer ajanı olduğu için toplam on ediyor.

| Videoda | Ne yapar |
|---|---|
| **kesme-01 ve 02** | Duraklamaları ve hatalı denemeleri çıkarır, kalan parçaların listesini bırakır. Sonraki her şey bu zamanları kullanır. |
| **altyazı-01 ve 02** | Altyazıyı kelime kelime yazar ve her cümlenin vurgu kelimesini seçer. |
| **zoom-01** | Her kesmeye farklı bir kadraj verir ve güçlü kelimelerde yaklaşır. |
| **ses-01 ve 02** | Biri sesi ve müziği dengeler. Diğeri her girişe kısa bir efekt koyar. |
| **renk-01** | Sadece altyazı ve vurguların rengiyle ilgilenir. Videonun rengi çekildiği gibi kalır. |
| **parça-01** | Motion anlarını kurar: başın arkasındaki kelime, kart, sohbet, kapanış çağrısı (CTA). |
| **inceleme-01** | Kare kare bakar, kesilmiş ya da üst üste binmiş olanı bulur ve düzeltmesi için doğru ajana geri gönderir. |

**Neden bölmeli?**
Her ajan tek bir şeyle ilgilenir ve kendi işini kontrol eder. Birbirine bağlı olmayanlar aynı anda çalışır.

**Sıra önemli**
Önce kesmeler, çünkü her şeyin zamanlamasını değiştirirler. Sonra altyazı, zoom, ses ve parçalar birlikte. En son inceleme.

> **En önemli ajan sonuncusu**
> "Yapay zekâ ile yapılmış video" görüntüsünü ortadan kaldıran incelemedir: yüzün üstüne gelen altyazıyı, kesilmiş kelimeyi ve zamanlaması kaymış efekti sen görmeden yakalar.

*Videoda: her renkli etiket bir ajan; ortadaki "kayıt" her birinin az önce ne yaptığını listeliyor.*

---

## 02 — Prompt: Kopyala ve yapıştır

Claude Code'u videonun (ve varsa ses efektleri ile müziğin) bulunduğu klasörde aç ve aşağıdaki metni gönder. Köşeli parantez `[ ]` içindekileri değiştir.

Prompt ayrıca [`prompt.md`](./prompt.md) dosyasında da var.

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

---

## 03 — Düzeltmeler: Beğenmedin mi? Tekrar iste

Düzeltmeyi tek cümleyle iste ve işin kime ait olduğunu söyle. Sadece o ajan tekrar dokunur, geri kalanı olduğu gibi kalır.

| Ajan | Örnek istek |
|---|---|
| **Altyazı ve renk** | `altyazının vurgu rengini maviye çevir` |
| **Kesmeler** | `0:07'deki kesme kelimenin başını yemiş, biraz geri ver` |
| **Zoom** | `zoom çok güçlü, daha hafif yap` |
| **Ses** | `efektler çok yüksek, kıs. müzik de ben konuşurken kaybolmalı` |
| **Parçalar** | `0:12'deki parçayı kaldır, ekranda çok fazla şey oldu` |
| **İnceleme** | `tüm videoyu tekrar kontrol et ve bana her cümleden bir kare göster` |

**Her seferinde tek istek**
Bir sonrakini istemeden önce sonucu gör. Beş istek birden yeni bir videoya dönüşür ve iyi olanı kaybedersin.

**Kısa video mu? Ajansız da olur**
Ajan kullanmak Claude planından daha fazla harcar. 30 saniyeye kadar bir videoda "her görev için bir alt ajan" ifadesini "bu sırayla kendin yap" ile değiştir.

---

## 04 — İnceleme: Render öncesi

Ajanlar bitirdi ve video Remotion Studio'da açıldı. Final render'dan önce bu hızlı kontrolü yap.

1. **Baştan sona sesli izle.** Seni rahatsız eden her şeyin saniyesini not et ve düzeltmeleri yazılı iste ([03](#03--düzeltmeler-beğenmedin-mi-tekrar-iste)).
2. **En yaygın üç hatayı kontrol et:** yüzün üstündeki altyazı, bir kesmede kesilmiş kelime ve zamanlaması kaymış ses efekti.
3. **Final render'ı iste.** Claude, yüksek kalitedeki dosyanın nerede olduğunu söyler.

**Yap**
Videonun rengini çekildiği gibi bırak. Kurgunun karakterini altyazı, zoom, ses ve parçalar verir.

**Kaçın**
Ekranda aynı anda çok fazla şeyden. Her seferinde tek parça, altyazıda az kelime ve efektler arasında sessizlik.

> **Bir yerde takıldın mı?**
> (Orijinal yazara) Instagram'dan @marcoslevic'e DM at. Bu rehberle bir video paylaşırsan etiketle, görmek istiyor.
