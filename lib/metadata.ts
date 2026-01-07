import type { Metadata } from 'next';

/**
 * SEO Metadata Configuration
 * Centralized metadata for consistent SEO across the application
 */

export const siteConfig = {
  name: 'Millennium Housing Developers PLC',
  shortName: 'MHD',
  description: 'Sri Lanka\'s trusted property development company. Building dreams, creating homes. Explore luxury estates, modern apartments, and affordable housing across Colombo, Kandy, Galle, and Negombo.',
  url: 'https://www.mhdplc.com',
  ogImage: '/og-image.jpg',
  keywords: [
    'property development sri lanka',
    'real estate colombo',
    'housing developers',
    'luxury homes sri lanka',
    'apartments for sale',
    'property investment',
    'millennium housing',
    'colombo properties',
    'kandy real estate',
    'galle properties',
    'negombo housing',
  ],
  creator: 'Millennium Housing Developers PLC',
  publisher: 'Millennium Housing Developers PLC',
  contact: {
    email: 'info@mhdplc.com',
    phone: '+94 117 744 844',
    address: 'No. 127, Millennium Tower, Galle Road, Colombo 03, Sri Lanka',
  },
  social: {
    facebook: 'https://facebook.com/millenniumhousing',
    instagram: 'https://instagram.com/millenniumhousing',
    linkedin: 'https://linkedin.com/company/millennium-housing-developers',
  },
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Premium Property Development in Sri Lanka`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.creator }],
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_LK',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Premium Property Development`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Premium Property Development`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@millenniumhousing',
  },
  verification: {
    google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
  alternates: {
    canonical: siteConfig.url,
  },
  category: 'Real Estate',
};

// Page-specific metadata generators
export function generatePageMetadata(
  title: string,
  description: string,
  path: string,
  keywords?: string[]
): Metadata {
  const url = `${siteConfig.url}${path}`;
  
  return {
    title,
    description,
    keywords: keywords || siteConfig.keywords,
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [siteConfig.ogImage],
    },
    alternates: {
      canonical: url,
    },
  };
}
