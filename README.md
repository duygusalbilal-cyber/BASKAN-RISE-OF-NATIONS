# BAŞKAN: RISE OF NATIONS

Bir zamanlar patrondun. Şimdi bir ülkenin kaderi senin ellerinde.

Tarayıcıda, telefonda ve bilgisayarda oynanan 3B ülke kurma ve yönetme oyunu. Oyna: https://duygusalbilal-cyber.github.io/BASKAN-RISE-OF-NATIONS/

[Patron Ol](https://github.com/duygusalbilal-cyber/patron-ol) altyapısının (Three.js + C++/WebAssembly) üstüne kurulmuş ayrı bir projedir.

## Dosyalar

- `engine/ulke.cpp`: ülke simülasyonu (nüfus, iş, enerji, su, mallar, vergi, enflasyon, mutluluk, seçim anketi). `engine/textures.cpp`: dokuları cihazda üretir.
- `js/oyun.js`: şirketler, kabine, meclis, Ar-Ge, diplomasi, seçim, görevler, kayıt. `js/olay.js`: kararlar ve afetler. `js/veri.js`: bütün metin ve tanımlar.
- `js/ezan.js`: beş vakit ezan. Vakitler Aladhan (Diyanet yöntemi), kayıtlar YouTube oynatıcısıyla; depoda ses dosyası yoktur.
- `js/sahne.js`: 3B sahne, ışık, kamera. `js/arazi.js`: arazi, deniz, yollar. `js/yaka.js`: karşı yaka ve köprü. `js/yansima.js`: su ve ıslak yol yansıması. `js/trafik.js`: araçlar, yayalar, tren, gemiler. `js/post.js`: sinematik görüntü. `js/binalar.js`, `js/binalar-temel.js`: bina modelleri. `js/kure.js`: dünya küresi.
- `js/main.js`, `js/panel.js`, `js/kurulus.js`, `css/oyun.css`: arayüz.

## Derleme ve sınama

    engine/build.sh              # clang ve lld gerekir
    node test/denge.mjs 120      # 120 dakikalık oyunu yapay oyuncuyla oynatır
    python3 -m http.server 8080  # yerelde aç

`main` dalına her gönderimde GitHub Actions motoru derler, sınar ve siteyi yayınlar.

## Lisanslar

Three.js (MIT), Lucide simgeleri (ISC), Barlow ve Cinzel yazı tipleri (OFL). Oyundaki bütün ülkeler ve liderler kurgudur.
