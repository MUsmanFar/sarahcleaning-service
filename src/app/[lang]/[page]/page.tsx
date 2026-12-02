import { notFound } from 'next/navigation';
import { email, local } from '@/lib/content';
import { requireLanguage } from '@/lib/route';
import { pageMetadata } from '@/lib/seo';

const policies = {
  privacy: {
    title: ['Privacy policy', 'سياسة الخصوصية'],
    intro: ['How the website handles language preferences and cleaning enquiries.', 'كيف يتعامل الموقع مع تفضيلات اللغة واستفسارات التنظيف.'],
    sections: [
      [['Information in the quote builder', 'المعلومات في نموذج طلب السعر'], ['Your entries stay in the page while you build your enquiry. Continuing to WhatsApp puts those details into a message for you to review. The website has no database for enquiries.', 'تبقى مدخلاتك في الصفحة أثناء إعداد الاستفسار. عند المتابعة إلى واتساب، تُدرج هذه التفاصيل في رسالة يمكنك مراجعتها. لا توجد قاعدة بيانات للاستفسارات في الموقع.']],
      [['Contacting Sarah', 'التواصل مع سارة'], ['When you send an enquiry through WhatsApp, email or by phone, Sarah receives the information you choose to share and can use it to respond to your request. WhatsApp and email services apply their own privacy policies.', 'عندما ترسل استفساراً عبر واتساب أو البريد الإلكتروني أو الهاتف، تتلقى سارة المعلومات التي تختار مشاركتها ويمكنها استخدامها للرد على طلبك. تطبّق خدمات واتساب والبريد الإلكتروني سياسات الخصوصية الخاصة بها.']],
      [['Language preference', 'تفضيل اللغة'], ['Changing language sets a first-party cookie so the homepage can open in your chosen language on the same browser.', 'عند تغيير اللغة، يحفظ الموقع ملف تعريف ارتباط خاصاً به لتفتح الصفحة الرئيسية بلغتك المختارة في المتصفح نفسه.']],
    ],
  },
  terms: {
    title: ['Terms of use', 'شروط الاستخدام'],
    intro: ['How cleaning enquiries, service descriptions and website images are presented.', 'طريقة عرض استفسارات التنظيف وأوصاف الخدمات والصور على الموقع.'],
    sections: [
      [['Enquiries and arrangements', 'الاستفسارات وترتيبات الخدمة'], ['The quote builder prepares a WhatsApp enquiry. A visit is arranged once you and Sarah agree on availability, location, scope and price. Discuss any access instructions, changes or cancellations with Sarah directly.', 'يُعد نموذج طلب السعر استفساراً عبر واتساب. تُرتّب الزيارة بعد اتفاقك مع سارة على التوفر والموقع ونطاق العمل والسعر. ناقش تعليمات الدخول أو التغييرات أو الإلغاء مع سارة مباشرةً.']],
      [['Service descriptions', 'أوصاف الخدمات'], ['Checklists and cleaning frequencies are examples for discussion. Ask Sarah to confirm the tasks, equipment and materials for your visit.', 'قوائم المهام ووتيرة التنظيف أمثلة للنقاش. اطلب من سارة تأكيد المهام والأدوات والمواد لزيارتك.']],
      [['Illustrative imagery and articles', 'الصور التوضيحية والمقالات'], ['Images illustrate home care. The journal provides general upkeep ideas. Follow care instructions for your specific surfaces and furnishings.', 'توضّح الصور أفكاراً للعناية بالمنزل. تقدّم المقالات أفكاراً عامة للصيانة والتنظيف. اتبع تعليمات العناية الخاصة بأسطحك ومفروشاتك.']],
    ],
  },
} as const;

type Props = { params: Promise<{ lang: string; page: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(policies).map(page => ({ page })); }

function requirePolicy(page: string) {
  if (!Object.hasOwn(policies, page)) notFound();
  return policies[page as keyof typeof policies];
}

export async function generateMetadata({ params }: Props) {
  const { lang: locale, page } = await params;
  const lang = requireLanguage(locale);
  const policy = requirePolicy(page);
  return pageMetadata(lang, '/' + page, local(lang, policy.title), local(lang, policy.intro));
}

export default async function Policy({ params }: Props) {
  const { lang: locale, page } = await params;
  const lang = requireLanguage(locale);
  const policy = requirePolicy(page);
  return <main id="main" tabIndex={-1} className="wrap section interior">
    <article className="interior-prose"><h1>{local(lang, policy.title)}</h1><p className="section-lead">{local(lang, policy.intro)}</p>
      {policy.sections.map(([title, description]) => <section key={title[0]}><h2>{local(lang, title)}</h2><p>{local(lang, description)}</p></section>)}
      <a className="text-link" href={'mailto:' + email}><bdi>{email}</bdi></a>
    </article>
  </main>;
}
