/**
 * Single source of truth for company facts used in SEO, JSON-LD, header/footer and contact
 * sections. ⚠️ Values marked TODO are placeholders — replace them with the real company data
 * before going live (see README → "Kompaniya ma'lumotlarini kiritish").
 *
 * Owner-confirmed on 2026-09-09: the manager's Telegram username, the legal entity, the second
 * phone (which is the WhatsApp number), the e-mail, and the three China receiving addresses.
 *
 * Owner-confirmed on 2026-09-10: the cargo-tracking Telegram bot and the four company figures.
 * Owner, 2026-11-11: the monthly volume is 50–100 containers; it replaces the old monthly truck count.
 */
export const site = {
  name: 'GSR Logistics',
  legalName: 'Imex services LLC', // confirmed by the owner; no tax number (STIR) supplied yet
  domain: 'gsrlogistics.uz',
  url: 'https://gsrlogistics.uz',
  foundingYear: 2018, // brand active since 2018 (Telegram channel July 2018) — TODO: confirm legal founding year
  /**
   * The two "years" numbers are NOT interchangeable. `foundingYear` is GSR the company and is
   * written "8+ yil" / "2018-yildan"; `teamYears` is how long the team has worked in the freight
   * business and is only ever attributed to the TEAM — "GSR 15 yil" is false, and
   * scripts/check-content.mjs fails the build on it.
   */
  teamYears: 15, // owner, 2026-09-10: "sohada ishlayotganimga 15 yil boldi"
  /**
   * Owner, 2026-11-11: "hozirda bizda 1 oyda 50–100 ta konteyner tashiyapmiz". Always written as the
   * range "50–100" with "containers a month" (fa: ۵۰ تا ۱۰۰); no truck count is published any more,
   * and scripts/check-content.mjs fails the build on any other monthly figure.
   */
  containersPerMonth: { min: 50, max: 100 },
  clients: 400, // "400dan oshiq mijoz" — always written with the plus
  phoneDisplay: '+998 90 240 50 77', // the main number (owner, 2026-12-26: «2405077 bolsin»)
  phoneE164: '+998902405077',
  whatsapp: '998902405077', // WhatsApp runs on the main number
  telegram: 'gsrlogistics', // public channel @gsrlogistics (GSR Group)
  /**
   * The company's own Telegram account (owner, 2026-09-26: "bu kompaniya username"). Every cargo and
   * general chat button lands here when nothing better is known: without JavaScript, when GSR's system
   * does not answer, and when a fallback list below is empty. The buying team's buttons open its own
   * account (leadTeams.buying, owner 2026-11-18) and come here only if that list is emptied.
   */
  telegramCompany: 'bekzodkodirov556',
  /** Direct chat target for CTAs — the company account above, as a link. */
  telegramDirect: 'https://t.me/bekzodkodirov556',
  /**
   * WHO GETS A NEW CLIENT. Owner, 2026-09-26: GSR's own system (gsrwms.uz) knows which sales manager
   * is least busy in each team and hands the site that manager's Telegram username, one click at a
   * time — see lib/lead-client.ts and README → «Mijozlarni menejerlarga taqsimlash». The managers
   * themselves are set in the GSR admin, not here.
   */
  leadAssign: 'https://gsrwms.uz/api/lead/assign',
  /**
   * The site's own list per team: the account a request opens when GSR's system gives no manager (not
   * deployed yet, down, slow, over its limit), and the account a DIRECT team (`leadDirect`) always opens.
   * Usernames without the @; one is picked at random per click. Empty = the company account. It is also
   * the account of every no-JavaScript link of the team (lib/leads.ts → fallbackUser).
   *   cargo   — bringing cargo: consolidated truck, air, rail, customs, warehouse (owner, 2026-09-26: empty —
   *             the company account)
   *   buying  — sourcing, buying on 1688/Taobao, wholesale buying, equipment import, car import. Owner,
   *             2026-11-18: «buyerlik zaproslar … @sarvar_715ag … shu accountga kelib tushsin» — every
   *             purchasing request goes to @sarvar_715ag
   *   general — anything else (empty: the company account)
   */
  leadTeams: {
    cargo: [] as string[],
    buying: ['sarvar_715ag'] as string[],
    general: [] as string[],
  },
  /**
   * The teams whose requests open their own account (`leadTeams`) DIRECTLY: the browser does not ask GSR's
   * system for a manager of these teams. Owner, 2026-11-18 («Har doim Sarvarga»): every purchasing request
   * opens @sarvar_715ag — the buttons of the five purchasing services and the picker's "buying" answer. The
   * message keeps its code and summary line, as on every other button. Cargo and general requests still ask
   * GSR's system first, then fall back to the company account.
   */
  leadDirect: ['buying'] as Array<'cargo' | 'buying' | 'general'>,
  /**
   * The purchasing department's phone (owner, 2026-11-18, given with @sarvar_715ag; «Ha, xarid sahifalarida»):
   * printed, labelled «Xarid boʻlimi», on the five purchasing service pages only (ServicePage.astro, the pages
   * whose team in lib/leads.ts is 'buying'), and named in llms.txt. Not the company's main line.
   */
  buyingPhoneDisplay: '+998 93 580 92 92',
  buyingPhoneE164: '+998935809292',
  telegramGroup: 'gsrgroupchat',
  /**
   * The cargo-tracking bot. Staff scan the QR on every carton at each stage and the client watches
   * those scans here, per carton, in their own account, 24/7 — the bot answers, not a person.
   * This exact username is the only one allowed on the site (check-content.mjs enforces it): a typo
   * sends a client to a stranger's bot.
   */
  telegramBot: 'GSR_GROUP_AGENT_bot',
  email: 'b.e.kodirov@gmail.com',
  /**
   * Search-engine ownership codes, rendered as <meta> tags on every page (components/Seo.astro).
   * Google is verified by a DNS TXT record (domain property), so it needs nothing here.
   * Bing: from Bing Webmaster Tools, owner, 2026-09-26.
   * Yandex: from Yandex Webmaster, owner, 2026-09-26. The owner chose the HTML-file method
   * (public/yandex_<code>.html); Yandex issues the same code for its meta tag, so both are published
   * and either method verifies.
   */
  verification: {
    bing: 'ABC29A564B37612E19A95F6C59ADD25C',
    yandex: '8aa51397ceb70671',
  },
  instagram: 'gsrgroup.uz',
  facebook: 'gsrlogistics',
  address: {
    uz: 'Toshkent, Shayxontohur tumani, Alisher Navoiy koʻchasi, 27-uy',
    ru: 'г. Ташкент, Шайхантахурский р-н, ул. Алишера Навои, дом 27',
    en: '27 Alisher Navoiy Street, Shaykhantakhur district, Tashkent',
    zh: '塔什干市沙伊汉塔胡尔区（Shaykhantakhur）阿利舍尔·纳沃伊街 27 号',
    fa: 'تاشکند، منطقهٔ شیخانطهور، خیابان علیشیر نوایی، پلاک ۲۷',
    streetAddress: 'Alisher Navoiy koʻchasi, 27',
    locality: 'Tashkent',
    region: 'Toshkent',
    postalCode: '100011',
    country: 'UZ',
  },
  geo: { lat: 41.3208, lng: 69.2531 }, // Yandex Maps card, near Alisher Navoiy metro — TODO: verify pin
  yandexMapsUrl: 'https://yandex.uz/maps/org/98882247475/',
  /** The existing Google Maps listing "GSR Logistics, Navoi Avenue 27" (its CID), verified 2026-10-03 — the owner still has to claim it. */
  googleMapsUrl: 'https://www.google.com/maps?cid=14536427051693213311',
  legalEntity: 'Imex services LLC', // TODO: add the STIR when the owner supplies it
  phone2Display: '+998 95 018 33 33', // the main number until 2026-12-26, now the second line
  phone2E164: '+998950183333',
  /**
   * China receiving points, transcribed from the company's own address card. Whether each one is
   * owned or run by a partner is NOT established — copy says "Ivu ombori", never "our warehouse".
   * Flip publishChinaAddresses to false to keep the full street addresses off the public pages;
   * the city names stay either way.
   *
   * The city labels are the company's own, taken from its address card — the third point is billed as
   * KASHI (KASHGAR) although the street address sits in Wuqia County, Kizilsu prefecture. Keep the
   * company's label (it is what the manager will say on the phone) and let the Chinese address carry
   * the precision. Uzbek spells the city «Qashqar» everywhere else on the site; match that.
   */
  publishChinaAddresses: true,
  chinaWarehouses: [
    {
      key: 'yiwu',
      city: { uz: 'Ivu', ru: 'Иу', en: 'Yiwu', zh: '义乌', fa: 'ییوو' },
      cityZh: '义乌',
      localityZh: '义乌市',
      regionZh: '浙江省',
      address: '浙江省义乌市稠江街道荷花南街2255号',
      contact: '周先生（小周）',
      note: '',
      phones: [{ display: '+86 134 2908 9596', e164: '+8613429089596' }],
    },
    {
      key: 'guangzhou',
      city: { uz: 'Guanchjou', ru: 'Гуанчжоу', en: 'Guangzhou', zh: '广州', fa: 'گوانگجو' },
      cityZh: '广州',
      localityZh: '广州市白云区',
      regionZh: '广东省',
      address: '广州市白云区钟落潭镇小罗永宁路89号 嘉宇物流有限公司',
      contact: '',
      note: '高德导航', // the card tells the sender to navigate with Amap
      phones: [
        { display: '+86 185 8851 5113', e164: '+8618588515113' },
        { display: '+86 186 2077 6057', e164: '+8618620776057' },
      ],
    },
    {
      key: 'kashgar',
      city: { uz: 'Qashqar', ru: 'Кашгар', en: 'Kashgar', zh: '喀什', fa: 'کاشغر' },
      cityZh: '喀什',
      localityZh: '乌恰县',
      regionZh: '新疆维吾尔自治区',
      address: '新疆维吾尔自治区克孜勒苏柯尔克孜自治州乌恰县黑孜苇派出所西南侧250米 陆途仓储',
      contact: '小买',
      note: '',
      phones: [{ display: '+86 183 0908 2036', e164: '+8618309082036' }],
    },
  ],
  /** The marking every carton must carry before the supplier ships it — the company's own term. */
  cargoMark: 'GS',
  sourcingCommissionPct: 3, // TODO: confirm ("3% dan")
  insurancePct: 1, // TODO: confirm (% of declared value)
  hours: { uz: 'Du–Sha 9:00–19:00', ru: 'Пн–Сб 9:00–19:00', en: 'Mon–Sat 9:00–19:00', zh: '周一至周六 9:00–19:00', fa: 'همه روزه به‌جز یکشنبه، ۹:۰۰ تا ۱۹:۰۰' },
  openingHoursSpec: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '19:00' }],
} as const;

