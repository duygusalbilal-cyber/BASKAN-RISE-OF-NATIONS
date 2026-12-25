// Oyunun bütün metin ve tanım tabloları. Bina sayıları C++ motorundan okunur (engine/ulke.cpp).
export const K = { MAHALLE: 1, APARTMAN: 2, REZIDANS: 3, MARKET: 4, KAFE: 5, RESTORAN: 6, GALERI: 7, AVM: 8, CIFTLIK: 9, SERA: 10, MADEN: 11, FABRIKA: 12, TERMIK: 13, GUNES: 14, RUZGAR: 15, NUKLEER: 16, SU: 17, OTEL: 18, MUZE: 19, GAR: 20, EMLAK: 21, IS: 22, BANKA: 23, TEKNO: 24, HOLDING: 25, OKUL: 26, UNI: 27, HASTANE: 28, KARAKOL: 29, ITFAIYE: 30, PARK: 31, STADYUM: 32, SARAY: 33, MECLIS: 34, ASKERI: 35, KULE: 36, UZAY: 37, LIMAN: 38, HAVA: 39, CAMI: 40 };
/** id = motordaki bina numarası */
export const BINA = [null,
  { id: 'mahalle', ad: 'Mahalle', cat: 'konut', ik: 'house', d: 'Bahçeli evler. İlk vatandaşların buraya yerleşir.' },
  { id: 'apartman', ad: 'Apartmanlar', cat: 'konut', ik: 'building', d: 'Orta yoğunlukta, balkonlu konut blokları.' },
  { id: 'rezidans', ad: 'Rezidans Kuleleri', cat: 'konut', ik: 'building-2', d: 'Az yerde çok insan: şehrin silueti yükselir.', tek: 'yuksek' },
  { id: 'market', ad: 'Market', cat: 'ticaret', ik: 'shopping-basket', d: 'Mahallenin alışverişi. Nüfus arttıkça kazanır.' },
  { id: 'kafe', ad: 'Kafe', cat: 'ticaret', ik: 'coffee', d: 'Kahve kokusu insanları sokağa çeker.' },
  { id: 'restoran', ad: 'Restoran', cat: 'ticaret', ik: 'utensils', d: 'Teraslı mutfak. Hem halk hem turist sever.' },
  { id: 'galeri', ad: 'Oto Galeri', cat: 'ticaret', ik: 'car', d: 'Geliri yükselen halk yeni araba ister.' },
  { id: 'avm', ad: 'AVM', cat: 'ticaret', ik: 'shopping-bag', d: 'Şehrin en kalabalık noktası.' },
  { id: 'ciftlik', ad: 'Çiftlik', cat: 'uretim', ik: 'wheat', d: 'Tarla, ahır ve silo. Ülkenin sofrası.' },
  { id: 'sera', ad: 'Akıllı Sera', cat: 'uretim', ik: 'sprout', d: 'Yıl boyu ürün veren cam tesis.', tek: 'sera' },
  { id: 'maden', ad: 'Maden', cat: 'uretim', ik: 'pickaxe', d: 'Fabrikaların ham maddesi buradan çıkar.' },
  { id: 'fabrika', ad: 'Fabrika', cat: 'uretim', ik: 'factory', d: 'Ham maddeyi mamule çevirir; fazlası ihraç edilir.' },
  { id: 'termik', ad: 'Termik Santral', cat: 'enerji', ik: 'flame', d: 'Ucuz ve güçlü ama havayı kirletir.' },
  { id: 'gunes', ad: 'Güneş Tarlası', cat: 'enerji', ik: 'sun', d: 'Temiz enerji, düşük bakım.' },
  { id: 'ruzgar', ad: 'Rüzgâr Santrali', cat: 'enerji', ik: 'wind', d: 'Dev kanatlar sessizce para biriktirir.' },
  { id: 'nukleer', ad: 'Nükleer Santral', cat: 'enerji', ik: 'atom', d: 'Tek başına bir şehri aydınlatır.', tek: 'nukleer' },
  { id: 'su', ad: 'Su Arıtma', cat: 'enerji', ik: 'droplets', d: 'Musluklardan temiz su akar.' },
  { id: 'otel', ad: 'Otel', cat: 'turizm', ik: 'hotel', d: 'Turist getirir, döviz bırakır.' },
  { id: 'muze', ad: 'Müze ve Opera', cat: 'turizm', ik: 'landmark', d: 'Kültür, itibar ve mutlu vatandaşlar.' },
  { id: 'gar', ad: 'Merkez Gar', cat: 'turizm', ik: 'train-front', d: 'Hızlı tren şehri ülkeye bağlar, havayı temizler.' },
  { id: 'emlak', ad: 'Emlak Ofisi', cat: 'ticaret', ik: 'key-round', d: 'Şehir büyüdükçe kiralar artar.' },
  { id: 'is', ad: 'İş Merkezi', cat: 'ticaret', ik: 'briefcase', d: 'Beyaz yakalılar için ofis katları.' },
  { id: 'banka', ad: 'Banka', cat: 'ticaret', ik: 'banknote', d: 'Paranın parayı çektiği yer.' },
  { id: 'tekno', ad: 'Teknoloji Parkı', cat: 'uretim', ik: 'cpu', d: 'Teknoloji ürünü ve bilim puanı üretir.', tek: 'dijital' },
  { id: 'holding', ad: 'Holding Kulesi', cat: 'ticaret', ik: 'gem', d: 'Bir zamanlar patronluğunu yaptığın kule, şimdi ülkenin markası.' },
  { id: 'okul', ad: 'Okul', cat: 'kamu', ik: 'school', d: 'Eğitimli nüfus daha çok kazanır.' },
  { id: 'uni', ad: 'Üniversite', cat: 'kamu', ik: 'graduation-cap', d: 'Ar-Ge puanının ana kaynağı.' },
  { id: 'hastane', ad: 'Hastane', cat: 'kamu', ik: 'hospital', d: 'Sağlıklı halk, mutlu halk.' },
  { id: 'karakol', ad: 'Emniyet', cat: 'kamu', ik: 'shield', d: 'Sokaklarda güven.' },
  { id: 'itfaiye', ad: 'İtfaiye', cat: 'kamu', ik: 'siren', d: 'Yangınlar büyümeden söner.' },
  { id: 'park', ad: 'Park', cat: 'kamu', ik: 'trees', d: 'Şehrin akciğeri; çevresini güzelleştirir.' },
  { id: 'stadyum', ad: 'Millî Stadyum', cat: 'kamu', ik: 'trophy', d: 'Doksan dakika boyunca tek yürek.' },
  { id: 'saray', ad: 'Başkanlık Köşkü', cat: 'devlet', ik: 'crown', d: 'Ülkenin kalbi. Her şey burada başlar.' },
  { id: 'meclis', ad: 'Meclis', cat: 'devlet', ik: 'gavel', d: 'Yasa çıkarmak için gerekir. Nüfuz kazandırır.' },
  { id: 'askeri', ad: 'Askerî Üs', cat: 'devlet', ik: 'shield-half', d: 'Caydırıcılık barışın sigortasıdır.' },
  { id: 'kule', ad: 'Seyir Kulesi', cat: 'devlet', ik: 'radio-tower', d: 'Ülkenin simgesi: herkes tepesinden fotoğraf çeker.', tek: 'mega' },
  { id: 'uzay', ad: 'Uzay Üssü', cat: 'devlet', ik: 'rocket', d: 'Bayrağın yıldızlara ulaşsın.', tek: 'uzay' },
  { id: 'liman', ad: 'Liman', cat: 'turizm', ik: 'anchor', d: 'Depo kapasitesi ve ihracat. Kıyıdaki rıhtıma kurulur.', kiyi: 81 },
  { id: 'hava', ad: 'Havaalanı', cat: 'turizm', ik: 'plane', d: 'Uçaklar turist ve itibar taşır. Kıyıdaki dolguya kurulur.', kiyi: 82 },
  { id: 'cami', ad: 'Cami', cat: 'kamu', ik: 'cami', d: 'Kubbesi ve minareleriyle mahallenin huzur köşesi. Beş vakit ezanı buradan dinle.' },
];
export const KAT = [['konut', 'Konut', 'house'], ['ticaret', 'Ticaret', 'store'], ['uretim', 'Üretim', 'factory'], ['enerji', 'Enerji, su', 'zap'], ['kamu', 'Kamu', 'heart-pulse'], ['turizm', 'Turizm, ulaşım', 'plane'], ['devlet', 'Devlet', 'landmark']];
export const MAL = [{ ad: 'Gıda', ik: 'wheat', p: .012 }, { ad: 'Ham madde', ik: 'pickaxe', p: .022 }, { ad: 'Mamul', ik: 'package', p: .055 }, { ad: 'Teknoloji', ik: 'cpu', p: .24 }];
export const GRUP = [{ ad: 'İşçiler', ik: 'hard-hat', w: 30 }, { ad: 'İş dünyası', ik: 'briefcase', w: 16 }, { ad: 'Çevreciler', ik: 'leaf', w: 14 }, { ad: 'Gençler', ik: 'headphones', w: 22 }, { ad: 'Emekliler', ik: 'armchair', w: 18 }];
export const MUTLU = [['Konut', 'house'], ['İş', 'briefcase'], ['Sağlık', 'heart-pulse'], ['Eğitim', 'graduation-cap'], ['Güvenlik', 'shield'], ['Eğlence', 'party-popper'], ['Çevre', 'leaf'], ['Vergiler', 'receipt'], ['Elektrik ve su', 'zap'], ['Gıda', 'wheat'], ['Hayat pahalılığı', 'trending-up'], ['Yasalar ve gündem', 'scroll-text']];

