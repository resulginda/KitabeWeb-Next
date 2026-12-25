/**
 * Türkiye'nin en çok bilinen yerleri, il il ve bilinirlik sırasıyla (25 Aralık 2026'da elle seçildi).
 * Şehir listesinde öne alınır, aynı şehrin diğer yer sayfalarından link alır ve ayrı sitemap'te sunulur:
 * Google yeni sitede günde az sayfa taradığı için önce bunları görsün.
 */
export const FEATURED_PLACE_IDS: string[] = [
  // istanbul
  'tAhmK3g81xN8BYqRUm9E', // Ayasofya Camii
  'dUJuY0RbdMKImg3TFcZh', // Topkapı Sarayı
  'eoGmvy0inGkkPddv8y7Y', // Sultanahmet Camii
  'hS0qKkBm99C1gRL1oBQ0', // Galata Kulesi
  'EC2r7gZDKkjceFl2hNLZ', // Yerebatan Sarnıcı
  '6nfDQwh3N6y551KlMgcU', // Kapalıçarşı
  'flRlMklXqdfSafI10gYh', // Dolmabahçe Sarayı
  'G2HfVaNxX8VT4FSLnCte', // Süleymaniye Camii
  'uaUbVcJi7LC4KeBd9xXT', // Kız Kulesi
  'YzP83rFxSlNS3w6TwGih', // Rumeli Hisarı
  'TA943mvxhiaDWaVYmneX', // Kariye Camii
  '_cj_p0ezHLtOVEUaCF0I', // Beylerbeyi Sarayı
  'aJfVFm09u2oIGLmCRE9Z', // İstanbul Arkeoloji Müzeleri
  'PICTE7YYJHvz72po9qiQ', // Mısır Çarşısı
  'oRMyxkZRqPxUzY-OXSea', // Eyüp Sultan Camii
  'af40gadRiOAuVbjFxfA6', // Ortaköy Camii
  'FLuuogbYAR78YDdwe8Bg', // Yedikule Hisarı
  'YfverCDp9EXSKBdXHvIU', // Pera Müzesi
  'rosQgXeOfug4JuYz6dWg', // Çırağan Sarayı
  'lTp3sE8xTYE9ZJKMG0Aq', // Anadolu Hisarı
  'ffRDjRuOGREMu7z4QgUN', // Türk Ve İslam Eserleri Müzesi
  'oQUQ2vBIwvwQTvqvfRlh', // Yıldız Sarayı
  'A5169v9BqdRA33md9Oi4', // Fatih Camii
  'JEKrrq5ggVxJ1TRPji4Y', // Miniatürk
  // ankara
  'fXMrfb6cBuJYCrKwWJYy', // Anıtkabir
  'r3ZyEnjkS424SBjtKr8V', // Ankara Kalesi
  'IDtR2FG5KkW6yZ7tbLgk', // Anadolu Medeniyetleri Müzesi
  'oi5up3AEO5vk-1t-0yQg', // Hacı Bayram-I Velî Türbesi
  'AzD5EXo2Feu7967omUD8', // Gordion Müzesi
  'L9yFQ89rcxNHwliz4aTF', // Kocatepe Camii
  '8WZ5T6wSZ3vepdx0OfKp', // Augustus Tapınağı (Monumentum Ancyranum)
  'roqsjT1ipwDU5zC5lPFC', // Etnografya Müzesi
  'ZlmfHyUGF7n4QoZ3a6PV', // Roma Hamamı (Ankara Roma Hamamı Açık Hava Müzesi)
  // izmir
  'QwwZhZOToP7dhUvLVIpO', // Efes Antik Kenti
  'WXcqtVzOHFCrLLtRnYWj', // Akropolis Ve Pergamon
  'MXywDbamhQjvRrmxKTWm', // Meryem Ana Evi
  'mvV1GmEUWskwFFJQrhkz', // İzmir Saat Kulesi ve Konak Meydanı
  'arTJaI7EIwbtnBJZnq4u', // Kadifekale
  'aZmoilcR2PkvLzU6k6n2', // Agora Ören Yeri
  '8TOOJWaqOhEGDoFYD1kA', // St. Jean Bazilikası
  'KkEEU6NDhSA574yChRlW', // Artemis Tapınağı Kalıntıları
  'CM1pzMIWZyydNgmfDAIf', // Şirince Köyü
  '5kXikusxpS0fa2nj9yxR', // Tarihi Asansör
  'CvJyFaQD2neYStuACOC4', // Sığacık Kaleiçi ve Teos Antik Kenti
  'Itqttw7GQLnumH8OyVi0', // Klaros Kehanet Merkezi
  // antalya
  '608OxuVzA7tIcglsZPB3', // Aspendos Antik Kenti
  'dA5rYg0umqthw6Myah6H', // Perge Tiyatrosu
  'FVBBDy46KzrAsPZ0knK7', // Side Antik Kenti
  '8LXoHuTreiAmsEWSs50g', // Hadrian Kapısı (Üçkapılar)
  'Hhbq6Tj71ZEMmS5jgctv', // Termessos Antik Kenti
  'u8HHYMw6-lupdLtuEjJ2', // Olympos Ören Yeri
  'jLgfqg8kty9lxXCklKpN', // Phaselis Antik Kenti
  'YDYgZCr99D4SCudjvqkK', // Myra Antik Kenti ve Kaya Mezarları
  'rRYlHqpG7lFyiAA3i0su', // Noel Baba Kilisesi (St. Nicholas Kilisesi)
  '6TJjFytEiyHi7XTKNwAA', // Antalya Müzesi
  'NBnP3aXUu42ZT8NiQdIn', // Kaleiçi Marina
  'Y2EqfC6A6lR4woRQklmz', // Alanya Kalesi
  'srd6sdqadrBIjiDj08iB', // Kızıl Kule
  'j9H563s1MeD-daVoVqWp', // Patara Ören Yeri
  'w42irveEWguKV4YvqY1i', // Xanthos Antik Kenti
  'Ib5gHlSYGWxx7Xh9rqaV', // Simena (Kaleköy) Antik Kenti ve Kalesi
  'RnITmrL4ONXLq7rv7vNL', // Aşağı Düden Şelalesi
  'vn7GPTO62q5HuRfaZNtA', // Manavgat Şelalesi
  'yqDtPqdUDNGbS2SliESm', // Köprülü Kanyon Milli Parkı
  'jxKYQi313shu3rzgWkOW', // Damlataş Mağarası
  'nAiOwmTm6T5gslFOJrtQ', // Yivli Minare Camii
  't4w4nGtdOCbbZlP8bM6G', // Arykanda Antik Kenti
  // mugla
  '6HmrpRGo7L1acTXWzXfx', // Bodrum Kalesi Ve Sualtı Arkeoloji Müzesi
  'l6DGmqtsAvK6aNwULMEs', // Marmaris Kalesi ve Arkeoloji Müzesi
  'qDET89lizrGPAYWhbpjb', // Kaunos Antik Kenti
  'rsXhLEJvQ6wIiTn4Efaa', // Knidos Antik Kenti
  'KlnfAScqcVwxRXvvZYYy', // Stratonikeia Antik Kenti
  'VpuFJcH7RTCx4YWy6o1Z', // Telmessos Kaya Mezarları
  'nKphUSxlc3l5i4SxZZKu', // Tlos Antik Kenti
  'F4IXB2sn2DD2DEMSOqF3', // Ölüdeniz Tabiat Parkı
  'X-NEktQ1_p_l7P0WKtCx', // Fethiye Kayaköy Örenyeri
  't8H2Phn84WNwAv9NjDqS', // Saklıkent Kanyonu
  'CiX98LxOlYA70VAZIkwW', // Halikarnas Mozolesi Açık Hava Müzesi
  'HeUeKgIc2w0yG44YtPbF', // Letoon Antik Kenti
  'dOU25BYWIiEfrU_GC1Y9', // Amintas Kaya Mezarları
  'w4xdJRlIoSK8Lbf9SpFj', // Sedir Adası (Kleopatra Plajı)
  'pnhrKslsDUXM1Sle9RSh', // Dalyan İztuzu Plajı
  // nevsehir
  'AzENom7TicgQSs4Fu5ng', // Göreme Açık Hava Müzesi
  'QVAO0FLaOAcCAJNcy1UD', // Göreme Aşk Vadisi
  'vzdIRj89n08eamyyw0GI', // Uçhisar Kalesi
  'MiuXWkG9fzt8Rkq2SV7E', // Kaymaklı Yeraltı Şehri
  'NnCZvqm65OQyt0w8xvzd', // Derinkuyu Yeraltı Şehri
  '5vj6zu1Nz3d6TKsnx15h', // Zelve Açık Hava Müzesi
  'dGOFGsfnhhJxxkzmZBn2', // Ortahisar Kalesi
  'EiMKEU8k4GRbhMBalDR5', // Avanos Saç Müzesi
  'IqDPzpvsN3hQTI3VrGFG', // Hacı Bektaş-ı Veli Müzesi
  '9z7Xw9I8EsFVuqPVvty2', // Paşabağ Rahipler Vadisi
  // denizli
  '5E_Fq_e_O9QalZh2m4L6', // Hierapolis(Pamukkale Travertenleri)
  '_5me6xqZsyxKood2kHuM', // Pamukkale Tabiat Parkı
  'RCeuwkGTdmv6mAVg_6Vo', // Hierapolis Antik Kenti
  'NLaosaUca0DxeVL43gag', // Laodikeia Kazı Evi
  'U4lreLkF_j_xdoe2LwRf', // Kaklık Mağarası Ve Yüzme Havuzu
  'xyUKfbqZMoUE9Bt8YcFD', // Tripolis Antik Kenti
  // aydin
  'LFSc5qTQCRuzKU0y8p7d', // Aphrodisias Antik Kenti
  'QCPFGMU2v7MLIGfdPJVY', // Didyma Antik Kenti
  'afEYEXEq81WlFtIUC99H', // Milet Müzesi
  'k60fi5cf6REDd3LyuWNv', // Priene Antik Kenti
  'UNuLIxWdS7Tt3sc4pJR7', // Nysa Antik Kenti
  'vmVlOK2ZFa1mPPUXTP2k', // Tralleis Antik Kent
  'bODKbMWS3vjV7XPmfDqC', // Kuşadası Kalesi
  'goyQzYxUmu3oUWR1SJSS', // Magnesia Antik Kenti
  'OFx8U3gvYq1YkvzO7Kvl', // Alinda Ören Yeri
  // canakkale
  'vRvDoGIrLBSwZBfKMtsi', // Troya Müzesi
  '0zLNL7acaPL1o2XrRrs4', // Çanakkale Şehitler Abidesi
  '3pQ8QYBItgrdtzLL_PZ0', // Assos Örenyeri
  '36nCp11CV3OX6jGhRJp7', // Kilitbahir Kalesi
  '7Tw2BgIvdrWg56ACtLHj', // Çimenlik Tabyası
  'SVG9y7Dc8RFFT61BoZMF', // 57. Alay Şehitliği
  'LA0J87WHae6iYn5GqDJI', // Conkbayırı
  'dSw8ur5SSrHsDOzJt1yj', // Bozcaada Kalesi
  'Fytc0x9t47CGG0bKFeMI', // Aynalı Çarşı
  'qd7gY9zTnLUaUPggrkrT', // Parion Antik Kenti
  'xVk00_FKLO8Gf8D1Rp0g', // Arıburnu Yarları
  'mObqIT_tV2xEIDnUM_0B', // Nusret Mayın Gemisi
  // bursa
  'spnduznOrBAwBlL9M1aN', // Ulu Cami
  'IkGFQ6bN0d9ugRpfevH9', // Yeşil Türbe
  'qwPv7pmH1OgnyKHtm7PN', // Yeşil Cami
  '1HOViMLjRsy0kMxO2SEI', // Cumalıkızık Köyü ve Cumalıkızık Etnografya Müzesi
  'n8UpPbH7TWnVtHXzO1Po', // Koza Han
  'ucYch9Ji3igGnUuVNcou', // Uludağ Bakacak Seyir Terası ve Çevresi
  's69898yu6eqVOBIwKEcy', // İznik Ayasofya Orhan Camii
  'Nri5JXxIW5sw6cWeVDcU', // İznik Göl Kapı
  'GDta6HpXxFKYVzmxhlGq', // Tophane Surları
  'ekYHTribtzIQZTnsqFdA', // Muradiye Cami
  'tMqf3QFhncetiuSMVEDJ', // Osman Gazi Türbesi
  '3YQO66uzTtEhaxvmRbJ9', // Irgandı Köprüsü
  'RNDKXVF7mhGHq_A2XBF7', // Gölyazı Kent Surları
  'h0CbJ100m3jZvOK0PRbt', // Bursa Kalesi
  // konya
  'RplUIKGOx9Wc3qjmcQma', // Mevlana Müzesi
  'O2iecrF2ppOvee0VjLlF', // Çatalhöyük Neolitik Kenti
  'gfOujQGuJ7brS9Mn5g9K', // Alaeddin Camii
  'GS9t6NXuXfLiQoBx5vhx', // Karatay Medresesi (Çini Eserler Müzesi)
  'iM8RbkFDyICk6rien9BO', // İnce Minareli Medrese (Taş ve Ahşap Eserler Müzesi)
  'WevrCKwzW709Y4rYZQYg', // Sille Aya Eleni Kilisesi
  'xLsvoP64fl3dC6FuBch3', // Kilistra Antik Kenti
  'sWE54zNxunPnGKhwEFus', // Şems-i Tebrizi Camii ve Türbesi
  // sanliurfa
  'W0MS0rpQIcFXTufTZ3UM', // Göbeklitepe
  'S8iakKQ5LSKhrnZ65b5T', // Karahan Tepe
  '31DDmn6oXG6cJmrQnTJx', // Balıklıgöl (Halil-ür Rahman Gölü)
  'gCNXWpryje4yz81D2UIs', // Harran Ulu Cami
  'IdBwvvzQyIG3iADvNMay', // Şanlıurfa Arkeoloji ve Mozaik Müzesi
  'SD3Ko7ced4nLUZjwDQp8', // Rızvaniye Cami
  // gaziantep
  'mMbBkZ0W5BdLFV0ICgoY', // Zeugma Antik Kenti
  'eXcLux99f3EfaetAP9wn', // Gaziantep Kalesi
  'LtX2tOlK14tTe9mpXQ5H', // Rumkale
  'bWkypxRhjYOGJ8-bGs54', // Bakırcılar Çarşısı
  '1EX0esNGZJ7yEqvRg9v5', // Yesemek Açık Hava Müzesi ve Heykel Atölyesi
  'ZoiRf9A82cEjmMFI1PpD', // Hamam Müzesi
  '30WdXXPrXQzZHlgna8le', // Karkamış Antik Kenti
  // mardin
  'bRKX8oaUxvCoNvHSTNcc', // Deyrulzafaran Manastırı
  '28NSMHOFwUGkgwlKOmXm', // Kasımiye Medresesi
  'MEvL7DVshKZrKRvoP0S8', // Zinciriye Medresesi
  'oWtI7B5H9O8SLpwsuk8U', // Dara Antik Kenti
  '7l4ddpMXnOmUrDH4mGrC', // Mardin Ulu Cami
  'kr8cMoi6MkZ8e9gEh0xG', // Mardin Kalesi
  'w7lohKVZUUiaAJKCGxFQ', // Midyat Konuk Evi
  '4cACNpiHMQPsK0jnwE3k', // Mor Gabriel Manastırı
  'atUblGFwp6npZThNdzbX', // Mardin Müzesi
  // diyarbakir
  'gxPeBUdZRjH28LztEkGV', // Diyarbakır Surları
  '8edW6mUTOwOl9f72Hysp', // Diyarbakır Ulu Cami
  'LJ0wWWrwK7YZMPkib8p6', // Hevsel Bahçeleri
  '62DfA2kJ8NEMo2YH7bL2', // On Gözlü Köprü
  'zeFubgFxuALUF9RfmoQ_', // Malabadi Köprüsü
  'pXQAlcX4qZss6dj5vca3', // Hasan Paşa Hanı
  'sn2L2d9DvUdNlj0VlPPf', // Dört Ayaklı Minare (Şeyh Mutahhar Cami)
  'C_VozxGfutD4ssty5oqZ', // İçkale Parkı
  // trabzon
  'yfEEz9MlhDsgPrQz4z3m', // Altındere Vadisi Milli Parkı ve Sümela Manastırı
  'bVLg8qijGKzzAYXgGfWO', // Trabzon Ayasofya Camii (Ayasofya-i Kebir Camii Şerifi)
  'NOCzMJ8W7mf6qEJct8Xs', // Uzungöl Tabiat Parkı
  'zzQzqz8f2Onr6oW72kB7', // Atatürk Köşkü
  'ZzJ1uLBoIVDF2580aF4t', // Kızlar Manastırı (Panaghia Theoskepastos Manastırı)
  'V4y17d8zE6USjJHCn84Z', // Boztepe Seyir Terası ve Doğal Yamaçlar
  // adiyaman
  'ROsb1lSfhJy-cjD76bev', // Nemrut Dağı
  'G9tG4XXxjaVFIb82yDt8', // Arsameia Antik Kenti (Nymphaion)
  '0xV9hVRW1JZVxiLrmTZu', // Cendere Köprüsü (Severan Köprüsü)
  'JR007KcqsbwnTi9T60iK', // Karakuş Tümülüsü
  '8NyYr-UikFLUYD7_Rf9D', // Perre Antik Kent Müze
  // kars
  '5epTWIj4pBD3n35iyaAw', // Ani Arkeolojik Alanı (Ani Harabeleri)
  '4zAyDedo1OkvmGFVqDUy', // Kars Kalesi
  'NCR22DW1suQbSofVgiK5', // Kümbet Camii (12 Havariler Kilisesi)
  'aXXxQZw6H2fcQCACceSu', // Sarıkamış Soğuksu Mesire Alanı
  'VSOYyLFRQt7TIEY3zM0c', // Çıldır Gölü (Kars kısmı)
  // agri
  'd-KJX7hOvb-CMu54Yf9o', // İshak Paşa Sarayı
  // van
  'f1j4hIgxJqnWMhmtaLLv', // Akdamar Adası Kilisesi
  'Xuy7zGgb2KNpondQnFab', // Van Kalesi
  'LZwTaM4vvVz8z0yqwDCJ', // Hoşap Kalesi
  'nnV33Yg20OVT7FmQ7Ksi', // Muradiye Şelalesi
  '20kPhldAzOVKA6XOPfVX', // Çavuştepe Ören Yeri
  'XVWaW3E7OMPkFOWEFbJ3', // Van Müzesi
  // erzurum
  'Uxqj4Nrbl4IeiVELqAQN', // Çifte Minareli Medrese
  'vJG6vGQLCeAF3TLVy2Mr', // Yakutiye Medresesi
  'jfv8wFfwzaXhZdCCauXT', // Tortum Şelalesi
  'JoEBa5N09E2xzscO4WYT', // Üç Kümbetler
  'qo4IU8MiR87CScutUqkZ', // Erzurum Kalesi
  'R2KIPNmsEk7K3iWyoBk5', // Aziziye Tabyaları
  'J7P4cw0RgDWSwSVz3ZwS', // Palandöken Dağı
  '3RYI9P65gyCCEMHbyjwj', // Erzurum Ulu Cami
  // sivas
  'P7ctCLK71EHarBtnjjqo', // Divriği Ulu Cami ve Darüşşifası
  'BkJUYCDfs4oVyBeWABnt', // Şifaiye Medresesi (Gök Medrese)
  'TMticLZw3Bh5aSCNFEIl', // Çifte Minareli Medrese
  'RxENO7rjWlLknOHvJQST', // Buruciye Medresesi
  'EEcXZkPsGny7xy7gL6EM', // Atatürk Kongre ve Etnografya Müzesi
  'FmzY5469djirw2KeGgGq', // Sivas Ulu Cami
  // edirne
  'rNagnfRTOCFkmTcSJueR', // Selimiye Camii
  'eTA1Tz4yTnsISt2Y7fej', // Eski Cami (Ulu Cami)
  'jIt3YstfiutzfvraDz7h', // Üç Şerefeli Cami
  'kAlDnwoH2wFvtfm6XAjx', // II.Bayezid Köprüsü
  'x6I4c6udwBKIR3BumPAe', // Meriç Köprüsü (Yeni Köprü)
  'KUMp6gX3ZOF4f8Jk1uUt', // Karaağaç Tren İstasyonu
  // karabuk
  'sMOdioghUyAbFVC0TKxa', // Safranbolu Saat Kulesi
  'hchfx9o5ljjBLZkpz9ah', // Kaymakamlar Müzesi
  'LGFCPOjX5YfZIGwrmBjl', // İncekaya Su Kemeri
  'GBiw0x7fDHOT4glMREpq', // Cinci Han
  'lrEiXUBgoCrEds55bnrR', // Hıdırlık Tepesi
  'fF8I765Q2fbJJwUEkPgv', // Bulak Mencilis Mağarası
  'jhDnJSVMwNjC4rSNUf6s', // Tokatlı Kanyonu
  'DsY1K5Ls3HRCG08BiMxy', // Yörük Köyü
  // corum
  'rAkxnRNLNftuHdw6tGAP', // Hattuşaş
  'ZpYC70cj03QjjsAlRwww', // Alacahöyük
  '-KB_ghLEJqPjgip35_CN', // Yazılıkaya
  '9QBABILIc6taH4w3Fm1C', // Çorum Müzesi
  // eskisehir
  'Pkf3uSqP7LVA1CLCvfr0', // Odunpazarı Botanik Parkı
  'j1mwiW9mNsVjUS3XsuXI', // Kurşunlu Camii - Eskişehir
  'nt7oqIEVHtk2gr2TgHFq', // Masal Şatosu (Sazova Parkı)
  'uO62RtdtUwjTRDbXVXBu', // Yazılıkaya Midas Anıtı (Midas City)
  'xtLVKgHupPWD8yXtNJnG', // Yunus Emre Mezar Ve Külliyesi
  'nCgC1xHCJ0nFGodtqVT5', // Pessinus Antik Kenti
  'tZQOPC0RVPgFYkgviNST', // Sivrihisar Kalesi
  'kEqPyzzhALmdqOQZmiux', // Lületaşı Müzesi
  // kayseri
  'N38HY1dRwV74FdqFCJQK', // Kayseri Kalesi
  'ODk83xCkXB87plkxG0CJ', // Erciyes Dağı
  'OAHwdIfexi0GpVE6pC8I', // Gevher Nesibe Türbesi
  'Ui5zZkLdnbCLRgTYLauL', // Kültepe
  'AlLvv3mpweqsgmGDi-_K', // Hunat Camii
  '6pD1VFo3Wa9TWC2DWTOl', // Döner Kümbet
  'WSvt4jQHAUKiu9ERPcZw', // Kapuzbaşı Şelaleleri
  'VZsiWxnSLtxiJcOzcXZv', // Sultan Han Kervansarayı
  '06w6GhkhbHklawE6C4bm', // Soğanlı Ören Yeri
  // amasya
  'rzK0IAJqb28ExG68SJcK', // Kral Kaya Mezarları
  'gEJCN8wipiEoywpKqIjT', // Amasya Kalesi
  'OEoHOmAbLRcrMVQW9SVn', // Yalıboyu Evleri
  'tckzNIQkyIDhrPXTiw71', // Hazeranlar Konağı Etnografya Müzesi
  'g2_B7CFk22rVMCuy7_Yc', // Borabay Gölü
  'ChDqvtz1KCpvcGIfmH34', // Ferhat Su Kanalı
  'QbddmieNhBDy2Md8QQkP', // Sabuncuoğlu Şerefeddin Tıp ve Cerrahi Tarihi Müzesi
  // tokat
  'acAjkV3KpFe2YYWjdBO8', // Ballıca Mağarası
  'B3Ry3B0wxUpRAxhjoIlY', // Tokat Kalesi
  'wKwrTRqL7YoH9SG9yVdK', // Tokat Müzesi (Gök Medrese)
  'rKWSGCbolZ5psVWr6FeE', // Niksar Kalesi
  'TKs9iekHDy7Xoqfn9FpR', // Sulusaray Sebastopolis Antik Kenti
  // hatay
  'iqp3CqklQlf5U257DKxB', // St. Pierre Kilisesi
  'sM0gxg95ADAPm9gKXQx-', // Titus Tünel Yolu
  'vmr3f3bwyZT8fO2IsuPO', // Antakya Kalesi
  'ulvWjgoZF4VAc3riGeIT', // Harbiye Şelaleleri
  'IWQZ1WKFT5F1cUAR1LdI', // Payas Kalesi
  // adana
  '5SDZxwALn9RBCoOjkh3m', // Sabancı Merkez Camii
  'FctqbzuOm0uVYDntNLG7', // Varda (Alman) Köprüsü
  'UxJVcMYDvmLdLlTs9B3V', // Anavarza Antik Kenti
  '9dgpXwWdhl9hGfig8J0M', // Yılankale
  'A07ZEx6XEu9ILkFTRK5G', // Misis Antik Kenti ve Köprüsü
  '5WVKExDI0MiyZ--jMz-g', // Ramazanoğlu Cami
  '8OPYgj8nL0l-H-mu5iwf', // Kapıkaya Kanyonu
  // mersin
  'AeIDniaWDacEYbRUAuBy', // Kızkalesi
  'dbqUkq7BPqK6o0Qa8Xv0', // Cennet ve Cehennem Mağaraları
  'cnAR2vzffZ99AbMkJd9K', // Astım Mağarası
  'bi5DPKNIqF7V7LsvPCpQ', // Mamure Kalesi
  'vtqim2ZlQF8a4718kKkR', // Tarsus Müzesi
  'wkHwCdXijAeXZ3i3Ibbp', // St. Paul Kuyusu
  'd1NCZg7B95QBZkbLMl3D', // Kanlıdivane Ören Yeri
  'MEweDWbgm3DxEBGEXGfk', // Uzuncaburç Antik Kenti
  'Ws7Zyu4CoWLZy2WLigaU', // Silifke Müzesi
  'Qje0MLmRqcHhMycgYKVs', // Kleopatra Kapısı
  'OaiZCOOk66VwIaNEbdXk', // Eshab-ı Kehf Mağarası
  'z0QBBP7cfuGAgdxiVYuv', // Alahan Manastırı
  // isparta
  '532iYBxJ0dRUIOgXMuXx', // Eğirdir Gölü
  'suEtZcQcV4im4NnJOOwJ', // Pisidia Antiokheia Antik Kenti
  'RAS9vHBadH12K5wX6Bi1', // Yalvaç Müzesi
  'i5LNEnzM-dyzm4701JJ-', // Adada Kral Yolu
  'Oa-WC9jBxiAEm82i6oIv', // Zindan Mağarası
  '2jLsMpcIAJfozWlTXC93', // Kuyucak Köyü Lavanta Tarlaları
  'Qs2XL2akmyFsidox4udq', // Kovada Gölü
  // burdur
  'sbYUKZQx3RfNY-dTFNRU', // Sagalassos Örenyeri
  'XhezLICIXWoGz6BMkDvJ', // Salda Gölü
  'jm19EVesaBlC3ozlp7Hx', // İnsuyu Mağarası
  'jDA5RN0P8YB81hu1Tj0W', // Kibyra Tiyatrosu
  'lGQ3UswH5wnDiSEpRq6Y', // Susuz Han
  'n5XdevzTcd6k8Dok0tmV', // İncir Han
  // manisa
  'yTPrqISKzZZj1Z9TJKUb', // Sardes Antik Kenti
  'Ox33J1xeMQpuin78fn8Y', // Spil Dağı Milli Parkı
  '6TB9QlkXcT0tRhEHwFBE', // Niobe Ağlayan Kaya
  'i6ATNUkJn3HOCyjQ2YxX', // Muradiye Camii ve Külliyesi
  'etoejWDJfZcyIBo7JoNh', // Sultan Camii ve Külliyesi (Mesir Camii)
  'BrCvnWPxl71qdZLYo27b', // Kula Volkanik Jeoparkı (Peribacaları)
  // kutahya
  'w8vevUY2NQg9J8g2wqWW', // Aizanoi Antik Kenti
  '9nzP5qCQVRihnxHUoKGM', // Kütahya Kalesi
  'AKhGPqAYpMJjFBYoDt0M', // Dumlupınar Şehitliği
  'A39sOFPNURL5fEMEPJT6', // Kütahya Çini Müzesi
  'DLgTMJZK9zH5MkjWb45T', // Murat Dağı
  // afyonkarahisar
  'n8KKgkqQ4Brrlj30nUBW', // Afyonkarahisar Kalesi
  'ucVv6Vz51E7QmEL6J6LH', // Afyon Konakları
  'CGvXJ2qoQS0Og7hreVLy', // Frig Vadisi ve Anıtları
  'Z6X6Vg4iMntD6V5aRVyN', // Ayazini Kaya Kilisesi
  'i66z50UN8xxvfTsedgGd', // Zafer Müzesi
  'gITwEWTY8PeRSFIGwXX0', // Mevlevi Cami
  // usak
  'rSq6AksBMvSnUJMB3FHk', // Ulubey Kanyonu
  'vXmEZ4G8Yi4LlApQrVnA', // Blaundus Antik Kenti
  'yP6K1P8fKvCi3IxBKUoi', // Uşak Arkeoloji Müzesi
  'Z6W0mHFkLRErSJ6RcMfV', // Taşyaran Vadisi
  // balikesir
  'MGYC1SSeICuCnXqfIijJ', // Cunda Adası (Alibey Adası) Tarihi Yerleşimi
  'UWnxh87U0vw6iXV9ajQ4', // Ayvalık Saatli Camii
  'I9Bi0UA6zKKynvfmpOKZ', // Şeytan Sofrası
  'beNafNbY46woe23jiAV5', // Kyzikos Antik Kenti
  'dnvGUdCMFmCaHSz9wAz0', // Zağnos Paşa Türbesi
  'xa3Tc9uMNYjmOMWjf7eZ', // Taksiyarhis Anıt Müzesi
  'GrSlmu4uDNJYFOaGKNFP', // Kapıdağ Yarımadası
  'PPwjMKVEqXbF0AFzJqqh', // Hasanboğuldu ve Sütüven Şelalesi
  'DwunyHrHfHwjA2a5gEQJ', // Daskyleion Antik Kenti
  // aksaray
  'SmtH7tVMYx6pBUV77BpK', // Ihlara Vadisi
  '5wkfQBxRuFb60JB3ZDCR', // Selime Katedrali
  'rAUbOZWkRainU270X5T2', // Aşıklı Höyük
  'GBbQ5X3u4FOPN0im865r', // Hasan Dağı
  'UgVfzXJZQo3We3r4Y0i7', // Eğri Minare
  'dks2yzijYrLRYmKSkzKN', // Güzelyurt Yeraltı Şehri(Gaziemir)
  // nigde
  '7CnOFEkgVMtNEO7E35CH', // Gümüşler Manastırı
  'BZGitEynixeJAA1eGykP', // Niğde Kalesi
  'qSin4UOjPYkqZOBIWm0V', // Tyana Ören Yeri
  'E6bngFJEWqXvJ4Fm2d3y', // Aladağlar Milli Parkı
  'OIN0HRkpAcOdKsfMfvYQ', // Sungurbey Cami
  'oUmzfH1byabJZdywoYQv', // Kemerhisar Su Kemerleri (Tyana)
  // kirsehir
  'QdU2FnPQJj5ThZXueoLf', // Cacabey Medresesi
  'h_w7_SWM_A5h5sheYOnI', // Ahi Evran Hazretleri Türbesi
  'Gmw1E5kPmKQPxNBXn2i9', // Kaman Kalehöyük
  'QR6iD6RPwjjkemuXunJ1', // Mucur Yeraltı Şehri
  '_2YXeRp_ds8RMCeQrLyr', // Seyfe Gölü
  // kastamonu
  'tUahwqUJ8PoitHQ21gSS', // Kastamonu Kalesi
  'x86W4OXIffPqW0VO8Hdf', // Valla Kanyonu
  '7Q7aIWKl9ARFVk59dKhD', // Horma Kanyonu
  'vZog4wNR51y2GaEEbbqD', // Ilgaz Dağı Milli Parkı
  'k9gDijHgto1RFQVCHlZ1', // Mahmut Bey Cami (Kasaba Köyü Cami)
  '8DjRyQfBWTPQRqOSLU_i', // Nasrullah Köprüsü
  'eczbExZmo3zw5cymdiso', // Şeyh Şaban-ı Veli Külliyesi
  'O4paKOOosaZ6jVuRsc6o', // Pompeiopolis Antik Kenti
  'yZX5gizPz2mHxpv0t6hW', // Ilıca Şelalesi
  // sinop
  'X02zvuRGYdnemF9pB9nz', // Sinop Kalesi
  'hzXPKGiCSmueKf3w1br7', // Sinop Tarihi Cezaevi Müzesi
  'PSRzuY1eUwPQ8V6bLtfT', // Hamsilos Tabiat Parkı
  'uWPlTC2CsNQjYlNo0Jyh', // Erfelek Tatlıca Şelaleleri
  '4KUElvftgWJ95qpAz6Pj', // İnceburun
  'ok4oTaSnrDFCZO3vBKxl', // Alaaddin Cami
  'A8RgGuqJu2fk3BAXkS5Z', // Akliman Tabiat Parkı
  'MDsK6WK3J0uXyWBGH2j0', // Boyabat Kalesi
  // samsun
  'c3fKSFiWFeELszoRAs5n', // Bandırma Vapuru ve Milli Mücadele Parkı Açık Hava Müzesi
  'JWwnVXjXJylfwwCabWwl', // Atatürk Anıtı (Onur Anıtı)
  '0O1ahmNvXUqD3mDjw8vm', // Gazi Müzesi
  'QmVM0MkaMFQCNB9Wr2VF', // Kızılırmak Deltası Kuş Cenneti
  'pulkP26rxSmcBuQSQOFJ', // Şahinkaya Kanyonu
  'ROSkD59dmDx89WIwzfzM', // Amisos Tepesi (Baruthane Tümülüsleri)
  // ordu
  'puwy8t0rG1atEpHYnXXp', // Boztepe & Ordu Teleferik
  'Hweb6u3mKdbzCFIz7RmJ', // Yason Kilisesi ve Yarımadası
  'OVyUIfrMn9yZANCBwWT2', // Perşembe Yaylası
  'g9bf2CHPIsIsX4plK0V6', // Çambaşı Yaylası
  'YsTMwIVBOhYp4epjBmoN', // Taşbaşı Kilisesi (Taşbaşı Kültür Merkezi)
  'pSqoB2mkTOINROUK91t6', // Kurul Kalesi Antik Kenti
  // giresun
  'hB3vUF466w0aYyq2g1us', // Giresun Kalesi
  'OmtbGVt2RtPSzCeLGDli', // Giresun Adası
  'cXRXKLHAzx5MtDw0K4SJ', // Kümbet Yaylası
  'H2kHk1vACwiD9TmUWUBS', // Tirebolu Kalesi
  'XbZK2wzJw0XVCMO-a1Tt', // Şebinkarahisar Kalesi
  '3mQL6ECor2D4Qx5JtnvB', // Mavi Göl (Kuzalan Şelalesi)
  'IFD3u7rCWwW4vWtkCW7G', // Kuzalan Tabiat Parkı
  // rize
  'ToBZvH1q91oeKdDYHRuL', // Fırtına Vadisi
  'W5sW6tP34JpJEWW44mXr', // Ayder Yaylası
  'wvSUGHHQccz41NPpP9sL', // Palovit Şelalesi
  'MadpgVDe6Hs665kmYO8D', // Rize Kalesi
  'DAv6LvxVk8QaYgAX6WyP', // Pokut Yaylası
  'b3FIoxPrFLwlgo6exE41', // Şenyuva Köyü (Çinçiva)
  // artvin
  '4VkmSJD0N66TtJGnITsH', // Karagöl-Şavşat
  'BoHLCiDaEjxcrMKrh1n3', // Borçka Karagöl Kamp Alanı
  '25TFHHbDeaOmOl7eL2AU', // Macahel Vadisi (Camili Biyosfer Rezervi)
  'JLhBy_ZQ5rzEKYo7dVuw', // İşhan Manastırı
  '6tkE8399eW51iZbWrK9t', // Artvin Kalesi (Livane Kalesi)
  'a2KDDwbeDMZsZdE8VdEA', // Hatila Vadisi Milli Parkı
  'YaKbAjmFpSAQqR2tHlO7', // Dolishane Kilisesi Cami
  'ZLPys7K0Et0SxsQ7KrZ_', // Barhal Kilisesi
  'hYmzqYiVEB7EoS4dJf6q', // Tibeti Kilisesi
  'C043Kkx8hXacsmGpWpdS', // Mençuna Şelalesi
  'YNnBYLIuA9Z0waQMOnek', // Cehennem Deresi Kanyonu
  // bayburt
  'zt3uU8wbBWYObu9il5Zh', // Bayburt Kalesi
  'qb86ZLv3rtAb8vGzhQEg', // Aydıntepe Yeraltı Şehri
  // gumushane
  'fj53erTZz8LF9oZW9iLG', // Karaca Mağarası
  'pWfXiAQ4H6qVzYdzb3h0', // Santa Harabeleri
  'm3Ndp51edXiumYb4Pyo8', // Süleymaniye Camii (Gümüşhane)
  'tSIMQ57J1OQfGmhDhpQM', // Zigana Dağı
  'Dncuo5ZMmbmCmlEDyxFF', // Tomara Şelalesi
  'zInfcRFnkXdsXIUiDjhh', // Satala Antik Kenti
  'Z9bomFXAtAcuJDcCdvTb', // Limni Gölü Tabiat Parkı
  'CI1w5sEDJp0Dlyy918gQ', // Kov Kalesi
  // erzincan
  '32BtuKpokiIIFSxwR6lI', // Girlevik Şelalesi
  'HY3uioQ8NuSZ5MOsf1XJ', // Kemah Kalesi
  'S8ikrep9ivRu3b1vNWRG', // Altıntepe Ören Yeri
  'nJgu7T1oNlA85vC3BXfK', // Otlukbeli Gölü
  'fvaITpQXSRx0UCvYzwBM', // Mama Hatun Camii
  'fosvWcXHkUc19LgUQhTk', // Karanlık Kanyon
  // tunceli
  'EULRJu8ywCnFNGJbVZRo', // Munzur Gözeleri
  'To61GzUnPHKKuNQGvKXc', // Pertek Kalesi
  'tnYVs9NGopjUkHjbNXd6', // Mazgirt Kalesi
  // elazig
  'l_p0xzXk7Lyz8FXAQ0Yk', // Harput Evi
  '54ZJybEZ6RyeAjmEzF32', // Hazar Gölü
  'sLt1yjGO5XvgHmXMLPpV', // Balakgazi Anıtı
  'Yn9dcpdKqg8bKsAwoz1q', // Buzluk Mağarası
  'uRNWvqRR5B6tZA_3xlDQ', // Palu Kalesi
  '8KTpejIqjWUzYYS28HnD', // Harput Ulu Cami
  // malatya
  'tWCDNp5IN81npQ09tZ7f', // Arslantepe Höyüğü
  'cN3IjE8Y85jmJ8T9t6hK', // Battalgazi Ulu Cami
  'EMtQGcgncV4xVhpgs5fb', // Levent Vadisi
  'VSh7dcWSQEPrYbdL2AoW', // Somuncu Baba Türbesi ve Külliyesi
  'CSjqG1UKpfsUVL3nfidN', // Günpınar Şelalesi
  'TJYUpFprVB8Y2Q0DRENn', // Tohma Kanyonu
  'iMXzjLbbDBfX162BwhQl', // Silahtar Mustafa Paşa Kervansarayı
  // bingol
  'PmVAtrwkpWeTwjByoU0w', // Yüzen Adalar Tabiat Anıtı
  'y2N9EwvtqX9vLwDCNWwI', // Zağ Mağaraları
  'ZTo6w4mkvLhockHWa2YT', // Çır Şelalesi
  // mus
  'rgX8MekOixGQiqe4Kwp1', // Murat Köprüsü
  'LBD9lsayBWPhngdMTtqZ', // Malazgirt Kalesi
  'rXtF7UQvmjNOs3EZAme9', // Arak Manastırı (Surp Garabet Manastırı Kalıntıları)
  't704LObT1sxT57LW6LbI', // Haspet Kalesi (Muş Kalesi)
  'dYXFInGCjRurcxVwA4tS', // Muş Ulu Cami
  // bitlis
  'YTUhuHzVnYQnMfLqM6rm', // Nemrut Krater Gölü
  '8F9gEx7cTsXplyCg2mIL', // Ahlat Müzesi
  'hcTbiM6tojJCotuBUEBM', // Bitlis Kalesi
  'MrGb9WDs0qjhvJWOQb6a', // Ahlat Selçuklu Mezarlığı
  '9lAGd95rcVAdangP6orI', // İhlasiye Medresesi
  'w1ID1GAOdhp5CsJO181u', // Emir Bayındır Kümbeti
  // siirt
  'NNogIYcOK8h1ZoI9QBck', // Hz. Veysel Karani Türbesi
  'QPnPLx2JPyZA2fZ5hREX', // Tillo Kalesi
  'b4CxO8lMqaFDs5KNDyp4', // Botan Vadisi Milli Parkı
  '62wI9MuUNvS3qnh4NJGF', // İbrahim Hakkı Türbesi ve Gözlemevi
  'TEIMwlQGF7JbwqDCWQe4', // Siirt Ulu Cami
  '3JpYVRn8mBNq3XBmI8Ja', // Delikli Taş (Cin Falezleri)
  // batman
  'dKoPlPanazGNDmppR3sC', // Hasankeyf Kalesi
  'MBhE8pyVlAEYFySknS5X', // Zeynel Bey Kümbeti
  'qa6Ag8YAM2eVhWmKFb2w', // Batman Müzesi
  // sirnak
  'OWXZKrouEqDcQVrju7A1', // Cizre Kalesi
  'UhWcW010REdEx718WcK2', // Nuh Peygamber Türbesi
  'uyPNBr1nltnrpue363CY', // Kasrik Boğazı
  'V1NjKE6LtWqH8zEMu0sP', // Finik Kalesi ve Ören Yeri
  'fAhUD3Wd2Bh0SIxtWfhx', // Cudi Dağı
  'nM3eKE458nAQPCQ2NjLV', // Kırmızı Medrese
  // hakkari
  '4WtpPouS5ZOnCkxnr-jN', // Cilo Buzulları
  'x1CVqTKie1h2VHu77nQk', // Zap Vadisi
  'L5OTxAwe4nVz7magDLsV', // Meydan Medresesi
  'AqWjwQldzcb8sY7OJf2D', // Sat Buzul Gölleri - İkiyaka Dağları
  // igdir
  'e5D1VNWrSy8vmvzluFXS', // Tuzluca Tuz Mağaraları
  'N6oiGnGsa2ajBEgxsagm', // Iğdır Soykırım Anıtı
  'dQ7t6FsnMWhG5VfgVdkj', // Karakale (Eski Kale Kalıntıları)
  // ardahan
  'PnnTCDUS8cvBzTzvrXmk', // Şeytan Kalesi
  'llFIEEcYzP0GU5ZRwpyG', // Ardahan Kalesi
  'FgSIXndgSglnSKZdyxnH', // Çıldır Gölü
  // kahramanmaras
  'xR2rNfLRVwwnTocCFehd', // Kahramanmaraş Kalesi
  'glVp4TKxvflvOuDApZ37', // Eshab-ı Kehf Külliyesi
  '44u7Ef7zHqEaQq2ECOIu', // Tarihi Maraş Çarşısı (Bakırcılar – Saraçhane)
  'JsoA9L2xJf0MWCBL54yT', // Yedikuyular Kayak Merkezi
  'QyHzGGJKddQHRyjHNSUa', // Afşin Ulu Cami
  // osmaniye
  '4jTwzkzoI7keS8CsvQgd', // Karatepe Aslantaş Milli Parkı
  '6W5nJ9ITVqO0vv5DSVn1', // Kastabala Antik Kenti
  'WUhnAD152QZY1pmC5DPT', // Toprakkale Kalesi
  'CULc3b1Y11gX2GOaotNO', // Hemite Kalesi
  'J7jSEBfsCluQB353f69X', // Zorkun Yaylası
  // kilis
  'RW74r9HDNDUsBV9WwWC8', // Ravanda Kalesi
  'VxSaG6xbQTURqpgnse3C', // Kilis Müzesi
  'BEdN80p1e7hgRpSlao5F', // Oylum Höyük
  '37DWueHS9jvRL1eRnzQc', // Tekke Cami
  // yalova
  'M2UzwZZg5bvTUJrFz5C1', // Termal Kaplıcaları
  '7ZqFA1MYHT3wBW1YTaCP', // Yürüyen Köşk
  'XCz1ZP8Mc0EMewQenTBe', // Sudüşen Şelalesi
  'pMqxI5DE9pnBaeyGzAKs', // Karaca Arboretum
  // kocaeli
  '15dfwTVJ246mL32liJF7', // Osman Hamdi Bey Evi ve Müzesi
  '2apVTFFx44I7Sadlyu71', // Eskihisar Kalesi
  'ItMBntnAEePKe5bqZAAG', // Hereke Dokuma Fabrikası
  '761CSrAFhp3R6Ysdwqbh', // Maşukiye Şelalesi
  'u4oZWBfumYglPpH2noSg', // İzmit Saat Kulesi
  'CJTGPBDeXx8FBaLyNzQf', // Ballıkayalar Tabiat Parkı
  // sakarya
  'C6F3KoiuvRtyRecykDn5', // Sapanca Gölü
  'W8qZBw9vemQAmRTffIgT', // Justinianus Köprüsü (Beşköprü)
  'yTw5lcXm2pQBNXO5pAwz', // Taraklı Tarihi Evleri
  'xjNfXkFjBpL1KXaezuek', // Taraklı Yunus Paşa Camii (Kurşunlu Camii)
  'Mpm934wqcOqHWLjDpWrQ', // Maden Deresi Şelalesi
  'HD83b6ObcLpUOcFwLwIT', // Acarlar Longozu
  'dSdU2UXqbB3vXS6M9RR8', // Ali Fuat Paşa Kuvayı Milliye Müzesi
  'Kfs7W1gSgNL5JvhEeJIf', // Sakarya Müzesi (Atatürk Evi Müzesi)
  // duzce
  'GjCx7v3a1fpVnmQEMGzK', // Konuralp Müzesi
  'TSd62eRMrhG4UP5im8Yp', // Konuralp Antik Kenti (Prusias ad Hypium)
  'qGZmUKQk9w1aryU1iIhd', // Güzeldere Şelalesi Tabiat Parkı
  'ZJQ3eIDZxXd7dsopQBL1', // Samandere Şelalesi Tabiat Anıtı
  'dGuTDwUXoZyKyGkVy8gD', // Efteni Gölü Yaban Hayatı Geliştirme Sahası
  // bolu
  'pgsaWKL1ToG61hj6O3cI', // Abant Gölü
  'j0KI3hZQjJQylRdz8qsq', // Yedigöller Şelalesi
  'GUrvJOCMHOV-VE1MaGam', // Gölcük Gölü
  'sV8QT9DLEglYRIrCidjH', // Mudurnu İlçe Müzesi
  '61vcCTtBK3GSZdCRdjAC', // Bolu Müzesi
  '036qghLnjSahpVQ_RWFA', // Göynük Evleri
  'ImyzdyDVKxvDPz7qJHNq', // Yıldırım Bayezid Camii (Mudurnu Ulu Camii)
  // zonguldak
  'GIaHhlquGUI5MM2waccF', // Gökgöl Mağarası
  '1euqbeG6mFwI533ncft4', // Cehennemağzı Mağaraları
  'Rsla9I8avRkUMbz8KzR8', // Ereğli Kalesi
  'xHrtHXIo2kW00Jy1a4dk', // Zonguldak Maden Müzesi
  'lqIVfhalWJVCQLHYIeJP', // Harmankaya Şelalesi
  'kGReKZ45D2bG90wzpTKw', // Filyos Kalesi
  'UqQPlvfLRm3bkqKFVVV3', // Uzun Mehmet Anıtı
  // bartin
  'YFoXR2Cy74rOVqzY2ifD', // Amasra Müzesi
  'sEcxgqLT88ySUppjthWj', // Güzelcehisar Lav Sütunları
  'BfEwvcQhkJhGmTfcQViI', // Bartın Kent Tarihi Müzesi
  'CpOUKB4bF8ULg1zl0p1u', // İnkumu Plajı
  // cankiri
  'N520XU9dRwdNq77pPEik', // Çankırı Kalesi
  'xAxfzZyv6182R47YPXtD', // Çankırı Tuz Mağarası
  'zj6h8Dd0lv6jIXOzTXVO', // Çankırı Müzesi
  // kirikkale
  'Z3IgADfxvn5ckbT3xT7u', // Hasandede Camii ve Türbesi
  'lNt2LX9CYCPJ0e8zsEY4', // Çeşnigir Kanyonu
  // yozgat
  'NKVTIfGJo2QdNknXNYq1', // Çapanoğlu Büyük Cami (Ulu Cami)
  'f76Izo6DY5lQvsgEtsZQ', // Kerkenes Harabeleri (Kerkenes Dağı Şehri)
  '09QJA6c9PlfqM6dZKd4F', // Yozgat Saat Kulesi
  '0SsNVj0hKyVvGEsuDUr2', // Sarıkaya Roma Hamamı (Basilica Therma)
  'itwnCZZe3y7Pg653fqNv', // Kazankaya Kanyonu
  // kirklareli
  'QaDwpwzqifpdyk0C64CI', // Dupnisa Mağarası
  'py88-iQ5FWqvJ9dzKbmI', // İğneada Feneri
  'vZuMsx9cgAOQaQpz8sJm', // İğneada Longoz Ormanları Milli Parkı
  '66xOfAKJ4JAnVVFi3wLU', // Hızır Bey Cami
  '69KL6nfdvRqGCGH2jw42', // Kıyıköy Kalesi
  'TuzTzJGrqQP7Wvx5At4L', // Kıyıköy Aya Nikola Manastırı
  'XbYxy343ax79RB4UEBaL', // Kırklareli Müzesi
  'YCAS4pdEh__nVrnCXW2q', // Babaeski Köprüsü
  // tekirdag
  'c2MGM5FzG5dmQ8Yra4tV', // Namık Kemal Evi Müzesi
  'I65oO0mPV5c1Mdxt9B9C', // Tekirdağ Müzesi (Rakoczi Evi)
  'AocrettYiufMzNjmIwUl', // Rüstem Paşa Cami
  'Mdp2dlVH9y9N51CKDVsy', // Perinthos Antik Kenti
  '9d7srJzLvxWLCYGmHed9', // Ganos Dağı (Uçmakdere Bölgesi)
  // bilecik
  '1ugBcwGJAeFuh8lcHBII', // Ertuğrul Gazi Türbesi
  'Pe5MRgtot4vWfs05Yga5', // Bilecik Müzesi
  'VAER_MRmoEZFdyncDD0D', // Osman Gazi Cami
  'h9e76xjIxmb28fsc25YN', // Osmaneli Aya Yorgi Kilisesi
  'jr6T4JB9auYYOqDKzFmV', // Pelitözü Göleti
  // karaman
  'nCX1O1sRtm9xlHYien60', // Karaman Kalesi
  'znahk7rsMRXoZ4bWe7qM', // Binbir Kilise (Madenshehir Antik Kenti)
  'oMLX8GaPuVA3m2jAMxML', // Hatuniye Medresesi
];

const RANK = new Map(FEATURED_PLACE_IDS.map((id, i) => [id, i]));

export function isFeatured(id: string): boolean {
  return RANK.has(id);
}

/** Öne çıkanlar başta (bilinirlik sırasıyla), diğerleri geldiği sırada */
export function featuredFirst<T extends { id: string }>(places: T[]): T[] {
  const rank = (p: T) => RANK.get(p.id) ?? Infinity;
  const featured = places.filter((p) => RANK.has(p.id)).sort((a, b) => rank(a) - rank(b));
  return featured.length ? [...featured, ...places.filter((p) => !RANK.has(p.id))] : places;
}
