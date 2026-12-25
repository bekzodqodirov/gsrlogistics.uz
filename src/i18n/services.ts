import { pick, type Locale, type Localized } from './config';
import type { ServiceKey } from '@/data/services';
import { zh } from './zh/services';
import { fa } from './fa/services';

/**
 * Strings for the home Services grid, the services index page and the service page template.
 * Service names/short lines come from `src/data/services.ts`; long-form page copy from
 * `src/data/services/<key>.content.ts`; every figure from `src/data/tariffs.json`.
 * Templates use `{n}` for a number, `{range}` for a range of two numbers and `{name}` for a service name.
 */
export interface ServicesStrings {
  home: {
    eyebrow: string;
    h2: string;
    intro: string;
    flagshipBadge: string;
    /** Alt text for the flagship photo slot (rendered only once a real photo is set). */
    flagshipPhotoAlt: string;
    /**
     * Caption under the flagship's day range. The range itself is the card's one big numeral, so
     * this says what it measures without repeating the number — the numeral, this caption and the
     * price line below it are the flagship's only figures, and none of them may say the same thing
     * twice.
     */
    flagshipStatLabel: string;
    /** "min {n} m³" — the smallest consolidated shipment accepted (owner, 2026-11-08: 1 m³), beside the headline rate. */
    flagshipMinVolume: string;
    /** "Batafsil" — ghost link on every card. */
    details: string;
    /** Accessible name of the grid. */
    listLabel: string;
    /** Sub-head over the two other shipping modes (air, rail). */
    modes: { title: string; text: string };
    /**
     * Sub-head over the group of 2026-11-12 — cargo to Afghanistan, transit documents, the warehouse under
     * customs control. The only group on the home page that is not China → Tashkent, so its text says
     * "price and timing on request": every figure above and below it belongs to the China route.
     */
    regional: { title: string; text: string; listLabel: string };
    /** Sub-head over the demoted long tail — everything that is not moving the cargo itself. */
    tail: { title: string; text: string; listLabel: string };
    compare: {
      title: string;
      truck: string;
      air: string;
      rail: string;
    };
    /** Meta line under the grid: "Muddatlar va narxlar taxminiy · Yangilangan: …" */
    meta: string;
  };
  /** Building blocks of the one-line "number line" under each card name. */
  line: {
    days: string;
    /** "{n} kg dan" — minimum billable weight, air only. */
    fromKg: string;
    /** "130 $/m³ dan" — truck headline rate, taken from the first density band. */
    fromM3: string;
    commissionFrom: string;
    /** "commission 1–3%" — a commission that depends on the order value (wholesale buying): the lowest and the highest tier, one {range}. */
    commissionRange: string;
    yuanPayment: string;
    containers: string;
    turnkey: string;
    customs: string;
    photoEveryReceipt: string;
    insurance: string;
    toOrder: string;
    withCustoms: string;
    /**
     * The whole line of each on-request service (`quote: 'request'` in src/data/services.ts). No figure in any
     * of them: no price, number of days or minimum is published for these services.
     */
    afghanistan: string;
    transit: string;
    bonded: string;
  };
  index: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    groups: { shipping: string; buying: string; paperwork: string; regional: string; vehicles: string };
    groupLead: { shipping: string; buying: string; paperwork: string; regional: string; vehicles: string };
    compareTitle: string;
    compareIntro: string;
    compareHead: { mode: string; days: string; min: string; rule: string; fits: string };
    compareRows: {
      truck: { min: string; rule: string; fits: string };
      air: { min: string; rule: string; fits: string };
      rail: { min: string; rule: string; fits: string };
    };
    howTitle: string;
    how: string;
    ctaTitle: string;
    ctaText: string;
  };
  page: {
    /** "Xizmat {n}" — eyebrow prefix when content has no eyebrow. */
    serviceIndex: string;
    factsLabel: string;
    stickyLabel: string;
    stickyDays: string;
    stickyHint: string;
    /** Sticky-card label of an on-request service page, instead of `stickyLabel`. */
    requestLabel: string;
    /**
     * The label of the purchasing department's phone (site.ts buyingPhoneDisplay), printed on the five purchasing service
     * pages — the services of the buying team, lib/leads.ts serviceTeam (owner, 2026-11-18: «Xarid boʻlimi»).
     */
    buyingPhoneLabel: string;
    /** Caption under the hero facts of an on-request service page, instead of "Estimate · Updated …". */
    requestMeta: string;
    sectionsLabel: string;
    faqTitle: string;
    relatedTitle: string;
    guidesTitle: string;
    guidesIntro: string;
    /** The same line on an on-request service page, whose guides have no pricing rules to promise. */
    guidesIntroRequest: string;
    ctaEyebrow: string;
    /** Used when the content file does not exist yet. */
    fallback: {
      seoTitle: string;
      seoDescription: string;
      eyebrow: string;
      intro: string;
      facts: Array<{ label: string; value: string }>;
      sectionTitle: string;
      sectionBody: string[];
      ctaTitle: string;
      ctaText: string;
      draft: string;
    };
  };
  /** Short titles of the 12 guides, keyed by translationKey (slugs live in src/data/guides.ts). */
  guideTitles: Record<string, string>;
}

