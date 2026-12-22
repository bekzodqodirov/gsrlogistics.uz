import { pick, type Locale, type Localized } from '@/i18n/config';
import type { PageKey } from '@/i18n/routes';
import { fmtInt, fmtNumRange, fmtUsd } from '@/lib/format';
import tariffs from '@/data/tariffs.json';

/**
 * Hand-written search snippets: the <title> and meta description of a page, where the page's own
 * strings are too long for a search result.
 *
 * Without an entry here `Seo.astro` shortens the page's title and description itself, and a
 * description that has to be cut ends in "…" — usually just before the part that answers the query
 * (what the price includes, which documents). An entry is printed exactly as written, never cut; only the
 * brand is added to a title that has room for it. scripts/test-seo.mjs fails the build on a description
 * that ends in "…" and on one wider than two lines of a desktop result.
 *
 * The page keeps its long H1, its intro and the JSON-LD name and description: this file changes only what
 * a search result and a shared link print.
 *
 * Rules for the text:
 *   · Every price and transit time is a {placeholder} filled from tariffs.json, so a tariff change
 *     cannot leave an old price in Google. {year} is the year of the tariff date.
 *   · Container prices and the individual's customs percentage are left out on purpose: both change
 *     on their own schedule, and the page itself is where they are stated.
 *   · uz, ru and en always; zh and fa only where their own string is cut (otherwise theirs is used).
 *     The Cyrillic page transliterates the uz entry, like every other string.
 *
 * Key: the page key, and for a service or guide also its Uzbek Latin slug ("services/avto-kargo").
 */
interface Snippet { title: string; description: string }
type Entry = Record<'uz' | 'ru' | 'en', Snippet> & Partial<Record<'zh' | 'fa', Snippet>>;

const s = (title: string, description: string): Snippet => ({ title, description });

