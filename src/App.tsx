import { useState } from 'react';

const whatsapp = 'https://wa.me/966577072309';
const services = [
  ['01', 'عاملات منزليات', 'مساعدة في أعمال المنزل والعناية بتفاصيله اليومية.'],
  ['02', 'مربّيات أطفال', 'استفسر عن المربّيات المتاحات وما يناسب احتياج أسرتك.'],
  ['03', 'طباخات', 'خيارات للخدمة المنزلية وتحضير الوجبات.'],
  ['04', 'كوفيرات', 'كوادر للعمل في الصالونات النسائية.'],
  ['05', 'مقدمات طعام', 'خدمات تقديم الطعام لصالات الأفراح والمناسبات.'],
  ['06', 'خبيرات مساج', 'خبيرات من الفلبين للعمل في النوادي الصحية.'],
];
const questions = [
  ['كيف أبدأ طلب تنازل أو نقل كفالة؟', 'تواصل معنا عبر واتساب أو الاتصال، وشارك المدينة والمهنة المطلوبة ليتم توضيح الخيارات والخطوات حسب حالتك.'],
  ['هل تتوفر الخدمة خارج الرياض؟', 'مقر المكتب الرئيسي في الرياض. تواصل معنا للتحقق من إمكانية الخدمة والتوفر في مدينتك.'],
  ['كيف أعرف الجنسيات والمهن المتاحة؟', 'تختلف الخيارات حسب التوفر. أرسل احتياجك إلى فريق المكتب للحصول على المعلومات الحالية.'],
  ['كيف أتابع طلبي؟', 'يمكنك متابعة استفسارك مباشرة مع المكتب على الرقم 0577072309 عبر الاتصال أو واتساب.'],
];