const uz: ServicesStrings = {
  home: {
    eyebrow: '02 — Xizmatlar',
    h2: 'Asosiy ishimiz — Xitoydan yigʻma yuk.',
    intro: 'Oyiga 50–100 konteyner Xitoydan Toshkentga. Qolgan hamma ish shu yukning atrofida: tovar topish, xarid, bojxona.',
    flagshipBadge: 'Asosiy xizmat',
    flagshipPhotoAlt: 'Xitoyda qutilar yuklagich bilan furaga ortilmoqda',
    flagshipStatLabel: 'Taxminiy muddat',
    flagshipMinVolume: 'min\u00A0{n}\u00A0m³',
    details: 'Batafsil',
    listLabel: 'Xizmatlar roʻyxati',
    modes: {
      title: 'Shoshilinch yoki juda katta yuk uchun',
      text: 'Yigʻma fura mos kelmasa — Xitoydan Toshkentga yana ikkita yoʻl bor.',
    },
    regional: {
      title: 'Yangi yoʻnalish: Afgʻoniston, tranzit va ombor',
      text: 'Afgʻonistonga fura bilan yuk, Oʻzbekiston orqali tranzit hujjatlari, Toshkentda bojxona nazoratidagi ombor. Narx va muddat — soʻrov boʻyicha.',
      listLabel: 'Afgʻoniston, tranzit va ombor xizmatlari',
    },
    tail: {
      title: 'Yuk atrofidagi qolgan ishlar',
      text: 'Har biri — alohida xizmat. Nima kirishi oʻz sahifasida yozilgan.',
      listLabel: 'Qoʻshimcha xizmatlar',
    },
    compare: {
      title: 'Qaysi yoʻnalish sizga mos?',
      truck: 'ogʻir va hajmli yuk',
      air: 'shoshilinch, qimmat, yengil',
      rail: 'konteyner, 20ft/40ft',
    },
    meta: 'Muddatlar va narxlar taxminiy, yuk Xitoy omboridan joʻnatilgandan keyin hisoblanadi · Yangilangan: {date}',
  },
  line: {
    days: 'kun',
    fromKg: '{n} kg dan',
    fromM3: '{n} $/m³ dan',
    commissionFrom: 'komissiya {n}% dan',
    commissionRange: 'komissiya {range}%',
    yuanPayment: 'yuanda toʻlov',
    containers: '20ft / 40ft',
    turnkey: 'kalit topshirish',
    customs: 'Oʻz broker · GTD · boj va QQS hisobi',
    photoEveryReceipt: 'foto-hisobot har qabulda',
    insurance: 'sugʻurta {n}%',
    toOrder: 'buyurtma asosida',
    withCustoms: 'bojxona bilan',
    afghanistan: 'Hayraton · Mozori Sharif',
    transit: 'tranzit deklaratsiyasi · CMR · TIR',
    bonded: 'bojxona nazoratida · qayta yuklash',
  },
  index: {
    seoTitle: 'Xitoydan yuk tashish va xarid xizmatlari — kargo, tovar topish, bojxona',
    seoDescription: 'Xitoydan Oʻzbekistonga yuk tashish va xarid — GSR Logistics xizmatlari: Toshkentga yigʻma yuk 15–25 kun, avia 5–10 kun, temir yoʻl konteynerlari, tovar topish, 1688 va Taobaodan sotib olish, uskunalar importi, bojxona rasmiylashtiruvi, Xitoyda uchta qabul manzili (Ivu, Guanchjou, Qashqar) va avtomobil importi. Yangi yoʻnalish: Afgʻonistonga fura bilan yuk tashish, Oʻzbekiston orqali tranzit hujjatlari va Toshkentda bojxona nazoratidagi ombor.',
    eyebrow: 'Xizmatlar',
    h1: 'Xitoydan yuk tashish va xarid boʻyicha xizmatlar',
    intro: 'GSR Logistics Xitoy bilan bogʻliq oʻnta ishni bajaradi: Ivu omboridan Xorgos orqali Toshkentga yigʻma yuk taxminan 15–25 kunda, avia kargo 5–10 kunda, temir yoʻl konteynerlari 20–35 kunda keladi. Xitoyda uchta qabul manzili — Ivu, Guanchjou va Qashqar. Tovar topamiz, 1688 va Taobaodan sotib olamiz, zavod va sotuvchilardan ulgurji (optom) xarid qilamiz, uskunalarni «kalit topshirish» sharti bilan keltiramiz, bojxonani rasmiylashtiramiz. Bitta menejer, bitta shartnoma — 2018-yildan beri. Yangi yoʻnalish: Afgʻonistonga fura bilan yuk tashish, Oʻzbekiston orqali tranzit hujjatlari va Toshkentda bojxona nazoratidagi ombor.',
    groups: { shipping: 'Yuk tashish', buying: 'Xitoyda topish va sotib olish', paperwork: 'Rasmiylashtiruv va nazorat', regional: 'Afgʻoniston, tranzit va ombor', vehicles: 'Avtomobillar' },
    groupLead: {
      shipping: 'Uch yoʻnalish — avto, avia, temir yoʻl. Muddat va narx yukning ogʻirligi, hajmi va shoshilinchligiga bogʻliq.',
      buying: 'Xitoy tilini bilishingiz shart emas: uni biladigan toʻrtta xodimimiz bor, ulardan ikkitasi HSK 6 sertifikatiga ega. Menejerlar zavod bilan gaplashadi, yuanda toʻlaydi, namunani tekshiradi.',
      paperwork: 'Hujjatlar, deklaratsiya, GTD va sifat nazorati — yuk yoʻlga chiqishidan oldin.',
      regional: 'Yangi yoʻnalish: Afgʻonistonga fura bilan yuk tashiymiz, Oʻzbekiston orqali tranzit hujjatlarini rasmiylashtiramiz, Toshkentda bojxona nazoratidagi ombordan joy ajratamiz. Narx va muddat — soʻrov boʻyicha.',
      vehicles: 'Buyurtma asosida avtomobil va elektromobil — tanlovdan rasmiylashtiruvgacha.',
    },
    compareTitle: 'Qaysi yoʻnalishni tanlash kerak?',
    compareIntro: 'Uch yoʻnalishni bir jadvalda taqqoslang. Muddatlar taxminiy, yuk Xitoy omboridan joʻnatilgandan keyin hisoblanadi.',
    compareHead: { mode: 'Yoʻnalish', days: 'Muddat', min: 'Minimal', rule: 'Narx qoidasi', fits: 'Kimga mos' },
    compareRows: {
      truck: { min: '1 m³', rule: 'm³ boʻyicha, stavka zichlikka qarab — 130 $/m³ dan', fits: 'ulgurji partiya, ogʻir va hajmli yuk' },
      air: { min: '0,5 kg', rule: 'kg boʻyicha, hajmiy vazn ÷ 5 000', fits: 'shoshilinch, qimmat va yengil tovar' },
      rail: { min: '20ft konteyner', rule: 'faqat butun konteyner (FCL), yigʻma yuk yoʻq', fits: 'katta partiya, uskunalar' },
    },
    howTitle: 'Qanday boshlaymiz?',
    how: 'Telegramda yoki telefon orqali yozasiz: yuk, shahar va muddatni aytasiz. Menejer yoʻnalish va narxni taklif qiladi, shartnoma tuzamiz va Xitoydagi qabul manzilini beramiz — Ivu, Guanchjou yoki Qashqar. Qaysi biriga joʻnatish kerakligini menejer aytadi. Shundan soʻng yuk yoʻlga chiqadi.',
    ctaTitle: 'Qaysi xizmat kerakligini bilmaysizmi?',
    ctaText: 'Yozing — yukingizni tavsiflang, biz yoʻnalish, muddat va narxni taklif qilamiz.',
  },
  page: {
    serviceIndex: 'Xizmat {n}',
    factsLabel: 'Asosiy faktlar',
    stickyLabel: 'Narx va muddat',
    stickyDays: 'Muddat, taxminan',
    stickyHint: 'Aniq narxni yukingiz boʻyicha aytamiz — yozing.',
    requestLabel: 'Narx va muddat — soʻrov boʻyicha',
    buyingPhoneLabel: 'Xarid boʻlimi',
    requestMeta: 'Narx va muddatni menejer yukingiz boʻyicha hisoblab beradi',
    sectionsLabel: 'Xizmat haqida',
    faqTitle: 'Koʻp beriladigan savollar',
    relatedTitle: 'Bogʻliq xizmatlar',
    guidesTitle: 'Qoʻllanmadan oʻqing',
    guidesIntro: 'Mavzu boʻyicha batafsil maqolalar — narx qoidalari, bojxona, yoʻnalishlar.',
    guidesIntroRequest: 'Mavzu boʻyicha batafsil maqolalar — yoʻl, hujjatlar, bojxona tranziti.',
    ctaEyebrow: 'Aloqa',
    fallback: {
      seoTitle: '{name} — Xitoydan Oʻzbekistonga',
      seoDescription: '{short} GSR Logistics, Toshkent — 2018-yildan beri Xitoy bilan ishlaymiz.',
      eyebrow: 'Xizmat',
      intro: '{short} Yukni Xitoydagi qabul manzilida — Ivu, Guanchjou yoki Qashqarda — qabul qilamiz, tekshiramiz va foto-hisobot yuboramiz, Toshkentda rasmiy rasmiylashtiramiz. Bitta shartnoma, bitta menejer — 2018-yildan beri Xitoy bilan ishlaymiz.',
      facts: [
        { label: 'Xitoydagi qabul manzillari', value: 'Ivu · Guanchjou · Qashqar' },
        { label: 'Xitoy bilan', value: '2018-yildan' },
        { label: 'Hisobot', value: 'Foto-hisobot' },
        { label: 'Menejer tillari', value: 'Oʻzbek · rus · xitoy' },
      ],
      sectionTitle: 'Qanday ishlaymiz?',
      sectionBody: [
        'Soʻrov qoldirasiz — Telegramda yoki telefon orqali. Menejer yuk, shahar va muddatni aniqlashtiradi, yoʻnalish va narxni taklif qiladi.',
        'Shartnoma tuzamiz: narx, muddat va javobgarlik qogʻozda. Yuk Xitoydagi qabul manziliga kelgach tortiladi, oʻlchanadi va suratga olinadi — hisobot Telegramga keladi.',
        'Toshkentda bojxona rasmiylashtiruvini biz bajaramiz, boj va QQS qonun boʻyicha toʻlanadi. Yukni ombordan olib ketasiz yoki viloyatga joʻnatamiz.',
      ],
      ctaTitle: 'Bu xizmat boʻyicha savolingiz bormi?',
      ctaText: 'Yozing — yuk, shahar va muddatni aytasiz, biz narx va yoʻnalishni taklif qilamiz.',
      draft: 'Assalomu alaykum! «{name}» xizmati boʻyicha savolim bor.',
    },
  },
  guideTitles: {
    'shipping-from-china': 'Xitoydan yuk olib kelish — 2026 qoʻllanmasi',
    'cargo-pricing': 'Kargo narxi qanday hisoblanadi',
    'air-vs-truck-vs-rail': 'Avia, avto yoki temir yoʻl — taqqoslash',
    'order-from-1688': '1688 orqali buyurtma berish',
    'customs-2026': 'Bojxona toʻlovlari 2026',
    'find-supplier': 'Xitoydan ishlab chiqaruvchi topish',
    'yiwu-guangzhou': 'Ivu va Guanchjou bozorlari',
    'prohibited-goods': 'Taqiqlangan tovarlar',
    'glossary': 'Kargo lugʻati',
    'routes': 'Xitoydan Toshkentga yoʻnalishlar',
    'china-afghanistan': 'Xitoydan Afgʻonistonga yuk: Oʻzbekiston orqali',
    'uzbekistan-transit': 'Oʻzbekiston orqali tranzit: hujjatlar va tartib',
  },
};