export const SEHIR = [
  { ad: 'Başkent', tip: 'baskent', d: 'Denizle dağın arasında kurulan ilk şehir.', plus: 'Dengeli', ik: 'crown' },
  { ad: 'Mercan Ada', tip: 'ada', d: 'Turkuaz koylar, palmiyeler ve bitmeyen yaz.', plus: 'Turizm +%70', ik: 'palmtree' },
  { ad: 'Demirtepe', tip: 'dag', d: 'Karlı zirvelerin eteğinde bir maden ve sanayi şehri.', plus: 'Ham madde +%80, sanayi +%40', ik: 'mountain-snow' },
  { ad: 'Altınkum', tip: 'col', d: 'Çölün ortasında güneşle çalışan bir teknoloji vahası.', plus: 'Güneş +%70, teknoloji +%60', ik: 'sun' },
];
export const BOLGE_AD = ['Kuzeybatı', 'Kuzey', 'Kuzeydoğu', 'Batı', 'Merkez', 'Doğu', 'Güneybatı', 'Güney', 'Güneydoğu'];

// ---- kuruluş ----
export const ILKE = [
  { id: 'sanayi', ad: 'Üretim', ik: 'factory', d: 'Fabrikalar %25 verimli, inşaat %15 ucuz.', fx: 'SEC2*1.25 COST*.85' },
  { id: 'ticaret', ad: 'Ticaret', ik: 'handshake', d: 'Dükkânlar %25 çok kazanır, ihracat %20 değerli.', fx: 'SEC0*1.25 EXP*1.2' },
  { id: 'bilim', ad: 'Bilim', ik: 'flask-conical', d: 'Ar-Ge %40 hızlı, teknoloji ürünleri %20 bol.', fx: 'SCI*1.4 TECH*1.2' },
  { id: 'refah', ad: 'Refah', ik: 'heart-handshake', d: 'Memnuniyet +5, turizm %25 canlı.', fx: 'HAPPY+5 TOUR*1.25' },
];
export const COGRAFYA = [{ id: 'kiyi', ad: 'Ilıman kıyı', ik: 'waves', d: 'Yeşil tepeler, geniş bir körfez.' }, { id: 'fiyort', ad: 'Kuzey fiyordu', ik: 'mountain-snow', d: 'Sarp zirveler, çam ormanları.' }, { id: 'akdeniz', ad: 'Güneşli yarımada', ik: 'sun', d: 'Kızıl tepeler, palmiyeler, uzun plajlar.' }];
export const UNVAN = ['Başkan', 'Cumhurbaşkanı', 'Başbakan', 'Kurucu Lider'];
export const DESEN = ['duz', 'yatay3', 'dikey3', 'yatay2', 'capraz', 'hac', 'ucgen', 'gunes'];
export const AMBLEM = ['yok', 'yildiz', 'hilal', 'gunes', 'dag', 'basak', 'cark', 'capa', 'agac', 'elmas', 'pusula'];
export const RENK = ['#c8102e', '#e4572e', '#f2a900', '#f4d35e', '#2e8b57', '#0f6b5c', '#1f6fb5', '#12305a', '#5b3a8c', '#8c1c3a', '#f7f4ec', '#1b1e23'];