const snippets: Record<string, Entry> = {
  /* ── Static pages ─────────────────────────────────────────────────────────────────────────── */
  home: {
    uz: s('Xitoydan yuk tashish, Toshkentga kargo', 'Xitoydan Toshkentga yigʻma yuk {truck}/m³ dan, {truckDays} kun; avia {air}/kg dan, {airDays} kun. Ivu, Guanchjou va Qashqarda qabul, bojxona bilan.'),
    ru: s('Карго и доставка грузов из Китая в Ташкент', 'Сборный груз из Китая в Ташкент от {truck}/м³ за {truckDays} дней, авиа от {air}/кг за {airDays} дней. Приём в Иу, Гуанчжоу и Кашгаре, таможня.'),
    en: s('Cargo from China to Uzbekistan', 'Consolidated truck cargo from China to Tashkent from {truck}/m³ in {truckDays} days, air from {air}/kg in {airDays}. Receiving in Yiwu, Guangzhou, Kashgar; customs.'),
    fa: s('حمل بار از چین به ازبکستان و تاشکند', 'بار تجمیعی از چین به تاشکند از {truck}/متر مکعب در {truckDays} روز، هوایی از {air}/کیلوگرم در {airDays} روز. تحویل در ییوو، گوانگجو و کاشغر.'),
  },
  services: {
    uz: s('Xitoydan yuk tashish va xarid xizmatlari', 'Xitoydan yigʻma yuk, avia va konteyner, tovar topish, ulgurji xarid, uskunalar importi, bojxona rasmiylashtiruvi va Xitoyda ombor — bitta shartnomada.'),
    ru: s('Услуги доставки и закупок в Китае', 'Сборные грузы, авиа и контейнеры из Китая, поиск и оптовая закупка товаров, импорт оборудования, таможенное оформление и склад в Китае.'),
    en: s('China shipping and buying services', 'Consolidated truck cargo, air and containers from China, sourcing and wholesale buying, equipment import, customs clearance and warehousing in China.'),
    fa: s('خدمات حمل بار و خرید از چین', 'بار تجمیعی، حمل هوایی و کانتینر از چین، یافتن کالا و خرید عمده، واردات تجهیزات، ترخیص گمرکی و انبار در چین.'),
  },
  pricing: {
    uz: s('Xitoydan kargo narxlari {year}: 1 m³ va 1 kg', 'Xitoydan Toshkentga kargo narxi: yigʻma yuk {truck}/m³ dan, avia {air}/kg dan. Zichlik jadvali, narxga nimalar kirishi va toʻlov tartibi.'),
    ru: s('Цены на карго из Китая {year}: за 1 м³ и 1 кг', 'Карго из Китая в Ташкент: сборный груз от {truck}/м³, авиа от {air}/кг. Таблица цен по плотности, что входит в цену и как платить.'),
    en: s('China to Tashkent cargo rates {year}: per m³ and kg', 'Cargo rates from China to Tashkent: consolidated truck from {truck}/m³, air from {air}/kg. The density table, what the price includes and how to pay.'),
  },
  calculator: {
    uz: s('Kargo kalkulyatori: Xitoydan yuk narxi', 'Xitoydan Toshkentga yuk narxini hisoblang: vazn, hajm va tovar turini kiriting — avto, avia yoki konteyner uchun taxminiy narx va muddat chiqadi.'),
    ru: s('Калькулятор карго: цена доставки из Китая', 'Рассчитайте доставку из Китая в Ташкент: укажите вес, объём и тип товара — получите примерную цену и срок для авто, авиа или контейнера.'),
    en: s('Cargo calculator: China to Tashkent', 'Work out the cost of shipping from China to Tashkent: enter weight, volume and goods to get an estimate by truck, air or container, with timing.'),
  },
  tracking: {
    uz: s('Yukni kuzatish: Xitoydan kelayotgan yuk qayerda', 'Har bir qutingizga QR kod yopishtiriladi va har bosqichda skanerlanadi. Yukingiz qayerdaligini Telegram botda istalgan vaqtda koʻring.'),
    ru: s('Отслеживание груза из Китая', 'На каждую коробку клеят QR-код и сканируют его на каждом этапе. Где ваш груз из Китая, видно в Telegram-боте в любое время суток.'),
    en: s('Cargo tracking from China to Tashkent', 'Every carton gets a QR code in China that is scanned at every stage. See where your cargo is in our Telegram bot at any hour of the day.'),
  },
  about: {
    uz: s('Biz haqimizda: Toshkentdagi logistika kompaniyasi', 'GSR Logistics 2018-yildan beri Xitoydan Oʻzbekistonga yuk tashiydi: Ivu, Guanchjou va Qashqarda qabul punktlari, Toshkentda ofis, 400+ mijoz.'),
    ru: s('О компании: логистика из Китая с 2018 года', 'GSR Logistics возит грузы из Китая в Узбекистан с 2018 года: пункты приёма в Иу, Гуанчжоу и Кашгаре, офис в Ташкенте, 400+ клиентов.'),
    en: s('About us: China–Uzbekistan freight since 2018', 'GSR Logistics has carried cargo from China to Uzbekistan since 2018: receiving points in Yiwu, Guangzhou and Kashgar, a Tashkent office, 400+ clients.'),
  },
  faq: {
    uz: s('Xitoydan kargo boʻyicha savol-javob', 'Xitoydan yuk olib kelish haqida eng koʻp soʻraladigan savollar: narx, muddat, minimal hajm, bojxona toʻlovlari, taqiqlangan tovarlar va sugʻurta.'),
    ru: s('Вопросы и ответы о карго из Китая', 'Частые вопросы о доставке из Китая в Узбекистан: цена, сроки, минимальный объём, таможенные платежи, запрещённые товары, страховка.'),
    en: s('China to Uzbekistan cargo FAQ', 'Common questions about shipping from China to Uzbekistan: prices, transit times, minimum volume, customs duties, prohibited goods and insurance.'),
    fa: s('پرسش‌های متداول دربارهٔ کارگو از چین', 'پرسش‌های پرتکرار دربارهٔ حمل بار از چین به ازبکستان: قیمت، زمان، حداقل حجم، هزینهٔ گمرکی، کالاهای ممنوع و بیمه.'),
  },
  contact: {
    uz: s('Aloqa: Toshkent ofisi va Xitoy manzillari', 'GSR Logistics: Toshkent, Alisher Navoiy koʻchasi 27, Du–Sha 9:00–19:00. Telefon, Telegram, WhatsApp va Xitoydagi qabul punktlari manzili.'),
    ru: s('Контакты: офис в Ташкенте и адреса в Китае', 'GSR Logistics: Ташкент, ул. Алишера Навои, 27, Пн–Сб 9:00–19:00. Телефон, Telegram, WhatsApp и адреса пунктов приёма в Китае.'),
    en: s('Contact: Tashkent office and China addresses', 'GSR Logistics: 27 Alisher Navoiy St., Tashkent, Mon–Sat 9:00–19:00. Phone, Telegram, WhatsApp and the addresses of our receiving points in China.'),
  },
  guides: {
    uz: s('Qoʻllanma: Xitoydan yuk olib kelish', 'Xitoydan yuk olib kelish boʻyicha amaliy qoʻllanmalar: kargo narxi hisobi, avia, avto va temir yoʻl, bojxona toʻlovlari, yetkazib beruvchi topish.'),
    ru: s('Гид: как возить грузы из Китая', 'Практические статьи о доставке из Китая: как считают цену карго, авиа, авто или ж/д, таможенные платежи, поиск поставщика, документы.'),
    en: s('Guides to shipping from China', 'Practical guides to shipping from China to Uzbekistan: how cargo is priced, air, truck or rail, customs duties, finding a supplier and documents.'),
    fa: s('راهنمای حمل بار از چین', 'راهنماهای کاربردی حمل بار از چین به ازبکستان: محاسبهٔ قیمت، حمل هوایی، زمینی یا ریلی، هزینهٔ گمرکی و یافتن تأمین‌کننده.'),
  },
  works: {
    uz: s('Ishlarimizdan lavhalar: video va suratlar', 'GSR Logistics ishidan video va suratlar: Xitoyda qabul, bitta furaga jamlash, Xorgos orqali Toshkentga yoʻl, bojxona va hujjatlar.'),
    ru: s('Наша работа в кадрах: видео и фото', 'Видео и фото из работы GSR Logistics: приёмка груза в Китае, сборка фуры, путь через Хоргос в Ташкент, таможня и документы.'),
    en: s('Our work in pictures: videos and photos', 'GSR Logistics on video and in photos: receiving cargo in China, loading one truck, the road via Khorgos to Tashkent, customs and documents.'),
  },

  /* ── Services ─────────────────────────────────────────────────────────────────────────────── */
  'services/avto-kargo': {
    uz: s('Xitoydan Toshkentga avto kargo, yigʻma yuk', 'Xitoydan yigʻma yuk {truck}/m³ dan, taxminan {truckDays} kun, kamida 1 m³. Narxga qabul, bojxona va Toshkent omborigacha yetkazish kiradi.'),
    ru: s('Авто карго из Китая в Ташкент, сборный груз', 'Сборный груз из Китая от {truck}/м³, примерно {truckDays} дней, от 1 м³. В цену входят приёмка, таможня и доставка до склада в Ташкенте.'),
    en: s('Truck cargo from China to Tashkent (consolidated)', 'Consolidated cargo from China from {truck}/m³, roughly {truckDays} days, 1 m³ minimum. Receiving, customs and delivery to the Tashkent warehouse included.'),
  },
  'services/avia-kargo': {
    uz: s('Xitoydan Toshkentga avia kargo: 1 kg narxi', 'Xitoydan avia kargo {air}/kg dan, taxminan {airDays} kun, 0,5 kg dan qabul qilamiz. Narxga qabul, bojxona va Toshkent omborigacha yetkazish kiradi.'),
    ru: s('Авиа карго из Китая в Ташкент: цена за кг', 'Авиа карго из Китая от {air}/кг, примерно {airDays} дней, принимаем от 0,5 кг. В цену входят приёмка, таможня и доставка до склада в Ташкенте.'),
    en: s('Air cargo from China to Tashkent: price per kg', 'Air cargo from China from {air}/kg, roughly {airDays} days, accepted from 0.5 kg. Receiving, customs and delivery to the Tashkent warehouse included.'),
  },
  'services/temir-yol-konteyner': {
    uz: s('Xitoydan konteyner tashish, temir yoʻl orqali', 'Xitoydan Toshkentga 20 va 40 futli butun konteyner temir yoʻl orqali, taxminan {railDays} kun. Hujjatlar va bojxona rasmiylashtiruvi bilan.'),
    ru: s('Контейнерные перевозки из Китая в Ташкент', 'Целые контейнеры 20 и 40 футов из Китая в Ташкент по железной дороге, примерно {railDays} дней. Документы и таможенное оформление.'),
    en: s('Container shipping from China to Tashkent by rail', 'Full 20 ft and 40 ft containers from China to Tashkent by rail in roughly {railDays} days, with documents and customs clearance handled for you.'),
    zh: s('中国至塔什干铁路集装箱运输', '中国至塔什干铁路整柜（FCL）运输：20 英尺和 40 英尺集装箱，约 {railDays} 天。经多斯特克、阿腾科里口岸，代办单证与清关。'),
    fa: s('حمل کانتینر از چین به تاشکند با راه‌آهن', 'کانتینر کامل ۲۰ و ۴۰ فوتی از چین به تاشکند با راه‌آهن، حدود {railDays} روز، همراه با اسناد و ترخیص گمرکی.'),
  },
  'services/tovar-topish': {
    uz: s('Xitoydan tovar va ishlab chiqaruvchi topish', 'Xitoyda zavod yoki yetkazib beruvchi topamiz, narx va MOQni kelishamiz, namunani tekshiramiz va partiyani Toshkentga olib kelamiz.'),
    ru: s('Поиск товаров и поставщиков в Китае', 'Найдём фабрику или поставщика в Китае, договоримся о цене и MOQ, проверим образец и привезём партию в Ташкент. Комиссия от 3%.'),
    en: s('Product and supplier sourcing in China', 'We find the factory or supplier in China, negotiate price and MOQ, check the sample and bring the batch to Tashkent. Commission from 3%.'),
  },
  'services/sotib-olish': {
    uz: s('1688, Taobao va Alibaba: tovar sotib olish', 'Havolani yuborasiz — narxni dollarda hisoblaymiz, sotuvchiga yuanda toʻlaymiz, Ivu omborida tekshirib, Toshkentga olib kelamiz. Komissiya 3% dan.'),
    ru: s('Выкуп товаров с 1688, Taobao и Alibaba', 'Присылаете ссылку — считаем цену в долларах, платим продавцу в юанях, проверяем на складе в Иу и везём в Ташкент. Комиссия от 3%.'),
    en: s('Buying agent for 1688, Taobao and Alibaba', 'Send a link: we quote in dollars, pay the seller in yuan, check the goods at the Yiwu warehouse and deliver to Tashkent. Commission from 3%.'),
    zh: s('1688、淘宝、阿里巴巴代采购——佣金 3% 起', '发来商品链接，我们以美元报价、用人民币向卖家付款，在义乌仓库验货后运至塔什干。支持 1688、淘宝、阿里巴巴。佣金 3% 起。'),
    fa: s('خرید کالا از 1688، تائوبائو و علی‌بابا', 'لینک بفرستید: قیمت را به دلار می‌گوییم، به فروشنده یوان می‌پردازیم، کالا را در انبار ییوو بررسی و به تاشکند حمل می‌کنیم. کارمزد از ۳٪.'),
  },
  'services/xitoydan-optom': {
    uz: s('Xitoydan ulgurji (optom) tovar sotib olish', 'Xitoydan ulgurji tovarni zavod va sotuvchilardan olib, Toshkentga yetkazamiz: xitoy tilini biladigan toʻrtta xodim, komissiya 1–3%.'),
    ru: s('Товары оптом из Китая: закупка и доставка', 'Закупаем товары оптом у фабрик и продавцов Китая и везём в Ташкент: четыре сотрудника знают китайский, комиссия 1–3% от суммы.'),
    en: s('Wholesale from China to Uzbekistan', 'We buy wholesale from factories and sellers in China and deliver to Tashkent: four employees who know Chinese, commission 1–3% of the order.'),
  },
  'services/afgonistonga-yuk-tashish': {
    uz: s('Afgʻonistonga yuk tashish, fura bilan', 'Xitoydan va Oʻzbekistondan Afgʻonistonga fura bilan yuk tashiymiz: butun fura yoki yigʻma yuk, Hayraton va Mozori Sharifgacha.'),
    ru: s('Доставка грузов в Афганистан фурой', 'Возим грузы фурами в Афганистан из Китая и Узбекистана: целая фура или сборный груз, до Хайратона и Мазари-Шарифа.'),
    en: s('Cargo to Afghanistan by truck', 'Truck cargo to Afghanistan from China and Uzbekistan: a full truck or consolidated cargo, to Hairatan and Mazar-i-Sharif. Price on request.'),
  },
  'services/uskunalar-importi': {
    uz: s('Xitoydan uskunalar va stanoklar importi', 'Xitoyda dastgoh va ishlab chiqarish liniyasini topamiz, zavodni tekshiramiz, shartnoma tuzamiz, Toshkentga olib kelamiz, bojxona va oʻrnatish.'),
    ru: s('Импорт оборудования и станков из Китая', 'Находим станки и линии в Китае, проверяем завод, оформляем договор, везём в Ташкент, растамаживаем и монтируем — «под ключ».'),
    en: s('Machinery and equipment import from China', 'We find machinery and production lines in China, verify the factory, arrange the contract, ship to Tashkent, clear customs and install.'),
  },
  'services/bojxona': {
    uz: s('Xitoydan yuk uchun bojxona rasmiylashtiruvi', 'Xitoydan kelgan yukni Oʻzbekistonda bojxonadan oʻtkazamiz: GTD, sertifikatlar, boj va QQS hisobi — jismoniy shaxs, YaTT va kompaniyalar uchun.'),
    ru: s('Растаможка и таможенное оформление из Китая', 'Растаможка грузов из Китая в Узбекистане: ГТД, сертификаты, расчёт пошлины и НДС заранее — для физлиц, ИП и компаний.'),
    en: s('Uzbekistan customs clearance, China cargo', 'Customs clearance in Uzbekistan for goods from China: declaration, certificates, duty and VAT worked out in advance, for individuals and companies.'),
  },
  'services/ombor-sifat-nazorati': {
    uz: s('Xitoyda ombor va sifat nazorati', 'Ivu, Guanchjou va Qashqarda yukni qabul qilamiz, ochib tekshiramiz, foto-hisobot yuboramiz, qayta qadoqlaymiz va bitta partiyaga jamlaymiz.'),
    ru: s('Склад в Китае и проверка качества', 'Принимаем груз в Иу, Гуанчжоу и Кашгаре, вскрываем и проверяем, шлём фотоотчёт, переупаковываем и собираем в одну партию.'),
    en: s('China warehouse and quality control', 'We receive your cargo in Yiwu, Guangzhou and Kashgar, open and inspect it, send a photo report, repack it and combine it into one shipment.'),
  },
  'services/avtomobil-importi': {
    uz: s('Xitoydan avtomobil va elektromobil olib kelish', 'Xitoydan avtomobil buyurtma asosida: model tanlash, shartnoma, xarid, Xorgos orqali yetkazish, bojxona, utilizatsiya yigʻimi va roʻyxatga qoʻyish.'),
    ru: s('Авто и электромобили из Китая под заказ', 'Автомобиль из Китая под заказ: выбор модели, договор, выкуп, доставка через Хоргос, растаможка, утильсбор и постановка на учёт.'),
    en: s('Cars and EVs from China to Uzbekistan', 'Cars from China to order: choosing the model, contract, purchase, delivery via Khorgos, customs clearance, recycling fee and registration.'),
  },

  /* ── Guides ───────────────────────────────────────────────────────────────────────────────── */
  'guides/xitoydan-yuk-olib-kelish': {
    uz: s('Xitoydan yuk olib kelish: 3 usul, narx, muddat', 'Xitoydan yuk olib kelishning 3 yoʻli: avto {truckDays} kun, avia {airDays}, temir yoʻl {railDays}. Marshrut, buyurtmadan qabulgacha 7 qadam va hujjatlar.'),
    ru: s('Как привезти груз из Китая в Узбекистан', 'Три способа доставки груза из Китая: авто {truckDays} дней, авиа {airDays}, ж/д {railDays}. Маршрут, 7 шагов от заявки до получения и документы.'),
    en: s('How to ship cargo from China to Uzbekistan', 'Three ways to ship from China: truck in {truckDays} days, air in {airDays}, rail in {railDays}. The route, 7 steps from request to pickup and the documents.'),
    zh: s('如何从中国运货到乌兹别克斯坦？完整指南', '从中国运货到乌兹别克斯坦的三种方式：汽运 {truckDays} 天、空运 {airDays} 天、铁路 {railDays} 天。线路、从询价到提货的 7 个步骤和所需单证。'),
    fa: s('چگونه بار را از چین به ازبکستان بفرستیم؟', 'سه روش حمل بار از چین: زمینی {truckDays} روز، هوایی {airDays} روز، ریلی {railDays} روز. مسیر، ۷ گام تا تحویل بار و اسناد لازم.'),
  },
  'guides/kargo-narxlari-qanday-hisoblanadi': {
    uz: s('Xitoydan kargo narxi qanday hisoblanadi?', 'Avto kargo zichlik boʻyicha, {truck}/m³ dan, avia esa kg boʻyicha hisoblanadi. Zichlik jadvali, hajmiy vazn formulasi va 5 ta hisob misoli.'),
    ru: s('Как считается стоимость карго из Китая?', 'Авто карго считают по плотности, от {truck}/м³, авиа — по килограммам. Таблица плотности, формула объёмного веса и 5 примеров расчёта.'),
    en: s('How are cargo prices from China calculated?', 'Truck cargo is priced by density, from {truck}/m³, and air by the kilogram. The density table, the volumetric weight formula and 5 worked examples.'),
    zh: s('从中国运货的运费如何计算？', '汽运按货物密度计价，{truck}/m³ 起；空运按公斤计价。密度费率表、体积重公式和 5 个计算示例。'),
  },
  'guides/avia-avto-temir-yol-taqqoslash': {
    uz: s('Xitoydan yuk: avia, avto yoki temir yoʻl?', 'Avia {airDays} kun, {air}/kg dan; avto {truckDays} kun, {truck}/m³ dan; temir yoʻl {railDays} kun, butun konteyner. Qaysi yukka qaysi biri mos kelishi.'),
    ru: s('Авиа, авто или ж/д из Китая: что выбрать?', 'Авиа — {airDays} дней, от {air}/кг; авто — {truckDays} дней, от {truck}/м³; ж/д — {railDays} дней, целый контейнер. Что подходит вашему грузу.'),
    en: s('Air, truck or rail from China: which to choose?', 'Air takes {airDays} days, from {air}/kg; truck {truckDays} days, from {truck}/m³; rail {railDays} days, full containers only. Which one suits your cargo.'),
    fa: s('حمل هوایی، زمینی یا ریلی از چین به ازبکستان', 'هوایی {airDays} روز، از {air}/کیلوگرم؛ زمینی {truckDays} روز، از {truck}/متر مکعب؛ ریلی {railDays} روز، کانتینر کامل. کدام برای بار شماست.'),
  },
  'guides/bojxona-tolovlari-2026': {
    uz: s('Xitoydan tovar uchun bojxona toʻlovlari 2026', 'Xitoydan kelgan tovar uchun bojxona toʻlovlari: jismoniy shaxslar limiti, kompaniya va YaTT uchun boj, QQS va yigʻim, hisob misollari bilan.'),
    ru: s('Таможенные платежи за товар из Китая 2026', 'Сколько платить таможне за товар из Китая в Узбекистане: лимит для физлиц, пошлина, НДС и сбор для компаний и ИП, с примерами расчёта.'),
    en: s('Uzbekistan customs duties on imports 2026', 'What you pay customs in Uzbekistan for goods from China: the limit for individuals, and duty, VAT and fees for companies, with worked examples.'),
    zh: s('2026 年乌兹别克斯坦进口中国货物的海关税费', '从中国进口货物到乌兹别克斯坦需缴哪些税费：个人快递包裹限额，企业的关税、增值税和海关手续费，附计算示例。'),
    fa: s('حقوق گمرکی ازبکستان بر کالاهای چین در ۲۰۲۶', 'هزینهٔ گمرکی کالای چین در ازبکستان: سقف اشخاص حقیقی، حقوق گمرکی، مالیات بر ارزش افزوده و کارمزد شرکت‌ها، با مثال.'),
  },
  'guides/yiwu-va-guangzhou-bozorlari': {
    uz: s('Ivu va Guanchjou bozorlari: nima qayerda', 'Xitoy ulgurji bozorlari: Ivu Futian bozori, Guanchjouda sumka, kiyim va poyabzal, Shenchjenda elektronika, Keqiaoda mato, Foshanda mebel.'),
    ru: s('Рынки Иу и Гуанчжоу: что где покупать', 'Оптовые рынки Китая: Футянь в Иу, сумки, одежда и обувь в Гуанчжоу, электроника в Шэньчжэне, ткани в Кэцяо, мебель в Фошане.'),
    en: s('Yiwu and Guangzhou markets: what to buy where', 'China’s wholesale markets: Futian in Yiwu, bags, garments and shoes in Guangzhou, electronics in Shenzhen, fabrics in Keqiao, furniture in Foshan.'),
  },
  'guides/xitoydan-ishlab-chiqaruvchi-topish': {
    uz: s('Xitoydan ishonchli ishlab chiqaruvchi topish', 'Xitoyda yetkazib beruvchini qayerdan topish va qanday tekshirish: zavod, savdo kompaniyasi yoki 1688, litsenziya, eksport huquqi va zavod auditi.'),
    ru: s('Как найти надёжного поставщика в Китае?', 'Где искать поставщика в Китае и как его проверить: фабрика, торговая компания или 1688, бизнес-лицензия, право на экспорт, аудит фабрики.'),
    en: s('How to find a reliable supplier in China', 'Where to look for a supplier in China and how to check one: factory, trading company or 1688, business licence, export rights and factory audit.'),
    fa: s('چگونه تأمین‌کنندهٔ قابل‌اعتماد در چین پیدا کنیم؟', 'تأمین‌کننده را در چین کجا بیابیم و چگونه بررسی کنیم: کارخانه، شرکت بازرگانی یا 1688، مجوز، حق صادرات و ممیزی کارخانه.'),
  },
  'guides/taqiqlangan-tovarlar': {
    uz: s('Xitoydan qaysi tovarlarni olib kelib boʻlmaydi?', 'Xitoydan olib kelish taqiqlangan tovarlar, faqat avto bilan keladiganlari (batareya, magnit, suyuqlik) va ruxsatnoma talab qiladiganlari roʻyxati.'),
    ru: s('Что нельзя привезти из Китая в Узбекистан?', 'Списки: что запрещено ввозить из Китая, что едет только авто (батареи, магниты, жидкости) и на что нужны разрешения и сертификаты.'),
    en: s('Goods you can’t ship from China to Uzbekistan', 'Which goods are banned from import, which travel by truck only (batteries, magnets, liquids) and which need a permit or certificate in Uzbekistan.'),
    fa: s('چه کالاهایی را نمی‌توان از چین به ازبکستان فرستاد؟', 'فهرست کالاهای ممنوع از چین، کالاهایی که فقط با کامیون می‌آیند (باتری، آهن‌ربا، مایعات) و کالاهایی که مجوز می‌خواهند.'),
  },
  'guides/kargo-lugati': {
    uz: s('Kargo lugʻati: 43 ta atama izohi bilan', 'Xitoydan yuk olib kelishda uchraydigan 43 ta atama oddiy tilda: yigʻma yuk, hajmiy vazn, zichlik, GTD, TN VED, FCL va LCL, CMR, Incoterms.'),
    ru: s('Словарь карго: 43 термина простыми словами', '43 термина доставки из Китая простыми словами: сборный груз, объёмный вес, плотность, ГТД, ТН ВЭД, FCL и LCL, CMR, Incoterms.'),
    en: s('Cargo glossary: 43 shipping terms explained', '43 terms you meet when shipping from China, in plain words: consolidated cargo, volumetric weight, density, GTD, HS code, FCL and LCL, CMR, Incoterms.'),
    zh: s('货运术语词典：43 个术语解释', '从中国向乌兹别克斯坦运货时会遇到的 43 个术语：拼货、体积重、密度、报关单（GTD）、海关编码、FCL 与 LCL、CMR、Incoterms。'),
    fa: s('واژه‌نامهٔ کارگو: ۴۳ اصطلاح حمل بار', '۴۳ اصطلاح حمل بار از چین به زبان ساده: بار تجمیعی، وزن حجمی، چگالی، اظهارنامهٔ گمرکی (GTD)، کد تعرفه، FCL و LCL، CMR.'),
  },
};