const ru: ServicesStrings = {
  home: {
    eyebrow: '02 — Услуги',
    h2: 'Наше основное дело — сборный груз из Китая.',
    intro: '50–100 контейнеров в месяц из Китая в Ташкент. Всё остальное — вокруг этого груза: поиск товара, выкуп, растаможка.',
    flagshipBadge: 'Основная услуга',
    flagshipPhotoAlt: 'Погрузка коробок на фуру погрузчиком в Китае',
    flagshipStatLabel: 'Ориентировочный срок',
    flagshipMinVolume: 'мин.\u00A0{n}\u00A0м³',
    details: 'Подробнее',
    listLabel: 'Список услуг',
    modes: {
      title: 'Если груз срочный или очень крупный',
      text: 'Когда сборная фура не подходит — из Китая в Ташкент есть ещё два способа.',
    },
    regional: {
      title: 'Новое направление: Афганистан, транзит и склад',
      text: 'Грузы фурой в Афганистан, транзитные документы в Узбекистане, склад под таможенным контролем в Ташкенте. Цена и срок — по запросу.',
      listLabel: 'Услуги: Афганистан, транзит и склад',
    },
    tail: {
      title: 'Остальная работа вокруг груза',
      text: 'Каждая — отдельная услуга. Что в неё входит, написано на её странице.',
      listLabel: 'Дополнительные услуги',
    },
    compare: {
      title: 'Какой способ вам подходит?',
      truck: 'тяжёлый и объёмный груз',
      air: 'срочный, дорогой, лёгкий',
      rail: 'контейнер, 20ft/40ft',
    },
    meta: 'Сроки и цены ориентировочные, считаются после отправки со склада в Китае · Обновлено: {date}',
  },
  line: {
    days: 'дней',
    fromKg: 'от {n} кг',
    fromM3: 'от {n} $/м³',
    commissionFrom: 'комиссия от {n}%',
    commissionRange: 'комиссия {range}%',
    yuanPayment: 'оплата в юанях',
    containers: '20ft / 40ft',
    turnkey: 'под ключ',
    customs: 'Свой брокер · ГТД · расчёт пошлин и НДС',
    photoEveryReceipt: 'фотоотчёт при каждой приёмке',
    insurance: 'страховка {n}%',
    toOrder: 'под заказ',
    withCustoms: 'с растаможкой',
    afghanistan: 'Хайратон · Мазари-Шариф',
    transit: 'транзитная декларация · CMR · TIR',
    bonded: 'под таможенным контролем · перегруз',
  },
  index: {
    seoTitle: 'Услуги доставки и выкупа из Китая — карго, поиск товаров, растаможка',
    seoDescription: 'Услуги GSR Logistics: сборный груз из Китая в Ташкент за 15–25 дней, авиа за 5–10, ж/д контейнеры, поиск товаров, выкуп с 1688 и Taobao, импорт оборудования, таможенное оформление, три адреса приёма в Китае (Иу, Гуанчжоу, Кашгар) и авто из Китая. Новое направление: грузы фурой в Афганистан, транзитные документы в Узбекистане и склад под таможенным контролем в Ташкенте.',
    eyebrow: 'Услуги',
    h1: 'Услуги доставки и закупок в Китае',
    intro: 'GSR Logistics закрывает десять задач, связанных с Китаем: сборный груз со склада в Иу через Хоргос в Ташкент — ориентировочно 15–25 дней, авиа карго — 5–10, ж/д контейнеры — 20–35. В Китае три адреса приёма: Иу, Гуанчжоу и Кашгар. Находим товар, выкупаем на 1688 и Taobao, закупаем оптом у фабрик и продавцов, привозим оборудование под ключ, оформляем таможню. Один менеджер, один договор — с 2018 года. Новое направление: грузы фурой в Афганистан, транзитные документы в Узбекистане и склад под таможенным контролем в Ташкенте.',
    groups: { shipping: 'Доставка грузов', buying: 'Поиск и выкуп в Китае', paperwork: 'Оформление и контроль', regional: 'Афганистан, транзит и склад', vehicles: 'Автомобили' },
    groupLead: {
      shipping: 'Три способа — авто, авиа, ж/д. Срок и цена зависят от веса, объёма и срочности груза.',
      buying: 'Знать китайский не нужно: у нас четыре сотрудника, которые его знают, и у двоих из них есть сертификат HSK 6. Менеджеры общаются с фабрикой, платят в юанях, проверяют образец.',
      paperwork: 'Документы, декларация, ГТД и контроль качества — до того, как груз отправится.',
      regional: 'Новое направление: возим грузы фурами в Афганистан, оформляем транзитные документы в Узбекистане, выделяем место на складе под таможенным контролем в Ташкенте. Цена и срок — по запросу.',
      vehicles: 'Автомобили и электромобили под заказ — от выбора до оформления.',
    },
    compareTitle: 'Какой способ доставки выбрать?',
    compareIntro: 'Сравните три способа в одной таблице. Сроки ориентировочные, считаются после отправки со склада в Китае.',
    compareHead: { mode: 'Способ', days: 'Срок', min: 'Минимум', rule: 'Правило цены', fits: 'Кому подходит' },
    compareRows: {
      truck: { min: '1 м³', rule: 'по м³, ставка по плотности — от 130 $/м³', fits: 'оптовые партии, тяжёлый и объёмный груз' },
      air: { min: '0,5 кг', rule: 'по кг, объёмный вес ÷ 5 000', fits: 'срочный, дорогой и лёгкий товар' },
      rail: { min: 'контейнер 20ft', rule: 'только целый контейнер (FCL), без сборного груза', fits: 'крупные партии, оборудование' },
    },
    howTitle: 'С чего начать?',
    how: 'Напишите в Telegram или позвоните: груз, город, сроки. Менеджер предложит способ и цену, заключаем договор и даём адрес приёма в Китае — Иу, Гуанчжоу или Кашгар. На какой отправлять — скажет менеджер. После этого груз отправляется.',
    ctaTitle: 'Не знаете, какая услуга нужна?',
    ctaText: 'Напишите — опишите груз, а мы предложим способ, срок и цену.',
  },
  page: {
    serviceIndex: 'Услуга {n}',
    factsLabel: 'Ключевые факты',
    stickyLabel: 'Цена и срок',
    stickyDays: 'Срок, ориентировочно',
    stickyHint: 'Точную цену назовём по вашему грузу — напишите.',
    requestLabel: 'Цена и срок — по запросу',
    buyingPhoneLabel: 'Отдел закупок',
    requestMeta: 'Цену и срок менеджер считает под ваш груз',
    sectionsLabel: 'Об услуге',
    faqTitle: 'Частые вопросы',
    relatedTitle: 'Смежные услуги',
    guidesTitle: 'Читайте в гиде',
    guidesIntro: 'Подробные статьи по теме — правила расчёта, таможня, маршруты.',
    guidesIntroRequest: 'Подробные статьи по теме — маршрут, документы, таможенный транзит.',
    ctaEyebrow: 'Контакты',
    fallback: {
      seoTitle: '{name} — из Китая в Узбекистан',
      seoDescription: '{short} GSR Logistics, Ташкент — работаем с Китаем с 2018 года.',
      eyebrow: 'Услуга',
      intro: '{short} Принимаем груз по адресу приёма в Китае — в Иу, Гуанчжоу или Кашгаре, — проверяем и отправляем фотоотчёт, оформляем в Ташкенте официально. Один договор, один менеджер — работаем с Китаем с 2018 года.',
      facts: [
        { label: 'Адреса приёма в Китае', value: 'Иу · Гуанчжоу · Кашгар' },
        { label: 'С Китаем', value: 'с 2018 года' },
        { label: 'Отчёт', value: 'Фотоотчёт' },
        { label: 'Языки менеджеров', value: 'Узбекский · русский · китайский' },
      ],
      sectionTitle: 'Как мы работаем?',
      sectionBody: [
        'Вы оставляете заявку — в Telegram или по телефону. Менеджер уточняет груз, город и сроки, предлагает способ и цену.',
        'Заключаем договор: цена, срок и ответственность — на бумаге. Груз, поступивший на адрес приёма в Китае, взвешиваем, обмеряем и фотографируем — отчёт приходит в Telegram.',
        'Таможенное оформление в Ташкенте берём на себя, пошлина и НДС платятся по закону. Груз забираете со склада или отправляем в регион.',
      ],
      ctaTitle: 'Есть вопрос по этой услуге?',
      ctaText: 'Напишите — груз, город, сроки, а мы предложим цену и способ доставки.',
      draft: 'Здравствуйте! У меня вопрос по услуге «{name}».',
    },
  },
  guideTitles: {
    'shipping-from-china': 'Доставка груза из Китая в Узбекистан — гид 2026',
    'cargo-pricing': 'Как считается стоимость карго',
    'air-vs-truck-vs-rail': 'Авиа, авто или ж/д — сравнение',
    'order-from-1688': 'Как заказать с 1688',
    'customs-2026': 'Таможенные платежи 2026',
    'find-supplier': 'Как найти поставщика в Китае',
    'yiwu-guangzhou': 'Рынки Иу и Гуанчжоу',
    'prohibited-goods': 'Запрещённые товары',
    'glossary': 'Словарь карго',
    'routes': 'Маршруты Китай — Ташкент',
    'china-afghanistan': 'Груз из Китая в Афганистан через Узбекистан',
    'uzbekistan-transit': 'Транзит через Узбекистан: документы и порядок',
  },
};

