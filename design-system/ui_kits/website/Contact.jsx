(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

function Contact({ plan, setPlan, recap }) {
  const [sent, setSent] = React.useState(false);
  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const toggle = (s) => setPlan({ ...plan, services: plan.services.includes(s) ? plan.services.filter(x => x !== s) : [...plan.services, s] });
  const recapText = (plan.workers || '—') + t(' فرد · ', ' people · ') + (plan.city || t('الموقع', 'Location')) + ' · ' + (plan.services.join(t('، ', ', ')) || t('اختر الخدمات', 'Choose services'));
  return (
    <section className="section contact" id="contact">
      <div className="contact-copy">
        <Eyebrow number="06">{t('نبدأ من احتياجك', 'We start with your needs')}</Eyebrow>
        <h2>{t('ركّز على أعمالك.', 'Focus on your business.')}<br/><span>{t('والسكن علينا.', 'Leave the housing to us.')}</span></h2>
        <p>{t('أخبرنا عن مشروعك، ونبدأ.', 'Tell us about your project, and we’ll get started.')}</p>
        <div className="contact-links"><a><span>{t('اتصل بنا', 'Call us')}</span><strong dir="ltr">+966 50 055 8677</strong></a><a><span>{t('رقم إضافي', 'Second number')}</span><strong dir="ltr">+966 55 701 1839</strong></a><a><span>{t('البريد الإلكتروني', 'Email')}</span><strong dir="ltr">info@msakinasbar.com</strong></a></div>
        <TextLink>{t('بروفايل الشركة', 'Company profile (Arabic)')}</TextLink>
      </div>
      <form className="quote-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <span className="form-step">{t('الخطوة الأخيرة · بيانات التواصل', 'Final step · Contact details')}</span>
        <h3>{t('خلّنا نجهّز عرضك', 'Let’s prepare your offer')}</h3>
        {recap && <div className="plan-recap">{recapText}</div>}
        <p>{t('بياناتك، ونرتّب الباقي.', 'Share your details, and we’ll arrange the rest.')}</p>
        <div className="form-grid">
          <Field label={t('اسمك', 'Your name')} placeholder={t('الاسم الكامل', 'Full name')} value={name} onChange={(e) => setName(e.target.value)} />
          <Field label={t('اسم الشركة', 'Company name')} placeholder={t('شركتك أو مؤسستك', 'Your company or organization')} value={company} onChange={(e) => setCompany(e.target.value)} />
          <Field label={t('المدينة / موقع العمل', 'City / work site')} placeholder={t('مثال: الرياض', 'e.g. Riyadh')} value={plan.city} onChange={(e) => setPlan({ ...plan, city: e.target.value })} />
          <Field label={t('عدد العمالة', 'Number of workers')} type="number" placeholder={t('عدد الأفراد', 'Headcount')} value={plan.workers} onChange={(e) => setPlan({ ...plan, workers: e.target.value })} />
        </div>
        <fieldset><legend>{t('ما الخدمات التي تحتاجها؟', 'Which services do you need?')}</legend><div className="service-checks">{window.KIT_SERVICES.map(s => <ServiceCheck key={s.value} label={s.value} checked={plan.services.includes(s.value)} onChange={() => toggle(s.value)} />)}</div></fieldset>
        <Field label={t('تفاصيل إضافية', 'Additional details')} optional optionalLabel={t('(اختياري)', '(optional)')} multiline placeholder={t('مدة السكن أو موعد البداية', 'Length of stay or start date')} />
        <div style={{ marginTop: 22 }}><Button type="submit" variant="dark" block>{t('أكمل عبر واتساب', 'Continue on WhatsApp')}</Button></div>
        <p className="form-note">{sent ? t('راجع طلبك في واتساب. (معاينة — لا يتم الإرسال)', 'Review your request in WhatsApp. (Preview — nothing is sent)') : t('راجع رسالتك وأرسلها عبر واتساب.', 'Review your message and send it on WhatsApp.')}</p>
      </form>
    </section>
  );
}
window.Contact = Contact;
})();
