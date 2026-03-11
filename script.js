// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum Dolaşım 3. Döngü 25-26)
// NOT: PDF'te belirtildiği üzere doğru cevaplar A şıkkı olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "Kronik öksürükte ampirik tedavi ile ilgili aşağıdakilerden hangisi öncelikle önerilmez?",
    "options": [
      "Antihistaminikler",
      "Inhale kortikosteroid",
      "Montelukast",
      "Antitussif ajanlar",
      "Nöromodülatörler (gabapentin, pregabalin)"
    ],
    "correctAnswer": "Antihistaminikler"
  },
  {
    "qNumber": "2",
    "question": "Aşağıdakilerden hangisi sigara bırakma tedavisinde kullanılan bupropion kullanımı için kesin kontrendikasyondur?",
    "options": [
      "Anoreksia nervoza",
      "Laktasyon",
      "Obesite",
      "Hipertansiyon",
      "Reflü"
    ],
    "correctAnswer": "Anoreksia nervoza"
  },
  {
    "qNumber": "3",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 44 yaşında erkek hasta başvuruyor. Daha önce 5 kez bırakma girişimi olmuş ve en uzun 1gün içmemiş. Hastanın son 10 yıldır günde 10 adet sigara içiyormuş. İlk sigarasını sabah uyandıktan 1 saat sonra içiyormuş. Son 1yıldır HT (Beta blokör kullanıyor ve tam diş protezi varmış. Özgeçmişinde ve laboratuvarında patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Sigarayı birden bıraktıktan sonra Nikotin bandı 14mg başlardım",
      "Bupropion başlar sigara sayısını kademeli azaltırdım",
      "Psikiyatri bölümünden konsültasyon ister kademeli azaltırdım",
      "Vareniklin başlar sigara sayısını kademeli azaltırdım",
      "Nikotin sakızı 2mg başlar sigara sayısını kademeli azaltırdım"
    ],
    "correctAnswer": "Sigarayı birden bıraktıktan sonra Nikotin bandı 14mg başlardım"
  },
  {
    "qNumber": "4",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 24 yaşında erkek hasta başvuruyor. Daha önce 3 kez bırakma girişimi olmuş ve en uzun 20 gün içmemiş. Hasta 6 yıldır günde 10 adet sigara içerken son 2aydır 30 adete çıkarmış. İlk sigarasını sabah uyandıktan sonraki ilk 5 dakika içinde içiyormuş. Özgeçmişinde bir kez intihar girişimi olmuş. Bu hastanın tedavisini nasıl planlarsınız?",
    "options": [
      "Öncelikle olarak psikiyatri konsültasyonu isterim",
      "Davranış Tedavisi+Nikotin sakızı 2mg/1 satte bir",
      "Davranış Tedavisi+Nikotin pastili 2mg/2 satte bir",
      "Sadece davranış tedavisi önerirdim",
      "Depresyonu da olduğundan bupropion başlardım"
    ],
    "correctAnswer": "Öncelikle olarak psikiyatri konsültasyonu isterim"
  },
  {
    "qNumber": "5",
    "question": "Aşağıdakilerden hangisi santral etkili antitüssiftir?",
    "options": [
      "Kodein",
      "Pentoksiverin",
      "Oksalamin",
      "Butamirat",
      "Levodropropizin"
    ],
    "correctAnswer": "Kodein"
  },
  {
    "qNumber": "6",
    "question": "Otuz yaşında ev hanımı olan kadın hasta günde 56 tane sigara içmekteymiş. Size gelmeden önce 3 kez denemiş ancak 1 gün bırakabilmiş. Tekrar başlama nedeni aşırı sigara içme isteği ve moral bozukluğuymuş. Önümüzdeki 15 gün içerisinde bırakmak istiyormuş. Bu hastanın tedavisini nasıl planlarsınız?",
    "options": [
      "Öncelikle psikiyatri konsültasyonu isterim",
      "Bupropion+davranış tedavisi başlarım",
      "Davranış tedavisi +nikotin bandı yüksek doz",
      "Hastaya sadece davranış tedavisi uygulardım",
      "Herhangi bir müdahale yapmazdım"
    ],
    "correctAnswer": "Öncelikle psikiyatri konsültasyonu isterim"
  },
  {
    "qNumber": "7",
    "question": "Aşağıdakilerden hangisi Akciğer kanserinin yapısal semptomlarındandır?",
    "options": [
      "Ateş",
      "Dispne",
      "Hemoptizi",
      "Göğüs ağrısı",
      "Venöz dolgunluk"
    ],
    "correctAnswer": "Ateş"
  },
  {
    "qNumber": "8",
    "question": "Meslek hastalıkları tanımı içerisinde olmayan faktör aşağıdakilerden hangisidir?",
    "options": [
      "Etki- tepki bağının olmaması",
      "Kişiye özgü hastalık oluşturması",
      "Zararlı bir etkenin ortamda olması",
      "Neden sonuç bağının olması",
      "Çalışılan işle bağıntılı olması"
    ],
    "correctAnswer": "Etki- tepki bağının olmaması"
  },
  {
    "qNumber": "9",
    "question": "Aşağıdakilerden hangisi direkt pulmoner irritandır?",
    "options": [
      "Hidrojen klorür",
      "Azot",
      "Helyum",
      "Neon",
      "Karbonmonoksit"
    ],
    "correctAnswer": "Hidrojen klorür"
  },
  {
    "qNumber": "10",
    "question": "Bronşektazi için hangisi doğrudur?",
    "options": [
      "Romatoid artritin akciğer tutulumunda bronşektazi görülebilir",
      "Tubuler bronşektazide akciğerin ciddi yapısal hasarı olabilir",
      "Variköz bronşektazide en sık semptom yan ağrısı olabilir",
      "Kistik bronşektazide en sık semptom kuru ökrüsürük olabilir",
      "Kistik bronşektazi en sık üst lopları tutabilir"
    ],
    "correctAnswer": "Romatoid artritin akciğer tutulumunda bronşektazi görülebilir"
  },
  {
    "qNumber": "11",
    "question": "Tütün bağımlılığı sendromunun tedavisinde kullanılan Bupropion için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Başlangış dozu 3 gün tok karnına tek doz 150mg tablettir",
      "Başlangış dozu 3 gün tok karnına tek doz 250mg tablettir",
      "Başlangış dozu 3 gün tok karnına tek doz 350mg tablettir",
      "Başlangış dozu 3 gün tok karnına tek doz 600mg tablettir",
      "Başlangış dozu 3 gün tok karnına çift doz 150mg tablettir"
    ],
    "correctAnswer": "Başlangış dozu 3 gün tok karnına tek doz 150mg tablettir"
  },
  {
    "qNumber": "12",
    "question": "Aşağıda sıralanan radyografik özelliklerden yanlış eşleşen şıkkı işaretleyiniz?",
    "options": [
      "Pnömoni -- Westernmark işareti",
      "KOAH -- Diyafragmalarda düzleşme",
      "Plevral sıvı --- Kostofrenik sinüs küntleşmesi",
      "Sarkoidoz --- Bilateral hiler adenopati",
      "Pulmoner emboli --- Lineer atelektazi"
    ],
    "correctAnswer": "Pnömoni -- Westernmark işareti"
  },
  {
    "qNumber": "13",
    "question": "Subklavien kanül işleminden sonra başlayan ve giderek artan nefes darlığı nedeniyle akciğer grafisi alınan hastada sağda orta zona kadar yükselen plevral sıvı saptandı. Torasentezle örneklenen sıvının kırmızı görünümde olduğu ve sıvıda mononükleer hücre oranının %35 ve polimorfonüveli lökosit oranının %65 olduğu ve albümin gradientinin 0.9 olduğu saptandı. Sıvı hematokriti /serum hematokriti %70 bulunan olguda en olası tanı hangisidir?",
    "options": [
      "Hemotoraks",
      "Renal yetmezlik işkili hipervolemi",
      "Hemorajik plevral sıvı",
      "Ampiyem",
      "Parapnömonik plevral sıvı"
    ],
    "correctAnswer": "Hemotoraks"
  },
  {
    "qNumber": "14",
    "question": "Nefes darlığı ile başvuran 25 yaşındaki erkek hastada sağ hemitoraksta masif plevral sıvı saptandı. Aşağıda verilenlerden hangisi bu hastada beklenen muayene bulguları arasında yer almaz?",
    "options": [
      "Sağ hemitorakta vibrasyon torasik artmıştır",
      "Trakea sola doğru deviyedir",
      "Sağ kostofrenik sinus kapalıdır",
      "Sağ hemitoraksta solunum sesleri azalmıştır",
      "Sağ hemitorakta perküsyonda matite alınır"
    ],
    "correctAnswer": "Sağ hemitorakta vibrasyon torasik artmıştır"
  },
  {
    "qNumber": "15",
    "question": "Nefes darlığı ve öksürmekle artan batıcı göğüs ağrısı şikayeti ile başvuran 21 yaşındaki erkek hastanın muayenesinde sağ hemitoraksda solunum sesleri azalmış alındı. Aynı bölgede perküsyonda hipersonorite saptanan bu olguda en muhtemel tanı hangisidir?",
    "options": [
      "Pnömotoraks",
      "Tüberküloz plörezi",
      "Lober pnömoni",
      "İdiopatik pulmoner fibrozis",
      "Kist hidatik"
    ],
    "correctAnswer": "Pnömotoraks"
  },
  {
    "qNumber": "16",
    "question": "Plevral sıvı radyolojisi ile ilgili olarak aşağıda verilen özeliklerden yanlışı işaretleyiniz?",
    "options": [
      "Sıvı tipik lober konsolidasyon şeklinde görülür",
      "Az miktarda <300 cc Sıvı PA grafide görülmeyebilir",
      "PA grafide açıklığı yukarı bakan parabol / damoze hattı izlenir",
      "PA grafide plevral sıvı diyafram sınırını siler",
      "Masif plevral sıvılar mediasteni karşı tarafa iter"
    ],
    "correctAnswer": "Sıvı tipik lober konsolidasyon şeklinde görülür"
  },
  {
    "qNumber": "17",
    "question": "Aşağıda verilenlerden hangisi yağ embolisinin özellikleri arasında yer almaz?",
    "options": [
      "Semptomlar genellikle bir haftadan sonra başlar",
      "Konfüzyon",
      "Akciğer grafisinde bilateral yaygın infiltrasyon",
      "Mukoza/cilt peteşiler",
      "Dispne"
    ],
    "correctAnswer": "Semptomlar genellikle bir haftadan sonra başlar"
  },
  {
    "qNumber": "18",
    "question": "Aşağıdakilerden hangisi pulmoner emboli klinik skorlamasında kullanılan Wells skorlaması kriterlerinden biri değildir?",
    "options": [
      "İleri yaş",
      "Taşikardi (>100/dk)",
      "DVT semptom ve bulgularının varlığı",
      "Alternatif tanı olmaması",
      "Hemoptizi varlığı"
    ],
    "correctAnswer": "İleri yaş"
  },
  {
    "qNumber": "19",
    "question": "75 yaşındaki erkek hasta ateş, nefes darlığı (solunum sayısı 32/dk) ile başvurdu. İncelemeler sonucu lober pnömoni tanısı konulan olgunun tedavisi için en uygun seçeneği işaretleyiniz?",
    "options": [
      "Amoksasilin+klavulanat ve makrolid başlayıp, yatırırım",
      "Amoksisilin başlayıp, ayaktan tedavi ederim",
      "Makrolid antibiyotik başlayıp, yatırırım",
      "Amoksasilin+klavulanat ve makrolid başlayıp, ayaktan tedavi ederim",
      "Levofloksasin başlar, ayaktan tedavi ederim"
    ],
    "correctAnswer": "Amoksasilin+klavulanat ve makrolid başlayıp, yatırırım"
  },
  {
    "qNumber": "20",
    "question": "Pnömonide aşağıdaki verilen durumların hangisinde radyografi normal olabilir?",
    "options": [
      "Lober pnömonide",
      "Dehidratasyonun varlığında",
      "Nötropenide",
      "Pneumocystis jiroveci pnömonisinde",
      "İlk 24 saatte"
    ],
    "correctAnswer": "Lober pnömonide"
  },
  {
    "qNumber": "21",
    "question": "Pnömoni hastasında mikrorganizma alt solunum yollarına en sık hangi mekanizma ile ulaşır?",
    "options": [
      "Mikroaspirasyon",
      "Makroaspirasyon",
      "latrojenik",
      "Komşuluk yoluyla yayılım",
      "Bakteriyemi"
    ],
    "correctAnswer": "Mikroaspirasyon"
  },
  {
    "qNumber": "22",
    "question": "Hangisi yoğun bakımda sık görülen tip 4 solunum yetmezliği nedeni ve mekanizmasını beraber içermektedir?",
    "options": [
      "Septik şok-Laktik asidoz",
      "Septik şok-Ketoasidoz",
      "Atelektazi-Surfaktan kaybı",
      "Pulmoner Emboli-Pefüzyon bozukluğu",
      "Pnömoni-V/P dengesizliği"
    ],
    "correctAnswer": "Septik şok-Laktik asidoz"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi alveoler hipoventilasyon nedenlerinden değildir?",
    "options": [
      "Pnömoni",
      "Santral sinir sistemi hastalıkları",
      "Nöromuskuler hastalıklar",
      "Obezite-hipoventilasyon",
      "Göğüs Duvarı Hastalıkları"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "24",
    "question": "ARDS ile ilgili hangisi yanlıştır?",
    "options": [
      "Tek taraflı infiltrasyon ağır ve yaygın ise ARDS tanımını karşılayabilir",
      "Patofizyolojik 3 evreden oluşur, eksudatif, proliferatif, fibrotik",
      "Mortalitesi çok yüksek bir solunum yetmezliği durumudur",
      "Asıl tedavi mekanik ventilasyon ve PEEP uygulamasıdır",
      "Görüntüleme yöntemi olarak akciğer grafisi tanıda yeterlidir"
    ],
    "correctAnswer": "Tek taraflı infiltrasyon ağır ve yaygın ise ARDS tanımını karşılayabilir"
  },
  {
    "qNumber": "25",
    "question": "Aşağıdakilerden hangisi noninvaziv mekanik ventilasyonun güçlü kanıt düzeyi ile önerildiği endikasyonlarından değildir?",
    "options": [
      "Astım",
      "KOAH alevlenme",
      "Akut kardiyojenik pulmoner ödem",
      "İmmunosupresif hastalar",
      "KOAH'lı hastaları mekanik ventilatörden ayırma dönemleri"
    ],
    "correctAnswer": "Astım"
  },
  {
    "qNumber": "26",
    "question": "Oksihemoglobin Disosiasyon Eğrisi'ni sağa kaydıran (affiniteyi azaltan) etkiler hangi şıkta doğru verilmiştir?\nI- Düşük pH\nII- Yüksek pH\nIII- Yüksek ısı\nIV- Yüksek CO2 seviyesi",
    "options": [
      "I-III-IV",
      "I-IV",
      "II - III",
      "I - III",
      "II-III-IV"
    ],
    "correctAnswer": "I-III-IV"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdaki hasta gruplarından hangisi non-invaziv ventilasyona en uygun aday değildir?",
    "options": [
      "Şiddetli pH düşüşü ve hemodinamik instabilitesi olan hastalar",
      "Akut hiperkapnik solunum yetmezliği olan KOAH hastaları",
      "Kalp yetmezliği sonucu gelişen akut pulmoner ödemli hastalar",
      "Postoperatif dönemde hafif solunum sıkıntısı olan hastalar",
      "Hafif-orta hiperkapni ile seyreden uyku apnesi hastaları"
    ],
    "correctAnswer": "Şiddetli pH düşüşü ve hemodinamik instabilitesi olan hastalar"
  },
  {
    "qNumber": "28",
    "question": "Kısa kan gazı analizinde hastada olası patolojiler nelerdir?\n(pH: 7.019, pCO2: 188.7, pO2: 99.2, HCO3: 47.5)\nI- Hiperkarbi\nII- Hipoksemi\nIII- Asidoz\nIV- Alkaloz",
    "options": [
      "I-III",
      "II - III",
      "I-II-III",
      "Yalnızca I",
      "II - III"
    ],
    "correctAnswer": "I-III"
  },
  {
    "qNumber": "29",
    "question": "Non-Invaziv mekanik ventilasyon (NIMV) ile İnvaziv mekanik ventilasyonu (IMV) karşılaştıran açıklamalardan hangisi veya hangileri doğrudur?\nI- NIMV yoğun bakımlarda kullanılmaz IMV kullanılır.\nII- NIMV de, IMV de maske ile uygulanır.\nIII- NIMV solunum yetmezliğinde kullanılmaz iken IMV solunum yetmezliğinde kullanılır.",
    "options": [
      "Hiç biri",
      "Hepsi",
      "II - III",
      "I - III",
      "Yalnız III"
    ],
    "correctAnswer": "Hiç biri"
  },
  {
    "qNumber": "30",
    "question": "20 y, Erkek Banyoya girdikten yarım saat sonra bilinçsiz bir şekilde bulunuyor. Kendi imkanları ile acil servisimize getiriliyor (1.5 s'lik mesafe), yolda şuurunda hafif bir iyileşme görülüyor. Acil servisimize getirildiğinde; Genel Durum: kötü, GKS: 11, Tansiyon: 90/60 mmHg, Diğer lab. ve sistem muayenelerinde özellik yok. Vakadaki en olası ön tanınız nedir?",
    "options": [
      "Karbonmonoksit Intoksikasyonu",
      "Pulmoner Emboli",
      "Astım atağı",
      "Pnömoni",
      "Pnömotoraks"
    ],
    "correctAnswer": "Karbonmonoksit Intoksikasyonu"
  },
  {
    "qNumber": "31",
    "question": "Aşağıdakilerden hangisi KOAH gelişiminde rol oynayan risk faktörleri arasında sayılamaz?",
    "options": [
      "Atopik bünye",
      "Alfa 1 Antitiripsin eksikliği",
      "Sigara içimi",
      "Çocuklukta akciğer gelişimini negatif yönde etkileyen faktörler",
      "Toz ve kimyasallara uzun süreli maruziyet"
    ],
    "correctAnswer": "Atopik bünye"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdakilerden hangisi restriktif solunum kusurunda görülebilecek anormalliklerden biri değildir?",
    "options": [
      "Rezidüel volüm artar",
      "FVC azalır",
      "Total akciğer kapasitesi azalır",
      "Akım volüm eğrisinin eğimi artar",
      "FEV1/FVC normaldir"
    ],
    "correctAnswer": "Rezidüel volüm artar"
  },
  {
    "qNumber": "33",
    "question": "Aşağıdakilerden hangisi çomak parmak sebebi değildir?",
    "options": [
      "Viral pnömoni",
      "Akciğer apsesi",
      "Bronşiektazi",
      "Siyanotik konjenital kalp hastalıkları",
      "Hepatik siroz"
    ],
    "correctAnswer": "Viral pnömoni"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdaki durumların hangisi influenzaya bağlı viral enfeksiyonun komplike hastalığa dönme riskini artırmaz?",
    "options": [
      "Erkek cinsiyet",
      "Gebeler",
      "65 yaş üstü olmak",
      "2 yaş altı olmak",
      "İmmün supresyon"
    ],
    "correctAnswer": "Erkek cinsiyet"
  },
  {
    "qNumber": "35",
    "question": "Aşağıdakilerden hangisi ülkemizde koruyucu tedavi (LTBE tedavisi) önerilen durumlardan değildir?",
    "options": [
      "Gebeler",
      "Bağışıklığı baskılanmış TDT pozitif kişiler",
      "TB tedavisi ya da LTBE tedavisi almamış ve akciğer filminde TB sekeli ile uyumlu lezyonu olanlar",
      "TB hastası anneden doğan bebekler",
      "Aktif tüberküloz hastası ile yakın temaslı 35 yaş altı kişiler"
    ],
    "correctAnswer": "Gebeler"
  },
  {
    "qNumber": "36",
    "question": "Aşağıdakilerden hangisi hastada Alfa 1 antitripsin eksikliği araştırma endikasyonlarından değildir?",
    "options": [
      "Kor pulmonale varlığı",
      "Erken yaşta KOAH öyküsü",
      "Alt loblarda belirgin amfizem olması",
      "Ailede alfa 1 antitripsin eksikliği",
      "Sigara içmeyen hastada KOAH varlığı"
    ],
    "correctAnswer": "Kor pulmonale varlığı"
  },
  {
    "qNumber": "37",
    "question": "Aşağıdakilerden hangisi amfizemli bir hastanın PA AC grafisinde görülebilecek değişiklikler arasında yer almaz ?",
    "options": [
      "Akciğerlerde radyolüsenside azalma",
      "Kalp gölgesinde daralma ve uzama (damla kalp)",
      "Kostalarda düzleşme",
      "İnterkostal aralıklarda genişleme",
      "Diyafragmalarda düzleşme"
    ],
    "correctAnswer": "Akciğerlerde radyolüsenside azalma"
  },
  {
    "qNumber": "38",
    "question": "Aşağıdakilerden hangisi Etambutole spesifik yan etkisidir?",
    "options": [
      "Optik nörit",
      "Hepatit",
      "Ototoksisite",
      "Periferik nöropati",
      "Trombositopeni"
    ],
    "correctAnswer": "Optik nörit"
  },
  {
    "qNumber": "39",
    "question": "Aşağıdakilerden hangisi ilk seçenek anti-TB ilaçlar arasında yer almaz?",
    "options": [
      "Levofloksasin",
      "Pirazinamid",
      "Etambutol",
      "İsoniazid",
      "Rifampisin"
    ],
    "correctAnswer": "Levofloksasin"
  },
  {
    "qNumber": "40",
    "question": "Aşağıdakilerden hangisi KOAH'da steroid tedavisi endikasyonlarından değildir?",
    "options": [
      "Tekrarlayan pnömoni geçirme öyküsü olması",
      "Alevlenme dönemi",
      "Yılda 2 veya daha fazla en az orta şiddette alevlenme öyküsü",
      "Kan eozinofil düzeyinin 300x10^3/μL'nin üzerinde olması",
      "Eşlik eden astımın bulunması"
    ],
    "correctAnswer": "Tekrarlayan pnömoni geçirme öyküsü olması"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdakilerden hangisi hemoptizi ile ilgili olarak yanlıştır?",
    "options": [
      "Çoğunlukla üst solunum yolu kaynaklıdır",
      "PH özelliği baziktir",
      "Kan parlak kırmızı renktedir",
      "24 saatte 600 ml ve üzeri masif hemoptizi olarak adlandırılır",
      "Bronşial arterden kaynaklanan kanamalar daha ciddi seyirlidir"
    ],
    "correctAnswer": "Çoğunlukla üst solunum yolu kaynaklıdır"
  },
  {
    "qNumber": "42",
    "question": "Aşağıda verilen DLCO'nun azaldığı durumlardan hangisi yanlıştır ?",
    "options": [
      "Polisitemi",
      "Amfizem",
      "İnterstisyel akciğer hastalıkları",
      "Obstrüktif akciğer hastalıkları",
      "Pulmoner Emboli"
    ],
    "correctAnswer": "Polisitemi"
  },
  {
    "qNumber": "43",
    "question": "Aşağıdakilerden hangisi aspirasyon riski yüksek olan koma hastasında aspirasyon riskini azaltmak için verilmesi gereken en uygun pozisyondur?",
    "options": [
      "Recovery (derlenme) pozisyonu",
      "Semifowler pozisyonu",
      "Trendelenburg pozisyonu",
      "Ters Trendelenburg pozisyonu",
      "Prone pozisyon"
    ],
    "correctAnswer": "Recovery (derlenme) pozisyonu"
  },
  {
    "qNumber": "44",
    "question": "Astım tanısı ile ilgili aşağıdaki ifadelerden hangileri doğrudur?\nI. Metakolin ile bronş provokasyon testinde FEV1'de ≥%20 düşüş olması değişken hava akımı kısıtlılığını gösterir.\nII. Semptomların egzersiz, alerjen maruziyeti, hava değişimi veya solunum yolu enfeksiyonları ile tetiklenmesi astımı destekler.\nIII. Normal solunum fonksiyon testi astım tanısını kesin olarak dışlar.\nIV. Astım tanısı koymak için akciğer grafisi şart değildir.\nV. Bronkodilatör sonrası FEV1'de ≥12% veya ≥200 mL artış olması değişken hava akımı kısıtlılığını gösterir.",
    "options": [
      "I - II - IV - V",
      "I - II - III - V",
      "II - IV - V",
      "I - II - III - IV",
      "I - II - IV - V"
    ],
    "correctAnswer": "I - II - IV - V"
  },
  {
    "qNumber": "45",
    "question": "Aşağıdaki ifadelerden hangileri doğrudur?\nI. Alerjik rinit tanısı için burun akıntısı, hapşırık, burun tıkanıklığı ve nazal kaşıntı belirtilerinden en az ikisinin ≥2 ardışık gün ve günde >1 saat sürmesi gerekir.\nII. Tek taraflı burun tıkanıklığı ve mukopürülan akıntı genellikle alerjik rinit ile İlişkilidir.\nIII. Deri prik testinde 3 mm ve üzeri endürasyon pozitif kabul edilir.\nIV. Burun mukozasının görünümü, rinitin alerjik olup olmadığını ayırt eder.\nV. Persistan semptomları olan hafif şiddetteki alerjik rinitte intranazal kortikosteroid kullanılabilir.",
    "options": [
      "I - III - V",
      "I - II - III",
      "II - IV",
      "I - III - IV - V",
      "II - III - IV - V"
    ],
    "correctAnswer": "I - III - V"
  },
  {
    "qNumber": "46",
    "question": "43 yaşında kadın hasta, astım tanısı ile takipli, 2-3 gündür nefes darlığı ve hırıltısında artış olması nedeniyle polikliniğe başvurdu. Fizik muayenesinde; solunum sayısı: 32/dk, nabız:120/dk, periferik oksijen saturasyonu: %88, ronküsü mevcut. Aşağıdakilerden hangisi hastaya astım atak tanısı ile başlangıçta uygulanacak tedaviler arasında yer almaz?",
    "options": [
      "Magnezyum sülfat, infüzyon, tek doz",
      "İnhale b2-adrenerjik reseptör agonisti (salbutamol)",
      "Oral kortikosteroid (prednizolon)",
      "Oksijen tedavisi",
      "İnhale antikolinerjik (ipratropium bromür)"
    ],
    "correctAnswer": "Magnezyum sülfat, infüzyon, tek doz"
  },
  {
    "qNumber": "47",
    "question": "32 yaş kadın hastanın 5 yıldır astımı mevcut, astım tedavisi almıyor, astım tanısı kanıtlı. 1-2 aydır gündüzleri haftada 1-2 gün olan nefes darlığı ve hırıltısı oluyor. Geceleri haftada 2-3 gün astım şikayetleri ile uykudan uyanıyor. Solunum fonksiyon testi normal saptanıyor. Hastaya aşağıdaki tedavilerden hangisi ile başlanması en uygundur?\n(IKS: inhale kortikosteroid, LABA: uzun etkili beta agonist, SABA: kısa etkili beta agonist)",
    "options": [
      "Düşük doz IKS-Formoterol",
      "Gereğinde orta doz IKS-Formoterol",
      "Gereğinde düşük doz IKS-Salmeterol",
      "Orta doz IKS-Formoterol",
      "Gereğinde düşük doz IKS-Formoterol"
    ],
    "correctAnswer": "Düşük doz IKS-Formoterol"
  },
  {
    "qNumber": "48",
    "question": "Astım ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Küf mantarı alerjeni olan Aspergillus sporları en sık dış ortamda bulunur.",
      "Vücut kitle indeksi >30 kg/m2 olanlarda astım gelişme riski yüksektir.",
      "Inhale beta2 agonistlerin iskelet kası tremoru yan etkileri olur.",
      "Alerjik bronkopulmoner aspergillozis tedavisinde başlangıçta oral kortikosteroid veya itrakonazol kullanılır.",
      "Astım kontrol testi 20 puanın altında ise hastanın astımı kontrolsüzdür."
    ],
    "correctAnswer": "Küf mantarı alerjeni olan Aspergillus sporları en sık dış ortamda bulunur."
  },
  {
    "qNumber": "49",
    "question": "Anafilaksi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Olası bir alerjen ile karşılaştıktan sonra nefes darlığı olan hasta anafilaksidir.",
      "Radyokontrast madde ile non-immunolojik anafilaksi gelişir.",
      "Anafilaksiden 1 saat sonra kanda triptaz yüksek bulunur.",
      "Aort anevrizması olan anafilaksi hastasında adrenalin (intramuskuler) uygulanması kontrendike değildir.",
      "Adrenaline rağmen inatçı hipotansiyonu devam eden hastanın beta-bloker kullanma öyküsü varsa tedavide glukagon kullanılır."
    ],
    "correctAnswer": "Olası bir alerjen ile karşılaştıktan sonra nefes darlığı olan hasta anafilaksidir."
  },
  {
    "qNumber": "50",
    "question": "22 yaşında astım tanısı olan kadın hasta 2 gündür artan nefes darlığı, hırıltı öksürük krizi nedeniyle acile başvuruyor. Fizik muayenesinde oskültasyonda ronküsü var, solunum sayısı 28/dk Nb:110/dk, SpO2:%90 saptanıyor. Bu hastaya tedavi yaklaşımında hangisi öncelikle uygulanmaz?",
    "options": [
      "İnhale steroid 4 puf uygulanır",
      "Kısa etkili beta agonist (salbutamol) 4-10 puf uygulanır",
      "Kısa etkili antikolinerjik (ipratropium) nebül uygulanır",
      "Oksijen tedavisi verilir",
      "Prednizolon 40 mg uygulanır"
    ],
    "correctAnswer": "İnhale steroid 4 puf uygulanır"
  },
  {
    "qNumber": "51",
    "question": "Acil servise çarpıntı ve baygınlık şikayeti ile başvuran hastanın ritim trasesi aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Yavaş ventrikül cevaplı atrial fibrilasyon",
      "İdiyoventriküler ritim",
      "Sinoatrial blok",
      "AV tam blok",
      "Mobitz tip 1 AV blok"
    ],
    "correctAnswer": "Yavaş ventrikül cevaplı atrial fibrilasyon"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdaki ilaçlardan hangisinin yan etkisi EKG ile tespit edilemez?",
    "options": [
      "Empagliflozin (SGLT2i)",
      "Metoprolol",
      "Amiodarone",
      "Digoxin",
      "Spironolakton"
    ],
    "correctAnswer": "Empagliflozin (SGLT2i)"
  },
  {
    "qNumber": "53",
    "question": "76 yaşındaki erkek hasta senkop atağı ile kardiyoloji polikliniğine başvuruyor. Hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "AV tam blok",
      "Mobitz tip 2, 2. dereceden AV blok",
      "Mobitz tip 1, 2. dereceden AV blok",
      "1. dereceden AV blok",
      "Wandering atrial pacemaker"
    ],
    "correctAnswer": "AV tam blok"
  },
  {
    "qNumber": "54",
    "question": "58 yaşında erkek hasta ani gelişen bayılma (senkop) nedeniyle acil servise başvuruyor. Hastanın son aylarda özellikle efor sırasında baş dönmesi ve kısa süreli bilinç kaybı atakları olduğu öğreniliyor. Fizik muayenede sağ ikinci interkostal aralıkta sternum kenarında sistolik ejeksiyon üfürümü duyuluyor ve karotislere yayılım gösteriyor. Karotis nabzı zayıf ve geç yükselen (pulsus parvus et tardus) karakterdedir. Bu hastada senkopun en olası nedeni aşağıdakilerden hangisidir?",
    "options": [
      "Aort darlığı",
      "Vazovagal senkop",
      "Ortostatik hipotansiyon",
      "Pulmoner emboli",
      "Kalp tamponadı"
    ],
    "correctAnswer": "Aort darlığı"
  },
  {
    "qNumber": "55",
    "question": "60 yaşında erkek hasta ani gelişen bilinç kaybı sonrası hastaneye getiriliyor. Özgeçmişinde geçirilmiş miyokard infarktüsü ve sol ventrikül ejeksiyon fraksiyonunun %30 olduğu biliniyor. Bu hasta ani kardiyak ölüm açısından yüksek risk grubundadır. Bu hastalarda primer korunmada en etkili yöntem aşağıdakilerden hangisidir?",
    "options": [
      "İmplante edilebilir kardiyoverter defibrilatör (ICD)",
      "Beta bloker tedavisi",
      "ACE inhibitörü tedavisi",
      "Amiodaron tedavisi",
      "Kateter ablasyonu"
    ],
    "correctAnswer": "İmplante edilebilir kardiyoverter defibrilatör (ICD)"
  },
  {
    "qNumber": "56",
    "question": "55 yaşında erkek hasta göğüs ağrısı şikayeti ile başvuruyor. Ağrı egzersiz sırasında ortaya çıkıyor, retrosternal yerleşimli ve sol kola yayılıyor. Yaklaşık 5 dakika sürüyor ve istirahat ile geçiyor. Bu tablo aşağıdakilerden hangisi ile en uyumludur?",
    "options": [
      "Stabil angina pektoris",
      "Unstable angina",
      "Akut perikardit",
      "Aort diseksiyonu",
      "Pulmoner emboli"
    ],
    "correctAnswer": "Stabil angina pektoris"
  },
  {
    "qNumber": "57",
    "question": "70 yaşında bilinen sistolik kalp yetmezliği olan bir hasta kontrol için başvuruyor. Fizik muayenede periferik ödem ve pulmoner konjesyon saptanıyor. Hastaya verilen ilaçlardan biri semptomları azaltıyor ancak yaşam süresini anlamlı olarak uzatmıyor. Aşağıdaki ilaçlardan hangisi bu özelliğe sahiptir?",
    "options": [
      "Digoxin",
      "Spironolakton",
      "Eplerenon",
      "ACE inhibitörü",
      "Sacubutril valsartan kombinasyonu"
    ],
    "correctAnswer": "Digoxin"
  },
  {
    "qNumber": "58",
    "question": "65 yaşında erkek hasta son aylarda artan nefes darlığı ve çabuk yorulma şikayetleri ile başvuruyor. Son günlerde gece uykudan nefes darlığı ile uyanma tarifliyor. Fizik muayenede juguler venöz dolgunluk, akciğer bazallerinde ince raller ve üçüncü kalp sesi duyuluyor. Hastaya kalp yetmezliği tanısı konuluyor. Bu hastada gelişen üçüncü kalp sesi (S3) aşağıdaki mekanizmalardan hangisi sonucu oluşur?",
    "options": [
      "Erken diyastolde ventriküle hızla dolan kanın ventrikül duvarlarına çarpması sonucu oluşan titreşim",
      "Atriyal kontraksiyon sırasında ventrikül dolumunun son fazında oluşan titreşim",
      "Semilunar kapakların kapanması sırasında oluşan yüksek frekanslı ses",
      "Ejeksiyon sırasında kanın büyük damarlara çarpması sonucu oluşan titreşim",
      "Atriyoventriküler kapakların kapanması sonucu oluşan titreşim"
    ],
    "correctAnswer": "Erken diyastolde ventriküle hızla dolan kanın ventrikül duvarlarına çarpması sonucu oluşan titreşim"
  },
  {
    "qNumber": "59",
    "question": "62 yaşındaki bir hasta nefes darlığı şikayeti ile başvuruyor. Hasta sırt üstü yattığında nefes darlığının arttığını, oturur pozisyona geçtiğinde rahatladığını ifade ediyor. Bu klinik tablo aşağıdakilerden hangisi ile adlandırılır?",
    "options": [
      "Ortopne",
      "Trepopne",
      "Paroksismal nokturnal dispne",
      "Platipne",
      "Bendopne"
    ],
    "correctAnswer": "Ortopne"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdakilerden hangi kapak hastalıklarının ikisinde de diastolik üfürüm duyulur?",
    "options": [
      "Aort Yetmezliği-Mitral Darlığı",
      "Aort Yetmezliği- Mitral Yetmezliği",
      "Aort Darlığı - Mitral Yetmezliği",
      "Aort Darlığı - Mitral Darlığı",
      "Mitral Darlığı- Mitral Yetmezliği"
    ],
    "correctAnswer": "Aort Yetmezliği-Mitral Darlığı"
  },
  {
    "qNumber": "61",
    "question": "Aşağıdakilerden hangisi aort darlığı muayene bulgularından değildir ?",
    "options": [
      "Austin flint üfürümü",
      "Aort odağında palpasyonla thrill alınması",
      "Sistolik ejeksiyon üfürümü",
      "İkinci kalp sesinin paradoksik olarak çift duyulması",
      "İkinci kalp sesinin şiddetinin azalması"
    ],
    "correctAnswer": "Austin flint üfürümü"
  },
  {
    "qNumber": "62",
    "question": "Yirmi beş yaşında efor dispnesi olan bir hasta ekokardiyografide mitral kapak alanı 1,2 cm2 olarak tespit edilmiştir. Mitral kapakdaki ortalama basınç farkı 15 mm Hg olarak tespit edilmiştir. Ek kapak hastalığı olmayan hastada yapılması gereken tedavi seçeneği aşağıdakilerden hangisidir?",
    "options": [
      "Mitral balon valvuloplasti",
      "Cerrahi mitral kapak tamiri",
      "Mekanik mitral kapak replasmanı",
      "Bioprotez mitral kapak replasmanı",
      "Medikal tedavi"
    ],
    "correctAnswer": "Mitral balon valvuloplasti"
  },
  {
    "qNumber": "63",
    "question": "Acil servise senkop atağı ile başvuran hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Mobitz tip 2, 2. dereceden AV blok",
      "AV tam blok",
      "Wenkebach AV blok",
      "AV tam blok + Atrial fibrilasyon",
      "Sinüs bradikardisi"
    ],
    "correctAnswer": "Mobitz tip 2, 2. dereceden AV blok"
  },
  {
    "qNumber": "64",
    "question": "Yeni tanı almış genç hipertansif bayanda aşağıdakilerden hangisine başlangıçta bakmazsınız?",
    "options": [
      "Renal dopler ultrasonografi",
      "Lipid paneli",
      "Kan sayımı",
      "Açlık kan şekeri",
      "Kan kreatinin düzeyi"
    ],
    "correctAnswer": "Renal dopler ultrasonografi"
  },
  {
    "qNumber": "65",
    "question": "İnfektif endokardit ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir",
      "Endokardit tanısında görüntüleme yöntemi olarak transtorasik ekokardiyografi çoğunlukla yeterli olmaktadır",
      "Kan kültüründe herhangi bir mikrabiyal ajanın üremesi majör kriter olarak kabul edilir",
      "Kesin endokardit tanısı koyulan hastalarda kültür sonucu beklenmeden antibiyotik tedavisi başlanmamalıdır",
      "Yüksek riskli tüm hastalara her türlü diş tedavisinden önce mutlaka antibiyotik profilaksisi önerilmelidir"
    ],
    "correctAnswer": "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir"
  },
  {
    "qNumber": "66",
    "question": "Aşağıdakilerden hangisi akut perikardit düşünülen hastada öncelikle istenmesi gereken tetkiklerden değildir?",
    "options": [
      "Transözofageal ekokardiyografi",
      "Elektrokardiyografi",
      "Transtorasik ekokardiyografi",
      "Akciğer grafisi",
      "İnflamasyon belirteçleri (Sedim, CRP) ve kardiyak belirteçler (troponin)"
    ],
    "correctAnswer": "Transözofageal ekokardiyografi"
  },
  {
    "qNumber": "67",
    "question": "Yeni tespit edilmiş hipertansif bir vakaya aşağıdaki ilaçlar gruplarından hangisi ilk seçeneklerden biri olarak verilmez?",
    "options": [
      "Alfa blokerleri.",
      "Anjiotensin reseptör blokerleri",
      "ACE inhibitorleri",
      "Nondihidropiridin grubu kalsiyum kanal blokerleri.",
      "Dihidropridin grubu kalsiyum kanal blokerleri."
    ],
    "correctAnswer": "Alfa blokerleri."
  },
  {
    "qNumber": "68",
    "question": "Aşağıdakilerden hangisi Takotsubo cardiomyopathy'nin özelliklerinden değildir?",
    "options": [
      "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi.",
      "Bölgesel sistolik disfonksiyon",
      "Koroner arterlerin normal olması",
      "Myokard infarktüsünü taklit etmesi (troponin yüksekliği)",
      "Aşırı katekolamin salınımının myokard üzerine etkileri sonucu oluşması"
    ],
    "correctAnswer": "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi."
  },
  {
    "qNumber": "69",
    "question": "Aşağıdaki ritm bozukluklarından hangisinde Beta Bloker bir ilaçla tedavi önerilmez?",
    "options": [
      "ANTİDROMİK AVRT",
      "AVNRT",
      "SİNÜS TAŞİKARDİSİ",
      "ATRİAL TAŞİKARDİ",
      "ORTODROMİK AVRT"
    ],
    "correctAnswer": "ANTİDROMİK AVRT"
  },
  {
    "qNumber": "70",
    "question": "Hangisi atrial fibrilasyonla ilişkili negatif bir klinik durum değildir?",
    "options": [
      "Manik nöbetler",
      "Mortalitede artış",
      "İnme riskinde artış",
      "Hayat kalitesinde bozulma",
      "Kalp yetmezliğinde artış"
    ],
    "correctAnswer": "Manik nöbetler"
  },
  {
    "qNumber": "71",
    "question": "Ventriküler erken vuruların tedavisi konusunda hangisi yanlıştır ?",
    "options": [
      "Her yaşta ve bireyde oluşabilir. Genellikle masumdur ve asla tedavi gerekmez",
      "Kalp yetmezliğine yol açacak kadar sık ve semptomatikse tedavi edilmelidir",
      "Ventriküler taşikardi veya fibrilasyona yol açıyorsa tedavi edilmelidir",
      "24 saatlik EKG Holterde %5-20 sıklığı var ve semptomatikse tedavi edilmelidir",
      "LV disfonksiyonuna yol açmış ve 24 saatlik EKG Holterde sıklığı %20 nin üzerindeyse tedavi edilmelidir."
    ],
    "correctAnswer": "Her yaşta ve bireyde oluşabilir. Genellikle masumdur ve asla tedavi gerekmez"
  },
  {
    "qNumber": "72",
    "question": "Defibrilasyonla ilgili ifadelerden hangisi yanlıştır?",
    "options": [
      "Asistolide ilk seçenek tedavidir",
      "Ventriküler fibrilasyonun (Vf) tedavisinde mutlak gereklidir.",
      "Nabızsız ventriküler taşikardide mutlak gereklidir.",
      "Elektromekanik disosiasyonda CPR sonrası Vf elde edilmişse mutlaka yapılmalıdır.",
      "Defibrilasyon endikasyonu olan durumlarda defibrilasyona kadar geçen sürede mutlaka CPR yapılmalıdır.."
    ],
    "correctAnswer": "Asistolide ilk seçenek tedavidir"
  },
  {
    "qNumber": "73",
    "question": "Hangi aritminin temelinde mutlaka qt mesafesinde uzama olması gereklidir?",
    "options": [
      "TORSADES DE POINTES",
      "ATRİAL FİBRİLASYON",
      "ATRİAL FLATTIR",
      "MONOMORFİK NONSUSTAINED VT",
      "VENTRİKÜLER ERKEN VURU"
    ],
    "correctAnswer": "TORSADES DE POINTES"
  },
  {
    "qNumber": "74",
    "question": "Kırk yaşında, vücut kitle indeksi 35 olan bir erkek hastanın, özgeçmişinde diyabet ve annesinde 80 yaşında miyokard infarktüsü öyküsü mevcuttur. Bu hastanın sahip olduğu aterosklerotik risk faktör sayısı kaçtır?",
    "options": [
      "2",
      "1",
      "Risk faktörü yok",
      "3",
      "4"
    ],
    "correctAnswer": "2"
  },
  {
    "qNumber": "75",
    "question": "Sağ ventrikül miyokard infarktüsü ile ilgili olarak aşağıdakilerden hangisi yanlıştır ?",
    "options": [
      "Genellikle anteriyor miyokard infarktüsüne eşlik eder.",
      "Tedavide preload azaltıcı ilaçlardan kaçınılması çok önemlidir.",
      "Fizik muayenede hipotansiyon ve venöz dolgunluk izlenebilir.",
      "Aritminin etkin tedavisi önemlidir.",
      "Sıvı tedavisine cevap alınamayan durumlarda pozitif inotroplar kullanılmalıdır."
    ],
    "correctAnswer": "Genellikle anteriyor miyokard infarktüsüne eşlik eder."
  },
  {
    "qNumber": "76",
    "question": "Hipertansiyon ve diyabet tanıları olan 48 yaşında erkek hasta sırta ve çeneye vuran göğüs ağrısı nedeni ile acilde değerlendiriliyor. Elektrokardiyografisinde V1-V6 arasında ST depresyonu saptanıyor ve kardiyak Troponin T yüksek bulunuyor. Bu hastanın tedavisinde aşağıdakilerden hangisinin yeri yoktur?",
    "options": [
      "Alteplaz (t-PA)",
      "Beta bloker",
      "Nitrat",
      "Asetil salisilik asit",
      "Heparin"
    ],
    "correctAnswer": "Alteplaz (t-PA)"
  },
  {
    "qNumber": "77",
    "question": "Yetmiş iki yaşında kadın hasta akut miyokart infarktüsü nedeniyle acil koroner anjiografiye alınıyor. Göğüs ağrısı devam etmekte olan hastanın fizik muayenesinde, tansiyon arteriyel 80/50 mmHg, nabız 50 atım/dakika ve boyun venöz dolgunluğu tespit ediliyor. Yapılan koroner anjiografisinde sağ koroner arterin proximalden tıkalı olduğu görülüyor. Sol taraflı koroner arterlerde patoloji saptanmıyor. Bu hastanın elektrokardiyografisinde aşağıdaki bulgulardan hangisi beklenmez?",
    "options": [
      "V2-4'de ST elevasyonu",
      "V4R'de ST elevasyonu",
      "D2, D3 ve aVF'de ST elevasyonu",
      "Sinüs bradikardisi",
      "V1-2 de ST depresyonu"
    ],
    "correctAnswer": "V2-4'de ST elevasyonu"
  },
  {
    "qNumber": "78",
    "question": "Akut ST elevasyonlu miyokard infarktüsü geçiren bir hastanın, taburcu olduktan sonra 4. haftada çekilen EKG'sinde V 1-3' te 3 mm'lik ST elevasyonu izleniyor. Bu hastada en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Anteroseptal anevrizma",
      "Serebral emboli",
      "Dressler sendromu",
      "Papiller kas rüptürü",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Anteroseptal anevrizma"
  },
  {
    "qNumber": "79",
    "question": "Akut anteriyor miyokard infarktüsü tanısı ile yatırılan, AV tam blok ve hipotansiyon gelişen bir hastada aşağıdaki tedavi yöntemlerinden hangisi uygundur?",
    "options": [
      "Pacemaker takılması",
      "Defibrilasyon",
      "İV lidokain",
      "Kardiyoversiyon",
      "İV dobutamin"
    ],
    "correctAnswer": "Pacemaker takılması"
  },
  {
    "qNumber": "80",
    "question": "Sağ bacağında ağrı, kızarıklık, ateş ve şişlik yakınmasıyla başvuran 53 yaşındaki bir erkek hasta 2 gün önce ot biçerken yanma hissettiğini, sonra da şikâyetlerin başladığını anlatıyor. Bu sabah ateşi çıkmış, titremesi olmuş. Fizik muayenesinde ve saphena magna traşesinde hiperemi ve sertlik var. Çap farkı yok. BK: 12.000, olası tanınız nedir?",
    "options": [
      "Tromboflebit",
      "Vaskülit",
      "Derin ven trombozu",
      "Pake trombozu",
      "Sellülit"
    ],
    "correctAnswer": "Tromboflebit"
  },
  {
    "qNumber": "81",
    "question": "Histoplatolojik kesitlerinde mast hücre artışı gösteren, endotelyal hücre proliferasyonu gösteren, VEGF markırı (+) olan, kadınlarda 5 kat daha fazla görülen vasküler patoloji aşağıdaki seçeneklerden hangisidir?",
    "options": [
      "Hemanjioma",
      "Kapiller malformasyon",
      "Arteriyovenöz malformasyon",
      "Klippel- treunay sendromu",
      "Osler-Weber Rendu Sendromu"
    ],
    "correctAnswer": "Hemanjioma"
  },
  {
    "qNumber": "82",
    "question": "Şehir dışı yolda bir motosiklet kazasına tanık oldunuz. Otuz yaşlarında erkek hasta, şuuru kapalı. El bileğinden nabız alamadınız, karotis nabzı zayıf, düzenli nefes alıyor. Sol alt ekstremitesinde deformite var, pantolonu yırttığınızda tibiada açık kırık olduğunu görüyorsunuz ve kırık bölgesinden açık kırmızı kanaması var. Bu hastaya o şartlarda yapabileceğiniz en doğru yaklaşım nedir?",
    "options": [
      "Femur bölgesine turnike- Sol alt ekstremite elevasyonu- Yardım çağırmak",
      "Yardım çağırmak- Yaralı ekstremiteyi atele almak- Sol alt ekstremite elevasyonu",
      "Yaralı ekstremiteyi atele almak- Yardım çağırmak- Sol alt ekstremite elevasyonu",
      "Hastayı ısıtmak- Yardım çağırmak- Femur bölgesine turnike koymak",
      "Yaralı ekstremiteyi atele almak- Sol alt ekstremite elevasyonu- Hastayı ısıtmak"
    ],
    "correctAnswer": "Femur bölgesine turnike- Sol alt ekstremite elevasyonu- Yardım çağırmak"
  },
  {
    "qNumber": "83",
    "question": "Yetmiş üç yaşında kadın hastanın 7-8 saatten beri sol kolunda ağrı ve morarma yakınması var. Hastanın 5 yıldan beri AF nedeniyle Warfarin kullandığı, son 3 gündür ilacını almadığı öğreniliyor. TA: 130/80mmHg, Nabız 95/dk, aritmik. El soğuk, siyanotik, axiller nabız alınıyor ancak brakiyal ve distali palpe edilemiyor. Parmaklarını zor hareket ettiriyor. Olası tanısı nedir?",
    "options": [
      "Sol axiller arter akut embolisi",
      "Sol brakiyal arter false anevrizması",
      "Sol Axiller arter anevrizması",
      "Evre 4 periferik arter hastalığı",
      "Takayasu arteriti"
    ],
    "correctAnswer": "Sol axiller arter akut embolisi"
  },
  {
    "qNumber": "84",
    "question": "Sağ bacağında 150 metre yürümekle gelen, dinlenince geçen ağrısı olan 74 yaşında, sigara içen, hipertansif bir erkek hastada popliteal ve distal nabızlar elle palpe edilemiyor, ABI: 0.8 olarak ölçülen bu hastada çekilen anjiyografi fotoğrafta görüldüğü gibidir. LDL düzeyi 195mg/dL olan bu hastada hangisi ilk tedavi seçeneklerinizden biri olmamalıdır?",
    "options": [
      "Femoro-popliteal bypass",
      "Sigaranın bıraktırılması",
      "Yürüyüş egzersizleri",
      "Lipid düşürücü tedavi",
      "Vazodilatatör ilaç başlanması"
    ],
    "correctAnswer": "Femoro-popliteal bypass"
  },
  {
    "qNumber": "85",
    "question": "Aşağıdaki belirti ve bulgulardan hangisi kronik periferik arter hastalığının belirti ve bulgularından biri değildir?",
    "options": [
      "Pigmentasyon",
      "iskemik ülser",
      "Adele atrofisi",
      "Hipoestezi",
      "istirahat ağrısı"
    ],
    "correctAnswer": "Pigmentasyon"
  },
  {
    "qNumber": "86",
    "question": "Koroner bypass ameliyatlarında hastanın kalp akciğer makinesine bağlanarak kalbin ve akciğerlerin devre dışı bırakılmasına ne ad verilir?",
    "options": [
      "Kardiyopulmoner bypass",
      "Koroner bypass",
      "off-pump",
      "Beating heart bypass",
      "Ektraanatomik bypass"
    ],
    "correctAnswer": "Kardiyopulmoner bypass"
  },
  {
    "qNumber": "87",
    "question": "Kanama riski düşük hastalarda kalp kapağı replasmanı yapılırken seçilmesi daha uygun olan kapak türü hangisidir?",
    "options": [
      "Mekanik kalp kapakları",
      "Biyolojik kalp kapakları",
      "Xenogreftler",
      "Otogreftler",
      "Aile bireylerinden alınan kalp kapakları"
    ],
    "correctAnswer": "Mekanik kalp kapakları"
  },
  {
    "qNumber": "88",
    "question": "Tip B diseksiyonlarda intimal yırtık hangi bölgededir?",
    "options": [
      "Aortada sol subclavian arterin ayrıldığı yerin distalinde",
      "Asendan aortanın herhangi bir yerinde",
      "Trunkus brakiosefalikus ile sol karotis kommunis arasında",
      "Sol karotis kommunis ile sol subklavian arter arasında",
      "Sinus Valsalva bölgesinde"
    ],
    "correctAnswer": "Aortada sol subclavian arterin ayrıldığı yerin distalinde"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdaki venöz yetmezlik ile ilgili ifadelerden hangisi yanlıştır?",
    "options": [
      "CEAP sınıflaması C2 den itibaren cerrahi tedavi önerilir.",
      "CEAP sınıflaması C6 aktif ülser varlığını gösterir.",
      "Yüzeyel venlerde (1-3 mm), lazer tedavisi kullanılabilir.",
      "Kadın cinsiyet venöz yetmezlik için risk faktörüdür.",
      "Öncelikle hasta eğitimi birincil tedavi yöntemidir."
    ],
    "correctAnswer": "CEAP sınıflaması C2 den itibaren cerrahi tedavi önerilir."
  },
  {
    "qNumber": "90",
    "question": "Mediastinal timoma nedeniyle operasyon geçiren bir kişide sol frenik sinir tam kesilirse özelikle aşağıdakilerden hangisini bekleriz?",
    "options": [
      "Sol diafragma yükselir",
      "Sol diafragma aşağı iner",
      "Sol ses teli paralizi olur",
      "Yutma güçlüğü gelişir",
      "Plevral efüzyon olur"
    ],
    "correctAnswer": "Sol diafragma yükselir"
  },
  {
    "qNumber": "91",
    "question": "Akciğer kanseri TNM evrelemesinde T faktörü için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Visseral plevrayı invaze eden tümörler T1 kategorisindedir.",
      "Mediasten, trakea, karina, özofagus veya diyafram invazyonu T4 kategorisindedir.",
      "Primer tümörle aynı akciğerde fakat farklı lobda bulunan nodül (ler) T4 kategorisindedir.",
      "Malign hücrelerin balgam ya da bronşiyal yıkama sıvısında gösterildiği ancak tümörün bronkoskopi veya görüntüleme yöntemleri ile saptanamadığı durumlar Tx olarak kategorize edilir.",
      "Torasik sinir köklerini (T1, T2 gibi) veya stellat gangliyonu invaze eden tümörler T3 kategorisindedir."
    ],
    "correctAnswer": "Visseral plevrayı invaze eden tümörler T1 kategorisindedir."
  },
  {
    "qNumber": "92",
    "question": "Akciğer kanseri TNM evrelemesinde M faktörü için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Tümörün olduğu akciğerin karşısındaki akciğerde tespit edilen metastatik nodül MO kategorisinde değerlendirilir.",
      "Multipl organ sisteminde multipl ekstratorasik metastaz M1c2 kategorisindedir.",
      "Perikardiyal metastatik nodüller M1a kategorisindedir.",
      "Tek organ sisteminde multipl ekstratorasik metastaz M1c1 kategorisindedir.",
      "Malign plevral efüzy M1a kategorisindedir."
    ],
    "correctAnswer": "Tümörün olduğu akciğerin karşısındaki akciğerde tespit edilen metastatik nodül MO kategorisinde değerlendirilir."
  },
  {
    "qNumber": "93",
    "question": "Özefagusun en dış tabakası hangisidir?",
    "options": [
      "Tunika adventisya",
      "Tunika muskularis",
      "Tunika submukoza",
      "Tunika mukoza",
      "Tunika seroza"
    ],
    "correctAnswer": "Tunika adventisya"
  },
  {
    "qNumber": "94",
    "question": "Hemotoraks diyebilmek için normal kan hematokriti 36 olan hastada torasentez mayisinin hematokriti en az kaçın üzerinde olmalıdır?",
    "options": [
      "18",
      "12",
      "15",
      "21",
      "24"
    ],
    "correctAnswer": "18"
  },
  {
    "qNumber": "95",
    "question": "Toraks BT için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz.",
      "Direkt grafiden sonra en sık kullanılan toraks görüntüleme yöntemidir.",
      "Hızlı ve ince kesitli görüntülemeye olanak sağlar.",
      "Nodül, kitle ve konsolidasyon değerlendirilmesinde kullanılır.",
      "Mediastinal ana vasküler yapıların değerlendirilmesinde kullanılır."
    ],
    "correctAnswer": "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz."
  },
  {
    "qNumber": "96",
    "question": "Aşağıdakilerden hangisi akciğer parankim nodülünde radyolojik olarak malignite kriteridir?",
    "options": [
      "Düzensiz kontur",
      "Kalsifikasyon",
      "Satellit nodül",
      "Hızlı büyüme",
      "Yağ içeriği"
    ],
    "correctAnswer": "Düzensiz kontur"
  },
  {
    "qNumber": "97",
    "question": "PA akciğer grafisinin teknik olarak yeterli olması için hangisi geçerli değildir?",
    "options": [
      "Kalbin arkasındaki disk aralıkları görülmelidir.",
      "Üst dorsal kesimdeki disk aralıkları görülmelidir.",
      "Klaviküla uçları vertebral spinözlara eşit uzaklıkta olmalıdır",
      "Diyafragma 5. ve 6. önkostalar düzeyinde olmalıdır.",
      "Diyafragma 10. ve 11. kostalar düzeyinde olmalıdır."
    ],
    "correctAnswer": "Kalbin arkasındaki disk aralıkları görülmelidir."
  },
  {
    "qNumber": "98",
    "question": "Aşağıdakilerden hangisi akciğer enfeksiyonlarının Radyolojik görünümü ile ilgili olarak yanlıştır?",
    "options": [
      "Primer tüberkülozun en belirgin bulgusu kavitedir",
      "Bronkopnömoni multisentriktir.",
      "Lober pnömonide hava bronkogramı görülebilir",
      "İnertstisiyel bulgular viral pnömonilerde görülür",
      "Mantar enfeksiyonlarda kavite sık görülür"
    ],
    "correctAnswer": "Primer tüberkülozun en belirgin bulgusu kavitedir"
  },
  {
    "qNumber": "99",
    "question": "Aşağıdakilerden hangisi antikolinerjik ilaçların yan etksisi değildir?",
    "options": [
      "Ağız içi sekrasyon artışı",
      "Paradoksal bronkospazm",
      "Ösefagus motilite bozukluğu",
      "İdrar retansiyonu",
      "Göz içi basınç artışı"
    ],
    "correctAnswer": "Ağız içi sekrasyon artışı"
  },
  {
    "qNumber": "100",
    "question": "Aşağıdakilerden hangisi Medical Research Council (MRC) sınıf 3'ü tanımlar?",
    "options": [
      "Düz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var",
      "Düz yolda yaşıtlarından daha yavaş yürüme ya da kendi hızında yürürken durup soluklanma gereği var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne var",
      "Evden dışarı çıkamayacak kadar soluksuz; giyinme ve soyunma sırasında soluk darlığı var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne yok"
    ],
    "correctAnswer": "Düz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var"
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
