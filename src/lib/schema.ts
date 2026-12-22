import { langMeta, pick, type Locale, type Localized } from '@/i18n/config';
import { pagePath, pageUrl, type PageKey } from '@/i18n/routes';
import { hero } from '@/i18n/hero';
import type { ServiceArea } from '@/data/services';
import { site, telegramUrl, telegramGroupUrl, telegramBotUrl, telegramBotHandle, instagramUrl, facebookUrl, whatsappUrl } from './site';
import ivuShot from '@/assets/photos/ivu-qabul-punkti.jpg';
import loadingShot from '@/assets/photos/yuklash-fura.jpg';
import qrShot from '@/assets/photos/qr-stiker.jpg';

const SITE = site.url;
export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

/**
 * ── Locales and identity in the graph ─────────────────────────────────────────────────────────
 *
 * `inLanguage` is per page and carries the BCP-47 tag from `langMeta`, so a /kirill/ page declares
 * `uz-Cyrl` and a `/` page `uz-Latn`. Google reads the script subtag, and the two Uzbek scripts
 * must not both claim `uz` or one gets treated as a duplicate of the other.
 *
 * The `@id`s work the other way round and are deliberately NOT per locale:
 *   · ORG_ID and WEBSITE_ID are one organization and one website seen in every language, so every
 *     locale points at the same node. Minting `#organization-uzc` would invent a second company.
 *   · webPageNode/articleNode/serviceNode hang their `@id` off the page's own URL, which IS per
 *     locale — and must be the canonical URL, percent-encoded exactly as `pageUrl` returns it, so
 *     the node id, `url`, `<link rel=canonical>` and the sitemap `<loc>` are one string.
 * `knowsLanguage` lists the languages a human at GSR answers in (schema.org puts `availableLanguage`
 * on a ContactPoint, not on an Organization); Latin and Cyrillic Uzbek are one spoken language, so the
 * script variant is not added there. These are facts about people, not about pages: publishing a
 * Persian page is not evidence that anybody at GSR answers in Persian, so 'fa' is in none of these
 * lists, and scripts/test-seo.mjs fails the build if it appears in one.
 */
/* The last sentence of each (2026-11-12) is the home hero's: cargo to Afghanistan by truck and transit documents in
   Uzbekistan are new directions, said as "now also" — never with a figure, a year or a volume. */
const descriptions: Localized<string> = {
  uz: 'GSR Logistics — Xitoydan Oʻzbekistonga yigʻma yuk, avia va temir yoʻl kargo, tovar topish va sotib olish, zavod va sotuvchilardan ulgurji (optom) xarid, bojxona rasmiylashtiruvi. Toshkent, 2018-yildan; oyiga 50–100 konteyner, 400+ mijoz; Xitoyda uchta qabul punkti — Ivu, Guanchjou, Qashqar. Endi Afgʻonistonga ham fura bilan yuk tashiymiz va Oʻzbekiston orqali tranzit hujjatlarini rasmiylashtiramiz.',
  ru: 'GSR Logistics — сборные грузы, авиа и ж/д карго из Китая в Узбекистан, поиск и выкуп товаров, оптовые закупки у фабрик и продавцов, таможенное оформление. Ташкент, с 2018 года; 50–100 контейнеров в месяц, 400+ клиентов; три пункта приёма в Китае — Иу, Гуанчжоу, Кашгар. Теперь возим грузы фурами и в Афганистан и оформляем транзитные документы в Узбекистане.',
  en: 'GSR Logistics — consolidated truck, air and rail cargo from China to Uzbekistan, product sourcing and buying, wholesale buying from factories and wholesale sellers, customs clearance. Tashkent, since 2018; 50–100 containers a month, 400+ clients; three receiving points in China — Yiwu, Guangzhou, Kashgar. We now also carry truck cargo to Afghanistan and handle transit documents in Uzbekistan.',
  // Translated from the English line above (GLOSSARY.md terms); Persian figures in Persian digits.
  zh: 'GSR Logistics——从中国到乌兹别克斯坦的汽运拼货、空运和铁路货运，寻找货源与代采购，向工厂和批发商户批量采购，清关。塔什干，自 2018 年起；每月 50–100 个集装箱，400+ 客户；在中国有 3 个收货点——义乌、广州、喀什。现在也承接发往阿富汗的汽运货物，并办理乌兹别克斯坦过境单证。',
  fa: 'GSR Logistics — حمل بار تجمیعی با کامیون، حمل هوایی و ریلی از چین به ازبکستان، یافتن و خرید کالا، خرید عمده از کارخانه‌ها و فروشندگان عمده، ترخیص گمرکی. تاشکند، از ۲۰۱۸؛ ماهانه ۵۰ تا ۱۰۰ کانتینر، بیش از ۴۰۰ مشتری؛ سه محل تحویل بار در چین — ییوو، گوانگجو، کاشغر. اکنون با کامیون به افغانستان هم بار می‌بریم و اسناد ترانزیت در ازبکستان را آماده می‌کنیم.',
};

