import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { PersonJsonLd } from "@/components/person-json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { YandexMetrika } from "@/components/yandex-metrika";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";
import "../globals.css";

// Geist из брифа; cyrillic-ext нужен ради кыргызских ң, ө, ү.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale });

  return {
    metadataBase: new URL(site.url),
    title: {
      default: t("meta.home.title"),
      template: `%s — ${t("common.name")}`,
    },
    openGraph: { siteName: t("common.name") },
    // Большая карточка с картинкой из opengraph-image.tsx вместо маленькой иконки.
    twitter: { card: "summary_large_image" },
    verification: {
      yandex: site.verification.yandex || undefined,
      other: { "msvalidate.01": site.verification.bing },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="flex flex-col">
        <PersonJsonLd locale={locale} />
        <NextIntlClientProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
          >
            {t("skipToContent")}
          </a>
          <SiteHeader />
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
        <Suspense>
          <YandexMetrika />
        </Suspense>
      </body>
    </html>
  );
}
