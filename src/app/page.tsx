import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://golubi-na-zakaz.gitverse.site/"),
  title: "Голуби на заказ — Крым",
  description:
    "Голуби на заказ в Крыму: запуск белых голубей на свадьбах, праздниках и фото- и видеосъёмках.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Голуби на заказ — Крым",
    description:
      "Белые голуби на свадьбу, выпускной, день рождения и фотосессию по всему Крыму.",
    type: "website",
    locale: "ru_RU",
    url: "https://golubi-na-zakaz.gitverse.site/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1280,
        height: 640,
        alt: "Белые голуби в небе над Крымом",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Голуби на заказ — Крым",
    description:
      "Белые голуби на свадьбу, выпускной, день рождения и фотосессию по всему Крыму.",
    images: ["/og-image.jpg"],
  },
};

const SMS_HREF = "sms:+79787883649";
const PHONE_DISPLAY = "+7 978 788-36-49";
const VK_URL = "https://vk.ru/golubi_na_zakaz";
const MAX_DM_URL =
  "https://max.ru/u/f9LHodD0cOKnUs8w2TSolFm1BAYBDrakRvztjCVmaF2Le9G89em0i4IGE3I";
const MAX_GROUP_URL =
  "https://max.ru/join/dQ9-L5OcL19zIhhESTX8GeiA3KzYrHo9keK49YE3kmM";
const OK_URL = "https://ok.ru/golubicrimea";
const REVIEWS_URL = "https://belye-golubi-krym.clients.site/#rating";
const SITE_URL = "https://golubi-na-zakaz.gitverse.site/";
const VK_SHARE_URL = `https://vk.com/share.php?url=${SITE_URL}`;
const OK_SHARE_URL = `https://connect.ok.ru/offer?url=${encodeURIComponent(SITE_URL)}`;
const MAX_SHARE_URL = "https://max.ru/";

const steps = [
  {
    title: "Подайте заявку",
    text: "В VK, MAX или по СМС — не менее чем за 3 суток до события. Укажите: дату и время, количество птиц, локацию, контакт (VK/MAX или телефон).",
  },
  {
    title: "Заявку берёт исполнитель",
    text: "Заказ просматривают исполнители из числа голубеводов Крыма. Подтверждает тот, кто может взять заказ.",
  },
  {
    title: "Согласуйте детали",
    text: "Договариваемся о количестве птиц, доставке и оплате. Возможен звонок исполнителя.",
  },
];

const requiredFields = [
  {
    name: "Дата и время события",
    hint: "Птиц привозят в коробочке; согласуйте сценарий выпуска (фотограф готов и т.д.).",
  },
  {
    name: "Количество птиц",
    hint: "Сколько голубей нужно на событие.",
  },
  {
    name: "Локация",
    hint: "Куда доставлять: ЗАГС, храм, ресторан и т.д.",
  },
  {
    name: "Контактное лицо (VK/MAX или телефон)",
    hint: "Кто встретит птиц и оплатит заказ.",
  },
];

const jsonLdServices = [
  {
    id: "service-1",
    name: "Пара голубей на свадьбу или венчание",
    description: "Выпуск после ЗАГСа, венчания, молитвы или в указанной локации.",
  },
  {
    id: "service-2",
    name: "Выпускные торжества",
    description: "Школы, техникумы, колледжи, детсады, вузы; количество обсуждается.",
  },
  {
    id: "service-3",
    name: "День рождения ребёнка",
    description: "Выпуск птицы к исполнению желания.",
  },
  {
    id: "service-4",
    name: "Салют из белых голубей",
    description:
      "Открытие памятников, памятные акции, массовый выпуск. Символика: 7 или 12 птиц.",
  },
  {
    id: "service-5",
    name: "Фотосессия с голубями",
    description: "Декоративные голуби (не полётные), возможны павлины.",
  },
  {
    id: "service-6",
    name: "Открытие фестивалей, показов и памятных мероприятий",
    description: "Выпуск по сценарию открытия.",
  },
];

