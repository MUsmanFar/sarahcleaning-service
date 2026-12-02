import { CalendarDays, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Photo, ServiceScope } from '@/components/ui';
import { local, serviceMessage, services, tr } from '@/lib/content';
import { requireLanguage } from '@/lib/route';
import { origin, pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return services.map(service => ({ slug: service.id })); }

export async function generateMetadata({ params }: Params) {
  const { lang: locale, slug } = await params;
  const lang = requireLanguage(locale);
  const service = services.find(s => s.id === slug);
  if (!service) notFound();
  return pageMetadata(lang, '/services/' + slug, tr(lang, service.title[0] + ' in Riyadh | Sarah’s Cleaning', service.title[1] + ' في الرياض | سارة لخدمات التنظيف'), local(lang, service.intro), service.image);
}

export default async function ServicePage({ params }: Params) {
  const { lang: locale, slug } = await params;
  const lang = requireLanguage(locale);
  const service = services.find(s => s.id === slug);
  if (!service) notFound();
  const base = '/' + lang;
  const t = (en: string, ar: string) => tr(lang, en, ar);
  const schema = { '@context': 'https://schema.org', '@type': 'Service', name: local(lang, service.title), description: local(lang, service.intro),
    provider: { '@id': origin + '/#business' }, areaServed: { '@type': 'City', name: 'Riyadh' }, url: origin + base + '/services/' + slug,
  };
  return <main id="main" tabIndex={-1} className="wrap section interior">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <Link className="text-link" href={base + '#services'}>{t('All cleaning services', 'جميع خدمات التنظيف')}</Link>
    <div className="split interior-split">
      <div><p className="eyebrow">{t('CLEANING IN RIYADH', 'تنظيف المنازل في الرياض')}</p><h1>{local(lang, service.title)}</h1><p className="section-lead">{local(lang, service.intro)}</p>
        <div className="actions"><Link className="button" href={base + '?service=' + slug + '#quote'}><CalendarDays size={18}/>{t('Request Quote', 'اطلب عرض سعر')}</Link><a className="button button-outline" href={serviceMessage(lang, service)}><MessageCircle size={18}/>{t('Ask on WhatsApp', 'اسأل عبر واتساب')}</a></div>
      </div>
      <figure><Photo src={service.image} alt={local(lang, service.alt)} preload/><figcaption className="image-note">{t('Illustrative photography', 'صورة توضيحية')}</figcaption></figure>
    </div>
    <section className="interior-prose"><h2>{t('What to discuss with Sarah', 'ما الذي تناقشه مع سارة؟')}</h2><ServiceScope lang={lang} service={service}/>
      <p>{t('Share your district and preferred date. Sarah will confirm your service scope, availability and quote.', 'اذكر حيّك والتاريخ المفضل. تؤكّد سارة نطاق الخدمة والتوفر وعرض السعر.')}</p>
    </section>
  </main>;
}
