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
          'Hesabınızı uygulama içinden Hesap Ayarları → Hesabımı Sil ile veya info@kitabe.org adresine yazarak kalıcı olarak silebilirsiniz.',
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
          'Delete your account in app settings or email info@kitabe.org. Deletion is permanent.',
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
        paragraphs: ['В настройках приложения или по адресу info@kitabe.org'],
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
        paragraphs: ['من إعدادات التطبيق أو عبر info@kitabe.org'],
      },
      {
        title: 'اتصل بنا',
        paragraphs: ['info@kitabe.org'],
      },
    ],
  },
};
