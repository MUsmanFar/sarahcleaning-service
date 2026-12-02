import { Check, Plus } from 'lucide-react';
import { local, tr, type Language, type Service } from '@/lib/content';

export { Photo } from './photo';

export function SectionTitle({ label, title, children, id }: { label: string; title: string; children?: React.ReactNode; id?: string }) {
  return <div className="section-title" data-reveal><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2>{children && <p className="section-lead">{children}</p>}</div>;
}

export function Disclosure({ title, children }: { title: string; children: React.ReactNode }) {
  return <details className="disclosure">
    <summary>{title}<Plus size={18} aria-hidden="true"/></summary>
    <div className="disclosure-clip"><div className="disclosure-body">{children}</div></div>
  </details>;
}

export function ServiceScope({ lang, service }: { lang: Language; service: Service }) {
  return <>
    <p className="scope-label">{tr(lang, 'Suggested checklist. Confirm the scope with Sarah.', 'قائمة مقترحة. أكّد نطاق العمل مع سارة.')}</p>
    <ul className="scope-list">{service.checklist.map(item => <li key={item[0]}><Check size={16}/>{local(lang, item)}</li>)}</ul>
    <p><strong>{tr(lang, 'Ideal for', 'يناسب')}</strong> {local(lang, service.ideal)}</p>
  </>;
}

export function Testimonials({ lang, entries }: { lang: Language; entries: readonly { name: string; quote: string }[] }) {
  if (!entries.length) return null;
  return <section className="wrap section"><SectionTitle label={tr(lang, 'Testimonials', 'آراء العملاء')} title={tr(lang, 'What customers say', 'ماذا يقول العملاء')}/>
    <div className="testimonial-list">{entries.map(entry => <figure key={entry.name + entry.quote}><blockquote>{entry.quote}</blockquote><figcaption>{entry.name}</figcaption></figure>)}</div>
  </section>;
}