// price "0" в priceSpecification — плейсхолдер вместо фиксированной цены:
// реальная цена уточняется при заказе, доставка зависит от локации.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}#business`,
  name: "Голуби на заказ",
  url: SITE_URL,
  image: `${SITE_URL}og-image.jpg`,
  description:
    "Голуби на заказ в Крыму: запуск белых голубей на свадьбах, праздниках и фото- и видеосъёмках.",
  telephone: "+7 978 788-36-49",
  areaServed: "Крым",
  sameAs: [
    "https://vk.ru/golubi_na_zakaz",
    "https://ok.ru/golubicrimea",
    "https://belye-golubi-krym.clients.site/#rating",
    "https://max.ru/u/f9LHodD0cOKnUs8w2TSolFm1BAYBDrakRvztjCVmaF2Le9G89em0i4IGE3I",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "contactOption": "HearingImpairedSupported",
    "availableLanguage": ["ru"],
  },
  knowsLanguage: ["ru"],
  makesOffer: jsonLdServices.map((service) => ({
    "@type": "Offer",
    url: `${SITE_URL}#services`,
    itemOffered: {
      "@type": "Service",
      "@id": `${SITE_URL}#${service.id}`,
      name: service.name,
      description: service.description,
      areaServed: "Крым",
      provider: { "@id": `${SITE_URL}#business` },
    },
    priceSpecification: {
      "@type": "PriceSpecification",
      price: "0",
      priceCurrency: "RUB",
      description:
        "Цена уточняется при заказе. Цена доставки зависит от локации.",
    },
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Запуск белых голубей: услуги",
    url: `${SITE_URL}#services`,
    itemListElement: jsonLdServices.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${SITE_URL}#${service.id}`,
        name: service.name,
      },
    })),
  },
};