const en: ServicesStrings = {
  home: {
    eyebrow: '02 — Services',
    h2: 'Our main business is consolidated cargo from China.',
    intro: '50–100 containers a month from China to Tashkent. Everything else we do sits around that cargo: sourcing, buying, customs.',
    flagshipBadge: 'Core service',
    flagshipPhotoAlt: 'Cartons going onto a truck by forklift in China',
    flagshipStatLabel: 'Estimated transit',
    flagshipMinVolume: 'min\u00A0{n}\u00A0m³',
    details: 'Learn more',
    listLabel: 'List of services',
    modes: {
      title: 'When the cargo is urgent or very large',
      text: 'If a consolidated truck does not fit, there are two other ways from China to Tashkent.',
    },
    regional: {
      title: 'A new direction: Afghanistan, transit and warehouse',
      text: 'Truck cargo to Afghanistan, transit documents in Uzbekistan, a warehouse under customs control in Tashkent. Price and timing on request.',
      listLabel: 'Afghanistan, transit and warehouse services',
    },
    tail: {
      title: 'The rest of the work around your cargo',
      text: 'Each is a service of its own. What it covers is written on its page.',
      listLabel: 'Additional services',
    },
    compare: {
      title: 'Which mode suits you?',
      truck: 'heavy and bulky cargo',
      air: 'urgent, valuable, light',
      rail: 'containers, 20ft/40ft',
    },
    meta: 'Transit times and rates are indicative and count from departure from the China warehouse · Updated {date}',
  },
  line: {
    days: 'days',
    fromKg: 'from {n} kg',
    fromM3: 'from ${n} per m³',
    commissionFrom: 'commission from {n}%',
    commissionRange: 'commission {range}%',
    yuanPayment: 'payment in yuan',
    containers: '20ft / 40ft',
    turnkey: 'turnkey',
    customs: 'own customs broker · duty and VAT',
    photoEveryReceipt: 'photo report on every receipt',
    insurance: 'insurance {n}%',
    toOrder: 'made to order',
    withCustoms: 'customs included',
    afghanistan: 'Hairatan · Mazar-i-Sharif',
    transit: 'transit declaration · CMR · TIR',
    bonded: 'under customs control · transshipment',
  },
  index: {
    seoTitle: 'China shipping and buying services — cargo, sourcing, customs',
    seoDescription: 'GSR Logistics services: consolidated truck cargo from China to Tashkent in 15–25 days, air in 5–10, rail containers, product sourcing, buying from 1688 and Taobao, equipment import, customs clearance, three receiving addresses in China (Yiwu, Guangzhou, Kashgar) and car import. A new direction: truck cargo to Afghanistan, transit documents in Uzbekistan and a warehouse under customs control in Tashkent.',
    eyebrow: 'Services',
    h1: 'Shipping and buying services for China',
    intro: 'GSR Logistics handles ten China-related jobs: consolidated truck cargo from the Yiwu warehouse via Khorgos to Tashkent in roughly 15–25 days, air cargo in 5–10, rail containers in 20–35. There are three receiving addresses in China — Yiwu, Guangzhou and Kashgar. We source products, buy on 1688 and Taobao, buy wholesale from factories and wholesale sellers, import equipment turnkey and clear customs. One manager, one contract — since 2018. A new direction: truck cargo to Afghanistan, transit documents in Uzbekistan and a warehouse under customs control in Tashkent.',
    groups: { shipping: 'Freight', buying: 'Sourcing and buying in China', paperwork: 'Paperwork and control', regional: 'Afghanistan, transit and warehouse', vehicles: 'Vehicles' },
    groupLead: {
      shipping: 'Three modes — truck, air, rail. Time and price depend on weight, volume and urgency.',
      buying: 'No Chinese needed: we have four employees who know Chinese, and two of them hold an HSK 6 certificate. Our managers talk to the factory, pay in yuan and check the sample.',
      paperwork: 'Documents, declaration, customs entry and quality control — before the cargo leaves.',
      regional: 'A new direction: truck cargo to Afghanistan, transit documents in Uzbekistan, and space in a warehouse under customs control in Tashkent. Price and timing on request.',
      vehicles: 'Cars and EVs made to order — from choosing the model to registration paperwork.',
    },
    compareTitle: 'Which mode should you choose?',
    compareIntro: 'Compare the three modes in one table. Transit times are indicative and count from departure from the China warehouse.',
    compareHead: { mode: 'Mode', days: 'Transit', min: 'Minimum', rule: 'Pricing rule', fits: 'Best for' },
    compareRows: {
      truck: { min: '1 m³', rule: 'per m³, rate by density — from $130 per m³', fits: 'wholesale lots, heavy and bulky cargo' },
      air: { min: '0.5 kg', rule: 'per kg, volumetric weight ÷ 5,000', fits: 'urgent, valuable and light goods' },
      rail: { min: '20ft container', rule: 'full containers only (FCL), no consolidated cargo', fits: 'large lots, machinery' },
    },
    howTitle: 'How do we start?',
    how: 'Message us on Telegram or call: cargo, city, deadline. Your manager proposes a mode and a price, we sign a contract and give you a receiving address in China — Yiwu, Guangzhou or Kashgar, whichever one your manager names — and the cargo is on its way.',
    ctaTitle: 'Not sure which service you need?',
    ctaText: 'Write to us — describe the cargo and we propose the mode, transit time and price.',
  },
  page: {
    serviceIndex: 'Service {n}',
    factsLabel: 'Key facts',
    stickyLabel: 'Price and time',
    stickyDays: 'Transit, roughly',
    stickyHint: 'We quote the exact price for your cargo — write to us.',
    requestLabel: 'Price and timing — on request',
    buyingPhoneLabel: 'Purchasing department',
    requestMeta: 'The manager calculates the price and the time for your cargo',
    sectionsLabel: 'About the service',
    faqTitle: 'Frequently asked questions',
    relatedTitle: 'Related services',
    guidesTitle: 'Read in the guides',
    guidesIntro: 'In-depth articles on the topic — pricing rules, customs, routes.',
    guidesIntroRequest: 'In-depth articles on the topic — the route, the documents, customs transit.',
    ctaEyebrow: 'Contact',
    fallback: {
      seoTitle: '{name} — from China to Uzbekistan',
      seoDescription: '{short} GSR Logistics, Tashkent — working with China since 2018.',
      eyebrow: 'Service',
      intro: '{short} We receive your cargo at a receiving address in China (Yiwu, Guangzhou or Kashgar), inspect it and send a photo report, and clear customs officially in Tashkent. One contract, one manager — working with China since 2018.',
      facts: [
        { label: 'Receiving addresses in China', value: 'Yiwu · Guangzhou · Kashgar' },
        { label: 'With China', value: 'since 2018' },
        { label: 'Reporting', value: 'Photo report' },
        { label: 'Manager languages', value: 'Uzbek · Russian · Chinese' },
      ],
      sectionTitle: 'How do we work?',
      sectionBody: [
        'You send a request — on Telegram or by phone. Your manager clarifies the cargo, city and deadline, then proposes a mode and a price.',
        'We sign a contract: price, transit time and liability on paper. At the receiving address in China the cargo is weighed, measured and photographed — the report lands in your Telegram.',
        'Customs clearance in Tashkent is on us; duty and VAT are paid as the law requires. You collect the cargo from the warehouse or we forward it to your region.',
      ],
      ctaTitle: 'Have a question about this service?',
      ctaText: 'Write to us — cargo, city, deadline — and we propose a price and a route.',
      draft: 'Hello! I have a question about the "{name}" service.',
    },
  },
  guideTitles: {
    'shipping-from-china': 'Shipping from China to Uzbekistan — the 2026 guide',
    'cargo-pricing': 'How cargo prices are calculated',
    'air-vs-truck-vs-rail': 'Air vs truck vs rail',
    'order-from-1688': 'How to order from 1688',
    'customs-2026': 'Uzbekistan customs duties 2026',
    'find-supplier': 'Finding a supplier in China',
    'yiwu-guangzhou': 'Yiwu and Guangzhou markets',
    'prohibited-goods': 'Prohibited goods',
    'glossary': 'Cargo glossary',
    'routes': 'China to Tashkent routes',
    'china-afghanistan': 'Cargo from China to Afghanistan via Uzbekistan',
    'uzbekistan-transit': 'Transit through Uzbekistan: documents and procedure',
  },
};

