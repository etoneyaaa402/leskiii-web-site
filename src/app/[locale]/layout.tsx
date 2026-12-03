import { NextIntlClientProvider } from 'next-intl';
import { hasLocale } from 'next-intl';
import {
  setRequestLocale,
  getMessages
} from 'next-intl/server';
import { notFound } from 'next/navigation';

import { routing } from '@/i18n/routing';

import NavMenu from '@/components/NavMenu';
import Footer from '@/components/Footer';
import ToTop from '@/components/blocks/ToTopButton';
import CustomCursor from '@/components/blocks/CustomCursor';

import '../globals.css';

export const instant = false;

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="mt-28">
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          <CustomCursor />
          <NavMenu />
          <main>{children}</main>
          <ToTop />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}