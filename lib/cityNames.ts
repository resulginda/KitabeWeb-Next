import { localizeDistrictName } from './districtNames';
import type { Locale } from './places';

/** 81 ilin Rusça ve Arapça adı. Veride bu dillerin yerinde çoğu zaman Türkçe ad duruyor. */
const CITY_NAMES: Record<string, readonly [ru: string, ar: string]> = {
  Adana: ['Адана', 'أضنة'],
  Adıyaman: ['Адыяман', 'أديامان'],
  Afyonkarahisar: ['Афьонкарахисар', 'أفيون قره حصار'],
  Ağrı: ['Агры', 'آغري'],
  Aksaray: ['Аксарай', 'آق سراي'],
  Amasya: ['Амасья', 'أماسيا'],
  Ankara: ['Анкара', 'أنقرة'],
  Antalya: ['Анталья', 'أنطاليا'],
  Ardahan: ['Ардахан', 'أردهان'],
  Artvin: ['Артвин', 'أرتفين'],
  Aydın: ['Айдын', 'أيدين'],
  Balıkesir: ['Балыкесир', 'باليكسير'],
  Bartın: ['Бартын', 'بارتين'],
  Batman: ['Батман', 'باتمان'],
  Bayburt: ['Байбурт', 'بايبورت'],
  Bilecik: ['Биледжик', 'بيليجيك'],
  Bingöl: ['Бингёль', 'بينغول'],
  Bitlis: ['Битлис', 'بيتليس'],
  Bolu: ['Болу', 'بولو'],
  Burdur: ['Бурдур', 'بوردور'],
  Bursa: ['Бурса', 'بورصة'],
  Çanakkale: ['Чанаккале', 'تشاناكالي'],
  Çankırı: ['Чанкыры', 'جانقيري'],
  Çorum: ['Чорум', 'تشوروم'],
  Denizli: ['Денизли', 'دينيزلي'],
  Diyarbakır: ['Диярбакыр', 'ديار بكر'],
  Düzce: ['Дюздже', 'دوزجة'],
  Edirne: ['Эдирне', 'أدرنة'],
  Elazığ: ['Элязыг', 'إلازيغ'],
  Erzincan: ['Эрзинджан', 'أرزينجان'],
  Erzurum: ['Эрзурум', 'أرضروم'],
  Eskişehir: ['Эскишехир', 'إسكي شهير'],
  Gaziantep: ['Газиантеп', 'غازي عنتاب'],
  Giresun: ['Гиресун', 'غيرسون'],
  Gümüşhane: ['Гюмюшхане', 'غوموشهانه'],
  Hakkari: ['Хаккяри', 'هكاري'],
  Hatay: ['Хатай', 'هاتاي'],
  Iğdır: ['Ыгдыр', 'إغدير'],
  Isparta: ['Ыспарта', 'إسبرطة'],
  İstanbul: ['Стамбул', 'إسطنبول'],
  İzmir: ['Измир', 'إزمير'],
  Kahramanmaraş: ['Кахраманмараш', 'قهرمان مرعش'],
  Karabük: ['Карабюк', 'كارابوك'],
  Karaman: ['Караман', 'كارامان'],
  Kars: ['Карс', 'قارص'],
  Kastamonu: ['Кастамону', 'كاستامونو'],
  Kayseri: ['Кайсери', 'قيصري'],
  Kırıkkale: ['Кырыккале', 'قيريق قلعة'],
  Kırklareli: ['Кыркларели', 'كيركلاريلي'],
  Kırşehir: ['Кыршехир', 'قيرشهر'],
  Kilis: ['Килис', 'كلس'],
  Kocaeli: ['Коджаэли', 'كوجالي'],
  Konya: ['Конья', 'قونية'],
  Kütahya: ['Кютахья', 'كوتاهية'],
  Malatya: ['Малатья', 'ملاطية'],
  Manisa: ['Маниса', 'مانيسا'],
  Mardin: ['Мардин', 'ماردين'],
  Mersin: ['Мерсин', 'مرسين'],
  Muğla: ['Мугла', 'موغلا'],
  Muş: ['Муш', 'موش'],
  Nevşehir: ['Невшехир', 'نوشهير'],
  Niğde: ['Нигде', 'نيدة'],
  Ordu: ['Орду', 'أوردو'],
  Osmaniye: ['Османие', 'عثمانية'],
  Rize: ['Ризе', 'ريزة'],
  Sakarya: ['Сакарья', 'سقاريا'],
  Samsun: ['Самсун', 'سامسون'],
  Siirt: ['Сиирт', 'سعرد'],
  Sinop: ['Синоп', 'سينوب'],
  Sivas: ['Сивас', 'سيواس'],
  Şanlıurfa: ['Шанлыурфа', 'شانلي أورفا'],
  Şırnak: ['Ширнак', 'شرناق'],
  Tekirdağ: ['Текирдаг', 'تكيرداغ'],
  Tokat: ['Токат', 'توقات'],
  Trabzon: ['Трабзон', 'طرابزون'],
  Tunceli: ['Тунджели', 'تونجلي'],
  Uşak: ['Ушак', 'أوشاك'],
  Van: ['Ван', 'فان'],
  Yalova: ['Ялова', 'يالوفا'],
  Yozgat: ['Йозгат', 'يوزغات'],
  Zonguldak: ['Зонгулдак', 'زونغولداق'],
};

/** Rusça ve Arapçada Türkçe kalmış il adını çevirir; başka her şeyi olduğu gibi bırakır. */
export function localizeCityName(name: string, locale: Locale): string {
  if (locale !== 'ru' && locale !== 'ar') return name;
  const key = name.trim();
  if (!Object.hasOwn(CITY_NAMES, key)) return name;
  return CITY_NAMES[key][locale === 'ru' ? 0 : 1];
}

/** API'den gelen yerin il ve ilçe adını düzeltir. Adresler slug'dan üretilir, bundan etkilenmez. */
export function withLocalPlaceNames<T extends { city?: unknown; district?: unknown } | null>(place: T): T {
  if (!place) return place;
  const fix = (field: unknown, localize: typeof localizeCityName) => {
    if (!field || typeof field !== 'object') return field;
    const f = field as Partial<Record<Locale, string>>;
    const pick = (l: 'ru' | 'ar') => localize(f[l] || f.tr || '', l) || f[l];
    return { ...f, ru: pick('ru'), ar: pick('ar') };
  };
  const out = { ...place };
  if (place.city) out.city = fix(place.city, localizeCityName);
  if (place.district) out.district = fix(place.district, localizeDistrictName);
  return out;
}
