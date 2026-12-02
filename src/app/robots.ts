import type { MetadataRoute } from 'next';
import { canIndex, origin } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return canIndex
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: origin + '/sitemap.xml' }
    : { rules: { userAgent: '*', disallow: '/' } };
}
