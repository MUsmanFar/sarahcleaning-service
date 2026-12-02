'use client';
import { CalendarDays, Check, ChevronDown, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { districts, frequencies, local, properties, services, times, tr, whatsApp, type Language, type Service } from '@/lib/content';

const initial = { service: '', property: '', quantity: '', frequency: '0', date: '', time: '', district: '', name: '', phone: '', notes: '' };
type Details = typeof initial;
type FieldError = { field: keyof Details; message: string };

function riyadhToday() {
  const date = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Riyadh', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  return ['year', 'month', 'day'].map(part => date.find(item => item.type === part)?.value).join('-');
}

function normaliseDigits(value: string) {
  return value.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16));
}

function Options({ values, lang }: { values: readonly (readonly [string, string])[]; lang: Language }) {
  return values.map((value, i) => <option key={value[0]} value={i}>{local(lang, value)}</option>);
}

export function QuoteBuilder({ lang }: { lang: Language }) {
  const [data, setData] = useState<Details>(initial);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<FieldError>();
  const [today, setToday] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const t = (en: string, ar: string) => tr(lang, en, ar);
  const service = services.find(s => s.id === data.service);
  const names = [t('Service', 'الخدمة'), t('Details', 'التفاصيل'), t('Schedule', 'الموعد'), t('Contact', 'التواصل'), t('Review', 'المراجعة')];
  const number = new Intl.NumberFormat(lang);
  const pickService = (old: Details, next: Service): Details => {
    const prior = services.find(item => item.id === old.service);
    return { ...old, service: next.id, quantity: prior?.kind === next.kind ? old.quantity : '' };
  };

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const prefill = services.find(s => s.id === query.get('service'));
    const refresh = window.setTimeout(() => {
      setToday(riyadhToday());
      if (prefill) setData(old => ({ ...old, service: prefill.id }));
    }, 0);
    function selectFromLink(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest<HTMLElement>('[data-quote-service], [data-quote-frequency]');
      if (!link) return;
      const choice = services.find(s => s.id === link.dataset.quoteService);
      const frequency = link.dataset.quoteFrequency;
      setData(old => choice ? pickService(old, choice) : { ...old, frequency: frequency ?? old.frequency });
      focusNext.current = false;
      setStep(0);
      setError(undefined);
    }
    document.addEventListener('click', selectFromLink);
    return () => { window.clearTimeout(refresh); document.removeEventListener('click', selectFromLink); };
  }, []);

  useEffect(() => {
    if (focusNext.current) {
      heading.current?.focus({ preventScroll: true });
      if (heading.current && heading.current.getBoundingClientRect().top < 110) heading.current.scrollIntoView({ block: 'center' });
      focusNext.current = false;
    }
  }, [step]);

  function change<K extends keyof Details>(name: K, value: Details[K]) {
    setError(undefined);
    setData(old => ({ ...old, [name]: value }));
  }

  const fields = {
    service: t('Service', 'الخدمة'), property: t('Property type', 'نوع السكن'),
    quantity: service?.kind === 'sofa' ? t('Number of sofas', 'عدد قطع الكنب') : service?.kind === 'carpet' ? t('Number of carpets', 'عدد قطع السجاد') : t('Number of rooms', 'عدد الغرف'),
    frequency: t('Cleaning arrangement', 'ترتيب التنظيف'), date: t('Preferred date', 'التاريخ المفضل'),
    time: t('Preferred time', 'الوقت المفضل'), district: t('Riyadh district', 'الحي في الرياض'),
    name: t('Your name', 'اسمك'), phone: t('Phone number', 'رقم الهاتف'), notes: t('Additional requirements', 'متطلبات إضافية'),
  };

  const selected = (options: readonly (readonly [string, string])[], value: string) => (value !== '' && options[Number(value)]) ? local(lang, options[Number(value)]) : '';
  const summary = [
    [fields.service, service ? local(lang, service.title) : ''],
    ...(service?.kind === 'home' ? [[fields.property, selected(properties, data.property)]] : []),
    [fields.quantity, data.quantity], [fields.frequency, selected(frequencies, data.frequency)],
    [fields.date, data.date ? new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-gregory' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(data.date + 'T12:00:00Z')) : ''],
    [fields.time, selected(times, data.time)], [fields.district, data.district.trim()], [fields.name, data.name.trim()],
    [fields.phone, normaliseDigits(data.phone.trim())], [fields.notes, data.notes.trim()],
  ].filter(([, value]) => value);

  const message = [t('Hello Sarah, I’d like a cleaning quote for my home in Riyadh.', 'مرحباً سارة، أود طلب عرض سعر لتنظيف منزلي في الرياض.'), '', ...summary.map(([label, value]) => label + ': ' + value)].join('\n');

  function go(next: number) {
    setError(undefined);
    focusNext.current = true;
    setStep(next);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const report = (field: keyof Details, en: string, ar: string) => {
      setError({ field, message: t(en, ar) });
      form.querySelector<HTMLElement>('[name="' + field + '"]')?.focus();
    };
    if (step === 0 && !service) return report('service', 'Please choose a service.', 'يرجى اختيار خدمة.');
    if (step === 1) {
      if (service?.kind === 'home' && !data.property) return report('property', 'Choose your property type.', 'اختر نوع السكن.');
      const quantity = Number(data.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) return report('quantity', 'Enter a whole number from 1 to 999.', 'أدخل عدداً صحيحاً من ١ إلى ٩٩٩.');
    }
    if (step === 2) {
      if (!data.date || data.date < riyadhToday()) return report('date', 'Choose today or a future date.', 'اختر تاريخ اليوم أو تاريخاً لاحقاً.');
      if (!data.time) return report('time', 'Choose a time window.', 'اختر فترة زمنية.');
    }
    if (step === 3) {
      if (!data.district.trim()) return report('district', 'Enter your Riyadh district.', 'أدخل اسم حيّك في الرياض.');
      if (!data.name.trim()) return report('name', 'Enter your name.', 'أدخل اسمك.');
      const phone = normaliseDigits(data.phone.trim());
      if (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) {
        return report('phone', 'Enter a valid phone number with 7 to 15 digits.', 'أدخل رقم هاتف صحيحاً يحتوي على ٧ إلى ١٥ رقماً.');
      }
    }
    if (step < 4) go(step + 1);
  }

  const invalid = (field: keyof Details) => error?.field === field ? { 'aria-invalid': true as const, 'aria-describedby': 'quote-error' } : {};

  return <form className="quote-form" onSubmit={submit} noValidate>
    <ol className="quote-steps" aria-label={t('Enquiry progress', 'مراحل الاستفسار')}>
      {names.map((name, i) => <li className={i === step ? 'current' : i < step ? 'done' : ''} key={name} aria-current={i === step ? 'step' : undefined}>
        <span>{i < step ? <Check size={15}/> : number.format(i + 1)}</span><small>{name}</small>
      </li>)}
    </ol>
    <div className="quote-stage" key={step}>
      <h3 ref={heading} tabIndex={-1}>{[
        t('Which service do you need?', 'ما الخدمة التي تحتاجها؟'), t('Tell us about the space', 'أخبرنا عن المساحة'),
        t('When would you prefer?', 'ما الموعد الذي تفضّله؟'), t('How can Sarah reach you?', 'كيف تتواصل معك سارة؟'),
        t('Review your enquiry', 'راجع استفسارك'),
      ][step]}</h3>
      {step === 0 && <fieldset className="service-choices" aria-label={fields.service} {...invalid('service')}>
        {services.map(s => <label className="service-choice" key={s.id}>
          <input name="service" type="radio" value={s.id} checked={s.id === data.service} required onChange={() => { setError(undefined); setData(old => pickService(old, s)); }}/>{local(lang, s.title)}
        </label>)}
      </fieldset>}
      {step === 1 && <div className="form-grid">
        {service?.kind === 'home' && <div className="form-field"><label htmlFor="quote-property">{fields.property}</label><span className="select-wrap"><select id="quote-property" name="property" required value={data.property} onChange={e => change('property', e.target.value)} {...invalid('property')}><option value="">{t('Choose a property type', 'اختر نوع السكن')}</option><Options lang={lang} values={properties}/></select><ChevronDown size={16}/></span></div>}
        <label>{fields.quantity}<input name="quantity" type="number" min="1" max="999" inputMode="numeric" required value={data.quantity} onChange={e => change('quantity', e.target.value)} {...invalid('quantity')}/></label>
        <div className="form-field"><label htmlFor="quote-frequency">{fields.frequency}</label><span className="select-wrap"><select id="quote-frequency" value={data.frequency} onChange={e => change('frequency', e.target.value)}><Options lang={lang} values={frequencies}/></select><ChevronDown size={16}/></span></div>
      </div>}
      {step === 2 && <div className="form-grid">
        <label>{fields.date}<input name="date" type="date" min={today || undefined} required value={data.date} onChange={e => change('date', e.target.value)} {...invalid('date')}/></label>
        <div className="form-field"><label htmlFor="quote-time">{fields.time}</label><span className="select-wrap"><select id="quote-time" name="time" required value={data.time} onChange={e => change('time', e.target.value)} {...invalid('time')}><option value="">{t('Choose a time window', 'اختر فترة زمنية')}</option><Options lang={lang} values={times}/></select><ChevronDown size={16}/></span></div>
        <p className="field-note wide"><CalendarDays size={16}/>{t('Times refer to Riyadh local time.', 'المواعيد بتوقيت الرياض المحلي.')}</p>
      </div>}
      {step === 3 && <div className="form-grid">
        <label>{fields.district}<input name="district" required autoComplete="address-level3" maxLength={80} list="riyadh-districts" value={data.district} onChange={e => change('district', e.target.value)} {...invalid('district')}/>
          <datalist id="riyadh-districts">{districts.map(d => <option key={d[0]} value={local(lang, d)}/>)}</datalist>
        </label>
        <label>{fields.name}<input name="name" required autoComplete="name" maxLength={80} value={data.name} onChange={e => change('name', e.target.value)} {...invalid('name')}/></label>
        <label>{fields.phone}<input name="phone" required type="tel" dir="ltr" autoComplete="tel" maxLength={30} value={data.phone} onChange={e => change('phone', e.target.value)} {...invalid('phone')}/></label>
        <label className="wide">{fields.notes} <small>{t('(optional)', '(اختياري)')}</small><textarea value={data.notes} maxLength={500} rows={3} onChange={e => change('notes', e.target.value)}/></label>
      </div>}
      {step === 4 && <dl className="quote-summary">{summary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd><bdi>{value}</bdi></dd></div>)}</dl>}
      {error && <p id="quote-error" role="alert" className="form-error">{error.message}</p>}
    </div>
    <div className="quote-controls">
      {step > 0 && <button className="button button-outline" type="button" onClick={() => go(step - 1)}>{t('Back', 'السابق')}</button>}
      {step < 4 ? <button className="button quote-next" type="submit">{t('Continue', 'متابعة')}</button> : <a className="button quote-next" href={whatsApp(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{t('Continue to WhatsApp', 'متابعة إلى واتساب')}</a>}
    </div>
    <p className="quote-note">{t('Sarah will confirm availability and pricing. Review and send the message in WhatsApp.', 'تؤكّد سارة التوفر والتكلفة. راجع الرسالة وأرسلها عبر واتساب.')}</p>
  </form>;
}
