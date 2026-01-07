import { MetadataRoute } from 'next';

/**
 * Robots.txt Configuration
 * Controls search engine crawling behavior
 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: 'https://www.mhdplc.com/sitemap.xml',
  };
}
