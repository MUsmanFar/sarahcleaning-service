import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Photo } from '@/components/ui';
import { articles } from '@/lib/articles';
import { local, services, tr } from '@/lib/content';
import { requireLanguage } from '@/lib/route';
import { pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return articles.map(article => ({ slug: article.slug })); }

export async function generateMetadata({ params }: Params) {
  const { lang: locale, slug } = await params;
  const lang = requireLanguage(locale);
  const article = articles.find(a => a.slug === slug);
  if (!article) notFound();
  return pageMetadata(lang, '/blog/' + slug, local(lang, article.title) + ' | ' + tr(lang, 'Sarah’s Cleaning', 'سارة لخدمات التنظيف'), local(lang, article.intro), article.image, 'article');
}

export default async function ArticlePage({ params }: Params) {
  const { lang: locale, slug } = await params;
  const lang = requireLanguage(locale);
  const article = articles.find(a => a.slug === slug);
  if (!article) notFound();
  const service = services.find(s => s.id === article.service);
  const base = '/' + lang;
  const t = (en: string, ar: string) => tr(lang, en, ar);

  return <main id="main" tabIndex={-1} className="wrap section interior">
    <article className="story-page">
      <Link className="text-link" href={base + '/blog'}>{t('Home care journal', 'دليل العناية بالمنزل')}</Link>
      <header><p className="eyebrow">{local(lang, article.label)}</p><h1>{local(lang, article.title)}</h1><p className="section-lead">{local(lang, article.intro)}</p></header>
      <figure><Photo src={article.image} alt={local(lang, article.alt)} sizes="(max-width:820px) 94vw, 790px" preload/><figcaption className="image-note">{t('Illustrative photography', 'صورة توضيحية')}</figcaption></figure>
      <div className="interior-prose">{article.sections.map(([heading, paragraph]) => <section key={heading[0]}><h2>{local(lang, heading)}</h2><p>{local(lang, paragraph)}</p></section>)}
        {service && <aside className="article-cta"><h2>{t('Need help with home cleaning in Riyadh?', 'هل تحتاج إلى مساعدة في تنظيف منزلك في الرياض؟')}</h2><div className="actions">
          <Link className="button button-outline" href={base + '/services/' + service.id}>{local(lang, service.title)}</Link>
          <Link className="button" href={base + '?service=' + service.id + '#quote'}>{t('Request Quote', 'اطلب عرض سعر')}</Link>
        </div></aside>}
      </div>
      <nav className="related" aria-label={t('Related articles', 'مقالات ذات صلة')}><h2>{t('More from the journal', 'المزيد من الدليل')}</h2>
        {articles.filter(a => a.slug !== slug).map(a => <Link className="text-link" key={a.slug} href={base + '/blog/' + a.slug}>{local(lang, a.title)}</Link>)}
      </nav>
    </article>
  </main>;
}