export const servicesStrings: Localized<ServicesStrings> = { uz, ru, en, zh, fa };

/** Fill `{n}` / `{name}` / `{short}` / `{date}` placeholders. */
export function tpl(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}

/**
 * Which service pages group together on the index page. Every service must sit in exactly one group: the index
 * renders these groups and nothing else, so a key left out would vanish from the page while its ItemList still
 * counted it. `regional` (2026-11-12) holds the three on-request services. It comes last: the cards carry the
 * services' numbers (01–13, registry order), and with this group anywhere else the page read 09, 11, 12, 13, 10.
 */
export const serviceGroups: Array<{ id: 'shipping' | 'buying' | 'paperwork' | 'regional' | 'vehicles'; keys: ServiceKey[] }> = [
  { id: 'shipping', keys: ['truck', 'air', 'rail'] },
  { id: 'buying', keys: ['sourcing', 'buying', 'wholesale', 'equipment'] },
  { id: 'paperwork', keys: ['customs', 'warehouse'] },
  { id: 'vehicles', keys: ['cars'] },
  { id: 'regional', keys: ['afghanistan', 'transit', 'bonded'] },
];

import tariffs from '@/data/tariffs.json';
import { fmtNumber, fmtNumRange, fmtRange, sep } from '@/lib/format';

