import Link from 'next/link';
import { Photo } from '@/components/ui';
import { articles } from '@/lib/articles';
import { local, tr } from '@/lib/content';
import { requireLanguage } from '@/lib/route';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  const lang = requireLanguage((await params).lang);
  return pageMetadata(lang, '/blog', tr(lang, 'Home Care Journal | Sarah’s Cleaning', 'دليل العناية بالمنزل | سارة لخدمات التنظيف'), tr(lang, 'Practical guides to home cleaning, sofa care and managing dust in Riyadh.', 'أدلة عملية لتنظيف المنزل والعناية بالكنب وتقليل الغبار في الرياض.'));
}

export default async function Journal({ params }: Props) {
  const lang = requireLanguage((await params).lang);
  return <main id="main" tabIndex={-1} className="wrap section interior">
    <h1>{tr(lang, 'The Home Care Journal', 'دليل العناية بالمنزل')}</h1>
    <p className="section-lead">{tr(lang, 'Practical cleaning and upkeep tips for your home in Riyadh.', 'نصائح عملية لتنظيف منزلك والعناية به في الرياض.')}</p>
    <div className="journal-grid">{articles.map(article => <article key={article.slug}>
      <Link href={'/' + lang + '/blog/' + article.slug} aria-label={local(lang, article.title)}><Photo src={article.image} alt={local(lang, article.alt)}/></Link>
      <p className="eyebrow">{local(lang, article.label)}</p>
      <h2><Link href={'/' + lang + '/blog/' + article.slug}>{local(lang, article.title)}</Link></h2>
    </article>)}</div>
    <p className="image-note">{tr(lang, 'Illustrative photography.', 'الصور توضيحية.')}</p>
  </main>;
}
