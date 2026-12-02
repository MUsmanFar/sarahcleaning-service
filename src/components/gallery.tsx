'use client';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { local, rooms, services, tr, type Language } from '@/lib/content';
import { Photo } from './ui';

const categories = [['All', 'الكل'], ['Living Rooms', 'غرف المعيشة'], ['Kitchens', 'المطابخ'], ['Bedrooms', 'غرف النوم'], ['Sofas', 'الكنب'], ['Carpets', 'السجاد']] as const;
const entries = [
  { cat: 1, ...rooms[0] }, { cat: 2, ...rooms[1] }, { cat: 4, ...services[2] },
  { cat: 3, ...rooms[2] }, { cat: 5, image: '/images/gallery/rug.webp', title: ['A sunlit rug', 'سجادة تحت ضوء الشمس'], alt: ['Sunlight across a textured area rug', 'ضوء الشمس على سجادة منسوجة'] },
] as const;

export function Gallery({ lang }: { lang: Language }) {
  const [filter, setFilter] = useState(0);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const openingTile = useRef<HTMLButtonElement>(null);
  const filtered = filter ? entries.filter(entry => entry.cat === filter) : entries;
  const current = filtered[index] ?? filtered[0];
  const t = (en: string, ar: string) => tr(lang, en, ar);
  function move(delta: number) { setIndex(i => (i + delta + filtered.length) % filtered.length); }

  return <>
    <div className="gallery-filters" role="group" aria-label={t('Filter gallery', 'تصفية المعرض')}>
      {categories.map((category, i) => <button type="button" key={category[0]} aria-pressed={filter === i} onClick={() => { setFilter(i); setIndex(0); }}>{local(lang, category)}</button>)}
    </div>
    <div className="gallery-grid" key={filter}>
      {filtered.map((entry, i) => <button key={entry.image} type="button" className="gallery-tile" aria-haspopup="dialog" onClick={e => {
        openingTile.current = e.currentTarget;
        setIndex(i);
        dialog.current?.showModal();
      }} aria-label={t('View', 'عرض') + ' ' + local(lang, entry.title)}>
        <Photo src={entry.image} alt={local(lang, entry.alt)} sizes="(max-width:700px) 50vw, 420px"/>
        <span className="gallery-tile-icon"><Maximize2 size={17}/></span><span className="gallery-tile-title">{local(lang, entry.title)}</span>
      </button>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-label={t('Gallery image viewer', 'عارض صور المعرض')} onClose={() => openingTile.current?.focus()} onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close();
    }} onKeyDown={e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(e.key === (lang === 'ar' ? 'ArrowLeft' : 'ArrowRight') ? 1 : -1); }
    }}>
      <div className="lightbox-body">
        <button className="icon-button lightbox-close" type="button" aria-label={t('Close viewer', 'أغلق عارض الصور')} onClick={() => dialog.current?.close()}><X/></button>
        <Photo src={current.image} alt={local(lang, current.alt)} sizes="(max-width:900px) 92vw, 900px"/>
        <div className="lightbox-controls">
          <button className="icon-button lightbox-prev" type="button" aria-label={t('Previous image', 'الصورة السابقة')} onClick={() => move(-1)} disabled={filtered.length < 2}><ChevronLeft/></button>
          <p aria-live="polite">{local(lang, current.title)} · {t('Illustrative image', 'صورة توضيحية')}</p>
          <button className="icon-button lightbox-next" type="button" aria-label={t('Next image', 'الصورة التالية')} onClick={() => move(1)} disabled={filtered.length < 2}><ChevronRight/></button>
        </div>
      </div>
    </dialog>
  </>;
}
