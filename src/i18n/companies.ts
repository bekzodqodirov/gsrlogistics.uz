import type { Localized } from './config';
import { zh } from './zh/companies';
import { fa } from './fa/companies';

/**
 * Strings of the "for companies" page (/kompaniyalar-uchun/) and its request form. Every claim here is one the
 * site already makes on a service page or in the FAQ: no response time, licence, client name or container price
 * is stated, because the owner has not confirmed one (2026-12-22). Shared form words (name, phone, consent,
 * success) come from i18n/contact.ts.
 */
export interface TitledText { title: string; text: string }
export interface CompaniesStrings {
  seoTitle: string;
  seoDescription: string;
  navLabel: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Labels of: containers a month, clients, founding year. The values come from lib/site.ts. */
  facts: string[];
  offerHeading: string;
  /** In the order of `offerServices` in CompaniesPage.astro: rail, truck, equipment, transit. */
  offer: TitledText[];
  /** One line under the offer cards pointing to the GSR FTL site (lib/site.ts ftlUrl): sentence, then the link text. */
  ftlNote: { text: string; link: string };
  docsHeading: string;
  docsIntro: string;
  docs: string[];
  stepsHeading: string;
  steps: TitledText[];
  form: {
    title: string;
    lead: string;
    company: string;
    tin: string;
    volume: string;
    volumes: string[];
    cargo: string;
    cargoHint: string;
    email: string;
    emailSubject: string;
    errCompany: string;
    errPhone: string;
  };
}

const uz: CompaniesStrings = {
  seoTitle: 'Kompaniyalar uchun Xitoydan yuk — GSR Logistics',
  seoDescription: 'Zavod, distribyutor va importchilar uchun: butun konteyner, yigʻma fura, uskunalar va tranzit. Bitta shartnoma, bitta menejer, bojxona hujjatlari.',
  navLabel: 'Kompaniyalar uchun',
  eyebrow: 'Kompaniyalar uchun',
  h1: 'Muntazam import uchun bitta logistika hamkori.',
  intro: 'Zavodlar, distribyutorlar va muntazam importchilar uchun Xitoydan Oʻzbekistonga yuk: butun konteyner, yigʻma fura, uskunalar va tranzit. Bitta shartnoma, bitta menejer, buxgalteriya va bojxona uchun toʻliq hujjatlar.',
  facts: [
    'konteyner oyiga, Xitoydan Toshkentga',
    'mijoz',
    'yildan beri Xitoy bilan ishlaymiz',
  ],
  offerHeading: 'Nima olib kelamiz?',
  offer: [
    { title: 'Butun konteyner (FCL)', text: '20 va 40 futlik konteyner temir yoʻl bilan, stansiyadan joʻnatilgach taxminan 20–35 kun. Narx soʻrov boʻyicha hisoblanadi.' },
    { title: 'Muntazam yigʻma partiyalar', text: '3 m³ dan boshlab, bir nechta yetkazib beruvchidan bitta yuk. Ivudan Toshkentga taxminan 15–25 kun.' },
    { title: 'Uskunalar va ishlab chiqarish liniyalari', text: 'Zavodni topish va tekshirishdan bojxona va oʻrnatishgacha — bitta shartnoma bilan.' },
    { title: 'Tranzit va Afgʻoniston', text: 'Oʻzbekiston orqali tranzit hujjatlari va Hayraton hamda Mozori Sharifgacha fura.' },
  ],
  ftlNote: { text: 'Butun fura va butun konteyner boʻyicha alohida sayt:', link: 'GSR FTL — ftl.gsrlogistics.uz' },
  docsHeading: 'Buxgalter va yurist uchun',
  docsIntro: 'Yuk oʻz firmangiz nomiga import qilinganda quyidagi hujjatlar tayyorlanadi.',
  docs: [
    'Yozma shartnoma: narx, taxminiy muddat, javobgarlik va toʻlov tartibi',
    'Hisob-faktura va bajarilgan ishlar dalolatnomasi',
    'Invoys, qadoqlash roʻyxati va transport hujjati: CMR, SMGS yoki AWB',
    'Bojxona deklaratsiyasi (GTD), boj va QQS hisobi — yuk joʻnatilishidan oldin',
    'Ixtiyoriy sugʻurta: eʼlon qilingan qiymatning 1%, taxminiy',
    'Har qabulda foto-hisobot; har bir qutining holati Telegram botda',
  ],
  stepsHeading: 'Qanday boshlaymiz?',
  steps: [
    { title: 'Soʻrov', text: 'Kompaniya, yuk, hajm va muddatni yozasiz. Texnik topshiriq yoki invoysni e-mail orqali yuborishingiz mumkin.' },
    { title: 'Hisob-kitob', text: 'Yoʻnalish, narx va bojxona toʻlovlarini bitta taklifda beramiz.' },
    { title: 'Birinchi yuk', text: 'Bitta partiyadan boshlaysiz va ishimizni oʻz yukingizda koʻrasiz.' },
    { title: 'Muntazam ish', text: 'Keyingi partiyalar jadvali va shartlarini shartnomada kelishamiz.' },
  ],
  form: {
    title: 'Kompaniya soʻrovi',
    lead: 'Formani toʻldiring — Telegram tayyor xabar bilan ochiladi, uni menejerga oʻzingiz yuborasiz. Faylingiz boʻlsa, e-mail tugmasidan foydalaning.',
    company: 'Kompaniya nomi',
    tin: 'STIR (ixtiyoriy)',
    volume: 'Yuk hajmi',
    volumes: [
      'Bitta konteyner yoki fura',
      'Har oy muntazam',
      'Uskuna yoki loyiha yuki',
      'Hali aniq emas',
    ],
    cargo: 'Yuk haqida',
    cargoHint: 'Tovar, hajm yoki vazn, Xitoydagi shahar va kerakli muddat.',
    email: 'E-mail orqali yuborish',
    emailSubject: 'Kompaniya soʻrovi',
    errCompany: 'Kompaniya nomini kiriting.',
    errPhone: 'Telefon raqamini mamlakat kodi bilan toʻliq kiriting.',
  },
};