export const telegramUrl = `https://t.me/${site.telegram}`;
export const telegramGroupUrl = `https://t.me/${site.telegramGroup}`;
/** Tracking bot: `@GSR_GROUP_AGENT_bot` for display, this for the link. */
export const telegramBotHandle = `@${site.telegramBot}`;
export const telegramBotUrl = `https://t.me/${site.telegramBot}`;
/** Deep link that opens a chat with a prefilled draft (user-initiated, nothing is collected by the site). */
export const telegramChat = (text?: string) => text ? `${site.telegramDirect}?text=${encodeURIComponent(text)}` : site.telegramDirect;
export const facebookUrl = `https://facebook.com/${site.facebook}`;
export const phone2Url = `tel:${site.phone2E164}`;
/** The purchasing department's line (the five purchasing service pages). */
export const buyingPhoneUrl = `tel:${site.buyingPhoneE164}`;
export const whatsappUrl = `https://wa.me/${site.whatsapp}`;
/**
 * GSR FTL — the owner's separate site for whole trucks and whole containers (live 2026-12-25),
 * with pages in Uzbek (/), Russian (/ru/), English (/en/) and Chinese (/zh/). Cyrillic readers get
 * the Uzbek page and Persian readers the English one. Linked from the footer and /kompaniyalar-uchun/.
 */
