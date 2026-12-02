import type { Metadata } from 'next';
import { brand, local, tr, type Language } from './content';

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelOrigin = vercelProductionHost ? 'https://' + vercelProductionHost : undefined;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') || vercelOrigin;
export const canIndex = Boolean(siteUrl) && process.env.VERCEL_ENV !== 'preview';
export const origin = siteUrl || 'http://localhost:3000';

export function pageMetadata(lang: Language, path: string, title: string, description: string, image = '/images/hero/home.webp', type: 'website' | 'article' = 'website'): Metadata {
  const url = '/' + lang + path;
  const og = { title, description, url, siteName: local(lang, brand), locale: tr(lang, 'en_SA', 'ar_SA'), alternateLocale: [tr(lang, 'ar_SA', 'en_SA')], images: [{ url: image }] };
  return {
    title, description,
    metadataBase: new URL(origin),
    robots: { index: canIndex, follow: true },
    alternates: { canonical: url, languages: { en: '/en' + path, ar: '/ar' + path, 'x-default': '/en' + path } },
    openGraph: type === 'article' ? { ...og, type: 'article' } : { ...og, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    icons: { icon: '/branding/icon.svg' },
  };
}