// ---- şirketler ----
export const SEKTOR = [
  { ad: 'Perakende', ik: 'shopping-bag', oner: 'Çarşı', bedel: 24, d: 'Market, kafe, restoran, galeri ve AVM' },
  { ad: 'Tarım', ik: 'wheat', oner: 'Bereket Tarım', bedel: 20, d: 'Çiftlik ve sera' },
  { ad: 'Sanayi', ik: 'factory', oner: 'Demirok Sanayi', bedel: 60, d: 'Maden ve fabrika' },
  { ad: 'Enerji', ik: 'zap', oner: 'Işık Enerji', bedel: 55, d: 'Bütün santraller' },
  { ad: 'Turizm ve ulaşım', ik: 'plane', oner: 'Ufuk Grup', bedel: 140, d: 'Otel, müze, gar, liman, havaalanı' },
  { ad: 'Finans ve teknoloji', ik: 'cpu', oner: 'Atlas Holding', bedel: 90, d: 'Emlak, ofis, banka, teknoloji parkı, holding' },
];
export const CEO_AD = ['Selin Aksoy', 'Kaan Demirel', 'Defne Uluğ', 'Baran Tekin', 'Lale Korkut', 'Mert Saygın', 'Nehir Altay', 'Okan Yalçınkaya', 'Elif Taşdemir', 'Cem Arıkan', 'Zeynep Varol', 'Tuna Erkmen', 'Ada Gürsoy', 'Rüzgâr Tan', 'Ece Bilgin', 'Polat Sezer'];
export const CEO_HUY = [
  { ad: 'Vizyoner', d: 'Gelir +%22, seviye yükseltme %20 pahalı', g: 1.22, u: 1.2, h: 0 }, { ad: 'Tasarrufçu', d: 'Gelir +%10, seviye yükseltme %25 ucuz', g: 1.1, u: .75, h: 0 },
  { ad: 'Halkçı', d: 'Gelir +%8, memnuniyet +1,5', g: 1.08, u: 1, h: 1.5 }, { ad: 'Borsacı', d: 'Gelir +%12, hisse değeri +%20', g: 1.12, u: 1, h: 0, b: 1.2 }, { ad: 'Mühendis', d: 'Gelir +%15, Ar-Ge +%5', g: 1.15, u: 1, h: 0, s: 1.05 },
];
export const KADEME = ['Yerel', 'Ulusal', 'Bölgesel', 'Kıtasal', 'Küresel'];

