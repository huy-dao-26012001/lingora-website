import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import ThemeInitScript from "@/components/ThemeInitScript";
import { getLandingContent } from "@/i18n/content";
import { isLocale, SUPPORTED_LOCALES } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { inter } from "@/utils";
import { Header, LandingOverlays, OverlayProvider } from "@/ui";

import "../globals.css";

interface ILayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Pick<ILayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const isVietnamese = locale === "vi";

  return {
    title: isVietnamese
      ? "LINGORA — Học tiếng Anh và tiếng Việt qua hội thoại"
      : "LINGORA — Learn English & Vietnamese Through Real Conversation",
    description: getLandingContent(locale).hero.description,
    alternates: {
      languages: {
        en: "/en",
        vi: "/vi",
      },
    },
    openGraph: {
      locale: isVietnamese ? "vi_VN" : "en_US",
      type: "website",
    },
  };
}

export default async function RootLayout({ children, params }: ILayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const messages = getMessages(locale);
  const landingContent = getLandingContent(locale);

  return (
    <html
      lang={locale}
      className={`${inter.className} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="no-scrollbar flex min-h-full flex-col overflow-auto">
        <ThemeInitScript />
        <OverlayProvider>
          <Header locale={locale} messages={messages} />
          {children}
          <LandingOverlays
            locale={locale}
            content={{
              learningJourney: landingContent.learningJourney,
              blog: landingContent.blog,
              footer: landingContent.footer,
              teachers: landingContent.teachers,
            }}
            messages={messages.overlays}
          />
        </OverlayProvider>
      </body>
    </html>
  );
}
