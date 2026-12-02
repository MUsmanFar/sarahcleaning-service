import type { Metadata } from 'next';
import { brand, local, tr, type Language } from './content';

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelOrigin = vercelProductionHost ? 'https://' + vercelProductionHost : undefined;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') || vercelOrigin;
export const canIndex = Boolean(siteUrl) && process.env.VERCEL_ENV !== 'preview';
export const origin = siteUrl || 'http://localhost:3000';

const socialImage = '/branding/social-preview.jpg';

export function pageMetadata(lang: Language, path: string, title: string, description: string, image?: string, type: 'website' | 'article' = 'website'): Metadata {
  const url = '/' + lang + path;
  const logoPreview = { url: socialImage, width: 1200, height: 630, alt: local(lang, brand) };
  const og = { title, description, url, siteName: local(lang, brand), locale: tr(lang, 'en_SA', 'ar_SA'), alternateLocale: [tr(lang, 'ar_SA', 'en_SA')], images: image ? [logoPreview, { url: image }] : [logoPreview] };
  return {
    title, description,
    metadataBase: new URL(origin),
    robots: { index: canIndex, follow: true },
    alternates: { canonical: url, languages: { en: '/en' + path, ar: '/ar' + path, 'x-default': '/en' + path } },
    openGraph: type === 'article' ? { ...og, type: 'article' } : { ...og, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [logoPreview] },
    icons: {
      icon: { url: '/branding/sarah-icon.png', sizes: '96x96', type: 'image/png' },
      apple: { url: '/branding/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    },
  };
}