// ---- kabine ----
export const BAKANLIK = [
  { ad: 'Maliye', ik: 'coins', d: 'Vergi tahsilatı' }, { ad: 'Sağlık', ik: 'heart-pulse', d: 'Hastane kapasitesi' }, { ad: 'Eğitim', ik: 'graduation-cap', d: 'Okullar ve Ar-Ge' }, { ad: 'İçişleri', ik: 'shield', d: 'Güvenlik ve afet' },
  { ad: 'Savunma', ik: 'shield-half', d: 'Caydırıcılık' }, { ad: 'Çevre ve Enerji', ik: 'leaf', d: 'Temiz hava, santral verimi' }, { ad: 'İmar ve Ulaşım', ik: 'construction', d: 'İnşaat hızı ve bedeli' }, { ad: 'Dışişleri', ik: 'globe', d: 'Nüfuz ve ihracat' },
];
export const BAKAN_AD = ['Nermin Ilgaz', 'Halil Yurdakul', 'Suna Berkay', 'Tarık Özgen', 'Meltem Doruk', 'İlhan Karaca', 'Aylin Soydan', 'Cevdet Malik', 'Gülce Ersoy', 'Orhan Beyazıt', 'Feride Çınar', 'Sarp Günay', 'Hande Uslu', 'Yavuz Tunalı', 'Berrin Akça', 'Kerem Solmaz', 'Nazlı Ergin', 'Doruk Şahinbey', 'İpek Savran', 'Levent Oral', 'Müge Tezcan', 'Tolga Barlas', 'Sevda Kırca', 'Emir Alacalı'];
export const BAKAN_HUY = [{ ad: 'Dürüst', d: 'Skandala karışmaz' }, { ad: 'Karizmatik', d: 'Memnuniyet +1' }, { ad: 'Tutumlu', d: 'Bakanlık gideri %20 az' }, { ad: 'Hırslı', d: 'Çabuk gelişir, skandal riski' }];

// ---- yasalar: destek = [işçi, iş dünyası, çevreci, genç, emekli] ----
export const YASA = [
  { id: 'asgari', ad: 'Asgari ücret artışı', ik: 'wallet', d: 'Ücretler yükselir, şirket kârı biraz düşer.', b: 12, s: [2, -2, 0, 1, 1], fx: 'WAGE*1.1 ALL*.96 HAPPY+3 GRP0+7 GRP1-7' },
  { id: 'saglik', ad: 'Ücretsiz sağlık', ik: 'heart-pulse', d: 'Hastane kapasitesi %30 artar, bütçeye yük bindirir.', b: 16, s: [2, -1, 0, 1, 2], fx: 'HEALTH*1.3 HAPPY+2 LAWCOST+.35 GRP4+7' },
  { id: 'burs', ad: 'Üniversite bursu', ik: 'graduation-cap', d: 'Eğitim %25 yaygınlaşır, Ar-Ge %10 hızlanır.', b: 14, s: [1, 0, 1, 2, 0], fx: 'EDU*1.25 SCI*1.1 LAWCOST+.25 GRP3+8' },
  { id: 'karbon', ad: 'Karbon vergisi', ik: 'leaf', d: 'Kirlilik azalır, sanayi yavaşlar.', b: 14, s: [-1, -2, 2, 1, 0], fx: 'ENV*1.45 SEC2*.9 GRP2+12 GRP1-6' },
  { id: 'serbest', ad: 'Serbest ticaret bölgesi', ik: 'ship', d: 'İhracat fiyatı %25 artar.', b: 15, s: [-1, 2, -1, 0, 0], fx: 'EXP*1.25 GRP1+8 GRP0-3' },
  { id: 'yerli', ad: 'Yerli üretim teşviki', ik: 'factory', d: 'Mamul ve ham madde %18 artar.', b: 13, s: [2, 1, -1, 0, 1], fx: 'GOODS*1.18 ORE*1.18 LAWCOST+.15 GRP0+5' },
  { id: 'dijital', ad: 'Dijital devlet', ik: 'smartphone', d: 'Bina giderleri %15 azalır, vergi kaçağı kapanır.', b: 18, s: [0, 1, 1, 2, -1], fx: 'UPK*.85 TAX*1.05 GRP3+5 GRP4-3' },
  { id: 'emekli', ad: 'Emeklilik reformu', ik: 'armchair', d: 'Emekli maaşları iyileşir.', b: 13, s: [1, -1, 0, -1, 2], fx: 'HAPPY+1.5 LAWCOST+.4 GRP4+13' },
  { id: 'toplu', ad: 'Ücretsiz toplu ulaşım', ik: 'bus', d: 'Hava temizlenir, sokaklar canlanır.', b: 15, s: [2, 0, 2, 2, 1], fx: 'ENV*1.2 HAPPY+2 SEC0*1.05 LAWCOST+.4' },
  { id: 'gece', ad: 'Gece ekonomisi', ik: 'moon-star', d: 'Dükkânlar geç saate kadar açık kalır.', b: 12, s: [-1, 2, -1, 2, -2], fx: 'SEC0*1.14 FUN*1.15 GRP3+6 GRP4-6' },
  { id: 'dortgun', ad: 'Dört günlük iş haftası', ik: 'calendar-days', d: 'Halk dinlenir, üretim biraz azalır.', b: 20, s: [2, -2, 1, 2, 1], fx: 'HAPPY+6 ALL*.94 GRP0+6 GRP1-8' },
  { id: 'nitelikli', ad: 'Nitelikli göç programı', ik: 'plane', d: 'Nüfus %40 hızlı artar, Ar-Ge %8 hızlanır.', b: 16, s: [-1, 2, 0, 1, -1], fx: 'GROW*1.4 SCI*1.08 GRP0-3' },
];

