import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMessages, getTranslations } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/seo';
import SmoothScroll from './smooth-scroll';
import '@/app/globals.css';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'site' });
  // Site-wide defaults only. Per-page canonical/hreflang now come from each
  // page's own generateMetadata (buildSeo) so /sculptures no longer
  // canonicalises back to /en.
  return {
    title: t('title'),
    description: t('description'),
    keywords: 'stainless steel sculpture, custom metal sculpture, outdoor landmark art, public art engineering, stainless steel sculpture manufacturer',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routingLocales().includes(locale as string)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className="dark">
      <body className="antialiased">
        <JsonLd
          data={[
            {
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ArtisanSteel',
              url: SITE_URL,
              logo: `${SITE_URL}/logo.svg`,
              description: 'Global manufacturer of large-scale custom stainless steel sculptures for public art, commercial landscapes, and architectural landmarks.',
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: 'info@artisansteel.com',
                availableLanguage: ['English', 'Arabic', 'Spanish', 'French'],
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Foshan',
                addressRegion: 'Guangdong',
                addressCountry: 'CN',
              },
              areaServed: 'Worldwide',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'ArtisanSteel',
              url: SITE_URL,
            },
          ]}
        />
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

function routingLocales(): string[] {
  return ['en', 'ar', 'es', 'fr'];
}