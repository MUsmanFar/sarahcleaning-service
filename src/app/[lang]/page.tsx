import Link from 'next/link';
import { CalendarCheck, CalendarDays, Check, ChevronDown, ClipboardList, Clock3, House, ListChecks, MapPin, MessageCircle, Phone, ScanLine, Sparkles, SprayCan, Wallet } from 'lucide-react';
import { Comparison } from '@/components/comparison';
import { Experience } from '@/components/experience';
import { Gallery } from '@/components/gallery';
import { QuoteBuilder } from '@/components/quote-builder';
import { Disclosure, Photo, SectionTitle, ServiceScope, Testimonials } from '@/components/ui';
import { articles } from '@/lib/articles';
import { brand, brandLogo, districts, email, faqs, frequencies, local, phone, rooms, serviceMessage, services, tr, whatsApp } from '@/lib/content';
import { requireLanguage } from '@/lib/route';
import { origin, pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = requireLanguage((await params).lang);
  return pageMetadata(lang, '', tr(lang, 'Home Cleaning Services in Riyadh | Sarah’s Cleaning Services', 'تنظيف منازل في الرياض | سارة لخدمات التنظيف'),
    tr(lang, 'Request a personalised quote for deep cleaning, regular home cleaning, sofa cleaning or carpet cleaning in Riyadh. Enquire directly with Sarah.', 'اطلب عرض سعر مخصصاً للتنظيف العميق أو الدوري أو تنظيف الكنب والسجاد في الرياض. تواصل مباشرةً مع سارة.'));
}