const ru: CompaniesStrings = {
  seoTitle: 'Доставка из Китая для компаний — GSR Logistics',
  seoDescription: 'Заводам, дистрибьюторам и импортёрам: целый контейнер, сборная фура, оборудование и транзит. Один договор, один менеджер, документы для таможни.',
  navLabel: 'Для компаний',
  eyebrow: 'Для компаний',
  h1: 'Один логистический партнёр для регулярного импорта.',
  intro: 'Груз из Китая в Узбекистан для заводов, дистрибьюторов и регулярных импортёров: целый контейнер, сборная фура, оборудование и транзит. Один договор, один менеджер, полный пакет документов для бухгалтерии и таможни.',
  facts: [
    'контейнеров в месяц из Китая в Ташкент',
    'клиентов',
    'год начала работы с Китаем',
  ],
  offerHeading: 'Что мы привозим?',
  offer: [
    { title: 'Целый контейнер (FCL)', text: '20- и 40-футовые контейнеры по железной дороге, ориентировочно 20–35 дней после отправки со станции. Цена рассчитывается по запросу.' },
    { title: 'Регулярные сборные партии', text: 'От 3 м³, один груз от нескольких поставщиков. Из Иу в Ташкент ориентировочно 15–25 дней.' },
    { title: 'Оборудование и производственные линии', text: 'От поиска и проверки завода до таможни и монтажа — по одному договору.' },
    { title: 'Транзит и Афганистан', text: 'Документы на транзит через Узбекистан и фура до Хайратона и Мазари-Шарифа.' },
  ],
  ftlNote: { text: 'Для целых фур и целых контейнеров есть отдельный сайт:', link: 'GSR FTL — ftl.gsrlogistics.uz' },
  docsHeading: 'Для бухгалтера и юриста',
  docsIntro: 'Когда груз импортируется на вашу фирму, готовятся следующие документы.',
  docs: [
    'Письменный договор: цена, ориентировочный срок, ответственность и порядок оплаты',
    'Счёт-фактура и акт выполненных работ',
    'Инвойс, упаковочный лист и транспортный документ: CMR, СМГС или AWB',
    'Таможенная декларация (ГТД), расчёт пошлины и НДС — до отправки груза',
    'Страхование по желанию: 1% от объявленной стоимости, ориентировочно',
    'Фотоотчёт при каждой приёмке; статус каждой коробки в Telegram-боте',
  ],
  stepsHeading: 'С чего начнём?',
  steps: [
    { title: 'Запрос', text: 'Напишите компанию, груз, объём и срок. Техзадание или инвойс можно отправить на e-mail.' },
    { title: 'Расчёт', text: 'Маршрут, цену и таможенные платежи даём в одном предложении.' },
    { title: 'Первый груз', text: 'Начинаете с одной партии и видите нашу работу на своём грузе.' },
    { title: 'Регулярная работа', text: 'График и условия следующих партий согласуем в договоре.' },
  ],
  form: {
    title: 'Запрос от компании',
    lead: 'Заполните форму — откроется Telegram с готовым сообщением, его менеджеру отправляете вы сами. Если есть файл, используйте кнопку e-mail.',
    company: 'Название компании',
    tin: 'ИНН (необязательно)',
    volume: 'Объём груза',
    volumes: [
      'Один контейнер или фура',
      'Регулярно каждый месяц',
      'Оборудование или проектный груз',
      'Пока не определён',
    ],
    cargo: 'О грузе',
    cargoHint: 'Товар, объём или вес, город в Китае и нужный срок.',
    email: 'Отправить по e-mail',
    emailSubject: 'Запрос от компании',
    errCompany: 'Укажите название компании.',
    errPhone: 'Укажите полный номер телефона с кодом страны.',
  },
};

