import { type Page, services, serviceSlugs } from './pages';

export default function ServicePage({ page }: { page: Page }) {
  const index = page.serviceIndex!;
  const [, title, description] = services[index];
  const inquiry = `https://wa.me/966577072309?text=${encodeURIComponent(`مرحبًا منصة عاملة، أود الاستفسار عن ${title}`)}`;
  return <>
    <section className="page-intro wrap">
      <nav className="breadcrumbs" aria-label="مسار التنقل">
        <a href="/">الرئيسية</a><span aria-hidden="true">/</span>
        <a href="/services/">الخدمات</a><span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <div className="eyebrow">خدمات منصة عاملة</div>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      <div className="actions">
        <a className="button" href={inquiry}>استفسر عن هذه الخدمة <span>↖</span></a>
        <a className="button secondary" href="/contact/">شاركنا احتياجك</a>
      </div>
    </section>
    <div className="wrap service-layout">
      <div>
        {!page.indexable && <div className="draft-note">
          <strong>صفحة تمهيدية — التفاصيل قيد الإعداد</strong>
          <p>يمكنك التواصل معنا للاستفسار عن التوفر والمتطلبات الحالية.</p>
        </div>}
        {page.sections?.map(section => <section className="content-section" key={section.heading}>
          <h2>{section.heading}</h2><p>{section.body}</p>
        </section>)}
        {!!page.faqs?.length && <section className="content-section">
          <h2>أسئلة عن الخدمة</h2>
          {page.faqs.map(faq => <details className="service-faq" key={faq.question}>
            <summary>{faq.question}</summary><p>{faq.answer}</p>
          </details>)}
        </section>}
        <section className="content-section">
          <h2>ابدأ باحتياجك</h2>
          <p>شاركنا المدينة وتفاصيل العمل والجنسية المطلوبة. تختلف الخيارات بحسب التوفر، وتُوضّح المتطلبات بحسب كل طلب.</p>
          <a className="text-link green" href={inquiry}>تواصل عبر واتساب ↖</a>
        </section>
      </div>
      <aside className="related-services">
        <h2>تعرّف على خدماتنا</h2>
        {services.map(([, name], otherIndex) => otherIndex !== index &&
          <a key={name} href={`/services/${serviceSlugs[otherIndex]}/`}>{name}<span aria-hidden="true">↖</span></a>)}
        <p>نخدم جميع مناطق المملكة انطلاقًا من الرياض.</p>
      </aside>
    </div>
  </>;
}
