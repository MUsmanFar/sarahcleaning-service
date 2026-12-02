'use client';
import { MoveHorizontal } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { tr, type Language } from '@/lib/content';
import { Photo } from './ui';

export function Comparison({ lang, scene }: { lang: Language; scene: 'sofa' | 'kitchen' }) {
  const [amount, setAmount] = useState(50);
  const sofa = scene === 'sofa';
  const t = (en: string, ar: string) => tr(lang, en, ar);
  const title = sofa ? t('Sofa refresh', 'تجديد مظهر الكنب') : t('Kitchen surface care', 'العناية بأسطح المطبخ');
  return <figure className="compare" data-reveal>
    <div className="compare-image" style={{ '--position': amount + '%' } as CSSProperties}>
      <Photo src={'/images/comparison/' + scene + '-after.webp'} alt={sofa ? t('Illustrative sofa after cleaning', 'صورة توضيحية للكنب بعد التنظيف') : t('Illustrative kitchen counter after cleaning', 'صورة توضيحية لسطح المطبخ بعد التنظيف')}/>
      <Photo src={'/images/comparison/' + scene + '-before.webp'} className="compare-before" alt={sofa ? t('Illustrative sofa before cleaning', 'صورة توضيحية للكنب قبل التنظيف') : t('Illustrative kitchen counter before cleaning', 'صورة توضيحية لسطح المطبخ قبل التنظيف')}/>
      <span className="compare-tag before">{t('Before', 'قبل')}</span><span className="compare-tag after">{t('After', 'بعد')}</span>
      <div className="compare-handle" aria-hidden="true"><span><MoveHorizontal size={22}/></span></div>
      <input type="range" min="0" max="100" value={amount} aria-label={t('Compare', 'قارن') + ' · ' + title} aria-valuetext={new Intl.NumberFormat(lang, { style: 'percent' }).format(amount / 100) + ' ' + t('before image visible', 'من صورة ما قبل التنظيف ظاهرة')} onChange={e => setAmount(Number(e.target.value))}/>
    </div>
    <figcaption><strong>{title}</strong><span>{t('Illustrative example', 'مثال توضيحي')}</span></figcaption>
  </figure>;
}
