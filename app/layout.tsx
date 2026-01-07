import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { defaultMetadata } from '@/lib/metadata';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Structured Data for SEO (JSON-LD)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Millennium Housing Developers PLC',
    description: 'Leading property developer in Sri Lanka with 30+ years of excellence in residential and commercial real estate.',
    image: 'https://www.mhdplc.com/og-image.jpg',
    '@id': 'https://www.mhdplc.com',
    url: 'https://www.mhdplc.com',
    telephone: '+94117744844',
    email: 'info@mhdplc.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 127, Millennium Tower, Galle Road',
      addressLocality: 'Colombo',
      postalCode: '00300',
      addressCountry: 'LK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 6.9271,
      longitude: 79.8612,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
    },
    sameAs: [
      'https://www.facebook.com/MillenniumHousingDevelopers',
      'https://www.instagram.com/mhdplc',
      'https://www.linkedin.com/company/millennium-housing-developers',
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />        {/* Google reCAPTCHA v3 */}
        {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
          <script
            src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
            async
            defer
          />
        )}      </head>
      <body className="font-sans">
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:p-4 focus:bg-primary focus:text-white"
        >
          Skip to main content
        </a>
        
        <Navigation />
        
        {/* Main content with proper semantic markup */}
        <main id="main-content" className="pt-28 md:pt-32">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
