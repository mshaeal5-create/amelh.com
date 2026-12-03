import { useState } from 'react';
import { getPage, services, serviceSlugs } from './pages';
import ServicePage from './ServicePage';
import logo from '../ايقونة/logo_512_circle_transparent.png';

const whatsapp = 'https://wa.me/966577072309';
const questions = [
  ['ما الخدمات التي تقدمها منصة عاملة؟', 'تقدم منصة عاملة خدمات التنازل عن العاملات ونقل الكفالة، وتساعدك في الاستفسار عن الخيارات المتاحة للخدمة المنزلية ورعاية الأطفال والطبخ، إلى جانب الكوادر المتخصصة للصالونات النسائية وصالات الأفراح والنوادي الصحية.'],
  ['هل تخدم المنصة جميع مناطق المملكة؟', 'نعم، تنطلق منصة عاملة من الرياض لخدمة جميع مناطق المملكة. شاركنا مدينتك واحتياجك لنتحقق من الخيارات المتاحة ونوضح لك تفاصيل الخدمة في منطقتك.'],
  ['كيف أستفسر عن عاملة أو خدمة؟', 'تواصل معنا عبر واتساب أو الاتصال على 0577072309، وحدّد المدينة والمهنة والجنسية المطلوبة، وأي متطلبات تتعلق بالخبرة أو طبيعة العمل.'],
  ['ما الجنسيات والمهن المتاحة؟', 'تختلف الخيارات بحسب التوفر وقت الاستفسار. تواصل مع فريق المنصة لمعرفة المهن والجنسيات المتاحة ومدى ملاءمتها لاحتياجك.'],
  ['ما متطلبات نقل الكفالة وكم تستغرق الإجراءات؟', 'تختلف المتطلبات والمدة بحسب حالة الطلب والإجراءات النظامية ذات الصلة. نوضح لك التفاصيل بعد معرفة حالتك، دون تحديد مدة قبل التحقق من المتطلبات.'],
  ['كيف أعرف الرسوم وتفاصيل الاتفاق؟', 'تواصل مع فريق المنصة للحصول على تفاصيل الرسوم وما تشمله الخدمة، ومراجعة الشروط قبل الموافقة أو البدء في الإجراءات.'],
  ['كيف أتابع طلبي؟', 'يمكنك متابعة طلبك والاستفسار عن الخطوة التالية بالتواصل مع فريق منصة عاملة عبر الرقم نفسه، اتصالًا أو واتساب.'],
];

function Brand() {
  const [failed, setFailed] = useState(false);
  return <a className="brand" href="/" aria-label="عاملة — الرئيسية">
    {failed ? <svg width="52" height="52" viewBox="0 0 52 52" role="img" aria-label="شعار عاملة"><circle cx="26" cy="26" r="24" fill="#074C30" /><text x="26" y="35" textAnchor="middle" fill="white" fontSize="30">ع</text></svg> : <img src={logo} onError={() => setFailed(true)} alt="شعار عاملة" />}
    <span><strong>عاملة<span className="brand-dot">.</span></strong><small>اختيار يريح بالك</small></span>
  </a>;
}