export default async function Home({ params }: Props) {
  const lang = requireLanguage((await params).lang);
  const t = (en: string, ar: string) => tr(lang, en, ar);
  const base = '/' + lang;
  const number = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2 });
  const highlights = [
    [MapPin, 'Across Riyadh', 'في أنحاء الرياض', 'Enquire for your district', 'استفسر عن التوفر في حيّك'],
    [CalendarDays, 'Flexible Enquiries', 'خيارات مرنة', 'Share your preferred time', 'اذكر الوقت الذي يناسبك'],
    [Sparkles, 'Detailed Cleaning', 'عناية بالتفاصيل', 'Prioritise the areas you use', 'حدّد أولويات منزلك'],
    [MessageCircle, 'Easy Booking', 'تنسيق سهل', 'Speak to Sarah directly', 'تواصل مع سارة مباشرةً'],
  ] as const;
  const benefits = [
    [House, 'Personalised cleaning', 'تنظيف حسب احتياجك', 'Tell Sarah which rooms, surfaces or furnishings need special attention.', 'أخبر سارة بالغرف أو الأسطح أو المفروشات التي تحتاج إلى عناية خاصة.'],
    [ScanLine, 'Attention to detail', 'اهتمام بالتفاصيل', 'Share the small areas you want included, such as floor edges or fittings.', 'حدّد الأماكن الصغيرة التي تود العناية بها، مثل حواف الأرضيات أو التركيبات.'],
    [Clock3, 'Convenient scheduling', 'تنسيق المواعيد', 'Request a time window that works with your routine.', 'اطلب فترة زمنية تناسب روتينك.'],
    [MessageCircle, 'Direct communication', 'تواصل مباشر', 'Discuss the details with Sarah by phone or WhatsApp.', 'ناقش التفاصيل مع سارة بالهاتف أو واتساب.'],
    [Wallet, 'Personalised quotes', 'عروض أسعار مخصّصة', 'Get a quote based on the service and the details you share.', 'احصل على عرض سعر بناءً على الخدمة والتفاصيل التي تشاركها.'],
    [MapPin, 'Focused on Riyadh', 'خدمة في الرياض', 'Include your district when you enquire so Sarah can check availability.', 'اذكر حيّك عند الاستفسار لتتحقق سارة من التوفر.'],
  ] as const;
  const process = [
    [ListChecks, 'Choose your service', 'اختر خدمتك', 'Tell us what you’d like cleaned.', 'أخبرنا بما تود تنظيفه.'],
    [ClipboardList, 'Share your requirements', 'شارك متطلباتك', 'Include the size, district and preferred time.', 'اذكر المساحة والحي والموعد المفضل.'],
    [CalendarCheck, 'Confirm availability and quote', 'أكّد التوفر والسعر', 'Agree on the scope, timing and price with Sarah.', 'اتفق مع سارة على نطاق العمل والموعد والسعر.'],
    [SprayCan, 'Receive your cleaning service', 'احصل على خدمة التنظيف', 'Prepare any access or instructions you agreed to share.', 'جهّز ترتيبات الدخول أو أي تعليمات اتفقت على مشاركتها.'],
  ] as const;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'LocalBusiness', '@id': origin + '/#business', name: brand[0], alternateName: brand[1], url: origin + base, logo: origin + brandLogo,
        telephone: phone, email, areaServed: { '@type': 'City', name: 'Riyadh', containedInPlace: { '@type': 'Country', name: 'Saudi Arabia' } }, contactPoint: { '@type': 'ContactPoint', telephone: phone, url: whatsApp() } },
      ...services.map(service => ({ '@type': 'Service', name: local(lang, service.title), provider: { '@id': origin + '/#business' }, areaServed: { '@type': 'City', name: 'Riyadh' }, url: origin + base + '/services/' + service.id })),
    ],
  };
  return <main id="main" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <section className="hero wrap" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow" data-hero-line><span className="eyebrow-rule"/>{t('RESIDENTIAL CLEANING · RIYADH', 'تنظيف المنازل · الرياض')}</p>
        <h1 id="hero-heading"><span data-hero-line>{t('A Cleaner Home.', 'منزل أنظف.')}</span><em data-hero-line>{t('A Happier You.', 'وراحة أكبر.')}</em></h1>
        <p className="hero-intro" data-hero-line>{t('From everyday cleaning to a complete deep clean, give your home the care and attention it deserves.', 'من التنظيف اليومي إلى التنظيف العميق الشامل، امنح منزلك العناية والاهتمام اللذين يستحقهما.')}</p>
        <div className="actions hero-actions" data-hero-line>
          <a className="button" href="#quote"><CalendarDays size={18}/>{t('Book Your Cleaning', 'احجز خدمة التنظيف')}</a>
          <a className="button button-outline" href="#services">{t('Explore Services', 'استكشف الخدمات')}</a>
        </div>
        <ul className="hero-labels" data-hero-line>
          <li>{t('Deep cleaning', 'التنظيف العميق')}</li><li>{t('Regular cleaning', 'التنظيف الدوري')}</li><li>{t('Upholstery care', 'العناية بالمفروشات')}</li>
        </ul>
      </div>
      <div className="hero-media">
        <Photo className="hero-photo" src="/images/hero/home.webp" alt={t('A cleaner wiping a stone coffee table in a sunlit Riyadh-inspired home', 'عاملة تنظيف تمسح طاولة حجرية داخل منزل مشمس مستوحى من الرياض')} sizes="(max-width: 850px) 94vw, 56vw" preload/>
        <span className="hero-credit">{t('Illustrative photography', 'صورة توضيحية')}</span>
        <div className="hero-stamp" aria-hidden="true"><Sparkles size={28} strokeWidth={1.25}/></div>
      </div>
      <a className="scroll-cue" href="#about"><ChevronDown size={15}/>{t('Discover more', 'اكتشف المزيد')}</a>
    </section>

    <div className="highlights-band"><div className="wrap highlights">
      {highlights.map(([Icon, en, ar, text, arabic]) => <div className="highlight" key={en} data-reveal><Icon size={24} strokeWidth={1.6}/><div><strong>{t(en, ar)}</strong><small>{t(text, arabic)}</small></div></div>)}
    </div></div>

    <section id="about" className="wrap section split about">
      <figure className="about-media" data-reveal data-photo-reveal>
        <Photo className="about-photo" src="/images/story/about.webp" alt={t('Hands opening linen curtains in a warm home', 'يدان تفتحان ستائر كتانية في منزل دافئ الألوان')}/>
        <figcaption>{t('Illustrative photography', 'صورة توضيحية')}</figcaption>
      </figure>
      <div className="split-copy">
        <SectionTitle label={t('THE CARE WE BRING', 'عناية بمنزلك')} title={t('More Than Cleaning. It’s Care for Your Home.', 'أكثر من مجرد تنظيف. إنها عناية بمنزلك.')}/>
        <p>{t('Sarah’s Cleaning Services offers residential cleaning in Riyadh. Enquire about regular or deep cleaning for your home, or ask about care for your sofas and carpets.', 'تقدّم سارة خدمات تنظيف المنازل في الرياض. يمكنك الاستفسار عن التنظيف الدوري أو العميق لمنزلك، أو طلب تنظيف الكنب والسجاد.')}</p>
        <p>{t('Tell Sarah what you need cleaned and where you live in Riyadh. You can discuss priorities and request a quote for your home.', 'أخبر سارة بما تريد تنظيفه وبالحي الذي تسكنه في الرياض. يمكنك مناقشة أولوياتك وطلب عرض سعر لمنزلك.')}</p>
        <a className="text-link" href="#services">{t('Explore our services', 'تعرّف على خدماتنا')}</a>
      </div>
    </section>

    <section id="services" className="services-section section">
      <div className="wrap">
        <SectionTitle label={t('CLEANING SERVICES', 'خدمات التنظيف')} title={t('Care for the spaces you live in.', 'عناية بالمساحات التي تعيش فيها.')}>{t('Choose a service to see what you can request for your home.', 'اختر خدمة لمعرفة ما يمكنك طلبه لمنزلك.')}</SectionTitle>
        <div className="service-grid">
          {services.map(service => <article className="service-card" key={service.id} data-reveal>
            <Photo src={service.image} alt={local(lang, service.alt)} sizes="(max-width: 650px) 95vw, (max-width: 1050px) 46vw, 290px"/>
            <div className="service-body">
              <h3><Link href={base + '/services/' + service.id}>{local(lang, service.title)}</Link></h3>
              <p>{local(lang, service.intro)}</p>
              <Disclosure title={t('Service details', 'تفاصيل الخدمة')}><ServiceScope service={service} lang={lang}/></Disclosure>
              <div className="service-actions">
                <a className="button button-outline" href="#quote" data-quote-service={service.id}>{t('Request Quote', 'اطلب عرض سعر')}</a>
                <a className="icon-button service-chat" href={serviceMessage(lang, service)} aria-label={t('Ask about', 'استفسر عن') + ' ' + local(lang, service.title)}><MessageCircle size={19}/></a>
              </div>
            </div>
          </article>)}
        </div>
        <p className="image-note">{t('Service photography is illustrative.', 'صور الخدمات توضيحية.')}</p>
      </div>
    </section>

    <section className="room-section section" aria-labelledby="room-heading">
      <div className="wrap">
        <SectionTitle id="room-heading" label={t('ROOM BY ROOM', 'غرفة تلو الأخرى')} title={t('Every room has its priorities.', 'لكل غرفة أولوياتها.')}>{t('Explore what you might ask to include, from living areas to bathrooms.', 'تعرّف على ما يمكنك طلبه، من غرف المعيشة إلى الحمامات.')}</SectionTitle>
        <div className="room-zone">
          <div className="room-progress" aria-hidden="true"><span className="room-counter">{number.format(1)}</span><div><i className="room-progress-fill"/></div><span>{number.format(rooms.length)}</span></div>
          {rooms.map((room, i) => <article className="room-panel" key={room.image}>
            <div className="room-caption"><span>{number.format(i + 1)}</span><h3>{local(lang, room.title)}</h3><p>{local(lang, room.text)}</p></div>
            <div className="room-visual"><Photo src={room.image} alt={local(lang, room.alt)} sizes="(max-width:925px) 90vw, 720px"/></div>
          </article>)}
        </div>
        <p className="image-note">{t('Illustrative interiors.', 'صور الغرف توضيحية.')}</p>
      </div>
    </section>

    <section className="wrap section">
      <SectionTitle label={t('BEFORE & AFTER', 'قبل وبعد')} title={t('See the difference in the details.', 'لاحظ الفرق في التفاصيل.')}>{t('Slide across each image to compare illustrative cleaning examples.', 'حرّك المؤشر على كل صورة لمقارنة أمثلة التنظيف التوضيحية.')}</SectionTitle>
      <div className="comparison-grid"><Comparison lang={lang} scene="sofa"/><Comparison lang={lang} scene="kitchen"/></div>
    </section>

    <section className="benefits-section section">
      <div className="wrap split benefits">
        <SectionTitle label={t('WHY SARAH’S', 'لماذا سارة؟')} title={t('Cleaning shaped around your home.', 'تنظيف يراعي احتياجات منزلك.')}/>
        <div className="benefit-grid">{benefits.map(([Icon, en, ar, text, arabic]) => <article key={en} data-reveal><Icon size={23} strokeWidth={1.5}/><h3>{t(en, ar)}</h3><p>{t(text, arabic)}</p></article>)}</div>
      </div>
    </section>

    <section id="process" className="wrap section">
      <SectionTitle label={t('OUR PROCESS', 'آلية العمل')} title={t('From enquiry to cleaning day.', 'من الاستفسار إلى يوم التنظيف.')}/>
      <div className="process-grid"><div className="process-line" aria-hidden="true"/>
        {process.map(([Icon, en, ar, text, arabic], i) => <article key={en} data-reveal><div className="process-icon"><Icon size={24} strokeWidth={1.5}/></div><h3><span>{number.format(i + 1)}.</span> {t(en, ar)}</h3><p>{t(text, arabic)}</p></article>)}
      </div>
    </section>

    <section id="quote" className="quote-section section">
      <div className="wrap quote-grid">
        <div className="quote-intro">
          <SectionTitle label={t('PERSONALISED QUOTE', 'عرض سعر مخصص')} title={t('Let’s plan your clean.', 'لنخطط لتنظيف منزلك.')}>{t('Share your service, location and preferred time. We’ll prepare a message you can review and send to Sarah on WhatsApp.', 'حدّد الخدمة والموقع والموعد المفضل. سنجهّز رسالة يمكنك مراجعتها وإرسالها إلى سارة عبر واتساب.')}</SectionTitle>
          <ul><li><Check size={18}/>{t('Enquire with your priorities', 'اذكر أولوياتك عند الاستفسار')}</li><li><Check size={18}/>{t('Confirm the quote directly with Sarah', 'أكّد عرض السعر مباشرةً مع سارة')}</li></ul>
        </div>
        <QuoteBuilder lang={lang}/>
      </div>
    </section>

    <section className="wrap section frequency">
      <SectionTitle label={t('CLEANING ARRANGEMENTS', 'ترتيبات التنظيف')} title={t('Find an arrangement that suits your home.', 'اختر ترتيب التنظيف الذي يناسب منزلك.')}>{t('Ask Sarah about hourly, daily, recurring, live-in or live-out cleaning. Share your preferred hours or arrangement so Sarah can confirm availability and pricing.', 'اسأل سارة عن التنظيف بالساعة أو يومياً أو بشكل دوري أو مع إقامة أو بدون إقامة. اذكر الساعات أو الترتيب المفضل لتؤكّد سارة التوفر والتكلفة.')}</SectionTitle>
      <div className="frequency-grid">{frequencies.map((frequency, i) => <a key={frequency[0]} href="#quote" data-quote-frequency={i}><CalendarDays size={21} strokeWidth={1.5}/>{local(lang, frequency)}</a>)}</div>
    </section>

    <section id="coverage" className="coverage-section section">
      <div className="wrap split coverage">
        <div>
          <SectionTitle label={t('SERVICE COVERAGE', 'نطاق الخدمة')} title={t('For homes across Riyadh.', 'لمنازل الرياض.')}>{t('These are examples of districts you can enquire about. Share your district and preferred date to confirm availability.', 'هذه أمثلة لأحياء يمكنك الاستفسار عنها. اذكر حيّك والتاريخ المفضل لتأكيد التوفر.')}</SectionTitle>
          <ul className="districts" aria-label={t('Example Riyadh districts', 'أمثلة لأحياء الرياض')}>{districts.map(d => <li key={d[0]}><MapPin size={13} aria-hidden="true"/>{local(lang, d)}</li>)}</ul>
          <a className="text-link" href="#quote">{t('Check availability for your district', 'استفسر عن التوفر في حيّك')}</a>
        </div>
        <figure className="coverage-media" data-reveal data-photo-reveal>
          <Photo src="/images/coverage/riyadh.webp" alt={t('Illustration of the Riyadh skyline with Kingdom Centre', 'صورة توضيحية لأفق الرياض يظهر فيها برج المملكة')}/>
          <figcaption><MapPin size={18}/><span>{t('Riyadh, Saudi Arabia', 'الرياض، المملكة العربية السعودية')}<small>{t('Illustrative skyline', 'صورة توضيحية لأفق المدينة')}</small></span></figcaption>
        </figure>
      </div>
    </section>

    <section className="wrap section gallery-section">
      <SectionTitle label={t('THE GALLERY', 'معرض الصور')} title={t('A closer look at home care.', 'نظرة أقرب إلى العناية بالمنزل.')}>{t('Illustrative interiors and furnishings.', 'صور توضيحية للغرف والمفروشات.')}</SectionTitle>
      <Gallery lang={lang}/>
    </section>

    <section className="meet-section section">
      <div className="wrap split meet">
        <div>
          <SectionTitle label={t('MEET SARAH', 'تعرّف على سارة')} title={t('Talk to Sarah directly.', 'تواصل مع سارة مباشرةً.')}/>
          <p>{t('Have a question about a visit, a particular room or the type of cleaning your home needs? Sarah is the contact for cleaning enquiries. Tell her what you have in mind and ask about timing and a personalised quote.', 'هل لديك سؤال عن زيارة أو غرفة معيّنة أو نوع التنظيف المناسب لمنزلك؟ سارة هي جهة التواصل للاستفسارات. أخبرها بما تحتاجه واسألها عن الموعد وعرض سعر مخصص.')}</p>
          <a className="button" href={whatsApp()}><MessageCircle size={18}/>{t('Message Sarah', 'راسل سارة')}</a>
        </div>
        <figure data-reveal data-photo-reveal><Photo src="/images/story/meet.webp" alt={t('Folded cleaning cloths and a ceramic soap dish', 'قطع قماش مطوية للتنظيف وطبق صابون خزفي')}/><figcaption className="image-note">{t('Illustrative photography', 'صورة توضيحية')}</figcaption></figure>
      </div>
    </section>
    <Testimonials lang={lang} entries={[]}/>

    <section id="journal" className="wrap section">
      <SectionTitle label={t('THE HOME CARE JOURNAL', 'دليل العناية بالمنزل')} title={t('Practical tips for a cleaner home.', 'نصائح عملية لمنزل أنظف.')}/>
      <div className="journal-grid">{articles.map(article => <article key={article.slug} data-reveal>
        <Link href={base + '/blog/' + article.slug} aria-label={local(lang, article.title)}><Photo src={article.image} alt={local(lang, article.alt)} sizes="(max-width:650px) 94vw, (max-width:950px) 48vw, 300px"/></Link>
        <p className="eyebrow">{local(lang, article.label)}</p>
        <h3><Link href={base + '/blog/' + article.slug}>{local(lang, article.title)}</Link></h3>
      </article>)}</div>
      <p className="image-note">{t('Illustrative photography.', 'الصور توضيحية.')}</p>
    </section>

    <section id="faqs" className="faq-section section">
      <div className="wrap split faqs">
        <div><SectionTitle label={t('COMMON QUESTIONS', 'الأسئلة الشائعة')} title={t('Before you book.', 'قبل أن تحجز.')}/><a className="text-link" href={whatsApp()}>{t('Ask Sarah on WhatsApp', 'اسأل سارة عبر واتساب')}</a></div>
        <div className="faq-list" data-reveal>{faqs.map(([question, answer]) => <Disclosure key={question[0]} title={local(lang, question)}><p>{local(lang, answer)}</p></Disclosure>)}</div>
      </div>
    </section>

    <section id="contact" className="final-cta">
      <div className="wrap final-inner">
        <Sparkles className="final-sparkle" size={92} strokeWidth={0.8} aria-hidden="true"/>
        <SectionTitle label={t('BOOK A CLEAN', 'احجز خدمة التنظيف')} title={t('Your Home Deserves a Fresh Start.', 'منزلك يستحق بداية منعشة.')}>{t('Tell Sarah what you need and request a personal quote.', 'أخبر سارة بما تحتاجه واطلب عرض سعر مخصصاً.')}</SectionTitle>
        <div className="actions"><a className="button button-mint" href={whatsApp()}><MessageCircle size={18}/>{t('Book via WhatsApp', 'احجز عبر واتساب')}</a><a className="button button-light-outline" href={'tel:' + phone}><Phone size={16}/>{t('Call Sarah', 'اتصل بسارة')}</a></div>
      </div>
    </section>
    <Experience/>
  </main>;
}
