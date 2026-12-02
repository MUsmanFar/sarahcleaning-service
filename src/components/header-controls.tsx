'use client';
import { Globe2, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { nav, tr, type Language } from '@/lib/content';

export function HeaderControls({ lang }: { lang: Language }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const other = lang === 'en' ? 'ar' : 'en';
  const localPath = pathname?.match(/^\/(?:en|ar)(\/.*)?$/)?.[1] ?? '';
  const switchPath = '/' + other + localPath;
  const book = '/' + lang + '#quote';

  return <div className="header-actions">
    <Link className="language-button" href={switchPath} hrefLang={other}
      onClick={() => { document.cookie = 'sarah-language=' + other + '; path=/; max-age=31536000; SameSite=Lax'; }}>
      <Globe2 size={17} aria-hidden="true"/><span lang={other}>{tr(lang, 'العربية', 'English')}</span>
      <span className="sr-only">{tr(lang, ' — Switch to Arabic', ' — التبديل إلى الإنجليزية')}</span>
    </Link>
    <Link className="button header-book" href={book}>{tr(lang, 'Book Now', 'احجز الآن')}</Link>
    <button type="button" className="icon-button hamburger" aria-haspopup="dialog" aria-controls="mobile-drawer" aria-label={tr(lang, 'Open menu', 'افتح القائمة')} onClick={() => drawer.current?.showModal()}><Menu size={24}/></button>
    <dialog id="mobile-drawer" className="drawer" ref={drawer} aria-labelledby="drawer-title" onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
      <div className="drawer-content">
        <div className="drawer-head"><h2 id="drawer-title">{tr(lang, 'Menu', 'القائمة')}</h2><button type="button" className="icon-button" onClick={() => drawer.current?.close()} aria-label={tr(lang, 'Close menu', 'أغلق القائمة')}><X size={25}/></button></div>
        <nav aria-label={tr(lang, 'Mobile navigation', 'التنقل على الجوال')}>
          {nav.map(([id, en, ar]) => <Link key={id} href={'/' + lang + (id === 'home' ? '' : '#' + id)} onClick={() => drawer.current?.close()}>{tr(lang, en, ar)}</Link>)}
        </nav>
        <Link className="button" href={book} onClick={() => drawer.current?.close()}>{tr(lang, 'Book Now', 'احجز الآن')}</Link>
      </div>
    </dialog>
  </div>;
}