// ---- Ar-Ge ----
export const DAL = [['Ekonomi', 'trending-up'], ['Altyapı', 'construction'], ['Toplum', 'heart-pulse'], ['Gelecek', 'rocket']];
export const TEK = [
  { id: 'lojistik', dal: 0, ad: 'Lojistik ağı', b: 12, d: 'Dükkân geliri +%12', fx: 'SEC0*1.12' },
  { id: 'otomasyon', dal: 0, ad: 'Otomasyon', b: 45, r: 'lojistik', d: 'Mamul üretimi +%25', fx: 'GOODS*1.25 SEC2*1.1' },
  { id: 'fintek', dal: 0, ad: 'Finans teknolojisi', b: 130, r: 'otomasyon', d: 'Finans geliri +%20', fx: 'SEC5*1.2' },
  { id: 'marka', dal: 0, ad: 'Küresel markalar', b: 600, r: 'fintek', d: 'İhracat +%25, bütün şirketler +%8', fx: 'EXP*1.25 ALL*1.08' },
  { id: 'yapayzeka', dal: 0, ad: 'Yapay zekâ ekonomisi', b: 2600, r: 'marka', d: 'Bütün gelirler +%20', fx: 'ALL*1.2' },
  { id: 'insaat', dal: 1, ad: 'Hızlı inşaat', b: 14, d: 'İnşaat %35 hızlanır', fx: 'SPEED*1.35' },
  { id: 'yuksek', dal: 1, ad: 'Yüksek yapı mühendisliği', b: 48, r: 'insaat', d: 'Rezidans Kuleleri açılır, konut +%8', fx: 'HOUSE*1.08' },
  { id: 'sebeke', dal: 1, ad: 'Akıllı şebeke', b: 120, r: 'yuksek', d: 'Santraller +%20, tüketim −%8', fx: 'POWER*1.2 PUSE*.92' },
  { id: 'mega', dal: 1, ad: 'Mega projeler', b: 380, r: 'sebeke', d: 'Seyir Kulesi açılır, inşaat %10 ucuzlar', fx: 'COST*.9' },
  { id: 'nukleer', dal: 1, ad: 'Nükleer enerji', b: 900, r: 'mega', d: 'Nükleer Santral açılır, santraller +%10', fx: 'POWER*1.1' },
  { id: 'halksagligi', dal: 2, ad: 'Halk sağlığı', b: 16, d: 'Hastane kapasitesi +%20', fx: 'HEALTH*1.2' },
  { id: 'sera', dal: 2, ad: 'Akıllı tarım', b: 50, r: 'halksagligi', d: 'Akıllı Sera açılır, gıda +%15', fx: 'FOOD*1.15' },
  { id: 'toplumpol', dal: 2, ad: 'Toplum destekli güvenlik', b: 115, r: 'sera', d: 'Güvenlik +%25', fx: 'SAFE*1.25' },
  { id: 'kultur', dal: 2, ad: 'Kültür başkenti', b: 420, r: 'toplumpol', d: 'Turizm +%25, eğlence +%20', fx: 'TOUR*1.25 FUN*1.2' },
  { id: 'refah', dal: 2, ad: 'Refah toplumu', b: 1800, r: 'kultur', d: 'Memnuniyet +6', fx: 'HAPPY+6' },
  { id: 'dijital', dal: 3, ad: 'Dijital dönüşüm', b: 60, d: 'Teknoloji Parkı açılır, Ar-Ge +%10', fx: 'SCI*1.1' },
  { id: 'temizhava', dal: 3, ad: 'Yeşil teknoloji', b: 140, r: 'dijital', d: 'Kirlilik −%25', fx: 'ENV*1.33' },
  { id: 'savunma', dal: 3, ad: 'Savunma sanayii', b: 600, r: 'temizhava', d: 'Savunma +%35, teknoloji üretimi +%15', fx: 'DEF*1.35 TECH*1.15' },
  { id: 'kuantum', dal: 3, ad: 'Kuantum bilişim', b: 2200, r: 'savunma', d: 'Ar-Ge +%30, teknoloji +%25', fx: 'SCI*1.3 TECH*1.25' },
  { id: 'uzay', dal: 3, ad: 'Uzay programı', b: 6000, r: 'kuantum', d: 'Uzay Üssü açılır', fx: 'NUF*1.2' },
];