/** How a China receiving point is labelled in structured data — never as a GSR facility. */
const receivingPoint: Localized<string> = { uz: 'qabul punkti', ru: 'пункт приёма', en: 'receiving point', zh: '收货点', fa: 'محل تحویل بار' };

/** Organization + LocalBusiness node, shared @id across locales. */
export function organizationNode(lang: Locale) {
  const point = pick(lang, receivingPoint);
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: site.name,
    legalName: site.legalName,
    alternateName: ['GSR Group', 'The Great Silk Road Group'],
    url: SITE,
    logo: { '@type': 'ImageObject', url: `${SITE}/icons/icon-512.png`, width: 512, height: 512 },
    /* The owner's own photographs first — the Yiwu receiving point under the GSR banner, loading,
       the QR label going on — then the branded card. For a LocalBusiness these are "images of the
       business", and real ones are the evidence an assistant or a map can check a name against.
       Reading `.src` is also what makes Astro emit the original JPEG, so these URLs resolve. */
    image: [ivuShot, loadingShot, qrShot].map((i) => `${SITE}${i.src}`).concat(`${SITE}/og/default.png`),
    description: pick(lang, descriptions),
    slogan: pick(lang, hero).h1b,
    telephone: [site.phoneE164, site.phone2E164],
    email: site.email,
    foundingDate: String(site.foundingYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: [site.yandexMapsUrl, site.googleMapsUrl],
    openingHoursSpecification: site.openingHoursSpec.map((s) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: s.days, opens: s.opens, closes: s.closes })),
    priceRange: '$$',
    currenciesAccepted: 'UZS, USD',
    // Afghanistan since 2026-11-12 (truck cargo to Hairatan and Mazar-i-Sharif). No other country is named on the site.
    areaServed: [
      { '@type': 'Country', name: 'Uzbekistan' },
      { '@type': 'Country', name: 'China' },
      { '@type': 'Country', name: 'Afghanistan' },
    ],
    // Serving Afghanistan and publishing Persian pages adds no language here: nobody at GSR speaks Persian or
    // Dari (a Persian message is answered through a translator), and scripts/test-seo.mjs fails the build on it.
    knowsLanguage: ['uz', 'ru', 'en', 'zh'],
    knowsAbout: [
      'freight forwarding', 'China to Uzbekistan cargo', 'consolidated cargo', 'customs clearance Uzbekistan', 'product sourcing in China', '1688 buying agent',
      'wholesale buying in China', 'buying from factories in China', 'buying from wholesale sellers in China',
      'truck cargo to Afghanistan', 'customs transit in Uzbekistan', 'transit declaration', 'warehouse under customs control in Tashkent', 'transshipment',
    ],
    // Every profile that is the company's own: an assistant checking "is this the same GSR" matches on these.
    sameAs: [telegramUrl, telegramGroupUrl, instagramUrl, facebookUrl, site.yandexMapsUrl, site.googleMapsUrl].filter(Boolean),
    contactPoint: [
      { '@type': 'ContactPoint', telephone: site.phoneE164, contactType: 'sales', availableLanguage: ['uz', 'ru', 'en', 'zh'], url: site.telegramDirect },
      { '@type': 'ContactPoint', name: 'WhatsApp', telephone: site.phone2E164, contactType: 'customer support', availableLanguage: ['uz', 'ru', 'en', 'zh'], url: whatsappUrl },
      // The cargo-tracking bot is a real contact channel and the only one that is open at 3am: it
      // answers without a person, which is what makes the 24/7 hours below true.
      {
        '@type': 'ContactPoint',
        name: telegramBotHandle,
        contactType: 'customer service',
        url: telegramBotUrl,
        // No availableLanguage: which languages the bot itself speaks is not established, and a
        // guess here is a guess a customer finds out about at 3am.
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
      },
    ],
    // The three China receiving points, so an assistant answering "where do I send my goods" has them.
    // Named "receiving point", not "GSR Logistics <city>": who operates each one is not established.
    location: site.chinaWarehouses.map((w) => ({
      '@type': 'Place',
      // On the Chinese pages the city's name IS the Chinese one: "义乌 — 收货点", not "义乌 (义乌)".
      name: lang === 'zh' ? `${w.cityZh} — ${point}` : `${pick(lang, w.city)} (${w.cityZh}) — ${point}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: w.localityZh,
        addressRegion: w.regionZh,
        addressCountry: 'CN',
        ...(site.publishChinaAddresses ? { streetAddress: w.address } : {}),
      },
    })),
  };
}

export function websiteNode(lang: Locale) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE,
    name: site.name,
    inLanguage: langMeta[lang].htmlLang,
    publisher: { '@id': ORG_ID },
  };
}

export type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';

export function webPageNode(lang: Locale, opts: { url: string; name: string; description: string; datePublished?: string; dateModified?: string; type?: PageType; breadcrumb?: boolean }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: langMeta[lang].htmlLang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    // The About and Contact pages are the company's own: the company is their main entity, not only their subject.
    ...(opts.type === 'AboutPage' || opts.type === 'ContactPage' ? { mainEntity: { '@id': ORG_ID } } : {}),
    ...(opts.breadcrumb ? { breadcrumb: { '@id': `${opts.url}#breadcrumb` } } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

export interface Crumb { name: string; key?: PageKey; sub?: string; url?: string }

export function breadcrumbNode(lang: Locale, crumbs: Crumb[], pageUrlAbs: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrlAbs}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url ?? (c.key ? pageUrl(SITE, lang, c.key, c.sub) : undefined),
    })),
  };
}

