export const serviceSlugs = [
  'sponsorship-transfer', 'domestic-workers', 'nannies', 'cooks',
  'salon-staff', 'hospitality-staff', 'massage-specialists',
];

export const services = [
  ['01', 'التنازل عن العاملات ونقل الكفالة', 'نساعدك في التعرّف على العاملات المتاحات للتنازل، والاستفسار عن متطلبات نقل الكفالة وخطواته وفق الأنظمة والإجراءات المعمول بها.'],
  ['02', 'عاملات للخدمة المنزلية', 'استفسر عن العاملات المتاحات لأعمال المنزل اليومية، وحدّد احتياجاتك وطبيعة المهام المطلوبة للتعرّف على الخيارات المناسبة.'],
  ['03', 'مربّيات أطفال', 'تعرّف على الخيارات المتاحة لرعاية الأطفال، وناقش تفاصيل الخبرة والمهام المطلوبة بما يتناسب مع أعمار أطفالك واحتياج أسرتك.'],
  ['04', 'طباخات', 'شاركنا متطلباتك في إعداد الطعام ونوع المأكولات المفضّل لديك، للاستفسار عن الطباخات المتاحات وخبراتهن.'],
  ['05', 'كوفيرات للصالونات النسائية', 'خيارات للصالونات النسائية الباحثة عن كوفيرات. حدّدي التخصص والمهارات المطلوبة للاستفسار عن الكوادر المتاحة.'],
  ['06', 'مقدمات طعام لصالات الأفراح', 'استفسر عن الكوادر المتاحة لتقديم الطعام في صالات الأفراح، مع توضيح طبيعة العمل والمهام المطلوبة.'],
  ['07', 'خبيرات مساج للنوادي الصحية', 'استفسر عن خبيرات مساج من الفلبين للعمل في النوادي الصحية، وشاركنا متطلبات الخبرة والمؤهلات للتحقق من الخيارات المتاحة.'],
];

export type ServiceSection = { heading: string; body: string };
export type Page = {
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  kind: 'home' | 'services' | 'service' | 'about' | 'contact' | 'guides' | 'missing';
  serviceIndex?: number;
  sections?: ServiceSection[];
  faqs?: { question: string; answer: string }[];
};

// Only approved, complete pages should become indexable.
export const pages: Page[] = [
  { path: '/', title: 'منصة عاملة | تنازل عاملات ونقل الكفالة', description: 'منصة عاملة لخدمات التنازل ونقل الكفالة والخدمات المنزلية وقطاع الأعمال. ننطلق من الرياض لخدمة جميع مناطق المملكة.', indexable: true, kind: 'home' },
  { path: '/services/', title: 'خدمات منصة عاملة | للمنازل وقطاع الأعمال', description: 'تعرّف على خدمات التنازل ونقل الكفالة والعاملات المنزليات والكوادر المتخصصة لدى منصة عاملة.', indexable: true, kind: 'services' },
  ...services.map(([, title, description], serviceIndex): Page => ({
    path: `/services/${serviceSlugs[serviceIndex]}/`,
    title: `${title} | منصة عاملة`,
    description,
    indexable: false,
    kind: 'service',
    serviceIndex,
    sections: [],
    faqs: [],
  })),
  { path: '/about/', title: 'عن منصة عاملة | من الرياض لجميع مناطق المملكة', description: 'تعرّف على منصة عاملة ونطاق خدماتها للأفراد وقطاع الأعمال في جميع مناطق المملكة.', indexable: true, kind: 'about' },
  { path: '/contact/', title: 'تواصل مع منصة عاملة', description: 'تواصل مع منصة عاملة عبر الاتصال أو واتساب على 0577072309 وشاركنا احتياجك ومدينتك.', indexable: true, kind: 'contact' },
  { path: '/guides/', title: 'الأدلة والمقالات | منصة عاملة', description: 'مساحة مخصصة لأدلة ومقالات منصة عاملة المستقبلية.', indexable: false, kind: 'guides' },
];

export function getPage(path: string): Page {
  const normalized = `${path.replace(/\/+$/, '')}/`;
  return pages.find(page => page.path === normalized) ?? {
    path: normalized, title: 'الصفحة غير موجودة | منصة عاملة',
    description: 'لم نعثر على الصفحة المطلوبة.', indexable: false, kind: 'missing',
  };
}