export const ftlSite = 'https://ftl.gsrlogistics.uz';
const ftlPaths: Record<string, string> = { ru: '/ru/', en: '/en/', zh: '/zh/', fa: '/en/' };
export const ftlUrl = (lang: string): string => ftlSite + (ftlPaths[lang] ?? '/');
/**
 * The day the hub pages (home, services index, FAQ) last changed in substance: their dateModified, modified-time meta
 * and sitemap lastmod. It is NOT the tariff date (tariffs.json `updated`, the one the price captions print) — a new
 * service group or FAQ group changes these pages without changing a tariff. Bump it with such a change.
 */
export const hubsUpdated = '2026-11-18';
/** The later of two ISO dates. */
export const laterDate = (a: string, b: string) => (a > b ? a : b);
/**
 * WhatsApp chat with a prefilled draft — the twin of `telegramChat`, for the on-request service pages
 * (cargo to Afghanistan, transit documents, the warehouse under customs control), whose clients are told to
 * write on WhatsApp or Telegram. User-initiated like every chat link: WhatsApp opens with the text and the
 * visitor presses send; the site sends and stores nothing. No team, topic or code travels with it — GSR's
 * lead system (lib/lead-client.ts) builds Telegram links only.
 */
export const whatsappChat = (text?: string) => text ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : whatsappUrl;
export const phoneUrl = `tel:${site.phoneE164}`;
export const instagramUrl = `https://instagram.com/${site.instagram}`;
