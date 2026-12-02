export const languages = ['en', 'ar'] as const;
export type Language = typeof languages[number];
type Bilingual = readonly [string, string];
export const tr = (lang: Language, en: string, ar: string) => lang === 'ar' ? ar : en;
export const local = (lang: Language, text: Bilingual) => tr(lang, ...text);
export const brand = ["Sarah’s Cleaning Services", 'سارة لخدمات التنظيف'] as const;
export const brandLogo = '/branding/sarah-logo.webp';
export const phone = '+966570411897';
export const phoneDisplay = '+966 57 041 1897';
export const email = 'naojohnson724@gmail.com';
export const whatsApp = (message?: string) => 'https://wa.me/966570411897' + (message ? '?text=' + encodeURIComponent(message) : '');

export const nav = [
  ['home', 'Home', 'الرئيسية'], ['about', 'About', 'من نحن'], ['services', 'Services', 'الخدمات'],
  ['process', 'Our Process', 'آلية العمل'], ['coverage', 'Coverage', 'التغطية'],
  ['faqs', 'FAQs', 'الأسئلة الشائعة'], ['contact', 'Contact', 'تواصل معنا'],
] as const;

export const services = [
  {
    id: 'deep-cleaning', kind: 'home', image: '/images/services/deep.webp',
    title: ['Deep Cleaning', 'التنظيف العميق'],
    alt: ['Hand wiping around a kitchen tap', 'يد تمسح حول صنبور المطبخ'],
    intro: ['A thorough clean for rooms that need extra attention, from kitchen surfaces to the corners that are easy to miss.', 'تنظيف شامل للغرف التي تحتاج إلى عناية إضافية، من أسطح المطبخ إلى الزوايا التي يسهل إغفالها.'],
    ideal: ['Seasonal refreshes, preparing for guests, or settling into a new home.', 'تجديد المنزل بين المواسم، والاستعداد لاستقبال الضيوف، أو الانتقال إلى منزل جديد.'],
    checklist: [['Wipe reachable fixtures and skirting boards', 'مسح التركيبات وألواح الحواف التي يسهل الوصول إليها'], ['Focus on kitchen and bathroom buildup', 'الاهتمام بالتراكمات في المطبخ والحمام'], ['Vacuum and mop suitable floors', 'كنس الأرضيات المناسبة ومسحها']],
  },
  {
    id: 'regular-cleaning', kind: 'home', image: '/images/services/regular.webp',
    title: ['Regular Cleaning', 'التنظيف الدوري'],
    alt: ['Vacuum on a wooden floor beside a green chair', 'مكنسة على أرضية خشبية بجوار كرسي أخضر'],
    intro: ['A practical clean for the spaces you use every day, with room to tell us what matters most in your home.', 'تنظيف عملي للمساحات التي تستخدمها يومياً، مع إمكانية تحديد ما تود إعطاءه الأولوية في منزلك.'],
    ideal: ['Routine upkeep between deeper cleans, or a one-time refresh.', 'العناية المعتادة بين جلسات التنظيف العميق أو إنعاش المنزل لمرة واحدة.'],
    checklist: [['Dust accessible surfaces', 'إزالة الغبار عن الأسطح المكشوفة'], ['Clean frequently used kitchen and bathroom surfaces', 'تنظيف أسطح المطبخ والحمام كثيرة الاستخدام'], ['Vacuum and mop suitable floors', 'كنس الأرضيات المناسبة ومسحها']],
  },
  {
    id: 'sofa-cleaning', kind: 'sofa', image: '/images/services/sofa.webp',
    title: ['Sofa Cleaning', 'تنظيف الكنب'],
    alt: ['Upholstery cleaning tool on a cream sofa', 'أداة تنظيف المفروشات على كنبة كريمية'],
    intro: ['Give your sofa some attention. Share the upholstery material and any marks or areas of concern when you enquire.', 'امنح كنبك العناية التي يحتاجها. عند الاستفسار، اذكر نوع القماش وأي بقع أو مناطق تحتاج إلى اهتمام.'],
    ideal: ['Frequently used seating and upholstery with visible dust or marks.', 'المقاعد كثيرة الاستخدام والمفروشات التي يظهر عليها غبار أو بقع.'],
    checklist: [['Check the fabric and care label', 'مراجعة نوع القماش وتعليمات العناية'], ['Discuss marks and high-use areas', 'مناقشة البقع والمناطق كثيرة الاستخدام'], ['Confirm the suitable cleaning method', 'تأكيد طريقة التنظيف المناسبة']],
  },
  {
    id: 'carpet-cleaning', kind: 'carpet', image: '/images/services/carpet.webp',
    title: ['Carpet Cleaning', 'تنظيف السجاد'],
    alt: ['Vacuum head on a textured green and cream carpet', 'رأس مكنسة على سجادة منسوجة باللونين الأخضر والكريمي'],
    intro: ['Care for rugs and carpets in your home. Tell us the size, material and any areas that see more foot traffic.', 'عناية بالسجاد في منزلك. أخبرنا بالمقاس والخامة والمناطق التي يكثر المرور عليها.'],
    ideal: ['Area rugs and carpets in frequently used rooms.', 'السجاد في الغرف كثيرة الاستخدام.'],
    checklist: [['Review the carpet material and size', 'مراجعة خامة السجادة ومقاسها'], ['Identify spots and high-traffic areas', 'تحديد البقع ومناطق المرور المتكرر'], ['Confirm the method and drying expectations', 'تأكيد طريقة التنظيف والوقت المتوقع للجفاف']],
  },
] as const;
export type Service = typeof services[number];
export const serviceMessage = (lang: Language, service: Service) => whatsApp(
  tr(lang, 'Hello Sarah, I’d like to ask about ' + local(lang, service.title) + ' in Riyadh.', 'مرحباً سارة، أود الاستفسار عن خدمة ' + local(lang, service.title) + ' في الرياض.'),
);

