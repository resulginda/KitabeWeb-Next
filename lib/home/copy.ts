import type { Locale } from '../listings';

type HomeCopy = {
  eyebrow: string;
  h1: string;
  lead: string;
  searchPlaceholder: string;
  searchButton: string;
  searchLabels: { city: string; district: string; category: string; place: string; empty: string; loading: string };
  cities: string;
  places: string;
  linkSeason: string;
  linkRoutes: string;
  linkUnesco: string;
  linkMap: string;
  linkApp: string;
  featuredTitle: string;
  explore: string;
  routesTitle: string;
  routesLead: string;
  days: (n: number) => string;
  stops: (n: number) => string;
  unescoTitle: string;
  unescoLead: string;
  themesTitle: string;
  themesLead: string;
  themeTopCities: string;
  regionsTitle: string;
  regionsLead: string;
  aboutTitle: string;
  aboutText: string;
  aboutLink: string;
  contactLink: string;
  suggestLink: string;
};

export const HOME_COPY: Record<Locale, HomeCopy> = {
  tr: {
    eyebrow: 'Türkiye Kültürel Miras Rehberi',
    h1: 'Türkiye’de Gezilecek Yerler',
    lead: 'Müzeler, antik kentler, kaleler ve doğal güzellikler. Gideceğiniz yeri arayın ya da aşağıdaki önerilerle başlayın.',
    searchPlaceholder: 'Şehir, ilçe veya yer ara… (ör. Efes, Kaş, Mardin)',
    searchButton: 'Ara',
    searchLabels: { city: 'Şehir', district: 'İlçe', category: 'Kategori', place: 'Yer', empty: 'Sonuç bulunamadı', loading: 'Yükleniyor…' },
    cities: 'şehir',
    places: 'yer',
    linkSeason: 'Bu ayın önerileri',
    linkRoutes: 'Hazır rotalar',
    linkUnesco: 'UNESCO alanları',
    linkMap: 'Haritada gez',
    linkApp: 'Uygulamayı indir',
    featuredTitle: 'Gezmeye buradan başlayın',
    explore: 'Keşfet',
    routesTitle: 'Hazır gezi rotaları',
    routesLead: 'Birbirine yakın yerleri gezmesi kolay bir sırayla topladık. Bir durağa dokunun; tarihçesi, haritası ve ziyaret ipuçları açılsın.',
    days: (n) => `${n} gün`,
    stops: (n) => `${n} durak`,
    unescoTitle: 'UNESCO Dünya Mirası Listesi’ndeki yerler',
    unescoLead: 'Türkiye’den listeye giren alanlardan bazıları. Her birinin tarihçesini ve ziyaret ipuçlarını okuyabilirsiniz.',
    themesTitle: 'Temaya göre keşfet',
    themesLead: 'Neyi görmek istediğinizi seçin: her temanın altında o türden en çok yerin bulunduğu şehirler var.',
    themeTopCities: 'Öne çıkan şehirler',
    regionsTitle: 'Bölgelere göre Türkiye',
    regionsLead: 'Gideceğiniz bölgeyi bulun, şehrinizi seçin. Şehir adının yanındaki sayı, orada kaç yer bulacağınızı gösterir.',
    aboutTitle: 'Kitabe hakkında',
    aboutText: 'Kitabe, Türkiye’nin kültürel mirasını herkes kolayca keşfedebilsin diye hazırlanan bir gezi rehberi. Yer bilgilerini kullanıcı önerileri ve editör incelemesiyle güncelliyoruz. Bir hata görürseniz ya da eklenmesini istediğiniz bir yer varsa bize yazın.',
    aboutLink: 'Hakkımızda',
    contactLink: 'İletişim',
    suggestLink: 'Yer öner',
  },
  en: {
    eyebrow: 'Turkey Cultural Heritage Guide',
    h1: 'Things to Do in Turkey',
    lead: 'Museums, ancient cities, castles and natural wonders. Search for where you’re going, or start with the ideas below.',
    searchPlaceholder: 'Search a city, district or place… (e.g. Ephesus, Kaş, Mardin)',
    searchButton: 'Search',
    searchLabels: { city: 'City', district: 'District', category: 'Category', place: 'Place', empty: 'No results found', loading: 'Loading…' },
    cities: 'cities',
    places: 'places',
    linkSeason: 'This month',
    linkRoutes: 'Ready-made routes',
    linkUnesco: 'UNESCO sites',
    linkMap: 'Browse the map',
    linkApp: 'Get the app',
    featuredTitle: 'Start with these cities',
    explore: 'Explore',
    routesTitle: 'Ready-made itineraries',
    routesLead: 'We’ve put nearby places in an order that’s easy to follow. Tap a stop for its history, map and visiting tips.',
    days: (n) => (n === 1 ? '1 day' : `${n} days`),
    stops: (n) => `${n} stops`,
    unescoTitle: 'UNESCO World Heritage Sites',
    unescoLead: 'Some of Turkey’s sites on the World Heritage List, each with its history and visiting tips.',
    themesTitle: 'Explore by theme',
    themesLead: 'Pick what you want to see. Under each theme are the cities with the most places of that kind.',
    themeTopCities: 'Top cities',
    regionsTitle: 'Turkey by region',
    regionsLead: 'Find the region you’re heading to and pick a city. The number next to it is how many places you’ll find there.',
    aboutTitle: 'About Kitabe',
    aboutText: 'Kitabe is a travel guide that aims to make Turkey’s cultural heritage easy for everyone to explore. We keep place information up to date with user suggestions and editorial review. If you spot a mistake or want a place added, let us know.',
    aboutLink: 'About us',
    contactLink: 'Contact',
    suggestLink: 'Suggest a place',
  },
  ru: {
    eyebrow: 'Путеводитель по культурному наследию Турции',
    h1: 'Достопримечательности Турции',
    lead: 'Музеи, античные города, крепости и природные красоты. Найдите нужное место или начните с идей ниже.',
    searchPlaceholder: 'Город, район или место… (напр. Эфес, Каш, Мардин)',
    searchButton: 'Найти',
    searchLabels: { city: 'Город', district: 'Район', category: 'Категория', place: 'Место', empty: 'Ничего не найдено', loading: 'Загрузка…' },
    cities: 'городов',
    places: 'мест',
    linkSeason: 'Идеи на этот месяц',
    linkRoutes: 'Готовые маршруты',
    linkUnesco: 'Объекты ЮНЕСКО',
    linkMap: 'Открыть карту',
    linkApp: 'Скачать приложение',
    featuredTitle: 'Начните с этих городов',
    explore: 'Смотреть',
    routesTitle: 'Готовые маршруты',
    routesLead: 'Мы собрали близкие друг к другу места в удобном порядке. Нажмите на остановку, чтобы открыть её историю, карту и советы для посещения.',
    days: (n) => (n === 1 ? '1 день' : n < 5 ? `${n} дня` : `${n} дней`),
    stops: (n) => (n < 5 ? `${n} остановки` : `${n} остановок`),
    unescoTitle: 'Объекты Всемирного наследия ЮНЕСКО',
    unescoLead: 'Некоторые объекты Турции из списка Всемирного наследия: история и советы для посещения.',
    themesTitle: 'Темы',
    themesLead: 'Выберите, что хотите увидеть. Под каждой темой — города, где таких мест больше всего.',
    themeTopCities: 'Лучшие города',
    regionsTitle: 'Турция по регионам',
    regionsLead: 'Найдите нужный регион и выберите город. Число рядом с ним показывает, сколько мест вы там найдёте.',
    aboutTitle: 'О Kitabe',
    aboutText: 'Kitabe — путеводитель, цель которого — сделать культурное наследие Турции доступным для всех. Данные обновляются благодаря предложениям пользователей и проверке редакторами. Если вы нашли ошибку или хотите добавить место, напишите нам.',
    aboutLink: 'О нас',
    contactLink: 'Контакты',
    suggestLink: 'Предложить место',
  },
  ar: {
    eyebrow: 'دليل التراث الثقافي في تركيا',
    h1: 'أماكن للزيارة في تركيا',
    lead: 'متاحف ومدن أثرية وقلاع وعجائب طبيعية. ابحث عن وجهتك أو ابدأ بالاقتراحات أدناه.',
    searchPlaceholder: 'ابحث عن مدينة أو حي أو مكان… (مثل أفسس، كاش، ماردين)',
    searchButton: 'ابحث',
    searchLabels: { city: 'مدينة', district: 'حي', category: 'فئة', place: 'مكان', empty: 'لا توجد نتائج', loading: 'جارٍ التحميل…' },
    cities: 'مدينة',
    places: 'مكان',
    linkSeason: 'اقتراحات هذا الشهر',
    linkRoutes: 'مسارات جاهزة',
    linkUnesco: 'مواقع اليونسكو',
    linkMap: 'تصفح الخريطة',
    linkApp: 'حمّل التطبيق',
    featuredTitle: 'ابدأ من هذه المدن',
    explore: 'استكشف',
    routesTitle: 'مسارات سياحية جاهزة',
    routesLead: 'جمعنا الأماكن المتقاربة بترتيب يسهل اتباعه. اضغط على أي محطة لتقرأ تاريخها وترى خريطتها ونصائح زيارتها.',
    days: (n) => (n === 1 ? 'يوم واحد' : n === 2 ? 'يومان' : `${n} أيام`),
    stops: (n) => `${n} محطات`,
    unescoTitle: 'مواقع التراث العالمي لليونسكو',
    unescoLead: 'بعض مواقع تركيا المدرجة على قائمة التراث العالمي، مع تاريخ كل منها ونصائح لزيارته.',
    themesTitle: 'استكشف حسب الموضوع',
    themesLead: 'اختر ما تريد رؤيته، وستجد تحت كل موضوع المدن التي تضم أكبر عدد من هذه الأماكن.',
    themeTopCities: 'أبرز المدن',
    regionsTitle: 'تركيا حسب المناطق',
    regionsLead: 'ابحث عن المنطقة التي تقصدها واختر مدينتك. الرقم بجانب المدينة هو عدد الأماكن التي ستجدها فيها.',
    aboutTitle: 'عن Kitabe',
    aboutText: 'Kitabe دليل سفر يهدف إلى جعل التراث الثقافي التركي في متناول الجميع. تُحدَّث البيانات عبر اقتراحات المستخدمين ومراجعة المحررين. إن لاحظت خطأً أو أردت إضافة مكان فراسلنا.',
    aboutLink: 'من نحن',
    contactLink: 'اتصل بنا',
    suggestLink: 'اقترح مكاناً',
  },
};