export default function IndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="top">
      <header className="bg-gradient-to-b from-[#e7f2fa] to-background">
        <div className="container-page flex flex-col items-center gap-5 py-14 text-center md:py-20">
          <h1 className="display-h1 font-bold tracking-tight">Голуби на заказ</h1>
          <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
            Белые голуби для ваших событий по всему Крыму
          </p>
          <a
            href={SMS_HREF}
            className="display-phone font-bold text-primary underline-offset-4 hover:underline"
          >
            {PHONE_DISPLAY}
          </a>
          <p className="text-sm font-medium text-muted-foreground">
            Только СМС, MAX, VK
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={SMS_HREF} className="btn-cta btn-cta-primary">
              Написать СМС
            </a>
            <a
              href={VK_URL}
              target="_blank"
              rel="noopener"
              className="btn-cta btn-cta-outline"
            >
              Написать в VK
            </a>
            <a
              href={MAX_DM_URL}
              target="_blank"
              rel="noopener"
              className="btn-cta btn-cta-outline"
            >
              Написать в MAX
            </a>
          </div>
          <figure className="mt-6 w-full max-w-3xl rounded-2xl border border-dashed border-border bg-card/70 p-3 md:p-4">
            <div className="flex aspect-video items-center justify-center rounded-xl bg-[#eef6fc] text-sm text-muted-foreground">
              Слот под фото hero
            </div>
            <figcaption className="pt-3 text-center text-sm text-muted-foreground">
              Фото: голуби на событии (временная заглушка)
            </figcaption>
          </figure>
        </div>
      </header>

      <section id="how-it-works" className="section" aria-labelledby="how-title">
        <div className="container-page">
          <h2 id="how-title" className="text-3xl font-bold md:text-4xl">
            Как это работает
          </h2>
          <ol className="mt-8 grid gap-5 md:mt-10 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif text-lg font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="terms" className="section pt-0" aria-labelledby="terms-title">
        <div className="container-page">
          <div className="rounded-3xl bg-primary p-6 text-primary-foreground sm:p-10 md:p-12">
            <h2 id="terms-title" className="text-3xl font-bold md:text-4xl">
              Условия
            </h2>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-300"
                />
                <p>
                  Заявки принимаются <strong>не менее чем за 3 суток</strong> до
                  события.
                </p>
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-300"
                />
                <p>
                  Оплата: предоплата 30% при подтверждении заказа, остаток — при
                  получении птицы.
                </p>
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-300"
                />
                <p>Без предоплаты заказ в работу не принимается.</p>
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-300"
                />
                <div>
                  <p>
                    После подтверждения заказа: предоплата 30% на Ю-мани{" "}
                    {PHONE_DISPLAY}. Скриншот о сделанной предоплате отправлять в
                    VK (строго!).
                  </p>
                  <ol className="mt-3 space-y-1 pl-5 text-[15px] leading-relaxed text-primary-foreground/85">
                    <li>1) Дата и время события</li>
                    <li>2) Количество птиц</li>
                    <li>
                      3) Локация (куда доставлять: ЗАГС, храм, ресторан и т.д.)
                    </li>
                    <li>4) Контактное лицо (VK/MAX или телефон)</li>
                  </ol>
                </div>
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-300"
                />
                <p>Реквизиты для перевода: Ю-мани {PHONE_DISPLAY}.</p>
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-300"
                />
                <p>
                  Цена доставки зависит от локации. По отдалённым пунктам условия
                  уточняются по СМС или в VK/MAX.
                </p>
              </li>
            </ul>
            <p className="mt-6 inline-flex rounded-xl border border-white/30 bg-white/10 px-4 py-3 font-semibold">
              Звонки (голосовые) не принимаются. Только СМС, сообщения MAX, VK.
            </p>
            <div className="mt-8 rounded-2xl bg-black/15 p-5 sm:p-6">
              <h3 className="text-xl font-bold">Обязательные поля заявки</h3>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {requiredFields.map((field, index) => (
                  <li
                    key={field.name}
                    className="flex items-start gap-3 rounded-xl bg-white/10 px-4 py-3"
                  >
                    <span className="font-serif font-bold text-sky-200">
                      {index + 1}.
                    </span>
                    <span>
                      <span className="font-semibold">{field.name}</span>
                      <span className="mt-1 block text-[15px] text-primary-foreground/85">
                        {field.hint}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section
        id="services"
        className="section pt-0"
        aria-labelledby="services-title"
      >
        <div className="container-page">
          <h2 id="services-title" className="text-3xl font-bold md:text-4xl">
            Услуги
          </h2>
          <div className="mt-8 grid gap-5 md:mt-10 min-[600px]:grid-cols-2 min-[960px]:grid-cols-3">
            <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-bold">
                Пара голубей на свадьбу или венчание
              </h3>
              <p className="mt-2 text-muted-foreground">
                Выпуск после ЗАГСа, венчания, молитвы или в указанной локации.
              </p>
              {/* SLOT: photo service-1 */}
              <figure className="mt-4">
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                  Слот фото
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Фото: голуби на событии (временная заглушка)
                </figcaption>
              </figure>
              <ul className="mt-4 space-y-1 text-sm font-medium">
                <li>Цена птицы: [уточняется при заказе]</li>
                <li>Цена доставки: [зависит от локации]</li>
              </ul>
              <div className="mt-3 flex gap-4 text-sm">
                {/* SLOT: atom-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  Atom
                </a>
                {/* SLOT: rss-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  RSS
                </a>
              </div>
              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                <a
                  href={VK_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Обсудить в VK
                </a>
                <a
                  href={MAX_DM_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-primary flex-1"
                >
                  Обсудить в MAX
                </a>
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-bold">Выпускные торжества</h3>
              <p className="mt-2 text-muted-foreground">
                Школы, техникумы, колледжи, детсады, вузы; количество
                обсуждается.
              </p>
              {/* SLOT: photo service-2 */}
              <figure className="mt-4">
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                  Слот фото
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Фото: голуби на событии (временная заглушка)
                </figcaption>
              </figure>
              <ul className="mt-4 space-y-1 text-sm font-medium">
                <li>Цена: [зависит от количества]</li>
                <li>Доставка: [зависит от локации]</li>
              </ul>
              <div className="mt-3 flex gap-4 text-sm">
                {/* SLOT: atom-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  Atom
                </a>
                {/* SLOT: rss-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  RSS
                </a>
              </div>
              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                <a
                  href={VK_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Обсудить в VK
                </a>
                <a
                  href={MAX_DM_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-primary flex-1"
                >
                  Обсудить в MAX
                </a>
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-bold">День рождения ребёнка</h3>
              <p className="mt-2 text-muted-foreground">
                Выпуск птицы к исполнению желания.
              </p>
              {/* SLOT: photo service-3 */}
              <figure className="mt-4">
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                  Слот фото
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Фото: голуби на событии (временная заглушка)
                </figcaption>
              </figure>
              <ul className="mt-4 space-y-1 text-sm font-medium">
                <li>Цена: [уточняется при заказе]</li>
                <li>Доставка: [зависит от локации]</li>
              </ul>
              <div className="mt-3 flex gap-4 text-sm">
                {/* SLOT: atom-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  Atom
                </a>
                {/* SLOT: rss-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  RSS
                </a>
              </div>
              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                <a
                  href={VK_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Обсудить в VK
                </a>
                <a
                  href={MAX_DM_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-primary flex-1"
                >
                  Обсудить в MAX
                </a>
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-bold">Салют из белых голубей</h3>
              <p className="mt-2 text-muted-foreground">
                Открытие памятников, памятные акции, массовый выпуск.
              </p>
              <p className="mt-3 text-sm font-medium">Символика: 7 или 12 птиц</p>
              {/* SLOT: photo service-4 */}
              <figure className="mt-4">
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                  Слот фото
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Фото: голуби на событии (временная заглушка)
                </figcaption>
              </figure>
              <ul className="mt-4 space-y-1 text-sm font-medium">
                <li>Цена: [зависит от количества]</li>
                <li>Доставка: [зависит от локации]</li>
              </ul>
              <div className="mt-3 flex gap-4 text-sm">
                {/* SLOT: atom-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  Atom
                </a>
                {/* SLOT: rss-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  RSS
                </a>
              </div>
              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                <a
                  href={VK_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Обсудить в VK
                </a>
                <a
                  href={MAX_DM_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-primary flex-1"
                >
                  Обсудить в MAX
                </a>
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-bold">Фотосессия с голубями</h3>
              <p className="mt-2 text-muted-foreground">
                Декоративные голуби (не полётные), возможны павлины.
              </p>
              {/* SLOT: photo service-5 */}
              <figure className="mt-4">
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                  Слот фото
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Фото: голуби на событии (временная заглушка)
                </figcaption>
              </figure>
              <ul className="mt-4 space-y-1 text-sm font-medium">
                <li>Цена сессии: [уточняется при заказе]</li>
                <li>Доставка: [зависит от локации]</li>
              </ul>
              <div className="mt-3 flex gap-4 text-sm">
                {/* SLOT: atom-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  Atom
                </a>
                {/* SLOT: rss-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  RSS
                </a>
              </div>
              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                <a
                  href={VK_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Обсудить в VK
                </a>
                <a
                  href={MAX_DM_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-primary flex-1"
                >
                  Обсудить в MAX
                </a>
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="text-xl font-bold">
                Открытие фестивалей, показов и памятных мероприятий
              </h3>
              <p className="mt-2 text-muted-foreground">
                Выпуск по сценарию открытия.
              </p>
              {/* SLOT: photo service-6 */}
              <figure className="mt-4">
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                  Слот фото
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Фото: голуби на событии (временная заглушка)
                </figcaption>
              </figure>
              <ul className="mt-4 space-y-1 text-sm font-medium">
                <li>Цена: [уточняется при заказе]</li>
                <li>Доставка: [зависит от локации]</li>
              </ul>
              <div className="mt-3 flex gap-4 text-sm">
                {/* SLOT: atom-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  Atom
                </a>
                {/* SLOT: rss-url */}
                <a href="#" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary">
                  RSS
                </a>
              </div>
              <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                <a
                  href={VK_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Обсудить в VK
                </a>
                <a
                  href={MAX_DM_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-primary flex-1"
                >
                  Обсудить в MAX
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="contacts"
        className="section pt-0"
        aria-labelledby="contacts-title"
      >
        <div className="container-page">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 md:p-12">
            <h2 id="contacts-title" className="text-3xl font-bold md:text-4xl">
              Контакты
            </h2>
            <div className="mt-6">
              <a
                href={SMS_HREF}
                className="display-phone font-bold text-primary underline-offset-4 hover:underline"
              >
                {PHONE_DISPLAY}
              </a>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                Только СМС, MAX, VK
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={VK_URL}
                target="_blank"
                rel="noopener"
                className="btn-cta btn-cta-primary"
              >
                Написать в VK
              </a>
              <a
                href={MAX_DM_URL}
                target="_blank"
                rel="noopener"
                className="btn-cta btn-cta-primary"
              >
                Написать в MAX
              </a>
              <a
                href={MAX_GROUP_URL}
                target="_blank"
                rel="noopener"
                className="btn-cta btn-cta-outline"
              >
                Группа в MAX (вход по приглашению)
              </a>
              <a
                href={OK_URL}
                target="_blank"
                rel="noopener"
                className="btn-cta btn-cta-outline"
              >
                Мы в Одноклассниках
              </a>
              <a
                href={REVIEWS_URL}
                target="_blank"
                rel="noopener"
                className="btn-cta btn-cta-outline"
              >
                Отзывы и рейтинг
              </a>
            </div>
            {/* SLOT: vk-widget */}
            <div className="mt-8 rounded-2xl border border-dashed border-border p-5 text-center">
              <p className="text-sm text-muted-foreground">
                Здесь может быть виджет сообщества VK.
              </p>
              <a
                href={VK_URL}
                target="_blank"
                rel="noopener"
                className="mt-3 inline-flex min-h-[44px] items-center justify-center text-base font-semibold text-primary underline underline-offset-4"
              >
                Перейти в сообщество VK
              </a>
            </div>
            {/* SLOT: yandex-reviews */}
            <div className="mt-8">
              <h3 className="text-xl font-bold">Поделиться</h3>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a
                  href={VK_SHARE_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Поделиться во VK
                </a>
                <a
                  href={OK_SHARE_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Поделиться в OK
                </a>
                <a
                  href={MAX_SHARE_URL}
                  target="_blank"
                  rel="noopener"
                  className="btn-cta btn-cta-outline flex-1"
                >
                  Поделиться в MAX
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-border py-8">
      <div className="container-page text-center text-sm text-muted-foreground">
        <p>
          <span className="font-semibold text-foreground">
            Голуби на заказ — Крым
          </span>
          <span aria-hidden> • </span>
          <a
            href={SMS_HREF}
            className="underline-offset-4 hover:underline hover:text-foreground"
          >
            +7 978 788-36-49
          </a>
          <span aria-hidden> • </span>
          <span>golubi_na_zakaz.gitverse.site</span>
        </p>
      </div>
    </footer>
    </>
  );
}
