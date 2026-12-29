import type { LegalContentMap } from '../types';

export const PRIVACY_CONTENT: LegalContentMap = {
  tr: {
    title: 'Gizlilik Politikası',
    metaDescription:
      'Kitabe gizlilik politikası ve KVKK aydınlatma metni. Kişisel verilerinizin nasıl işlendiği, saklandığı ve haklarınız.',
    sections: [
      {
        title: 'Veri Sorumlusu',
        paragraphs: [
          '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca veri sorumlusu:',
          'Resul GINDA · Talas/Kayseri, Türkiye · info@kitabe.org',
        ],
      },
      {
        title: 'İşlenen Kişisel Veriler',
        list: [
          'Kimlik: ad, soyad',
          'İletişim: e-posta adresi',
          'Kullanım: favoriler, rota bilgileri, yer önerileri',
          'Konum: yalnızca izin verdiğinizde',
          'Teknik: cihaz bilgisi, IP adresi, çerezler',
        ],
      },
      {
        title: 'İşleme Amaçları',
        list: [
          'Uygulama ve web hizmetlerinin sunulması',
          'Hesap yönetimi ve kimlik doğrulama',
          'Favoriler ve rota özellikleri',
          'Yer önerilerinin değerlendirilmesi',
          'İstatistik ve hizmet iyileştirme',
          'Yasal yükümlülüklerin yerine getirilmesi',
        ],
      },
      {
        title: 'Üçüncü Taraf Hizmetler',
        paragraphs: [
          'Hizmet sunumu için Google Firebase (kimlik doğrulama, bildirimler), Google AdMob (mobil uygulamada reklam), Google AdSense (web sitesinde reklam), Google Analytics (kullanım istatistikleri) ve Meta Pixel (reklam ölçümü) kullanılabilir. Bu hizmetler kendi gizlilik politikalarına tabidir: https://policies.google.com/privacy ve https://www.facebook.com/privacy/policy',
        ],
      },
      {
        title: 'Çerezler ve Reklam',
        paragraphs: [
          'Web sitemizdeki reklamlar Google AdSense aracılığıyla gösterilir. Google dahil üçüncü taraf satıcılar, bu siteye veya diğer sitelere yaptığınız önceki ziyaretlere dayalı reklamlar sunmak için çerezler kullanır.',
          'Google\'ın reklam çerezlerini kullanması, Google\'ın ve iş ortaklarının bu siteye ve/veya internetteki diğer sitelere yaptığınız ziyaretlere dayalı olarak size reklam sunmasını sağlar.',
          'Kişiselleştirilmiş reklamları Google Reklam Ayarları sayfasından kapatabilirsiniz: https://adssettings.google.com — Diğer üçüncü taraf satıcıların kişiselleştirilmiş reklam çerezlerini ise https://www.aboutads.info/choices adresinden devre dışı bırakabilirsiniz.',
          'Google\'ın, hizmetlerini kullanan sitelerden gelen bilgileri nasıl kullandığını şu sayfada okuyabilirsiniz: https://policies.google.com/technologies/partner-sites',
          'Ölçüm ve reklam çerezleri yalnızca izin verirseniz yerleştirilir; ilk ziyaretinizde tercihiniz sorulur. Tercihinizi istediğiniz zaman sayfanın altındaki "Çerez ayarları" düğmesinden değiştirebilirsiniz. Reklamlara izin veren Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre ziyaretçilerine ayrıca Google sertifikalı onay penceresi gösterilebilir.',
          'Google Analytics ve Meta Pixel, sitenin nasıl kullanıldığını ölçmek için çerez kullanır. Şifre sıfırlama ve e-posta doğrulama sayfalarında bu araçlar çalıştırılmaz.',
          'Ziyaretleri kendi sunucumuzda çalışan Umami ile de sayarız. Umami çerez kullanmaz ve IP adresinizi saklamaz; sayfa, ülke/şehir, cihaz türü ve geldiğiniz siteyi kaydeder.',
          'Çerezleri tarayıcı ayarlarınızdan silebilir veya engelleyebilirsiniz; bu durumda sitenin bazı özellikleri beklendiği gibi çalışmayabilir.',
        ],
      },
      {
        title: 'Ziyaretler ve Gezi Günlüğü',
        paragraphs: [
          'Bir yerde damga aldığınızda yeri, tarihi ve o anki konumunuzu kaydederiz. Konum, gerçekten orada olduğunuzu doğrulamak için kullanılır.',
          'Size yakın yerleri önerebilmek için yaşadığınız ili seçmenizi isteyebiliriz. Yalnızca seçtiğiniz ilin adını saklarız; konum izni verdiyseniz ili telefonunuz bulup önerir, tam konumunuz bu özellik için sunucuya gönderilmez. Seçiminizi Bildirim Ayarları ekranından değiştirebilir veya kaldırabilirsiniz.',
          'Gezi günlüğüne not ve fotoğraf eklemek isteğe bağlıdır. Bunları uygulamada yalnızca siz görürsünüz; başka kullanıcılara gösterilmez ve reklam için kullanılmaz. Bir paylaşım kartı oluşturup gönderirseniz, karttaki bilgileri seçtiğiniz kişiler veya uygulamalar da görür.',
          'Günlük kayıtları kendi sunucumuzda, yedekleri ise en fazla 14 gün boyunca Cloudflare depolama hizmetinde saklanır. Fotoğrafın içindeki konum ve cihaz bilgisi, fotoğraf kaydedilmeden önce silinir.',
          'Notu ve fotoğrafı istediğiniz zaman günlükten silebilirsiniz. Hesabınızı silerseniz hepsi silinir; yedek kopyalardakiler yedeklerin süresi dolunca silinir.',
          'Lütfen günlüğe başkalarının özel bilgilerini ya da sağlık gibi hassas bilgileri yazmayın.',
        ],
      },
      {
        title: 'Gezi Planlayıcı ve Yol Tarifi',
        paragraphs: [
          'Yapay zekâ ile gezi planı istediğinizde seçtiğiniz şehir, gün sayısı, kiminle gezdiğiniz, sevdiğiniz türler, yazdığınız not ve mevcut planınız, planı hazırlaması için OpenRouter üzerinden bir yapay zekâ modeline (Anthropic Claude) gönderilir. Adınız, e-postanız, hesap numaranız ve konumunuz gönderilmez. Bu hizmetlerin sunucuları yurt dışında olabilir; verileri toplamayan sağlayıcıların kullanılmasını şart koşarız.',
          'Nota adınız, telefonunuz ya da sağlık bilginiz gibi kişisel bilgiler yazmayın. Planı ve notunuzu hesabınızda saklarız; planı istediğiniz zaman silebilirsiniz. Planlayıcıya yazdıklarınız ve aldığınız cevaplar ayrıca 90 gün saklanır; Kitabe yöneticisi bunları kötüye kullanımı önlemek ve planlayıcıyı geliştirmek için görebilir. Hesabınızı silerseniz planlarınız ve bu kayıtlar da silinir; yalnızca isteğin zamanı, maliyeti ve hesap numarası, içeriği olmadan kalır.',
          'Yol tarifi başlattığınızda başlangıç konumunuz ve duraklar, rotayı hesaplamak için kendi sunucumuza gönderilir ve orada saklanmaz. İnternetten açılan harita görüntüleri OpenFreeMap\'ten yüklenir; bu hizmet IP adresinizi ve baktığınız bölgeyi görebilir.',
          'Telefona indirdiğiniz rotalar ve haritalar yalnızca telefonunuzda durur.',
        ],
      },
      {
        title: 'Hesap Hareketleri',
        paragraphs: [
          'Oturum açıkken girdiğiniz sayfalar ve yerler, rota, favori, ziyaret ve paylaşım işlemleri, giriş ve şifre değişikliği zamanları, son giriş zamanı, mağazadan alınan Plus üyeliğinin türü.',
          'Sonuç vermeyen aramaların metni, hangi yerlerin eksik olduğunu görmek için kaydedilir. Uygulama beklenmedik bir hatayla kapanırsa hatanın metni, açık olan ekran, telefon modeli ve sürüm bilgisi bize gönderilir. Bu iki kayda adınız, e-postanız veya hesap numaranız yazılmaz; ikisi de 90 gün sonra silinir.',
          'Hesap hareketleri 90 gün sonra silinir. Bu kayıtları yalnızca Kitabe yöneticisi; destek vermek, kötüye kullanımı önlemek ve uygulamayı geliştirmek için görür. Şifreniz, günlük notlarınız ve konumunuz bu kayıtlara yazılmaz.',
        ],
      },
      {
        title: 'Veri Saklama',
        paragraphs: [
          'Kişisel verileriniz, işleme amacının gerektirdiği süre boyunca ve yasal saklama sürelerine uygun olarak muhafaza edilir.',
        ],
      },
      {
        title: 'Haklarınız (KVKK md. 11)',
        list: [
          'Verilerinizin işlenip işlenmediğini öğrenme',
          'İşlenmişse bilgi talep etme',
          'Amacına uygun kullanılıp kullanılmadığını öğrenme',
          'Aktarıldığı üçüncü kişileri bilme',
          'Düzeltme, silme veya yok etme talep etme',
        ],
      },
      {
        title: 'Hesap Silme',
        paragraphs: [
          'Kitabe (KitabeApp) hesabınızı uygulama içinden Hesap Ayarları → Hesabımı Sil ile ya da kitabe.org/delete-account adresinde giriş yaparak kalıcı olarak silebilirsiniz. Giriş yapamıyorsanız kayıtlı e-posta adresinizden info@kitabe.org adresine yazın.',
          'Silinenler: ad, e-posta, şifre, profil fotoğrafı, favoriler, ziyaretler ve damgalar, hesap hareketleri, günlük notları ve fotoğrafları, puan ve yorumlar, fotoğraf gönderim kayıtları, yayımlanmamış yer önerileri ve hesabınızla gönderdiğiniz iletişim formları.',
          'Kalanlar: yayımlanmış yer bilgileri ve fotoğraflar, adınız ve e-postanız olmadan. Yedek kopyalar ve yasal olarak saklanması gereken kayıtlar, saklama süreleri dolunca silinir.',
          'Hesabınızı silmeden yalnızca bazı verilerinizin (örneğin konum kayıtlı ziyaretler, yorumlar ya da fotoğraflar) silinmesini istemek için info@kitabe.org adresine hangi verileri istediğinizi yazın.',
        ],
      },
      {
        title: 'İletişim',
        paragraphs: ['KVKK başvuruları: info@kitabe.org'],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    metaDescription:
      'Kitabe privacy policy. How we collect, use and protect your personal data on kitabe.org and mobile apps.',
    sections: [
      {
        title: 'Data Controller',
        paragraphs: [
          'Data controller under applicable Turkish data protection law (KVKK):',
          'Resul GINDA · Talas/Kayseri, Turkey · info@kitabe.org',
        ],
      },
      {
        title: 'Personal Data We Process',
        list: [
          'Identity: first name, last name',
          'Contact: email address',
          'Usage: favourites, routes, place suggestions',
          'Location: only when you grant permission',
          'Technical: device info, IP address, cookies',
        ],
      },
      {
        title: 'Purposes of Processing',
        list: [
          'Providing web and mobile services',
          'Account management and authentication',
          'Favourites and route features',
          'Reviewing user-submitted places',
          'Analytics and service improvement',
          'Legal compliance',
        ],
      },
      {
        title: 'Third-Party Services',
        paragraphs: [
          'We may use Google Firebase (authentication, notifications), Google AdMob (ads in the mobile app), Google AdSense (ads on the website), Google Analytics (usage statistics) and Meta Pixel (ad measurement). Each provider has its own privacy policy: https://policies.google.com/privacy and https://www.facebook.com/privacy/policy',
        ],
      },
      {
        title: 'Cookies and Advertising',
        paragraphs: [
          'Ads on this website are served by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.',
          'Google\'s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.',
          'You may opt out of personalised advertising in Google Ads Settings: https://adssettings.google.com — You can also opt out of other third-party vendors\' use of cookies for personalised advertising at https://www.aboutads.info/choices',
          'Learn how Google uses information from sites that use its services: https://policies.google.com/technologies/partner-sites',
          'Measurement and advertising cookies are set only with your permission; we ask for your choice on your first visit. You can change it at any time with the "Cookie settings" button at the bottom of the page. Visitors from the European Economic Area, the United Kingdom and Switzerland who allow advertising may also see a Google-certified consent dialog.',
          'Google Analytics and Meta Pixel use cookies to measure how the site is used. These tools do not run on password reset or email verification pages.',
          'We also count visits with Umami, which runs on our own server. Umami uses no cookies and does not store your IP address; it records the page, country/city, device type and referring site.',
          'You can delete or block cookies in your browser settings; some features of the site may then not work as expected.',
        ],
      },
      {
        title: 'Visits and Travel Diary',
        paragraphs: [
          'When you collect a stamp at a place, we record the place, the date and your location at that moment. The location is used to check that you were really there.',
          'We may ask which province you live in so that we can suggest places near you. We store only the name of the province you choose; if you allowed location access, your phone works out the province and suggests it, and your exact location is not sent to the server for this feature. You can change or clear your choice in Notification Settings.',
          'Adding notes and photos to the travel diary is optional. In the app, only you can see them; they are not shown to other users or used for advertising. If you create and send a share card, the people or apps you choose will also see what is on the card.',
          'Diary entries are stored on our own server, and backup copies are kept in Cloudflare storage for up to 14 days. Location and device details inside a photo are removed before the photo is saved.',
          'You can delete a note or photo from the diary at any time. If you delete your account, all of them are deleted; copies in backups are deleted when the backups expire.',
          'Please do not write other people\'s private information, or sensitive information such as health details, in the diary.',
        ],
      },
      {
        title: 'Trip Planner and Directions',
        paragraphs: [
          'When you ask for an AI trip plan, the city, number of days, who you travel with, the kinds of places you like, your note and your current plan are sent through OpenRouter to an AI model (Anthropic Claude) to prepare the plan. Your name, email, account number and location are not sent. The servers of these services may be outside your country; we require providers that do not collect the data.',
          'Please do not write personal details such as your name, phone number or health information in the note. We keep the plan and your note in your account, and you can delete a plan at any time. What you write to the planner and the answers you get are also kept for 90 days; the Kitabe administrator can see them to prevent misuse and improve the planner. If you delete your account, your plans and these records are deleted too; only the time and cost of each request and the account number remain, without its content.',
          'When you start directions, your starting location and stops are sent to our own server to calculate the route and are not stored there. Online map images are loaded from OpenFreeMap, which may see your IP address and the area you are viewing.',
          'Routes and maps you download stay only on your phone.',
        ],
      },
      {
        title: 'Account Activity',
        paragraphs: [
          'While signed in, the pages and places you open, route, favourite, visit and sharing actions, times of sign-in and password changes, last seen time, and the type of Plus membership bought in the store.',
          'The text of searches that return no result is recorded so we can see which places are missing. If the app closes because of an unexpected error, the error text, the open screen, the phone model and version details are sent to us. Your name, email and account number are not written to either record; both are deleted after 90 days.',
          'Account activity is deleted after 90 days. Only the Kitabe administrator can see it, to provide support, prevent misuse and improve the app. Your password, diary notes and location are not written to these records.',
        ],
      },
      {
        title: 'Retention',
        paragraphs: [
          'Data is retained for as long as necessary for the stated purposes and as required by law.',
        ],
      },
      {
        title: 'Your Rights',
        list: [
          'Know whether your data is processed',
          'Request information about processing',
          'Request correction or deletion',
          'Object to processing where applicable',
        ],
      },
      {
        title: 'Account Deletion',
        paragraphs: [
          'You can permanently delete your Kitabe (KitabeApp) account in the app under Account Settings → Delete My Account, or by signing in at kitabe.org/delete-account. If you cannot sign in, email info@kitabe.org from your registered address.',
          'Deleted: name, email, password, profile photo, favourites, visits and stamps, account activity, diary notes and photos, ratings and comments, photo submission records, unpublished place suggestions, and contact forms sent from your account.',
          'Kept: published place information and photos, without your name or email. Backup copies and records we must keep by law are deleted when their retention period ends.',
          'To have only some of your data deleted (for example visits with location, comments or photos) without deleting your account, email info@kitabe.org and tell us which data.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: ['Privacy enquiries: info@kitabe.org'],
      },
    ],
  },
  ru: {
    title: 'Политика конфиденциальности',
    metaDescription:
      'Политика конфиденциальности Kitabe: как мы обрабатываем персональные данные на сайте и в приложениях.',
    sections: [
      {
        title: 'Оператор данных',
        paragraphs: [
          'Оператор персональных данных:',
          'Resul GINDA · Talas/Kayseri, Турция · info@kitabe.org',
        ],
      },
      {
        title: 'Обрабатываемые данные',
        list: [
          'Имя и фамилия',
          'Адрес электронной почты',
          'Избранное, маршруты, предложения мест',
          'Геолокация — только с разрешения',
          'Технические данные: устройство, IP, cookie',
        ],
      },
      {
        title: 'Цели обработки',
        list: [
          'Предоставление веб- и мобильных услуг',
          'Управление учётной записью',
          'Функции избранного и маршрутов',
          'Модерация предложений мест',
          'Аналитика и улучшение сервиса',
          'Соблюдение законодательства',
        ],
      },
      {
        title: 'Сторонние сервисы',
        paragraphs: [
          'Могут использоваться Google Firebase (аутентификация, уведомления), Google AdMob (реклама в мобильном приложении), Google AdSense (реклама на сайте), Google Analytics (статистика использования) и Meta Pixel (измерение эффективности рекламы). Действуют политики конфиденциальности этих провайдеров: https://policies.google.com/privacy и https://www.facebook.com/privacy/policy',
        ],
      },
      {
        title: 'Cookie и реклама',
        paragraphs: [
          'Реклама на сайте показывается через Google AdSense. Сторонние поставщики, в том числе Google, используют файлы cookie для показа рекламы на основе ваших предыдущих посещений этого и других сайтов.',
          'Рекламные файлы cookie позволяют Google и его партнёрам показывать вам рекламу на основе посещений этого сайта и/или других сайтов в интернете.',
          'Отключить персонализированную рекламу можно в настройках рекламы Google: https://adssettings.google.com — Отказаться от использования файлов cookie другими сторонними поставщиками для персонализированной рекламы можно на странице https://www.aboutads.info/choices',
          'Как Google использует данные сайтов, которые пользуются его сервисами: https://policies.google.com/technologies/partner-sites',
          'Файлы cookie для статистики и рекламы устанавливаются только с вашего согласия; мы спрашиваем о нём при первом посещении. Изменить выбор можно в любой момент с помощью кнопки «Настройки cookie» внизу страницы. Посетителям из Европейской экономической зоны, Великобритании и Швейцарии, разрешившим рекламу, может дополнительно показываться окно согласия, сертифицированное Google.',
          'Google Analytics и Meta Pixel используют файлы cookie для измерения посещаемости. На страницах сброса пароля и подтверждения e-mail эти инструменты не запускаются.',
          'Мы также считаем посещения с помощью Umami на собственном сервере. Umami не использует файлы cookie и не хранит ваш IP-адрес; записываются страница, страна/город, тип устройства и сайт, с которого вы пришли.',
          'Файлы cookie можно удалить или заблокировать в настройках браузера; в этом случае некоторые функции сайта могут работать некорректно.',
        ],
      },
      {
        title: 'Посещения и дневник путешествий',
        paragraphs: [
          'Когда вы получаете штамп, мы сохраняем место, дату и ваше местоположение в этот момент. Местоположение нужно, чтобы проверить, что вы действительно были там.',
          'Мы можем спросить, в какой провинции вы живёте, чтобы предлагать места рядом с вами. Мы храним только название выбранной провинции; если доступ к местоположению разрешён, телефон сам определяет и предлагает её, а точное местоположение для этой функции на сервер не отправляется. Изменить или убрать выбор можно в настройках уведомлений.',
          'Добавлять в дневник заметки и фотографии необязательно. В приложении их видите только вы: они не показываются другим пользователям и не используются для рекламы. Если вы создадите карточку и отправите её, её содержимое увидят и те люди или приложения, которые вы выбрали.',
          'Записи дневника хранятся на нашем собственном сервере, а резервные копии — до 14 дней в хранилище Cloudflare. Сведения о местоположении и устройстве удаляются из фотографии до её сохранения.',
          'Заметку или фотографию можно удалить из дневника в любое время. При удалении аккаунта удаляются все записи; копии в резервных архивах удаляются по окончании срока их хранения.',
          'Пожалуйста, не записывайте в дневник личные данные других людей и чувствительные сведения, например о здоровье.',
        ],
      },
      {
        title: 'Планировщик поездок и маршруты',
        paragraphs: [
          'Когда вы просите составить план поездки с помощью ИИ, выбранный город, число дней, состав компании, любимые виды мест, ваша заметка и текущий план передаются через OpenRouter модели ИИ (Anthropic Claude), которая готовит план. Ваше имя, электронная почта, номер аккаунта и местоположение не передаются. Серверы этих сервисов могут находиться за пределами вашей страны; мы требуем использовать поставщиков, которые не собирают эти данные.',
          'Не указывайте в заметке личные сведения, например имя, телефон или данные о здоровье. План и заметка хранятся в вашем аккаунте, план можно удалить в любой момент. Кроме того, ваши сообщения планировщику и его ответы хранятся 90 дней; администратор Kitabe может видеть их, чтобы предотвращать злоупотребления и улучшать планировщик. При удалении аккаунта удаляются и планы, и эти записи; остаются только время и стоимость запроса и номер аккаунта, без содержания.',
          'Когда вы запускаете навигацию, начальная точка и остановки передаются на наш собственный сервер для расчёта маршрута и там не сохраняются. Изображения онлайн-карты загружаются из OpenFreeMap; этот сервис может видеть ваш IP-адрес и просматриваемую область.',
          'Скачанные маршруты и карты хранятся только в вашем телефоне.',
        ],
      },
      {
        title: 'Действия в аккаунте',
        paragraphs: [
          'Открытые страницы и места при выполненном входе, действия с маршрутом, избранным, посещениями и отправкой, время входа и смены пароля, время последнего входа, вид подписки Plus, купленной в магазине.',
          'Текст поисковых запросов без результатов сохраняется, чтобы мы видели, каких мест не хватает. Если приложение закрывается из-за непредвиденной ошибки, нам отправляются текст ошибки, открытый экран, модель телефона и сведения о версии. Имя, электронная почта и номер аккаунта в эти записи не попадают; обе удаляются через 90 дней.',
          'Записи о действиях в аккаунте удаляются через 90 дней. Их видит только администратор Kitabe: для поддержки, предотвращения злоупотреблений и улучшения приложения. Пароль, заметки дневника и местоположение в эти записи не попадают.',
        ],
      },
      {
        title: 'Хранение',
        paragraphs: ['Данные хранятся в течение срока, необходимого для целей обработки.'],
      },
      {
        title: 'Ваши права',
        list: [
          'Узнать о факте обработки',
          'Запросить информацию',
          'Исправить или удалить данные',
          'Отозвать согласие где применимо',
        ],
      },
      {
        title: 'Удаление аккаунта',
        paragraphs: [
          'Вы можете навсегда удалить аккаунт Kitabe (KitabeApp) в настройках аккаунта в приложении или войдя на странице kitabe.org/delete-account. Если войти не удаётся, напишите на info@kitabe.org с адреса, указанного при регистрации.',
          'Удаляются: имя, электронная почта, пароль, фото профиля, избранное, посещения и штампы, действия в аккаунте, заметки и фотографии дневника, оценки и комментарии, записи об отправленных фотографиях, неопубликованные предложения мест и обращения, отправленные из аккаунта.',
          'Сохраняются: опубликованные сведения о местах и фотографии, без вашего имени и почты. Резервные копии и записи, которые мы обязаны хранить по закону, удаляются по окончании срока хранения.',
          'Чтобы удалить только часть данных (например, посещения с координатами, комментарии или фотографии), не удаляя аккаунт, напишите на info@kitabe.org, какие данные нужно удалить.',
        ],
      },
      {
        title: 'Контакты',
        paragraphs: ['info@kitabe.org'],
      },
    ],
  },
  ar: {
    title: 'سياسة الخصوصية',
    metaDescription:
      'سياسة خصوصية Kitabe: كيف نجمع ونستخدم ونحمي بياناتك الشخصية على الموقع والتطبيقات.',
    sections: [
      {
        title: 'مسؤول البيانات',
        paragraphs: [
          'مسؤول معالجة البيانات الشخصية:',
          'Resul GINDA · Talas/Kayseri، تركيا · info@kitabe.org',
        ],
      },
      {
        title: 'البيانات التي نعالجها',
        list: [
          'الاسم واللقب',
          'البريد الإلكتروني',
          'المفضلة والمسارات واقتراحات الأماكن',
          'الموقع — بإذنك فقط',
          'بيانات تقنية: الجهاز وIP وملفات تعريف الارتباط',
        ],
      },
      {
        title: 'أغراض المعالجة',
        list: [
          'تقديم خدمات الويب والتطبيق',
          'إدارة الحساب والمصادقة',
          'المفضلة والمسارات',
          'مراجعة اقتراحات الأماكن',
          'التحليلات وتحسين الخدمة',
          'الامتثال القانوني',
        ],
      },
      {
        title: 'خدمات الطرف الثالث',
        paragraphs: [
          'قد نستخدم Google Firebase (المصادقة والإشعارات) وGoogle AdMob (الإعلانات في التطبيق) وGoogle AdSense (الإعلانات على الموقع) وGoogle Analytics (إحصاءات الاستخدام) وMeta Pixel (قياس الإعلانات). تخضع هذه الخدمات لسياسات الخصوصية الخاصة بمزوديها: https://policies.google.com/privacy و https://www.facebook.com/privacy/policy',
        ],
      },
      {
        title: 'ملفات تعريف الارتباط والإعلانات',
        paragraphs: [
          'تُعرض الإعلانات على هذا الموقع عبر Google AdSense. يستخدم مورّدو الجهات الخارجية، ومنهم Google، ملفات تعريف الارتباط لعرض إعلانات استنادًا إلى زياراتك السابقة لهذا الموقع أو لمواقع أخرى.',
          'يتيح استخدام Google لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض إعلانات لك استنادًا إلى زياراتك لهذا الموقع و/أو لمواقع أخرى على الإنترنت.',
          'يمكنك إيقاف الإعلانات المخصّصة من إعدادات إعلانات Google: https://adssettings.google.com — كما يمكنك إيقاف استخدام مورّدي الجهات الخارجية الآخرين لملفات تعريف الارتباط للإعلانات المخصّصة عبر https://www.aboutads.info/choices',
          'لمعرفة كيفية استخدام Google للمعلومات الواردة من المواقع التي تستخدم خدماتها: https://policies.google.com/technologies/partner-sites',
          'لا توضع ملفات القياس والإعلانات إلا بإذنك، ونسألك عن اختيارك في زيارتك الأولى. يمكنك تغييره في أي وقت من زر «إعدادات ملفات الارتباط» أسفل الصفحة. وقد تظهر أيضاً نافذة موافقة معتمدة من Google لزوار المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا الذين يسمحون بالإعلانات.',
          'تستخدم Google Analytics وMeta Pixel ملفات تعريف الارتباط لقياس كيفية استخدام الموقع، ولا تعمل هذه الأدوات في صفحات إعادة تعيين كلمة المرور وتأكيد البريد الإلكتروني.',
          'نُحصي الزيارات أيضاً بواسطة Umami على خادمنا. لا يستخدم Umami ملفات تعريف الارتباط ولا يخزّن عنوان IP؛ بل يسجّل الصفحة والدولة/المدينة ونوع الجهاز والموقع الذي أتيت منه.',
          'يمكنك حذف ملفات تعريف الارتباط أو حظرها من إعدادات المتصفح، وقد لا تعمل بعض ميزات الموقع كما ينبغي عندئذٍ.',
        ],
      },
      {
        title: 'الزيارات ومذكرات السفر',
        paragraphs: [
          'عندما تحصل على ختم في مكان ما نسجل المكان والتاريخ وموقعك في تلك اللحظة. ويُستخدم الموقع للتحقق من أنك كنت هناك فعلًا.',
          'قد نسألك عن الولاية التي تعيش فيها كي نقترح أماكن قريبة منك. نحفظ اسم الولاية التي تختارها فقط؛ وإذا سمحت بالوصول إلى الموقع يحددها هاتفك ويقترحها، ولا يُرسل موقعك الدقيق إلى الخادم لهذه الميزة. يمكنك تغيير اختيارك أو إزالته من إعدادات الإشعارات.',
          'إضافة الملاحظات والصور إلى مذكرات السفر اختيارية. ولا يراها في التطبيق أحد سواك، فلا تُعرض على مستخدمين آخرين ولا تُستخدم للإعلانات. وإذا أنشأت بطاقة مشاركة وأرسلتها فسيرى محتواها أيضًا الأشخاص أو التطبيقات التي اخترتها.',
          'تُحفظ المذكرات على خادمنا الخاص، وتُحفظ نسخها الاحتياطية في خدمة تخزين Cloudflare لمدة لا تتجاوز 14 يومًا. وتُحذف من الصورة بيانات الموقع والجهاز قبل حفظها.',
          'يمكنك حذف أي ملاحظة أو صورة من المذكرات في أي وقت. وإذا حذفت حسابك حُذفت كلها، أما النسخ الاحتياطية فتُحذف عند انتهاء مدة حفظها.',
          'نرجو ألا تكتب في المذكرات معلومات خاصة بالآخرين أو معلومات حساسة مثل البيانات الصحية.',
        ],
      },
      {
        title: 'مخطط الرحلات والاتجاهات',
        paragraphs: [
          'عندما تطلب خطة رحلة بالذكاء الاصطناعي، تُرسل المدينة وعدد الأيام ومن يرافقك وأنواع الأماكن التي تحبها وملاحظتك وخطتك الحالية عبر OpenRouter إلى نموذج ذكاء اصطناعي (Anthropic Claude) لإعداد الخطة. لا يُرسل اسمك ولا بريدك الإلكتروني ولا رقم حسابك ولا موقعك. قد تكون خوادم هذه الخدمات خارج بلدك، ونشترط استخدام مزودين لا يجمعون هذه البيانات.',
          'يُرجى عدم كتابة معلومات شخصية في الملاحظة مثل اسمك أو رقم هاتفك أو معلوماتك الصحية. نحفظ الخطة وملاحظتك في حسابك، ويمكنك حذف الخطة في أي وقت. كما يُحفظ ما تكتبه للمخطط وما تتلقاه من إجابات لمدة 90 يومًا، ويمكن لمدير Kitabe الاطلاع عليه لمنع إساءة الاستخدام وتحسين المخطط. إذا حذفت حسابك تُحذف خططك وهذه السجلات أيضًا، ولا يبقى سوى وقت الطلب وتكلفته ورقم الحساب من دون المحتوى.',
          'عند بدء الاتجاهات، يُرسل موقع انطلاقك ومحطاتك إلى خادمنا الخاص لحساب المسار، ولا تُحفظ هناك. تُحمّل صور الخريطة عبر الإنترنت من OpenFreeMap، وقد ترى هذه الخدمة عنوان IP الخاص بك والمنطقة التي تعرضها.',
          'تبقى المسارات والخرائط التي تنزّلها على هاتفك فقط.',
        ],
      },
      {
        title: 'نشاط الحساب',
        paragraphs: [
          'الصفحات والأماكن التي تفتحها وأنت مسجّل الدخول، وعمليات المسار والمفضلة والزيارات والمشاركة، وأوقات الدخول وتغيير كلمة المرور، ووقت آخر دخول، ونوع عضوية Plus المشتراة من المتجر.',
          'يُحفظ نص عمليات البحث التي لا تعطي نتائج لنعرف الأماكن الناقصة. وإذا أُغلق التطبيق بسبب خطأ غير متوقع، يُرسل إلينا نص الخطأ والشاشة المفتوحة وطراز الهاتف ومعلومات الإصدار. لا يُكتب اسمك ولا بريدك الإلكتروني ولا رقم حسابك في هذين السجلين، ويُحذف كلاهما بعد 90 يومًا.',
          'يُحذف نشاط الحساب بعد 90 يومًا. لا يطّلع عليه إلا مسؤول Kitabe لتقديم الدعم ومنع إساءة الاستخدام وتحسين التطبيق. لا تُكتب كلمة المرور ولا ملاحظات اليوميات ولا موقعك في هذه السجلات.',
        ],
      },
      {
        title: 'الاحتفاظ بالبيانات',
        paragraphs: ['نحتفظ بالبيانات للمدة اللازمة لأغراض المعالجة.'],
      },
      {
        title: 'حقوقك',
        list: [
          'معرفة ما إذا كانت بياناتك تُعالج',
          'طلب المعلومات',
          'التصحيح أو الحذف',
          'سحب الموافقة حيث ينطبق',
        ],
      },
      {
        title: 'حذف الحساب',
        paragraphs: [
          'يمكنك حذف حسابك في Kitabe (KitabeApp) نهائيًا من إعدادات الحساب في التطبيق، أو بتسجيل الدخول في الصفحة kitabe.org/delete-account. إذا تعذّر عليك تسجيل الدخول فراسلنا على info@kitabe.org من بريدك المسجّل.',
          'ما يُحذف: الاسم والبريد الإلكتروني وكلمة المرور وصورة الملف الشخصي والمفضلة والزيارات والأختام ونشاط الحساب وملاحظات المذكرات وصورها والتقييمات والتعليقات وسجلات الصور المرسلة واقتراحات الأماكن غير المنشورة ونماذج الاتصال المرسلة من حسابك.',
          'ما يبقى: معلومات الأماكن والصور المنشورة، من دون اسمك أو بريدك. أما النسخ الاحتياطية والسجلات التي يلزمنا القانون بحفظها فتُحذف عند انتهاء مدة حفظها.',
          'لحذف بعض بياناتك فقط (مثل الزيارات المقترنة بالموقع أو التعليقات أو الصور) من دون حذف حسابك، راسلنا على info@kitabe.org واذكر البيانات المطلوبة.',
        ],
      },
      {
        title: 'اتصل بنا',
        paragraphs: ['info@kitabe.org'],
      },
    ],
  },
};