// ---- dünya (bütün ülkeler ve liderler kurgudur) ----
export const ULKE = [
  { ad: 'Norvalya', lider: 'Ingra Solheim', huy: 'Bilimci', lat: 58, lon: -20, f: ['yatay2', '#0f6b5c', '#f7f4ec', '#f4d35e', 'pusula'], g: 3, guc: 2100, buy: .016, rel: 18, fx: 'SCI*1.1', ek: 'Ar-Ge +%10', proje: 'Ortak araştırma istasyonu', pfx: 'SCI*1.15' },
  { ad: 'Kardelya', lider: 'Mirel Oldan', huy: 'Barışçıl', lat: 38, lon: 34, f: ['yatay3', '#2e8b57', '#f7f4ec', '#f2a900', 'basak'], g: 0, guc: 210, buy: .02, rel: 30, fx: 'FOOD*1.12', ek: 'Gıda +%12', proje: 'Bereket koridoru', pfx: 'FOOD*1.2 HAPPY+1' },
  { ad: 'Solmara', lider: 'Teo Valdera', huy: 'Neşeli', lat: 8, lon: -48, f: ['gunes', '#f2a900', '#e4572e', '#f7f4ec', 'gunes'], g: 0, guc: 360, buy: .021, rel: 25, fx: 'TOUR*1.12', ek: 'Turizm +%12', proje: 'Mavi yolculuk hattı', pfx: 'TOUR*1.2' },
  { ad: 'Varkand', lider: 'General Oskar Dren', huy: 'Sert', lat: 48, lon: 78, f: ['dikey3', '#1b1e23', '#8c1c3a', '#1b1e23', 'yildiz'], g: 1, guc: 2700, buy: .012, rel: -22, fx: 'ORE*1.15', ek: 'Ham madde +%15', proje: 'Demiryolu hattı', pfx: 'ORE*1.2 DEF*1.1', sert: 1 },
  { ad: 'Zefirya', lider: 'Sahra Emin', huy: 'Tüccar', lat: 18, lon: 58, f: ['capraz', '#f4d35e', '#0f6b5c', '#f4d35e', 'gunes'], g: 1, guc: 950, buy: .018, rel: 10, fx: 'POWER*1.1', ek: 'Santraller +%10', proje: 'Enerji hattı', pfx: 'POWER*1.15' },
  { ad: 'Meridya', lider: 'Adrien Kost', huy: 'Bankacı', lat: 26, lon: -8, f: ['capraz', '#12305a', '#f4d35e', '#f7f4ec', 'elmas'], g: 2, guc: 1650, buy: .015, rel: 12, fx: 'SEC5*1.1', ek: 'Finans +%10', proje: 'Ortak kalkınma bankası', pfx: 'SEC5*1.15' },
  { ad: 'Takoru', lider: 'Hana Mizoe', huy: 'Disiplinli', lat: 24, lon: 118, f: ['duz', '#f7f4ec', '#c8102e', '#c8102e', 'cark'], g: 3, guc: 3300, buy: .014, rel: 5, fx: 'TECH*1.12', ek: 'Teknoloji +%12', proje: 'Çip fabrikası', pfx: 'TECH*1.2 GOODS*1.08' },
  { ad: 'Boranya', lider: 'Vera Stanik', huy: 'Gururlu', lat: -28, lon: 24, f: ['ucgen', '#5b3a8c', '#f7f4ec', '#f2a900', 'dag'], g: 2, guc: 600, buy: .017, rel: -8, fx: 'SEC2*1.1', ek: 'Sanayi +%10', proje: 'Dağ tüneli', pfx: 'COST*.93', sert: 1 },
];