export function faqNode(items: Array<{ q: string; a: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}

export interface ServiceOffer {
  price?: number;
  /** A published range (containers): minPrice–maxPrice instead of one price. `minPrice` alone is a "from" price (a commission from N%). */
  minPrice?: number;
  maxPrice?: number;
  unitCode?: 'KGM' | 'MTQ';
  /** Free-text unit where no UN/CEFACT code fits ("20 ft container", "% of the order value"). */
  unitText?: string;
  /** A commission: the number is a percentage, so no currency is attached to it. */
  percent?: boolean;
  /**
   * The smallest shipment the offer applies to, in m³ (consolidated cargo: owner, 2026-11-08, nothing
   * under 1 m³ is carried by truck). Emitted as `eligibleQuantity`, so a reader of the graph learns the
   * minimum without parsing the page.
   */
  minM3?: number;
  /**
   * The order values the offer applies to, by the value of the goods in USD: from `min`, up to `max` (none = no upper end).
   * Wholesale buying (owner, 2026-11-18): tier 1 from $3,000 (the minimum order) up to $10,000, tier 2 over $10,000 up to
   * $100,000, tier 3 over $100,000. Emitted as `eligibleTransactionVolume`, a PriceSpecification.
   */
  orderUsd?: { min: number; max?: number };
  validThrough: string;
  description?: string;
}

/** schema.org country names of the markets a service can declare (`ServiceMeta.area` in src/data/services.ts). */
const COUNTRY: Record<ServiceArea, string> = { UZ: 'Uzbekistan', CN: 'China', AF: 'Afghanistan' };

/**
 * `areaServed` is the service's own market (`ServiceMeta.area`); without it the node says Uzbekistan and China,
 * as every China → Tashkent service does. `availableLanguage` is the same for all: it lists what a human at GSR
 * answers in, so a service sold in Afghanistan still does not claim Persian.
 */
export function serviceNode(lang: Locale, opts: { name: string; description: string; url: string; serviceType: string; offers?: ServiceOffer[]; areaServed?: readonly ServiceArea[] }) {
  const area: readonly ServiceArea[] = opts.areaServed?.length ? opts.areaServed : ['UZ', 'CN'];
  return {
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: { '@id': ORG_ID },
    areaServed: area.map((a) => ({ '@type': 'Country', name: COUNTRY[a] })),
    // `availableLanguage` is a property of a channel, not of a Service; the list is the company's own (knowsLanguage above).
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: opts.url, availableLanguage: ['uz', 'ru', 'en', 'zh'] },
    ...(opts.offers?.length
      ? {
          offers: opts.offers.map((o) => ({
            '@type': 'Offer',
            ...(o.percent ? {} : { priceCurrency: 'USD' }),
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              ...(o.price !== undefined ? { price: o.price } : {}),
              ...(o.minPrice !== undefined ? { minPrice: o.minPrice } : {}),
              ...(o.maxPrice !== undefined ? { maxPrice: o.maxPrice } : {}),
              ...(o.percent ? {} : { priceCurrency: 'USD' }),
              ...(o.unitCode ? { unitCode: o.unitCode } : {}),
              ...(o.unitText ? { unitText: o.unitText } : {}),
              validThrough: o.validThrough,
              ...(o.description ? { description: o.description } : {}),
            },
            ...(o.minM3 ? { eligibleQuantity: { '@type': 'QuantitativeValue', minValue: o.minM3, unitCode: 'MTQ' } } : {}),
            ...(o.orderUsd ? { eligibleTransactionVolume: { '@type': 'PriceSpecification', minPrice: o.orderUsd.min, ...(o.orderUsd.max !== undefined ? { maxPrice: o.orderUsd.max } : {}), priceCurrency: 'USD' } } : {}),
            availability: 'https://schema.org/InStock',
            url: opts.url,
          })),
        }
      : {}),
  };
}