/**
 * One tabular "number line" per service card, composed only from tariffs.json values. Every figure,
 * the {n} and the {range} of a template included, is formatted for the locale (Persian digits on fa, and its
 * own range form «X تا Y»; the % sign sits in the template, so fa writes ٪ there), and the parts join with the
 * locale's separator.
 * The three on-request services (afghanistan, transit, bonded) have no tariff: their line is plain text
 * with no figure in it, written whole per language.
 */
export function serviceNumberLine(lang: Locale, key: ServiceKey): string {
  const t = pick(lang, servicesStrings).line;
  const range = (a: number, b: number) => fmtRange(a, b, t.days, lang);
  const n = (v: number) => fmtNumber(v, lang);
  const join = (...parts: string[]) => parts.join(sep(lang));
  /* Wholesale buying (owner, 2026-11-18): the commission falls with the order value; the card prints the lowest and the
     highest tier as one range, built like the day ranges (fmtNumRange: «1–3», fa «۱ تا ۳»). */
  const wholesalePct = tariffs.extras.wholesale.commissionPct;
  switch (key) {
    case 'truck': return join(range(tariffs.truck.days[0], tariffs.truck.days[1]), tpl(t.fromM3, { n: n(tariffs.truck.lclPerM3ByDensity[0].rate) }));
    case 'air': return join(range(tariffs.air.days[0], tariffs.air.days[1]), tpl(t.fromKg, { n: n(tariffs.air.minKg) }));
    case 'rail': return join(range(tariffs.rail.days[0], tariffs.rail.days[1]), t.containers);
    case 'sourcing': return tpl(t.commissionFrom, { n: n(tariffs.extras.sourcingCommissionPct) });
    case 'buying': return join(t.yuanPayment, tpl(t.commissionFrom, { n: n(tariffs.extras.sourcingCommissionPct) }));
    case 'wholesale': return tpl(t.commissionRange, { range: fmtNumRange(Math.min(...wholesalePct), Math.max(...wholesalePct), lang) });
    case 'equipment': return join(t.containers, t.turnkey);
    case 'customs': return t.customs;
    case 'warehouse': return join(t.photoEveryReceipt, tpl(t.insurance, { n: n(tariffs.extras.insurancePct) }));
    case 'cars': return join(t.toOrder, t.withCustoms);
    case 'afghanistan': return t.afghanistan;
    case 'transit': return t.transit;
    case 'bonded': return t.bonded;
  }
}
