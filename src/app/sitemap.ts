import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';
import { languages, services } from '@/lib/content';
import { origin } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/blog', '/privacy', '/terms', ...services.map(({ id }) => '/services/' + id), ...articles.map(({ slug }) => '/blog/' + slug)];
  return paths.flatMap(path => languages.map(lang => ({
    url: origin + '/' + lang + path,
    alternates: { languages: { en: origin + '/en' + path, ar: origin + '/ar' + path, 'x-default': origin + '/en' + path } },
  })));
}