const fill = (text: string, lang: Locale) => {
  const vars: Record<string, string> = {
    truck: fmtUsd(tariffs.truck.lclPerM3ByDensity[0].rate, lang),
    air: fmtUsd(tariffs.air.perKg.standard, lang),
    truckDays: fmtNumRange(tariffs.truck.days[0], tariffs.truck.days[1], lang),
    airDays: fmtNumRange(tariffs.air.days[0], tariffs.air.days[1], lang),
    railDays: fmtNumRange(tariffs.rail.days[0], tariffs.rail.days[1], lang),
    year: fmtInt(Number(tariffs.updated.slice(0, 4)), lang),
  };
  return text.replace(/\{(\w+)\}/g, (_m, k: string) => {
    if (!(k in vars)) throw new Error(`src/data/snippets.ts: unknown placeholder {${k}}`);
    return vars[k];
  });
};
const filled = (x: Snippet, lang: Locale): Snippet => ({ title: fill(x.title, lang), description: fill(x.description, lang) });

/** The snippet of one page in one locale, or undefined: the page's own strings are then used. */
export function snippetFor(lang: Locale, pageKey: PageKey, uzSub?: string): Snippet | undefined {
  const entry = snippets[uzSub ? `${pageKey}/${uzSub}` : pageKey];
  if (!entry) return undefined;
  if (lang === 'uzc') {
    // Filled first: the transliterator must meet "130 $/m³", never the Latin name of a placeholder.
    const src = { uz: filled(entry.uz, 'uz'), ru: filled(entry.ru, 'ru'), en: filled(entry.en, 'en') };
    return pick('uzc', src as Localized<Snippet>);
  }
  const own = entry[lang];
  return own && filled(own, lang);
}