// ---- görevler: kurucudan dünya liderine ----
const b = (k, n, t, r, nf = 2) => ({ t, goal: n, now: g => g.sayi(k), r, nf, k });
export const GOREV = [
  { t: 'Başkanlık Köşkü\'nü kur', goal: 1, now: g => g.sayi(33), r: 10, nf: 2, k: 33, y: 'Bir ülke bir binayla başlar. Köşkü merkezde boş bir arsaya kur.' },
  { ...b(1, 2, 'İki Mahalle kur', 8), y: 'Vatandaş olmadan ülke olmaz. Önce evler.' },
  { ...b(9, 1, 'Çiftlik kur', 6), y: 'Halk sofraya ekmek ister.' },
  { ...b(4, 1, 'Market aç', 8), y: 'Eski mesleğini hatırla patron: ilk dükkânını aç.' },
  { t: 'Market gelirini 3 kez topla', goal: 3, now: g => g.S[g.I.COLL], r: 6, nf: 2, y: 'Binanın üstündeki paraya dokun.' },
  { t: '5 kez mesai yap', goal: 5, now: g => g.S[g.I.WORKS], r: 8, nf: 3, y: 'Alttaki MESAİ düğmesi kasaya hemen para koyar.' },
  { t: 'Nüfus 15 bin olsun', goal: 15, now: g => g.O[g.o.POP], r: 14, nf: 3, y: 'Konut ve iş arttıkça insanlar gelir.' },
  { ...b(17, 1, 'Su Arıtma tesisi kur', 12), y: 'Büyüyen şehir susar.' },
  { ...b(13, 1, 'Termik Santral kur', 15), y: 'Karanlıkta kalan şehir oy vermez.' },
  { t: 'Perakende şirketini kur', goal: 1, now: g => +!!g.m.sirket[0]?.ad, r: 18, nf: 4, git: 'sirket', y: 'Dükkânları tek marka altında topla.' },
  { t: 'Bir CEO işe al', goal: 1, now: g => g.m.sirket.filter(s => s?.ceo).length, r: 20, nf: 4, git: 'sirket', y: 'CEO olan sektörde para kendiliğinden kasaya girer.' },
  { ...b(26, 1, 'Okul aç', 16), y: 'Ar-Ge puanı okullardan gelir.' },
  { ...b(40, 1, 'Cami yap', 18, 5), y: 'Beş vakit ezan şehrine huzur versin.' },
  { t: 'İlk bakanını ata', goal: 1, now: g => g.m.bakan.filter(Boolean).length, r: 18, nf: 5, git: 'devlet', y: 'Tek başına ülke yönetilmez.' },
  { t: 'Bir teknoloji geliştir', goal: 1, now: g => g.m.tek.length, r: 25, nf: 5, git: 'arge', y: 'Hızlı inşaat iyi bir başlangıç.' },
  { ...b(28, 1, 'Hastane aç', 26, 4), y: 'Emekliler seni sevsin.' },
  { t: 'Yeni bir bölgeyi imara aç', goal: 2, now: g => g.bolgeSayisi(0), r: 30, nf: 5, git: 'bolge', y: 'Merkez daralıyor; sınırları genişlet.' },
  { ...b(12, 1, 'Fabrika kur', 30, 4), k: 12, y: 'Önce maden, sonra fabrika. Fazla mal ihraç edilir.' },
  { t: 'Nüfus 100 bin olsun', goal: 100, now: g => g.O[g.o.POP], r: 45, nf: 6 },
  { ...b(34, 1, 'Meclis\'i aç', 50, 6), y: 'Yasalar burada oylanır.' },
  { t: 'Bir yasa çıkar', goal: 1, now: g => g.m.yasa.length, r: 40, nf: 5, git: 'meclis' },
  { t: 'Bir ülkede elçilik aç', goal: 1, now: g => g.m.ulke.filter(u => u.el).length, r: 45, nf: 6, git: 'dunya', y: 'Dünya haritasında dostlarını seç.' },
  { t: 'Ticaret anlaşması imzala', goal: 1, now: g => g.m.ulke.filter(u => u.ti).length, r: 60, nf: 6, git: 'dunya' },
  { t: 'Bir binayı 3. seviyeye çıkar', goal: 3, now: g => g.enYuksek(), r: 60, nf: 5 },
  { ...b(18, 2, 'İki Otel aç', 90, 6), y: 'Turist parası tatlıdır.' },
  { t: 'Memnuniyeti 70\'e çıkar', goal: 70, now: g => g.S[g.I.HAPPY], r: 90, nf: 8 },
  { t: 'Seçim kazan', goal: 1, now: g => g.m.secim.kazan, r: 150, nf: 15, git: 'devlet', y: 'Sandık dört yılda bir gelir.' },
  { ...b(27, 1, 'Üniversite kur', 110, 6) },
  { t: 'Bir şirketini halka arz et', goal: 1, now: g => g.m.sirket.filter(s => s?.halk > 0).length, r: 140, nf: 8, git: 'sirket' },
  { t: 'İkinci şehrini kur', goal: 2, now: g => g.sehirSayisi(), r: 200, nf: 12, git: 'sehir' },
  { ...b(38, 1, 'Liman kur', 180, 8) },
  { ...b(32, 1, 'Millî Stadyum\'u aç', 200, 8) },
  { t: 'Nüfus 500 bin olsun', goal: 500, now: g => g.O[g.o.POP], r: 320, nf: 10 },
  { ...b(3, 2, 'İki Rezidans Kulesi dik', 350, 8) },
  { ...b(24, 1, 'Teknoloji Parkı kur', 350, 8) },
  { t: 'Bir ülkeyle ittifak kur', goal: 1, now: g => g.m.ulke.filter(u => u.it).length, r: 420, nf: 12, git: 'dunya' },
  { t: 'Kalkınma yarışı kazan', goal: 1, now: g => g.m.yarisKazan, r: 450, nf: 12, git: 'dunya' },
  { ...b(39, 1, 'Havaalanı aç', 600, 10) },
  { ...b(36, 1, 'Seyir Kulesi\'ni dik', 700, 12) },
  { t: 'Dünya sıralamasında ilk 5\'e gir', goal: 1, now: g => +(g.sira() <= 5), r: 900, nf: 12, git: 'dunya' },
  { t: 'Nüfus 2 milyon olsun', goal: 2000, now: g => g.O[g.o.POP], r: 1200, nf: 15 },
  { ...b(25, 1, 'Holding Kulesi\'ni dik', 1500, 15) },
  { ...b(16, 1, 'Nükleer Santral kur', 1600, 15) },
  { t: 'Dört şehri de kur', goal: 4, now: g => g.sehirSayisi(), r: 2500, nf: 20, git: 'sehir' },
  { ...b(37, 1, 'Uzay Üssü\'nü kur', 6000, 30) },
  { t: 'Dünyanın en güçlü ülkesi ol', goal: 1, now: g => +(g.sira() === 1), r: 12000, nf: 50, git: 'dunya' },
];
export const BASARIM = [
  ['Kurucu', 'Ülkeni kur', g => g.sayi(33) > 0], ['Kalabalık', '1 milyon nüfus', g => g.O[g.o.POP] >= 1000], ['Yeşil ülke', 'Çevre puanı en üstte, 200 bin nüfus', g => g.O[g.o.POP] >= 200 && g.O[g.o.H + 6] >= 8],
  ['Borçsuz', 'Bir borcun tamamını kapat', g => g.m.borcKapat > 0], ['Halkın sevgilisi', 'Memnuniyet 85', g => g.S[g.I.HAPPY] >= 85], ['Üç dönem', 'Üç seçim kazan', g => g.m.secim.kazan >= 3],
  ['Reformcu', 'Altı yasa yürürlükte', g => g.m.yasa.length >= 6], ['Mucit', 'On teknoloji', g => g.m.tek.length >= 10], ['Diplomat', 'Dört ticaret anlaşması', g => g.m.ulke.filter(u => u.ti).length >= 4],
  ['Borsa kurdu', 'Hisse alım satımından kâr et', g => g.m.borsaKar > 0], ['İnşaatçı', 'Kırk bina', g => g.toplamBina() >= 40], ['Yıldızlara', 'Uzay Üssü', g => g.sayi(37) > 0],
];
export const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const BR = [[1e12, 'Kt'], [1e9, 'Kn'], [1e6, 'Tn'], [1e3, 'Mr'], [1, 'Mn'], [1e-3, 'Bin']];
const say = (x, d) => (Math.floor(x * 10 ** d + 1e-9) / 10 ** d).toLocaleString('tr-TR', { maximumFractionDigits: d });
/** Milyon ₺ cinsinden para */
export function para(x) { if (!Number.isFinite(x)) return '₺0'; const s = x < 0 ? '−' : ''; x = Math.abs(x); for (const [v, n] of BR) if (x >= v) { const q = x / v; return `${s}₺${say(q, q < 10 ? 2 : q < 100 ? 1 : 0)} ${n}`; } return `${s}₺${Math.floor(x * 1e6 + 1e-6).toLocaleString('tr-TR')}`; }
/** Bin kişi cinsinden nüfus */
export function kisi(x) { return x >= 1e3 ? say(x / 1e3, x < 1e4 ? 2 : 1) + ' milyon' : Math.round(x * 1e3).toLocaleString('tr-TR'); }
export const yuz = (x, d = 0) => '%' + x.toLocaleString('tr-TR', { maximumFractionDigits: d });
export const num = (x, d = 0) => x.toLocaleString('tr-TR', { maximumFractionDigits: d });