export const rooms = [
  { image: '/images/rooms/living.webp', title: ['Living Room', 'غرفة المعيشة'], alt: ['A sunlit living room with linen seating', 'غرفة معيشة مشمسة بمقاعد من الكتان'], text: ['Discuss dusting open surfaces, floors and the areas around the seating you use most.', 'ناقش معنا إزالة الغبار عن الأسطح وتنظيف الأرضيات والمناطق المحيطة بالمقاعد الأكثر استخداماً.'] },
  { image: '/images/rooms/kitchen.webp', title: ['Kitchen', 'المطبخ'], alt: ['An oak and pale stone kitchen', 'مطبخ بخشب البلوط والحجر الفاتح'], text: ['Tell us which worktops, splashbacks and frequently touched areas need the most attention.', 'أخبرنا بأسطح العمل والجدران خلفها والمناطق كثيرة اللمس التي تحتاج إلى عناية أكبر.'] },
  { image: '/images/rooms/bedroom.webp', title: ['Bedroom', 'غرفة النوم'], alt: ['A bedroom with neutral linen and a wood side table', 'غرفة نوم بمفروشات محايدة وطاولة جانبية خشبية'], text: ['Prioritise bedside surfaces, reachable corners and the floor around your furniture.', 'حدّد أولوياتك بين الأسطح بجوار السرير والزوايا المتاحة والأرضية المحيطة بالأثاث.'] },
  { image: '/images/rooms/bathroom.webp', title: ['Bathroom', 'الحمام'], alt: ['A stone bathroom with a timber vanity', 'حمام حجري بخزانة مغسلة خشبية'], text: ['Point out buildup around sinks, fittings or shower surfaces when you describe the scope.', 'اذكر أماكن التراكمات حول المغاسل أو التركيبات أو أسطح الدش عند وصف احتياجاتك.'] },
] as const;