export function articleNode(lang: Locale, opts: { url: string; headline: string; description: string; datePublished: string; dateModified: string; image?: string }) {
  return {
    '@type': 'Article',
    '@id': `${opts.url}#article`,
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    inLanguage: langMeta[lang].htmlLang,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    image: opts.image ?? `${SITE}/og/default.png`,
    mainEntityOfPage: { '@id': `${opts.url}#webpage` },
  };
}

/** A video length as an ISO 8601 duration: 40 → "PT40S", 65 → "PT1M5S", 120 → "PT2M". */
function isoDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `PT${m ? `${m}M` : ''}${s || !m ? `${s}S` : ''}`;
}

/**
 * One video block of the works page (src/content/works/). `@id` is the block's anchor on the page's
 * own canonical URL, so each locale describes its own copy. `name` and `description` are the page
 * locale's text — never another language's (src/lib/works.ts) — and `inLanguage` is the page's.
 * `uploadDate` is the block's date as written in its folder, a date without a time.
 */
export function videoNode(lang: Locale, opts: { pageUrl: string; id: string; name: string; description: string; thumbnailUrl: string; uploadDate: string; contentUrl: string; duration?: number }) {
  return {
    '@type': 'VideoObject',
    '@id': `${opts.pageUrl}#${opts.id}`,
    name: opts.name,
    description: opts.description,
    thumbnailUrl: opts.thumbnailUrl,
    uploadDate: opts.uploadDate,
    contentUrl: opts.contentUrl,
    encodingFormat: 'video/mp4',
    ...(opts.duration ? { duration: isoDuration(opts.duration) } : {}),
    inLanguage: langMeta[lang].htmlLang,
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': `${opts.pageUrl}#webpage` },
  };
}

/** The photos of one works block, as an ImageGallery of ImageObjects (see `videoNode`). */
export function imageGalleryNode(lang: Locale, opts: { pageUrl: string; id: string; name: string; description?: string; datePublished: string; images: Array<{ url: string; caption: string; width: number; height: number }> }) {
  return {
    '@type': 'ImageGallery',
    '@id': `${opts.pageUrl}#${opts.id}-photos`,
    name: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    datePublished: opts.datePublished,
    inLanguage: langMeta[lang].htmlLang,
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': `${opts.pageUrl}#webpage` },
    image: opts.images.map((i) => ({ '@type': 'ImageObject', contentUrl: i.url, url: i.url, caption: i.caption, width: i.width, height: i.height })),
  };
}

/** Helper: absolute URL of the localized home page. */
export function homeUrl(lang: Locale) { return pageUrl(SITE, lang, 'home'); }
export { pagePath };