function Brand() {
  const [failed, setFailed] = useState(false);
  return <a className="brand" href="#" aria-label="عاملة — الرئيسية">
    {failed ? <svg width="52" height="52" viewBox="0 0 52 52" role="img" aria-label="شعار عاملة"><circle cx="26" cy="26" r="24" fill="#074C30" /><text x="26" y="35" textAnchor="middle" fill="white" fontSize="30">ع</text></svg> : <img src={new URL('../ايقونة/logo_512_circle_transparent.png', import.meta.url).href} onError={() => setFailed(true)} alt="شعار عاملة" />}
    <span><strong>عاملة<span className="brand-dot">.</span></strong><small>اختيار يريح بالك</small></span>
  </a>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      localStorage.setItem('amelh-request', JSON.stringify({ ...data, createdAt: new Date().toISOString() }));
      setNotice('حُفظ طلبك على هذا الجهاز فقط. لإرساله للمكتب، تواصل معنا عبر واتساب أو الاتصال.');
    } catch {
      setNotice('تعذر الحفظ على هذا الجهاز. يمكنك إرسال احتياجك مباشرة عبر واتساب أو الاتصال.');
    }
  }
  return <div className="site">
    <a className="skip" href="#main">انتقل إلى المحتوى</a>
    <div className="topbar"><span>من الرياض، لخدمة احتياجك</span><a href="tel:0577072309">للاستفسار <b dir="ltr">057 707 2309</b> ↗</a></div>
    <header className="header wrap">
      <Brand />
      <button className="menu-button" aria-label="القائمة الرئيسية" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>القائمة ☰</button>
      <nav aria-label="التنقل الرئيسي" className={menuOpen ? 'nav open' : 'nav'}>
        {[['الرئيسية', '#'], ['خدماتنا', '#services'], ['من نحن', '#about'], ['الأسئلة الشائعة', '#faq']].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="button small header-contact" href="#contact">اطلب خدمتك <span>↖</span></a>
    </header>
    <main id="main">
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span /> راحة بيتك تبدأ باختيار مناسب</div>
          <h1>عاملة تناسب احتياجك،<br /><em>وخطوة تريح بالك.</em></h1>
          <p>نساعدك في خدمات التنازل عن العاملات ونقل الكفالة، مع خيارات للمنازل وقطاع الأعمال ومتابعة واضحة من أول تواصل.</p>
          <div className="actions"><a className="button" href={whatsapp} target="_blank" rel="noreferrer">تواصل عبر واتساب <span>↖</span></a><a className="button secondary" href="tel:0577072309">اتصل بنا <span>↗</span></a></div>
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
      <div className="service-strip"><div className="wrap"><span>لمنزلك ولأعمالك</span><b>تنازل عاملات</b><span>✦</span><b>نقل الكفالة</b><span>✦</span><b>خدمات منزلية</b><span>✦</span><b>كوادر متخصصة</b></div></div>
      <section className="section wrap" id="services">
        <div className="section-heading"><div><div className="eyebrow">خدماتنا</div><h2>احتياجات مختلفة،<br />واهتمام واحد.</h2></div><p>من رعاية المنزل إلى الكوادر المتخصصة،<br />تعرّف على خدماتنا واسألنا عن المتاح.</p></div>
        <div className="service-grid">{services.map(([number, title, description]) => <a className="service-card" key={number} href={`${whatsapp}?text=${encodeURIComponent(`مرحبًا، أود الاستفسار عن خدمة ${title}`)}`} target="_blank" rel="noreferrer"><div className="service-top"><span>{number}</span><span className="service-arrow">↖</span></div><h3>{title}</h3><p>{description}</p></a>)}</div>
      </section>
      <section className="about" id="about"><div className="wrap about-inner"><div><div className="eyebrow light">عن عاملة</div><h2>قريبون منك،<br />مهتمون بتفاصيلك.</h2><p>مكتبنا الرئيسي في الرياض. نسهّل عليك الاستفسار عن التنازل ونقل الكفالة، ونساعدك في معرفة الخيارات المناسبة لاحتياجك والتواصل لمتابعة طلبك.</p><a href="#contact" className="text-link">خلّنا نتعرف على احتياجك <span>↖</span></a></div><div className="steps">{[['01', 'شاركنا احتياجك', 'حدد المدينة والمهنة والجنسية المطلوبة.'], ['02', 'تعرّف على الخيارات', 'تواصل معنا لمعرفة التوفر وتفاصيل الخدمة.'], ['03', 'تابع معنا الخطوات', 'نوضح لك الإجراءات حسب طلبك وحالتك.']].map(([num, title, text]) => <div className="step" key={num}><span>{num}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>
      <section className="section wrap faq" id="faq"><div><div className="eyebrow">إجابات تهمّك</div><h2>كل خطوة،<br />أوضح لك.</h2><p>لديك سؤال آخر؟ يسعدنا تواصلك.</p><a className="text-link green" href={whatsapp}>اسألنا عبر واتساب ↖</a></div><div>{questions.map(([question, answer], index) => <div className="question" key={question}><h3><button aria-expanded={openQuestion === index} aria-controls={`answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>{question}<span>{openQuestion === index ? '−' : '+'}</span></button></h3>{openQuestion === index && <p id={`answer-${index}`}>{answer}</p>}</div>)}</div></section>
      <section className="contact wrap" id="contact"><div><div className="eyebrow">نبدأ بالتواصل</div><h2>قول لنا وش تحتاج،<br />وخلّ الباقي أوضح.</h2><p>أضف تفاصيلك لتجهيز طلبك محليًا، أو تواصل مباشرة مع المكتب لإرساله والاستفسار عن التوفر.</p><a className="phone" dir="ltr" href="tel:0577072309">057 707 2309 ↗</a><p>الرياض، المملكة العربية السعودية</p></div><form onSubmit={submit}><div className="form-grid"><label>الاسم<input name="name" placeholder="اسمك الكريم" required autoComplete="name" /></label><label>المدينة<input name="city" placeholder="مثال: الرياض" required autoComplete="address-level2" /></label><label>الجنسية المطلوبة<input name="nationality" placeholder="اكتب الجنسية المطلوبة" required /></label><label>طريقة التواصل<select name="method"><option>واتساب</option><option>اتصال هاتفي</option></select></label></div><button className="button" type="submit">حفظ تفاصيل طلبي <span>↖</span></button><small>الحفظ على جهازك فقط، ولا يرسل الطلب إلى المكتب.</small><p role="status" className="notice">{notice}</p>{notice && <a className="text-link green" href={whatsapp} target="_blank" rel="noreferrer">افتح واتساب للتواصل مع المكتب ↖</a>}</form></section>
    </main>
    <footer className="wrap"><Brand /><p>عاملة — اختيار يريح بالك.</p><span>© {new Date().getFullYear()} عاملة. جميع الحقوق محفوظة.</span></footer>
  </div>;
}
