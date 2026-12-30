import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://golubi-na-zakaz.gitverse.site/"),
  title: "Храмы Крыма — выпуск белых голубей | Голуби на заказ",
  description:
    "Выпуск белых голубей у храмов Крыма: венчания и памятные даты. Как заказать: обязательные поля заявки, предоплата 30%, только СМС, MAX и VK.",
  alternates: { canonical: "/hramy-kryma" },
  robots: { index: false, follow: false },
  verification: {
    google: "tqI0vM78dYLbJA0y2qA-_Ksqrp5k8bQ8PVvqDZ5OYMM",
    yandex: "62e39dc022161d3d",
  },
};

const SMS_HREF = "sms:+79787883649";
const PHONE_DISPLAY = "+7 978 788-36-49";
const REVIEWS_URL = "https://belye-golubi-krym.clients.site/#rating";

const orderPoints = [
  "Заявка — в VK или MAX либо по СМС.",
  "Обязательные поля: дата и время события, количество птиц, локация, контакт (VK/MAX или телефон).",
  "Заказы — не менее чем за трое суток до события.",
  `Предоплата 30% на Ю-мани ${PHONE_DISPLAY}, скриншот — в VK.`,
  "Голосовые звонки не принимаются: только СМС, MAX и VK.",
];

export default function HramyKrymaPage() {
  return (
    <>
      <main>
        <header className="bg-gradient-to-b from-[#e7f2fa] to-background">
          <div className="container-page flex flex-col items-center gap-5 py-14 text-center md:py-20">
            <h1 className="display-h1 font-bold tracking-tight">Храмы Крыма</h1>
            <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
              Выпуск белых голубей у храмов Крыма: к венчанию, памятной дате
              или празднику. Выберите локацию и подайте заявку.
            </p>
          </div>
        </header>

        <section className="section pt-0" aria-label="Храмы Крыма">
          <div className="container-page">
            <div className="grid gap-5 min-[600px]:grid-cols-2 min-[960px]:grid-cols-3">
              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер один — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-1 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер два — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-2 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер три — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-3 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер четыре — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-4 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер пять — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-5 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер шесть — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-6 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер семь — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-7 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер восемь — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-8 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер девять — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-9 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер десять — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-10 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер одиннадцать — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-11 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">
                  Храм номер двенадцать — название
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  город
                </p>
                <p className="mt-2 text-muted-foreground">
                  краткое описание локации
                </p>
                {/* SLOT: photo hram-12 */}
                <figure className="mt-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
                    Слот фото
                  </div>
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Фото: голуби у храма (временная заглушка)
                  </figcaption>
                </figure>
                <div className="mt-auto flex flex-col gap-2 pt-5">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Открыть на карте
                  </a>
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener"
                    className="btn-cta btn-cta-outline"
                  >
                    Отзывы о нас
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section pt-0" aria-labelledby="order-title">
          <div className="container-page">
            <div className="rounded-3xl bg-primary p-6 text-primary-foreground sm:p-10 md:p-12">
              <h2 id="order-title" className="text-3xl font-bold md:text-4xl">
                Как заказать
              </h2>
              <ul className="mt-8 space-y-4">
                {orderPoints.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sky-300"
                    />
                    <p>{point}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section pt-0" aria-label="Навигация по сайту">
          <div className="container-page">
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className="link-pill">
                На главную →
              </Link>
              <Link href="/#services" className="link-pill">
                Услуги →
              </Link>
              <Link href="/#contacts" className="link-pill">
                Контакты →
              </Link>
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
              {PHONE_DISPLAY}
            </a>
            <span aria-hidden> • </span>
            <span>golubi_na_zakaz.gitverse.site</span>
          </p>
        </div>
      </footer>
    </>
  );
}
