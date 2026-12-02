import '../globals.css';
import { ContactActions, Footer, Header } from '@/components/site-shell';
import { languages, tr } from '@/lib/content';
import { requireLanguage } from '@/lib/route';

export const dynamicParams = false;
export function generateStaticParams() { return languages.map(lang => ({ lang })); }

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const lang = requireLanguage((await params).lang);
  return <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <body>
      <a href="#main" className="skip">{tr(lang, 'Skip to content', 'انتقل إلى المحتوى')}</a>
      <Header lang={lang}/>
      {children}
      <Footer lang={lang}/>
      <ContactActions lang={lang}/>
    </body>
  </html>;
}
