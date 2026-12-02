import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { brand, brandLogo, email, local, nav, phone, phoneDisplay, services, tr, whatsApp, type Language } from '@/lib/content';
import { HeaderControls } from './header-controls';

export function Brand({ lang }: { lang: Language }) {
  return <Link className="brand" href={'/' + lang}>
    <Image src={brandLogo} alt={local(lang, brand)} width={900} height={218} unoptimized />
  </Link>;
}

export function Header({ lang }: { lang: Language }) {
  return <header className="site-header">
    <div className="topbar"><div className="wrap topbar-inner">
      <span><MapPin size={14}/>{tr(lang, 'Serving homes across Riyadh', 'خدمات تنظيف المنازل في الرياض')}</span>
      <div><a href={'tel:' + phone}><Phone size={13}/><bdi>{phoneDisplay}</bdi></a><a href={'mailto:' + email}><Mail size={14}/>{tr(lang, 'Email Sarah', 'راسل سارة')}</a></div>
    </div></div>
    <div className="wrap header-main">
      <Brand lang={lang}/>
      <nav className="desktop-nav" aria-label={tr(lang, 'Primary navigation', 'التنقل الرئيسي')}>
        {nav.map(([id, en, ar]) => <Link key={id} href={'/' + lang + (id === 'home' ? '' : '#' + id)}>{tr(lang, en, ar)}</Link>)}
      </nav>
      <HeaderControls lang={lang}/>
    </div>
  </header>;
}

export function Footer({ lang }: { lang: Language }) {
  const base = '/' + lang;
  return <footer className="footer">
    <div className="wrap footer-main">
      <div className="footer-intro"><Brand lang={lang}/><p>{tr(lang, 'Residential cleaning for homes across Riyadh, Saudi Arabia.', 'تنظيف المنازل في أنحاء الرياض، المملكة العربية السعودية.')}</p></div>
      <div><h2>{tr(lang, 'Explore', 'تصفّح')}</h2>{nav.slice(1).map(([id, en, ar]) => <Link key={id} href={base + '#' + id}>{tr(lang, en, ar)}</Link>)}<Link href={base + '/blog'}>{tr(lang, 'Home care journal', 'دليل العناية بالمنزل')}</Link></div>
      <div><h2>{tr(lang, 'Services', 'الخدمات')}</h2>{services.map(s => <Link key={s.id} href={base + '/services/' + s.id}>{local(lang, s.title)}</Link>)}</div>
      <div><h2>{tr(lang, 'Contact Sarah', 'تواصل مع سارة')}</h2>
        <a href={'tel:' + phone}><bdi>{phoneDisplay}</bdi></a>
        <a href={'mailto:' + email}><bdi>{email}</bdi></a>
        <a href={whatsApp()}> {tr(lang, 'Chat on WhatsApp', 'تواصل عبر واتساب')}</a>
      </div>
    </div>
    <div className="wrap footer-legal">
      <p>© {local(lang, brand)}</p>
      <div><Link href={base + '/privacy'}>{tr(lang, 'Privacy policy', 'سياسة الخصوصية')}</Link><Link href={base + '/terms'}>{tr(lang, 'Terms', 'الشروط')}</Link></div>
    </div>
  </footer>;
}

export function ContactActions({ lang }: { lang: Language }) {
  return <>
    <a className="floating-chat" href={whatsApp()} aria-label={tr(lang, 'Chat with Sarah on WhatsApp', 'تواصل مع سارة عبر واتساب')}><MessageCircle size={26}/></a>
    <nav className="mobile-actions" aria-label={tr(lang, 'Contact options', 'خيارات التواصل')}>
      <a href={'tel:' + phone}><Phone size={17}/>{tr(lang, 'Call Sarah', 'اتصل بسارة')}</a>
      <a href={whatsApp()}><MessageCircle size={18}/>{tr(lang, 'WhatsApp', 'واتساب')}</a>
    </nav>
  </>;
}