export const times = [['Morning', 'صباحاً'], ['Afternoon', 'بعد الظهر'], ['Evening', 'مساءً'], ['Flexible', 'وقت مرن']] as const;
export const frequencies = [
  ['One-time cleaning', 'تنظيف لمرة واحدة'],
  ['Weekly cleaning', 'تنظيف أسبوعي'],
  ['Bi-weekly cleaning', 'تنظيف كل أسبوعين'],
  ['Monthly cleaning', 'تنظيف شهري'],
  ['Hourly cleaning', 'تنظيف بالساعة'],
  ['Daily cleaning', 'تنظيف يومي'],
  ['Live-out cleaning', 'تنظيف بدون إقامة'],
  ['Live-in cleaning', 'تنظيف مع إقامة'],
] as const;
export const properties = [['Apartment', 'شقة'], ['Villa', 'فيلا'], ['Other home type', 'نوع سكن آخر']] as const;
export const districts = [['Al Olaya', 'العليا'], ['Al Malaz', 'الملز'], ['Al Yasmin', 'الياسمين'], ['Al Narjis', 'النرجس'], ['Al Shifa', 'الشفا'], ['Al Rawdah', 'الروضة'], ['Al Nakheel', 'النخيل'], ['Al Wadi', 'الوادي'], ['Al Rimal', 'الرمال']] as const;

export const faqs = [
  [['Where in Riyadh can I request cleaning?', 'أين يمكنني طلب التنظيف في الرياض؟'], ['Sarah accepts enquiries from across Riyadh. Share your district to check availability for your address and preferred time.', 'تستقبل سارة الاستفسارات من مختلف أنحاء الرياض. اذكر حيّك للتحقق من التوفر في موقعك والوقت المفضل لديك.']],
  [['How much will my cleaning cost?', 'كم تبلغ تكلفة التنظيف؟'], ['Request a personalised quote. The price depends on the service, the areas that need attention and the details you agree with Sarah.', 'اطلب عرض سعر مخصصاً. تعتمد التكلفة على نوع الخدمة والمساحات التي تحتاج إلى عناية والتفاصيل التي تتفق عليها مع سارة.']],
  [['How do regular and deep cleaning differ?', 'ما الفرق بين التنظيف الدوري والعميق؟'], ['Regular cleaning focuses on routine upkeep. A deep clean is for areas that need extra attention. Check the exact scope with Sarah before booking.', 'يركّز التنظيف الدوري على العناية المعتادة، بينما يناسب التنظيف العميق المناطق التي تحتاج إلى اهتمام إضافي. أكّد نطاق الخدمة مع سارة قبل الحجز.']],
  [['Do I need to provide supplies or equipment?', 'هل أحتاج إلى توفير أدوات أو مواد التنظيف؟'], ['Please confirm equipment and supplies with Sarah before the visit. Mention any surfaces that need special care or products you prefer.', 'يرجى تأكيد الأدوات والمواد المطلوبة مع سارة قبل الزيارة. اذكر أي أسطح تحتاج إلى عناية خاصة أو منتجات تفضّل استخدامها.']],
  [['Can I enquire about recurring cleaning?', 'هل يمكنني الاستفسار عن تنظيف متكرر؟'], ['Yes. You can request weekly, every other week or monthly cleaning. Ask Sarah whether your preferred frequency is available.', 'نعم. يمكنك الاستفسار عن التنظيف أسبوعياً أو كل أسبوعين أو شهرياً. تواصل مع سارة لتأكيد توفر الجدول الذي يناسبك.']],
  [['How do I enquire about sofa or carpet cleaning?', 'كيف أستفسر عن تنظيف الكنب أو السجاد؟'], ['Include the number of items, their material and approximate dimensions, and any stains or damage you want to discuss.', 'اذكر عدد القطع وخامتها ومقاساتها التقريبية وأي بقع أو تلف ترغب في مناقشته.']],
  [['How do I arrange a visit?', 'كيف أنسّق موعد الزيارة؟'], ['Use the quote builder, WhatsApp or phone to share your details. Confirm the scope, time and quote directly with Sarah.', 'أرسل تفاصيلك عبر نموذج طلب السعر أو واتساب أو الهاتف. أكّد نطاق الخدمة والموعد والسعر مباشرةً مع سارة.']],
] as const;