const en: CompaniesStrings = {
  seoTitle: 'Freight from China for companies — GSR Logistics',
  seoDescription: 'For factories, distributors and regular importers: whole containers, consolidated trucks, equipment and transit. One contract, one manager, customs papers.',
  navLabel: 'For companies',
  eyebrow: 'For companies',
  h1: 'One logistics partner for regular imports.',
  intro: 'Freight from China to Uzbekistan for factories, distributors and regular importers: whole containers, consolidated trucks, equipment and transit. One contract, one manager, and a full set of documents for accounting and customs.',
  facts: [
    'containers a month from China to Tashkent',
    'clients',
    'the year we started working with China',
  ],
  offerHeading: 'What do we bring?',
  offer: [
    { title: 'Whole container (FCL)', text: '20 ft and 40 ft containers by rail, roughly 20–35 days after departure from the station. The price is calculated on request.' },
    { title: 'Regular consolidated shipments', text: 'From 3 m³, one shipment from several suppliers. Yiwu to Tashkent in roughly 15–25 days.' },
    { title: 'Equipment and production lines', text: 'From finding and checking the factory to customs and installation, under one contract.' },
    { title: 'Transit and Afghanistan', text: 'Documents for transit through Uzbekistan, and trucks to Hairatan and Mazar-i-Sharif.' },
  ],
  ftlNote: { text: 'Whole trucks and whole containers have their own site:', link: 'GSR FTL — ftl.gsrlogistics.uz' },
  docsHeading: 'For your accountant and lawyer',
  docsIntro: 'When the cargo is imported in your company’s name, these documents are prepared.',
  docs: [
    'A written contract: price, approximate transit time, liability and payment terms',
    'An invoice for our services and a certificate of completed work',
    'Commercial invoice, packing list and transport document: CMR, SMGS or AWB',
    'Customs declaration (GTD), with duty and VAT calculated before the cargo leaves',
    'Optional insurance: 1% of the declared value, approximate',
    'A photo report at every receipt; the status of every carton in the Telegram bot',
  ],
  stepsHeading: 'How do we start?',
  steps: [
    { title: 'Request', text: 'Tell us the company, cargo, volume and deadline. A specification or invoice can be sent by e-mail.' },
    { title: 'Calculation', text: 'We give the route, price and customs payments in one offer.' },
    { title: 'First shipment', text: 'Start with one shipment and see our work on your own cargo.' },
    { title: 'Regular work', text: 'We agree the schedule and terms of the next shipments in the contract.' },
  ],
  form: {
    title: 'Company request',
    lead: 'Fill in the form and Telegram opens with a ready message, which you send to the manager yourself. If you have a file, use the e-mail button.',
    company: 'Company name',
    tin: 'Tax number (optional)',
    volume: 'Cargo volume',
    volumes: [
      'One container or truck',
      'Regular, every month',
      'Equipment or project cargo',
      'Not decided yet',
    ],
    cargo: 'About the cargo',
    cargoHint: 'Goods, volume or weight, city in China and the deadline.',
    email: 'Send by e-mail',
    emailSubject: 'Company request',
    errCompany: 'Enter the company name.',
    errPhone: 'Enter the full phone number with its country code.',
  },
};

export const companies: Localized<CompaniesStrings> = { uz, ru, en, zh, fa };