export default function App({ path = typeof window === 'undefined' ? '/' : window.location.pathname }: { path?: string }) {
  const page = getPage(path);
  const home = page.kind === 'home';
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const message = [
      'مرحبًا منصة عاملة، أود الاستفسار عن خدماتكم.',
      `الجنسية المطلوبة: ${String(data.nationality).trim() || 'لم تُحدد'}`,
      `تفاصيل إضافية: ${String(data.details).trim() || 'لا توجد'}`,
      `المدينة: ${String(data.city).trim()}`,
      `رقم التواصل: ${String(data.phone).trim()}`,
    ].join('\n');
    try {
      localStorage.setItem('amelh-request', JSON.stringify({ ...data, createdAt: new Date().toISOString() }));
    } catch {
      // WhatsApp handoff does not depend on local storage availability.
    }
    setNotice('الرسالة جاهزة. لن يصل طلبك إلى المنصة حتى تضغط «إرسال» داخل واتساب.');
    window.location.assign(`${whatsapp}?text=${encodeURIComponent(message)}`);
  }
  return <div className="site">
    <a className="skip" href="#main">انتقل إلى المحتوى</a>
    <div className="topbar"><span>من الرياض، لخدمة جميع مناطق المملكة</span><a href="tel:0577072309">للاستفسار <b dir="ltr">057 707 2309</b> ↗</a></div>
    <header className="header wrap">
      <Brand />
      <button className="menu-button" aria-label="القائمة الرئيسية" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>القائمة ☰</button>
      <nav aria-label="التنقل الرئيسي" className={menuOpen ? 'nav open' : 'nav'}>
        {[['الرئيسية', '/'], ['خدماتنا', '/services/'], ['من نحن', '/about/'], ['تواصل معنا', '/contact/']].map(([label, href]) => <a key={label} href={href} aria-current={page.path === href ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="button small header-contact" href="/contact/">اطلب خدمتك <span>↖</span></a>
    </header>
    <main id="main">
      {!home && page.kind !== 'service' && <section className="page-intro wrap">
        <nav className="breadcrumbs" aria-label="مسار التنقل"><a href="/">الرئيسية</a><span aria-hidden="true">/</span><span aria-current="page">{page.title.split(' | ')[0]}</span></nav>
        <div className="eyebrow">منصة عاملة</div>
        <h1>{page.title.split(' | ')[0]}</h1>
        <p className="page-description">{page.description}</p>
        {page.kind === 'guides' && <p>سيُضاف المحتوى هنا بعد مراجعته واعتماده. يمكنك حاليًا <a className="text-link green" href="/services/">استكشاف خدماتنا</a>.</p>}
        {page.kind === 'missing' && <a className="button" href="/">العودة للرئيسية</a>}
      </section>}
      {page.kind === 'service' && <ServicePage page={page} />}
      {home && <><section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span /> راحة بيتك تبدأ باختيار مناسب</div>
          <h1>عاملة تناسب احتياجك…<br /><em>وخطوات أوضح لنقل الكفالة</em></h1>
          <p>تساعدك منصة عاملة في التعرّف على خيارات التنازل عن العاملات ونقل الكفالة، والخدمات المناسبة للمنازل وقطاع الأعمال. ننطلق من الرياض لخدمة جميع مناطق المملكة، ونبدأ بفهم احتياجك وتوضيح الخيارات المتاحة والخطوات التالية.</p>
          <div className="actions"><a className="button" href={whatsapp} target="_blank" rel="noreferrer">استفسر عبر واتساب <span>↖</span></a><a className="button secondary" href="tel:0577072309">اتصل بنا <span>↗</span></a></div>
          <div className="hero-note"><span className="check">✓</span> تواصل مباشر <i /> خيارات حسب احتياجك <i /> متابعة خطوة بخطوة</div>
        </div>
        <div className="hero-art" aria-label="خدمات منزلية تبدأ باختيارك">
          <div className="art-grid" />
          <span className="art-kicker">لبيتك، ولراحة بالك</span>
          <div className="arch"><div className="sun" /><div className="vase"><div className="leaf one" /><div className="leaf two" /><div className="leaf three" /></div><div className="sofa"><div /><div /></div><div className="rug" /></div>
          <div className="floating-card"><span className="card-icon">✓</span><div><strong>احتياجك هو البداية</strong><small>والاختيار المناسب هو هدفنا</small></div></div>
          <span className="art-bottom">عناية بالتفاصيل. راحة كل يوم.</span>
        </div>
      </section>
      <div className="service-strip"><div className="wrap"><span>لمنزلك ولأعمالك</span><b>تنازل عاملات</b><span>✦</span><b>نقل الكفالة</b><span>✦</span><b>خدمات منزلية</b><span>✦</span><b>كوادر متخصصة</b></div></div></>}
      {(home || page.kind === 'services') && <section className="section wrap" id="services">
        <div className="section-heading"><div><div className="eyebrow">خدماتنا</div><h2>خدمات تناسب<br />منزلك وأعمالك</h2></div><p>تعرّف على خدمات منصة عاملة، وشاركنا احتياجك<br />لمعرفة الخيارات المتاحة في مدينتك وتفاصيل كل خدمة.</p></div>
        <div className="service-grid">{services.map(([number, title, description], index) => <a className="service-card" key={number} href={`/services/${serviceSlugs[index]}/`}><div className="service-top"><span>{number}</span><span className="service-arrow">↖</span></div><h3>{title}</h3><p>{description}</p><span className="text-link green">تفاصيل الخدمة ↖</span></a>)}</div>
        <p>يختلف توفر المهن والجنسيات بحسب الطلب والمنطقة. تُناقش الخبرات والمؤهلات والمتطلبات النظامية وتفاصيل الخدمة مع فريق المنصة قبل الاتفاق.</p>
        <a className="text-link green" href={whatsapp}>استفسر عن الخدمة ↖</a>
      </section>}
      {(home || page.kind === 'about') && <>
      <section className="about" id="about"><div className="wrap about-inner"><div><div className="eyebrow light">عن منصة عاملة</div><h2>من الرياض، نصل بخدماتنا<br />إلى جميع مناطق المملكة</h2><p>عاملة منصة لخدمات التنازل عن العاملات ونقل الكفالة، تلبي احتياجات الأفراد وقطاع الأعمال في مختلف مناطق المملكة. نساعدك على الاستفسار عن المهن والجنسيات المتاحة، وفهم تفاصيل الخدمة ومتطلباتها، لتختار ما يناسب احتياجك على بيّنة.</p><h3>أينما كنت في المملكة، ابدأ معنا</h3><p>شاركنا مدينتك والمهنة والجنسية المطلوبة، لنتحقق من الخيارات المتاحة ونوضح لك تفاصيل الخدمة في منطقتك.</p><p>تخضع الخيارات للتوفر، وتُوضّح المتطلبات والإجراءات بحسب كل طلب.</p><a href="/contact/" className="text-link">شاركنا احتياجك <span>↖</span></a></div><div className="steps">{[['01', 'شاركنا احتياجك', 'حدّد المهنة المطلوبة والمدينة وتفضيلاتك.'], ['02', 'تعرّف على المتاح', 'تواصل مع المنصة للاستفسار عن الخيارات وتفاصيلها.'], ['03', 'ناقش الخطوة التالية', 'استفسر عن المتطلبات والإجراءات المناسبة لحالتك قبل اتخاذ قرارك.']].map(([num, title, text]) => <div className="step" key={num}><span>{num}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>
      </>}
      {home && <>
      <section className="section wrap faq" id="faq"><div><div className="eyebrow">إجابات تهمّك</div><h2>كل خطوة،<br />أوضح لك.</h2><p>لديك سؤال آخر؟ يسعدنا تواصلك.</p><a className="text-link green" href={whatsapp}>اسألنا عبر واتساب ↖</a></div><div>{questions.map(([question, answer], index) => <div className="question" key={question}><h3><button aria-expanded={openQuestion === index} aria-controls={`answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>{question}<span>{openQuestion === index ? '−' : '+'}</span></button></h3>{openQuestion === index && <p id={`answer-${index}`}>{answer}</p>}</div>)}</div></section>
      </>}
      {(home || page.kind === 'contact') && <section className="contact wrap" id="contact">
        <div>
          <div className="eyebrow">نبدأ بالتواصل</div>
          <h2>احتياجك يبدأ بتواصل</h2>
          <p>أينما كنت في المملكة، يسعد فريق منصة عاملة بالتعرّف على احتياجك والإجابة عن استفساراتك. شاركنا التفاصيل لنوضح لك الخيارات المتاحة والخطوة التالية.</p>
          <a className="phone" dir="ltr" href="tel:0577072309">057 707 2309 ↗</a>
          <p>ننطلق من الرياض لخدمة جميع مناطق المملكة.</p>
          <div className="actions">
            <a className="button" href={whatsapp}>تواصل عبر واتساب</a>
            <a className="button secondary" href="tel:0577072309">اتصل بنا</a>
          </div>
        </div>
        <form onSubmit={submit}>
          <h3>شاركنا احتياجك</h3>
          <p>أضف التفاصيل الأساسية لتجهيز استفسارك، ثم أرسله إلى فريق المنصة عبر واتساب.</p>
          <div className="form-grid">
            <label>الجنسية المطلوبة
              <input aria-label="الجنسية المطلوبة" name="nationality" placeholder="اكتب الجنسية المطلوبة" maxLength={80} />
            </label>
            <label>تفاصيل إضافية — اختياري
              <input aria-label="تفاصيل إضافية" name="details" placeholder="المهنة المطلوبة وأي متطلبات أخرى" maxLength={1000} />
            </label>
            <label>المدينة
              <input aria-label="المدينة" name="city" placeholder="مثال: الرياض" required pattern=".*\S.*" maxLength={80} autoComplete="address-level2" />
            </label>
            <label>رقم التواصل
              <input aria-label="رقم التواصل" name="phone" type="tel" dir="ltr" placeholder="05XXXXXXXX" required pattern="[+0-9٠-٩۰-۹ ()-]{9,20}" maxLength={20} autoComplete="tel" title="أدخل رقم تواصل صالحًا من 9 إلى 20 رمزًا" />
            </label>
          </div>
          <button className="button" type="submit">متابعة عبر واتساب <span>↖</span></button>
          <small>سيُفتح واتساب برسالة تتضمن التفاصيل التي أدخلتها. لن يصل طلبك إلى المنصة حتى تضغط «إرسال» داخل واتساب. تُحفظ نسخة من التفاصيل على جهازك فقط.</small>
          <p role="status" className="notice">{notice}</p>
        </form>
      </section>}
    </main>
    <footer className="wrap"><Brand /><a className="text-link green" href="/services/">جميع الخدمات</a><a className="text-link green" href="/guides/">الأدلة والمقالات</a><span>© {new Date().getFullYear()} عاملة. جميع الحقوق محفوظة.</span></footer>
  </div>;
}
